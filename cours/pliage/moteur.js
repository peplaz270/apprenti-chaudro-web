/* Presse en 3D : tôle recalculée à chaque image à partir des vraies cotes. Opérateur à gauche (x < 0), butée à droite (x > 0). */
const M=(()=>{
const el=document.getElementById('vue'),T=THREE,rd=new T.WebGLRenderer({antialias:true,alpha:true});
rd.setPixelRatio(Math.min(2,devicePixelRatio));rd.toneMappingExposure=.9;rd.outputEncoding=T.sRGBEncoding;rd.toneMapping=T.ACESFilmicToneMapping;rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;el.appendChild(rd.domElement);
const sc=new T.Scene();sc.environment=new T.PMREMGenerator(rd).fromScene(new T.RoomEnvironment(),.04).texture;
const cam=new T.PerspectiveCamera(30,1,8,14000),sun=new T.DirectionalLight('#fff1dc',1.5);sun.position.set(-200,420,320);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-260,right:260,top:260,bottom:-260,far:1200});sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0008;sc.add(sun);const contre=new T.DirectionalLight('#8fc4ff',.9);contre.position.set(300,160,-260);sc.add(contre);
const LC=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,m,r)=>new T.MeshStandardMaterial({color:LC(c),metalness:m,roughness:r,envMapIntensity:.75}),TX=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');let q=7;const a=()=>(q=(q*16807)%2147483647)/2147483647;g.fillStyle='#d9dee2';g.fillRect(0,0,512,512);
 for(let i=0;i<260;i++){const x=a()*512,y=a()*512,r=20+a()*70,d=g.createRadialGradient(x,y,0,x,y,r);const f=a()<.5?'120,132,144':'245,248,250';d.addColorStop(0,`rgba(${f},.13)`);d.addColorStop(1,`rgba(${f},0)`);g.fillStyle=d;[0,-512,512].forEach(o=>g.fillRect(x-r+o,y-r,2*r,2*r))}
 for(let i=0;i<900;i++){g.fillStyle=`rgba(${a()<.5?'70,80,92':'255,255,255'},${.03+a()*.06})`;g.fillRect(a()*512-60,a()*512,40+a()*400,.6+a()*1.2)}
 for(let i=0;i<14;i++){g.strokeStyle=`rgba(60,68,78,${.1+a()*.14})`;g.lineWidth=.5+a()*.6;const x=a()*512,y=a()*512;g.beginPath();g.moveTo(x,y);g.lineTo(x+a()*90-45,y+a()*50-25);g.stroke()}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/170,1/170);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t})(),
PEAU=mat('#b4bfca',.62,.42),TRA=mat('#ff6c05',.1,.6),ACIER=[TRA,PEAU],OUT=mat('#767d84',.88,.34),OUV=mat('#767d84',.88,.34);PEAU.map=TX;PEAU.envMapIntensity=1.05;PEAU.roughnessMap=TX;PEAU.roughness=.55;const POLI=mat('#aab1b8',.95,.24),BLANC=mat('#cfc7b2',.1,.6),NOIR=mat('#39414a',.4,.5),ROUGE=mat('#3d9bff',.2,.45),BUT=mat('#8f9398',.85,.3),TABL=mat('#56606a',.3,.55),TR=new T.MeshBasicMaterial({color:'#fff'}),GH=new T.LineBasicMaterial({color:'#4fe08c'});
const add=(g,m,p)=>{const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;(p||sc).add(o);return o};
const ext=(pts,d)=>{const s=new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1])));const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);return g};
const box=(w,h,d,x,y,z,m,p)=>{const o=add(new T.BoxGeometry(w,h,d),m,p);o.position.set(x,y,z);return o};
const P1027=[[-.5,0],[-1.6,.7],[-6,8.4],[-5.9,10.1],[-6.7,12.6],[-15,27],[-15.1,55.5],[-15.3,56.4],[-16.2,58],[-20,62],[-20,67],[5.5,67],[6,66.5],[6,60.8],[2.6,53.8],[.2,46.4],[-.9,38.7],[-.9,30.9],[.2,23.2],[2.6,15.8],[6,8.8],[6,8.4],[1.6,.7],[.8,.1]];
const P1162=[[.4,0],[-.4,0],[-4,6],[-4.5,9.6],[-9.9,20],[-19.7,36.4],[-29.8,53],[-29.8,80],[-25.5,85],[6.1,85],[6.1,79.1],[-1.2,72.2],[-7,67.1],[-9.6,63.5],[-11,59.9],[-11.6,54.1],[-11.25,51.2],[-9.6,45],[-5.6,34.5],[0,20],[4.2,6.3]];
const presse=new T.Group(),haut=new T.Group(),but=new T.Group();sc.add(presse);presse.add(haut,but);
const pzA=add(ext(P1027,190),OUT,haut),pzB=add(ext(P1162,190),OUT,haut);
const P1062=[[.5,0],[-.5,0],[-1.4,.3],[-2.2,.9],[-6.5,5.4],[-7.1,6.9],[-8,8.1],[-49.5,51.1],[-49.5,109],[-39.5,119],[6,119],[6.5,118.5],[6.5,111.1],[-20.1,95.5],[-24.1,91.1],[-25.6,88.5],[-26.7,85.7],[-27.4,82.8],[-27.6,79.8],[-27.6,63.9],[-27.4,61.1],[-26.8,58.3],[-24.4,53.1],[6.5,5.4],[1.4,.3]],pzC=add(ext(P1062,190),OUT,haut);
/* corps de la presse : maquette de l'atelier. coupe = tronquée au bout des outils, on voit le profil ; sinon machine entière */
const MM=MACH.mats.map(([c,m,r,o,t])=>{const q=mat(t<0?c:'#ffffff',m,r);if(o<1){q.transparent=true;q.opacity=o;q.depthWrite=false}if(t>=0){const im=new Image(),x=new T.Texture(im);x.encoding=T.sRGBEncoding;im.onload=()=>{x.needsUpdate=true;dess()};im.src=MACH.tex[t];q.map=x}return q});
const MP=(()=>{const d=(b,C)=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new C(u.buffer)};const P=d(MACH.p,Int16Array),N=d(MACH.n,Int8Array);let uo=0;
 const f={c:{},p:{}},pose=(w,k,m,s0,n,z,u0)=>{const q=f[w][k+m]=f[w][k+m]||{k,m,p:[],n:[],u:[]};for(let i=s0;i<s0+n;i++){q.p.push(P[3*i]/10,P[3*i+1]/10,Math.min(z,P[3*i+2]/10));q.n.push(N[3*i]/127,N[3*i+1]/127,N[3*i+2]/127)}if(u0>=0)for(let i=0;i<2*n;i++)q.u.push(MACH.u[u0+i])};
 MACH.obj.forEach(([k,m,s0,n])=>{const t=MACH.mats[m][4]>=0?uo:-1;if(t>=0)uo+=2*n;let a=1e9,b=-1e9,x=-1e9,xm=1e9;for(let i=s0;i<s0+n;i++){const z=P[3*i+2]/10;a=Math.min(a,z);b=Math.max(b,z);xm=Math.min(xm,P[3*i]/10)}
  pose('p',k,m,s0,n,1e9,t);if(k==='d'||(a<95&&t<0&&!(a<-1240&&k==='f')&&!(b<-1150&&n<700&&a<-1237)&&xm>-135))pose('c',k,m,s0,n,k==='d'?1e9:95,-1)});
 const O={};for(const w in f){const g={f:new T.Group(),h:new T.Group(),x:new T.Group(),r:new T.Group(),d:new T.Group()};for(const q of Object.values(f[w])){const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(q.p,3));e.setAttribute('normal',new T.Float32BufferAttribute(q.n,3));if(q.u.length)e.setAttribute('uv',new T.Float32BufferAttribute(q.u,2));const o=add(e,MM[q.m],g[q.k]);if(MACH.mats[q.m][3]<1)o.castShadow=false}O[w]=g}return O})();
const chx=new T.Group(),doi=[new T.Group(),new T.Group()];presse.add(chx);but.add(...doi);const dGeo=MP.c.d;dGeo.position.x=-121;/* marches du doigt, cotes de la commande : 29,8 puis 34,85 de profondeur, 10 puis 10,35 de haut */
dGeo.traverse(o=>{if(!o.isMesh)return;const a=o.geometry.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i);if(Math.abs(x-156)<.05)a.setX(i,150.8);if(Math.abs(x-191)<.05)a.setX(i,185.65);if(Math.abs(y-14)<.05&&x<285)a.setY(i,14.35)}a.needsUpdate=true});doi[0].add(dGeo);doi[1].add(dGeo.clone());
let ent=null;function entiere(v){if(v===ent)return;ent=v;const a=MP[v?'p':'c'],b=MP[v?'c':'p'];[b.f,b.h,b.x,b.r].forEach(g=>g.parent&&g.parent.remove(g));presse.add(a.f);haut.add(a.h);chx.add(a.x,a.r);a.h.position.y=-200;[a.x,a.r].forEach(g=>g.position.x=-121);const l=v?2100/190:1;pzA.scale.z=pzB.scale.z=pzC.scale.z=l;if(die)die.scale.z=l;uL=null;lum(v?1:0)}
/* doigts de butée : un seul au milieu si la tôle est étroite, sinon à 45 mm des bouts (règle de l'atelier) */
function doigts(h,z){const d=z!=null?z:h<180?0:h/2-45;doi[0].position.z=d;doi[1].position.z=-d;doi[1].visible=d>0}
let die=null;
const sol=add(new T.PlaneGeometry(3000,3000),new T.ShadowMaterial({opacity:.45}));sol.rotation.x=-Math.PI/2;sol.position.y=-1020;
const tole=add(new T.BufferGeometry(),ACIER),trait=add(new T.BoxGeometry(1.6,.5,1),TR);trait.castShadow=false;const ar=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:'#5a2500'}));tole.add(ar);const forme=g=>{tole.geometry.dispose();ar.geometry.dispose();tole.geometry=g;ar.geometry=new T.EdgesGeometry(g,35)};let ghost=null;
function vé(V){if(die&&die.V===V)return;if(die)presse.remove(die);const W={12:18,16:24,25:35}[V]||V*1.4,h=V/2,p=h/Math.tan(Math.PI/6);die=add(ext([[-W/2,0],[-h,0],[0,-p],[h,0],[W/2,0],[W/2,-62],[30,-62],[30,-80],[-30,-80],[-30,-62],[-W/2,-62]],190),OUV,presse);die.V=V;die.scale.z=ent?2100/190:1}
/* chaîne : fl = longueurs à plat entre lignes de pli, an = angle de pli (déviation, degrés) ; renvoie la fibre moyenne et les coins extérieurs */
const rad=d=>d*Math.PI/180;
function marche(fl,an,e,ri,dl,sens){let x=0,y=0,a=0;const pts=[],coins=[];const r=ri+e/2;
 const arc=t=>{const n=Math.max(1,Math.ceil(Math.abs(t)/7)),d=rad(t)/n;for(let i=0;i<n;i++){const c=2*r*Math.sin(Math.abs(d)/2);a+=d/2;x+=c*Math.cos(a);y+=c*Math.sin(a);a+=d/2;pts.push([x,y,a])}};
 const rec=q=>{const t=Math.abs(q);return(ri+e)*Math.tan(rad(t)/2)-dl/2*t/90};
 return{pts,arc,droit(L,t1,t2){const l=Math.max(.1,L-rec(t1)-(t2?rec(t2):0));coins.push([x+l/2*Math.cos(a),y+l/2*Math.sin(a),a,L]);x+=l*Math.cos(a);y+=l*Math.sin(a);pts.push([x,y,a])},coins,get a(){return a}}}
/* pli courant c, ouvert de th ; le reste des plis à leur angle */
function profil(fl,an,c,th,e,ri,dl){const D=marche(fl,an,e,ri,dl),G=marche(fl,an,e,ri,dl),ml=[],mr=[],pl=(M_,t,L)=>{const n=M_.pts.length;if(Math.abs(t)>.01)M_.arc(t);const q=M_.pts;L.push([...(Math.abs(t)>.01&&q.length-n>1?q[n+Math.floor((q.length-n)/2)-1]:q[q.length-1]),t<0?-1:1])};
 if(th>.01){D.arc(th/2);G.arc(th/2)}
 for(let i=c+1;i<fl.length;i++){const t2=i<fl.length-1?an[i]:0;D.droit(fl[i],i===c+1?th:an[i-1],t2);if(i<fl.length-1)pl(D,t2,mr)}
 for(let i=c;i>=0;i--){const t2=i>0?an[i-1]:0;G.droit(fl[i],i===c?th:an[i],t2);if(i>0)pl(G,t2,ml)}
 const mir=p=>[-p[0],p[1],-p[2],p[3]];
 return{pts:[...G.pts.map(mir).reverse(),[0,0,0],...D.pts],coins:[...G.coins.map(mir).reverse(),...D.coins],mi:[...ml.map(mir).reverse(),[0,0,0,th<0?-1:1],...mr]}}
const geo=(pts,e,d)=>{const o=pts.map(p=>[p[0]+Math.sin(p[2])*e/2,p[1]-Math.cos(p[2])*e/2]),i=pts.map(p=>[p[0]-Math.sin(p[2])*e/2,p[1]+Math.cos(p[2])*e/2]);return ext([...o,...i.reverse()],d)};
/* frappe : poinçon et matrice à 90° (vé de 16, tôle de 2, rayon 2,6) */
const FP=(()=>{const p=[],r=2.6,c=r;for(let i=0;i<=12;i++){const a=(i/12-.5)*Math.PI/2;p.push([r*Math.sin(a),c-r*Math.cos(a)])}return[...p,[14,c-r*Math.SQRT1_2+14-r*Math.SQRT1_2],[14,75],[-14,75],[-14,c-r*Math.SQRT1_2+14-r*Math.SQRT1_2]]})();
const fPz=add(ext(FP,190),OUT,haut),fDie=add(ext([[-18,0],[-8,0],[0,-8],[8,0],[18,0],[18,-62],[30,-62],[30,-80],[-30,-80],[-30,-62],[-18,-62]],190),OUV,presse);fPz.visible=fDie.visible=false;let fra=false;function frappe(v){fra=v;fPz.visible=fDie.visible=v;if(v){pzA.visible=pzB.visible=pzC.visible=false}if(die)die.visible=!v}
/* plieuse à tablier (tablier.js) : construite à la première image où elle sert. o.v = 1 machine entière, sinon tranche ; lv ouverture 0 à 1, ta angle du tablier, th angle de la tôle, x recul de la tôle */
let uX=null;const ctx2=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=mat('#fff',.05,.5);m.map=t;return m};
function lum(v){Object.assign(sun.shadow.camera,v?{left:-1900,right:1900,top:1900,bottom:-1900,far:6000}:{left:-260,right:260,top:260,bottom:-260,far:1200});sun.position.set(v===2?260:-200,420,v===2?150:320).multiplyScalar(v?5:1);sun.shadow.bias=v?-.002:-.0008;sun.shadow.mapSize.set(v===2?2048:1024,v===2?2048:1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}sun.shadow.camera.updateProjectionMatrix()}
let uL=null;function plieuse(o={}){const q_=uL;uL=null;cache();uL=q_;mode='presse';presse.visible=false;trait.visible=false;if(ghost){sc.remove(ghost);ghost=null}if(!uX){uX=PVX(T,mat,ctx2);sc.add(uX.R,uX.C)}const v=!!o.v,e=o.e||1,h=o.h==null?e*2:o.h;if(uL!==v){uL=v;lum(v?2:0)}
 uX.R.visible=v;uX.C.visible=!v;uX.pose({e:o.nu?0:e,ouv:o.lv||0,ang:o.ta==null?o.th||0:o.ta,haut:h,but:o.but||92});uX.eclaire(...(o.hi||[]));
 sol.visible=true;sol.position.y=v?-757:-263;tole.visible=!o.nu;if(!o.nu){const x=o.x||0;forme(geo(uX.fibre(e,h,o.th||0,o.ar||(v?400:130),o.ail||50),e,o.D||(v?900:172)));tole.rotation.set(0,0,0);tole.position.set(x,o.y||0,0)}}
let mode='presse',cur=null,labs=[],vues={az:-.52,el:.3,di:640,cx:0,cy:12},but0={...vues},drag=null;
el.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)});
el.addEventListener('pointermove',e=>{if(!drag)return;but0.az-=(e.clientX-drag[0])*.006;but0.el=Math.min(1.3,Math.max(.04,but0.el+(e.clientY-drag[1])*.005));but0.az=Math.max(-1.4,Math.min(1.4,but0.az));vues.az=but0.az;vues.el=but0.el;drag=[e.clientX,e.clientY];dess()});
['pointerup','pointercancel'].forEach(k=>el.addEventListener(k,()=>drag=null));
function taille(){const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;rd.setSize(w,h,false);cam.aspect=w/h;if(cad[0]||cad[1])cam.setViewOffset(w,h,-cad[0]*w,-cad[1]*h,w,h);else cam.clearViewOffset();cam.updateProjectionMatrix();dess()}
new ResizeObserver(taille).observe(el);
const etq=(t,x,y,z,c)=>labs.push({t,x,y,z:z||0,c:c||''});
/* numéros des arêtes, comme sur la gamme : 0 = bord de départ, 1 à n = plis, n+1 = bord de fin */
let nums=[],numOn=true;const nn_=[];
function numer(p,o,e,h,pr){nums=[];const n=o.fl.length-1;if(o.num===null||o.tout||n>5)return;const N=o.num||(pr&&n===1?[2,1,0]:[...Array(n+2)].map((_,i)=>i)),A=p.pts[0],B=p.pts[p.pts.length-1],q=[[A[0],A[1],-Math.cos(A[2]),-Math.sin(A[2])],...p.mi.map(m=>[m[0],m[1],Math.sin(m[2])*m[3],-Math.cos(m[2])*m[3]]),[B[0],B[1],Math.cos(B[2]),Math.sin(B[2])]];q.forEach((c,i)=>{if(N[i]!=null)nums.push({t:String(N[i]),x:c[0]+c[2]*(i&&i<n+1?e/2:0),y:c[1]+c[3]*(i&&i<n+1?e/2:0),u:c[2],w:c[3],h:h/2,p:0})})}
/* lignes de pli tracées sur la tôle : visibles à plat, elles s'effacent quand le pli se forme */
const plG=new T.Group(),plM=[];tole.add(plG);
function lignes(p,o,e,h,pr){while(plG.children.length)plG.remove(plG.children[0]);const tot=o.fl.reduce((a,b)=>a+b,0);if(tot<40)return;const w=Math.max(.55,Math.min(3.2,tot/230)),d=Math.max(4,h/14);
 p.mi.forEach((m,i)=>{const cu=pr&&i===o.c,t=Math.abs(cu?o.th:pr?o.an[i]:o.an[i])||0,op=1-t/55;if(op<=.02||cu&&o.trait!=null)return;const v=[],id=[],ux=Math.cos(m[2]),uy=Math.sin(m[2]);
  for(const s of [1,-1]){const k=s*(e/2+.12),X=m[0]-uy*k,Y=m[1]+ux*k;for(let z=-h/2;z<h/2;z+=d*1.5){const z2=Math.min(h/2,z+d),n=v.length/3;v.push(X-ux*w,Y-uy*w,z,X+ux*w,Y+uy*w,z,X+ux*w,Y+uy*w,z2,X-ux*w,Y-uy*w,z2);id.push(n,n+1,n+2,n,n+2,n+3)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(id);const M_=plM[i]||(plM[i]=new T.MeshBasicMaterial({color:'#0b4fb3',side:T.DoubleSide,transparent:true,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));M_.opacity=op;plG.add(new T.Mesh(g,M_))})}
const avant_=l=>{const a=new T.Vector3(l.x,l.y,l.h).applyMatrix4(tole.matrixWorld),b=new T.Vector3(l.x,l.y,-l.h).applyMatrix4(tole.matrixWorld);return a.distanceTo(cam.position)<=b.distanceTo(cam.position)?1:-1};
function numeros(w,h){const R=[];nds.forEach(n=>{if(!n.hidden&&n.offsetWidth)R.push([parseFloat(n.style.left),parseFloat(n.style.top),n.offsetWidth/2,n.offsetHeight/2])});const on=numOn&&tole.visible;let j=0;
 if(on)nums.forEach(l=>{const s=avant_(l)*l.h,f=(x,y)=>{const p=new T.Vector3(x,y,s).applyMatrix4(tole.matrixWorld).project(cam);return[(p.x+1)/2*w,(1-p.y)/2*h]},a=f(l.x,l.y);const g=cad[0]>0?w*(1-cad[2])+12:12;if(a[0]<g||a[0]>w-4||a[1]<4||a[1]>h-4)return;const b=f(l.x+l.u*8,l.y+l.w*8);let dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy);if(m<1){dx=0;dy=1;m=1}dx/=m;dy/=m;
  const C=[[1,0,17],[1,.6,20],[1,-.6,20],[1,0,30],[0,1,20],[0,-1,20],[1,0,42],[-1,0,20],[-1,.7,28],[-1,-.7,28]].map(([p,q,d])=>{const z=Math.hypot(p,q)||1;return[a[0]+(dx*p-dy*q)/z*d,a[1]+(dy*p+dx*q)/z*d]}),ok=c=>c[0]>g&&c[0]<w-12&&c[1]>12&&c[1]<h-12&&!R.some(r=>Math.abs(r[0]-c[0])<r[2]+12&&Math.abs(r[1]-c[1])<r[3]+12);
  let k=ok(C[l.p])?l.p:C.findIndex(ok);if(k<0)k=0;const c=C[k],n=nn_[j]||(nn_[j]=el.appendChild(document.createElement('div')));j++;n.hidden=false;n.className='et nu';if(n.textContent!==l.t)n.textContent=l.t;n.style.left=Math.min(w-12,Math.max(12,c[0]))+'px';n.style.top=Math.min(h-12,Math.max(12,c[1]))+'px';R.push([c[0],c[1],11,11])});
 for(;j<nn_.length;j++)nn_[j].hidden=true}
/* tube cintré, pour les questions de procédé */
const tG=new T.Group();sc.add(tG);tG.visible=false;{const g=new T.TorusGeometry(90,12,28,60,Math.PI*.6),m=mat('#a6b0ba',.75,.35);m.side=T.DoubleSide;const o=add(g,m,tG);o.rotation.z=Math.PI*.2}
function tube(){cache();presse.visible=false;tole.visible=false;trait.visible=false;if(ghost){sc.remove(ghost);ghost=null}tG.visible=true;sol.visible=true;sol.position.y=-20}
let cad=[0,0,1];/* décalage du sujet (part de l'écran) et largeur utile */
function cadre(x,y,u){cad=[x,y,u||1];taille(1)}
const nds=[];
function dess(){const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;const v=vues,di=v.di*Math.max(1,1.28/(cam.aspect*cad[2]));
 cam.position.set(v.cx+di*Math.sin(v.az)*Math.cos(v.el),v.cy+di*Math.sin(v.el),(v.cz||0)+di*Math.cos(v.az)*Math.cos(v.el));cam.lookAt(v.cx,v.cy,v.cz||0);cam.updateMatrixWorld();rd.render(sc,cam);
 labs.forEach((l,i)=>{const n=nds[i]||(nds[i]=el.appendChild(document.createElement('div')));const p=new T.Vector3(l.x,l.y,l.z).project(cam),cl='et '+l.c;n.hidden=false;if(n.className!==cl)n.className=cl;if(n.textContent!==l.t)n.textContent=l.t;const m=n.offsetWidth/2+4,g=cad[0]>0?w*(1-cad[2])+m:m;n.style.left=Math.min(w-m,Math.max(g,(p.x+1)/2*w))+'px';n.style.top=Math.min(h-16-(cad[0]>0?70:0),Math.max(cad[0]>0?74:16,(1-p.y)/2*h))+'px'});for(let i=labs.length;i<nds.length;i++)nds[i].hidden=true;numeros(w,h)}
/*ajuste*/const exo_=/^#ex/.test(location.hash);let di0=0,nom0=0;
/* recule et centre la caméra pour que la pièce et ses cotes remplissent la place disponible */
function ajuste(c,neuf){if(!exo_||presse.visible)return{...c,cz:0};const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return{...c,cz:0};
 const P=[],q=new T.Vector3();sc.updateMatrixWorld();(function tr(o){if(!o.visible||[sol,sG].includes(o))return;const a=o.geometry&&o.geometry.attributes&&o.geometry.attributes.position;if(a&&a.count&&!o.isInstancedMesh){const s=Math.max(1,Math.floor(a.count/260));for(let i=0;i<a.count;i+=s){q.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld);P.push([q.x,q.y,q.z,0,0])}}o.children.forEach(tr)})(sc);
 if(!P.length)return{...c,cz:0};labs.forEach(l=>P.push([l.x,l.y,l.z,String(l.t).length*4.6+10,14]));if(tole.visible)nums.forEach(l=>{q.set(l.x,l.y,avant_(l)*l.h).applyMatrix4(tole.matrixWorld);P.push([q.x,q.y,q.z,30,30])});
 const W=w*(cad[0]>0?.55:1)-22,H=h-(cad[0]>0?90:26),sa=Math.sin(c.az),ca=Math.cos(c.az),se=Math.sin(c.el),ce=Math.cos(c.el),f=h/2/Math.tan(Math.PI/12),k=Math.max(1,1.28/(cam.aspect*cad[2]));let x=c.cx,y=c.cy,z=0,D=c.di*k;
 for(let n=0;n<9;n++){let a=1e9,b=-1e9,d=1e9,e=-1e9;for(const p of P){const u=p[0]-x,v=p[1]-y,t=p[2]-z,de=Math.max(20,D-(u*sa*ce+v*se+t*ca*ce)),X=(u*ca-t*sa)*f/de,Y=(-u*sa*se+v*ce-t*ca*se)*f/de;a=Math.min(a,X-p[3]);b=Math.max(b,X+p[3]);d=Math.min(d,Y-p[4]);e=Math.max(e,Y+p[4])}
  const mx=(a+b)/2*D/f,my=(d+e)/2*D/f;x+=mx*ca-my*sa*se;y+=my*ce;z+=-mx*sa-my*ca*se;D*=Math.min(2,Math.max(.5,Math.max((b-a)/W,(e-d)/H)))}
 let di=Math.max(D/k,c.di*.3);if(neuf||c.di<nom0/2.5)di0=0;nom0=c.di;di=di0=Math.max(di,di0);return{...c,cx:x,cy:y,cz:z,di}}
let anim=0;function vers(ms,f,fin){const n=++anim,t0=performance.now();if(matchMedia('(prefers-reduced-motion:reduce)').matches)ms=1;(function b(){if(n!==anim)return;const k=Math.min(1,(performance.now()-t0)/ms);f(k<.5?2*k*k:1-2*(1-k)*(1-k));dess();k<1?requestAnimationFrame(b):fin&&fin()})()}
function camera(o){Object.assign(but0,o)}
const suivre=(a,b,k)=>['di','cx','cy'].forEach(c=>vues[c]=a[c]+(b[c]-a[c])*k);
/* o : fl, an, c (pli courant), th, side (+1 = grande abscisse contre la butée, -1 = retournée), e, ri, dl, V, h, X, contact, trait (écart du tracé), rec, py */
function pose(o){cur=o;mode='presse';cache();presse.visible=true;tole.visible=true;entiere(!!o.tout);presse.position.z=o.tout?0:o.h/2+3-95;but.position.z=-presse.position.z;doigts(o.h,o.dz);sol.visible=true;sol.position.y=-1020;if(ghost){sc.remove(ghost);ghost=null}vé(o.V);pzB.visible=o.pz==='P1162';pzC.visible=o.pz==='P1062';pzA.visible=!pzB.visible&&!pzC.visible;if(fra)frappe(true);else die.visible=true;MP[ent?'p':'c'].h.position.y=-200+(pzB.visible?18:pzC.visible?52:0);
 const p=profil(o.fl,o.an,o.c,o.th,o.e,o.ri,o.dl),a=rad(o.th/2),yb=-(o.V/2)*Math.tan(a)+(o.ri+o.e)*(1/Math.cos(a)-1),yc=yb+o.e/2;if(o.fle){const q=p.pts,z=q.pop(),L=z[0];for(let i=1;i<=16;i++){const u=i/16;q.push([L*u,-o.fle*u*u,Math.atan(-2*o.fle*u/L)])}}
 numer(p,o,o.e,o.h,1);lignes(p,o,o.e,o.h,1);forme(geo(p.pts,o.e,o.h));tole.rotation.set(0,o.side<0?Math.PI:0,0);if(o.tour!=null)tole.rotation.y=o.tour;if(o.bas)tole.rotation.z=o.bas;tole.position.set(0,yc,0);
 haut.position.y=yb+o.e+(o.lv||0);but.position.x=o.contact+(o.rec||0)-29.8*(o.av!=null?o.av:o.sou||0);but.position.y=(1+o.e/2)*(1-(o.sou||0))-4*(o.sou||0);/* R1 = 75 + e/2, ou 70 sur le soutien */chx.position.set(but.position.x,0,0);MP[ent?'p':'c'].r.position.y=0;
 trait.visible=o.trait!=null&&o.th<.5;if(trait.visible){trait.scale.z=o.h;trait.position.set(o.trait,o.e+.2,0)}
 return{yc,p}}
const ZO=[[-51,33,67,187],[-80,20,232,1150]];
function touche(o,max=90){const pol=o.pz==='P1162'?P1162:P1027;for(let t=4;t<=max;t+=2){const p=profil(o.fl,o.an,o.c,t,o.e,o.ri,o.dl).pts,a=rad(t/2),y=o.e/2;let hit=null;for(let i=1;i<p.length&&!hit;i++)for(let k=0;k<=1;k+=.04){const sx=o.side<0?-1:1,X=sx*(p[i-1][0]+(p[i][0]-p[i-1][0])*k),Y=p[i-1][1]+(p[i][1]-p[i-1][1])*k-y;if(Y<6)continue;for(const [a1,b1,c1,d1] of ZO)if(X>a1&&X<b1&&Y>c1&&Y<d1)hit=[X,Y,c1>200?'tablier':'porte-outil'];if(!hit&&Y<67){let n=0;for(let q=0,r=pol.length-1;q<pol.length;r=q++){const A=pol[q],B=pol[r];if((A[1]>Y)!==(B[1]>Y)&&X<(B[0]-A[0])*(Y-A[1])/(B[1]-A[1])+A[0])n^=1}if(n)hit=[X,Y,'poinçon']}if(hit)break}if(hit)return{t,x:hit[0],y:hit[1],n:hit[2]}}return null}
function libre(o){mode='piece';cache();tole.visible=true;presse.visible=false;trait.visible=false;const mk=fl=>{const p=profil(fl,o.an,0,o.an[0],o.e,o.ri,o.dl),s=p.coins[1],c=Math.cos(-s[2]),n=Math.sin(-s[2]),R=q=>[(q[0]-s[0])*c-(q[1]-s[1])*n,(q[0]-s[0])*n+(q[1]-s[1])*c,q[2]-s[2],q[3]];return{pts:p.pts.map(R),coins:p.coins.map(R),mi:p.mi.map(R)}};
 const p=mk(o.fl);numer(p,o,o.e,o.h,0);lignes(p,o,o.e,o.h,0);forme(geo(p.pts,o.e,o.h));tole.rotation.set(0,0,0);tole.position.set(0,0,0);
 if(ghost){sc.remove(ghost);ghost=null}labs=[];
 const xs=p.pts.map(q=>q[0]),ys=p.pts.map(q=>q[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
 if(o.plan){const g=(()=>{const an=o.an;o.an=o.plan.an;const r=mk(o.plan.fl);o.an=an;return r})();
  /* calé sur la première aile : l'écart se voit de l'autre côté */
  const dx=Math.min(...xs)-Math.min(...g.pts.map(q=>q[0]));ghost=new T.Group();[-o.h/2-1,o.h/2+1].forEach(z=>ghost.add(z<0?new T.Line(new T.BufferGeometry().setFromPoints(g.pts.map(q=>new T.Vector3(q[0]+dx,q[1],z))),GH):rub(g.pts.map(q=>[q[0]+dx,q[1]]),1.7,z+.6,'#4fe08c')));sc.add(ghost)}
 p.coins.forEach((q,i)=>{const l=o.lab&&o.lab[i];const sg=i&&o.an[i-1]<0?-1:1;if(l)etq(l[0],q[0]+Math.sin(q[2])*16*sg,q[1]-Math.cos(q[2])*16*sg,o.h/2,l[1])});
 if(o.angs)p.coins.slice(1).forEach((q,i)=>{const b=p.coins[i],m=[(q[0]+b[0])/2,(q[1]+b[1])/2];etq(o.angs[i][0],m[0],m[1],o.h/2,o.angs[i][1])});
 sol.position.y=Math.min(...ys)-22;const di=Math.max(330,(Math.max(...xs)-Math.min(...xs))*2.1,(Math.max(...ys)-Math.min(...ys))*3.1);Object.assign(vues,{cx,cy,di});dess()}
function presseVue(z){sol.position.y=-1020;return z?{di:300,cx:0,cy:10}:{di:cur&&cur.large||640,cx:cur?cur.cxv||0:0,cy:14}}
/* ---------- pièces entières, vraie géométrie ---------- */
const bd=new T.Group();sc.add(bd);const ENS={};
function lisse(V,J){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V.map(x=>x/10),3));g.setIndex(J);const n=g.toNonIndexed(),p=n.attributes.position,F=[],A=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3(),m={};
 for(let i=0;i<p.count;i+=3){A.fromBufferAttribute(p,i);B.fromBufferAttribute(p,i+1).sub(A);C.fromBufferAttribute(p,i+2).sub(A);const f=B.clone().cross(C),a=f.length();f.divideScalar(a||1);F.push([f,a]);for(let k=0;k<3;k++){const c=J[i+k];(m[c]=m[c]||[]).push(i/3)}}
 const N=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const f=F[Math.floor(i/3)][0],s=new T.Vector3();m[J[i]].forEach(q=>{if(F[q][0].dot(f)>.8)s.addScaledVector(F[q][0],F[q][1])});s.normalize();s.toArray(N,i*3)}n.setAttribute('normal',new T.BufferAttribute(N,3));return n}
const TEI=['#87919a','#a2abb2','#79838c','#b3bbc1','#929ca4'];
function ens(id,o={}){cache();presse.visible=false;tole.visible=false;trait.visible=false;if(ghost){sc.remove(ghost);ghost=null}let G=ENS[id];
 if(!G){G=ENS[id]=new T.Group();PIECES[id].forEach(([n,V,J],i)=>{const m=mat(n==='prisme'?'#ff7410':TEI[i%5],.7,.36);m.transparent=true;m.side=T.DoubleSide;const q=add(lisse(V,J),m,G);q.userData={n,i,j:PIECES[id].slice(0,i).filter(x=>x[0]===n).length}});sc.add(G)}
 G.visible=true;G.rotation.y=o.rot||0;const e=o.ecl||0,a=o.reste==null?1:o.reste;sol.visible=true;sol.position.y=-1;
 G.children.forEach(q=>{const u=q.userData,pr=(o.hi||['prisme']).includes(u.n),pi=u.n==='prisme';if(!u.c0)u.c0=q.material.color.clone();q.material.color.copy(pr?LC('#ff7410'):pi?LC('#8d99a5'):u.c0);q.material.opacity=pr?1:a;q.visible=q.material.opacity>.02;q.castShadow=q.material.opacity>.5;q.material.depthWrite=q.material.opacity>.6;q.position.set(0,0,0);q.scale.set(1,1,1);
  if(id==='rt'){const y={transfo:70,virole:120,arrivee:150,bouchon:150,bride:-25}[u.n]||0;q.position.y=y*e;if(pi)q.position.z=(u.j?-1:1)*45*e;if(u.n==='transfo')q.position.z=(u.j?-1:1)*20*e;if(u.n==='bouchon')q.position.x=-60*e;if(pi&&o.large)q.scale.x=1+o.large*8/180}});return G}
/* ---------- autres formes à la presse : outils redessinés, tôle calculée ---------- */
const sG=new T.Group(),sH=new T.Group();sc.add(sG);sG.add(sH);const URE=mat('#c9861a',0,.6);
const arc=(cx,cy,r,a,b,n=10)=>[...Array(n+1)].map((_,i)=>{const t=rad(a+(b-a)*i/n);return[cx+r*Math.cos(t),cy+r*Math.sin(t)]});
const TIGE=(w,y0,H)=>[[w,y0],[w,H-26],[7,H-26],[7,H],[-7,H],[-7,H-26],[-w,H-26],[-w,y0]],SOC=(W,h)=>[[W,-h],[12,-h],[12,-h-16],[-12,-h-16],[-12,-h],[-W,-h]];
let sCle='';const net=g=>{for(let i=g.children.length-1;i>=0;i--)if(g.children[i]!==sH){g.children[i].geometry.dispose();g.remove(g.children[i])}};
function speciale(id,u){cache();mode='presse';presse.visible=false;trait.visible=false;if(ghost){sc.remove(ghost);ghost=null}sG.visible=true;tole.visible=true;sol.visible=true;sol.position.y=-90;tole.rotation.set(0,0,0);tole.position.set(0,0,0);const D=150,e=2,A=(q,m,g)=>add(ext(q,D),m,g);const neuf=k=>{if(sCle===k)return 0;sCle=k;net(sG);net(sH);return 1};
 const lv=(1-Math.min(1,u/.15))*40,w=Math.max(0,(u-.15)/.85);
 if(id==='ecr'){const st=w<.55?0:1;if(neuf('ecr'+st)){if(!st){A([[.4,0],[13,48],...TIGE(13,48,110).slice(1),[-.4,0]],OUT,sH);A([[-22,0],[-8,0],[0,-30],[8,0],[22,0],...SOC(22,58)],OUV,sG)}else{A([[26,0],[26,60],[7,60],[7,90],[-7,90],[-7,60],[-26,60],[-26,0]],OUT,sH);A([[26,0],...SOC(26,58),[-26,0]],OUV,sG)}}
  if(!st){const th=148*Math.min(1,w/.4),a=rad(th/2),V=16,ri=.8,yb=-(V/2)*Math.tan(a)*.0-Math.min(24,(V/2)*Math.tan(a)-(ri+e)*(1/Math.cos(a)-1));const q=profil([42,19],[0],0,th,e,ri,4);forme(geo(q.pts,e,D));tole.position.set(0,yb+e/2,0);const up=w>.42?(w-.42)*520:0;sH.position.y=yb+e+lv+up;return{th,st}}
  const k=Math.min(1,(w-.55)/.4),gap=.35+(1-k)*(1-k)*9,r=gap/2+e/2,th=180-30*(1-k)*(1-k),q=[[-44,e/2,0],[0,e/2,0]];for(let i=1;i<=18;i++){const t=rad(th)*i/18;q.push([r*Math.sin(t),e/2+r-r*Math.cos(t),t])}const z=q[q.length-1];q.push([z[0]+17*Math.cos(rad(th)),z[1]+17*Math.sin(rad(th)),rad(th)]);forme(geo(q,e,D));sH.position.y=Math.max(z[1],q[q.length-1][1])+e/2+.1+(k<.05?18:0);return{th,st}}
 if(id==='soy'){const H=8;if(neuf(id)){A([[34,2],[34,0],...SOC(34,50),[-34,H],[-5,H],[2,0]],OUV,sG);A([[2,0],[34,0],[34,50],[7,50],[7,80],[-7,80],[-7,50],[-34,50],[-34,H],[-5,H]],OUT,sH)}
  const a=rad(49*w),r=1.6+e/2,yl=H+e/2,q=[[-60,yl,0],[-6,yl,0]];let x=-6,y=yl;const n=8;for(let i=1;i<=n;i++){const t=a*i/n;q.push([x+r*Math.sin(t),y-r*(1-Math.cos(t)),-t])}let z=q[q.length-1];const dy=w*H-2*r*(1-Math.cos(a)),l=a>.02?Math.max(0,dy/Math.sin(a)):0;x=z[0]+l*Math.cos(a);y=z[1]-l*Math.sin(a);q.push([x,y,-a]);const cx=x+r*Math.sin(a),cy=y+r*Math.cos(a);for(let i=1;i<=n;i++){const t=a*(1-i/n);q.push([cx-r*Math.sin(t),cy-r*Math.cos(t),-t])}z=q[q.length-1];q.push([z[0]+54,z[1],0]);forme(geo(q,e,D));sH.position.y=H*(1-w)+e+lv;return{h:w*H}}
 if(id==='ray'){const R=20,V=60,th=88*w,a=rad(th/2);if(neuf(id)){A([...arc(0,R,R,-90,0,12),...TIGE(R,R,100),...arc(0,R,R,-180,-90,12)],OUT,sH);A([[44,0],...SOC(44,62),[-44,0],[-30,0],[-6,-40],[6,-40],[30,0]],OUV,sG)}
  const yb=-(V/2)*Math.tan(a)+(R+e)*(1/Math.cos(a)-1),q=profil([62,62],[0],0,Math.max(.02,th),e,R,8.6*2.2);forme(geo(q.pts,e,D));tole.position.set(0,yb+e/2,0);sH.position.y=yb+e+lv;return{th}}
 if(id==='ner'){const r=8,p=9*w;if(neuf(id)){A([...arc(0,r-1,r-1,-90,0,10),[r-1,18],[26,30],[26,60],[7,60],[7,90],[-7,90],[-7,60],[-26,60],[-26,30],[-r+1,18],...arc(0,r-1,r-1,-180,-90,10)],OUT,sH);A([[46,0],...SOC(46,50),[-46,0],[-12,0],[-9,-13],[9,-13],[12,0]],OUV,sG)}
  const q=[[-62,e/2,0]];const f=x=>e/2-p*Math.pow(Math.cos(Math.min(1,Math.abs(x)/14)*Math.PI/2),2);for(let i=-20;i<=20;i++){const x=i/20*14,d=(f(x+.05)-f(x-.05))/.1;q.push([x,f(x),Math.atan(d)])}q.push([62,e/2,0]);forme(geo(q,e,D));sH.position.y=e-p+lv;return{p}}
 if(id==='ure'){neuf(id+Math.round(w*200));const th=88*w,a=rad(th/2),ri=3,q=profil([44,44],[0],0,Math.max(.02,th),e,ri,4),yb=-w*17;net(sG);net(sH);const uf=[];for(let i=-16;i<=16;i++){const x=i*2,y=Math.min(3.4*w,Math.max(yb,yb+(Math.abs(x)*Math.tan(a)-(ri+e)*(1/Math.cos(a)-1))));uf.push([x,y])}A([[.6,0],[13,24],...TIGE(13,24,90).slice(1),[-13,24],[-.6,0]],OUT,sH);A([...uf,[32,-40],[-32,-40]],URE,sG);A([[33,-6],[42,-6],...SOC(42,54),[-42,-6],[-33,-6],[-33,-41],[33,-41]],OUV,sG);
  forme(geo(q.pts,e,D));tole.position.set(0,yb+e/2,0);sH.position.y=yb+e+lv;return{th}}}
/* ---------- emboutissage d'une cuvette : révolution, ouverte d'un quart pour voir la coupe ---------- */
const eG=new T.Group(),eT=new T.Group(),eP=new T.Group(),eS=new T.Group();sc.add(eG);eG.add(eT,eP,eS);
function rev(pts,m,mc,g,on){const F0=Math.PI/2,F1=2*Math.PI,N=72,V=[],J=[],n=pts.length;for(let j=0;j<=N;j++){const f=F0+(F1-F0)*j/N;pts.forEach(([r,y])=>{const Y=y+(on?on(r,f):0);V.push(r*Math.cos(f)*10,Y*10,r*Math.sin(f)*10)})}for(let j=0;j<N;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n,c=a+n,d=b+n;J.push(a,c,b,b,c,d)}add(lisse(V,J),m,g);
 const S=(f,s)=>{const G=new T.ShapeGeometry(new T.Shape(pts.map(([r,y])=>new T.Vector2(r,y+(on?on(r,f):0)))));const o=add(G,mc,g);o.rotation.y=-f};S(F0);S(F1)}
const deux=m=>{const q=m.clone();q.side=T.DoubleSide;return q},PE2=deux(PEAU),TR2=deux(TRA),OU2=deux(OUT),OV2=deux(OUV),CO2=deux(mat('#4d555d',.5,.6));PE2.map=PE2.roughnessMap=null;PE2.color.copy(LC('#a6b0ba'));
let eCle='';function embout(u,R0,sf){cache();presse.visible=false;tole.visible=false;trait.visible=false;if(ghost){sc.remove(ghost);ghost=null}eG.visible=true;sol.visible=true;sol.position.y=-70;const e=2,rp=28,rm=rp+e+.6,ra=6,H=46*u,hr=Math.max(0,Math.min(H,H));
 const rf=Math.sqrt(Math.max(0,R0*R0-2*(rp+1)*hr)),casse=R0>70&&u>.52,pli=!sf&&u>.12;
 if(eCle!==R0+'|'+sf){eCle=R0+'|'+sf;net2(eT);net2(eP);net2(eS);rev([[rm+ra,0],[96,0],[96,-66],[rm+4,-66],[rm+4,-40],[rm,-36],...arc(rm+ra,-ra,ra,180,90,8)],OV2,CO2,eT);rev([[.01,0],[rp-6,0],...arc(rp-6,6,6,-90,0,8),[rp,70],[.01,70]],OU2,CO2,eP);if(sf)rev([[rp+2,0],[92,0],[92,14],[rp+2,14]],OV2,CO2,eS)}
 net2(eTo);const o=[],n=[],pt=(r,y,nx,ny)=>{o.push([r+nx*e/2,y+ny*e/2]);n.push([r-nx*e/2,y-ny*e/2])};const yb=-H+e/2,bas=casse?Math.min(1,(u-.52)/.1):0;
 const col=(r0,y0,y1)=>{for(let i=1;i<6;i++)pt(r0,y0+(y1-y0)*i/6,-1,0)};const rr=5,re=6,mid=rp+1;
 const on=pli&&!casse||pli?((r,f)=>r>rm+ra?Math.sin(f*17)*Math.min(1,(u-.12)*2.4)*3.4*(r-rm-ra)/(Math.max(8,rf-rm-ra)):0):null;
 if(H<9){const k=H;pt(.01,e/2-k,0,1);pt(mid-6,e/2-k,0,1);for(let i=1;i<8;i++){const t=i/8;pt(mid-6+t*14,e/2-k+k*(t*t*(3-2*t)),-Math.sin(Math.atan(k/14*6*t*(1-t))),Math.cos(Math.atan(k/14*6*t*(1-t))))}}
 else{const dz=bas*Math.min(14,H*.35);
  if(!casse){pt(.01,yb,0,1);arc(mid-rr,yb+rr,rr,-90,0,7).forEach(([r,y],i)=>{const t=rad(-90+90*i/7);pt(r,y,-Math.cos(t),-Math.sin(t))})}else{const f=[],g=[];const P2=(r,y,nx,ny)=>{f.push([r+nx*e/2,y+ny*e/2]);g.push([r-nx*e/2,y-ny*e/2])};P2(.01,yb,0,1);arc(mid-rr,yb+rr,rr,-90,0,7).forEach(([r,y],i)=>{const t=rad(-90+90*i/7);P2(r,y,-Math.cos(t),-Math.sin(t))});rev([...g,...f.reverse()],PE2,TR2,eTo,(r,q)=>r>mid-1?Math.sin(q*9)*1.2+Math.sin(q*23)*.6:0);const y0=yb+rr+dz+2;pt(mid,y0,-1,0)}
  const y0=yb+rr+(casse?dz+2:0),y1=e/2-re;if(y1>y0+.5)col(mid,y0,y1);arc(mid+re,e/2-re,re,180,90,7).forEach(([r,y],i)=>{const t=rad(180-90*i/7);pt(r,y,Math.cos(t),Math.sin(t))})}
 for(let i=1;i<=8;i++){const r0=mid+9,r=r0+(Math.max(r0+1,rf)-r0)*i/8;pt(r,e/2,0,1)}
 rev([...n,...o.reverse()],PE2,TR2,eTo,on);const lv=(1-Math.min(1,u/.04))*30;eP.position.y=-H+e+lv;eS.position.y=e+.1+(u>0?0:16);return{rf:casse?null:rf,H,casse,pli}}
const eTo=new T.Group();eG.add(eTo);const net2=g=>{while(g.children.length){const o=g.children[0];o.geometry.dispose();g.remove(o)}};
/* rangée de matrices, comme dans l'armoire */
const aG=new T.Group();sc.add(aG);{const dp=v=>v/2/Math.tan(Math.PI/6);[[12,-105],[16,-40],[25,30],[35,112]].forEach(([v,x])=>{const h=v/2,d=dp(v);let q;if(v<35){const W={12:18,16:24,25:35}[v];q=[[-W/2,0],[-h,0],[0,-d],[h,0],[W/2,0],[W/2,-62],[30,-62],[30,-80],[-30,-80],[-30,-62],[-W/2,-62]]}else{const a=30,s1=22,s2=16,b=10;q=[[-a,0],[-h,0],[0,-d],[h,0],[a,0],[a,-a+s1/2],[a-dp(s1),-a],[a,-a-s1/2],[a,-60],[b/2,-60],[0,-60+dp(b)],[-b/2,-60],[-a,-60],[-a,-a-s2/2],[-a+dp(s2),-a],[-a,-a+s2/2]].map(([X,Y])=>[X,Y-20])}const o=add(ext(q,200),OUV.clone(),aG);o.position.x=x;o.userData.v=v});box(330,10,240,0,-85,0,mat('#8b9196',.3,.55),aG)}
function rangee(hi){cache();presse.visible=false;tole.visible=true;trait.visible=false;if(ghost){sc.remove(ghost);ghost=null}aG.visible=true;sol.visible=true;sol.position.y=-90;forme(geo([[-45,0,0],[45,0,0]],3,120));tole.rotation.set(0,0,0);tole.position.set(-205,-60,30);aG.children.forEach(o=>{if(o.userData.v)o.material.color.copy(LC(o.userData.v===hi?'#ffb800':'#767d84'))});[[12,-105],[16,-40],[25,30],[35,112]].forEach(([v,x])=>etq(String(v),x,-44,101,v===hi?'j':'c'));etq('tôle de 3',-205,-46,92,'o')}
function cache(){if(uL!==null){uL=null;lum(ent?1:0)}while(plG.children.length){const m=plG.children[0];m.geometry.dispose();plG.remove(m)}nums=[];tG.visible=false;if(uX)uX.R.visible=uX.C.visible=false;sG.visible=eG.visible=aG.visible=false;Object.values(ENS).forEach(g=>g.visible=false)}
/* ruban en couleur : p = points [x,y] dans le plan de coupe, w = épaisseur, z = profondeur du plan */
const RM={};function ruban(p,w,z,c){if(p.length>1)bd.add(rub(p,w,z,c))}
function rub(p,w,z,c){const m=RM[c]||(RM[c]=new T.MeshBasicMaterial({color:LC(c),side:T.DoubleSide,toneMapped:false})),v=[],id=[];p.forEach((q,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d*w/2,ny=(b[0]-a[0])/d*w/2;v.push(q[0]+nx,q[1]+ny,z,q[0]-nx,q[1]-ny,z);if(i)id.push(2*i-2,2*i-1,2*i,2*i,2*i-1,2*i+1)});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(id);return new T.Mesh(g,m)}
/* éclaire un élément de la presse, les autres restent en retrait */
const BLEU=mat('#0a7bff',.2,.42);function eclaire(k){const E=(m,on,c)=>{if(!m.c0){m.c0=m.color.clone();m.m0=m.metalness}m.color.copy(on?LC(c):m.c0);m.metalness=on?.2:m.m0};E(OUT,k==='poincon','#ffb800');E(OUV,k==='ve','#ffb800');doi.forEach(d=>d.traverse(o=>{if(o.isMesh){o.userData.m=o.userData.m||o.material;o.material=k==='butee'?BLEU:o.userData.m}}))}
return{P1027,touche,plieuse,frappe,pose,libre,dess,vers,vues,suivre,presseVue,etq,vide(){labs=[];while(bd.children.length){const o=bd.children.pop();o.geometry.dispose()}},ens,speciale,embout,rangee,ruban,eclaire,cadre,ajuste,tube,num(v){numOn=v},tole,rien(){cache();presse.visible=false;tole.visible=false;trait.visible=false;if(ghost){sc.remove(ghost);ghost=null}},presse3:presse,haut3:haut,but3:but,rail3:()=>MP[ent?'p':'c'].r,doi3:doi,cam,rd,trait3:trait,taille,profil,arret(){anim++}}
})();
