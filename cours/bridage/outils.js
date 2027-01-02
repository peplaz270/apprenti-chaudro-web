/* Mini-jeu de bridage : images (planche.webp) et outils 3D. Dessins de Codex (Siegmund S22, Milwaukee TORQUE LOCK), rangés ici en V793. */
window.PLANCHE = (() => { const Z = {"poignee-siegmund.jpg": [0, 0, 512, 1024], "acier-rail.jpg": [512, 0, 512, 512], "acier-outils.jpg": [1024, 0, 512, 512], "alu-rhino.jpg": [512, 512, 512, 512], "fonte-outils.jpg": [1024, 512, 512, 512], "jaune-use.jpg": [0, 1024, 256, 256], "moletage.jpg": [256, 1024, 256, 256], "acier-boulon.jpg": [512, 1024, 256, 256], "moletage-photo.jpg": [768, 1024, 256, 256], "milwaukee-acier-photo.jpg": [1024, 1024, 130, 35], "milwaukee-logo.png": [1160, 1024, 137, 78], "milwaukee-torque.png": [1300, 1024, 101, 42]}; let im = null;
  return { Z, charge: () => new Promise((ok, non) => { im = new Image(); im.onload = ok; im.onerror = () => non(Error('planche.webp')); im.src = 'planche.webp'; }),
    tex: n => { const [x, y, w, h] = Z[n], c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(im, x, y, w, h, 0, 0, w, h); return new THREE.CanvasTexture(c); } }; })();
/* Source: atelier-R6.html du kit, fonctions sieg30 / siegS22LOD29 / outilsR3Factory / bolt22.
   Adaptation de pose S22 pour le mini-jeu, en mètres jusqu'à la transformation mondiale.
   Géométries proches et éloignées issues de R6 ; composants du serre-joint variables.
   Les courses du jeu sont des propositions à confirmer, pas des cotes constructeur. */
window.R6Tools=(()=>{
const T=THREE;
// Dimensions catalogue 220610.1, 220634, 280617, 220618 et 220657.1 (mm).
// Les courses sont déduites de la géométrie montée, pas fournies par le fabricant.
const shaft=100,bushing=22,pad=20,crossHeight=40,footTop=14,postTop=300;
const clampDimensions=Object.freeze({
 shaft,pitch:4,bushing,pad,padDiameter:40,crossHeight,footTop,postTop,handle:115,
 crossMin:footTop+crossHeight/2,crossMax:postTop-crossHeight/2,
 extensionMin:pad+bushing/2,extensionMax:pad+shaft-bushing/2,defaultCross:86
});
const manager=new T.LoadingManager(),textureErrors=[];
function photoTexture(loader,path){manager.itemStart(path);Promise.resolve().then(()=>manager.itemEnd(path));return PLANCHE.tex(path.split('/').pop())}

manager.onError=url=>textureErrors.push(url);
let readyResolve;
const ready=new Promise(resolve=>{readyResolve=resolve});
manager.onLoad=()=>readyResolve(textureErrors);
const TX7={};
function pan7(k,w,h,draw){if(!TX7[k]){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;TX7[k]=new THREE.MeshStandardMaterial({map:t,roughness:.6,metalness:0})}return TX7[k]}
const box=(p,w,h,d,mat,x,y,z)=>{const a=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);a.position.set(x,y,z);p.add(a);return a};
const cyl=(p,r1,r2,h,mat,x,y,z,ax)=>{const a=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,24),mat);a.position.set(x,y,z);if(ax==='x')a.rotation.z=Math.PI/2;if(ax==='z')a.rotation.x=Math.PI/2;p.add(a);return a};
let sharedEnvironment=null;
function outilsR4Env(){
 if(sharedEnvironment)return sharedEnvironment;
 const T=THREE,c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');
 const gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#adb1b0');gr.addColorStop(.38,'#5d6366');gr.addColorStop(.65,'#262729');gr.addColorStop(1,'#515453');x.fillStyle=gr;x.fillRect(0,0,512,256);
 for(const a of [[22,33,116,14],[218,62,132,19],[403,29,62,12],[80,102,23,74]]){x.fillStyle='#e7e8e5';x.fillRect(...a);x.fillStyle='#faf9ef';x.fillRect(a[0]+4,a[1]+3,a[2]-8,a[3]-6)}
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.mapping=T.EquirectangularReflectionMapping;sharedEnvironment=t;return t
}
let outilsR3Maps=null, outilsR3Materials=null;
function outilsR3Mat(){
 const T=THREE;
 if(outilsR3Materials)return outilsR3Materials;
 const l=new T.TextureLoader(manager),prefix='lib/r6/outillage-r3/';
 const tx=(n,wrap=false)=>{const a=photoTexture(l,prefix+n);a.encoding=T.sRGBEncoding;a.anisotropy=8;if(wrap){a.wrapS=T.MirroredRepeatWrapping;a.wrapT=T.MirroredRepeatWrapping;}a.needsUpdate=true;return a};
 outilsR3Maps={steel:tx('acier-outils.jpg',true),cast:tx('fonte-outils.jpg',true),knurl:tx('moletage-photo.jpg',true),bolt:tx('acier-boulon.jpg',true),alu:tx('alu-rhino.jpg',true)};
 function m(c,me,ro,map=null,bump=0){const mat=new T.MeshStandardMaterial({color:c,metalness:me,roughness:ro});if(map){mat.map=map;mat.bumpMap=map;mat.bumpScale=bump}return mat}
 const a={steel:m(0xbfc4c5,.65,.52,outilsR3Maps.steel,.00013),edge:m(0x9ea0a0,.67,.48,outilsR3Maps.steel,.00010),cast:m(0xb9babb,.38,.69,outilsR3Maps.cast,.00016),bolt:m(0xc8cacb,.78,.39,outilsR3Maps.bolt,.00010),knurl:m(0xd0d0d0,.70,.48,outilsR3Maps.knurl,.00035),dark:m(0x262729,.53,.49),black:m(0x191b1d,.12,.76),alu:m(0xbcc0bc,.68,.50,outilsR3Maps.alu,.00012),aluEdge:m(0xb5b8b5,.65,.49,outilsR3Maps.alu,.00009),yellow:m(0xe4b200,.03,.63)};
 const env=outilsR4Env();
 a.steel.color.setHex(0x7f8181);a.steel.roughness=.46;a.steel.metalness=.73;a.steel.bumpScale=.00008;
 a.edge.color.setHex(0xb9bcb9);a.edge.roughness=.32;a.edge.metalness=.79;a.edge.bumpScale=.00006;
 a.cast.color.setHex(0x858585);a.cast.metalness=.28;a.cast.roughness=.71;a.cast.bumpScale=.00009;
 a.bolt.color.setHex(0xb4b6b5);a.bolt.roughness=.31;a.bolt.metalness=.85;
 a.knurl.color.setHex(0xe4ddca);a.knurl.roughness=.36;a.knurl.metalness=.82;a.knurl.bumpScale=.00018;a.knurl.map.repeat.set(5,1);
 a.alu.color.setHex(0xd0d0cc);a.alu.roughness=.36;a.alu.metalness=.73;a.alu.bumpScale=.000055;
 for(const k of ['steel','edge','cast','bolt','knurl','dark','alu','aluEdge']){a[k].envMap=env;a[k].envMapIntensity=k==='cast'?.25:k==='knurl'?.8:.55;a[k].needsUpdate=true;}
 return outilsR3Materials=a;
}
function outilsR3Factory(detail){
 const T=THREE,M=outilsR3Mat(),N=detail?32:12,B=detail?.001:0;
 const newGroup=(n)=>{const g=new T.Group();g.name=n;g.userData.outillageR3=true;return g};
 const add=(g,geo,mat,n='',x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(geo,mat);o.name=n;o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=true;o.receiveShadow=true;g.add(o);return o};
 const bx=(g,w,h,d,m,x,y,z,n='')=>add(g,new T.BoxGeometry(w,h,d),m,n,x,y,z);
 const cy=(g,r1,r2,h,m,x,y,z,n='',s=N)=>add(g,new T.CylinderGeometry(r1,r2,h,s,1),m,n,x,y,z);
 function rectangle(x,y,w,h,r=0){const s=new T.Shape();r=Math.min(r,w/3,h/3);s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);s.closePath();return s}
 function hole(s,x,y,r){const p=new T.Path();p.absarc(x,y,r,0,Math.PI*2,true);s.holes.push(p)}
 function slot(s,x1,y1,x2,y2,r){const dx=x2-x1,dy=y2-y1,a=Math.atan2(dy,dx),nx=-Math.sin(a)*r,ny=Math.cos(a)*r;const p=new T.Path();p.moveTo(x1+nx,y1+ny);p.lineTo(x2+nx,y2+ny);p.absarc(x2,y2,r,a+Math.PI/2,a-Math.PI/2,true);p.lineTo(x1-nx,y1-ny);p.absarc(x1,y1,r,a-Math.PI/2,a+Math.PI/2,true);p.closePath();s.holes.push(p)}
 function arcSlot(s,cx,cy,r,ww,a0,a1){const p=new T.Path(),r1=r+ww/2,r0=r-ww/2;const c=(r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];p.moveTo(...c(r1,a0));p.absarc(cx,cy,r1,a0,a1,false);const ce=c(r,a1);p.absarc(ce[0],ce[1],ww/2,a1,a1+Math.PI,false);p.absarc(cx,cy,r0,a1,a0,true);const cs=c(r,a0);p.absarc(cs[0],cs[1],ww/2,a0+Math.PI,a0+Math.PI*2,false);p.closePath();s.holes.push(p)}
 function plate(g,n,w,h,t,holeList=[],slotList=[],mat=M.steel,r=.002,extra={}){
  // bevel outset matched by inset contour and enlarged voids. Small chamfer near view; real through-bores.
  const b=Math.min(B,t*.12),s=rectangle(-w/2+b,b,w-2*b,h-2*b,r);
  for(const a of holeList)hole(s,a[0],a[1],a[2]+b);
  for(const a of slotList)slot(s,a[0],a[1],a[2],a[3],a[4]+b);
  return extrude(g,n,s,t,mat,extra.edge||M.edge,b,w,h)
 }
 function extrude(g,n,s,t,mat,edge,b=0,w=.1,h=.1){
  const geo=new T.ExtrudeGeometry(s,{depth:t-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:1,curveSegments:detail?16:6});
  if(b)geo.translate(0,0,b);
  const p=geo.attributes.position,u=geo.attributes.uv,v=geo.attributes.normal;for(let i=0;i<u.count;i++){if(Math.abs(v.getZ(i))>.7)u.setXY(i,p.getX(i)/.060,p.getY(i)/.060);else u.setXY(i,(p.getX(i)+p.getY(i))/.12,p.getZ(i)/.03)}
  return add(g,geo,[mat,edge],n)
 }
 function marks(g,w,h,t,xpos,dir='vertical'){
  // Photo s22-7 shows fine graduation over the narrow edge. Numeric engraving not legible; only the fine lines.
  if(!detail)return;
  const lines=[];for(let p=.010;p<h-.005;p+=.002){const large=Math.round(p*1000)%10===0,ln=large?.009:.004;lines.push(xpos,p,.0001,xpos+ln,p,.0001)}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(lines,3));const o=new T.LineSegments(G,new T.LineBasicMaterial({color:0x9b9b95,transparent:true,opacity:.48}));o.position.z=t+.0002;g.add(o)
 }
 function batchSingle(g){
  g.updateMatrixWorld(true);const inv=new T.Matrix4().copy(g.matrixWorld).invert(),by=new Map();g.traverse(o=>{if(o.isMesh&&!Array.isArray(o.material)){if(!by.has(o.material))by.set(o.material,[]);by.get(o.material).push(o)}});
  for(const [mat,items] of by){if(items.length<2)continue;const pos=[],normal=[],uv=[],ix=[],v=new T.Vector3(),nv=new T.Vector3();for(const o of items){const x=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld),nm=new T.Matrix3().getNormalMatrix(x),pa=o.geometry.attributes.position,na=o.geometry.attributes.normal,ua=o.geometry.attributes.uv,off=pos.length/3;for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(x);pos.push(v.x,v.y,v.z);nv.fromBufferAttribute(na,i).applyNormalMatrix(nm);normal.push(nv.x,nv.y,nv.z);uv.push(ua?ua.getX(i):0,ua?ua.getY(i):0)}if(o.geometry.index){for(let i=0;i<o.geometry.index.count;i++)ix.push(off+o.geometry.index.getX(i))}else for(let i=0;i<pa.count;i++)ix.push(off+i);o.parent.remove(o);o.geometry.dispose()}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new T.Float32BufferAttribute(normal,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);add(g,geo,mat,'Outillage R3 - lot matiere')}
  return g
 }
 function lathe(g,n,pts,mat,x=0,y=0,z=0){return add(g,new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),N),mat,n,x,y,z)}
 // Nominal shank diameter 22; open screw setting corresponds to the photo, not certified product reference.
 function bolt22(open=.008){
  const g=newGroup('Boulon de bridage a billes S22 - photo');
  const end=.052+open,top=end+.021;
  lathe(g,'corps D22, deux gorges',[[0,0],[.0085,0],[.011,.003],[.011,.019],[.0098,.020],[.0098,.022],[.011,.023],[.011,.037],[.0098,.038],[.0098,.040],[.011,.041],[.011,.047],[.016,.047],[.016,.052],[0,.052]],M.bolt);
  for(let i=0;i<3;i++){let a=2*Math.PI*i/3;const v=add(g,new T.SphereGeometry(.0045,detail?14:8,detail?8:5),M.bolt,'bille',Math.cos(a)*.0071,.011,Math.sin(a)*.0071);}
  cy(g,.0053,.0053,open+.003,M.dark,0,.052+open/2,0,'tige filetee',16);
  if(detail&&open>.002){const gThread=new T.Group();const rings=Math.round(open/.0017);for(let n=0;n<rings;n++){const q=add(gThread,new T.TorusGeometry(.0057,.00045,5,20),M.bolt,'filets visibles',0,.052+n*.0017+.0008,0,Math.PI/2);}g.add(gThread)}
  // Two real photo moletage bands plus smooth waist; recessed hex key socket on top face.
  cy(g,.017,.017,.009,M.knurl,0,end+.0045,0,'couronne moletee inferieure',N);
  cy(g,.016,.016,.003,M.dark,0,end+.0105,0,'gorge lisse',N);
  add(g,new T.CylinderGeometry(.017,.017,.008,N,1,true),M.knurl,'couronne moletee superieure - ouverte au sommet',0,end+.016,0);
  lathe(g,'face de tete conique, logement six pans',[[.017,top-.001],[.016,top],[.013,top],[.008,top-.003],[.0042,top-.0045],[.0039,top-.005]],M.bolt);
  cy(g,.0039,.0039,.0007,M.black,0,top-.005,0,'empreinte six pans creuse',6);
  g.userData.nominal={shank:.022,bodyLength:.052,openSetting:open,reference:'type photographique, fabricant / longueur exacte non certifies'};
  return batchSingle(g)
 }

 return {M,newGroup,bolt22,bx,cy,add,plate,extrude};
}
function merge615(src,dst){src.updateMatrixWorld(true);const B=new Map();src.traverse(o=>{if(!o.isMesh)return;if(!B.has(o.material))B.set(o.material,{p:[],n:[],u:[],i:[],sh:o.castShadow});const b=B.get(o.material),g=o.geometry,P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,k=b.p.length/3,nm=new THREE.Matrix3().getNormalMatrix(o.matrixWorld),v=new THREE.Vector3();for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld);b.p.push(v.x,v.y,v.z);v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();b.n.push(v.x,v.y,v.z);b.u.push(U?U.getX(i):0,U?U.getY(i):0)}if(g.index)for(let i=0;i<g.index.count;i++)b.i.push(g.index.getX(i)+k);else for(let i=0;i<P.count;i++)b.i.push(i+k);g.dispose()});
  B.forEach((b,m)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(b.u,2));g.setIndex(b.i);const o=new THREE.Mesh(g,m);o.castShadow=b.sh;o.receiveShadow=true;dst.add(o)})}
const sieg30Mat={top:new Map(),inside:new THREE.MeshStandardMaterial({color:0x303030,metalness:.63,roughness:.59,side:THREE.FrontSide}),chamfer:new THREE.MeshStandardMaterial({color:0x66696b,metalness:.84,roughness:.37,side:THREE.FrontSide}),edge:new THREE.MeshStandardMaterial({color:0x444648,metalness:.82,roughness:.33}),foot:new THREE.MeshStandardMaterial({color:0xbfc4c6,metalness:.92,roughness:.29})};
function sieg30Surface(w,h,side){
 const key=w.toFixed(3)+'/'+h.toFixed(3)+'/'+side;
 if(!sieg30Mat.top.has(key)){
  const W=Math.min(2048,Math.max(256,Math.round(w*1360))),H=Math.min(1536,Math.max(128,Math.round(h*1360)));
  const mat=pan7('sieg31:'+key,W,H,(c,X,Y)=>{
   let s=32781;const rnd=()=>{s=(1664525*s+1013904223)>>>0;return s/4294967296};
   const im=c.createImageData(X,Y),p=im.data;
   for(let j=0;j<Y;j++)for(let i=0;i<X;i++){const k=(j*X+i)*4;let grey=(side?92:126)+9*Math.sin(i*.009+j*.006)+6*Math.sin(i*.025-j*.018)+4*Math.sin(j*.083+i*.043)+(rnd()-.5)*16; p[k]=grey+2;p[k+1]=grey+1;p[k+2]=grey;p[k+3]=255}
   c.putImageData(im,0,0);
   const mm=X/w/1000;
   // Arcs de fraisage circulaires vus sur les gros plans, groupes chevauchants à échelle réelle.
   if(!side)for(let y=-.05;y<h+.08;y+=.095)for(let x=-.03;x<w+.08;x+=.097){
    const u=(x+(rnd()-.5)*.032)*X/w,v=(y+(rnd()-.5)*.034)*Y/h;
    for(let i=4;i<33;i++){const a=i*2.7*mm;c.lineWidth=.48+0.2*rnd();c.strokeStyle=i%4?'rgba(214,216,212,.23)':'rgba(55,56,55,.25)';c.beginPath();c.arc(u,v,a,-.9+rnd()*.4,2.1+rnd()*1.8);c.stroke()}
   }
   for(let i=0;i<Math.round(X*Y/(side?220:95));i++){const x=rnd()*X,y=rnd()*Y,a=rnd()*Math.PI*2,l=(2+rnd()*rnd()*48)*mm;c.lineWidth=.25+rnd()*.85;c.strokeStyle=i%4?'rgba(213,215,211,.13)':'rgba(34,35,34,.17)';c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}
   for(let i=0;i<X*Y/7500;i++){const x=rnd()*X,y=rnd()*Y,a=1+3*rnd()*mm;const gr=c.createRadialGradient(x,y,0,x,y,a);gr.addColorStop(0,'rgba(221,219,207,.24)');gr.addColorStop(1,'rgba(221,219,207,0)');c.fillStyle=gr;c.fillRect(x-a,y-a,2*a,2*a)}
   if(!side){
    const line=(x,y,b,d)=>{c.strokeStyle='rgba(25,27,26,.76)';c.lineWidth=Math.max(.65,mm*.60);c.beginPath();c.moveTo(x,y);c.lineTo(b,d);c.stroke();c.strokeStyle='rgba(224,225,222,.46)';c.lineWidth=.48;c.beginPath();c.moveTo(x+.7,y+.7);c.lineTo(b+.7,d+.7);c.stroke()};
    for(let i=1;i<Math.round(w/.1);i++)line(i*.1*X/w,0,i*.1*X/w,Y);
    for(let j=1;j<Math.round(h/.1);j++)line(0,j*.1*Y/h,X,j*.1*Y/h);
    c.strokeStyle='rgba(40,42,41,.63)';c.fillStyle='rgba(35,37,35,.76)';c.font=Math.max(8,7.8*mm)+'px Arial';c.textAlign='center';c.textBaseline='bottom';
    for(let i=1;i<Math.round(w*1000);i++){const x=i*X/(w*1000),len=(i%10===0?5.5:i%5===0?4:2.5)*mm;c.lineWidth=.65;c.beginPath();c.moveTo(x,Y-1.6*mm);c.lineTo(x,Y-1.6*mm-len);c.stroke();if(i%10===0&&i%100!==0)c.fillText(String(i%100),x,Y-8*mm);}
   }else{
    // Edge wear visible on the dark steel skirt; varied small polished marks, not uniform fading.
    for(let i=0;i<Math.round(w*55);i++){const x=rnd()*X,y=rnd()*Y*.11,l=(2+rnd()*14)*mm;c.strokeStyle='rgba(215,215,210,'+(.10+rnd()*.30)+')';c.lineWidth=.6+rnd()*mm;c.beginPath();c.moveTo(x,y);c.lineTo(x+l,y+rnd()*3*mm);c.stroke()}
   }
  });mat.color.setHex(side?0x64666a:0xc2c4c4);mat.metalness=.87;mat.roughness=side?.42:.31;mat.bumpMap=mat.map;mat.bumpScale=.00013;
  sieg30Mat.top.set(key,mat);
 }
 return sieg30Mat.top.get(key);
}
function sieg30FaceGeo(w,h,holes,r,segments){
 const shape=new THREE.Shape();shape.moveTo(-w/2,-h/2);shape.lineTo(w/2,-h/2);shape.lineTo(w/2,h/2);shape.lineTo(-w/2,h/2);shape.closePath();
 for(const [u,v] of holes){const p=new THREE.Path();p.absarc(u,v,r,0,Math.PI*2,true);shape.holes.push(p)}
 const geo=new THREE.ShapeGeometry(shape,segments/2),pos=geo.attributes.position,uv=geo.attributes.uv;
 for(let i=0;i<pos.count;i++)uv.setXY(i,pos.getX(i)/w+.5,pos.getY(i)/h+.5);
 return geo;
}
function sieg30BoreGeo(holes,t,r,R,segments,fillet){
 const pos=[],norm=[],uv=[],idx=[],steps=fillet?4:1;
 // Exact nominal Ø22 and R2.5 geometry sampled for the WebGL renderer.
 for(const [u,v] of holes){
  const base=pos.length/3;
  for(let j=0;j<=steps;j++){
   const a=fillet?Math.PI*j/(2*steps):0,rr=fillet?r+R-R*Math.cos(a):r,z=fillet?t-R+R*Math.sin(a):(t-R)*j;
   for(let k=0;k<segments;k++){const phi=2*Math.PI*k/segments,cs=Math.cos(phi),sn=Math.sin(phi);pos.push(u+rr*cs,v+rr*sn,z);norm.push(-Math.cos(a)*cs,-Math.cos(a)*sn,Math.sin(a));uv.push(k/segments,j/steps)}
  }
  for(let j=0;j<steps;j++)for(let k=0;k<segments;k++){const n=(k+1)%segments,a=base+j*segments+k,b=base+(j+1)*segments+k,c=base+j*segments+n,d=base+(j+1)*segments+n;idx.push(a,b,c,b,d,c)}
 }
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(norm,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);return geo;
}
function sieg30Panel(parent,w,h,t,holes,side,x,y,z,rx,ry){
 const group=new THREE.Group();group.position.set(x,y,z);group.rotation.set(rx,ry,0);parent.add(group);
 const r=.011,R=.0025,segments=16,ro=r+R,mat=sieg30Surface(w,h,side);
 const face=new THREE.Mesh(sieg30FaceGeo(w,h,holes,ro,segments),mat);face.position.z=t;face.castShadow=true;face.receiveShadow=true;group.add(face);
 const back=new THREE.Mesh(sieg30FaceGeo(w,h,holes.map(([u,v])=>[-u,v]),r,segments),sieg30Mat.edge);back.rotation.y=Math.PI;group.add(back);
 const rim=(a,b,x,y,rx,ry)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(a,b),sieg30Mat.edge);o.position.set(x,y,t/2);o.rotation.set(rx,ry,0);group.add(o)};
 rim(w,t,0,-h/2,Math.PI/2,0);rim(w,t,0,h/2,-Math.PI/2,0);rim(t,h,-w/2,0,0,-Math.PI/2);rim(t,h,w/2,0,0,Math.PI/2);
 // Inner bore and continuous rounded outer entrance: no bevel cone, no hidden duplicate cylinder.
 group.add(new THREE.Mesh(sieg30BoreGeo(holes,t,r,R,segments,false),sieg30Mat.inside));
 group.add(new THREE.Mesh(sieg30BoreGeo(holes,t,r,R,segments,true),sieg30Mat.chamfer));
}
function sieg30Badge(g,P,H){
 const mat=pan7('sieg31:badge',256,120,(c,w,h)=>{
  c.fillStyle='#958e7b';c.fillRect(0,0,w,h);c.lineWidth=8;c.strokeStyle='#393a38';c.beginPath();c.ellipse(w/2,h/2,w/2-5,h/2-5,0,0,Math.PI*2);c.stroke();c.fillStyle='#252525';c.textAlign='center';c.textBaseline='middle';c.font='bold 47px Arial';c.fillText('siegmund',w/2,h/2,207)
 });mat.metalness=.48;mat.roughness=.42;
 const disk=new THREE.Mesh(new THREE.CircleGeometry(.032,30),mat);disk.scale.y=.45;disk.position.set(.025,H-.075,P/2+.0002);g.add(disk);
}
function sieg30(g,L,P,H){
 const t=.02,skirt=.15,sideH=skirt-t, holes=[];
 const nx=Math.round(L/.1),nz=Math.round(P/.1);
 // Grille gravée aux intersections (100) + centres de tous les carrés (décalage 50/50).
 for(let i=1;i<nx;i++)for(let j=1;j<nz;j++)holes.push([-L/2+i*.1,-P/2+j*.1]);
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)holes.push([-L/2+(i+.5)*.1,-P/2+(j+.5)*.1]);
 sieg30Panel(g,L,P,t,holes,false,0,H-t,0,-Math.PI/2,0);
 const rows=(nominalW)=>{const a=[],n=Math.round(nominalW/.05);for(let i=1;i<n;i++){const x=i*.05-nominalW/2;a.push([x,.035],[x,-.015])}return a};
 [-1,1].forEach(v=>{sieg30Panel(g,L,sideH,t,rows(L),true,0,H-skirt/2-t/2,v*(P/2-t),0,v>0?0:Math.PI);
   sieg30Panel(g,P-2*t,sideH,t,rows(P),true,v*(L/2-t),H-skirt/2-t/2,0,0,v*Math.PI/2)});
 sieg30Badge(g,P,H);
 const leg=sieg30Surface(.085,H-skirt-.09,true);
 [-1,1].forEach(i=>[-1,1].forEach(j=>{const x=i*(L/2-.12),z=j*(P/2-.12),bh=H-skirt-.09;
   box(g,.085,bh,.085,leg,x,.09+bh/2,z);
   cyl(g,.039,.042,.007,sieg30Mat.foot,x,.0035,z);cyl(g,.018,.039,.012,sieg30Mat.foot,x,.013,z);
   cyl(g,.014,.014,.067,sieg30Mat.foot,x,.0475,z);
   const nut=new THREE.Mesh(new THREE.CylinderGeometry(.024,.024,.013,6),sieg30Mat.foot);nut.position.set(x,.072,z);g.add(nut);
   for(let n=0;n<10;n++){cyl(g,.015,.015,.0013,sieg30Mat.edge,x,.024+n*.0034,z)}
 }));
}

function siegS22LOD29(g,L,P,H,buildV5,mergeV5) {
  const T=typeof THREE!=='undefined'?THREE:g.userData.THREE;
  if(!T||typeof buildV5!=='function'||typeof mergeV5!=='function')throw new Error('S22 LOD requires validated V5 builder and merge');
  // Do not change any other Siegmund family or an arbitrarily resized instance.
  if(Math.abs(L-1.5)>1e-6||Math.abs(P-1)>1e-6||Math.abs(H-.89)>1e-6){const normal=new T.Group(),raw=new T.Group();buildV5(raw,L,P,H);mergeV5(raw,normal);g.add(normal);return normal}
  const raw=new T.Group();buildV5(raw,L,P,H);
  const panels=raw.children.filter(o=>o.isGroup&&o.children.length===8&&o.children.every(c=>c.isMesh));
  if(panels.length!==5)throw new Error('Unexpected raw V5 panel structure');
  const R=.0025,r=.011,N=16, expected=[276,58,38,58,38];
  const info=[],masks=new Map(),loRaw=new T.Group(),lo=new T.Group(),hi=new T.Group();
  function makeMask(w,h,holes,radius){
    const W=Math.round(w*850),B=Math.max(128,Math.round(h*850)),key=[w,h,radius,...holes.flat().map(n=>n.toFixed(5))].join(':');
    if(masks.has(key))return masks.get(key);
    const data=new Uint8Array(W*B*3);data.fill(255);
    for(const [x,y] of holes){
      const U=(x/w+.5)*W,V=(y/h+.5)*B;
      const rx=radius*W/w,ry=radius*B/h;
      const xmin=Math.max(0,Math.floor(U-rx-1)),xmax=Math.min(W-1,Math.ceil(U+rx+1)),ymin=Math.max(0,Math.floor(V-ry-1)),ymax=Math.min(B-1,Math.ceil(V+ry+1));
      for(let j=ymin;j<=ymax;j++)for(let i=xmin;i<=xmax;i++){
        const d=((i+.5-U)/rx)**2+((j+.5-V)/ry)**2;
        if(d<=1){const k=(j*W+i)*3;data[k]=data[k+1]=data[k+2]=0}
      }
    }
    const tx=new T.DataTexture(data,W,B,T.RGBFormat,T.UnsignedByteType);tx.needsUpdate=true;
    tx.magFilter=T.LinearFilter;tx.minFilter=T.LinearFilter;tx.generateMipmaps=false;tx.flipY=false;
    masks.set(key,tx);return tx
  }
  function cloneMesh(o){const q=o.clone();q.geometry=o.geometry.clone();return q}
  function plane(w,h,m,old){
    const q=new T.Mesh(new T.PlaneGeometry(w,h),m);
    q.position.copy(old.position);q.rotation.copy(old.rotation);q.castShadow=old.castShadow;q.receiveShadow=old.receiveShadow;return q
  }
  for(const [i,p] of panels.entries()){
    const [face,back,...rest]=p.children,bore=rest[4],fillet=rest[5],pos=bore.geometry.attributes.position,fpos=fillet.geometry.attributes.position;
    if(pos.count!==expected[i]*2*N||fpos.count!==expected[i]*5*N)throw new Error('Wrong V5 hole count or tessellation in panel '+i);
    // Recover exact centers and radii from first ring of each real bore; validate radii and R2.5.
    const holes=[];
    for(let n=0;n<expected[i];n++){
      let cx=0,cy=0;
      for(let k=0;k<N;k++){const a=n*2*N+k;cx+=pos.getX(a);cy+=pos.getY(a)}cx/=N;cy/=N;
      const rr=Math.hypot(pos.getX(n*2*N)-cx,pos.getY(n*2*N)-cy);
      const rout=Math.hypot(fpos.getX(n*5*N+4*N)-cx,fpos.getY(n*5*N+4*N)-cy);
      if(Math.abs(rr-r)>5e-6||Math.abs(rout-r-R)>5e-6)throw new Error('Wrong V5 hole radius in panel '+i);
      holes.push([cx,cy])
    }
    face.geometry.computeBoundingBox();const bb=face.geometry.boundingBox,w=bb.max.x-bb.min.x,h=bb.max.y-bb.min.y,t=face.position.z;
    const validW=i===0||i===1||i===3?1.5:.96,validH=i===0?1:.13;
    if(Math.abs(w-validW)>1e-5||Math.abs(h-validH)>1e-5||Math.abs(t-.02)>1e-6)throw new Error('Unexpected V5 dimensions panel '+i);
    info.push({count:holes.length,w,h,t,centers:holes});
    const group=new T.Group();group.position.copy(p.position);group.rotation.copy(p.rotation);loRaw.add(group);
    // Original milled/graduated texture is not changed. Alpha hole is the real
    // exposed upper radius r+R, not an arbitrary texture-grid reconstruction.
    const m=face.material.clone();m.alphaMap=makeMask(w,h,holes,r+R);m.alphaTest=.5;m.transparent=false;m.side=T.DoubleSide;m.needsUpdate=true;
    group.add(plane(w,h,m,face));
    // Real inner face orientation, with nominal Ø22 alpha openings. The V5
    // reverse face is rotated pi about Y, hence mirror u exactly as source.
    // Both visible faces are masked, separated by the actual 20 mm thickness.
    // DoubleSide lets the inner surface show across the 20mm offset at oblique
    // views while retaining the source normals; no opaque backing or invented rib.
    const inner=back.material.clone();inner.alphaMap=makeMask(w,h,holes.map(([u,v])=>[-u,v]),r);inner.alphaTest=.5;inner.transparent=false;inner.side=T.DoubleSide;inner.needsUpdate=true;
    group.add(plane(w,h,inner,back));
    // Keep perimeter and thickness of the source panels exactly, no rib invention.
    for(const rim of rest.slice(0,4))group.add(cloneMesh(rim));
  }
  // Existing badge, legs, levelling feet and threaded screw render exactly as V5.
  for(const o of raw.children)if(!panels.includes(o)){if(!o.isMesh)throw new Error('Unexpected V5 object');loRaw.add(cloneMesh(o))}
  // Both batches produced by the very same V5 merge routine; high mesh exactly
  // as the original lot7 path (raw source unmodified). No shared source geometry disposed twice.
  mergeV5(loRaw,lo);mergeV5(raw,hi);
  hi.name='Siegmund S22 V5 - maillage exact';lo.name='Siegmund S22 V5 - rendu distant alpha';
  const lod=new T.LOD();lod.name='Siegmund S22 - LOD visuel';lod.autoUpdate=true;
  lod.position.y=H/2;hi.position.y=-H/2;lo.position.y=-H/2;
  lod.addLevel(hi,0);lod.addLevel(lo,4);lo.visible=false;hi.visible=true;
  lod.userData.siegS22LOD={visualOnly:true,nearTopology:'V5 unchanged',nominal:[L,P,H],holes:info.map(p=>p.count),total:info.reduce((s,p)=>s+p.count,0),radius:r,fillet:R,distance:4,farVisual:'alpha front and back, actual panel thickness, open light transmission'};
  g.add(lod);return lod;
}
 
// R6 clamp component materials: same photographs and material parameters as chariotS22R6.
let clampM;
function clampMaterials(){
 if(clampM)return clampM;
 const l=new T.TextureLoader(manager),env=outilsR4Env(),maps={};
 for(const n of ['jaune-use','acier-rail','moletage','poignee-siegmund']){
  const t=photoTexture(l,'lib/r6/chariot-s22-r5/'+n+'.jpg');t.encoding=T.sRGBEncoding;t.anisotropy=4;
  if(n!=='poignee-siegmund')t.wrapS=t.wrapT=T.MirroredRepeatWrapping;
  maps[n]=t;
 }
 function mat(c,metalness,roughness,map=null,bump=.00010,intensity=.4){const m=new T.MeshStandardMaterial({color:c,metalness,roughness,envMap:env,envMapIntensity:intensity});if(map){m.map=maps[map];m.bumpMap=maps[map];m.bumpScale=bump}return m}
 clampM={steel:mat(0xe4e1d8,.59,.48,'acier-rail',.000065,.38),edge:mat(0x858985,.63,.39,null,0,.43),cast:mat(0x515354,.52,.62,'acier-rail',.00013,.35),yellow:mat(0xffffff,.15,.55,'jaune-use',.00012,.35),grip:mat(0xffffff,.07,.63,'poignee-siegmund',.00009,.18),knurl:mat(0xb6b8af,.78,.42,'moletage',.00013,.44),bolt:mat(0x737875,.76,.38,null,0,.49),black:mat(0x202426,.32,.72,null,0,.18)};
 return clampM;
}

const helpers=new Map(),components=new Map(),placedCache=new Map();
function makeFactory(detail){if(!helpers.has(detail))helpers.set(detail,outilsR3Factory(detail));return helpers.get(detail)}
function markShared(g){g.traverse(o=>{if(o.isMesh)o.userData.r6SharedGeometry=true});return g}
function disposeRaw(g){g.traverse(o=>{if(o.isMesh&&!o.userData.r6SharedGeometry)o.geometry.dispose()})}

// Preserve every material group of the R6 extrusions and merge by material.
function pack(src,dispose=false){
 src.updateMatrixWorld(true);
 const inv=new T.Matrix4().copy(src.matrixWorld).invert(),by=new Map(),p=new T.Vector3(),n=new T.Vector3();
 src.traverse(o=>{
  if(!o.isMesh)return;
  const g=o.geometry,pa=g.attributes.position,na=g.attributes.normal,ua=g.attributes.uv,idx=g.index;
  const mx=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld),nm=new T.Matrix3().getNormalMatrix(mx);
  const groups=Array.isArray(o.material)?g.groups:[{start:0,count:idx?idx.count:pa.count,materialIndex:0}];
  for(const gr of groups){
   const mat=Array.isArray(o.material)?o.material[gr.materialIndex]:o.material;
   if(!mat)continue;
   if(!by.has(mat))by.set(mat,{pos:[],normal:[],uv:[],index:[]});
   const b=by.get(mat),seen=new Map();
   for(let j=gr.start;j<gr.start+gr.count;j++){
    const source=idx?idx.getX(j):j;let k=seen.get(source);
    if(k===undefined){
     k=b.pos.length/3;seen.set(source,k);
     p.fromBufferAttribute(pa,source).applyMatrix4(mx);b.pos.push(p.x,p.y,p.z);
     n.fromBufferAttribute(na,source).applyNormalMatrix(nm);b.normal.push(n.x,n.y,n.z);
     b.uv.push(ua?ua.getX(source):0,ua?ua.getY(source):0);
    }
    b.index.push(k);
   }
  }
 });
 const dst=new T.Group();
 for(const [mat,b] of by){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.normal,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2));g.setIndex(b.index);
  dst.add(new T.Mesh(g,mat));
 }
 if(dispose)disposeRaw(src);
 return markShared(dst);
}

function buildParts(detail){
 if(components.has(detail))return components.get(detail);
 const F=makeFactory(detail),M=clampMaterials(),S=detail?32:12;
 const group=n=>F.newGroup(n),b=F.bx,c=F.cy,a=F.add;
 function lathe(g,n,p,m,x=0,y=0,z=0,s=S){return a(g,new T.LatheGeometry(p.map(v=>new T.Vector2(v[0],v[1])),s),m,n,x,y,z)}
 function roundedBar(g,n,w,h,t,holes,slots,material=M.steel){return F.plate(g,n,w,h,t,holes||[],slots||[],material,.003,{edge:M.edge})}
 // R6 150 L, actual 22 mm through-slot and original R3 ball-lock bolt.
 const plateRaw=group('Butée 150 L');
 const plate=roundedBar(plateRaw,'150 L 220410.N probable',.050,.150,.018,[],[[0,.025,0,.125,.011]]);
 plate.rotation.set(-Math.PI/2,0,0);plate.rotateZ(-Math.PI/2);
 const boltRaw=F.bolt22(.008);boltRaw.position.y=.018-.047;
 // Source R6 angle175 : vraie joue à trois trous et semelle à lumière.
 const angleRaw=group('S22 équerre 175 L 220110.N');
 const upright=F.plate(angleRaw,'Joue 175 L - trous Ø22',.050,.157,.018,[[0,.0195,.011],[0,.0695,.011],[0,.1195,.011]],[],M.steel,.002);
 upright.position.y=.018;
 const base=F.plate(angleRaw,'Semelle 175 L - lumière Ø22',.050,.175,.018,[],[[0,.033,0,.139,.011]],M.steel,.002);
 base.position.set(0,0,.175);base.rotation.x=-Math.PI/2;
 angleRaw.rotation.y=-Math.PI/2;
 const angleRoot=group('Équerre orientée');angleRoot.add(angleRaw);
 const foot=group('Pied R6 D22');
 c(foot,.011,.011,.018,M.bolt,0,-.009,0,'Tenon nominal D22');
 lathe(foot,'Pied à collerette',[[.011,0],[.020,0],[.020,.005],[.016,.009],[.015,.014],[.011,.014]],M.bolt);
 const post=group('Montant R6');
 const rail=roundedBar(post,'Montant 220632, 310 nominal, hauteur montée 300',.030,.294,.014,[[0,.278,.005]],[],M.steel);
 rail.position.z=-.007;
 const cross=group('Croix R6');
 for(const q of [-1,1]){
  b(cross,.0075,.040,.045,M.yellow,q*.01875,0,0,'Flanc fonte croix 280617');
  b(cross,.030,.040,.009,M.yellow,0,0,q*.018,'Face croix moulée');
 }
 // Encombrement de la croix 45×45×40 ; passage du bras conservé.
 b(cross,.015,.010,.030,M.yellow,.015,-.015,0,'Support transversal fonte');
 const shaft=c(cross,.010,.010,.026,M.steel,-.022,0,0,'Axe de molette',S);shaft.rotation.z=Math.PI/2;
 const knob=group('Molette de blocage moletée');knob.position.set(-.031,0,0);knob.rotation.z=Math.PI/2;
 if(detail){
  const nt=80,ny=8,v=[],uv=[],ix=[];
  for(let j=0;j<=ny;j++)for(let i=0;i<=nt;i++){const ang=2*Math.PI*i/nt,rr=.018-.00038+.00058*((i+j)%2===0?1:0);v.push(rr*Math.cos(ang),-.005+.010*j/ny,rr*Math.sin(ang));uv.push(i/nt*5,j/ny)}
  for(let j=0;j<ny;j++)for(let i=0;i<nt;i++){const z=j*(nt+1)+i;ix.push(z,z+nt+1,z+1,z+1,z+nt+1,z+nt+2)}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();a(knob,geo,M.knurl,'Moletage latéral');
 }else c(knob,.018,.018,.010,M.knurl,0,0,0,'Moletage latéral',12);
 c(knob,.016,.016,.004,M.black,0,.006,0,'Face écrou',S);cross.add(knob);
 const nut=lathe(cross,'Douille 220618 Ø24 × 22, alésage Tr16',[[.008,-.011],[.012,-.011],[.012,.011],[.008,.011],[.008,-.011]],M.cast,0,0,0);
 // Nut is on the moving screw axis, not on the post. Move separately below.
 cross.remove(nut);
 const nutGroup=group('Écrou de vis R6');nutGroup.add(nut);
 const armGroup=group('Bras R6 30×10');
 const arm=roundedBar(armGroup,'Bras 220631 200 × 30 × 10',.030,.200,.010,[[0,.185,.012]],[],M.steel);
 arm.rotation.set(-Math.PI/2,0,0);arm.rotateZ(-Math.PI/2);arm.position.set(-.185,-.005,0);
 const screw=group('Vis, patin et poignée R6');
 // Vis standard 220634, longueur nominale 100 mm, pas 4 mm.
 const len=clampDimensions.shaft/1000,up=len;
 if(detail){
  c(screw,.0063,.0063,len,M.steel,0,len/2,0,'Âme');
  const pts=[],count=Math.ceil(len/.004)*16;
  for(let j=0;j<=count;j++){const t=j/count;pts.push(new T.Vector3(.0069*Math.cos(t*len/.004*2*Math.PI),len*t,.0069*Math.sin(t*len/.004*2*Math.PI)))}
  a(screw,new T.TubeGeometry(new T.CatmullRomCurve3(pts),count,.00105,4,false),M.edge,'Hélice Tr16×4');
 }else c(screw,.008,.008,len,M.edge,0,len/2,0,'Vis filetée LOD',12);
 c(screw,.010,.010,.012,M.bolt,0,-.006,0,'Rotule du patin');
 lathe(screw,'Patin 220657.1 Ø40 × 20',[[0,-.020],[.019,-.020],[.020,-.017],[.020,-.012],[.010,-.006],[0,-.006]],M.bolt);
 lathe(screw,'Bague jaune usée basse',[[.009,up],[.012,up+.009],[.014,up+.015],[.014,up+.019]],M.yellow);
 lathe(screw,'Bague jaune usée haute',[[.014,up+.101],[.012,up+.111],[.006,up+.115],[.004,up+.110]],M.yellow);
 lathe(screw,'Poignée profilée, logo Siegmund réel',[[.014,up+.018],[.015,up+.025],[.016,up+.050],[.016,up+.078],[.014,up+.102]],M.grip,0,0,0,detail?32:12);
 c(screw,.004,.004,.001,M.black,0,up+.109,0,'Empreinte supérieure',6);
 const parts={plate:pack(plateRaw,true),angle:pack(angleRoot,true),bolt:pack(boltRaw,true),foot:pack(foot,true),post:pack(post,true),cross:pack(cross,true),nut:pack(nutGroup,true),arm:pack(armGroup,true),screw:pack(screw,true)};
 components.set(detail,parts);return parts;
}
function assembled(t,detail){
 const P=buildParts(detail),g=new T.Group();
 const take=(name,x=0,y=0,z=0)=>{const c=P[name].clone(true);c.position.set(x,y,z);g.add(c)};
 if(t.type==='stop'){
  take('plate',(t.reach-150)/1000);take('bolt',0,.018-.047);
 }else if(t.type==='angle'){
  take('angle',t.reach/1000);take('bolt',0,.018-.047);
 }else{
  const reach=(t.reach??159)/1000, cross=(t.cross??clampDimensions.defaultCross)/1000;
  const padBottom=(t.height??8)/1000;
  take('foot');take('post',0,.006);take('cross',0,cross);
  take('arm',reach,cross);take('nut',reach,cross);take('screw',reach,padBottom+clampDimensions.pad/1000);
  // Un tour de vis correspond à 4 mm. La poignée et la vis tournent ensemble.
  g.children[g.children.length-1].rotation.y=-(cross-padBottom)/(clampDimensions.pitch/1000)*Math.PI*2;
 }
 return g;
}
function placedTemplate(t,detail){
 const key=[t.type,t.reach??159,t.cross??clampDimensions.defaultCross,t.height??8,!!t.open,detail].join(':');
 if(!placedCache.has(key))placedCache.set(key,pack(assembled(t,detail)));
 return placedCache.get(key);
}
function pose(t,detail=false,preview=false){
 const model=preview?assembled(t,detail):placedTemplate(t,detail).clone(true);
 const angle=t.dir<4?t.dir*Math.PI/2:[Math.PI/4,3*Math.PI/4,5*Math.PI/4,7*Math.PI/4][t.dir-4];
 if(t.type==='sideClamp'){
  const sign=t.open?-1:1,axisX=new T.Vector3(sign*t.arm[0],sign*t.arm[2],-sign*t.arm[1]),axisY=new T.Vector3(t.normal[0],0,-t.normal[1]);
  const axisZ=new T.Vector3().crossVectors(axisX,axisY);
  model.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(axisX,axisY,axisZ));
  model.position.set(t.mount[0],t.mount[2],-t.mount[1]);
 }else{model.rotation.y=angle+(t.open?Math.PI:0);model.position.set(t.x,0,-t.y)}
 model.scale.setScalar(1000);
 return markShared(model);
}
function makeTable(){
 const group=new T.Group(),raw=new T.Group();
 const lod=siegS22LOD29(raw,1.5,1.0,.89,sieg30,merge615);
 lod.autoUpdate=false;lod.levels[0].object.visible=false;lod.levels[1].object.visible=true;
 raw.scale.setScalar(1000);raw.position.y=-890;group.add(raw);
 group.r6Lod=lod;
 group.r6Near=lod.levels[0].object;group.r6Far=lod.levels[1].object;
 group.traverse(o=>{if(o.isMesh)o.userData.r6SharedGeometry=true});
 return group;
}
function tableLOD(g,detail){if(!g?.r6Lod)return;g.r6Near.visible=detail;g.r6Far.visible=!detail}
function prepare(){outilsR3Mat();clampMaterials();return ready}
function longStop(length,x,y,dir){
 const F=makeFactory(true),M=clampMaterials(),raw=F.newGroup('Butée R6 '+length+' L');
 const cfg=length===225?{w:.05,h:.225,holes:[[0,.027,.011]],slots:[[0,.070,0,.195,.011]],anchor:.170}:{w:.1,h:.500,holes:[.025,.075,.125,.175,.225].map(y=>[0,y,.011]),slots:[[0,.255,0,.455,.011]],anchor:.375};
 const plate=F.plate(raw,'R6 source chariot',cfg.w,cfg.h,.018,cfg.holes,cfg.slots,M.steel,.003,{edge:M.edge});
 plate.rotation.set(-Math.PI/2,0,0);plate.rotateZ(-Math.PI/2);plate.position.x=-cfg.anchor;
 const bolt=pose({type:'stop',x:0,y:0,dir:0,reach:75},true,true).children[1].clone(true);raw.add(bolt);
 raw.scale.setScalar(1000);raw.position.set(x,0,-y);raw.rotation.y=dir*Math.PI/2;return raw;
}
function prism(x,y,dir=0){
 // Candidat Vario 220645.1, Ø50 H20, deux V croisés 90/120°.
 // Le fût Ø22 et la profondeur du collier sont indicatifs.
 const M=clampMaterials(),o=new THREE.Group(),radius=.025,depth=.008,height=.020,N=128,R=12;
 const surface=(x,z)=>Math.min(height,depth+Math.min(Math.max(0,Math.abs(x)-.0007)*Math.tan(Math.PI/6),Math.max(0,Math.abs(z)-.0007)));
 const pos=[],uv=[],idx=[];
 for(let ring=0;ring<=R;ring++)for(let i=0;i<N;i++){const a=i/N*Math.PI*2,r=ring/R*radius,x=r*Math.cos(a),z=r*Math.sin(a);pos.push(x,surface(x,z),z);uv.push(x/.05+.5,z/.05+.5)}
 for(let ring=0;ring<R;ring++)for(let i=0;i<N;i++){let j=(i+1)%N,a=ring*N+i,b=ring*N+j,c=(ring+1)*N+i,d=(ring+1)*N+j;idx.push(a,b,c,b,d,c)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const contact=M.steel.clone();contact.side=THREE.DoubleSide;contact.roughness=.31;contact.metalness=.7;o.add(new THREE.Mesh(g,contact));
 const side=[],suv=[],si=[];
 for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,x=radius*Math.cos(a),z=radius*Math.sin(a);side.push(x,0,z,x,surface(x,z),z);suv.push(i/N,0,i/N,1)}
 for(let i=0;i<N;i++){const k=i*2;si.push(k,k+1,k+2,k+1,k+3,k+2)}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(side,3));sg.setAttribute('uv',new THREE.Float32BufferAttribute(suv,2));sg.setIndex(si);sg.computeVertexNormals();
 const cast=M.cast.clone();cast.side=THREE.DoubleSide;cast.color.set(0x454947);o.add(new THREE.Mesh(sg,cast));
 const base=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.002,64),cast);base.position.y=.001;o.add(base);
 // Collier cylindrique inséré dans la table, visible en vue catalogue.
 const collar=new THREE.Mesh(new THREE.CylinderGeometry(.0109,.0107,.014,48),M.bolt);collar.position.y=-.007;o.add(collar);
 const groove=new THREE.Mesh(new THREE.TorusGeometry(.0108,.0007,9,48),M.black);groove.rotation.x=Math.PI/2;groove.position.y=-.008;o.add(groove);
 o.scale.setScalar(1000);o.position.set(x,0,-y);o.rotation.y=dir*Math.PI/2;return o;
}
return {prepare,pose,makeTable,tableLOD,textureErrors,clampDimensions,environment:outilsR4Env,pack,longStop,prism};
})();
/* Milwaukee TORQUE LOCK : maillages issus des vues des modèles catalogue. */
const PinceTools=(()=>{
const T=THREE;
let milwaukeeLogo,torqueLogo,ready;
const silver=new T.MeshStandardMaterial({color:0xd9dddf,metalness:.7,roughness:.27});
const edge=new T.MeshStandardMaterial({color:0xa5afb4,metalness:.65,roughness:.32});
const darksteel=new T.MeshStandardMaterial({color:0x9ca5a9,metalness:.64,roughness:.36});
const cache=new Map();
const prepare=()=>ready??(ready=Promise.all(['milwaukee-acier-photo.jpg','milwaukee-logo.png','milwaukee-torque.png'].map(f=>PLANCHE.tex(f))).then(([metal,logo,torque])=>{metal.wrapS=metal.wrapT=T.MirroredRepeatWrapping;metal.repeat.set(.015,.015);silver.map=metal;milwaukeeLogo=logo;torqueLogo=torque}).catch(()=>{milwaukeeLogo=torqueLogo=null}));
function curved(opening=0){
 const g=new T.Group();
 function roundedShape(points,rad=3){
  const shape=new T.Shape();
  for(let i=0;i<points.length;i++){
   const prev=new T.Vector2(...points[(i+points.length-1)%points.length]),cur=new T.Vector2(...points[i]),next=new T.Vector2(...points[(i+1)%points.length]);
   const d1=Math.min(rad,cur.distanceTo(prev)*.35),d2=Math.min(rad,cur.distanceTo(next)*.35);
   const p1=cur.clone().add(prev.sub(cur).normalize().multiplyScalar(d1)),p2=cur.clone().add(next.sub(cur).normalize().multiplyScalar(d2));
   if(i===0)shape.moveTo(p1.x,p1.y);else shape.lineTo(p1.x,p1.y);shape.quadraticCurveTo(cur.x,cur.y,p2.x,p2.y);
  }shape.closePath();return shape;
 }
 const cv=pts=>pts.map(([u,v])=>[(u-55)/5,(570-v)/5]);
 function part(pixels,depth,mat=silver,offset=0,bevel=.8,rad=3,rot=0,pivot=[0,0]){
  const pts=cv(pixels);const geo=new T.ExtrudeGeometry(roundedShape(pts,rad),{depth,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3,steps:1,curveSegments:12});
  geo.translate(0,0,-depth/2+offset);if(rot){const a=rot*Math.PI/180;geo.translate(-pivot[0],-pivot[1],0);geo.rotateZ(a);geo.translate(pivot[0],pivot[1],0);if(pivot===lowerPivot)geo.translate(shift[0],shift[1],0)}
  const m=new T.Mesh(geo,mat);g.add(m);return m;
 }
 // Pince Milwaukee 4932471725 : géométrie relevée sur la photo produit 1100 × 1100.
 // X=55..1050, 995 pixels pour 250 mm nominaux. Épaisseurs et mouvement internes estimés.
 const chrome=silver.clone();chrome.map=null;chrome.bumpMap=silver.map;chrome.bumpScale=.035;chrome.color.set(0xdce1e3);chrome.metalness=.80;chrome.roughness=.24;chrome.side=T.DoubleSide;
 const polished=edge.clone();polished.color.set(0xd0d5d7);polished.metalness=.77;polished.roughness=.26;
 const recessed=darksteel.clone();recessed.color.set(0x60696d);recessed.roughness=.40;
 const red=new T.MeshStandardMaterial({color:0xc41c28,roughness:.43,metalness:.18});
 const jawPivot=[51.6,7.8],lowerPivot=[46.4,-22.8]; const scale=250/199; let lo=0,hi=Math.PI/3; for(let i=0;i<32;i++){const a=(lo+hi)/2;const gap=scale*(jawPivot[0]*Math.sin(a)-jawPivot[1]*(1-Math.cos(a)));if(gap<opening)lo=a;else hi=a} const jawAngle=opening?(lo+hi)/2*180/Math.PI:0,handleAngle=-jawAngle*.15; const jawRad=jawAngle*Math.PI/180,dxp=lowerPivot[0]-jawPivot[0],dyp=lowerPivot[1]-jawPivot[1]; const shift=[jawPivot[0]+dxp*Math.cos(jawRad)-dyp*Math.sin(jawRad)-lowerPivot[0],jawPivot[1]+dxp*Math.sin(jawRad)+dyp*Math.cos(jawRad)-lowerPivot[1]];
 const xy=(x,y)=>[(x-55)/5,(570-y)/5];
 function channel(stations,reverse=false,rot=0,pivot=[0,0]){
  stations=stations.map(([x,low,high,w])=>[(x-55)/5,(570-low)/5,(570-high)/5,w]);
  const pos=[],uv=[],idx=[],rows=[];
  const path=new T.CatmullRomCurve3(stations.map(([x,lo,hi,w])=>new T.Vector3(x,lo,hi)));
  const widths=new T.CatmullRomCurve3(stations.map(([x,lo,hi,w])=>new T.Vector3(x,w,0)));
  for(let i=0;i<stations.length*4;i++){
   const t=i/(stations.length*4-1),q=path.getPoint(t),w=widths.getPoint(t).y,low=q.y,high=q.z,h=high-low,inside=w-1.6;
   const outline=[[0,-w],[.70,-w],[.88,-w+.45],[.97,-w+1.35],[1,-w+2.3],[1,w-2.3],[.97,w-1.35],[.88,w-.45],[.70,w],[0,w],[0,inside],[.69,inside],[.84,inside-.7],[1-1.6/h,inside-1.6],[1-1.6/h,-inside+1.6],[.84,-inside+.7],[.69,-inside],[0,-inside]];
   rows.push(outline.map(([f,z])=>[q.x,low+h*(reverse?1-f:f),z]));
  }
  const count=rows[0].length;
  rows.forEach(row=>row.forEach(v=>{pos.push(...v);uv.push(v[0],v[1]+v[2]*.08)}));
  for(let i=0;i<rows.length-1;i++)for(let j=0;j<count;j++){const k=(j+1)%count,a=i*count+j,b=i*count+k,c=(i+1)*count+j,d=(i+1)*count+k;idx.push(a,b,c,b,d,c)}
  for(const i of [0,rows.length-1])for(const f of T.ShapeUtils.triangulateShape(rows[i].map(v=>new T.Vector2(v[1],v[2])),[])){const a=i*count;idx.push(a+f[0],a+f[1],a+f[2])}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
  if(rot){geo.translate(-pivot[0],-pivot[1],0);geo.rotateZ(rot*Math.PI/180);geo.translate(pivot[0],pivot[1],0);if(pivot===lowerPivot)geo.translate(shift[0],shift[1],0)}
  g.add(new T.Mesh(geo,chrome));
 }
 channel([[200,565,446,7.4],[216,581,446,8.2],[244,598,447,8.6],[274,603,448,8.8],[317,600,451,8.8],[375,585,455,8.5],[450,567,468,8.1],[518,550,474,7.5],[585,547,476,7],[665,547,475,6.8],[755,546,471,6.5],[823,544,468,6.2],[851,536,475,5.4],[899,536,477,4.7]]);
 channel([[259,701,663,6.5],[278,712,645,7],[306,706,635,7.4],[340,696,622,7.6],[390,680,603,7.5],[445,671,600,7.1],[502,665,610,6.8],[561,666,615,6.7],[636,676,614,6.5],[692,688,636,6.0],[749,694,655,5.7],[812,697,669,5.3],[871,697,678,4.7],[908,696,690,3.8]],true,handleAngle,lowerPivot);
 const fixed=[[56,567],[59,548],[78,522],[115,490],[151,470],[197,451],[218,456],[228,505],[208,522],[180,530],[171,513],[157,511],[137,514],[112,523],[89,535],[68,549]];
 const moving=[[56,571],[61,584],[81,602],[127,626],[188,651],[228,675],[256,705],[278,710],[312,693],[331,654],[322,625],[306,605],[290,589],[257,578],[211,575],[183,576],[174,590],[160,600],[133,603],[102,600],[77,588]];
 part(fixed,13.4,polished,0,1.9,3);part(moving,12.7,polished,0,1.9,3,jawAngle,jawPivot);
 // Denture recourbée, reproduite comme facettes de métal et non comme texture de relief.
 for(let i=0;i<18;i++){
  const u=60+i*6.4,arc=Math.sin(i/17*Math.PI/2),top=564-31*arc,bottom=574+20*arc;
  part([[u,top-5],[u+6,top-5],[u+3,top+3]],12,polished,0,.12,.1);
  part([[u,bottom+5],[u+6,bottom+5],[u+3,bottom-3]],11.7,polished,0,.12,.1,jawAngle,jawPivot);
 }
 // Barre de genouillère, ressort de traction dans la zone ouverte, levier de déblocage en acier.
 part([[316,611],[327,599],[427,573],[523,553],[645,548],[601,575],[577,607],[588,616],[531,622],[451,619],[357,631]],4.6,polished,0,.6,3,handleAngle,lowerPivot);
 part([[563,616],[643,622],[712,623],[785,613],[856,608],[905,612],[909,619],[861,619],[788,631],[711,642],[642,639],[570,630]],3.2,polished,0,.65,3,handleAngle,lowerPivot);
 function pin(px,py,r,width){
  let [x,y]=xy(px,py); if(py>610){const a=handleAngle*Math.PI/180,ox=x-lowerPivot[0],oy=y-lowerPivot[1];x=lowerPivot[0]+ox*Math.cos(a)-oy*Math.sin(a)+shift[0];y=lowerPivot[1]+ox*Math.sin(a)+oy*Math.cos(a)+shift[1]}
  const axle=new T.Mesh(new T.CylinderGeometry(r*.70,r*.70,width,28),recessed);axle.rotation.x=Math.PI/2;axle.position.set(x,y,0);g.add(axle);
  for(const side of [-1,1]){
   const cap=new T.Mesh(new T.SphereGeometry(r,24,12,0,Math.PI*2,0,Math.PI/2),polished);
   cap.rotation.x=side*Math.PI/2;cap.scale.y=.35;cap.position.set(x,y,side*width/2);g.add(cap);
  }
 }
 pin(313,531,4.4,17.4);pin(225,520,2.1,16);pin(287,685,3.8,15.2);pin(403,633,3.4,15.2);pin(647,636,1.9,13);
 const sa=new T.Vector3(...xy(332,607),0),sb=new T.Vector3(...xy(458,572),0),axis=sb.clone().sub(sa),spring=[];
 for(let i=0;i<=180;i++){const t=i/180,phase=t*13*Math.PI*2;spring.push(sa.clone().addScaledVector(axis,t).add(new T.Vector3(0,1.6*Math.cos(phase),1.6*Math.sin(phase))))}
 g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(spring),180,.44,8,false),recessed));
 // Le bout de vis rouge TORQUE LOCK est une vraie pièce percée, capable de recevoir un tournevis.
 const shape=roundedShape(cv([[929,486],[949,470],[979,460],[1013,460],[1045,472],[1049,495],[1048,528],[1027,541],[1000,549],[975,547],[951,537],[927,521]]),2.3);
 const hole=new T.Path();const h=roundedShape(cv([[971,489],[983,484],[1009,484],[1020,491],[1020,516],[1010,524],[983,524],[971,516]]),1.8);
 hole.curves=h.curves;hole.autoClose=true;shape.holes.push(hole);
 const knob=new T.ExtrudeGeometry(shape,{depth:7.3,bevelEnabled:true,bevelSize:.8,bevelThickness:.65,bevelSegments:4,steps:1,curveSegments:16});knob.translate(0,0,-3.65);g.add(new T.Mesh(knob,red));
 const screw=new T.Mesh(new T.CylinderGeometry(3.55,3.55,8.5,32),red);screw.rotation.z=Math.PI/2;screw.position.set(173.1,13,0);g.add(screw);
 const thread=[];for(let i=0;i<=160;i++){const t=i/160,ph=t*8*Math.PI*2;thread.push(new T.Vector3(169+t*8,-1+14+3.65*Math.cos(ph),3.65*Math.sin(ph)))}
 g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(thread),160,.4,6,false),red));
 // Marquages extraits de la vue produit. Décalque sur la joue visible, pas d'étiquette inventée.
 for(const [tex,px,py,w,h,z] of [[milwaukeeLogo,413.5,535,137/5,78/5,8.8],[torqueLogo,579.5,519,101/5,42/5,7.7]]){
  if(!tex)continue;const [u,v]=xy(px,py);const mat=new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,side:T.DoubleSide});
  const label=new T.Mesh(new T.PlaneGeometry(w,h),mat);label.position.set(u,v,z);g.add(label);
 }
 const merged=R6Tools.pack(g,true);
 merged.scale.setScalar(250/199);return merged;
}

 // 4932471727. La silhouette est tracée sur la photo produit verticale :
 // 280 mm hors tout ; sections et largeur de patins estimées, ouverture sur plat 100 mm.
 function swivel(opening){
  const g=new T.Group(),metal=new T.MeshStandardMaterial({color:0xc2c9cc,metalness:.73,roughness:.29}),red=new T.MeshStandardMaterial({color:0xb91d2a,roughness:.42,metalness:.18});
  function profile(points,depth,mat=metal,offset=0,hole=null){
   const shape=new T.Shape(points.map(p=>new T.Vector2(...p)));if(hole)shape.holes.push(new T.Path(hole.map(p=>new T.Vector2(...p))));
   const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSize:1.6,bevelThickness:1.3,bevelSegments:3,steps:1});geo.translate(0,0,-depth/2+offset);const m=new T.Mesh(geo,mat);g.add(m);return m;
  }
  // Mâchoire supérieure fixe et mâchoire inférieure mobile. Les deux patins gardent
  // leurs faces parallèles à la pièce pour le serrage de plats.
  const a=Math.asin(Math.min(.98,opening/105)),pivot=new T.Vector2(104,-2);
  const rotate=(p)=>{const x=p[0]-pivot.x,y=p[1]-pivot.y;return [pivot.x+x*Math.cos(a)-y*Math.sin(a),pivot.y+x*Math.sin(a)+y*Math.cos(a)]};
  profile([[3,4],[3,40],[16,57],[65,60],[81,52],[94,25],[108,13],[104,-3],[91,-5],[71,27],[63,39],[19,39],[16,9]],17);
  profile([[3,-4],[3,-40],[16,-57],[65,-60],[81,-52],[94,-25],[108,-13],[104,3],[91,5],[71,-27],[63,-39],[19,-39],[16,-9]].map(rotate),17);
  const lower=rotate([6,-4]);const lowerHinge=rotate([104,0]);
  const pin=(x,y,r,w)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r,w,20),metal);m.rotation.x=Math.PI/2;m.position.set(x,y,0);g.add(m)};
  // Les patins pivotants sont volumétriques, avec axes distincts.
  for(const [x,y,side] of [[6,3,1],[lower[0],-opening-3,-1]]){
   const m=new T.Mesh(new T.BoxGeometry(20,6,24),metal);m.position.set(x,y,0);g.add(m);
   pin(x,y+side*5,4,26);
  }
  profile([[96,6],[110,15],[137,11],[161,9],[196,8],[238,7],[245,3],[245,-6],[215,-9],[170,-9],[134,-13],[104,-8]],16);
  const move=[lowerHinge[0]-104,lowerHinge[1]];
  profile([[103,-8],[117,-15],[142,-16],[169,-21],[198,-28],[231,-33],[240,-36],[234,-40],[196,-37],[162,-30],[131,-27],[109,-21]].map(([x,y])=>[x+move[0],y+move[1]]),13);
  profile([[140,-12],[182,-16],[219,-24],[237,-28],[237,-33],[199,-27],[158,-23]].map(([x,y])=>[x+move[0],y+move[1]]),4);
  pin(104,-2,5,21);pin(126+move[0],-21+move[1],4,17);
  const bolt=new T.Mesh(new T.CylinderGeometry(4,4,15,24),red);bolt.rotation.z=Math.PI/2;bolt.position.set(249,-1,0);g.add(bolt);
  profile([[254,1],[258,10],[267,11],[278,8],[280,1],[278,-10],[267,-13],[258,-9]],7,red,0,[[262,-5],[273,-5],[274,4],[262,4]]);
  return R6Tools.pack(g,true);
 }
 function pose(t){
  const opening=Math.round(t.opening||0),key=t.type+':'+opening;
  if(!cache.has(key)){if(cache.size>48){const old=cache.keys().next().value;const m=cache.get(old);m.traverse(o=>{if(o.geometry)o.geometry.dispose()});cache.delete(old)}cache.set(key,t.type==='swivel'?swivel(opening):curved(opening))}
  const template=cache.get(key);cache.delete(key);cache.set(key,template);const model=template.clone(true);const A=new T.Vector3(t.tangent[0],t.tangent[2]||0,-t.tangent[1]),B=new T.Vector3(t.normal[0],0,-t.normal[1]),C=new T.Vector3().crossVectors(A,B);
  model.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(A,B,C));model.position.set(t.mount[0],t.mount[2],-t.mount[1]);return model;
 }
 return {prepare,pose};
})();
