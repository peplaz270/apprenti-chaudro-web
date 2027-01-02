'use strict';
const TORCH_RADIUS = 60;
const EPS = 1e-6;
const KEY = 'bac_jeu_bridage';
const $ = id => document.getElementById(id);
const dirs = [[1,0],[0,1],[-1,0],[0,-1]];
const DIAG=Math.SQRT1_2;
const clampDirs=[...dirs,[DIAG,DIAG],[-DIAG,DIAG],[-DIAG,-DIAG],[DIAG,-DIAG]];
const orientationOrder={stop:[0,1,2,3],angle:[0,1,2,3],clamp:[0,4,1,5,2,6,3,7],sideClamp:[0,1,2,3],grip:[0,1,2,3],swivel:[0,1,2,3]};
const directionIcons=['→','↑','←','↓','↗','↖','↙','↘'];
const directionLabels=['droite','haut','gauche','bas','haut droite','haut gauche','bas gauche','bas droite'];
function oppositeDir(dir){return dir<4?(dir+2)%4:4+(dir-4+2)%4}
function toolDir(t){return (t.type==='clamp'?clampDirs:dirs)[t.open?oppositeDir(t.dir):t.dir]}
function nextOrientation(type,dir,delta){const order=orientationOrder[type],i=order.indexOf(dir);return order[(i+delta+order.length)%order.length]}

const box = (x,y,z) => ({x,y,z});
const shift = (b,dx,dy) => box(b.x.map(v=>v+dx),b.y.map(v=>v+dy),b.z);
const overlap = (a,b) => ['x','y','z'].every(k=>Math.min(a[k][1],b[k][1])-Math.max(a[k][0],b[k][0])>EPS);
const span = (a,b) => Math.min(a[1],b[1])-Math.max(a[0],b[0]);
const center = a => (a[0]+a[1])/2;
const rect = (x,y,w,h,z0,z1) => box([x-w/2,x+w/2],[y-h/2,y+h/2],[z0,z1]);
const names = {stop:'Butée 150 L',angle:'Équerre 175 L',clamp:'Serre-joint S22',sideClamp:'Serre-joint latéral S22',grip:'Pince-étau Milwaukee 250',swivel:'Pince pivotante Milwaukee 280',stop225:'Butée 225 L',stop500:'Butée 500 S',prism:'Prisme V Ø50'};
const isGrip=t=>t?.type==='grip'||t?.type==='swivel';
const isScrewClamp=t=>t?.type==='clamp'||t?.type==='sideClamp';
const isClamp=t=>isScrewClamp(t)||isGrip(t);
const attached=t=>t?.type==='sideClamp'||isGrip(t);
const gripMaximum=type=>type==='swivel'?100:35;
let gripOpening=null,gripHeight=null,gripEdge=null;
const isSupport=t=>t?.type==='stop'||t?.type==='angle';
const toolCode=t=>t.type==='angle'?'E':t.type==='stop'?'B':isGrip(t)?'P':t.type==='prism'?'V':t.type.startsWith('stop')?'B':'S';
let levels=[], completed=[], level, catalog, holes=[], pieces={}, tools=[], phase=0, selected=null, mode='stop', removed=0, stars=[null,null,null], nextId=4, moving=null, bad=null, report={}, classroom=false;
let flashUntil=0;
let scene, camera, renderer, dynamic, table, ray, plane, view3d=false, zoomed=true, drag=null, torch=null;
let guided=true, activePiece='A', pieceVisuals=new Map(), highlights=[], guideTarget=null;
let cachedIso=null, animationFrame=0;
let drawFrame=0,detailState=false,toolVisuals=new Map(),hintCache=null,toolPickMeshes=[],toolBatchGroup=null,toolBatchStamp='',inventoryStamp='',pieceButtonsStamp='';
let hintJob=null,hintLayer=null,hintStats={maxSlice:0,total:0};
const labelCache=new Map();
const CLAMP=R6Tools.clampDimensions;
let clampReachMode=null,clampCrossSetting=CLAMP.defaultCross,clampScrewMode=null,sideHole=137.5,sideArmAngle=30;
let toolVersion=0,collisionContext=null;
// Siegmund, catalogue français 2025, p.120, modèle 2-220610.1.
const REACH_MIN=50,REACH_MAX=165,OPEN_RAISE=35;
const clampReach=t=>t.reach??159;
const clampCross=t=>t.cross??CLAMP.defaultCross;
const clampHeight=t=>t.height??8;
const clampExtension=t=>clampCross(t)-clampHeight(t);
function limit(v,lo,hi){return Math.max(lo,Math.min(hi,v))}
function verticalSetting(cross,targetHeight,screw=null){
 const extension=screw??limit(cross-targetHeight,CLAMP.extensionMin,CLAMP.extensionMax);
 return {cross,height:cross-extension};
}
function openedClamp(t){
 if(t.type==='sideClamp'){
  const i=t.normal[0]?0:1,axis=i===0?'x':'y',sign=t.normal[i];
  const outside=Math.max(...allBoxes().map(b=>sign*b[axis][sign>0?1:0]))-sign*t.mount[i];
  const cross=limit(Math.max(clampCross(t),outside+25),CLAMP.crossMin,CLAMP.crossMax);
  return {...t,open:true,cross,height:cross-CLAMP.extensionMin};
 }
 const retract=Math.min(OPEN_RAISE,clampExtension(t)-CLAMP.extensionMin);
 const raise=Math.min(OPEN_RAISE-retract,CLAMP.crossMax-clampCross(t));
 return {...t,open:true,cross:clampCross(t)+raise,height:clampHeight(t)+retract+raise};
}

function pieceSolids(key,b){
 const def=level.pieces[key];if(!def?.parts)return [b];
 return def.parts.map(part=>box(...['x','y','z'].map(axis=>part[axis].map(v=>v+b[axis][0]-def[axis][0]))));
}
function contactPatch(a,b){
 const contacts=[];
 for(const axis of ['x','y','z']){
  const other=['x','y','z'].filter(k=>k!==axis);
  if(other.some(k=>span(a[k],b[k])<=EPS))continue;
  for(const sign of [-1,1]){
   const f=a[axis][sign>0?0:1];if(Math.abs(f-b[axis][sign>0?1:0])>EPS)continue;
   const n=['x','y','z'].map(k=>k===axis?sign:0),ranges=other.map(k=>[Math.max(a[k][0],b[k][0]),Math.min(a[k][1],b[k][1])]);
   for(const u of ranges[0])for(const v of ranges[1]){const p=['x','y','z'].map(k=>k===axis?f:k===other[0]?u:v);contacts.push({p,n})}
  }
 }
 return contacts;
}
function extensionConstraints(key,fixed){
 const b=pieces[key].b,solids=pieceSolids(key,b),rows=[];
 for(const a of solids){
  if(a.z[0]===0)for(const x of a.x)for(const y of a.y)rows.push(row({p:[x,y,0],n:[0,0,1]},b,'table'));
  for(const t of tools.filter(isSupport))for(const w of volumes(t))for(const c of contactPatch(a,w))rows.push(row(c,b,t.id));
  for(const k of fixed){if(k===key)continue;for(const w of pieceSolids(k,pieces[k].b))for(const c of contactPatch(a,w))rows.push(row(c,b,'pièce '+k))}
 }
 const tube=level.pieces[key].round; if(tube){const a=tube.axis,other=a==='x'?'y':'x';for(const t of tools.filter(t=>t.type==='prism'&&t[a]>b[a][0]&&t[a]<b[a][1]&&Math.abs(t[other]-center(b[other]))<EPS)){for(const sign of [-1,1]){const p=[t.x,t.y,b.z[0]+8],n=a==='x'?[0,sign*.707,.707]:[sign*.707,0,.707];p[other==='x'?0:1]+=sign*17.67;rows.push(row({p,n},b,t.id));}}} const hold=tools.some(t=>isClamp(t)&&heldPiece(t)===key);if(tube?.coped){const main=fixed.find(k=>level.pieces[k].round?.axis==='x');if(main&&aligned(main)&&aligned(key)){const r=tube.diameter/2,offset=r*Math.SQRT1_2;for(const x of [-offset,offset])for(const z of [-offset,offset])rows.push(row({p:[center(b.x)+x,b.y[1]+r-offset,center(b.z)+z],n:[0,-Math.SQRT1_2,z/r]},b,'gueule-de-loup '+main));}}const result=reduced(rows);return {...result,symmetric:!!tube&&!tube.coped&&result.rank===5,hold,aligned:aligned(key),hyper:rows.length>6};
}
function gripMounts(type,support){
 if(!support||support.type!=='angle')return [];
 const [dx,dy]=dirs[support.dir],normal=[dx,dy],axis=dx?'x':'y',other=dx?'y':'x',i=dx?0:1,oi=1-i;
 const face=support[axis]+support.reach*(dx||dy);
 const result=[];
 for(const [key,p] of Object.entries(pieces))for(const b of pieceSolids(key,p.b)){
  const sign=dx||dy,front=b[axis][sign>0?0:1];
  if(Math.abs(face-front)>EPS)continue;
  const thickness=18+b[axis][1]-b[axis][0];if(thickness>gripMaximum(type))continue;
  const lo=Math.max(18,b.z[0])+4,hi=Math.min(175,b.z[1])-4;
  if(lo>hi)continue;
  const u0=Math.max(support[other]-25,b[other][0]),u1=Math.min(support[other]+25,b[other][1]);
  if(u1-u0<10)continue;
  if(type==='swivel'&&175-hi<=90){
   const u=limit(center(b[other]),u0+5,u1-5),outer=face+sign*(thickness-18),z=hi;
   const mount=i===0?[outer,u,z]:[u,outer,z];
   result.push({type,x:mount[0],y:mount[1],dir:support.dir,support:support.id,piece:key,thickness,opening:thickness,mount,normal,tangent:[0,0,1],edge:0,top:true,minHeight:Math.max(lo,85),maxHeight:hi,score:0,partEdge:hi+4});
  }
  for(const edge of [-1,1]){
   const u=edge>0?u1-5:u0+5,partEdge=b[other][edge>0?1:0];
   if(Math.abs(partEdge-u)>(type==='swivel'?76:34))continue;
   const z=Math.round((lo+hi)/2),outer=face+sign*(thickness-18),tangent=dx?[0,edge]:[edge,0];
   const mount=i===0?[outer,u,z]:[u,outer,z];
   result.push({type,x:mount[0],y:mount[1],dir:support.dir,support:support.id,piece:key,thickness,opening:thickness,mount,normal,tangent,edge,minHeight:lo,maxHeight:hi,score:Math.abs(partEdge-u),partEdge});
  }
 }
 return result.sort((a,b)=>a.score-b.score);
}
function gripCandidate(type,support,cfg={}){
 const candidates=gripMounts(type,support).filter(t=>(!cfg.piece||t.piece===cfg.piece)&&(cfg.edge==null||cfg.edge===t.edge));
 const t=candidates[0];if(!t)return null;
 t.opening=cfg.opening??t.thickness;t.mount[2]=limit(cfg.height??cfg.mount?.[2]??t.mount[2],t.minHeight,t.maxHeight);
 return t;
}
function gripStillMounted(t){
 const support=tools.find(o=>o.id===t.support&&o.type==='angle');
 return gripMounts(t.type,support).some(o=>o.piece===t.piece&&o.edge===t.edge&&Math.abs(o.thickness-t.thickness)<EPS&&t.mount[2]>=o.minHeight-EPS&&t.mount[2]<=o.maxHeight+EPS&&Math.hypot(o.mount[0]-t.mount[0],o.mount[1]-t.mount[1])<EPS);
}
function gripVolumes(t){
 const {mount,tangent,normal,opening}=t,depth=t.type==='swivel'?90:45,length=t.type==='swivel'?280:250,width=t.type==='swivel'?24:17;
 if(t.top){const i=normal[0]?0:1,axis=i===0?'x':'y',other=i===0?'y':'x',sign=normal[i],f=mount[i];const v=(z0,z1,a,b)=>{const n=[f+sign*a,f+sign*b].sort((a,b)=>a-b),w=[mount[1-i]-width/2,mount[1-i]+width/2];return i===0?box(n,w,[mount[2]+z0,mount[2]+z1]):box(w,n,[mount[2]+z0,mount[2]+z1])};return [v(0,depth,0,12),v(0,depth,-opening-12,-opening),v(depth,length,-opening-12,18)]}
 const v=(x0,x1,y0,y1)=>{const a=[];for(const x of [x0,x1])for(const y of [y0,y1])a.push([mount[0]+x*tangent[0]+y*normal[0],mount[1]+x*tangent[1]+y*normal[1]]);return box([Math.min(...a.map(q=>q[0])),Math.max(...a.map(q=>q[0]))],[Math.min(...a.map(q=>q[1])),Math.max(...a.map(q=>q[1]))],[mount[2]-width/2,mount[2]+width/2])};
 return [v(0,depth,0,12),v(0,depth,-opening-12,-opening),v(depth,length,-opening-12,18)];
}
function changeGrip(kind,value){
 if(isGrip(selected)&&mode!=='move'){
  const support=tools.find(o=>o.id===selected.support);
  const t=gripCandidate(selected.type,support,{piece:selected.piece,opening:kind==='opening'?value:selected.opening,height:kind==='height'?value:selected.mount[2],edge:kind==='edge'?value:selected.edge});
  const error=t?validate(t,selected):'Ce bord de pièce est inaccessible.';
  if(error){msg(error);renderGripSettings();return}
  Object.assign(selected,t);toolVersion++;invalidate();msg(heldPiece(selected)?'Les deux mors serrent la pièce contre l’équerre.':'Pince desserrée. Règle son ouverture.');render();
 }else{
  if(kind==='opening')gripOpening=value;else if(kind==='height')gripHeight=value;else gripEdge=value;
  hintCache=null;if(toolDrag?.active){toolDrag.previewKey=null;toolDrag.lastProbe=null;if(toolDrag.lastEvent)updateToolDrag(toolDrag.lastEvent)}render();
 }
}
function renderGripSettings(){
 const t=isGrip(selected)?selected:null,type=t?.type??(isGrip({type:mode})?mode:toolDrag?.type),visible=phase>=2&&phase<4&&isGrip({type});
 $('grip-settings').classList.toggle('hide',!visible);if(!visible)return;
 const maximum=gripMaximum(type),opening=t?.opening??gripOpening;
 $('grip-opening').max=maximum;$('grip-opening').value=opening??Math.min(21,maximum);$('grip-opening-value').textContent=opening==null?'Auto':opening+' mm';
 $('grip-height').min=t?.minHeight??22;$('grip-height').max=t?.maxHeight??171;$('grip-height').value=t?.mount[2]??gripHeight??50;$('grip-height-value').textContent=$('grip-height').value+' mm';
 $('grip-edge').value=t?.edge??gripEdge??'';
 $('grip-note').textContent=type==='swivel'?'Milwaukee 4932471727 · 280 mm · ouverture sur plat jusqu’à 100 mm.':'Milwaukee 4932471725 · 250 mm · réglage de jeu 0–35 mm sur plats (51 mm pour tuyaux au catalogue).';
 $('grip-contact').textContent=t?'Épaisseur pièce + joue : '+t.thickness+' mm · '+(heldPiece(t)?'en contact':'desserrée'):'Choisis la joue d’une équerre. Contact automatique disponible.';
}
function gameToolPose(t,detail=false,preview=false){
 if(isGrip(t))return PinceTools.pose(t);
 if(t.type==='stop225'||t.type==='stop500')return R6Tools.longStop(t.type==='stop225'?225:500,t.x,t.y,t.dir);
 if(t.type==='prism')return R6Tools.prism(t.x,t.y,t.dir);
 return R6Tools.pose(t,detail,preview);
}

function stateStamp(){return JSON.stringify([phase,tools.map(t=>[t.id,t.x,t.y,t.dir,t.reach,t.cross,t.height,t.open,t.hole,t.angle,t.support,t.opening,t.mount,t.tangent]),Object.values(pieces).map(p=>p.b),mode,selected?.id,toolOrientation,clampReachMode,clampCrossSetting,clampScrewMode,sideHole,sideArmAngle])}

let missionId='decouverte', missionRecords={}, practiceReference=false, resultShown=false, resultRecorded=false, sparkParticles=null, weldVisual=null;
let gameLaunched=false, launchLevelId=null, launchMissionId=null;
let autoAdvanceFrame=0,autoAdvanceDeadline=0,autoAdvanceId=null,transitionTimer=0,settingUp=false;
const ADVANCE_DELAY=3500;
const arcadeEffects=new Set();
let lastImpactKey=null,lastImpactAt=0;
function missionAvailable(m,n=level){
 const all=missionList(n),i=all.findIndex(v=>v.id===m.id);
 return i===0||classroom||!!missionRecords[n.id+'/'+m.id]?.attempts||((missionRecords[n.id+'/'+all[i-1]?.id]?.best||0)===3);
}
function totalBest(n=level){return missionList(n).reduce((sum,m)=>sum+(missionRecords[n.id+'/'+m.id]?.best||0),0)}
function availableNext(){
 const all=missionList(),i=all.findIndex(m=>m.id===missionId);
 if(i>=0&&i<all.length-1)return {...all[i+1],levelId:level.id};
 const nextLevel=levels[levels.indexOf(level)+1];
 if(nextLevel&&all.every(m=>missionRecords[missionKey(m)]?.best===3))return {...missionList(nextLevel)[0],levelId:nextLevel.id};
 return null;
}
function advanceTo(next){if(next.levelId&&next.levelId!==level.id){missionId=next.id;chooseLevel(next.levelId);save()}else chooseMission(next.id)}
function levelAvailable(n){const i=levels.indexOf(n);return classroom||i<=0||completed.includes(levels[i-1].id)}
function refreshLaunchLevels(){
 if(!levelAvailable(launchLevel())){launchLevelId=levels.find(levelAvailable).id;launchMissionId=missionList(launchLevel())[0].id}
 $('launch-level').replaceChildren(...levels.map(n=>{const o=new Option('Niveau '+n.id.replace(/^N/,'')+' · '+n.nom,n.id);o.disabled=!levelAvailable(n);return o}));
 $('launch-level').value=launchLevelId;
}
function updateArcadeHud(){
 const all=missionList(),i=Math.max(0,all.findIndex(m=>m.id===missionId));
 $('hud-stage').textContent=practiceReference?'Exemple':(i+1)+'/'+all.length;
 $('hud-score').textContent=totalBest()+'/'+(all.length*3)+' ★';
}
function announceMission(){
 if(!gameLaunched||practiceReference||!$('launch-screen').classList.contains('hide'))return;
 clearTimeout(transitionTimer);
 const all=missionList(),i=all.findIndex(m=>m.id===missionId);
 $('transition-index').textContent='DÉFI '+(i+1)+' / '+all.length;
 $('transition-name').textContent=mission().nom;
 $('arcade-transition').classList.remove('hide');
 transitionTimer=setTimeout(()=>$('arcade-transition').classList.add('hide'),1050);
}
function pulseAt(x,y,color,height=25){
 if(settingUp||!gameLaunched||arcadeEffects.size>=4||!$('launch-screen').classList.contains('hide'))return;
 const geo=new THREE.RingGeometry(16,23,24),mat=new THREE.MeshBasicMaterial({color,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide});
 const ring=new THREE.Mesh(geo,mat);ring.rotation.x=-Math.PI/2;ring.position.set(x,height,-y);
 const effect={ring,frame:0};arcadeEffects.add(effect);scene.add(ring);const t0=performance.now();
 function animate(t){
  if(!arcadeEffects.has(effect))return;
  const f=Math.min(1,(t-t0)/420);ring.scale.setScalar(1+1.6*f);mat.opacity=(1-f)*.9;draw();
  if(f<1)effect.frame=requestAnimationFrame(animate);else{arcadeEffects.delete(effect);scene.remove(ring);geo.dispose();mat.dispose();draw()}
 }
 effect.frame=requestAnimationFrame(animate);
}
function clearArcadeEffects(){for(const fx of arcadeEffects){cancelAnimationFrame(fx.frame);scene.remove(fx.ring);fx.ring.geometry.dispose();fx.ring.material.dispose()}arcadeEffects.clear()}
function stopAutoAdvance(paused=false){
 if(autoAdvanceFrame)cancelAnimationFrame(autoAdvanceFrame);autoAdvanceFrame=0;autoAdvanceDeadline=0;autoAdvanceId=null;
 if(paused&&!$('result-countdown').classList.contains('hide')){
  $('countdown-text').textContent='Pause · continue quand tu veux';$('countdown-pause').disabled=true;
 }
}
function beginAutoAdvance(next){
 stopAutoAdvance();autoAdvanceId=next.id;autoAdvanceDeadline=performance.now()+ADVANCE_DELAY;
 $('result-countdown').classList.remove('hide');$('countdown-pause').disabled=false;
 function tick(now){
  if(!autoAdvanceId)return;
  const left=Math.max(0,autoAdvanceDeadline-now);$('countdown-text').textContent=next.nom+' dans '+Math.ceil(left/1000)+' s';$('countdown-progress').value=ADVANCE_DELAY-left;
  if(left>0){autoAdvanceFrame=requestAnimationFrame(tick);return}
  stopAutoAdvance();advanceTo(next);
 }
 autoAdvanceFrame=requestAnimationFrame(tick);
}
function toggleClassMode(){
 classroom=!classroom;$('classroom').classList.toggle('chosen',classroom);$('launch-class').setAttribute('aria-pressed',String(classroom));save();
 if(!$('launch-screen').classList.contains('hide')){refreshLaunchLevels();renderLaunchChoices()}
 msg('Mode classe '+(classroom?'activé.':'désactivé.'));
}

const defaultMission={id:'decouverte',nom:'Prise en main',description:'Construis le montage, étape par étape.',objectif:'Bloque, pointe, sors à droite.',installation:'vide',aide:true};
function missionList(n=level){return n?.defis?.length?n.defis:[defaultMission]}
function mission(){return missionList().find(m=>m.id===missionId)||missionList()[0]}
function launchLevel(){return levels.find(n=>n.id===launchLevelId)||levels[0]}
function launchMission(){const n=launchLevel(),all=missionList(n);return all.find(m=>m.id===launchMissionId&&missionAvailable(m,n))||all.find(m=>missionAvailable(m,n))||all[0]}
function gameInert(on){
 for(const id of ['game-header','game-main','game-footer']){$(id).inert=on;$(id).setAttribute('aria-hidden',String(on))}
}
function renderLaunchChoices(){
 const n=launchLevel(),chosen=launchMission();if(!n||!chosen)return;
 const all=missionList(n);launchMissionId=chosen.id;
 $('launch-score').textContent=totalBest(n)+'/'+(all.length*3)+' ★';
 $('launch-class').setAttribute('aria-pressed',String(classroom));
 $('launch-missions').replaceChildren(...all.map((m,i)=>{
  const button=document.createElement('button'),title=document.createElement('strong'),record=document.createElement('span');
  const best=missionRecords[n.id+'/'+m.id]?.best??0,unlocked=missionAvailable(m,n);
  button.className='launch-choice'+(m.id===chosen.id?' current':'');button.setAttribute('aria-pressed',String(m.id===chosen.id));button.disabled=!unlocked;
  title.textContent=(i+1)+'. '+m.nom;record.className='record';record.textContent=unlocked?'★'.repeat(best)+'☆'.repeat(3-best):'🔒';record.setAttribute('aria-label',unlocked?best+' étoiles':'Défi verrouillé');
  button.append(title,record);button.onclick=()=>{launchMissionId=m.id;renderLaunchChoices()};return button;
 }));
 $('launch-description').textContent=chosen.description;
 $('launch-start').disabled=false;$('launch-start').textContent='Jouer · Défi '+(all.indexOf(chosen)+1)+' ▶';
}
function showLauncher(){
 if(torch)return;stopAutoAdvance();cancelHintJob();clearTimeout(transitionTimer);$('arcade-transition').classList.add('hide');
 $('mission-dialog').classList.add('hide');$('result-dialog').classList.add('hide');
 launchLevelId=level.id;
 launchMissionId=missionId;
 refreshLaunchLevels();
 renderLaunchChoices();drawLaunchPreview(launchLevel());
 $('launch-resume').classList.toggle('hide',!gameLaunched);
 $('launch-screen').classList.remove('hide');$('launch-screen').scrollTop=0;gameInert(true);
}
function closeLauncher(){
 $('launch-screen').classList.add('hide');gameInert(false);gameLaunched=true;
 requestAnimationFrame(()=>{resize();if(!screenLocked)window.scrollTo(0,0)});
}
function startFromLauncher(){
 const n=launchLevel(),m=launchMission();if(!n||!m||!levelAvailable(n)||!missionAvailable(m,n))return;
 missionId=m.id;closeLauncher();chooseLevel(n.id);save();
}
function drawLaunchPreview(n){
 if(!renderer||!n||!n.solution_butees)return;
 const topScene=new THREE.Scene();topScene.background=new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue('--stage').trim());topScene.environment=R6Tools.environment();
 const light=new THREE.HemisphereLight(0xffffff,0x87939b,1.35);topScene.add(light);
 const directional=new THREE.DirectionalLight(0xffffff,.8);directional.position.set(500,1200,600);topScene.add(directional);
 topScene.add(table.clone(true));const model=new THREE.Group();topScene.add(model);
 for(const t of n.obstacles||[])toolMesh(t,model,mats.steel);
 for(const [k,p] of Object.entries(n.pieces)){
  makePiece(p,p,mats.piece,model);label(k,center(p.x),center(p.y),p.z[1]+6,model);
 }
 for(const ref of n.solution_butees)toolMesh({type:refType(ref),dir:faceDirection[ref.face_piece],x:ref.trou_xy[0],y:ref.trou_xy[1],reach:ref.portee},model,mats.steel);
 for(const ref of n.serrages_reference||[]){
  if(isGrip(ref))continue;
  if(ref.trou_xy)toolMesh({type:'clamp',dir:ref.direction,x:ref.trou_xy[0],y:ref.trou_xy[1],height:n.pieces[ref.piece||Object.keys(n.pieces)[0]].z[1],cross:ref.cross,reach:ref.reach??159},model,mats.steel);
  else if(ref.type==='sideClamp'){
   const a=n.solution_butees.find(r=>r.trou_xy.every((v,i)=>v===ref.support_xy[i])),dir=faceDirection[a.face_piece],[dx,dy]=dirs[dir],rad=ref.angle*Math.PI/180;
   toolMesh({type:'sideClamp',x:a.trou_xy[0],y:a.trou_xy[1],dir,reach:ref.reach,cross:ref.cross,height:-35,mount:[a.trou_xy[0]+(a.portee-18)*dx,a.trou_xy[1]+(a.portee-18)*dy,ref.hole],normal:[-dx,-dy,0],arm:[dy*Math.cos(rad),-dx*Math.cos(rad),-Math.sin(rad)]},model,mats.steel);
  }
 }
 for(const j of n.joints||[]){
  const points=[j.de,j.a].map(([x,y,z])=>new THREE.Vector3(x,z+3,-y));model.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),mats.joint));
 }
 const c=$('launch-preview'),half=690,vertical=half*c.height/c.width,cam=new THREE.OrthographicCamera(-half,half,vertical,-vertical,10,5000);
 cam.position.set(280,1500,650);cam.up.set(0,0,-1);cam.lookAt(-30,0,-30);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
 renderer.setSize(c.width,c.height,false);renderer.render(topScene,cam);c.getContext('2d').clearRect(0,0,c.width,c.height);c.getContext('2d').drawImage(renderer.domElement,0,0,c.width,c.height);
 model.traverse(o=>{if(o.geometry&&!o.userData.r6SharedGeometry&&!o.isSprite)o.geometry.dispose()});
 renderedWidth=0;renderedHeight=0;resize();
}

function missionKey(m=mission()){return level.id+'/'+m.id}
function toolLimit(type){
 const id={stop:'butee_150_L',angle:'equerre_175_L',grip:'pince_etau_250',swivel:'pince_pivotante_280'}[type]||'serre_joint_S22';
 const actual=catalog?.outils?.find(t=>t.id===id)?.quantite??(type==='stop'?12:type==='angle'?12:type==='grip'?20:type==='swivel'?4:15);
 return practiceReference?actual:Math.min(actual,mission().limites?.[type]??actual)
}
function clampCount(except=null){return tools.filter(t=>isScrewClamp(t)&&t!==except).length}
function angleAvailable(){return level.solution_butees?.some(s=>s.outil==='equerre_175_L')}
function refType(ref){return ref.outil==='equerre_175_L'?'angle':'stop'}
function starsCount(){return stars.filter(v=>v===true).length}
function openMissionPicker(){
 if(torch)return;stopAutoAdvance();
 $('result-dialog').classList.add('hide');$('mission-heading').textContent='Parcours arcade · '+level.id;
 const list=$('mission-list');list.replaceChildren(...missionList().map((m,i)=>{
  const button=document.createElement('button'),title=document.createElement('strong'),record=document.createElement('span'),desc=document.createElement('span');
  const best=missionRecords[missionKey(m)]?.best??0,unlocked=missionAvailable(m);
  button.className='mission-card'+(m.id===missionId?' current':'');button.disabled=!unlocked;title.textContent=(i+1)+'. '+m.nom;record.className='record-stars';record.textContent=unlocked?'★'.repeat(best)+'☆'.repeat(3-best):'🔒';record.setAttribute('aria-label',unlocked?best+' étoiles au meilleur essai':'Défi verrouillé');desc.className='desc';desc.textContent=unlocked?m.description:'Gagne le défi précédent pour le débloquer.';
  button.append(title,record,desc);button.onclick=()=>chooseMission(m.id);return button;
 }));$('mission-dialog').classList.remove('hide');$('mission-close').focus();
}
function chooseMission(id){
 const m=missionList().find(m=>m.id===id);
 if(!m||!missionAvailable(m)||torch)return;stopAutoAdvance();missionId=id;practiceReference=false;$('mission-dialog').classList.add('hide');$('result-dialog').classList.add('hide');start();save();
}
function showResult(){
 if(resultShown)return;resultShown=true;stopAutoAdvance();
 const n=starsCount(),won=n===3,next=availableNext(),all=missionList(),finished=won&&!practiceReference&&!next&&totalBest()===all.length*3;
 const score=$('result-stars');score.replaceChildren(...stars.map(v=>{const el=document.createElement('span');el.className=v?'star-won':'star-missed';el.textContent=v?'★':'☆';return el}));
 const burst=$('result-burst');burst.replaceChildren(...(won?Array.from({length:15},(_,i)=>{const part=document.createElement('i');part.style.setProperty('--delay',(i*22)+'ms');part.style.setProperty('--x',((i-7)*28)+'px');part.style.setProperty('--y',(100+i%4*34)+'px');return part}):[]));
 $('result-heading').textContent=finished?'PARCOURS TERMINÉ !':won?'DÉFI GAGNÉ !':'MONTAGE SORTI';
 $('result-message').textContent=finished?totalBest()+'/'+(all.length*3)+' étoiles. Tous les défis de ce niveau sont maîtrisés.':won?(practiceReference?'Référence réussie. Tu peux maintenant essayer un défi.':mission().id==='econome'?'Montage réussi avec le kit limité.':'Les trois règles du bridage sont respectées.'):'Tu as obtenu '+n+'/3 étoiles. Corrige le montage pour gagner les étoiles manquantes.';
 const descriptions=[['Mise en position',stars[0]],['Passage de la torche',stars[1]],['Sortie sans démontage',stars[2]]];
 $('result-details').replaceChildren(...descriptions.map(([name,ok])=>{const li=document.createElement('li'),a=document.createElement('span'),b=document.createElement('strong');a.textContent=name;b.textContent=ok?'✓ Réussi':'✕ À revoir';b.className=ok?'pass':'fail';li.append(a,b);return li}),...[removed+' outil(s) démonté(s)',tools.length+' outil(s) restés sur la table'].map(label=>{const li=document.createElement('li');li.textContent=label;return li}));
 $('result-next').disabled=!won||practiceReference;
 $('result-next').textContent=next?(next.levelId!==level.id?'Niveau suivant →':'Défi suivant →'):'Repartir du début';
 $('result-countdown').classList.add('hide');
 $('result-dialog').classList.remove('hide');$('result-replay').focus();
 if(won&&!practiceReference&&next)beginAutoAdvance(next);
}
function nextMission(){
 const next=availableNext();if(starsCount()!==3||practiceReference)return;
 if(next)advanceTo(next);else chooseMission(missionList()[0].id);
}
function isLift(){return level.sortie.mode==='lever'}
function exitSign(){return level.sortie.sens_possible==='-x'?-1:1}
function liftHeight(){return Math.min(...allBoxes().map(b=>b.z[0]))}
function updateExitMeter(){
 if(isLift()){
  const remaining=Math.max(0,level.sortie.hauteur-liftHeight());
  $('exit-progress').value=Math.max(0,Math.min(100,(1-remaining/level.sortie.hauteur)*100));
  $('exit-distance').textContent=remaining>0?Math.ceil(remaining)+' mm à lever':'Sorti';
  return;
 }
 const sign=exitSign(),original=Math.min(...Object.values(level.pieces).map(b=>sign*b.x[sign>0?0:1])),x=Math.min(...allBoxes().map(b=>sign*b.x[sign>0?0:1])),remaining=Math.max(0,750-x),total=750-original;
 $('exit-progress').value=Math.max(0,Math.min(100,(1-remaining/total)*100));$('exit-distance').textContent=remaining>0?Math.ceil(remaining)+' mm':'Sorti';
}

let toolDrag=null, placementPreview=null, suppressedClick=null;
let toolOrientation={stop:null,angle:null,clamp:null,sideClamp:null,grip:null,swivel:null}, customView=null, screenLocked=false, savedScroll=0, renderedWidth=0, renderedHeight=0;
const canvasPointers=new Map();let canvasPending=null,pinch=null,waitForAllPointers=false;

const MOVE_STEP=100, EXIT_STEP=250;
const stageNames=['Placer les butées','Glisser les pièces','Maintenir les pièces','Contrôler le montage','Sortir l’ensemble','Résultat'];
const directionNames=directionLabels;
function aligned(k){const a=pieces[k]?.b,b=level.pieces[k];return !!a&&['x','y','z'].every(axis=>a[axis].every((v,i)=>Math.abs(v-b[axis][i])<EPS))}
function invalidate(){stars=[null,null,null];cachedIso=null;if(phase===3)phase=2}
function setMode(m){if(isGrip({type:m})&&mode!==m){gripOpening=null;gripHeight=null;gripEdge=null}if(m==='sideClamp'&&mode!=='sideClamp'){clampReachMode=70;clampCrossSetting=50;clampScrewMode=null;sideHole=137.5;sideArmAngle=30}else if(m==='clamp'&&mode==='sideClamp'){clampReachMode=null;clampCrossSetting=CLAMP.defaultCross;clampScrewMode=null}mode=m;selected=null;bad=null;if(m&&view3d){view3d=false;resize()}render()}
function renderClampSettings(){
 renderGripSettings();
 const visible=phase>=2&&phase<4&&(['clamp','sideClamp'].includes(mode)||isScrewClamp(selected));
 $('clamp-settings').classList.toggle('hide',!visible);
 const existing=isScrewClamp(selected)&&mode!=='move'?selected:null;
 const reach=existing?clampReach(existing):clampReachMode, cross=existing?clampCross(existing):clampCrossSetting;
 const side=existing?.type==='sideClamp'||mode==='sideClamp'||(mode==='move'&&selected?.type==='sideClamp');
 $('side-settings').classList.toggle('hide',!side);
 $('side-hole').value=existing?.hole??sideHole;$('side-angle').value=existing?.angle??sideArmAngle;
 $('clamp-cross-label').textContent=side?'Position croix':'Hauteur bras';
 $('clamp-auto-reach').classList.toggle('hide',side);
 $('clamp-reach').min=REACH_MIN;$('clamp-reach').max=REACH_MAX;$('clamp-reach').value=reach??159;$('clamp-reach-value').textContent=reach===null?'Auto':Math.round(reach)+' mm';
 $('clamp-cross').min=CLAMP.crossMin;$('clamp-cross').max=CLAMP.crossMax;$('clamp-cross').value=cross;$('clamp-cross-value').textContent=cross+' mm';
 const extension=existing?clampExtension(existing):clampScrewMode;
 $('clamp-screw').min=CLAMP.extensionMin;$('clamp-screw').max=CLAMP.extensionMax;
 $('clamp-screw').value=extension??limit(cross-8,CLAMP.extensionMin,CLAMP.extensionMax);
 $('clamp-screw-value').textContent=extension===null?'Auto':extension+' mm';
 const actualHeight=existing?clampHeight(existing):extension===null?null:cross-extension;
 $('clamp-pad-value').textContent=actualHeight===null?'Patin : contact automatique si accessible.':(side?'Patin : '+actualHeight+' mm depuis la joue':'Patin : '+actualHeight+' mm au-dessus du plateau')+(existing?(heldPiece(existing)?' · en contact':' · desserré'):'');
 $('clamp-auto-reach').disabled=false;
}
function changeClampSetting(kind,value){
 if(isScrewClamp(selected)&&mode!=='move'){
  const t={...selected};
  if(kind==='cross'){t.cross=value;t.height=value-clampExtension(selected)}
  else if(kind==='screw')t.height=clampCross(selected)-value;
  else t.reach=value;
  const err=validate(t,selected);
  if(err){msg(err);renderClampSettings();return}
  Object.assign(selected,t);toolVersion++;invalidate();msg('Réglage du serre-joint n° '+selected.id+' modifié.');hintCache=null;render();return;
 }
 if(kind==='reach')clampReachMode=value;else if(kind==='cross')clampCrossSetting=value;else clampScrewMode=value;
 if(mode!=='clamp'&&mode!=='sideClamp'&&mode!=='move')mode='clamp';
 hintCache=null;if(toolDrag?.active){toolDrag.previewKey=null;if(toolDrag.lastEvent)updateToolDrag(toolDrag.lastEvent);renderClampSettings()}else render();
}
function turnClampScrew(turns){
 const existing=isScrewClamp(selected)&&mode!=='move'?selected:null;
 const current=existing?clampExtension(existing):Number($('clamp-screw').value);
 let next=limit(current+turns*CLAMP.pitch,CLAMP.extensionMin,CLAMP.extensionMax);
 if(existing&&turns>0){
  const key=pieceUnderPad(existing);
  if(key)next=Math.min(next,clampCross(existing)-(existing.type==='sideClamp'?sideTargetHeight(existing,key):pieces[key].b.z[1]));
  if(next===current){msg('Patin en contact ou vis en butée.');return}
 }
 changeClampSetting('screw',next);
}
function changeSideSetting(kind,value){
 if(selected?.type==='sideClamp'&&mode!=='move'){
  const support=tools.find(t=>t.id===selected.support);
  const t=sideCandidate(support,{hole:kind==='hole'?value:selected.hole,angle:kind==='angle'?value:selected.angle,reach:selected.reach,cross:selected.cross,screw:clampExtension(selected)});
  const error=validate(t,selected);if(error){msg(error);renderClampSettings();return}
  Object.assign(selected,t);toolVersion++;invalidate();render();
 }else{
  if(kind==='hole')sideHole=value;else sideArmAngle=value;
  hintCache=null;render();
 }
}
function autoClampScrew(){
 if(isScrewClamp(selected)&&mode!=='move'){
  const key=pieceUnderPad(selected);
  if(!key){msg('Oriente le patin au-dessus d’une pièce.');return}
  const extension=clampCross(selected)-(selected.type==='sideClamp'?sideTargetHeight(selected,key):pieces[key].b.z[1]);
  if(extension<CLAMP.extensionMin||extension>CLAMP.extensionMax){msg('Contact hors course de la vis. Ajuste d’abord la hauteur du bras.');return}
  changeClampSetting('screw',extension);
 }else{
  clampScrewMode=null;hintCache=null;
  if(toolDrag?.active){toolDrag.previewKey=null;if(toolDrag.lastEvent)updateToolDrag(toolDrag.lastEvent);renderClampSettings()}else render();
  msg('La vis cherche le contact si la hauteur du bras le permet.');
 }
}
function orientationType(){
 return toolDrag?.type||(mode==='move'?selected?.type:null)||(['stop','angle','clamp','sideClamp','grip','swivel'].includes(mode)?mode:null)||(phase>=2?'clamp':'stop');
}
function renderOrientation(){
 const type=orientationType(),d=toolOrientation[type];
 $('orientation').classList.toggle('hide',phase>=4||phase===1||type==='sideClamp'||isGrip({type})||isGrip(selected));
 $('orientation-label').textContent=names[type]+' : '+(d===null?'Auto':directionIcons[d]+' '+directionLabels[d]);
 $('orient-auto').setAttribute('aria-pressed',String(d===null));$('orient-auto').classList.toggle('chosen',d===null);
}
function changeOrientation(delta){
 const type=orientationType();
 if(delta===null)toolOrientation[type]=null;
 else {const current=toolOrientation[type]??(guideTarget?.type===type?guideTarget.dir:0);toolOrientation[type]=nextOrientation(type,current,delta)}
 if(toolDrag?.active){toolDrag.previewKey=null;toolDrag.candidate=null;if(toolDrag.lastEvent)updateToolDrag(toolDrag.lastEvent);renderOrientation()}
 else {
  if(!mode){mode=type;selected=null}
  render();
  msg(toolOrientation[type]===null?'Orientation automatique vers la pièce.':'Orientation '+directionLabels[toolOrientation[type]]+'. Glisse l’outil pour vérifier son appui.');
 }
}
function toggleScreenLock(){
 screenLocked=!screenLocked;
 if(screenLocked){savedScroll=window.scrollY;window.scrollTo(0,0)}
 document.documentElement.classList.toggle('play-locked',screenLocked);document.body.classList.toggle('play-locked',screenLocked);
 $('screen-lock').setAttribute('aria-pressed',String(screenLocked));$('screen-lock').textContent=screenLocked?'Libérer':'Écran fixe';
 if(!screenLocked)requestAnimationFrame(()=>window.scrollTo(0,savedScroll));
 msg(screenLocked?'Table fixe. Le menu reste défilable. Pince à deux doigts pour zoomer.':'Défilement de la page rétabli.');
 requestAnimationFrame(resize);
}
function selectTool(t){
 if(!tools.includes(t)||phase===5||torch)return;
 closeToolContext();selected=t;mode=null;bad=null;msg(names[t.type]+' n° '+t.id+' sélectionné. Suppr, Échap ou clic droit pour retirer.');render();
}
function closeToolContext(){$('tool-context').classList.add('hide')}
function deselectTool(){closeToolContext();selected=null;mode=null;bad=null;msg('Sélection annulée.');render()}
function removeSelected(){
 if(selected?.type==='angle'&&tools.some(t=>attached(t)&&t.support===selected.id)){msg('Retire d’abord le serre-joint latéral fixé à cette équerre.');return}
 if(!selected||!tools.includes(selected)||torch||phase===5)return false;
 const t=selected;closeToolContext();
 if(phase===4)removed++;else invalidate();
 tools=tools.filter(o=>o!==t);selected=null;mode=null;bad=null;hintCache=null;
 msg(phase===4?removed+' outil(s) démonté(s).':'Outil n° '+t.id+' retiré.');render();return true;
}
function toolAtEvent(e){
 if(!renderer||!toolVisuals.size)return null;
 const r=renderer.domElement.getBoundingClientRect();
 ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);
 for(const hit of ray.intersectObjects([...toolPickMeshes,...toolVisuals.values()],true)){
  if(hit.instanceId!==undefined){const t=tools.find(t=>t.id===hit.object.userData.toolIds?.[hit.instanceId]);if(t)return t}
  let o=hit.object;while(o&&!o.userData.toolId)o=o.parent;
  if(o?.userData.toolId){const t=tools.find(t=>t.id===o.userData.toolId);if(t)return t}
 }
 let nearest=null,best=18;
 for(const t of tools){const p=new THREE.Vector3(t.x,55,-t.y).project(camera),x=r.left+(p.x+1)*r.width/2,y=r.top+(1-p.y)*r.height/2,d=Math.hypot(e.clientX-x,e.clientY-y);if(d<best){best=d;nearest=t}}
 return nearest;
}
function showToolContext(e,t=null){
 e.preventDefault();if(torch||phase===5)return;
 t=t||toolAtEvent(e)||selected;if(!t)return;
 selectTool(t);const menu=$('tool-context');$('context-tool').textContent=names[t.type]+' n° '+t.id;
 menu.classList.remove('hide');menu.style.left=Math.max(4,Math.min(e.clientX,innerWidth-menu.offsetWidth-5))+'px';menu.style.top=Math.max(4,Math.min(e.clientY,innerHeight-menu.offsetHeight-5))+'px';$('context-delete').focus();
}
function handleGameKey(e){
 if(e.repeat)return;
 const escape=e.key==='Escape',del=e.key==='Delete'||e.key==='Backspace';
 if(!escape&&!del)return;
 if(!$('launch-screen').classList.contains('hide'))return;
 if(escape&&!$('result-dialog').classList.contains('hide')){stopAutoAdvance();$('result-dialog').classList.add('hide');return}
 if(escape&&!$('mission-dialog').classList.contains('hide')){$('mission-dialog').classList.add('hide');return}
 if(e.target.matches('input,select,textarea,[contenteditable="true"]'))return;
 if(escape&&!$('tool-context').classList.contains('hide')){e.preventDefault();closeToolContext();return}
 if(escape&&toolDrag){e.preventDefault();finishToolDrag(null,true);return}
 if(escape&&mode){e.preventDefault();mode=null;bad=null;msg('Pose ou déplacement annulé.');render();return}
 if(selected&&(escape||del)){e.preventDefault();removeSelected()}
}

function selectPiece(k){if(!pieces[k])return;activePiece=k;$('piece').value=k;mode=null;selected=null;bad=null;render()}
function selectNextPiece(){activePiece=Object.keys(pieces).find(k=>!aligned(k))||Object.keys(pieces)[0];$('piece').value=activePiece}
const faceDirection={gauche:0,bas:1,droite:2,haut:3};
function stopMatches(t,ref){
 if(t.type!==refType(ref))return false;
 if(ref.support)return t.x===ref.trou_xy[0]&&t.y===ref.trou_xy[1]&&t.dir===faceDirection[ref.face_piece]&&t.reach===ref.portee;
 const c=volumes(t).map(w=>contact(level.pieces[ref.piece],w)).find(Boolean);
 if(!c)return false;
 const [dx,dy]=dirs[faceDirection[ref.face_piece]];
 return c.n[0]===dx&&c.n[1]===dy;
}
function stopAssignments(){
 const remaining=tools.filter(isSupport),missing=[];
 for(const ref of level.solution_butees){
  const exact=remaining.findIndex(t=>t.x===ref.trou_xy[0]&&t.y===ref.trou_xy[1]&&stopMatches(t,ref));
  const index=exact>=0?exact:remaining.findIndex(t=>stopMatches(t,ref));
  if(index<0)missing.push(ref);else remaining.splice(index,1);
 }
 return missing;
}
function guidedClampClear(t){
 if(validate(t)||torchConflict(t))return false;
 if(isGrip(t))return true;
 const open=openedClamp(t);if(validate(open))return false;
 return !allBoxes().some(b=>volumes(open).some(w=>isLift()?span(b.x,w.x)>EPS&&span(b.y,w.y)>EPS&&w.z[1]>b.z[0]+EPS:swept(b,w,1000,0)<1-EPS));
}
function nextReference(type){
 if(type==='stop'){
  const ref=stopAssignments()[0];if(!ref)return null;
  const [x,y]=ref.trou_xy,dir=faceDirection[ref.face_piece],actualType=refType(ref);
  const exact={type:actualType,x,y,dir,reach:ref.portee,score:ref.portee};
  const works=t=>!validate(t)&&stopMatches(t,ref)&&!torchConflict(t)&&!Object.values(level.pieces).some(p=>volumes(t).some(w=>overlap(p,w)));
  if(works(exact))return {ref,t:exact};
  const alternatives=holes.flatMap(([hx,hy])=>fits(actualType,hx,hy,dir)).filter(works).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y));
  return alternatives[0]?{ref,t:alternatives[0]}:null;
 }
 const held=new Set(tools.filter(t=>isClamp(t)&&!t.open).map(heldPiece));
 const k=Object.keys(pieces).find(key=>!held.has(key));if(!k)return null;
 for(const ref of level.serrages_reference||[]){
  if(isGrip(ref)){if(ref.piece!==k)continue;const parent=tools.find(t=>t.type==='angle'&&t.x===ref.support_xy[0]&&t.y===ref.support_xy[1]);const t=gripCandidate(ref.type,parent,{...ref,opening:null});if(t&&heldPiece(t)===k&&guidedClampClear(t))return {ref,t,piece:k};continue}
  if(ref.type==='sideClamp'){
   if(ref.piece!==k)continue;
   const support=tools.find(t=>t.type==='angle'&&t.x===ref.support_xy[0]&&t.y===ref.support_xy[1]);
   if(support){const t=sideCandidate(support,ref);if(t&&heldPiece(t)===k&&guidedClampClear(t))return {ref,t,piece:k}}
   continue;
  }
  if(ref.piece&&ref.piece!==k)continue;const [x,y]=ref.trou_xy,t={type:'clamp',x,y,dir:ref.direction,height:pieces[k].b.z[1],reach:ref.reach??159,cross:ref.cross??CLAMP.defaultCross,score:0};
  if(heldPiece(t)===k&&guidedClampClear(t))return {ref,t,piece:k};
 }
 const options=holes.flatMap(([x,y])=>fits('clamp',x,y)).filter(t=>heldPiece(t)===k&&guidedClampClear(t)).sort((a,b)=>a.score-b.score);
 return options[0]?{ref:null,t:options[0],piece:k}:null;
}
function guidedMove(k){
 const a=pieces[k].b,b=level.pieces[k];
 const dx=center(b.x)-center(a.x),dy=center(b.y)-center(a.y);
 return Math.abs(dx)>=Math.abs(dy)?{dir:dx>=0?0:2,remaining:Math.abs(dx)}:{dir:dy>=0?1:3,remaining:Math.abs(dy)};
}
function looseClamp(){
 return tools.find(t=>isClamp(t)&&!t.open&&!heldPiece(t)&&pieceUnderPad(t));
}
function updateGuide(){
 const guide=$('guide'), text=$('guide-text'), action=$('guide-action');
 guideTarget=null;guide.classList.toggle('hide',!guided);
 action.classList.add('hide');
 if(!guided)return;
 if(phase===0){
  const missing=stopAssignments(),n=nextReference('stop'),done=level.solution_butees.length-missing.length;
  if(n){
   guideTarget=n.t;const r=n.ref,why=r.piece==='A'?(r.face_piece==='haut'?'La butée en bout fixe A dans sa longueur.':'Deux appuis latéraux fixent A et son angle.'):'Deux appuis latéraux fixent B. A sert de butée en bout.';
   text.textContent=(done+1)+'/'+level.solution_butees.length+' · '+(n.ref.support?'Pose l’équerre qui recevra le serre-joint latéral.':n.t.type==='angle'?'Place la joue de l’équerre contre la pièce.':why)+' Glisse l’outil sur le rond jaune.';
   action.textContent='Poser '+(n.t.type==='angle'?'cette équerre':'cette butée');action.classList.remove('hide');action.disabled=!!validate(n.t);
  }else text.textContent=missing.length?'Aucun trou conseillé n’est libre pour cet appui. Déplace un outil qui gêne.':'Les appuis sont en place. Passe à la mise en position.';
 }else if(phase===1){
  const k=Object.keys(pieces).find(k=>!aligned(k));
  if(!k)text.textContent='Toutes les pièces sont sur le contour. On peut les serrer.';
  else {const step=guidedMove(k),symbols=['→','↑','←','↓'];text.textContent='Plat '+k+' : glisse-le vers le contour. Tu peux aussi le pousser vers '+directionNames[step.dir]+'.';action.textContent='Pousser '+k+' '+symbols[step.dir];action.disabled=false;action.classList.remove('hide')}
 }else if(phase===2){
  const loose=looseClamp();
  if(loose){
   if(isGrip(loose)){text.textContent='Pince '+loose.id+' : règle son ouverture à '+loose.thickness+' mm pour mettre les deux mors au contact.';action.textContent='Régler la pince';action.classList.remove('hide');action.disabled=false;return}
   const key=pieceUnderPad(loose),distance=clampCross(loose)-(loose.type==='sideClamp'?sideTargetHeight(loose,key):pieces[key].b.z[1]);
   text.textContent=distance<CLAMP.extensionMin||distance>CLAMP.extensionMax?'Serre-joint '+loose.id+' : le patin est hors course. Ajuste la hauteur du bras.':'Serre-joint '+loose.id+' : le patin ne touche pas encore le plat '+key+'. Visse jusqu’au contact.';
   action.textContent='Régler ce serre-joint';action.classList.remove('hide');action.disabled=false;return;
  }
  const n=nextReference('clamp');
  if(n){guideTarget=n.t;if(isGrip(n.t)){text.textContent='Glisse '+names[n.t.type]+' sur l’équerre repérée. Épaisseur à brider : '+n.t.thickness+' mm.';action.textContent='Poser cette pince';action.classList.remove('hide');action.disabled=!!validate(n.t);return}text.textContent=n.t.type==='sideClamp'?'Maintiens le gousset. Glisse le serre-joint latéral sur l’équerre jaune, puis règle son patin.':'Maintiens la pièce '+n.piece+'. Glisse le serre-joint au trou jaune, avec le patin sur la pièce.';action.textContent='Poser ce serre-joint';action.classList.remove('hide');action.disabled=!!validate(n.t)}
  else text.textContent=Object.keys(pieces).every(k=>tools.some(t=>isClamp(t)&&!t.open&&heldPiece(t)===k))?'Chaque plat est maintenu. Contrôle les appuis et la zone rouge.':'Aucun serrage compatible trouvé. Vérifie le contour et déplace les outils gênants.';
 }else if(phase===3)text.textContent=stars[0]&&stars[1]?'Les pièces sont maintenues et les joints sont libres. Pointe-les.':'Lis le diagnostic, sélectionne l’outil concerné ou le plat libre et corrige.';
 else if(phase===4)text.textContent=tools.some(t=>isClamp(t)&&!t.open)?'Libère les serrages avant de déplacer le bloc. Les pinces manuelles se décrochent ; les montants S22 restent fixés.':(isLift()?'Lève le montage jusqu’à dégager tous les outils.':'Glisse maintenant le bloc vers le bord indiqué. Il doit dépasser entièrement le bord.');
 else text.textContent='Chaque règle réussie rapporte une étoile. Tu peux recommencer.';
}
function guideAction(){
 if(phase===2&&looseClamp()){selectTool(looseClamp());return}
 if(phase===0||phase===2){
  const n=nextReference(phase===0?'stop':'clamp');if(!n)return;
  mode=n.t.type;toolOrientation[n.t.type]=null;selected=null;if(n.t.type==='sideClamp'){clampReachMode=n.t.reach;clampCrossSetting=n.t.cross;clampScrewMode=null;sideHole=n.t.hole;sideArmAngle=n.t.angle}const t=placeTool({...n.t});
  if(t)msg(names[t.type]+' n° '+t.id+' posé.');render();
 }else if(phase===1){
  const k=Object.keys(pieces).find(k=>!aligned(k));if(!k)return;activePiece=k;mode=null;selected=null;const step=guidedMove(k),[dx,dy]=dirs[step.dir],d=Math.min(MOVE_STEP,step.remaining+20);translate([k],dx*d,dy*d);if(aligned(k)){selectNextPiece();render()}
 }
}

function msg(s){$('message').textContent=s;}
function save(){
 if(phase===5&&!resultRecorded&&!practiceReference){
  const n=starsCount(),key=missionKey(),old=missionRecords[key]||{best:0,attempts:0};
  missionRecords[key]={best:Math.max(n,old.best),attempts:old.attempts+1};resultRecorded=true;
  if(n===3&&missionList().every(m=>missionRecords[missionKey(m)]?.best===3)&&!completed.includes(level.id))completed.push(level.id);
 }
 try{
  const previous=JSON.parse(localStorage.getItem(KEY)||'{}');
  localStorage.setItem(KEY,JSON.stringify({classroom,completed,best:Math.max(previous.best||0,phase===5&&!practiceReference?starsCount():0),missionRecords,lastMission:missionId,lastLevel:level.id}));
 }catch{} updateLevels();
}
function stopBox(t){const [dx,dy]=dirs[t.dir], d=t.reach-75;return rect(t.x+dx*d,t.y+dy*d,dx?150:50,dy?150:50,0,18)}
function pad(t){const [dx,dy]=toolDir(t),r=clampReach(t);return [t.x+r*dx,t.y+r*dy]}
function sidePoint(t,u,v,w=0){
 const sign=t.open?-1:1,a=t.arm.map(x=>x*sign),n=t.normal;
 const c=[a[1]*n[2]-a[2]*n[1],a[2]*n[0]-a[0]*n[2],a[0]*n[1]-a[1]*n[0]];
 return t.mount.map((x,i)=>x+u*a[i]+v*n[i]+w*c[i]);
}
function sideBox(t,u0,u1,v0,v1,w0,w1){
 const points=[];for(const u of [u0,u1])for(const v of [v0,v1])for(const w of [w0,w1])points.push(sidePoint(t,u,v,w));
 return box(...[0,1,2].map(i=>[Math.min(...points.map(p=>p[i])),Math.max(...points.map(p=>p[i]))]));
}
function sideTargetHeight(t,key){
 const axis=t.normal[0]?'x':'y',i=axis==='x'?0:1,face=pieces[key].b[axis][t.normal[i]>0?1:0];
 return (face-t.mount[i])*t.normal[i];
}
function sideCandidate(support,config={}){
 if(!support||support.type!=='angle')return null;
 const [dx,dy]=dirs[support.dir],angle=config.angle??30,a=angle*Math.PI/180;
 const reach=config.reach??70,cross=config.cross??50,hole=config.hole??137.5;
 const t={type:'sideClamp',x:support.x,y:support.y,dir:support.dir,support:support.id,hole,angle,reach,cross,
  mount:[support.x+(support.reach-18)*dx,support.y+(support.reach-18)*dy,hole],normal:[-dx,-dy,0],
  arm:[dy*Math.cos(a),-dx*Math.cos(a),-Math.sin(a)],height:0,score:0};
 const key=pieceUnderPad(t),target=key?sideTargetHeight(t,key):-35;
 return Object.assign(t,verticalSetting(cross,target,config.screw??null));
}
function pieceUnderPad(t){
 if(isGrip(t))return gripStillMounted(t)?t.piece:null;
 if(t.type==='sideClamp'){
  const point=sidePoint(t,t.reach,0),axis=t.normal[0]?'y':'x',i=axis==='x'?0:1;
  return Object.keys(pieces).find(k=>{const b=pieces[k].b;return point[i]>b[axis][0]+EPS&&point[i]<b[axis][1]-EPS&&point[2]>b.z[0]+EPS&&point[2]<b.z[1]-EPS})||null;
 }
 const [x,y]=pad(t);
 return Object.keys(pieces).map(k=>({k,z:Math.max(-Infinity,...pieceSolids(k,pieces[k].b).filter(b=>x>b.x[0]+EPS&&x<b.x[1]-EPS&&y>b.y[0]+EPS&&y<b.y[1]-EPS).map(b=>b.z[1]))})).filter(o=>Number.isFinite(o.z)).sort((a,b)=>b.z-a.z)[0]?.k||null;
}
function padHeight(t,key){const [x,y]=pad(t);return Math.max(-Infinity,...pieceSolids(key,pieces[key].b).filter(b=>x>b.x[0]+EPS&&x<b.x[1]-EPS&&y>b.y[0]+EPS&&y<b.y[1]-EPS).map(b=>b.z[1]))}
function heldPiece(t){
 if(isGrip(t))return gripStillMounted(t)&&!t.open&&Math.abs(t.opening-t.thickness)<.01?t.piece:null;
 const key=pieceUnderPad(t);
 return key&&!t.open&&Math.abs(clampHeight(t)-(t.type==='sideClamp'?sideTargetHeight(t,key):padHeight(t,key)))<EPS?key:null;
}
function orientedEnvelope(t,x0,x1,width,z0,z1){
 const [dx,dy]=toolDir(t),length=x1-x0,c=(x0+x1)/2;
 return rect(t.x+dx*c,t.y+dy*c,length*Math.abs(dx)+width*Math.abs(dy),length*Math.abs(dy)+width*Math.abs(dx),z0,z1);
}
function volumes(t){
 if(isGrip(t))return gripVolumes(t);
 if(t.type==='stop225'||t.type==='stop500'){const L=t.type==='stop225'?225:500,w=t.type==='stop225'?50:100;return [orientedEnvelope(t,t.reach-L,t.reach,w,0,18),rect(t.x,t.y,40,40,18,52)]}
 if(t.type==='prism')return [rect(t.x,t.y,50,50,0,12)];
 if(t.type==='stop')return [stopBox(t),rect(t.x,t.y,34,34,18,52)];
 if(t.type==='angle')return [orientedEnvelope(t,t.reach-175,t.reach,50,0,18),orientedEnvelope(t,t.reach-18,t.reach,50,18,175),rect(t.x,t.y,34,34,18,52)];
 if(t.type==='sideClamp'){
  const r=t.reach,c=t.cross,h=t.height;
  return [sideBox(t,-20,20,0,14,-20,20),sideBox(t,-15,15,6,300,-7,7),
   sideBox(t,r-185,r+15,c-5,c+5,-15,15),sideBox(t,r-20,r+20,h,h+CLAMP.pad+CLAMP.shaft+CLAMP.handle,-20,20),
   sideBox(t,-22.5,22.5,c-20,c+20,-22.5,22.5),sideBox(t,-41,-21,c-18,c+18,-18,18)];
 }
 const [px,py]=pad(t),r=clampReach(t),cross=clampCross(t),padBottom=clampHeight(t);
 return [
  rect(t.x,t.y,40,40,0,14),
  orientedEnvelope(t,-15,15,14,6,CLAMP.postTop),
  orientedEnvelope(t,r-185,r+15,30,cross-5,cross+5),
  rect(px,py,CLAMP.padDiameter,CLAMP.padDiameter,padBottom,padBottom+CLAMP.pad+CLAMP.shaft+CLAMP.handle),
  orientedEnvelope(t,-22.5,22.5,45,cross-20,cross+20),
  orientedEnvelope(t,-41,-21,36,cross-18,cross+18)
 ];
}
function allBoxes(){return Object.entries(pieces).flatMap(([k,p])=>pieceSolids(k,p.b))}
function envelopeBounds(vv){
 return box([Math.min(...vv.map(b=>b.x[0])),Math.max(...vv.map(b=>b.x[1]))],
 [Math.min(...vv.map(b=>b.y[0])),Math.max(...vv.map(b=>b.y[1]))],
 [Math.min(...vv.map(b=>b.z[0])),Math.max(...vv.map(b=>b.z[1]))]);
}
function collisionData(){
 if(collisionContext&&collisionContext.source===tools&&collisionContext.count===tools.length&&collisionContext.version===toolVersion)return collisionContext;
 const entries=[],occupied=new Map(),counts={stop:0,angle:0,clamp:0,sideClamp:0,grip:0,swivel:0,stop225:0,stop500:0,prism:0},flat=[];
 for(const t of tools){const vv=volumes(t),entry={t,vv,bounds:envelopeBounds(vv)};entries.push(entry);if(!attached(t))occupied.set(t.x+','+t.y,t);counts[t.type]++;for(const b of vv)flat.push({b,t})}
 collisionContext={source:tools,count:tools.length,version:toolVersion,entries,occupied,counts,flat};
 return collisionContext;
}
function validate(t,except=null){
 const ctx=collisionData(),occupied=ctx.occupied.get(t.x+','+t.y);
 if(isGrip(t)){
  const parent=tools.find(o=>o.id===t.support&&o.type==='angle');
  if(!parent||!gripStillMounted(t))return 'Les deux mors doivent entourer la pièce et la joue de l’équerre.';
  if(t.opening<t.thickness-EPS)return 'Ouverture trop faible : les mors entrent dans la pièce.';
  if(t.opening>gripMaximum(t.type))return 'Ouverture hors capacité de cette pince.';
 }else if(t.type==='sideClamp'){
  const parent=tools.find(o=>o.id===t.support&&o.type==='angle');
  if(!parent||!([37.5,87.5,137.5].includes(t.hole)))return 'Choisis un trou réel de la joue d’une équerre.';
  if(tools.some(o=>o!==except&&o.type==='sideClamp'&&o.support===t.support&&o.hole===t.hole))return 'Ce trou de joue est occupé.';
 }else{
  if(!isGridHole(t.x,t.y))return 'Choisis un trou de la grille.';
  if(occupied&&occupied!==except)return 'Ce trou est déjà occupé.';
 }
 if(except?.type==='angle'&&(t.x!==except.x||t.y!==except.y||t.dir!==except.dir||t.reach!==except.reach)&&tools.some(o=>attached(o)&&o.support===except.id))return 'Retire d’abord le serre-joint monté sur cette équerre.';
 if((isScrewClamp(t)?clampCount(except):ctx.counts[t.type]-(except?.type===t.type?1:0))>=toolLimit(t.type))return 'Stock du défi épuisé. Retire ou réutilise un outil.';
 const vv=volumes(t),bounds=envelopeBounds(vv);
 if(!attached(t)&&(isSupport(t)?vv:[vv[0]]).some(v=>v.x[0]<-750||v.x[1]>750||v.y[0]<-500||v.y[1]>500||v.z[0]<0))return 'Pied de l’outil hors du plateau.';
 if(t.type==='angle'&&(t.reach<36||t.reach>142))return 'Portée hors lumière de l’équerre.';
 if(isScrewClamp(t)){
  if(clampReach(t)<REACH_MIN||clampReach(t)>REACH_MAX||clampCross(t)<CLAMP.crossMin||clampCross(t)>CLAMP.crossMax||clampExtension(t)<CLAMP.extensionMin||clampExtension(t)>CLAMP.extensionMax)return 'Réglage hors course. La vis doit rester engagée dans sa douille.';
  if(t.type==='clamp'&&clampHeight(t)<0)return 'Le patin traverse le plateau. Remonte le bras ou desserre la vis.';
  if(!t.open){
   const key=pieceUnderPad(t);
   if(!key)return 'Place le patin au-dessus d’un plat. Oriente le bras ou choisis un autre trou.';
   if(clampHeight(t)<(t.type==='sideClamp'?sideTargetHeight(t,key):padHeight(t,key))-EPS)return 'Le patin bute sur le plat. Desserre la vis ou remonte le bras.';
  }
 }
 for(const [k,p] of Object.entries(pieces)){if(isGrip(t)&&k===t.piece)continue;for(const b of pieceSolids(k,p.b))if(overlap(bounds,b)&&vv.some(v=>overlap(v,b)))return 'Cet outil entre dans une pièce.'}
 for(const entry of ctx.entries){
  if(entry.t===except||(isGrip(t)&&entry.t.id===t.support)||!overlap(bounds,entry.bounds))continue;
  if(vv.some(v=>entry.vv.some(w=>overlap(v,w))))return 'Cet outil entre dans un autre outil.';
 }
 return '';
}
function isGridHole(x,y){
 return (x>=-650&&x<=650&&y>=-400&&y<=400&&(x+650)%100===0&&(y+400)%100===0)||
 (x>=-700&&x<=700&&y>=-450&&y<=450&&(x+700)%100===0&&(y+450)%100===0);
}
function reachInterval(p,x,y,dx,dy){
 let lo=REACH_MIN,hi=REACH_MAX;
 for(const [a,d,r] of [[x,dx,p.x],[y,dy,p.y]]){
  if(Math.abs(d)<EPS){if(a<=r[0]||a>=r[1])return null;continue}
  const a0=(r[0]-a)/d,a1=(r[1]-a)/d;
  lo=Math.max(lo,Math.min(a0,a1)+.1);hi=Math.min(hi,Math.max(a0,a1)-.1);
 }
 return lo<=hi?[lo,hi]:null;
}
function fits(type,x,y,dir=null,reachSetting=null,crossSetting=CLAMP.defaultCross,screwSetting=null){
 const options=[];
 if(type==='clamp'){
  for(const d of orientationOrder.clamp){
   if(dir!==null&&d!==dir)continue;
   const [dx,dy]=clampDirs[d];
   for(const {b:p} of Object.values(pieces)){
    const interval=reachInterval(p,x,y,dx,dy);if(!interval)continue;
    const [lo,hi]=interval;
    const candidates=reachSetting===null?[Math.min(hi,Math.max(lo,159)),(lo+hi)/2,lo,hi]:[reachSetting];
    const unique=new Set();
    for(const value of candidates){
     const reach=Math.min(hi,Math.max(lo,Math.round(value)));
     if(reachSetting!==null&&Math.abs(reach-reachSetting)>.01||unique.has(reach))continue;unique.add(reach);
     const px=x+reach*dx,py=y+reach*dy,edge=Math.min(px-p.x[0],p.x[1]-px,py-p.y[0],p.y[1]-py);
     options.push({type,x,y,dir:d,reach:Math.round(reach*10)/10,...verticalSetting(crossSetting,p.z[1],screwSetting),score:-edge+Math.abs(159-reach)*.001});
    }
   }
  }
 }else for(let d=0;d<4;d++){
  if(dir!==null&&d!==dir)continue;
  const [dx,dy]=dirs[d],axis=dx?'x':'y',side=dx?'y':'x',sign=dx||dy,a=dx?x:y,b=dx?y:x;
  for(const p of Object.values(level.pieces)){
   if(b+25<=p[side][0]||b-25>=p[side][1])continue;
   const dist=(p[axis][sign>0?0:1]-a)*sign;
   if(dist>=(type==='angle'?36:25)&&dist<=(type==='angle'?142:125))options.push({type,x,y,dir:d,reach:dist,score:dist});
  }
 }
 if(type==='angle')for(const ref of level.solution_butees.filter(r=>r.support&&refType(r)==='angle')){const d=faceDirection[ref.face_piece];if(x===ref.trou_xy[0]&&y===ref.trou_xy[1]&&(dir===null||dir===d))options.unshift({type,x,y,dir:d,reach:ref.portee,score:-1000})}
 return options.sort((a,b)=>a.score-b.score);
}
function fit(type,x,y,dir=null,except=null,reachSetting=null,crossSetting=CLAMP.defaultCross,screwSetting=null){
 const options=fits(type,x,y,dir,reachSetting,crossSetting,screwSetting);
 for(const option of options)if(!validate(option,except))return option;
 return options[0]||{type,x,y,dir:dir??0,reach:type==='clamp'?(reachSetting??159):75,...verticalSetting(crossSetting,8,screwSetting),score:999};
}
function placeTool(t,existing=null){
 const err=validate(t,existing);
 if(err){msg(err);return null}
 if(phase>=4){msg('Le montage est déjà pointé.');return null}
 invalidate();
 if(existing){
  Object.assign(existing,t);toolVersion++;selected=existing;mode=null;bad=null;
  msg(names[existing.type]+' n° '+existing.id+' déplacé.');render();pulseAt(existing.x,existing.y,0x53e68b,existing.type==='clamp'?235:55);return existing;
 }
 t.id=nextId++;tools.push(t);toolVersion++;selected=null;bad=null;
 msg(names[t.type]+' n° '+t.id+' posé.');render();pulseAt(t.x,t.y,0x53e68b,t.type==='clamp'?235:55);return t;
}
function add(type,x,y,dir=null,reach=null){
 const t=fit(type,x,y,dir??toolOrientation[type],null,type==='clamp'?reach:null,CLAMP.defaultCross);
 if(isSupport(t)&&reach!==null)t.reach=reach;
 return placeTool(t);
}
function contact(a,b){
 if(span(a.z,b.z)<=EPS)return null;
 for(const axis of ['x','y']){
  const other=axis==='x'?'y':'x';
  if(span(a[other],b[other])<=EPS)continue;
  for(const s of [-1,1]){
   const f=a[axis][s===1?0:1];
   if(Math.abs(f-b[axis][s===1?1:0])>EPS)continue;
   const q=(Math.max(a[other][0],b[other][0])+Math.min(a[other][1],b[other][1]))/2,z=(Math.max(a.z[0],b.z[0])+Math.min(a.z[1],b.z[1]))/2;
   return axis==='x'?{p:[f,q,z],n:[s,0,0]}:{p:[q,f,z],n:[0,s,0]};
  }
 }
 return null;
}
function row(c,b,id){
 const [x,y,z]=c.p.map((v,i)=>v-center(b[['x','y','z'][i]])),[u,v,w]=c.n;
 return {v:[u,v,w,(y*w-z*v)/100,(z*u-x*w)/100,(x*v-y*u)/100],id};
}
function reduced(rows){
 const a=rows.map(r=>({v:[...r.v],ids:[r.id]}));let n=0;
 for(let j=0;j<6;j++){
  const k=a.findIndex((r,i)=>i>=n&&Math.abs(r.v[j])>EPS);if(k<0)continue;
  [a[n],a[k]]=[a[k],a[n]];const q=a[n].v[j];a[n].v=a[n].v.map(v=>v/q);
  for(let i=0;i<a.length;i++)if(i!==n){const f=a[i].v[j];if(Math.abs(f)>EPS){a[i].v=a[i].v.map((v,k)=>v-f*a[n].v[k]);a[i].ids=[...new Set([...a[i].ids,...a[n].ids])];}}
  n++;
 }return {rank:n,locked:Array.from({length:6},(_,j)=>{const r=a.find(r=>Math.abs(r.v[j]-1)<EPS&&r.v.every((v,k)=>k===j||Math.abs(v)<EPS));return r?r.ids:null})};
}
function constraints(key, fixed){
 if(level.extension)return extensionConstraints(key,fixed);
 const b=pieces[key].b, rows=[];
 if(b.z[0]===0&&b.x[0]>=-750&&b.x[1]<=750&&b.y[0]>=-500&&b.y[1]<=500){
  [[b.x[0],b.y[0]],[b.x[1],b.y[0]],[b.x[0],b.y[1]]].forEach((p,i)=>rows.push(row({p:[...p,0],n:[0,0,1]},b,i+1)));
 }
 for(const t of tools.filter(isSupport)){const c=volumes(t).map(w=>contact(b,w)).find(Boolean);if(c)rows.push(row(c,b,t.id));}
 for(const k of fixed){
  if(k===key)continue;const base=pieces[k].b,c=contact(b,base);if(c)rows.push(row(c,b,'pièce '+k));
  if(Math.abs(b.z[0]-base.z[1])<EPS&&span(b.x,base.x)>EPS&&span(b.y,base.y)>EPS){
   const x0=Math.max(b.x[0],base.x[0]),x1=Math.min(b.x[1],base.x[1]),y0=Math.max(b.y[0],base.y[0]),y1=Math.min(b.y[1],base.y[1]);
   for(const p of [[x0,y0],[x1,y0],[x0,y1]])rows.push(row({p:[...p,b.z[0]],n:[0,0,1]},b,'pièce '+k));
  }
 }
 const hold=tools.some(t=>isClamp(t)&&heldPiece(t)===key);
 const aligned=['x','y','z'].every(a=>b[a].every((v,i)=>Math.abs(v-level.pieces[key][a][i])<EPS));
 return {...reduced(rows),hold,aligned,hyper:rows.length>6};
}
function iso(){
 const keys=Object.keys(pieces),fixed=[];let change=true;
 while(change){change=false;for(const k of keys)if(!fixed.includes(k)){const r=constraints(k,fixed);if((r.rank===6||r.symmetric)&&r.hold&&r.aligned){fixed.push(k);change=true}}}
 return Object.fromEntries(keys.map(k=>[k,constraints(k,fixed.includes(k)?fixed.slice(0,fixed.indexOf(k)):fixed)]));
}
// Distance réelle entre le joint et le rectangle de l'organe dans le plan du plateau.
function pointSegmentDistance(p,a,b){
 const dx=b[0]-a[0],dy=b[1]-a[1],l2=dx*dx+dy*dy;
 const f=l2?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l2)):0;
 return Math.hypot(p[0]-a[0]-f*dx,p[1]-a[1]-f*dy);
}
function segmentRectDistance(a,b,x,y){
 let enter=0,leave=1;
 for(const [i,r] of [[0,x],[1,y]]){
  const d=b[i]-a[i];
  if(Math.abs(d)<EPS){if(a[i]<r[0]||a[i]>r[1]){enter=1;leave=0;break}}
  else {const t0=(r[0]-a[i])/d,t1=(r[1]-a[i])/d;enter=Math.max(enter,Math.min(t0,t1));leave=Math.min(leave,Math.max(t0,t1));}
 }
 if(enter<=leave)return 0;
 const pointRect=p=>Math.hypot(Math.max(x[0]-p[0],p[0]-x[1],0),Math.max(y[0]-p[1],p[1]-y[1],0));
 return Math.min(pointRect(a),pointRect(b),...[x[0],x[1]].flatMap(u=>[y[0],y[1]].map(v=>pointSegmentDistance([u,v],a,b))));
}
function torchConflict(t){
 if(level.extension)return volumes(t).some(b=>level.joints.some(j=>{const x=b.x.slice(),y=b.y.slice();if(j.approche){for(const [i,r] of [[0,x],[1,y]]){const dir=j.approche[i];if(dir>0)r[0]=Math.max(r[0],j.de[i]+EPS);if(dir<0)r[1]=Math.min(r[1],j.de[i]-EPS);if(r[1]<=r[0])return false}}const z0=Math.min(j.de[2],j.a[2]),z1=Math.max(j.de[2],j.a[2]);if(b.z[1]<=z0+EPS)return false;const dz=Math.max(0,b.z[0]-z1);return Math.hypot(segmentRectDistance(j.de,j.a,x,y),dz)<TORCH_RADIUS-EPS}));
 return volumes(t).some((b,index)=>level.joints.some(j=>{
  if(b.z[1]<=j.de[2]+EPS)return false;
  if(j.cote_torche==='+y'){
   if(span(b.x,[Math.min(j.de[0],j.a[0]),Math.max(j.de[0],j.a[0])])<=EPS||b.y[1]<=j.de[1]+EPS)return false;
   return Math.hypot(Math.max(0,b.y[0]-j.de[1]),Math.max(0,b.z[0]-j.de[2]))<TORCH_RADIUS-EPS;
  }
  let a=j.de,z=j.a,x=b.x,y=b.y;
  if(t.type==='clamp'&&index===2){
   const [dx,dy]=toolDir(t),c=clampReach(t)-85,cx=t.x+dx*c,cy=t.y+dy*c;
   const local=p=>[(p[0]-cx)*dx+(p[1]-cy)*dy,-(p[0]-cx)*dy+(p[1]-cy)*dx];
   a=local(a);z=local(z);x=[-100,100];y=[-15,15];
  }
  return segmentRectDistance(a,z,x,y)<TORCH_RADIUS-EPS;
 }));
}
function torchHits(){return tools.filter(torchConflict)}
function swept(a,b,dx,dy){
 if(span(a.z,b.z)<=EPS)return 1;
 let enter=-Infinity,leave=Infinity;
 for(const [k,d] of [['x',dx],['y',dy]]){
  if(Math.abs(d)<EPS){if(span(a[k],b[k])<=EPS)return 1;continue}
  const t1=(b[k][0]-a[k][1])/d,t2=(b[k][1]-a[k][0])/d;
  enter=Math.max(enter,Math.min(t1,t2));leave=Math.min(leave,Math.max(t1,t2));
 }
 return enter<leave-EPS&&leave>EPS&&enter<1&&enter>=-EPS?Math.max(0,enter):1;
}
function translate(keys,dx,dy,exit=false){
 if(!exit&&level.id==='N3'&&keys.includes('P')&&pieces.G){msg('La platine est présentée. Fais glisser le gousset sur la platine.');return {f:0,hit:null}}
 const previouslyAligned=new Set(keys.filter(aligned));let f=1,hit=null;
 const obstacles=collisionData().flat.concat(Object.entries(pieces).filter(([k])=>!keys.includes(k)).flatMap(([k,p])=>pieceSolids(k,p.b).map(b=>({b,t:null,k}))));
 for(const k of keys){const a=pieces[k].b;
  for(const o of obstacles)for(const part of pieceSolids(k,a)){const q=swept(part,o.b,dx,dy);if(q<f){f=q;hit=o}}
  if(!exit&&a.z[0]>0){const support=Object.entries(pieces).find(([other,p])=>other!==k&&Math.abs(p.b.z[1]-a.z[0])<EPS)?.[1]?.b;if(support)for(const [axis,d] of [['x',dx],['y',dy]])if(d){const cap=d>0?(support[axis][1]-a[axis][1])/d:(support[axis][0]-a[axis][0])/d;if(cap<f){f=Math.max(0,cap);hit=null}}}
  if(!exit){for(const [axis,d,lim] of [['x',dx,750],['y',dy,500]])if(d){const cap=d>0?(lim-a[axis][1])/d:(-lim-a[axis][0])/d;if(cap<f){f=Math.max(0,cap);hit=null}}}
 }
 keys.forEach(k=>pieces[k].b=shift(pieces[k].b,dx*f,dy*f));
 if(!exit)for(const k of keys)if(aligned(k)&&!previouslyAligned.has(k)){const b=pieces[k].b;pulseAt(center(b.x),center(b.y),0x53e68b,28)}
 if(hit?.t&&(!keys.every(aligned)||exit)){
  const key=hit.t.id,now=performance.now();if(key!==lastImpactKey||now-lastImpactAt>650){lastImpactKey=key;lastImpactAt=now;pulseAt(hit.t.x,hit.t.y,0xff4848,hit.t.type==='clamp'?235:55)}
 }

 if(hit){bad=hit.t||hit.k;flashUntil=performance.now()+1200;
  if(!exit&&keys.every(aligned)){bad=null;msg('Pièce '+keys[0]+' en position.')}
  else msg(hit.t?'Arrêt contre '+names[hit.t.type]+' n° '+hit.t.id+'.':'Arrêt contre la pièce '+hit.k+'.');
 }else if(!exit&&keys.every(aligned)){bad=null;msg('Pièce '+keys[0]+' en position.')}
 if(!exit){cachedIso=null;stars=[null,null,null];}

 if(exit&&(exitSign()>0?Math.min(...allBoxes().map(b=>b.x[0]))>=750-EPS:Math.max(...allBoxes().map(b=>b.x[1]))<=-750+EPS)){phase=5;stars[2]=removed<=level.sortie.max_outils_demontes;msg(stars[2]?(removed?'Ensemble sorti ! '+removed+' démontage(s), dans le budget du défi.':'Ensemble sorti ! Aucun démontage nécessaire.'):'Ensemble sorti. '+removed+' outil(s) démonté(s).');save();}
 if(drag&&phase!==5){updateMovingVisuals();}else render();return {f,hit};
}
function check(){
 report=iso();const list=Object.entries(report);const errors=list.filter(([k,r])=>(r.rank!==6&&!r.symmetric)||!r.hold||!r.aligned);
 const torch= torchHits();stars[0]=!errors.length;stars[1]=!torch.length;stars[2]=null;
 if(errors.length){const [k,r]=errors[0];activePiece=k;$('piece').value=k;bad=k;flashUntil=performance.now()+1400;
  const free=['Tx (gauche/droite)','Ty (haut/bas)','Tz (verticale)','Rx','Ry','Rz (rotation à plat)'].filter((_,i)=>!r.locked[i]);
  msg('Pièce '+k+' : '+(!r.aligned?'hors du contour. Fais-la glisser contre les appuis.':r.rank<6?r.rank+'/6 libertés bloquées. Encore libres : '+free.join(', ')+'. Ajoute les appuis nécessaires.':'serrage manquant. Pose un serrage adapté et règle-le au contact.'));
 }
 else if(torch.length){bad=torch[0];selected=bad;flashUntil=performance.now()+1400;msg(names[bad.type]+' n° '+bad.id+' traverse la zone rouge du pointage. Déplace-le ou retire-le.');}
 else {bad=null;msg(list.some(([k,r])=>r.hyper)?'Contrôle réussi. Attention : montage hyperstatique.':'Contrôle réussi. Tu peux pointer.');}
 phase=3;mode=null;cachedIso=report;render();return [...stars];
}
function start(ref=false){
 stopAutoAdvance();clearArcadeEffects();cancelHintJob();closeToolContext();lastImpactKey=null;lastImpactAt=0;settingUp=true;inventoryStamp='';pieceButtonsStamp='';toolBatchStamp='';
 if(toolDrag)finishToolDrag(null,true);
 if(torch){scene.remove(torch);torch.geometry.dispose();torch.material.dispose();torch=null;}
 if(sparkParticles){scene.remove(sparkParticles);sparkParticles.geometry.dispose();sparkParticles.material.dispose();sparkParticles=null;}
 practiceReference=ref;const m=mission(),preloaded=ref||m.installation==='reference'||m.installation==='appuis';
 resultShown=false;resultRecorded=false;$('result-dialog').classList.add('hide');$('mission-dialog').classList.add('hide');
 guided=ref?true:!!m.aide;
 phase=preloaded?2:0;removed=0;stars=[null,null,null];tools=[];nextId=4;selected=null;bad=null;mode=preloaded?null:'stop';report={};cachedIso=null;pieces={};drag=null;view3d=false;zoomed=true;customView=null;toolOrientation={stop:null,angle:null,clamp:null,sideClamp:null,grip:null,swivel:null};clampReachMode=null;clampCrossSetting=CLAMP.defaultCross;clampScrewMode=null;sideHole=137.5;sideArmAngle=30;gripOpening=null;gripHeight=null;gripEdge=null;hintCache=null;
 Object.entries(level.pieces).forEach(([k,p],i)=>{const [dx,dy]=preloaded?[0,0]:(level.attente?.[k]||[360+60*i,0]);pieces[k]={b:shift(p,dx,dy)};});
 if(level.obstacles)for(const item of level.obstacles){tools.push({...item,id:nextId++,fixed:true});toolVersion++}
 if(preloaded){
  for(const [i,base] of level.solution_butees.entries()){const s=!ref?(m.remplacements_butees||[]).find(r=>r.index===i)||base:base;const d=faceDirection[s.face_piece];add(refType(s),...s.trou_xy,d,s.portee)}
  const clamps=(m.installation==='appuis'&&!ref?[]:(level.serrages_reference||[])).map((s,i)=>!ref?(m.remplacements_serrages||[]).find(r=>r.index===i)||s:s);
  for(const s of clamps){if(isGrip(s)){const t=gripCandidate(s.type,tools.find(o=>o.type==='angle'&&o.x===s.support_xy[0]&&o.y===s.support_xy[1]),s);if(t)placeTool(t)}else if(s.trou_xy){if(s.cross){const [x,y]=s.trou_xy;placeTool({type:'clamp',x,y,dir:s.direction,reach:s.reach,cross:s.cross,height:pieces[s.piece].b.z[1]})}else add('clamp',...s.trou_xy,s.direction,s.reach??159)}else if(s.type==='sideClamp'){const t=sideCandidate(tools.find(o=>o.type==='angle'&&o.x===s.support_xy[0]&&o.y===s.support_xy[1]),s);if(t)placeTool(t)}}
  if(!ref)for(const e of m.extras||[])add(e.type,e.x,e.y,e.dir,e.reach??(e.type==='clamp'?159:null));
  phase=2;selected=null;mode=null;msg(ref?'Solution de référence chargée. Contrôle le montage.':m.description);
 }else msg(m.id==='econome'?'Tu as exactement 5 butées et 2 serre-joints. Choisis bien où les poser.':'La table bloque 3 libertés. Pose les butées autour du contour bleu.');
 settingUp=false;selectNextPiece();render();resize();announceMission();
}
function point(){
 if(!stars[0]||!stars[1]||torch)return;
 phase=4;mode=null;selected=null;bad=null;zoomed=true;view3d=isLift();customView=null;resize();
 msg('Pointage en cours : les pièces vont former un seul bloc.');
 const mesh=new THREE.Mesh(new THREE.SphereGeometry(12,12,8),new THREE.MeshBasicMaterial({color:0xffa51b}));
 torch=mesh;scene.add(mesh);
 const positions=new Float32Array(54),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(positions,3));
 const spark=new THREE.Points(g,new THREE.PointsMaterial({color:0xffd776,size:7,transparent:true,opacity:.9,depthWrite:false}));
 sparkParticles=spark;scene.add(spark);const t0=performance.now();
 function animate(t){
  if(torch!==mesh)return;
  const f=Math.max(0,Math.min(1,(t-t0)/(1200+400*(level.joints.length-1)))),segment=Math.min(level.joints.length-1,Math.floor(f*level.joints.length)),j=level.joints[segment],q=f===1?1:f*level.joints.length-segment,x=j.de[0]+q*(j.a[0]-j.de[0]),y=j.de[1]+q*(j.a[1]-j.de[1]);
  mesh.position.set(x,j.de[2]+15,-y);
  for(let i=0;i<18;i++){
   const age=(f*4+i*.381966)%1,angle=i*2.399963,reach=age*47;
   positions[i*3]=x+Math.cos(angle)*reach;positions[i*3+1]=j.de[2]+7+Math.sin(age*Math.PI)*42;positions[i*3+2]=-y+Math.sin(angle)*reach;
  }
  g.attributes.position.needsUpdate=true;spark.material.opacity=(1-f*.7);draw();
  if(f<1)requestAnimationFrame(animate);else{
   scene.remove(mesh,spark);mesh.geometry.dispose();mesh.material.dispose();spark.geometry.dispose();spark.material.dispose();torch=null;sparkParticles=null;
   msg('Pointage terminé. Ouvre les serre-joints et libère ton montage.');render();
  }
 }
 requestAnimationFrame(animate);render();
}
function openClamps(){
 // Les pinces manuelles se décrochent de la joue sans démontage d'un outil de table.
 tools=tools.filter(t=>!isGrip(t));toolVersion++;selected=null;
 for(const t of tools.filter(t=>isScrewClamp(t)&&!t.open)){const candidate=openedClamp(t);const err=validate(candidate,t);if(err){bad=t;msg('Ouverture impossible : '+err);render();return}Object.assign(t,candidate);toolVersion++}
 msg(isLift()?'Serrages libérés. Lève le montage.':exitSign()>0?'Serrages libérés. Fais glisser l’ensemble vers la droite.':'Serrages libérés. Fais glisser l’ensemble vers la gauche.');render();
}
const material=(color,metalness=.35)=>new THREE.MeshStandardMaterial({color,metalness,roughness:.65});
let mats;
function meshBox(b,mat,parent){const m=new THREE.Mesh(new THREE.BoxGeometry(b.x[1]-b.x[0],b.z[1]-b.z[0],b.y[1]-b.y[0]),mat);m.position.set(center(b.x),center(b.z),-center(b.y));parent.add(m);return m}
function makePiece(b,definition,mat,parent){
 if(definition.parts){const offsets=['x','y','z'].map(a=>b[a][0]-definition[a][0]);return definition.parts.flatMap(part=>makePiece(box(...['x','y','z'].map((a,i)=>part[a].map(v=>v+offsets[i]))),part,mat,parent))}
 if(definition.round?.coped){
 const r=definition.round.diameter/2,inner=r-definition.round.wall,cy=center(b.z),cx=center(b.x),N=48,positions=[],indices=[];
 for(const radius of [r,inner])for(const end of [0,1])for(let i=0;i<N;i++){const a=i/N*Math.PI*2,z=cy+radius*Math.sin(a),x=cx+radius*Math.cos(a),y=end?b.y[1]+r-Math.sqrt(Math.max(0,r*r-(z-cy)*(z-cy))):b.y[0];positions.push(x,z,-y)}
 for(let i=0;i<N;i++){const j=(i+1)%N;indices.push(i,j,N+i,j,N+j,N+i,2*N+i,3*N+i,2*N+j,2*N+j,3*N+i,3*N+j,i,2*N+i,j,j,2*N+i,2*N+j,N+i,N+j,3*N+i,N+j,3*N+j,3*N+i)}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setIndex(indices);geo.computeVertexNormals();const mesh=new THREE.Mesh(geo,mat);parent.add(mesh);return [mesh];
 }
 if(definition.round){const a=definition.round.axis,range=b[a],r=definition.round.diameter/2,L=range[1]-range[0];const shape=new THREE.Shape();shape.absarc(0,0,r,0,Math.PI*2,false);const hole=new THREE.Path();hole.absarc(0,0,r-definition.round.wall,0,Math.PI*2,true);shape.holes.push(hole);const geo=new THREE.ExtrudeGeometry(shape,{depth:L,bevelEnabled:false,curveSegments:32});geo.translate(0,0,-L/2);if(a==='x')geo.rotateY(Math.PI/2);const mesh=new THREE.Mesh(geo,mat);mesh.position.set(center(b.x),center(b.z),-center(b.y));parent.add(mesh);return [mesh]}
 const wall=definition.profil?.includes('tube carré')?3:0;
 if(!wall){const mesh=meshBox(b,mat,parent);return [mesh]}
 const axis=span(b.x,[-Infinity,Infinity])>span(b.y,[-Infinity,Infinity])?'x':'y',side=axis==='x'?'y':'x';
 const sides=[];
 for(const z of [[b.z[0],b.z[0]+wall],[b.z[1]-wall,b.z[1]]])sides.push(box(b.x,b.y,z));
 for(const range of [[b[side][0],b[side][0]+wall],[b[side][1]-wall,b[side][1]]]){
  const panel={...b,[side]:range,z:[b.z[0]+wall,b.z[1]-wall]};sides.push(panel);
 }
 return sides.map(panel=>meshBox(panel,mat,parent));
}
function cylinder(x,y,z0,z1,r,mat,parent){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,z1-z0,16),mat);m.position.set(x,center([z0,z1]),-y);parent.add(m);return m}
function outline(b,mat,parent){
 const target=meshBox(box(b.x,b.y,[.15,.85]),mat,parent);target.material.depthWrite=false;
 const s=6;
 for(const x of b.x)meshBox(rect(x,center(b.y),s,b.y[1]-b.y[0],.9,1.8),mats.targetEdge,parent);
 for(const y of b.y)meshBox(rect(center(b.x),y,b.x[1]-b.x[0],s,.9,1.8),mats.targetEdge,parent);
}
function arrow(x,y,dx,dy,length,parent,color=0xe3b505){
 const o=new THREE.ArrowHelper(new THREE.Vector3(dx,0,-dy),new THREE.Vector3(x,35,-y),length,color,Math.min(50,length*.35),32);
 parent.add(o);
}
function marker(x,y,r,mat,parent){
 const mesh=new THREE.Mesh(new THREE.RingGeometry(r*.55,r,20),mat);mesh.rotation.x=-Math.PI/2;mesh.position.set(x,3,-y);parent.add(mesh);
}
function torchZone(j,parent){
 const [x,y,z]=j.de,[u,v]=j.a,dx=u-x,dy=v-y,len=Math.hypot(dx,dy),angle=Math.atan2(dy,dx);
 const shape=new THREE.Shape();shape.moveTo(0,-TORCH_RADIUS);shape.lineTo(len,-TORCH_RADIUS);
 shape.absarc(len,0,TORCH_RADIUS,-Math.PI/2,Math.PI/2,false);shape.lineTo(0,TORCH_RADIUS);shape.absarc(0,0,TORCH_RADIUS,Math.PI/2,Math.PI*1.5,false);
 const m=new THREE.Mesh(new THREE.ShapeGeometry(shape,16),mats.torchZone);m.rotation.x=-Math.PI/2;m.rotateZ(angle);m.position.set(x,z+1.5,-y);parent.add(m);
 const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x,z+3,-y),new THREE.Vector3(u,j.a[2]+3,-v)]),mats.joint);parent.add(line);
}

function label(text,x,y,z,parent){
 let mat=labelCache.get(text);
 if(!mat){
  const c=document.createElement('canvas');c.width=128;c.height=64;const ctx=c.getContext('2d');ctx.fillStyle='#102e40';ctx.fillRect(3,3,122,58);ctx.fillStyle='white';ctx.font='bold 43px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,64,33);const tex=new THREE.CanvasTexture(c);
  mat=new THREE.SpriteMaterial({map:tex,depthTest:false});labelCache.set(text,mat);
 }
 const sp=new THREE.Sprite(mat);sp.userData.r6SharedGeometry=true;sp.userData.gameLabel=true;sp.position.set(x,z,-y);const units=camera?2*currentView().half/Math.max(1,$('scene').clientWidth):3;sp.scale.set(32*units,16*units,1);parent.add(sp);
}
function toolMesh(t,parent,mat,preview=false,detail=detailState){
 const model=gameToolPose(t,detail,preview);
 parent.add(model);
 return model;
}
function createPreviews(){
 // Static copies of the same scenes: no separate persistent WebGL contexts.
 const previewScene=new THREE.Scene();previewScene.background=new THREE.Color(0xe9ebec);previewScene.environment=R6Tools.environment();
 const light=new THREE.HemisphereLight(0xffffff,0x80919a,1.65);previewScene.add(light);
 const directional=new THREE.DirectionalLight(0xffffff,.8);directional.position.set(200,350,240);previewScene.add(directional);
 for(const [id,t] of [['stop-preview',{type:'stop',dir:0,x:0,y:0,reach:75}],['clamp-preview',{type:'clamp',dir:0,x:0,y:0,height:8}],['angle-preview',{type:'angle',dir:0,x:0,y:0,reach:75}],['sideClamp-preview',{type:'sideClamp',dir:3,x:0,y:0,mount:[0,0,137.5],normal:[0,1,0],arm:[-.866,0,-.5],reach:70,cross:50,height:-35}],['grip-preview',{type:'grip',opening:21,mount:[0,0,80],normal:[0,1],tangent:[1,0]}],['swivel-preview',{type:'swivel',opening:58,mount:[0,0,80],normal:[0,1],tangent:[1,0]}]]){
  const group=new THREE.Group();previewScene.add(group);toolMesh(t,group,mats.steel,false,true);
  const bounds=new THREE.Box3().setFromObject(group),center=bounds.getCenter(new THREE.Vector3()),size=bounds.getSize(new THREE.Vector3());
  const half=Math.max(size.x,size.y,size.z)*.67, cam=new THREE.OrthographicCamera(-half*1.11,half*1.11,half,-half,1,2000);
  cam.position.copy(center).add(new THREE.Vector3(300,290,380));cam.lookAt(center);cam.updateProjectionMatrix();
  renderer.setSize(144,130,false);renderer.render(previewScene,cam);
  const c=document.getElementById(id);c.getContext('2d').drawImage(renderer.domElement,0,0,c.width,c.height);
  previewScene.remove(group);group.traverse(o=>{if(o.geometry&&!o.userData.r6SharedGeometry&&!o.isSprite)o.geometry.dispose()});
 }
 renderedWidth=0;renderedHeight=0;resize();
}

function makeTable(){
 table=R6Tools.makeTable();scene.add(table);
}
function initScene(){
 scene=new THREE.Scene();scene.background=new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue('--stage').trim());scene.environment=R6Tools.environment();
 camera=new THREE.OrthographicCamera(-850,850,600,-600,10,5000);renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<=760?1.25:1.5));renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.86;$('scene').appendChild(renderer.domElement);
 scene.add(new THREE.HemisphereLight(0xffffff,0x87939b,1.45));const l=new THREE.DirectionalLight(0xffffff,.75);l.position.set(500,1200,600);scene.add(l);
 mats={table:material(0x899aa0),leg:material(0x415565),steel:material(0x434c52),bolt:material(0x21292d),yellow:material(0xe4ab28),piece:material(0x4c93c1),bad:material(0xe25b3c),selected:material(0x287a8a),exitEdge:new THREE.MeshBasicMaterial({color:0x249753}),weld:material(0xaa6630),
 target:new THREE.MeshBasicMaterial({color:0x225d93,transparent:true,opacity:.22,depthWrite:false}),targetEdge:new THREE.MeshBasicMaterial({color:0x1e4e9a}),hole:new THREE.MeshBasicMaterial({color:0x1e4e9a,side:THREE.DoubleSide}),hint:new THREE.MeshBasicMaterial({color:0xffd21a,side:THREE.DoubleSide}),ghost:new THREE.MeshBasicMaterial({color:0xffd21a,transparent:true,opacity:.35,depthWrite:false}),
 previewOK:new THREE.MeshBasicMaterial({color:0x15964e,transparent:true,opacity:.57,depthWrite:false}),previewKO:new THREE.MeshBasicMaterial({color:0xd32926,transparent:true,opacity:.62,depthWrite:false}),
 previewRingOK:new THREE.MeshBasicMaterial({color:0x087d38,side:THREE.DoubleSide}),previewRingKO:new THREE.MeshBasicMaterial({color:0xc41d22,side:THREE.DoubleSide}),torchZone:new THREE.MeshBasicMaterial({color:0xe5484d,transparent:true,opacity:.25,depthWrite:false,side:THREE.DoubleSide}),joint:new THREE.LineBasicMaterial({color:0xb81912})};
 ray=new THREE.Raycaster();plane=new THREE.Plane(new THREE.Vector3(0,1,0),0);makeTable();new ResizeObserver(resize).observe($('scene'));resize();
 renderer.domElement.addEventListener('contextmenu',e=>showToolContext(e));renderer.domElement.addEventListener('pointerdown',canvasDown);renderer.domElement.addEventListener('pointermove',canvasMove);renderer.domElement.addEventListener('pointerup',canvasUp);renderer.domElement.addEventListener('pointercancel',e=>canvasUp(e,true));renderer.domElement.addEventListener('lostpointercapture',e=>{if(canvasPointers.has(e.pointerId))canvasUp(e,true)});
}
function currentView(){
 return customView||{half:phase>=4?(zoomed?850:1050):zoomed?580:850,cx:phase>=4?(isLift()?0:350):zoomed?100:0,cy:0};
}
function resize(){
 if(!renderer)return;
 const w=$('scene').clientWidth,h=$('scene').clientHeight;if(!w||!h)return;
 const aspect=w/h,{half,cx,cy}=currentView();
 camera.left=-half;camera.right=half;camera.top=half/aspect;camera.bottom=-half/aspect;
 camera.position.set(cx+(view3d?380:0),view3d?1500:1800,-cy+(view3d?900:.01));camera.up.set(0,0,-1);camera.lookAt(cx,0,-cy);camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
 if(w!==renderedWidth||h!==renderedHeight){renderer.setSize(w,h,false);renderedWidth=w;renderedHeight=h}
 const near=w/(half*2)>=.72;R6Tools.tableLOD(table,near);if(near!==detailState){detailState=near;if(dynamic&&!pinch&&!toolDrag)render()}
 const units=2*half/w;scene.traverse(o=>{if(o.isSprite&&o.userData.gameLabel)o.scale.set(32*units,16*units,1)});
 $('zoom').textContent=customView?'Vue entière':zoomed?'Vue entière':'Zoom travail';$('view').textContent=view3d?'Vue de dessus':'Vue 3D';draw();
}
function drawNow(){if(renderer)renderer.render(scene,camera)}
function draw(){if(!renderer||drawFrame)return;drawFrame=requestAnimationFrame(()=>{drawFrame=0;drawNow()})}
function disposeDynamic(){
 if(!dynamic)return;
 scene.remove(dynamic);
 dynamic.traverse(o=>{
  if(o.geometry&&!o.userData.r6SharedGeometry&&!o.isSprite)o.geometry.dispose();
  if(o.isArrowHelper){o.line.geometry.dispose();o.line.material.dispose();o.cone.geometry.dispose();o.cone.material.dispose();}
 });
}
function paintHintMarkers(list){
 if(!hintLayer||!list.length)return;
 const geo=new THREE.RingGeometry(15,23,16),ring=new THREE.InstancedMesh(geo,mats.hole,list.length),dummy=new THREE.Object3D();dummy.rotation.x=-Math.PI/2;
 list.forEach((t,i)=>{dummy.position.set(t.x,3,-t.y);dummy.updateMatrix();ring.setMatrixAt(i,dummy.matrix)});hintLayer.add(ring);
}
function cancelHintJob(){if(hintJob?.frame)cancelAnimationFrame(hintJob.frame);hintJob=null}
function runHintSlice(job){
 if(hintJob!==job)return;
 if(stateStamp()!==job.stamp){cancelHintJob();return}
 const start=performance.now();
 // Chunk the search so an iPhone can keep receiving touches immediately.
 while(job.index<holes.length){
  const [x,y]=holes[job.index++],ctx=collisionData();
  if(!ctx.occupied.has(x+','+y)||ctx.occupied.get(x+','+y)===job.except){
   const option=fits(job.type,x,y,job.dir,job.reach,job.cross,job.screw).find(o=>!validate(o,job.except));
   if(option)job.result.push(option);
  }
  if(performance.now()-start>=4)break;
 }
 const ms=performance.now()-start;job.total+=ms;job.maxSlice=Math.max(job.maxSlice,ms);
 if(job.index<holes.length){job.frame=requestAnimationFrame(()=>runHintSlice(job));return}
 hintCache={stamp:job.stamp,holes:job.result};highlights=job.result;hintStats={maxSlice:job.maxSlice,total:job.total};
 hintJob=null;paintHintMarkers(highlights);if(!toolDrag?.active)restoreLegend();draw();
}
function placementHints(){
 highlights=[];hintLayer=null;
 const type=mode==='move'?selected?.type:mode;
 if(phase>=4||!type||!['stop','angle','clamp','sideClamp','grip','swivel'].includes(type)){cancelHintJob();return}
 if(isGrip({type})){cancelHintJob();for(const support of tools.filter(t=>t.type==='angle')){const t=gripCandidate(type,support,{opening:gripOpening,height:gripHeight??(guided&&guideTarget?.support===support.id?guideTarget.mount?.[2]:null),edge:gripEdge??(guided&&guideTarget?.support===support.id?guideTarget.edge:null)});if(t&&!validate(t,mode==='move'?selected:null)){highlights.push(t);marker(t.x,t.y,43,mats.hint,dynamic)}}return}
 if(type==='sideClamp'){
  cancelHintJob();for(const support of tools.filter(t=>t.type==='angle')){
   const candidate=sideCandidate(support,{reach:clampReachMode??70,cross:clampCrossSetting,hole:sideHole,angle:sideArmAngle,screw:clampScrewMode});
   if(!validate(candidate,mode==='move'?selected:null)){highlights.push(candidate);marker(support.x,support.y,43,mats.hint,dynamic)}
  }return;
 }
 const guide=guided&&guideTarget&&guideTarget.type===type&&(toolOrientation[type]===null||toolOrientation[type]===guideTarget.dir)&&(type!=='clamp'||(clampReachMode===null&&clampScrewMode===null&&clampCrossSetting===CLAMP.defaultCross))&&!validate(guideTarget,mode==='move'?selected:null);
 if(guide){
  cancelHintJob();highlights=[guideTarget];
  if(type==='stop')meshBox(stopBox(guideTarget),mats.ghost,dynamic);else for(const b of volumes(guideTarget))meshBox(b,mats.ghost,dynamic);
  marker(guideTarget.x,guideTarget.y,33,mats.hint,dynamic);marker(guideTarget.x,guideTarget.y,42,mats.hint,dynamic);return;
 }
 const stamp=stateStamp();hintLayer=new THREE.Group();dynamic.add(hintLayer);
 if(hintCache?.stamp===stamp){cancelHintJob();highlights=hintCache.holes;paintHintMarkers(highlights);return}
 if(hintJob?.stamp===stamp)return;
 cancelHintJob();
 const job={stamp,type,except:mode==='move'?selected:null,dir:toolOrientation[type],reach:type==='clamp'?clampReachMode:null,cross:clampCrossSetting,screw:clampScrewMode,index:0,result:[],maxSlice:0,total:0,frame:0};
 hintJob=job;job.frame=requestAnimationFrame(()=>runHintSlice(job));
}
function updateMovingVisuals(){
 for(const [k,v] of pieceVisuals){const b=pieces[k].b;v.group.position.set(center(b.x)-v.x,0,-(center(b.y)-v.y));v.meshes.forEach(mesh=>mesh.material=bad===k?mats.bad:mats.piece);}
 if(weldVisual){const v=weldVisual,b=pieces[v.key].b;v.group.position.set(center(b.x)-v.x,0,-(center(b.y)-v.y))}if(phase===4)updateExitMeter();
 if(!animationFrame)animationFrame=requestAnimationFrame(()=>{animationFrame=0;draw()});
}
function refreshToolBatch(){
 const stamp=JSON.stringify([detailState,tools.map(t=>[t.id,t.x,t.y,t.type,t.dir,t.reach,t.cross,t.height,t.open,t.hole,t.angle,t.support,t.opening,t.mount,t.tangent]),selected?.id]);
 if(stamp===toolBatchStamp&&toolBatchGroup)return;
 toolBatchStamp=stamp;
 if(toolBatchGroup){scene.remove(toolBatchGroup);toolBatchGroup.traverse(o=>{if(o.isInstancedMesh&&o.dispose)o.dispose()})}
 toolBatchGroup=new THREE.Group();toolVisuals=new Map();toolPickMeshes=[];
 const batches=new Map();
 for(const t of tools){
  // The actual components are instanced by geometry/material, even when the arm slides.
  // High detail is retained on the selected tool when a crowded table is zoomed in.
  const detail=detailState&&(tools.length<=8||selected===t);
  const model=gameToolPose(t,detail,true);model.updateMatrixWorld(true);
  model.traverse(o=>{
   if(!o.isMesh)return;
   const matsArray=Array.isArray(o.material)?o.material:[o.material];
   const key=o.geometry.id+'/'+matsArray.map(m=>m.id).join('-');
   if(!batches.has(key))batches.set(key,{geometry:o.geometry,material:o.material,matrices:[],ids:[]});
   const b=batches.get(key);b.matrices.push(o.matrixWorld.clone());b.ids.push(t.id);
  });
  const labelGroup=new THREE.Group();labelGroup.userData.toolId=t.id;const [dx,dy]=toolDir(t);label(toolCode(t)+t.id,t.x-dx*20,t.y-dy*20,t.type==='sideClamp'?t.hole+35:55,labelGroup);
  toolBatchGroup.add(labelGroup);toolVisuals.set(t.id,labelGroup);
 }
 for(const b of batches.values()){
  const mesh=new THREE.InstancedMesh(b.geometry,b.material,b.matrices.length);
  b.matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.instanceMatrix.needsUpdate=true;
  mesh.userData.r6SharedGeometry=true;mesh.userData.toolIds=b.ids;mesh.frustumCulled=false;
  toolBatchGroup.add(mesh);toolPickMeshes.push(mesh);
 }
 scene.add(toolBatchGroup);
}

function render(){
 if(!scene)return;updateGuide();disposeDynamic();dynamic=new THREE.Group();scene.add(dynamic);pieceVisuals=new Map();weldVisual=null;refreshToolBatch();
 if(!isLift())meshBox(rect(747*exitSign(),0,6,1000,1.9,3),mats.exitEdge,dynamic);
 if(phase<4){
  for(const [k,p] of Object.entries(level.pieces)){
   outline(p,mats.target,dynamic);
   if(!aligned(k))label(k+'′',center(p.x),center(p.y),5,dynamic);
  }
  if(phase>=2)for(const j of level.joints)torchZone(j,dynamic);
 }
 for(const [k,p] of Object.entries(pieces)){
  const g=new THREE.Group(),meshes=makePiece(p.b,level.pieces[k],bad===k?mats.bad:mats.piece,g);
  label(k,center(p.b.x),center(p.b.y),p.b.z[1]+6,g);dynamic.add(g);
  pieceVisuals.set(k,{group:g,meshes,x:center(p.b.x),y:center(p.b.y)});
 }
 if(phase===4&&isLift()&&stars[2]===false)for(const t of trappedInterior())marker(t.x,t.y,44,mats.previewRingKO,dynamic);
 for(const t of tools){if(selected===t)marker(t.x,t.y,42,mats.hint,dynamic);if(bad===t)marker(t.x,t.y,43,mats.previewRingKO,dynamic);}
 if(phase>=4&&!torch){
  const anchorKey=Object.keys(pieces)[0],p=pieces[anchorKey].b,target=level.pieces[anchorKey];
  const dx=center(p.x)-center(target.x),dy=center(p.y)-center(target.y),group=new THREE.Group();
  for(const joint of level.joints)for(const f of [.18,.5,.82]){
   const x=joint.de[0]+f*(joint.a[0]-joint.de[0])+dx,y=joint.de[1]+f*(joint.a[1]-joint.de[1])+dy;
   const weld=new THREE.Mesh(new THREE.SphereGeometry(3,10,6),mats.weld);weld.position.set(x,joint.de[2]+1+p.z[0]-target.z[0],-y);group.add(weld);
  }
  dynamic.add(group);weldVisual={group,x:center(p.x),y:center(p.y),key:anchorKey};
 }
 placementHints();
 if(phase===1&&guided){
  const k=Object.keys(pieces).find(k=>!aligned(k));
  if(k){const a=pieces[k].b,b=level.pieces[k],dx=center(b.x)-center(a.x),dy=center(b.y)-center(a.y);
   if(Math.abs(dx)>EPS)arrow(center(a.x),center(a.y),Math.sign(dx),0,Math.min(Math.abs(dx),120),dynamic);
   else if(Math.abs(dy)>EPS)arrow(center(a.x),center(a.y),0,Math.sign(dy),Math.min(Math.abs(dy),120),dynamic);}
 }
 if(!isLift()&&(phase===2||phase===3)){const x=Math.max(...allBoxes().map(b=>b.x[1]));arrow(x+30*exitSign(),0,exitSign(),0,120,dynamic,0x249753)}
 if(phase===4&&!torch&&!tools.some(t=>isClamp(t)&&!t.open)){
  if(isLift()){const z=Math.max(...allBoxes().map(b=>b.z[1]));dynamic.add(new THREE.ArrowHelper(new THREE.Vector3(0,1,0),new THREE.Vector3(0,z+10,0),110,0xf5c900,30,20))}else{const b=allBoxes(),x=Math.max(...b.map(p=>p.x[1]));arrow(x+20*exitSign(),0,exitSign(),0,150,dynamic)}
 }
 renderUI();draw();
}
function renderUI(){
 const locks=phase<=3?(cachedIso??(cachedIso=iso())):report;updateArcadeHud();
 $('selection-strip').classList.toggle('hide',!selected||phase===5);$('selection-delete').disabled=!!torch||phase===5;if(selected)$('selection-strip-name').textContent=names[selected.type]+' n° '+selected.id;
 $('steps').innerHTML=['Butées','Position','Serrage','Contrôle','Sortie'].map((name,i)=>'<span class="step '+(Math.min(phase,4)===i?'active':'')+'">'+name+'</span>').join('');
 $('stage-title').textContent=(phase===5?'':(phase+1)+'. ')+stageNames[phase];
 $('mission-name').textContent=practiceReference?'Exemple de référence':mission().nom;$('mission-objective').textContent=practiceReference?'Observe le montage puis essaie un défi.':mission().objectif;
 $('help').textContent=guided?'Aide active':'Mode libre';$('help').classList.toggle('chosen',guided);$('help').setAttribute('aria-pressed',String(guided));
 restoreLegend();
 $('stars').innerHTML=['Pièces','Torche','Sortie'].map((name,i)=>'<div class="'+(stars[i]===true?'passed':stars[i]===false?'failed':'')+'"><b>'+(stars[i]===true?'★':stars[i]===false?'✕':'☆')+'</b>'+name+'</div>').join('');
 $('stop-stock').textContent=Math.max(0,toolLimit('stop')-tools.filter(t=>t.type==='stop').length)+' disponibles';
 $('clamp-stock').textContent=phase<2?'À l’étape 3':Math.max(0,toolLimit('clamp')-clampCount())+' disponibles';
 for(const id of ['stop','angle','clamp','sideClamp','grip','swivel']){$(id).classList.toggle('chosen',mode===id);$(id).setAttribute('aria-pressed',String(mode===id));}
 $('stop').disabled=phase>=4||phase===1;$('clamp').disabled=phase<2||phase>=4;
 $('angle').classList.toggle('hide',!angleAvailable());$('sideClamp').classList.toggle('hide',!level.serrages_reference?.some(r=>r.type==='sideClamp'));$('clamp').classList.toggle('hide',!!level.extension&&toolLimit('clamp')===0);
 $('angle').disabled=phase===1||phase>=4;$('sideClamp').disabled=phase<2||phase>=4;
 for(const type of ['grip','swivel']){$(type).classList.toggle('hide',!level.extension||!level.serrages_reference.some(r=>r.type===type));$(type).disabled=phase<2||phase>=4;$(type+'-stock').textContent=phase<2?'À l’étape 3':Math.max(0,toolLimit(type)-tools.filter(o=>o.type===type).length)+' disponibles';}
 $('angle-stock').textContent=Math.max(0,toolLimit('angle')-tools.filter(t=>t.type==='angle').length)+' disponibles';
 $('sideClamp-stock').textContent=phase<2?'À l’étape 3':'Montage sur une joue Ø22';
 $('tools').classList.toggle('hide',phase===1||phase===5);
 $('tool-heading').textContent=phase>=4?'Outils restant sur la table':level.extension?'Glisser le serrage sur le montage':'Glisser un outil sur la table';renderOrientation();renderClampSettings();
 $('stop').parentElement.classList.toggle('hide',phase>=4);
 $('inventory-top').classList.toggle('hide',!selected&&!tools.length);
 $('selection-label').textContent=selected?names[selected.type]+' n° '+selected.id:tools.length?'Outils posés ('+tools.length+')':mode?'Touche un trou repéré':'';
 $('cancel-tool').textContent=selected?'Désélectionner':'Annuler la pose';$('cancel-tool').disabled=!selected&&!mode;
 const invStamp=JSON.stringify([phase,selected?.id,tools.map(t=>[t.id,t.type,t.open])]);if(invStamp!==inventoryStamp){inventoryStamp=invStamp;$('inventory').replaceChildren(...tools.map(t=>{
  const b=document.createElement('button');b.textContent=toolCode(t)+t.id+(t.open?' ↗':'');
  b.setAttribute('aria-label',names[t.type]+' n° '+t.id);b.className=selected===t?'chosen':'';
  b.onclick=()=>{if(!clickedAfterDrag(b))selectTool(t)};b.oncontextmenu=e=>showToolContext(e,t);if(phase<4&&!t.fixed){b.classList.add('tool-drag-handle');attachToolDrag(b,t.type,t)}return b;
 }));}
 $('edit').classList.toggle('hide',!selected);$('rotate').disabled=phase>=4||attached(selected)||!!selected?.fixed;$('move').disabled=phase>=4||!!selected?.fixed;$('remove').disabled=!!torch;
 const canMove=phase===1||(phase>=2&&phase<=3&&!mode&&!selected);
 $('piece-tools').classList.toggle('hide',!canMove);
 const pStamp=JSON.stringify([activePiece,Object.keys(pieces).map(k=>[k,aligned(k)])]);if(pStamp!==pieceButtonsStamp){pieceButtonsStamp=pStamp;$('piecebuttons').replaceChildren(...Object.keys(pieces).map(k=>{
  const b=document.createElement('button');b.textContent='Pièce '+k+(aligned(k)?' ✓':'');b.className=activePiece===k?'chosen':'';b.onclick=()=>selectPiece(k);return b;
 }));}
 $('exit-tools').classList.toggle('hide',phase!==4);
 const closed=tools.some(t=>isClamp(t)&&!t.open);
 $('exit-status').textContent=closed?'Les serre-joints sont fermés.':removed+' outil(s) démonté(s). '+(isLift()?'Lève le montage.':'Glisse le bloc jusqu’au bord.');
 $('slide-out').textContent=isLift()?'Lever ↑':'Pousser à droite →';$('slide-out').disabled=closed||!!torch;if(phase>=4)updateExitMeter();
 $('next').textContent=phase===0?'Positionner les pièces':phase===1?'Poser les serre-joints':phase===2?'Contrôler':phase===3?(stars[0]&&stars[1]?'Pointer':'Corriger le montage'):phase===4?(closed?'Ouvrir les serre-joints':isLift()?'Lever ↑':'Pousser à droite →'):'Rejouer';
 $('next').disabled=!!torch;$('back').disabled=phase===0||phase>=4;$('mission-open').disabled=!!torch;
 $('slide-out').textContent=isLift()?'Lever ↑':exitSign()>0?'Pousser à droite →':'← Pousser à gauche';
 const r=locks[$('piece').value];
 $('ddl').innerHTML=['Tx','Ty','Tz','Rx','Ry','Rz'].map((name,i)=>'<div class="'+(r?.locked[i]?'locked':'free')+'"><b>'+name+'</b>'+(r?.locked[i]?'Bloquée · '+r.locked[i].join(', '):r?.symmetric?'Symétrique':'Libre')+'</div>').join('');
 if(phase===5)showResult();
}
function world(e){const r=renderer.domElement.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);const v=new THREE.Vector3();ray.ray.intersectPlane(plane,v);return [v.x,-v.z]}
function pieceAtEvent(e){
 const r=renderer.domElement.getBoundingClientRect();
 ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);
 for(const hit of ray.intersectObjects([...pieceVisuals.values()].flatMap(v=>v.meshes),false)){
  for(const [k,v] of pieceVisuals)if(v.meshes.includes(hit.object))return k;
 }
 return null;
}
function pieceAt(x,y){
 const scale=renderer.domElement.clientWidth/(camera.right-camera.left);
 const margin=Math.max(12,13/scale);
 return Object.keys(pieces).map(k=>{
  const b=pieces[k].b,dx=Math.max(b.x[0]-x,x-b.x[1],0),dy=Math.max(b.y[0]-y,y-b.y[1],0);
  return {k,d:Math.hypot(dx,dy),top:b.z[1]};
 }).filter(v=>v.d<=margin).sort((a,b)=>a.d-b.d||b.top-a.top)[0]?.k||null;
}
function nearestHole(x,y){
 const scale=renderer.domElement.clientWidth/(camera.right-camera.left);
 const max=Math.min(70,Math.max(31,20/scale));
 const source=guided&&highlights.length?highlights:holes.map(([x,y])=>({x,y}));
 const options=source.map(t=>({x:t.x,y:t.y,d:Math.hypot(x-t.x,y-t.y)})).sort((a,b)=>a.d-b.d);
 const hint=guided&&guideTarget&&mode===guideTarget.type&&(toolOrientation[mode]===null||toolOrientation[mode]===guideTarget.dir)?guideTarget:null;
 if(hint&&Math.hypot(x-hint.x,y-hint.y)<max&&!validate(hint))return {...hint};
 const closest=options[0];
 if(closest&&closest.d<max)return closest;
 const all=holes.map(([x0,y0])=>({x:x0,y:y0,d:Math.hypot(x-x0,y-y0)})).sort((a,b)=>a.d-b.d);
 return all[0]?.d<max?all[0]:null;
}
function restoreLegend(){
 const legend=$('legend');legend.removeAttribute('data-drop');
 if(hintJob){legend.textContent='Recherche des trous adaptés…';return}
 legend.textContent=phase>=4?'Sortie vers la droite →':phase>=2?'Rouge : passage de la torche':(guided?'Jaune : trou conseillé':'Bleu : trous adaptés');
}
function clickedAfterDrag(button){
 return !!suppressedClick&&suppressedClick.button===button&&performance.now()<suppressedClick.until;
}
function insideTableViewport(e){
 const r=renderer.domElement.getBoundingClientRect();
 return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
}
function closestGridHole(x,y){
 const snap=(v,lo,hi)=>Math.max(lo,Math.min(hi,lo+Math.round((v-lo)/100)*100));
 const candidates=[{x:snap(x,-650,650),y:snap(y,-400,400)},{x:snap(x,-700,700),y:snap(y,-450,450)}];
 let best=null,dist=Infinity;
 for(const h of candidates){const d=Math.hypot(x-h.x,y-h.y);if(d<dist){dist=d;best=h}}
 return dist<=45?best:null;
}
function candidateAt(type,x,y,existing=null){
 if(isGrip({type})){const supports=tools.filter(t=>t.type==='angle').map(t=>({t,d:Math.hypot(t.x+dirs[t.dir][0]*t.reach-x,t.y+dirs[t.dir][1]*t.reach-y)})).filter(o=>o.d<95).sort((a,b)=>a.d-b.d);let first=null;for(const {t:support} of supports){const t=gripCandidate(type,support,{opening:gripOpening,height:gripHeight??(guided&&guideTarget?.support===support.id?guideTarget.mount?.[2]:null),edge:gripEdge??(guided&&guideTarget?.support===support.id?guideTarget.edge:null)});if(!t)continue;const error=validate(t,existing);if(!error)return {t,error,valid:true};first??={t,error,valid:false}}return first}
 if(type==='sideClamp'){
  const supports=tools.filter(t=>t.type==='angle').sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y));
  const support=supports.find(t=>Math.hypot(t.x-x,t.y-y)<100);
  if(!support)return null;
  const t=sideCandidate(support,{reach:clampReachMode??70,cross:clampCrossSetting,hole:sideHole,angle:sideArmAngle,screw:clampScrewMode});
  const error=validate(t,existing);return {t,error,valid:!error};
 }
 const near=closestGridHole(x,y);
 if(!near)return null;
 const forced=toolOrientation[type];
 const hint=guided&&guideTarget?.type===type&&guideTarget.x===near.x&&guideTarget.y===near.y&&(forced===null||forced===guideTarget.dir)&&(type!=='clamp'||(clampReachMode===null&&clampScrewMode===null&&clampCrossSetting===CLAMP.defaultCross))?{...guideTarget,...(type==='clamp'?verticalSetting(clampCrossSetting,clampHeight(guideTarget),clampScrewMode):{})}:null;
 let t=hint?(level.extension?{...guideTarget}:{...hint}):fit(type,near.x,near.y,forced,existing,type==='clamp'?clampReachMode:null,clampCrossSetting,clampScrewMode);
 let error=validate(t,existing);
 // With automatic orientation, help a finger between two holes find a real clamp contact.
 if(type==='clamp'&&forced===null&&error&&!tools.some(o=>o!==existing&&o.x===near.x&&o.y===near.y)){
  const scale=renderer.domElement.clientWidth/(camera.right-camera.left);
  const assistance=Math.min(75,Math.max(28,22/scale));
  const alternatives=holes.map(([hx,hy])=>({x:hx,y:hy,d:Math.hypot(x-hx,y-hy)})).filter(h=>h.d<=assistance).sort((a,b)=>a.d-b.d);
  for(const h of alternatives){
   const option=fits(type,h.x,h.y,null,clampReachMode,clampCrossSetting,clampScrewMode).find(o=>!validate(o,existing));
   if(option){t=option;error='';break}
  }
 }
 return {t,error,valid:!error};
}
function candidateForDrop(e,session){
 if(!insideTableViewport(e))return null;
 const [x,y]=world(e);
 if(x<-750||x>750||y<-500||y>500)return null;
 return candidateAt(session.type,x,y,session.existing);
}
function clearPlacementPreview(redraw=true){
 if(!placementPreview)return;
 scene.remove(placementPreview);
 placementPreview.traverse(o=>{if(o.geometry&&!o.userData.r6SharedGeometry&&!o.isSprite)o.geometry.dispose()});
 placementPreview=null;if(redraw)draw();
}
function showPlacementPreview(candidate){
 clearPlacementPreview(false);
 if(!candidate){draw();return;}
 placementPreview=new THREE.Group();
 const mat=candidate.valid?mats.previewOK:mats.previewKO;
 toolMesh(candidate.t,placementPreview,mat,true,false);
 placementPreview.traverse(o=>{if(o.isMesh)o.material=mat;});
 marker(candidate.t.x,candidate.t.y,35,candidate.valid?mats.previewRingOK:mats.previewRingKO,placementPreview);
 // The marker is above the mounting bolt when seen in a plan view.
 const ring=placementPreview.children.at(-1);ring.position.y=235;
 scene.add(placementPreview);draw();
}
function showDragGhost(session,e,visible){
 const avatar=$('drag-ghost');avatar.classList.toggle('hide',!visible);
 if(!visible)return;
 const targetX=Math.max(86,Math.min(innerWidth-86,e.clientX));
 avatar.style.left=targetX+'px';avatar.style.top=Math.max(75,e.clientY-12)+'px';
}
function updateToolDrag(e){
 const session=toolDrag;if(!session||!session.active)return;session.lastEvent={clientX:e.clientX,clientY:e.clientY};
 const pos=session.lastProbe;if(pos&&Math.hypot(e.clientX-pos.x,e.clientY-pos.y)<3&&session.previewKey!==null){showDragGhost(session,e,!insideTableViewport(e));return}
 session.lastProbe={x:e.clientX,y:e.clientY};const candidate=candidateForDrop(e,session);
 const key=candidate?[candidate.t.x,candidate.t.y,candidate.t.dir,candidate.t.reach,candidate.t.cross,candidate.t.height,candidate.t.hole,candidate.t.angle,candidate.t.support,candidate.t.opening,candidate.t.mount?.join(','),candidate.valid].join('/'):'none';
 if(session.previewKey!==key){
  session.previewKey=key;session.candidate=candidate;showPlacementPreview(candidate);
  const legend=$('legend');
  if(candidate){
   legend.dataset.drop=candidate.valid?'valid':'invalid';
   legend.textContent=candidate.valid?(candidate.t.type==='stop'&&candidate.t.score===999?'✓ Pose possible · sans appui au contour.':'✓ '+(isClamp(candidate.t)?(heldPiece(candidate.t)?(isGrip(candidate.t)?'Mors sur ':'Patin sur ')+heldPiece(candidate.t)+' · ':isGrip(candidate.t)?'Mors desserrés · ':'Patin desserré · '):'')+'lâche pour poser.'):'✕ '+candidate.error;
  }else{
   legend.removeAttribute('data-drop');legend.textContent=isGrip({type:session.type})?'Glisse la pince jusqu’à une joue d’équerre accessible.':'Glisse l’outil jusqu’à un trou du plateau.';
  }
 }
 showDragGhost(session,e,!insideTableViewport(e));
}
function beginToolDrag(e,button,type,existing){
 if(toolDrag||drag||phase>=4||torch||button.disabled||e.button>0||!e.isPrimary)return;
 if(!existing&&type==='sideClamp'&&mode!=='sideClamp'){clampReachMode=70;clampCrossSetting=50;clampScrewMode=null;sideHole=137.5;sideArmAngle=30}
 suppressedClick=null;toolDrag={button,type,existing,pointer:e.pointerId,x:e.clientX,y:e.clientY,active:false,candidate:null,previewKey:null};
 button.setPointerCapture(e.pointerId);
}
function moveToolDrag(e){
 const session=toolDrag;
 if(!session||session.pointer!==e.pointerId)return;
 if(!session.active){
  if(Math.hypot(e.clientX-session.x,e.clientY-session.y)<7)return;
  session.active=true;
  if(isGrip(session.existing)){gripOpening=session.existing.opening;gripHeight=session.existing.mount[2];gripEdge=session.existing.edge;}else if(isScrewClamp(session.existing)){
   clampReachMode=clampReach(session.existing);clampCrossSetting=clampCross(session.existing);clampScrewMode=clampExtension(session.existing);if(session.existing.type==='sideClamp'){sideHole=session.existing.hole;sideArmAngle=session.existing.angle}
  }
  session.button.classList.add('dragging');renderOrientation();
  // Return to a plan view so the visible holes agree with the hit coordinates.
  if(view3d){view3d=false;resize()}
  const r=renderer.domElement.getBoundingClientRect();
  if(!screenLocked&&(r.top<-100||r.bottom<140))window.scrollBy(0,r.top-36);
  const c=$('drag-ghost-photo'),source=$(session.type+'-preview');
  c.getContext('2d').clearRect(0,0,c.width,c.height);c.getContext('2d').drawImage(source,0,0,c.width,c.height);
  $('drag-ghost-name').textContent=names[session.type];
  msg('Glisse sur le plateau : vert = pose possible, rouge = obstacle.');
 }
 e.preventDefault();updateToolDrag(e);
}
function finishToolDrag(e,cancel=false){
 const session=toolDrag;if(!session||e&&e.pointerId!==session.pointer)return;
 if(session.active){
  if(e&&!cancel){session.lastProbe=null;updateToolDrag(e)}
  suppressedClick={button:session.button,until:performance.now()+450};
 }
 toolDrag=null;session.button.classList.remove('dragging');$('drag-ghost').classList.add('hide');clearPlacementPreview();restoreLegend();renderOrientation();
 if(!session.active)return;
 if(cancel){msg('Déplacement annulé.');return}
 if(!session.candidate){msg(isGrip({type:session.type})?'Pose annulée : aucun accès à la pièce ou ouverture insuffisante. Vise une équerre au contact.':'Pose annulée : relâche l’outil sur un trou du plateau.');return}
 if(!session.candidate.valid){msg('Pose refusée : '+session.candidate.error);pulseAt(session.candidate.t.x,session.candidate.t.y,0xff4848,session.type==='clamp'?235:55);return}
 mode=session.existing?null:session.type;
 placeTool(session.candidate.t,session.existing);
}
function attachToolDrag(button,type,existing=null){
 button.addEventListener('pointerdown',e=>beginToolDrag(e,button,type,existing));
 button.addEventListener('pointermove',moveToolDrag);
 button.addEventListener('pointerup',e=>finishToolDrag(e));
 button.addEventListener('pointercancel',e=>finishToolDrag(e,true));
 button.addEventListener('lostpointercapture',e=>finishToolDrag(e,true));
}

function pointerSample(e){return {clientX:e.clientX,clientY:e.clientY,pointerId:e.pointerId,button:e.button,preventDefault:()=>{}}}
function pinchPair(){
 const [a,b]=[...canvasPointers.values()];
 if(!a||!b)return null;
 return {clientX:(a.clientX+b.clientX)/2,clientY:(a.clientY+b.clientY)/2,d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)};
}
function startPinch(){
 const pair=pinchPair();if(!pair||pair.d<5)return;
 if(drag){drag=null;render()}
 canvasPending=null;pinch={distance:pair.d,half:currentView().half,anchor:world(pair)};waitForAllPointers=true;
}
function updatePinch(){
 const pair=pinchPair();if(!pair||!pinch||pair.d<5)return;
 const v=currentView(),half=Math.min(1250,Math.max(180,pinch.half*pinch.distance/pair.d));
 customView={half,cx:v.cx,cy:v.cy};resize();
 const [x,y]=world(pair),[ax,ay]=pinch.anchor;
 customView.cx=Math.max(-950,Math.min(1350,customView.cx+ax-x));customView.cy=Math.max(-750,Math.min(750,customView.cy+ay-y));resize();
}
function canvasDown(e){
 if(toolDrag||torch||e.button>0)return;
 e.preventDefault();canvasPointers.set(e.pointerId,pointerSample(e));renderer.domElement.setPointerCapture(e.pointerId);
 if(canvasPointers.size>=2){if(!pinch)startPinch();return}
 if(waitForAllPointers)return;
 canvasPending={e:pointerSample(e),x:e.clientX,y:e.clientY,moved:false};
}
function canvasMove(e){
 if(!canvasPointers.has(e.pointerId))return;
 e.preventDefault();canvasPointers.set(e.pointerId,pointerSample(e));
 if(canvasPointers.size>=2){if(!pinch)startPinch();updatePinch();return}
 if(waitForAllPointers)return;
 if(drag){motion(e);return}
 if(!canvasPending||canvasPending.e.pointerId!==e.pointerId)return;
 if(Math.hypot(e.clientX-canvasPending.x,e.clientY-canvasPending.y)<7)return;
 canvasPending.moved=true;
 if(!mode&&phase>=1&&phase<5&&(!toolAtEvent(canvasPending.e)||(phase===4&&isLift()&&pieceAtEvent(canvasPending.e)))){const [x,y]=world(canvasPending.e);if((phase===4&&isLift()?pieceAtEvent(canvasPending.e):pieceAt(x,y))){down(canvasPending.e);if(drag)motion(e)}}
}
function canvasUp(e,cancel=false){
 if(!canvasPointers.has(e.pointerId))return;
 canvasPointers.delete(e.pointerId);
 if(pinch||waitForAllPointers){
  if(canvasPointers.size<2)pinch=null;
  if(!canvasPointers.size){waitForAllPointers=false;canvasPending=null;render()}
  return;
 }
 if(drag){up(e);canvasPending=null;return}
 const pending=canvasPending;canvasPending=null;
 if(!cancel&&pending&&!pending.moved){down(e);if(drag)up(e)}
}
function down(e){
 if(toolDrag||torch||phase===5||e.button>0)return;
 e.preventDefault();const hitTool=toolAtEvent(e);if(hitTool&&mode!=='move'&&mode!=='sideClamp'&&!isGrip({type:mode})&&!(phase===4&&isLift()&&pieceAtEvent(e))){selectTool(hitTool);return}const [x,y]=world(e);
 if(phase<4&&mode){
  if(isGrip({type:mode})||(mode==='move'&&isGrip(selected))){const c=candidateAt(mode==='move'?selected.type:mode,x,y,mode==='move'?selected:null);if(c?.valid)placeTool(c.t,mode==='move'?selected:null);else msg(c?.error||'Touche la joue d’une équerre au contact de la pièce.');return}
  if(mode==='sideClamp'||(mode==='move'&&selected?.type==='sideClamp')){const c=candidateAt('sideClamp',x,y,mode==='move'?selected:null);if(c?.valid)placeTool(c.t,mode==='move'?selected:null);else msg(c?.error||'Touche l’équerre de montage.');return}
  const occupied=tools.find(t=>Math.hypot(x-t.x,y-t.y)<25);
  if(occupied&&mode!=='move'){selectTool(occupied);return}
  const target=nearestHole(x,y);
  if(!target){msg('Touche un cercle bleu ou jaune autour du contour.');return}
  if(mode==='move'&&selected){
   const t=fit(selected.type,target.x,target.y,toolOrientation[selected.type],selected,selected.type==='clamp'?(clampReachMode??null):null,clampCrossSetting,clampScrewMode),err=validate(t,selected);
   if(err){msg(err);return}
   placeTool(t,selected);return;
  }
  const candidate=candidateAt(mode,x,y);if(candidate?.valid)placeTool(candidate.t);else msg(candidate?.error||'Touche un trou du plateau.');return;
 }
 const k=phase===4&&isLift()?pieceAtEvent(e)||pieceAt(x,y):pieceAt(x,y);
 if(phase>=1&&k){
  if(phase===4&&tools.some(t=>isClamp(t)&&!t.open)){msg('Ouvre d’abord les serre-joints.');return}
  if(phase===3){invalidate();phase=2}
  activePiece=k;$('piece').value=k;selected=null;bad=null;
  drag={keys:phase===4?Object.keys(pieces):[k],x,y,screenY:e.clientY,pointer:e.pointerId};
  return;
 }
 const t=tools.find(t=>Math.hypot(x-t.x,y-t.y)<45||volumes(t).some(b=>x>=b.x[0]&&x<=b.x[1]&&y>=b.y[0]&&y<=b.y[1]));
 if(t)selectTool(t);else msg(phase===4?'Touche le bloc bleu ou utilise la flèche de sortie.':'Sélectionne un outil dans la liste ou touche son repère.');
}
function motion(e){
 if(!drag||drag.pointer!==e.pointerId||phase===5)return;
 if(phase===4&&isLift()){const dz=Math.max(0,drag.screenY-e.clientY)*2*currentView().half/Math.max(1,$('scene').clientWidth);drag.screenY=e.clientY;liftAssembly(dz);return}
 const [x,y]=world(e),dx=x-drag.x,dy=y-drag.y;
 if(!drag.axis&&Math.hypot(dx,dy)>3)drag.axis=Math.abs(dx)>=Math.abs(dy)?'x':'y';
 if(!drag.axis)return;
 translate(drag.keys,phase===4?exitSign()*Math.max(0,dx*exitSign()):drag.axis==='x'?dx:0,phase===4||drag.axis==='x'?0:dy,phase===4);
 drag.x=x;drag.y=y;
}
function up(e){
 if(!drag||drag.pointer!==e.pointerId)return;
 drag=null;if(phase===1&&aligned(activePiece)){selectNextPiece();}render();
}
function moveBy(dir){
 if(phase===4||phase<1||!pieces[activePiece])return;
 const [dx,dy]=dirs[dir];mode=null;selected=null;invalidate();translate([activePiece],dx*MOVE_STEP,dy*MOVE_STEP);
 if(phase===1&&aligned(activePiece)){selectNextPiece();render()}
}
function trappedInterior(){
 const rule=level.retrait;if(!rule)return [];
 const contacts=rule.faces.map(f=>{
  const b=level.pieces[f.piece],other=f.axis==='x'?'y':'x',face=b[f.axis][f.side];
  return {piece:f.piece,tools:tools.filter(t=>t.type==='stop').filter(t=>{
   const w=stopBox(t);return span(b[other],w[other])>EPS&&Math.abs(w[f.axis][f.side?0:1]-face)<EPS;
  })};
 });
 for(const pair of rule.opposes){const found=pair.map(k=>contacts.find(c=>c.piece===k)?.tools||[]);if(found.every(a=>a.length))return found.flat()}
 return [];
}
function liftAssembly(dz){
 if(phase!==4||torch||dz<=0||tools.some(t=>isClamp(t)&&!t.open))return;
 const trapped=trappedInterior();
 if(trapped.length){stars[2]=false;bad=trapped[0];flashUntil=performance.now()+1400;msg('Cadre coincé : des butées intérieures opposées retiennent le cadre après le retrait. Libère les appuis intérieurs d’un côté avant de lever, ou corrige le montage.');render();return}
 let travel=Math.min(dz,level.sortie.hauteur-liftHeight()),hit=null;
 for(const {b:w,t} of collisionData().flat)for(const b of allBoxes()){
  if(span(b.x,w.x)<=EPS||span(b.y,w.y)<=EPS||w.z[1]<=b.z[0]+EPS)continue;
  const clearance=Math.max(0,w.z[0]-b.z[1]);
  if(clearance<travel){travel=clearance;hit=t}
 }
 for(const p of Object.values(pieces))p.b=box(p.b.x,p.b.y,p.b.z.map(z=>z+travel));
 if(hit){bad=hit;flashUntil=performance.now()+1400;msg('Levage arrêté contre '+names[hit.type]+' n° '+hit.id+'.')}
 else if(liftHeight()>=level.sortie.hauteur-EPS){
  phase=5;stars[2]=removed<=level.sortie.max_outils_demontes;msg(stars[2]?(removed?'Montage levé ! Démontages : '+removed+'.':'Montage levé sans démontage !'):'Montage levé après démontage.');save();
 }
 view3d=true;render();resize();
}
function slideOut(){
 if(phase!==4||torch)return;
 if(tools.some(t=>isClamp(t)&&!t.open)){msg('Ouvre d’abord les serre-joints.');return}
 if(isLift())liftAssembly(100);else translate(Object.keys(pieces),EXIT_STEP*exitSign(),0,true);
}
function enterPhase(p){
 phase=p;cachedIso=null;selected=null;bad=null;drag=null;
 mode=p===0?'stop':p===2?'clamp':null;view3d=false;
 if(p===0)msg('Pose les butées autour du contour bleu. Elles servent d’appuis de mise en position.');
 if(p===1){selectNextPiece();msg('Fais glisser chaque pièce vers ses appuis. Touche une pièce ou choisis-la en bas.');}
 if(p===2)msg('Glisse un serre-joint pour que son patin touche chaque plat. Règle le bras et visse jusqu’au contact. Le contact auto peut t’aider.');
 render();resize();
}
function correctMounting(){
 const fault=Object.entries(report).find(([k,r])=>!r.aligned||(r.rank<6&&!r.symmetric)||!r.hold);
 const obstacle=torchHits()[0];
 phase=2;stars=[null,null,null];cachedIso=null;selected=null;bad=null;view3d=false;
 if(fault){
  const [k,r]=fault;activePiece=k;$('piece').value=k;
  mode=!r.aligned?null:r.rank<6?'stop':'clamp';
  msg(!r.aligned?'Fais glisser le plat '+k+' jusqu’au contour.':r.rank<6?'Ajoute une butée au contact du plat '+k+'.':'Pose un serre-joint sur le plat '+k+'.');
 }else if(obstacle){mode=null;selected=obstacle;bad=obstacle;msg('Déplace ou retire le serre-joint qui gêne le pointage.');}
 else {mode=null;msg('Corrige le montage.');}
 render();resize();
}
function bind(){
 $('launch-return').onclick=()=>{$('launch-return').closest('details').open=false;showLauncher()};
 $('launch-resume').onclick=closeLauncher;
 $('launch-start').onclick=startFromLauncher;
 $('launch-class').onclick=toggleClassMode;
 $('launch-level').onchange=()=>{
  launchLevelId=$('launch-level').value;launchMissionId=missionList(launchLevel())[0].id;renderLaunchChoices();drawLaunchPreview(launchLevel());
 };
 $('mission-open').onclick=openMissionPicker;
 $('mission-close').onclick=()=>$('mission-dialog').classList.add('hide');
 $('result-close').onclick=()=>{stopAutoAdvance();$('result-dialog').classList.add('hide')};
 $('countdown-pause').onclick=()=>stopAutoAdvance(true);
 $('result-replay').onclick=()=>start();
 $('result-next').onclick=nextMission;
 $('result-missions').onclick=openMissionPicker;
 document.addEventListener('keydown',handleGameKey);
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('#tool-context')&&!$('tool-context').classList.contains('hide'))closeToolContext()});
 $('selection-delete').onclick=removeSelected;$('selection-clear').onclick=deselectTool;$('context-delete').onclick=removeSelected;$('context-close').onclick=closeToolContext;
 $('level').onchange=()=>chooseLevel($('level').value);
 for(const type of ['stop','angle','clamp','sideClamp','grip','swivel']){
  const button=$(type);
  attachToolDrag(button,type);
  button.onclick=()=>{
   if(clickedAfterDrag(button))return;
   setMode(type);
   msg(isGrip({type})?'Glisse la pince sur une joue d’équerre accessible, puis règle son ouverture.':type==='sideClamp'?'Glisse le serre-joint sur une équerre, choisis le trou de joue et règle le patin.':names[type]+' : glisse la vignette sur la table, ou touche un trou repéré.');
  };
 }
 $('cancel-tool').onclick=()=>{setMode(null);msg('Pose interrompue. Touche un outil ou un plat pour le sélectionner.');};
 $('rotate').onclick=()=>{
  if(!selected||attached(selected)||selected.fixed)return;
  const t=fit(selected.type,selected.x,selected.y,nextOrientation(selected.type,selected.dir,1),selected,selected.type==='clamp'?selected.reach:null,clampCross(selected),selected.type==='clamp'?clampExtension(selected):null),err=validate(t,selected);
  if(err)msg(err);else{Object.assign(selected,t);toolVersion++;invalidate();msg('Outil tourné vers '+directionNames[t.dir]+'.');render()}
 };
 $('move').onclick=()=>{if(!selected||selected.fixed)return;if(isGrip(selected)){gripOpening=selected.opening;gripHeight=selected.mount[2];gripEdge=selected.edge;}else if(isScrewClamp(selected)){clampReachMode=clampReach(selected);clampCrossSetting=clampCross(selected);clampScrewMode=clampExtension(selected);if(selected.type==='sideClamp'){sideHole=selected.hole;sideArmAngle=selected.angle}}mode='move';view3d=false;resize();msg('Touche un nouveau trou repéré ou glisse son numéro vers le plateau.');render()};
 $('remove').onclick=removeSelected;
 $('help').onclick=()=>{guided=!guided;msg(guided?'Aide active : suis les repères jaunes.':'Mode libre : choisis toi-même les appuis.');render()};
 $('guide-action').onclick=guideAction;
 document.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>moveBy(Number(b.dataset.dir)));
 $('slide-out').onclick=slideOut;
 $('back').onclick=()=>{if(phase>0&&phase<4){const previous=phase-1;invalidate();enterPhase(previous);}};
 $('next').onclick=()=>{
  if(torch)return;
  if(phase===0){
   if(guided&&stopAssignments().length>0){msg('Il manque des appuis sur le contour. Suis les repères jaunes ou passe en mode libre.');return}
   enterPhase(1);
  }else if(phase===1){
   if(guided&&Object.keys(pieces).some(k=>!aligned(k))){msg('Il reste un plat hors du contour. Fais-le glisser ou utilise les flèches.');return}
   enterPhase(2);
  }
  else if(phase===2)check();
  else if(phase===3){if(stars[0]&&stars[1])point();else correctMounting()}
  else if(phase===4){if(tools.some(t=>isClamp(t)&&!t.open)){openClamps();resize()}else slideOut()}
  else start();
 };
 $('reference').onclick=()=>{start(true);$('reference').closest('details').open=false};
 $('reset').onclick=()=>{start();$('reset').closest('details').open=false};
 $('piece').onchange=()=>{activePiece=$('piece').value;render()};
 $('view').onclick=()=>{view3d=!view3d;resize()};
 $('zoom').onclick=()=>{if(customView){customView=null;zoomed=false}else zoomed=!zoomed;resize()};
 $('grip-opening').oninput=e=>{$('grip-opening-value').textContent=e.target.value+' mm'};$('grip-opening').onchange=e=>changeGrip('opening',Number(e.target.value));$('grip-height').oninput=e=>{$('grip-height-value').textContent=e.target.value+' mm'};$('grip-height').onchange=e=>changeGrip('height',Number(e.target.value));$('grip-edge').onchange=e=>changeGrip('edge',e.target.value===''?null:Number(e.target.value));$('grip-auto').onclick=()=>changeGrip('opening',null);
 $('clamp-reach').oninput=e=>{$('clamp-reach-value').textContent=e.target.value+' mm'};$('clamp-reach').onchange=e=>changeClampSetting('reach',Number(e.target.value));
 $('clamp-cross').oninput=e=>{$('clamp-cross-value').textContent=e.target.value+' mm'};$('clamp-cross').onchange=e=>changeClampSetting('cross',Number(e.target.value));
 $('side-hole').onchange=e=>changeSideSetting('hole',Number(e.target.value));$('side-angle').onchange=e=>changeSideSetting('angle',Number(e.target.value));
 $('clamp-screw').oninput=e=>{$('clamp-screw-value').textContent=e.target.value+' mm'};$('clamp-screw').onchange=e=>changeClampSetting('screw',Number(e.target.value));
 $('clamp-turn-loose').onclick=()=>turnClampScrew(-1);$('clamp-turn-tight').onclick=()=>turnClampScrew(1);$('clamp-auto-screw').onclick=autoClampScrew;
 $('clamp-auto-reach').onclick=()=>{clampReachMode=null;hintCache=null;if(selected?.type==='clamp'){const t=fit('clamp',selected.x,selected.y,selected.dir,selected,null,clampCross(selected),clampExtension(selected));const error=validate(t,selected);if(error){msg(error);return}Object.assign(selected,t);toolVersion++;invalidate()}msg('Portée automatique : le bras cherche le plat.');render()};
 $('orient-left').onclick=()=>changeOrientation(1);$('orient-right').onclick=()=>changeOrientation(-1);$('orient-auto').onclick=()=>changeOrientation(null);$('screen-lock').onclick=toggleScreenLock;
 $('classroom').onclick=toggleClassMode;
}
function updateLevels(){
 $('level').replaceChildren(...levels.map((n,i)=>{const o=new Option(n.id+' · '+n.nom,n.id);o.disabled=!levelAvailable(n);return o;}));$('level').value=level.id;
}
function chooseLevel(id){
 const n=levels.find(n=>n.id===id);if(!n||!levelAvailable(n))return;
 level=n;if(!missionList().some(m=>m.id===missionId&&missionAvailable(m)))missionId=missionList()[0].id;$('title').textContent=level.nom;$('piece').replaceChildren(...Object.keys(level.pieces).map(k=>new Option('Pièce '+k,k)));start();resize();
}
async function boot(){
 let savedLevelId=null;
 await PLANCHE.charge();levels=NIVEAUX.niveaux;level=levels[0];catalog=OUTILS;
 for(let x=-650;x<=650;x+=100)for(let y=-400;y<=400;y+=100)holes.push([x,y]);for(let x=-700;x<=700;x+=100)for(let y=-450;y<=450;y+=100)holes.push([x,y]);
 $('title').textContent=level.nom;$('level').add(new Option('N1 · '+level.nom,level.id));for(const k of Object.keys(level.pieces))$('piece').add(new Option('Pièce '+k,k));
 try{const saved=JSON.parse(localStorage.getItem(KEY)||'{}');classroom=!!saved.classroom;completed=saved.completed||[];missionRecords=saved.missionRecords||{};missionId=saved.lastMission||'decouverte';savedLevelId=saved.lastLevel}catch{}$('classroom').classList.toggle('chosen',classroom);
 await R6Tools.prepare();await PinceTools.prepare();initScene();bind();updateLevels();const savedLevel=levels.find(n=>n.id===savedLevelId&&levelAvailable(n));chooseLevel(savedLevel?.id||level.id);createPreviews();showLauncher();setInterval(()=>{if(flashUntil>performance.now()){mats.bad.emissive.setHex(Math.floor(performance.now()/150)%2?0xa32012:0x000000);draw()}else if(mats.bad.emissive.getHex()){mats.bad.emissive.setHex(0);draw()}},150);
}
window.bridage={debug:()=>({level,gripOptions:tools.filter(t=>t.type==='angle').map(t=>[t.id,t.x,t.y,...['grip','swivel'].map(type=>gripMounts(type,t).map(o=>({type,piece:o.piece,edge:o.edge,thickness:o.thickness,mount:o.mount,error:validate(o)})))]),missing:level.solution_butees.map(r=>{const t={type:refType(r),x:r.trou_xy[0],y:r.trou_xy[1],dir:faceDirection[r.face_piece],reach:r.portee};return {r,error:validate(t,tools.find(o=>o.x===t.x&&o.y===t.y&&o.type===t.type))}}),clamps:(level.serrages_reference||[]).map(r=>{let t;if(isGrip(r)){t=gripCandidate(r.type,tools.find(o=>o.type==='angle'&&o.x===r.support_xy[0]&&o.y===r.support_xy[1]),r)}else if(r.trou_xy){const [x,y]=r.trou_xy;t={type:'clamp',x,y,dir:r.direction,reach:r.reach,cross:r.cross??CLAMP.defaultCross,height:pieces[r.piece]?.b.z[1]??8}}return {r,t,error:t?validate(t,tools.find(o=>o.type===t.type&&o.x===t.x&&o.y===t.y)):null,held:t?heldPiece(t):null,torch:t?torchConflict(t):null}})}),chooseLevel:id=>{classroom=true;chooseLevel(id)},gripCandidate,placeTool,slideOut,liftAssembly,reference:()=>start(true),check,iso,torchHits,add,translate,openClamps,volumes,validate,swept,contact,inspect:()=>({pieces,tools,stars,phase,removed,calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,selected:selected?.id??null,holes:holes.length,mode,guided,activePiece,highlights:highlights.length,guideTarget,preview:toolDrag?.candidate??null,dragging:!!toolDrag?.active,orientation:{...toolOrientation},view:{...currentView()},locked:screenLocked,mission:missionId,practiceReference,records:missionRecords,autoNext:autoAdvanceId,hintsComputing:!!hintJob,hintStats,launcher:!$('launch-screen').classList.contains('hide'),gameLaunched,clampOptions:phase>=2?holes.flatMap(([x,y])=>fits('clamp',x,y).filter(t=>!validate(t))):[]}),remove:id=>{selected=tools.find(t=>t.id===id);$('remove').click()},point,project:(x,y)=>{const v=new THREE.Vector3(x,0,-y).project(camera),r=renderer.domElement.getBoundingClientRect();return {x:r.left+(v.x+1)*r.width/2,y:r.top+(1-v.y)*r.height/2}}};
const NIVEAUX = {
  "unite": "mm",
  "repere": "Origine au centre du plateau, dessus du plateau à z = 0. x suivant les 1500, y suivant les 1000, z vers le haut.",
  "origine": "Pièces d'exemple proposées par Claude, pas des plans de l'atelier. Solutions de référence contrôlées en plan seulement (appuis, trous, zone de torche), sans les serre-joints ni les collisions 3D.",
  "niveaux": [
    {
      "id": "N1",
      "nom": "Équerre en plats",
      "pieces": {
        "A": {
          "profil": "plat 60 x 8",
          "x": [
            -200,
            -140
          ],
          "y": [
            -170,
            230
          ],
          "z": [
            0,
            8
          ]
        },
        "B": {
          "profil": "plat 60 x 8",
          "x": [
            -140,
            200
          ],
          "y": [
            -170,
            -110
          ],
          "z": [
            0,
            8
          ]
        }
      },
      "joints": [
        {
          "id": "J1",
          "entre": [
            "A",
            "B"
          ],
          "de": [
            -140,
            -170,
            8
          ],
          "a": [
            -140,
            -110,
            8
          ]
        }
      ],
      "solution_butees": [
        {
          "piece": "A",
          "outil": "butee_150_L",
          "trou_xy": [
            -250,
            -100
          ],
          "face_piece": "gauche",
          "portee": 50
        },
        {
          "piece": "A",
          "outil": "butee_150_L",
          "trou_xy": [
            -250,
            100
          ],
          "face_piece": "gauche",
          "portee": 50
        },
        {
          "piece": "A",
          "outil": "butee_150_L",
          "trou_xy": [
            -150,
            300
          ],
          "face_piece": "haut",
          "portee": 70
        },
        {
          "piece": "B",
          "outil": "butee_150_L",
          "trou_xy": [
            -50,
            -200
          ],
          "face_piece": "bas",
          "portee": 30
        },
        {
          "piece": "B",
          "outil": "butee_150_L",
          "trou_xy": [
            150,
            -200
          ],
          "face_piece": "bas",
          "portee": 30
        }
      ],
      "sortie": {
        "mode": "glisser",
        "sens_possible": "+x",
        "max_outils_demontes": 0
      },
      "attente": {
        "A": [
          360,
          0
        ],
        "B": [
          420,
          0
        ]
      },
      "serrages_reference": [
        {
          "trou_xy": [
            -350,
            0
          ],
          "direction": 0
        },
        {
          "trou_xy": [
            50,
            -300
          ],
          "direction": 1
        }
      ],
      "defis": [
        {
          "id": "decouverte",
          "nom": "Prise en main",
          "description": "Construis le montage, étape par étape. L’aide est active.",
          "objectif": "Bloque les plats, pointe et sors l’équerre à droite.",
          "installation": "vide",
          "aide": true
        },
        {
          "id": "econome",
          "nom": "Boîte à outils limitée",
          "description": "Une seule butée de trop et tu manques de matériel. À toi de trouver les cinq appuis utiles.",
          "objectif": "Réussis avec 5 butées et 2 serre-joints maximum.",
          "installation": "vide",
          "aide": false,
          "limites": {
            "stop": 5,
            "clamp": 2
          }
        },
        {
          "id": "piege",
          "nom": "Montage piégé",
          "description": "Les plats sont déjà positionnés, mais deux outils ont été ajoutés au mauvais endroit.",
          "objectif": "Corrige les deux pièges avant le pointage. Sors sans démontage.",
          "installation": "reference",
          "aide": false,
          "extras": [
            {
              "type": "clamp",
              "x": -300,
              "y": -150,
              "dir": 0
            },
            {
              "type": "stop",
              "x": 350,
              "y": 0,
              "dir": 0,
              "reach": 75
            }
          ]
        },
        {
          "id": "montant",
          "nom": "Sortie bloquée",
          "description": "Le montage passe le contrôle des appuis et de la torche. Observe le chemin de sortie avant de pointer.",
          "objectif": "Déplace le serre-joint qui pourrait bloquer la sortie.",
          "installation": "reference",
          "aide": false,
          "remplacements_serrages": [
            {
              "index": 0,
              "trou_xy": [
                0,
                50
              ],
              "direction": 2
            }
          ]
        }
      ]
    },
    {
      "id": "N2",
      "nom": "Cadre fermé en tube",
      "pieces": {
        "A": {
          "profil": "tube carré 40 x 40 x 3",
          "x": [
            -250,
            -210
          ],
          "y": [
            -200,
            200
          ],
          "z": [
            0,
            40
          ]
        },
        "B": {
          "profil": "tube carré 40 x 40 x 3",
          "x": [
            210,
            250
          ],
          "y": [
            -200,
            200
          ],
          "z": [
            0,
            40
          ]
        },
        "C": {
          "profil": "tube carré 40 x 40 x 3",
          "x": [
            -210,
            210
          ],
          "y": [
            -200,
            -160
          ],
          "z": [
            0,
            40
          ]
        },
        "D": {
          "profil": "tube carré 40 x 40 x 3",
          "x": [
            -210,
            210
          ],
          "y": [
            160,
            200
          ],
          "z": [
            0,
            40
          ]
        }
      },
      "joints": [
        {
          "id": "J1",
          "entre": [
            "A",
            "C"
          ],
          "de": [
            -210,
            -200,
            40
          ],
          "a": [
            -210,
            -160,
            40
          ]
        },
        {
          "id": "J2",
          "entre": [
            "B",
            "C"
          ],
          "de": [
            210,
            -200,
            40
          ],
          "a": [
            210,
            -160,
            40
          ]
        },
        {
          "id": "J3",
          "entre": [
            "A",
            "D"
          ],
          "de": [
            -210,
            160,
            40
          ],
          "a": [
            -210,
            200,
            40
          ]
        },
        {
          "id": "J4",
          "entre": [
            "B",
            "D"
          ],
          "de": [
            210,
            160,
            40
          ],
          "a": [
            210,
            200,
            40
          ]
        }
      ],
      "solution_butees": [
        {
          "piece": "A",
          "outil": "butee_150_L",
          "trou_xy": [
            -350,
            -100
          ],
          "face_piece": "gauche",
          "portee": 100
        },
        {
          "piece": "A",
          "outil": "butee_150_L",
          "trou_xy": [
            -350,
            100
          ],
          "face_piece": "gauche",
          "portee": 100
        },
        {
          "piece": "A",
          "outil": "butee_150_L",
          "trou_xy": [
            -250,
            -300
          ],
          "face_piece": "bas",
          "portee": 100
        },
        {
          "piece": "B",
          "outil": "butee_150_L",
          "trou_xy": [
            350,
            -100
          ],
          "face_piece": "droite",
          "portee": 100
        },
        {
          "piece": "B",
          "outil": "butee_150_L",
          "trou_xy": [
            350,
            100
          ],
          "face_piece": "droite",
          "portee": 100
        },
        {
          "piece": "B",
          "outil": "butee_150_L",
          "trou_xy": [
            250,
            -300
          ],
          "face_piece": "bas",
          "portee": 100
        },
        {
          "piece": "C",
          "outil": "butee_150_L",
          "trou_xy": [
            -150,
            -300
          ],
          "face_piece": "bas",
          "portee": 100
        },
        {
          "piece": "C",
          "outil": "butee_150_L",
          "trou_xy": [
            50,
            -300
          ],
          "face_piece": "bas",
          "portee": 100
        },
        {
          "piece": "D",
          "outil": "butee_150_L",
          "trou_xy": [
            -150,
            300
          ],
          "face_piece": "haut",
          "portee": 100
        },
        {
          "piece": "D",
          "outil": "butee_150_L",
          "trou_xy": [
            50,
            300
          ],
          "face_piece": "haut",
          "portee": 100
        }
      ],
      "sortie": {
        "mode": "lever",
        "max_outils_demontes": 0,
        "hauteur": 500
      },
      "piege": "Butées à l'intérieur du cadre, en appui sur deux côtés opposés : le retrait coince légèrement le cadre (constaté par Pep, 30/12/2026).",
      "statut": "niveau jouable",
      "attente": {
        "A": [
          0,
          200
        ],
        "B": [
          0,
          200
        ],
        "C": [
          0,
          100
        ],
        "D": [
          0,
          -100
        ]
      },
      "retrait": {
        "faces": [
          {
            "piece": "A",
            "axis": "x",
            "side": 1
          },
          {
            "piece": "B",
            "axis": "x",
            "side": 0
          },
          {
            "piece": "C",
            "axis": "y",
            "side": 1
          },
          {
            "piece": "D",
            "axis": "y",
            "side": 0
          }
        ],
        "opposes": [
          [
            "A",
            "B"
          ],
          [
            "C",
            "D"
          ]
        ]
      },
      "serrages_reference": [
        {
          "trou_xy": [
            -350,
            0
          ],
          "direction": 0,
          "reach": 120
        },
        {
          "trou_xy": [
            350,
            0
          ],
          "direction": 2,
          "reach": 120
        },
        {
          "trou_xy": [
            0,
            -350
          ],
          "direction": 1,
          "reach": 165
        },
        {
          "trou_xy": [
            0,
            350
          ],
          "direction": 3,
          "reach": 165
        }
      ],
      "defis": [
        {
          "id": "cadre",
          "nom": "Cadre 4 tubes",
          "description": "Positionne quatre tubes, bride chaque pièce et lève le cadre.",
          "objectif": "10 butées, 4 serre-joints. Lève le cadre sans démontage.",
          "installation": "vide",
          "aide": true
        },
        {
          "id": "retrait",
          "nom": "Cadre coincé",
          "description": "Des butées intérieures opposées bloquent le cadre après le pointage. Corrige avant de lever.",
          "objectif": "Dégage l'intérieur du cadre ; conserve les quatre tubes maintenus.",
          "installation": "reference",
          "aide": false,
          "remplacements_butees": [
            {
              "index": 0,
              "piece": "A",
              "outil": "butee_150_L",
              "trou_xy": [
                -150,
                -100
              ],
              "face_piece": "droite",
              "portee": 60
            },
            {
              "index": 1,
              "piece": "A",
              "outil": "butee_150_L",
              "trou_xy": [
                -150,
                100
              ],
              "face_piece": "droite",
              "portee": 60
            },
            {
              "index": 3,
              "piece": "B",
              "outil": "butee_150_L",
              "trou_xy": [
                150,
                -100
              ],
              "face_piece": "gauche",
              "portee": 60
            },
            {
              "index": 4,
              "piece": "B",
              "outil": "butee_150_L",
              "trou_xy": [
                150,
                100
              ],
              "face_piece": "gauche",
              "portee": 60
            }
          ]
        }
      ]
    },
    {
      "id": "N3",
      "nom": "Platine et gousset",
      "statut": "montage de principe approuvé par Tom",
      "pieces": {
        "P": {
          "profil": "tôle ép. 8",
          "x": [
            -100,
            100
          ],
          "y": [
            -75,
            75
          ],
          "z": [
            0,
            8
          ]
        },
        "G": {
          "profil": "tôle ép. 8, debout sur la platine, au ras du bord",
          "x": [
            -100,
            100
          ],
          "y": [
            -75,
            -67
          ],
          "z": [
            8,
            108
          ]
        }
      },
      "joints": [
        {
          "id": "J1",
          "entre": [
            "P",
            "G"
          ],
          "de": [
            -100,
            -67,
            8
          ],
          "a": [
            100,
            -67,
            8
          ],
          "cote_torche": "+y"
        }
      ],
      "idee": "Deux équerres 175 L contre la face y = -75 : elles touchent la platine et le gousset. Une butée en bout de 18 mm de haut touche les deux pièces. Serrage du gousset : serre-joint monté dans un trou Ø 22 de l'équerre, à confirmer.",
      "sortie": {
        "mode": "lever",
        "max_outils_demontes": 0,
        "hauteur": 500
      },
      "attente": {
        "P": [
          0,
          0
        ],
        "G": [
          0,
          50
        ]
      },
      "solution_butees": [
        {
          "piece": "P",
          "outil": "equerre_175_L",
          "trou_xy": [
            -50,
            -200
          ],
          "face_piece": "bas",
          "portee": 125
        },
        {
          "piece": "P",
          "outil": "equerre_175_L",
          "trou_xy": [
            50,
            -200
          ],
          "face_piece": "bas",
          "portee": 125
        },
        {
          "piece": "P",
          "outil": "butee_150_L",
          "trou_xy": [
            -200,
            -50
          ],
          "face_piece": "gauche",
          "portee": 100
        },
        {
          "piece": "G",
          "outil": "equerre_175_L",
          "trou_xy": [
            150,
            0
          ],
          "face_piece": "haut",
          "portee": 50,
          "support": true
        }
      ],
      "serrages_reference": [
        {
          "trou_xy": [
            0,
            150
          ],
          "direction": 3,
          "reach": 120,
          "piece": "P"
        },
        {
          "type": "sideClamp",
          "support_xy": [
            150,
            0
          ],
          "hole": 137.5,
          "reach": 70,
          "angle": 30,
          "cross": 50,
          "piece": "G"
        }
      ],
      "defis": [
        {
          "id": "gousset",
          "nom": "Gousset vertical",
          "description": "Positionne le gousset sur la platine, règle les trois équerres et bride le gousset latéralement.",
          "objectif": "Maintiens la platine et le gousset, libère la torche côté intérieur puis lève.",
          "installation": "vide",
          "aide": true
        },
        {
          "id": "torche_laterale",
          "nom": "Torche gênée",
          "description": "Le gousset est maintenu, mais le serre-joint latéral est trop bas. Observe la zone réservée à la torche.",
          "objectif": "Corrige le serrage : change le trou de joue et l’angle du bras, ou retire puis repose le serre-joint avant de pointer.",
          "installation": "reference",
          "aide": false,
          "remplacements_serrages": [
            {
              "index": 1,
              "type": "sideClamp",
              "support_xy": [
                150,
                0
              ],
              "hole": 87.5,
              "reach": 70,
              "angle": 0,
              "cross": 50,
              "piece": "G"
            }
          ]
        }
      ]
    },
    {
      "id": "N4",
      "nom": "Deux L en recouvrement",
      "extension": true,
      "pieces": {
        "A": {
          "x": [
            -165,
            165
          ],
          "y": [
            -65,
            8
          ],
          "z": [
            0,
            68
          ],
          "profil": "L 330 × 73 × 68",
          "parts": [
            {
              "x": [
                -165,
                165
              ],
              "y": [
                -65,
                8
              ],
              "z": [
                0,
                3
              ],
              "profil": "plat 3"
            },
            {
              "x": [
                -165,
                165
              ],
              "y": [
                -65,
                -62
              ],
              "z": [
                3,
                68
              ],
              "profil": "tôle pliée 3"
            }
          ]
        },
        "B": {
          "x": [
            -165,
            165
          ],
          "y": [
            -8,
            65
          ],
          "z": [
            3,
            71
          ],
          "profil": "L 330 × 73 × 68",
          "parts": [
            {
              "x": [
                -165,
                165
              ],
              "y": [
                -8,
                65
              ],
              "z": [
                3,
                6
              ],
              "profil": "plat 3"
            },
            {
              "x": [
                -165,
                165
              ],
              "y": [
                62,
                65
              ],
              "z": [
                6,
                71
              ],
              "profil": "tôle pliée 3"
            }
          ]
        }
      },
      "solution_butees": [
        {
          "piece": "A",
          "outil": "equerre_175_L",
          "trou_xy": [
            -150,
            -200
          ],
          "face_piece": "bas",
          "portee": 135
        },
        {
          "piece": "B",
          "outil": "equerre_175_L",
          "trou_xy": [
            150,
            200
          ],
          "face_piece": "haut",
          "portee": 135
        },
        {
          "piece": "A",
          "outil": "butee_150_L",
          "trou_xy": [
            250,
            0
          ],
          "face_piece": "droite",
          "portee": 85
        }
      ],
      "serrages_reference": [
        {
          "type": "grip",
          "piece": "A",
          "support_xy": [
            -150,
            -200
          ],
          "edge": -1,
          "height": 42
        },
        {
          "type": "swivel",
          "piece": "B",
          "support_xy": [
            150,
            200
          ],
          "edge": 1,
          "height": 43
        }
      ],
      "joints": [
        {
          "id": "J1",
          "entre": [
            "A",
            "B"
          ],
          "de": [
            -100,
            -8,
            6
          ],
          "a": [
            100,
            -8,
            6
          ],
          "approche": [
            0,
            1
          ]
        }
      ],
      "obstacles": [
        {
          "type": "stop225",
          "x": 550,
          "y": 150,
          "dir": 3,
          "reach": 100
        }
      ],
      "sortie": {
        "mode": "glisser",
        "sens_possible": "-x",
        "max_outils_demontes": 0
      },
      "defis": [
        {
          "id": "montage",
          "nom": "Bridage atelier",
          "description": "Deux L en tôle sont placés contre les équerres. Règle les pinces au contact, en conservant la sortie gauche.",
          "objectif": "Deux pinces, équerres et sortie gauche.",
          "installation": "appuis",
          "aide": true,
          "limites": {
            "stop": 1,
            "angle": 2,
            "grip": 1,
            "swivel": 1,
            "clamp": 0
          }
        },
        {
          "id": "expert",
          "nom": "Atelier en autonomie",
          "description": "Appuis en place. Choisis les serrages et règle les ouvertures sans aide.",
          "objectif": "Deux pinces, équerres et sortie gauche.",
          "installation": "appuis",
          "aide": false,
          "limites": {
            "stop": 1,
            "angle": 2,
            "grip": 1,
            "swivel": 1,
            "clamp": 0
          }
        }
      ]
    },
    {
      "id": "N5",
      "nom": "Boîte de tôles à pointer",
      "extension": true,
      "pieces": {
        "P": {
          "x": [
            -120,
            120
          ],
          "y": [
            -80,
            80
          ],
          "z": [
            0,
            3
          ],
          "profil": "fond 3"
        },
        "A": {
          "x": [
            -120,
            120
          ],
          "y": [
            77,
            80
          ],
          "z": [
            3,
            103
          ],
          "profil": "paroi 3"
        },
        "B": {
          "x": [
            -120,
            120
          ],
          "y": [
            -80,
            -77
          ],
          "z": [
            3,
            103
          ],
          "profil": "paroi 3"
        },
        "C": {
          "x": [
            117,
            120
          ],
          "y": [
            -77,
            77
          ],
          "z": [
            3,
            103
          ],
          "profil": "paroi 3"
        },
        "D": {
          "x": [
            -120,
            -117
          ],
          "y": [
            -77,
            77
          ],
          "z": [
            3,
            103
          ],
          "profil": "paroi 3"
        }
      },
      "solution_butees": [
        {
          "piece": "A",
          "outil": "equerre_175_L",
          "trou_xy": [
            0,
            150
          ],
          "face_piece": "haut",
          "portee": 70
        },
        {
          "piece": "B",
          "outil": "equerre_175_L",
          "trou_xy": [
            50,
            -200
          ],
          "face_piece": "bas",
          "portee": 120
        },
        {
          "piece": "C",
          "outil": "equerre_175_L",
          "trou_xy": [
            250,
            0
          ],
          "face_piece": "droite",
          "portee": 130
        },
        {
          "piece": "D",
          "outil": "equerre_175_L",
          "trou_xy": [
            -250,
            0
          ],
          "face_piece": "gauche",
          "portee": 130
        },
        {
          "piece": "A",
          "outil": "butee_150_L",
          "trou_xy": [
            150,
            100
          ],
          "face_piece": "droite",
          "portee": 30
        },
        {
          "piece": "B",
          "trou_xy": [
            -150,
            -100
          ],
          "face_piece": "gauche",
          "portee": 30,
          "outil": "butee_150_L"
        }
      ],
      "serrages_reference": [
        {
          "piece": "P",
          "trou_xy": [
            0,
            -150
          ],
          "direction": 1,
          "reach": 150,
          "cross": 110
        },
        {
          "type": "swivel",
          "piece": "A",
          "support_xy": [
            0,
            150
          ],
          "edge": 0,
          "height": 99
        },
        {
          "type": "swivel",
          "piece": "B",
          "support_xy": [
            50,
            -200
          ],
          "edge": 0,
          "height": 99
        },
        {
          "type": "swivel",
          "piece": "C",
          "support_xy": [
            250,
            0
          ],
          "edge": 0,
          "height": 99
        },
        {
          "type": "swivel",
          "piece": "D",
          "support_xy": [
            -250,
            0
          ],
          "edge": 0,
          "height": 99
        }
      ],
      "joints": [
        {
          "id": "J1",
          "entre": [
            "A",
            "C"
          ],
          "de": [
            117,
            77,
            3
          ],
          "a": [
            117,
            77,
            103
          ],
          "approche": [
            -1,
            -1
          ]
        },
        {
          "id": "J2",
          "entre": [
            "B",
            "C"
          ],
          "de": [
            117,
            -77,
            3
          ],
          "a": [
            117,
            -77,
            103
          ],
          "approche": [
            -1,
            1
          ]
        },
        {
          "id": "J3",
          "entre": [
            "A",
            "D"
          ],
          "de": [
            -117,
            77,
            3
          ],
          "a": [
            -117,
            77,
            103
          ],
          "approche": [
            1,
            -1
          ]
        },
        {
          "id": "J4",
          "entre": [
            "B",
            "D"
          ],
          "de": [
            -117,
            -77,
            3
          ],
          "a": [
            -117,
            -77,
            103
          ],
          "approche": [
            1,
            1
          ]
        }
      ],
      "obstacles": [
        {
          "type": "stop225",
          "x": 0,
          "y": 350,
          "dir": 0,
          "reach": 100
        }
      ],
      "sortie": {
        "mode": "lever",
        "hauteur": 500,
        "max_outils_demontes": 0
      },
      "defis": [
        {
          "id": "montage",
          "nom": "Bridage atelier",
          "description": "Maintiens le fond et les quatre parois ; la torche vient de l’intérieur de la boîte.",
          "objectif": "4 pinces pivotantes et 1 serre-joint. Libère les pinces puis lève.",
          "installation": "appuis",
          "aide": true,
          "limites": {
            "stop": 2,
            "angle": 4,
            "grip": 0,
            "swivel": 4,
            "clamp": 1
          }
        },
        {
          "id": "expert",
          "nom": "Atelier en autonomie",
          "description": "Appuis en place. Choisis les serrages et règle les ouvertures sans aide.",
          "objectif": "4 pinces pivotantes et 1 serre-joint. Libère les pinces puis lève.",
          "installation": "appuis",
          "aide": false,
          "limites": {
            "stop": 2,
            "angle": 4,
            "grip": 0,
            "swivel": 4,
            "clamp": 1
          }
        }
      ]
    },
    {
      "id": "N6",
      "nom": "Boîte compartimentée",
      "extension": true,
      "pieces": {
        "P": {
          "x": [
            -165,
            165
          ],
          "y": [
            -100,
            100
          ],
          "z": [
            0,
            3
          ],
          "profil": "fond 3"
        },
        "A": {
          "x": [
            -165,
            165
          ],
          "y": [
            97,
            100
          ],
          "z": [
            3,
            103
          ],
          "profil": "paroi à encoche",
          "parts": [
            {
              "x": [
                -165,
                -1.5
              ],
              "y": [
                97,
                100
              ],
              "z": [
                3,
                103
              ],
              "profil": "paroi 3"
            },
            {
              "x": [
                1.5,
                165
              ],
              "y": [
                97,
                100
              ],
              "z": [
                3,
                103
              ],
              "profil": "paroi 3"
            }
          ]
        },
        "B": {
          "x": [
            -165,
            165
          ],
          "y": [
            -100,
            -97
          ],
          "z": [
            3,
            103
          ],
          "profil": "paroi à encoche",
          "parts": [
            {
              "x": [
                -165,
                -1.5
              ],
              "y": [
                -100,
                -97
              ],
              "z": [
                3,
                103
              ],
              "profil": "paroi 3"
            },
            {
              "x": [
                1.5,
                165
              ],
              "y": [
                -100,
                -97
              ],
              "z": [
                3,
                103
              ],
              "profil": "paroi 3"
            }
          ]
        },
        "C": {
          "x": [
            162,
            165
          ],
          "y": [
            -97,
            97
          ],
          "z": [
            3,
            103
          ],
          "profil": "paroi 3"
        },
        "D": {
          "x": [
            -165,
            -162
          ],
          "y": [
            -97,
            97
          ],
          "z": [
            3,
            103
          ],
          "profil": "paroi 3"
        },
        "E": {
          "x": [
            -8,
            8
          ],
          "y": [
            -100,
            100
          ],
          "z": [
            3,
            103
          ],
          "profil": "cloison avec languettes",
          "parts": [
            {
              "x": [
                -1.5,
                1.5
              ],
              "y": [
                -97,
                97
              ],
              "z": [
                3,
                103
              ],
              "profil": "cloison 3"
            },
            {
              "x": [
                -1.5,
                1.5
              ],
              "y": [
                -100,
                -97
              ],
              "z": [
                3,
                103
              ],
              "profil": "languette"
            },
            {
              "x": [
                -1.5,
                1.5
              ],
              "y": [
                97,
                100
              ],
              "z": [
                3,
                103
              ],
              "profil": "languette"
            },
            {
              "x": [
                -8,
                8
              ],
              "y": [
                -97,
                -94
              ],
              "z": [
                3,
                20
              ],
              "profil": "épaulement de languette"
            },
            {
              "x": [
                -8,
                8
              ],
              "y": [
                94,
                97
              ],
              "z": [
                3,
                20
              ],
              "profil": "épaulement de languette"
            }
          ]
        }
      },
      "solution_butees": [
        {
          "piece": "A",
          "outil": "equerre_175_L",
          "trou_xy": [
            -50,
            200
          ],
          "face_piece": "haut",
          "portee": 100
        },
        {
          "piece": "B",
          "outil": "equerre_175_L",
          "trou_xy": [
            50,
            -200
          ],
          "face_piece": "bas",
          "portee": 100
        },
        {
          "piece": "C",
          "outil": "equerre_175_L",
          "trou_xy": [
            250,
            0
          ],
          "face_piece": "droite",
          "portee": 85
        },
        {
          "piece": "D",
          "outil": "equerre_175_L",
          "trou_xy": [
            -250,
            0
          ],
          "face_piece": "gauche",
          "portee": 85
        },
        {
          "piece": "A",
          "trou_xy": [
            250,
            100
          ],
          "face_piece": "droite",
          "portee": 85,
          "outil": "butee_150_L"
        },
        {
          "piece": "B",
          "trou_xy": [
            -250,
            -100
          ],
          "face_piece": "gauche",
          "portee": 85,
          "outil": "butee_150_L"
        }
      ],
      "serrages_reference": [
        {
          "piece": "P",
          "trou_xy": [
            -50,
            -200
          ],
          "direction": 1,
          "reach": 165,
          "cross": 110
        },
        {
          "type": "swivel",
          "piece": "A",
          "support_xy": [
            -50,
            200
          ],
          "edge": 0,
          "height": 99
        },
        {
          "type": "swivel",
          "piece": "B",
          "support_xy": [
            50,
            -200
          ],
          "edge": 0,
          "height": 99
        },
        {
          "type": "swivel",
          "piece": "C",
          "support_xy": [
            250,
            0
          ],
          "edge": 0,
          "height": 99
        },
        {
          "type": "swivel",
          "piece": "D",
          "support_xy": [
            -250,
            0
          ],
          "edge": 0,
          "height": 99
        },
        {
          "piece": "E",
          "trou_xy": [
            0,
            -250
          ],
          "direction": 1,
          "reach": 165,
          "cross": 170
        }
      ],
      "joints": [
        {
          "id": "J1",
          "entre": [
            "A",
            "C"
          ],
          "de": [
            162,
            97,
            3
          ],
          "a": [
            162,
            97,
            103
          ],
          "approche": [
            -1,
            -1
          ]
        },
        {
          "id": "J2",
          "entre": [
            "B",
            "C"
          ],
          "de": [
            162,
            -97,
            3
          ],
          "a": [
            162,
            -97,
            103
          ],
          "approche": [
            -1,
            1
          ]
        },
        {
          "id": "J3",
          "entre": [
            "A",
            "D"
          ],
          "de": [
            -162,
            97,
            3
          ],
          "a": [
            -162,
            97,
            103
          ],
          "approche": [
            1,
            -1
          ]
        },
        {
          "id": "J4",
          "entre": [
            "B",
            "D"
          ],
          "de": [
            -162,
            -97,
            3
          ],
          "a": [
            -162,
            -97,
            103
          ],
          "approche": [
            1,
            1
          ]
        },
        {
          "id": "J5",
          "entre": [
            "E",
            "P"
          ],
          "de": [
            -1.5,
            -40,
            3
          ],
          "a": [
            -1.5,
            40,
            3
          ],
          "approche": [
            1,
            0
          ]
        }
      ],
      "obstacles": [
        {
          "type": "stop500",
          "x": 0,
          "y": 350,
          "dir": 0,
          "reach": 255
        }
      ],
      "sortie": {
        "mode": "lever",
        "hauteur": 500,
        "max_outils_demontes": 0
      },
      "defis": [
        {
          "id": "montage",
          "nom": "Bridage atelier",
          "description": "Les deux languettes présentent la cloison. Maintiens le fond, les parois et la cloison avant de pointer.",
          "objectif": "Retire les pinces avant de présenter le couvercle, après la sortie.",
          "installation": "appuis",
          "aide": true,
          "limites": {
            "stop": 2,
            "angle": 4,
            "grip": 0,
            "swivel": 4,
            "clamp": 2
          }
        },
        {
          "id": "expert",
          "nom": "Atelier en autonomie",
          "description": "Appuis en place. Choisis les serrages et règle les ouvertures sans aide.",
          "objectif": "Retire les pinces avant de présenter le couvercle, après la sortie.",
          "installation": "appuis",
          "aide": false,
          "limites": {
            "stop": 2,
            "angle": 4,
            "grip": 0,
            "swivel": 4,
            "clamp": 2
          }
        }
      ]
    },
    {
      "id": "N7",
      "nom": "Piquage de tubes sur prismes V",
      "extension": true,
      "pieces": {
        "A": {
          "x": [
            -245,
            245
          ],
          "y": [
            -25,
            25
          ],
          "z": [
            12,
            62
          ],
          "profil": "tube rond Ø50 x 3",
          "round": {
            "axis": "x",
            "diameter": 50,
            "wall": 3
          }
        },
        "B": {
          "x": [
            -25,
            25
          ],
          "y": [
            -235,
            -25
          ],
          "z": [
            12,
            62
          ],
          "profil": "tube rond Ø50 x 3",
          "round": {
            "axis": "y",
            "diameter": 50,
            "wall": 3,
            "coped": true
          }
        }
      },
      "solution_butees": [
        {
          "piece": "A",
          "outil": "butee_150_L",
          "trou_xy": [
            -350,
            0
          ],
          "face_piece": "gauche",
          "portee": 105
        },
        {
          "piece": "A",
          "outil": "butee_150_L",
          "trou_xy": [
            350,
            0
          ],
          "face_piece": "droite",
          "portee": 105
        },
        {
          "piece": "B",
          "outil": "butee_150_L",
          "trou_xy": [
            0,
            -350
          ],
          "face_piece": "bas",
          "portee": 115
        }
      ],
      "serrages_reference": [
        {
          "piece": "A",
          "trou_xy": [
            -100,
            150
          ],
          "direction": 3,
          "reach": 150,
          "cross": 135
        },
        {
          "piece": "B",
          "trou_xy": [
            150,
            -200
          ],
          "direction": 2,
          "reach": 150,
          "cross": 135
        }
      ],
      "joints": [
        {
          "id": "J1",
          "entre": [
            "A",
            "B"
          ],
          "de": [
            -25,
            -25,
            37
          ],
          "a": [
            25,
            -25,
            37
          ]
        }
      ],
      "obstacles": [
        {
          "type": "prism",
          "x": -150,
          "y": 0,
          "dir": 1,
          "reach": 0
        },
        {
          "type": "prism",
          "x": 150,
          "y": 0,
          "dir": 1,
          "reach": 0
        },
        {
          "type": "prism",
          "x": 0,
          "y": -150,
          "dir": 0,
          "reach": 0
        },
        {
          "type": "stop225",
          "x": 350,
          "y": 150,
          "dir": 3,
          "reach": 100
        }
      ],
      "sortie": {
        "mode": "lever",
        "hauteur": 500,
        "max_outils_demontes": 0
      },
      "defis": [
        {
          "id": "montage",
          "nom": "Bridage atelier",
          "description": "Les prismes V éprouvent l’assise des tubes ronds. Le seul mouvement symétrique sans effet est la rotation axiale du tube rond non repéré.",
          "objectif": "Maintiens les tubes et lève le montage.",
          "installation": "appuis",
          "aide": true,
          "limites": {
            "stop": 3,
            "angle": 0,
            "grip": 0,
            "swivel": 0,
            "clamp": 3
          }
        },
        {
          "id": "expert",
          "nom": "Atelier en autonomie",
          "description": "Appuis en place. Choisis les serrages et règle les ouvertures sans aide.",
          "objectif": "Maintiens les tubes et lève le montage.",
          "installation": "appuis",
          "aide": false,
          "limites": {
            "stop": 3,
            "angle": 0,
            "grip": 0,
            "swivel": 0,
            "clamp": 3
          }
        }
      ]
    },
    {
      "id": "N8",
      "nom": "Châssis à platines et goussets",
      "extension": true,
      "pieces": {
        "F": {
          "x": [
            -360,
            360
          ],
          "y": [
            -210,
            170
          ],
          "z": [
            0,
            48
          ],
          "profil": "cadre préassemblé sur deux platines",
          "parts": [
            {
              "x": [
                -360,
                -240
              ],
              "y": [
                -115,
                115
              ],
              "z": [
                0,
                8
              ],
              "profil": "platine 8"
            },
            {
              "x": [
                240,
                360
              ],
              "y": [
                -115,
                115
              ],
              "z": [
                0,
                8
              ],
              "profil": "platine 8"
            },
            {
              "x": [
                -250,
                -210
              ],
              "y": [
                -210,
                170
              ],
              "z": [
                8,
                48
              ],
              "profil": "tube carré 40"
            },
            {
              "x": [
                210,
                250
              ],
              "y": [
                -210,
                170
              ],
              "z": [
                8,
                48
              ],
              "profil": "tube carré 40"
            },
            {
              "x": [
                -210,
                210
              ],
              "y": [
                -170,
                -130
              ],
              "z": [
                8,
                48
              ],
              "profil": "tube carré 40"
            },
            {
              "x": [
                -210,
                210
              ],
              "y": [
                130,
                170
              ],
              "z": [
                8,
                48
              ],
              "profil": "tube carré 40"
            }
          ]
        },
        "G1": {
          "x": [
            -330,
            -250
          ],
          "y": [
            112,
            115
          ],
          "z": [
            8,
            95
          ],
          "profil": "gousset 3"
        },
        "G2": {
          "x": [
            250,
            330
          ],
          "y": [
            -115,
            -112
          ],
          "z": [
            8,
            95
          ],
          "profil": "gousset 3"
        }
      },
      "solution_butees": [
        {
          "piece": "F",
          "outil": "equerre_175_L",
          "trou_xy": [
            -350,
            -200
          ],
          "face_piece": "gauche",
          "portee": 100
        },
        {
          "piece": "F",
          "outil": "equerre_175_L",
          "trou_xy": [
            250,
            300
          ],
          "face_piece": "haut",
          "portee": 130
        },
        {
          "piece": "F",
          "outil": "butee_150_L",
          "trou_xy": [
            450,
            0
          ],
          "face_piece": "droite",
          "portee": 90
        },
        {
          "piece": "G1",
          "outil": "equerre_175_L",
          "trou_xy": [
            -300,
            250
          ],
          "face_piece": "haut",
          "portee": 135
        },
        {
          "piece": "G2",
          "outil": "equerre_175_L",
          "trou_xy": [
            300,
            -250
          ],
          "face_piece": "bas",
          "portee": 135
        }
      ],
      "serrages_reference": [
        {
          "type": "swivel",
          "piece": "F",
          "support_xy": [
            -350,
            -200
          ],
          "edge": -1,
          "height": 34
        },
        {
          "type": "grip",
          "piece": "G1",
          "support_xy": [
            -300,
            250
          ],
          "edge": -1,
          "height": 85
        },
        {
          "type": "grip",
          "piece": "G2",
          "support_xy": [
            300,
            -250
          ],
          "edge": 1,
          "height": 85
        }
      ],
      "joints": [
        {
          "id": "J1",
          "entre": [
            "F",
            "G1"
          ],
          "de": [
            -325,
            112,
            8
          ],
          "a": [
            -255,
            112,
            8
          ],
          "approche": [
            0,
            -1
          ]
        },
        {
          "id": "J2",
          "entre": [
            "F",
            "G2"
          ],
          "de": [
            255,
            -112,
            8
          ],
          "a": [
            325,
            -112,
            8
          ],
          "approche": [
            0,
            1
          ]
        }
      ],
      "obstacles": [
        {
          "type": "stop500",
          "x": 0,
          "y": 450,
          "dir": 0,
          "reach": 255
        },
        {
          "type": "stop500",
          "x": 650,
          "y": 0,
          "dir": 1,
          "reach": 255
        }
      ],
      "sortie": {
        "mode": "glisser",
        "sens_possible": "-x",
        "max_outils_demontes": 2
      },
      "defis": [
        {
          "id": "montage",
          "nom": "Bridage atelier",
          "description": "Châssis sur platines, bride les deux goussets et le tube 40 avec la pince pivotante. L’obstacle ferme la sortie droite.",
          "objectif": "Règle la pince pivotante à 58 mm sur le tube. Libère les pinces puis démonte les deux équerres qui gênent la sortie gauche (2 maximum).",
          "installation": "appuis",
          "aide": true,
          "limites": {
            "stop": 1,
            "angle": 4,
            "grip": 2,
            "swivel": 1,
            "clamp": 0
          }
        },
        {
          "id": "expert",
          "nom": "Atelier en autonomie",
          "description": "Appuis en place. Choisis les serrages et règle les ouvertures sans aide.",
          "objectif": "Règle la pince pivotante à 58 mm sur le tube. Libère les pinces puis démonte les deux équerres qui gênent la sortie gauche (2 maximum).",
          "installation": "appuis",
          "aide": false,
          "limites": {
            "stop": 1,
            "angle": 4,
            "grip": 2,
            "swivel": 1,
            "clamp": 0
          }
        }
      ]
    }
  ]
};
const OUTILS = {
  "unite": "mm",
  "table": {
    "nom": "Siegmund système 22",
    "L": 1500,
    "P": 1000,
    "H": 890,
    "trou": 22,
    "grille": [
      "x = -650 à 650 par 100, y = -400 à 400 par 100",
      "x = -700 à 700 par 100, y = -450 à 450 par 100"
    ],
    "nb_trous_dessus": 276,
    "origine": "code de la table visuelle R6 : Ø 22 confirmé par Pep, position des trous d'après le visuel du constructeur"
  },
  "avertissement": "Références et cotes fines « probables », d'après photos. Quantités = nombre d'outils dessinés sur le chariot R6, pas un inventaire. Ne rien présenter comme certifié.",
  "outils": [
    {
      "id": "butee_150_L",
      "role": "butee",
      "ref": "220410.N probable",
      "cotes": "150 x 50 x 18",
      "portee": [
        25,
        125
      ],
      "quantite": 12
    },
    {
      "id": "butee_225_L",
      "role": "butee",
      "ref": "220420.N probable",
      "cotes": "225 x 50 x 18",
      "lumiere_depuis_un_bout": [
        70,
        195
      ],
      "quantite": 8
    },
    {
      "id": "butee_500_S",
      "role": "butee",
      "ref": "2-220430.N probable",
      "cotes": "500 x 100 x 18",
      "quantite": 2
    },
    {
      "id": "butee_300",
      "role": "butee",
      "ref": null,
      "cotes": "300 x 50 x 18",
      "quantite": 1
    },
    {
      "id": "equerre_175_L",
      "role": "butee",
      "ref": "220110.N probable",
      "cotes": "175 x 175 x 50, ép. 18",
      "trous_joue_z": [
        37.5,
        87.5,
        137.5
      ],
      "lumiere_semelle": [
        33,
        139
      ],
      "quantite": null
    },
    {
      "id": "serre_joint_S22",
      "role": "serrage",
      "ref": "220610.1",
      "cotes": "portée catalogue 50–165 mm ; hauteur nominale 300 mm ; vis standard 220634 de 100 mm, Tr16×4 ; courses verticales calculées sur le modèle",
      "quantite": 15
    },
    {
      "id": "prisme_V",
      "role": "appui",
      "ref": null,
      "quantite": 3
    },
    {
      "id": "boulon_22",
      "role": "fixation",
      "ref": null,
      "note": "un par butée ou équerre",
      "quantite": 26
    },
    {
      "id": "pince_etau_250",
      "role": "serrage sur joue",
      "ref": "Milwaukee 4932471725",
      "cotes": "250 mm, ouverture tuyau 51 mm ; plage de jeu sur plat 0–35 mm indicative",
      "quantite": 20
    },
    {
      "id": "pince_pivotante_280",
      "role": "serrage sur joue",
      "ref": "Milwaukee 4932471727",
      "cotes": "280 mm, capacité sur plat 100 mm",
      "quantite": 4,
      "note": "quantité de défi estimée, parc physique à vérifier"
    }
  ]
};
boot().catch(e=>{ console.error(e); msg('Erreur de chargement : '+e.message); });
