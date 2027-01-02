/* Plieuse à tablier d'atelier, à contrepoids et leviers : d'après la notice du modèle OT4812 (photo et figures 1, 2, 3 et 7 regardées, aucune image copiée).
   Repère : ligne de pli en 0,0 ; x > 0 vers l'opérateur ; y vers le haut (sol à -758) ; z = longueur, z < 0 à la droite de l'opérateur.
   Cotes de la notice : pli 1 220, table à 758, longueur 2 148 avec les contrepoids, barres de pression 508, 127, 102, 102, 80 et 5 × 76. Le reste est relevé à l'échelle sur la photo et les figures. */
const PVX=(T,mat,canvasTex)=>{
const R=new T.Group(),SOL=-758,ZF=715;
const M={gv:mat('#6b8073',.1,.5),bl:mat('#1a5688',.1,.48),ja:mat('#dc9c12',.05,.5),ac:mat('#a3a9ad',.85,.34),br:mat('#4a4c50',.7,.42),tb:mat('#7d8084',.75,.4),no:mat('#17191b',.2,.5),vis:mat('#b9bdc0',.9,.3),bois:mat('#c9a566',0,.6)};
let org='';const org_=(o,f)=>{const a=org;org=o;f();org=a};
const G=()=>new T.Group(),add=(g,m,p)=>{const o=new T.Mesh(g,m);o.userData.o=org;o.castShadow=o.receiveShadow=true;p.add(o);return o};
const V2=(x,y)=>new T.Vector2(x,y),V=(x,y,z)=>new T.Vector3(x,y,z);
/* contour à coins arrondis : [x,y,rayon] */
const cont=P=>{const s=new T.Shape(),n=P.length;P.forEach((p,i)=>{const a=P[(i+n-1)%n],b=P[(i+1)%n],r=p[2]||0;if(!r){i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]);return}
 const u=V2(a[0]-p[0],a[1]-p[1]),w=V2(b[0]-p[0],b[1]-p[1]),k=Math.min(r,u.length()*.48,w.length()*.48);u.setLength(k);w.setLength(k);i?s.lineTo(p[0]+u.x,p[1]+u.y):s.moveTo(p[0]+u.x,p[1]+u.y);s.quadraticCurveTo(p[0],p[1],p[0]+w.x,p[1]+w.y)});s.closePath();return s};
const ext=(P,z0,z1,m,p,b=0,trous)=>{const s=cont(P);(trous||[]).forEach(([x,y,r])=>{const h=new T.Path();h.absarc(x,y,r,0,Math.PI*2,true);s.holes.push(h)});const g=new T.ExtrudeGeometry(s,{depth:z1-z0-2*b,bevelEnabled:b>0,bevelSize:b,bevelOffset:-b,bevelThickness:b,bevelSegments:2,curveSegments:10});g.translate(0,0,z0+b);return add(g,m,p)};
const box=(w,h,d,x,y,z,m,p)=>{const o=ext([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],-d/2,d/2,m,p,Math.min(w,h,d)>7?1.2:0);o.position.set(x,y,z);return o};
const UP=V(0,1,0),entre=(o,a,b)=>{const d=b.clone().sub(a);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(UP,d.normalize());return o};
const cyl=(r,a,b,m,p,n=28)=>entre(add(new T.CylinderGeometry(r,r,a.distanceTo(b),n),m,p),a,b);
const boule=(r,c,m,p)=>{const o=add(new T.SphereGeometry(r,28,20),m,p);o.position.copy(c);return o};
const tube=(pts,r,m,p,ten=.5)=>{const c=new T.CurvePath();for(let i=0;i<pts.length-1;i++){const k=Math.min(28,pts[i].distanceTo(pts[i+1])*.45),a=i?pts[i].clone().lerp(pts[i+1],k/pts[i].distanceTo(pts[i+1])):pts[i],b=i<pts.length-2?pts[i+1].clone().lerp(pts[i],k/pts[i].distanceTo(pts[i+1])):pts[i+1];c.add(new T.LineCurve3(a,b));if(i<pts.length-2)c.add(new T.QuadraticBezierCurve3(b,pts[i+1],pts[i+1].clone().lerp(pts[i+2],28/pts[i+1].distanceTo(pts[i+2]))))}return add(new T.TubeGeometry(c,pts.length*26,r,16,false),m,p)};
const hexa=(r,h,c,ax,m,p)=>{const o=add(new T.CylinderGeometry(r,r,h,6),m,p);o.position.copy(c);o.quaternion.setFromUnitVectors(UP,ax);return o};
const X=V(1,0,0),Z=V(0,0,1),cote=[-1,1];


/* profil dessiné de face (z, y), épaisseur de x0 à x1 */
const face=(P,x0,x1,m,p,b=1,t)=>{const g=G();p.add(g);g.rotation.y=-Math.PI/2;return ext(P,-x1,-x0,m,g,b,t)};
const boulon=(x,y,z,ax,p,r=9,m=M.vis)=>{cyl(r*1.5,V(x,y,z),V(x,y,z).addScaledVector(ax,2),m,p,20);hexa(r,r*1.1,V(x,y,z).addScaledVector(ax,2+r*.55),ax,m,p)};
/* ---- pieds bleus en tôle pliée et flasques ---- */
const bati=G();R.add(bati);
cote.forEach(s=>{const A=(P,a,b,m,e=1)=>ext(P,Math.min(s*a,s*b),Math.max(s*a,s*b),m,bati,e);
 A([[0,-300],[-352,-300],[-470,SOL+10],[70,SOL+10]],ZF+6,ZF+12,M.bl);
 A([[-6,-300],[0,-300],[70,SOL+10],[64,SOL+10]],ZF-62,ZF+8,M.bl);A([[-352,-300],[-346,-300],[-464,SOL+10],[-470,SOL+10]],ZF-62,ZF+8,M.bl);A([[0,-300],[-352,-300],[-352,-306],[0,-306]],ZF-62,ZF+8,M.bl);
 A([[104,SOL],[104,SOL+10],[-504,SOL+10],[-504,SOL]],ZF-66,ZF+18,M.bl);[82,-484].forEach(x=>{cyl(8,V(x,SOL+8,s*(ZF-24)),V(x,SOL+34,s*(ZF-24)),M.vis,bati,14);hexa(14,11,V(x,SOL+16,s*(ZF-24)),UP,M.vis,bati)});
 A([[-14,-300],[-14,-60,14],[-44,-34,10],[-44,-6],[-330,-6,20],[-392,-58,40],[-312,-200,40],[-330,-300]],ZF,ZF+18,M.gv,1.5);
 [-60,-170,-290].forEach(x=>boulon(x,-286,s*(ZF+18),V(0,0,s),bati,9));
 // jambes de force sous la table
 entre(box(8,1,40,0,0,0,M.bl,bati),V(-120,-250,s*640),V(-230,-560,s*(ZF+4))).scale.y=V(-120,-250,s*640).distanceTo(V(-230,-560,s*(ZF+4)))});
/* ---- table : barre du bas, plaque, poutre et goussets ---- */
org='table';
const tabl=(D,p)=>{ext([[0,0],[0,-24],[-92,-24],[-92,0]],-D,D,M.tb,p,.5);ext([[-92,-2],[-92,-24],[-330,-24],[-330,-2]],-D,D,M.tb,p,.5);ext([[-12,-24],[-330,-24],[-330,-44],[-12,-44]],-D,D,M.gv,p,.8);ext([[-112,-44],[-88,-44],[-88,-262],[-112,-262]],-D,D,M.gv,p,.8)};
tabl(ZF,bati);const gous=(z,p)=>{ext([[-88,-44],[-22,-44],[-88,-118]],z-6,z+6,M.gv,p,.8);ext([[-112,-44],[-260,-44],[-112,-170]],z-6,z+6,M.gv,p,.8)};[-480,-160,160,480].forEach(z=>gous(z,bati));org='';

/* ---- sommier : bascule autour de son appui arrière, porte les barres de pression ---- */
const PX=-272,PY=22,pin=G(),pc=G();R.add(pin);pin.add(pc);pc.position.set(-PX,-PY,0); // pc : repère de la ligne de pli
const NEZ=[[0,0],[0,1.2],[-44,46],[-196,46],[-196,18],[-78,18],[-78,0]];
const bride=(z,p)=>{ext([[-104,46],[-104,84,6],[-136,84,6],[-136,46]],z-15,z+15,M.br,p,1.2);ext([[-136,84],[-162,84],[-162,62],[-136,62]],z-13,z+13,M.br,p,1);cyl(7,V(-118,84,z),V(-118,104,z),M.vis,p,14);hexa(12,11,V(-118,91,z),UP,M.vis,p);cyl(6,V(-152,84,z),V(-152,108,z),M.vis,p,14);hexa(10,9,V(-152,106,z),UP,M.vis,p)};
const corps=(D,p)=>{ext([[-146,50],[-146,66],[-330,66],[-330,50]],-D,D,M.gv,p,1);ext([[-164,64],[-146,64],[-252,186],[-266,178]],-D,D,M.gv,p,1);ext([[-236,148],[-226,154],[-300,66],[-314,66]],-D,D,M.gv,p,.8);ext([[-200,18],[-330,18],[-330,50],[-200,50]],-D,D,M.gv,p,.8)};
org='sommier';corps(ZF-14,pc);
{let z=-649.5;[76,76,102,80,127,508,102,76,76,76].forEach(l=>{org='barres';ext(NEZ,z+.8,z+l-.8,M.br,pc,.5);const n=l>200?4:l>110?2:1;for(let i=0;i<n;i++)bride(z+l*(i+.5)/n,pc);z+=l});org='sommier'}
cote.forEach(s=>ext([[-60,14,10],[-60,58,14],[-146,70],[-262,194,8],[-334,70],[-334,14]],Math.min(s*(ZF-14),s*(ZF-4)),Math.max(s*(ZF-14),s*(ZF-4)),M.gv,pc,1));
// bombage du sommier : triangle et vis au dos
cote.forEach(s=>entre(box(10,1,26,0,0,0,M.gv,pc),V(-262,182,s*210),V(-292,232,0)).scale.y=V(-262,182,s*210).distanceTo(V(-292,232,0)));cyl(9,V(-254,182,0),V(-294,236,0),M.vis,pc,14);hexa(15,12,V(-272,206,0),V(-.6,.8,0).normalize(),M.vis,pc);

/* ---- serrage : excentrique et levier de chaque côté, tige filetée vers le flasque ---- */
org='levier';const AX=-95,AY=30,EX=45,lev=cote.map(s=>{const g=G();R.add(g);const z=s*(ZF+30);cyl(50,V(0,0,z),V(0,0,z+s*24),M.gv,g,44);cyl(18,V(0,0,s*(ZF-10)),V(0,0,z+s*34),M.ac,g,26);cyl(20,V(0,EX-12,z+s*24),V(0,EX-12,z+s*28),M.ac,g,24);
 const a=ext([[-17,0],[17,0],[20,150,30],[46,210,24],[22,262,16],[30,330,10],[0,392,14],[-24,330,20],[-17,150,20]],Math.min(z+s*30,z+s*40),Math.max(z+s*30,z+s*40),M.gv,g,1.5);a.rotation.z=-.56;boulon(0,0,z+s*40,V(0,0,s),g,11);
 {const d=V(Math.sin(.56)*372,Math.cos(.56)*372,0);cyl(11,V(d.x,d.y,z+s*26),V(d.x,d.y,z+s*112),M.bois,g,22)}return g});
const tig=cote.map(s=>{const g=G();R.add(g);cyl(9,V(0,-1,0),V(0,0,0),M.ac,g,18);return g}),oeil=cote.map(s=>{const g=G();R.add(g);cyl(17,V(0,0,-9),V(0,0,9),M.ac,g,26);return g});
cote.forEach(s=>{const z=s*(ZF+36);box(44,30,44,-95,-92,z,M.gv,bati);[-71,-113].forEach(y=>hexa(16,13,V(-95,y,z),UP,M.vis,bati));cyl(9,V(-95,-72,z),V(-95,-146,z),M.ac,bati,18)});

/* ---- appui arrière et manivelles : reculent le sommier ---- */
org='manivelle';const rec=G();R.add(rec);
cote.forEach(s=>{const z=s*(ZF+9);ext([[-238,0],[-238,44,6],[-306,44,6],[-306,0]],z-24,z+24,M.gv,rec,1.2);cyl(13,V(PX,PY,z-s*34),V(PX,PY,z+s*34),M.ac,rec,24);
 ext([[-318,-6],[-318,40,8],[-340,40,8],[-340,-6]],z-22,z+22,M.gv,bati,1.2);cyl(9,V(-300,PY,z),V(-392,PY,z),M.ac,bati,18);hexa(15,12,V(-348,PY,z),X,M.vis,bati);
 ext([[-392,PY+16,8],[-392,PY-78,10],[-380,PY-78,10],[-380,PY+16,8]].map(([x,y])=>[x,y]),z-11,z+11,M.ac,bati,1);cyl(8,V(-390,PY-64,z),V(-462,PY-64,z),M.bois,bati,18)});org='';

/* ---- tablier : pend à la verticale au repos, tourne autour de 0,0 ---- */
const tab=G();R.add(tab);org='tablier';const ZT=668;
face([[-ZT,0],[ZT,0],[ZT,-150,14],[ZT-96,-222,14],[-ZT+96,-222,14],[-ZT,-150,14]],0,22,M.gv,tab,1);
ext([[0,-170],[0,-236],[-16,-236],[-16,-170]],-ZT+130,ZT-130,M.gv,tab,1);
ext([[22,0],[34,0],[34,-50],[22,-50]],-640,640,M.ja,tab,.8);[-580,-348,-116,116,348,580].forEach(z=>{cyl(11,V(34,-25,z),V(36,-25,z),M.no,tab,22);hexa(7.5,7,V(38,-25,z),X,M.no,tab)});
cote.forEach(s=>{org='';const q=P=>P.map(([z,y,r])=>[s*z,y,r]),P=q([[640,-8,8],[740,-8,10],[800,-34,14],[856,-34,16],[846,-120,40],[770,-232,24],[640,-232,10]]);face(s<0?P.reverse():P,22,40,M.gv,tab,2);[-40,-92,-144,-200].forEach(y=>boulon(40,y,s*664,X,tab,9));[-60,-120,-180].forEach(y=>boulon(40,y,s*752,X,tab,8));
 // oreille et axe de rotation, en dehors du flasque
 ext([[22,-70],[22,-14,8],[14,24,16],[-14,24,16],[-24,-10,14],[-6,-70,10]],Math.min(s*(ZF+22),s*(ZF+58)),Math.max(s*(ZF+22),s*(ZF+58)),M.gv,tab,1.5);cyl(14,V(0,0,s*(ZF+4)),V(0,0,s*(ZF+66)),M.ac,tab,28);cyl(20,V(0,0,s*(ZF+58)),V(0,0,s*(ZF+63)),M.ac,tab,28);cyl(24,V(0,0,s*(ZF-6)),V(0,0,s*(ZF+20)),M.gv,bati,30);ext([[-50,-26],[-50,-70],[-4,-70,10],[20,-22,14],[20,16,16],[-16,20,16]],Math.min(s*ZF,s*(ZF+18)),Math.max(s*ZF,s*(ZF+18)),M.gv,bati,1);
 // contrepoids
 org='contrepoids';const a=V(31,-112,s*826),b=V(72,470,s*1062),d=b.clone().sub(a).normalize(),at=k=>a.clone().addScaledVector(d,k);cyl(9.5,a,b,M.ac,tab,20);cyl(20,at(-4),at(66),M.gv,tab,26);const k0=388,k1=520,r=55;cyl(r,at(k0),at(k1),M.ja,tab,36);[k0,k1].forEach((k,i)=>{const o=add(new T.SphereGeometry(r,36,16,0,Math.PI*2,0,Math.PI/2),M.ja,tab);o.scale.y=.72;o.position.copy(at(k));o.quaternion.setFromUnitVectors(UP,i?d:d.clone().negate())});cyl(6,at(454).add(V(50,0,0)),at(454).add(V(60,0,0)),M.no,tab,6);
 // poignées
 org='poignee';const e=V(14,-206,s*430),f=V(150,-462,s*372),w=f.clone().sub(e).normalize();cyl(11,e,f,M.ac,tab,22);cyl(17,e,e.clone().addScaledVector(w,36),M.gv,tab,24);cyl(16,f.clone().addScaledVector(w,-96),f.clone().addScaledVector(w,10),M.ja,tab,24);boule(16,f.clone().addScaledVector(w,10),M.ja,tab);
 // tendeur
 org='tendeur';entre(box(28,1,9,0,0,0,M.gv,tab),V(-9,-226,s*236),V(-9,-304,s*4)).scale.y=V(-9,-226,s*236).distanceTo(V(-9,-304,s*4))});
cyl(10,V(-9,-228,0),V(-9,-312,0),M.vis,tab,18);[-262,-284].forEach(y=>hexa(17,13,V(-9,y,0),UP,M.vis,tab));box(30,12,60,-9,-240,0,M.gv,tab);

/* ---- butée d'angle : tige accrochée au tablier, douille bloquée où l'on veut, œil fixe sur le flasque ---- */
org='butee';const zb=-(ZF+38),bA=V(-2,-196,zb),bE=V(-66,-236,zb),but=G(),dou=G();R.add(but);but.add(dou);
cyl(7,V(0,0,0),V(0,-600,0),M.ac,but,18);cyl(12,V(0,0,-10),V(0,0,10),M.ac,but,20);cyl(17,V(0,-26,0),V(0,0,0),M.ja,dou,26);cyl(5,V(0,-13,0),V(0,-13,-34),M.vis,dou,12);box(8,24,5,0,-13,-36,M.vis,dou);
const oe=G();oe.position.copy(bE);R.add(oe);const an=add(new T.TorusGeometry(15,6,14,30),M.ac,oe);an.rotation.x=Math.PI/2;cyl(8,V(0,0,10),V(0,0,38),M.ac,oe,16);org='';cyl(9,V(0,-196,zb-14),V(0,-196,zb+14),M.vis,tab,16);ext([[22,-170],[22,-216],[-10,-216,8],[-10,-176,8]],zb+12,zb+20,M.gv,tab,1);

/* ---- tranche de 170 mm : mêmes profils, on voit la coupe ---- */
const C=G(),cPin=G(),cPc=G(),cTab=G(),D=85;org='table';tabl(D,C);gous(0,C);C.add(cPin,cTab);cPin.add(cPc);cPc.position.set(-PX,-PY,0);org='sommier';corps(D,cPc);org='barres';[[-85,-8.5],[-7.5,69],[70,85]].forEach(([a,b])=>ext(NEZ,a,b,M.br,cPc,.3));org='sommier';bride(-46,cPc);bride(30,cPc);
org='tablier';ext([[0,0],[22,0],[22,-222],[0,-222]],-D,D,M.gv,cTab);ext([[0,-170],[0,-236],[-16,-236],[-16,-170]],-D,D,M.gv,cTab);ext([[22,0],[34,0],[34,-50],[22,-50]],-D,D,M.ja,cTab);cyl(11,V(34,-25,0),V(36,-25,0),M.no,cTab,22);hexa(7.5,7,V(38,-25,0),X,M.no,cTab);org='';
/* réunit les pièces fixes d'un même groupe par matière : 240 dessins par image deviennent une soixantaine */
function fondre(g){const L=new Map();g.children.slice().forEach(o=>{if(!o.isMesh||Array.isArray(o.material))return;const k=o.material.uuid+o.userData.o;(L.get(k)||L.set(k,[]).get(k)).push(o)});L.forEach(a=>{if(a.length<2)return;const A={position:[],normal:[],uv:[]};a.forEach(o=>{o.updateMatrix();const q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();q.applyMatrix4(o.matrix);for(const n in A){const x=q.attributes[n].array;for(let i=0;i<x.length;i++)A[n].push(x[i])}o.geometry.dispose();g.remove(o)});
 const q=new T.BufferGeometry();for(const n in A)q.setAttribute(n,new T.Float32BufferAttribute(A[n],n==='uv'?2:3));const m=new T.Mesh(q,a[0].material);m.castShadow=m.receiveShadow=true;m.userData.o=a[0].userData.o;g.add(m)})}

{const L=[];[R,C].forEach(r=>r.traverse(o=>{if(!o.isMesh&&o!==R)L.push(o)}));L.forEach(fondre)}
/* fait ressortir un ou plusieurs organes */
const JA=mat('#ffb800',.15,.42),eclaire=(...k)=>[R,C].forEach(r=>r.traverse(o=>{if(!o.isMesh)return;const u=o.userData;u.m=u.m||o.material;o.material=k.includes(u.o)?JA:u.m}));
/* fibre moyenne de la tôle : dessous à y = 0, les deux faces du dehors se coupent sur l'axe de rotation ; d = dégagement = rayon extérieur */
const fibre=(e,d,th,ar,ail)=>{const t=th*Math.PI/180,r=Math.max(d,e+.3),s=r*Math.tan(t/2),m=r-e/2,p=[[-ar,e/2,0],[-s,e/2,0]],n=Math.max(1,Math.ceil(th/5));if(th>.01)for(let i=1;i<=n;i++){const a=t*i/n;p.push([-s+m*Math.sin(a),r-m*Math.cos(a),a])}const q=p[p.length-1],l=Math.max(1,ail-s);p.push([q[0]+l*Math.cos(t),q[1]+l*Math.sin(t),t]);return p};
const P={ouv:1,ang:0,but:92,e:0,haut:2};
function pose(o){Object.assign(P,o);const a=P.ang*Math.PI/180,be=P.ouv*1.4,li=EX*(1-Math.cos(be)),rot=Math.asin(li/(AX-PX)),x=-P.haut;
 [pin,cPin].forEach(g=>{g.position.set(PX+x,PY+P.e,0);g.rotation.z=rot});rec.position.x=x;tab.rotation.z=cTab.rotation.z=a;
 const c=V(AX-PX,AY-PY,0).applyAxisAngle(Z,rot).add(V(PX+x,PY+P.e,0));
 lev.forEach((g,i)=>{const s=cote[i],z=s*(ZF+36);g.position.copy(c);g.rotation.z=be;const q=V(0,EX-12,0).applyAxisAngle(Z,be).add(c);q.z=z+s*26;oeil[i].position.copy(q);const b=V(-95,-76,z),t=tig[i],d=q.clone().sub(b);d.z=0;t.position.set(q.x,q.y,z+s*22);t.rotation.z=Math.atan2(-d.x,d.y);t.scale.y=d.length()});
 const A=r=>bA.clone().applyAxisAngle(Z,r),q=A(a),d=bE.clone().sub(q);but.position.copy(q);but.rotation.z=Math.atan2(d.x,-d.y);oe.rotation.z=but.rotation.z;dou.position.y=-A(P.but*Math.PI/180).distanceTo(bE)-8}
pose({});
return{R,C,M,pose,P,eclaire,fibre}};
