/* Rouleuse en 3D : la tôle est calculée morceau par morceau (sim.js). Opérateur à gauche (x < 0), rouleau cintreur à droite (x > 0). Pincement en 0. */
const M=(()=>{
const el=document.getElementById('vue'),T=THREE,rd=new T.WebGLRenderer({antialias:true,alpha:true});
rd.setPixelRatio(Math.min(2,devicePixelRatio));rd.toneMappingExposure=.9;rd.outputEncoding=T.sRGBEncoding;rd.toneMapping=T.ACESFilmicToneMapping;rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;el.appendChild(rd.domElement);
const sc=new T.Scene();sc.environment=new T.PMREMGenerator(rd).fromScene(new T.RoomEnvironment(),.04).texture;
const cam=new T.PerspectiveCamera(30,1,8,14000),sun=new T.DirectionalLight('#fff1dc',1.5);sun.position.set(-260,620,520);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-420,right:420,top:420,bottom:-420,far:1600});sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0008;sc.add(sun);const contre=new T.DirectionalLight('#8fc4ff',.9);contre.position.set(300,160,-260);sc.add(contre);
const LC=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,m,r)=>new T.MeshStandardMaterial({color:LC(c),metalness:m,roughness:r,envMapIntensity:.75}),TX=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');let q=7;const a=()=>(q=(q*16807)%2147483647)/2147483647;g.fillStyle='#d9dee2';g.fillRect(0,0,512,512);
 for(let i=0;i<260;i++){const x=a()*512,y=a()*512,r=20+a()*70,d=g.createRadialGradient(x,y,0,x,y,r);const f=a()<.5?'120,132,144':'245,248,250';d.addColorStop(0,`rgba(${f},.13)`);d.addColorStop(1,`rgba(${f},0)`);g.fillStyle=d;[0,-512,512].forEach(o=>g.fillRect(x-r+o,y-r,2*r,2*r))}
 for(let i=0;i<900;i++){g.fillStyle=`rgba(${a()<.5?'70,80,92':'255,255,255'},${.03+a()*.06})`;g.fillRect(a()*512-60,a()*512,40+a()*400,.6+a()*1.2)}
 for(let i=0;i<14;i++){g.strokeStyle=`rgba(60,68,78,${.1+a()*.14})`;g.lineWidth=.5+a()*.6;const x=a()*512,y=a()*512;g.beginPath();g.moveTo(x,y);g.lineTo(x+a()*90-45,y+a()*50-25);g.stroke()}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/170,1/170);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t})(),
PEAU=mat('#b4bfca',.62,.42),TRA=mat('#ff6c05',.1,.6),ACIER=[TRA,PEAU],OUT=mat('#767d84',.88,.34),OUV=mat('#767d84',.88,.34);PEAU.map=TX;PEAU.envMapIntensity=1.05;PEAU.roughnessMap=TX;PEAU.roughness=.55;const POLI=mat('#aab1b8',.95,.24),BLANC=mat('#cfc7b2',.1,.6),NOIR=mat('#39414a',.4,.5),ROUGE=mat('#3d9bff',.2,.45),BUT=mat('#8f9398',.85,.3),TABL=mat('#56606a',.3,.55),TR=new T.MeshBasicMaterial({color:'#fff'}),GH=new T.LineBasicMaterial({color:'#4fe08c'});
const add=(g,m,p)=>{const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;(p||sc).add(o);return o};
const ext=(pts,d)=>{const s=new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1])));const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);return g};
const box=(w,h,d,x,y,z,m,p)=>{const o=add(new T.BoxGeometry(w,h,d),m,p);o.position.set(x,y,z);return o};

const bd=new T.Group();sc.add(bd);const G2=()=>{const g=new T.Group();sc.add(g);return g};
const sol=add(new T.PlaneGeometry(6000,6000),new T.ShadowMaterial({opacity:.42}));sol.rotation.x=-Math.PI/2;const rad=d=>d*Math.PI/180;
/* ---------- la rouleuse : coupée au bout de la tôle, ou entière ---------- */
const ZF=150,ZC=157,mach=G2(),PV=MACH.piv,R={},VERT=mat('#5f8f63',.35,.5),MM=MACH.mats.map(([c,m,r],i)=>i===7?VERT:mat(c,m,r)),CY={sup:mat('#8d9195',.95,.3),inf:mat('#8d9195',.95,.3)};
{const d=(b,C)=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new C(u.buffer)},P=d(MACH.p,Int16Array),N=d(MACH.n,Int8Array);
 for(const w of ['c','p']){R[w]={};const f={};MACH.obj.forEach(([k,m,s0,n,ba])=>{const z0=PV[k]?PV[k][2]:0;let a=1e9;for(let i=s0;i<s0+n;i++)a=Math.min(a,P[3*i+2]/10+z0);if(w==='c'&&a>60)return;const q=f[k+m+'_'+ba]=f[k+m+'_'+ba]||{k,m,ba,p:[],n:[]};for(let i=s0;i<s0+n;i++){const z=P[3*i+2]/10;q.p.push(P[3*i]/10,P[3*i+1]/10,w==='c'?Math.min(ZC-z0,z):z);q.n.push(N[3*i]/127,N[3*i+1]/127,N[3*i+2]/127)}});
  const g0=new T.Group();mach.add(g0);R[w].g=g0;for(const k of 'fulrbcmvw'){const g=R[w][k]=new T.Group();if(PV[k])g.position.set(...PV[k]);g0.add(g)}
  for(const q of Object.values(f)){const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(q.p,3));e.setAttribute('normal',new T.Float32BufferAttribute(q.n,3));add(e,q.ba&&q.k==='u'?CY.sup:q.ba&&q.k==='l'?CY.inf:MM[q.m],R[w][q.k])}}}
/* bouts coupés des rouleaux, avec un repère qui tourne */
const bout={};[['sup','u',40],['inf','l',40],['arr','r',30]].forEach(([n,k,r])=>{const g=bout[n]=new T.Group(),z=ZC-(PV[k][2]||0)+.3;const a=new T.Mesh(new T.CircleGeometry(r,48),mat(n==='arr'?'#3d6b43':'#4a5158',.3,.6));a.position.z=z;const b=new T.Mesh(new T.RingGeometry(r-2.4,r,48),new T.MeshBasicMaterial({color:LC('#d9e0e5')}));b.position.z=z+.2;const c=new T.Mesh(new T.PlaneGeometry(3,r*.55),new T.MeshBasicMaterial({color:LC('#d9e0e5')}));c.position.set(0,r*.62,z+.3);g.add(a,b,c);R.c[k].add(g);g.userData={a:a.material,c0:a.material.color.clone()}});
/* tôle quelconque : tranches {z,P:[[x,y,a]]}, a = angle de la tangente ; dz = décalage en long ; faces en acier, tranche orange */
const tole=add(new T.BufferGeometry(),ACIER);PEAU.side=TRA.side=T.DoubleSide;
function bande(S0,e,o={}){const g=o.sur||tole,n=S0[0].P.length,p=[],no=[],uv=[],gr=[];const V=(s,i,c,dz=0)=>{const q=s.P[i],a=q[2];return[q[0]-Math.sin(a)*c*e/2,q[1]+Math.cos(a)*c*e/2,s.z+(s.dz?s.dz(i/(n-1)):0)+dz,-Math.sin(a)*c,Math.cos(a)*c]};
 const quad=(A,B,C,D,nz,U)=>{[A,B,C,A,C,D].forEach((q,j)=>{p.push(q[0],q[1],q[2]);nz?no.push(...nz(q)):no.push(q[3],q[4],0);const w=U[[0,1,2,0,2,3][j]];uv.push(...w)})};const ds=o.ds||3,m=S0.length;
 for(let i=0;i<n-1;i++){quad(V(S0[m-1],i,1),V(S0[m-1],i,-1),V(S0[m-1],i+1,-1),V(S0[m-1],i+1,1),()=>[0,0,1],[[0,0],[0,1],[1,1],[1,0]]);quad(V(S0[0],i,1),V(S0[0],i,-1),V(S0[0],i+1,-1),V(S0[0],i+1,1),()=>[0,0,-1],[[0,0],[0,1],[1,1],[1,0]])}
 for(const i of [0,n-1])for(let k=0;k<m-1;k++){const a=S0[k].P[i][2],s=i?-1:1;quad(V(S0[k],i,1),V(S0[k],i,-1),V(S0[k+1],i,-1),V(S0[k+1],i,1),()=>[s*Math.cos(a),s*Math.sin(a),0],[[0,0],[0,1],[1,1],[1,0]])}
 const n0=p.length/3;for(const c of [1,-1])for(let k=0;k<m-1;k++)for(let i=0;i<n-1;i++)quad(V(S0[k],i,c),V(S0[k],i+1,c),V(S0[k+1],i+1,c),V(S0[k+1],i,c),0,[[i*ds,S0[k].z],[i*ds+ds,S0[k].z],[i*ds+ds,S0[k+1].z],[i*ds,S0[k+1].z]]);
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('normal',new T.Float32BufferAttribute(no,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.addGroup(0,n0,0);G.addGroup(n0,p.length/3-n0,1);g.geometry.dispose();g.geometry=G;g.visible=true;return g}
const tole2=add(new T.BufferGeometry(),ACIER);
/* ---------- vue ---------- */
let mode='',labs=[],vues={az:-.52,el:.3,di:640,cx:0,cy:12},but0={...vues};
function taille(){const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;rd.setSize(w,h,false);cam.aspect=w/h;if(cad[0]||cad[1])cam.setViewOffset(w,h,-cad[0]*w,-cad[1]*h,w,h);else cam.clearViewOffset();cam.updateProjectionMatrix();dess()}
new ResizeObserver(taille).observe(el);
const etq=(t,x,y,z,c)=>labs.push({t,x,y,z:z||0,c:c||''});
let cad=[0,0,1];/* décalage du sujet (part de l'écran) et largeur utile */
function cadre(x,y,u){cad=[x,y,u||1];taille(1)}
const nds=[];
function dess(){const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;const v=vues,di=v.di*Math.max(1,1.28/(cam.aspect*cad[2]));
 cam.position.set(v.cx+di*Math.sin(v.az)*Math.cos(v.el),v.cy+di*Math.sin(v.el),(v.cz||0)+di*Math.cos(v.az)*Math.cos(v.el));cam.lookAt(v.cx,v.cy,v.cz||0);cam.updateMatrixWorld();rd.render(sc,cam);
 labs.forEach((l,i)=>{const n=nds[i]||(nds[i]=el.appendChild(document.createElement('div')));const p=new T.Vector3(l.x,l.y,l.z).project(cam),cl='et '+l.c;n.hidden=false;if(n.className!==cl)n.className=cl;if(n.textContent!==l.t)n.textContent=l.t;const m=n.offsetWidth/2+4,g=cad[0]>0?w*(1-cad[2])+m:m;n.style.left=Math.min(w-m,Math.max(g,(p.x+1)/2*w))+'px';n.style.top=Math.min(h-16-(cad[0]>0?70:0),Math.max(cad[0]>0?74:16,(1-p.y)/2*h))+'px'});for(let i=labs.length;i<nds.length;i++)nds[i].hidden=true}
/*ajuste*/const exo_=/^#ex/.test(location.hash);let di0=0;
/* recule et centre la caméra pour que la pièce et ses cotes remplissent la place disponible */
function ajuste(c,neuf){if(!exo_||mach.visible)return{...c,cz:0};const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return{...c,cz:0};
 const P=[],q=new T.Vector3();sc.updateMatrixWorld();(function tr(o){if(!o.visible||[sol,sG].includes(o))return;const a=o.geometry&&o.geometry.attributes&&o.geometry.attributes.position;if(a&&a.count&&!o.isInstancedMesh){const s=Math.max(1,Math.floor(a.count/260));for(let i=0;i<a.count;i+=s){q.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld);P.push([q.x,q.y,q.z,0,0])}}o.children.forEach(tr)})(sc);
 if(!P.length)return{...c,cz:0};labs.forEach(l=>P.push([l.x,l.y,l.z,String(l.t).length*4.6+10,14]));
 const W=w*(cad[0]>0?.55:1)-22,H=h-(cad[0]>0?90:26),sa=Math.sin(c.az),ca=Math.cos(c.az),se=Math.sin(c.el),ce=Math.cos(c.el),f=h/2/Math.tan(Math.PI/12),k=Math.max(1,1.28/(cam.aspect*cad[2]));let x=c.cx,y=c.cy,z=0,D=c.di*k;
 for(let n=0;n<9;n++){let a=1e9,b=-1e9,d=1e9,e=-1e9;for(const p of P){const u=p[0]-x,v=p[1]-y,t=p[2]-z,de=Math.max(20,D-(u*sa*ce+v*se+t*ca*ce)),X=(u*ca-t*sa)*f/de,Y=(-u*sa*se+v*ce-t*ca*se)*f/de;a=Math.min(a,X-p[3]);b=Math.max(b,X+p[3]);d=Math.min(d,Y-p[4]);e=Math.max(e,Y+p[4])}
  const mx=(a+b)/2*D/f,my=(d+e)/2*D/f;x+=mx*ca-my*sa*se;y+=my*ce;z+=-mx*sa-my*ca*se;D*=Math.min(2,Math.max(.5,Math.max((b-a)/W,(e-d)/H)))}
 let di=Math.max(D/k,c.di*.3);if(neuf)di0=0;di=di0=Math.max(di,di0);return{...c,cx:x,cy:y,cz:z,di}}
let anim=0;function vers(ms,f,fin){const n=++anim,t0=performance.now();if(matchMedia('(prefers-reduced-motion:reduce)').matches)ms=1;(function b(){if(n!==anim)return;const k=Math.min(1,(performance.now()-t0)/ms);f(k<.5?2*k*k:1-2*(1-k)*(1-k));dess();k<1?requestAnimationFrame(b):fin&&fin()})()}
const suivre=(a,b,k)=>['di','cx','cy'].forEach(c=>vues[c]=a[c]+(b[c]-a[c])*k);
/* o : k, ch, u, t (rouleau cintreur), e, L, w, ent (machine entière), tour (rotation des rouleaux), lache (jeu du rouleau du bas), sort (0 à 1 : rouleau supérieur tiré) */
function roul(o){cache();mach.visible=true;const e=o.e||2,w=o.w||248,v=o.ent?'p':'c',q=R[v];R.c.g.visible=!o.ent;R.p.g.visible=!!o.ent;mach.position.set(0,40+e/2,0);const c=SIM.arr(o.t,e),la=o.lache||0,z1=o.ent?w/2+(o.dz||0):ZF;q.r.position.set(c[0],c[1]-40-e/2,0);q.b.position.set(c[0],c[1]-40-e/2,0);q.l.position.set(0,PV.l[1]+2-e-la,0);
 const t=o.tour||0;q.u.rotation.set(0,0,0);if(o.sort){q.u.rotation.y=-rad(15)*o.sort}[['sup',1],['inf',-1],['arr',-4/3]].forEach(([n,s])=>bout[n].rotation.z=s*t/40);if(o.ent){q.m.rotation.z=o.mani||0;q.v.rotation.x=o.vol||0;q.w.rotation.x=o.vol2||0;q.c.rotation.z=-rad(113)*(o.lev||0)}
 sol.visible=true;sol.position.y=-910;if(o.k){const P=SIM.forme(o.k,o.L,o.u,o.ch);bande([{z:z1-w,P},{z:z1,P}],e);tole.position.set(o.sx||0,-la,o.sz||0);return P}tole.visible=false;return null}
function libre(k,L,e,w,o={}){cache();const P=SIM.forme(k,L,L/2);bande([{z:-w/2,P},{z:w/2,P}],e);tole.position.set(0,0,0);tole.rotation.set(0,0,o.rot||0);sol.visible=true;sol.position.y=o.sol!=null?o.sol:-e/2-1;if(o.gab){gabarit(o.gab,e,w/2+4,o.gc,o.go);gG.position.y=o.dy||0}return P}
/* gabarit de rayon : intérieur de la virole */
const gG=G2();function gabarit(D,e,z,c,ouv){net(gG);const r=D/2-e,a=rad(ouv||52),p=[];for(let i=0;i<=30;i++){const t=-a+2*a*i/30;p.push([r*Math.sin(t),e/2+r-r*Math.cos(t)])}for(let i=30;i>=0;i--){const t=-a+2*a*i/30;p.push([(r-26)*Math.sin(t),e/2+r-(r-26)*Math.cos(t)])}const m=add(ext(p,6),mat(c||'#ffc933',.1,.55),gG);m.position.z=z;gG.visible=true}
const net=g=>{while(g.children.length){const o=g.children[0];o.geometry&&o.geometry.dispose();g.remove(o)}};
/* anneau simple : rayon moyen r, centre (0,r), n points, ouverture en haut */
const anneau=(r,jour=0,n=120)=>{const A=2*Math.PI-jour/r,P=[];for(let i=0;i<=n;i++){const a=A*(.5-i/n);P.push([r*Math.sin(a),r-r*Math.cos(a),a])}return P};
/* défauts de roulage */
function defaut(id,u=1,o={}){cache();const r=109,e=2,w=o.w||220;let S;
 if(id==='poire'){const L=2*Math.PI*r,k=SIM.neuve(L),n=k.length,m=Math.round(78*u/(L/n));const f=m*L/n;let R=r;for(let i=0;i<40;i++)R=(L/2-f)/(Math.PI-Math.atan(f/R));const K=1/R*.995;for(let i=0;i<n;i++)k[i]=i<m||i>=n-m?0:K;const P=SIM.forme(k,L,L/2);S=[{z:-w/2,P},{z:w/2,P}]}
 else if(id==='decal')S=[-1,1].map(s=>({z:s*w/2,P:anneau(r,2),dz:q=>(q-.5)*26*u}));
 else S=[...Array(9)].map((_,i)=>{const z=(i/8-.5),j=id==='cone'?-z*2:id==='tonneau'?1-4*z*z:0,R=r*(1+(id==='cone'?.1:.09)*j*u);const P=anneau(R,id==='cone'?2:2);return{z:z*w,P:P.map(q=>[q[0],q[1]+(r-R),q[2]])}});
 bande(S,e,{ds:5.6});tole.position.set(0,0,0);tole.rotation.set(0,0,o.rot||0);sol.visible=true;sol.position.y=-(id==='poire'?0:12)-2}
/* ---------- deux familles de rouleuses ---------- */
const yG=G2();function cyl(r,z0,z1,m,g,x,y){const o=add(new T.CylinderGeometry(r,r,z1-z0,40),m,g);o.rotation.x=Math.PI/2;o.position.set(x,y,(z0+z1)/2);return o}
let yC='';function pyra(k){cache();yG.visible=true;const e=6,b=95;if(!yG.children.length){cyl(45,-180,150,CY.sup,yG,0,0).userData.n=1;cyl(38,-180,150,CY.inf,yG,-b,0);cyl(38,-180,150,CY.inf,yG,b,0)}
 const h=26*k,K=h>1?2*h/(b*b+h*h)*1.02:0,L=640,ch=new Float32Array(214),d=L/214;for(let i=0;i<214;i++){const s=Math.abs(i-107)*d;ch[i]=s<b+(k>.99?0:0)?K:0}const P=SIM.forme(ch,L,L/2);bande([{z:-130,P},{z:130,P}],e);tole.position.set(0,0,0);const i1=Math.round(107-b/d),q=P[i1];yG.children[0].position.y=45+e/2;[1,2].forEach(i=>yG.children[i].position.y=q[1]-(38+e/2)/Math.cos(q[2]*.5));sol.visible=true;sol.position.y=-130;return P}
/* ---------- cône : du flanc à plat au cône fermé ---------- */
const cG=G2();function cone(u,o={}){cache();const R1=109,R2=74,H=125,g=Math.hypot(R1-R2,H),sa=(R1-R2)/g,l1=R1/sa,l2=R2/sa,ph=2*Math.PI*sa,n=96;
 /* flanc souple : demi-angle au sommet de 90° (à plat) à sa valeur finale, génératrices droites, longueurs gardées */
 const S1=1-(1-sa)*u,C1=Math.sqrt(1-S1*S1),V=(l,i)=>{const t=ph*(i/n-.5)/S1;return[l*S1*Math.sin(t),l*S1*C1*(1-Math.cos(t)),l*(C1*C1+S1*S1*Math.cos(t))]};
 const v=[],J=[];const zc=(l1+l2)/2;for(const l of [l2,l1])for(let i=0;i<=n;i++){const q=V(l,i);v.push(q[0],q[1],q[2]-zc)}for(let i=0;i<n;i++)J.push(i,i+1,n+1+i,i+1,n+2+i,n+1+i);
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.setIndex(J);G.computeVertexNormals();net(cG);cG.visible=true;const P2=PEAU.clone();P2.map=P2.roughnessMap=null;add(G,P2,cG);
 const li=(a,c,w)=>{const p=new T.TubeGeometry(new T.CatmullRomCurve3(a.map(q=>new T.Vector3(...q))),Math.max(2,a.length*2),w,6);const m=new T.Mesh(p,new T.MeshBasicMaterial({color:LC(c)}));cG.add(m)};const W=(l,i)=>{const q=V(l,i);return[q[0],q[1]+.6,q[2]-zc]};
 for(const l of [l2,l1])li([...Array(n/2+1)].map((_,i)=>W(l,i*2)),'#ff6c05',1.5);[0,n].forEach(i=>li([W(l2,i),W(l1,i)],'#ff6c05',1.5));if(o.gen)for(let i=8;i<n;i+=8)li([W(l2,i),W(l1,i)],i===48?'#ffc933':'#ffffff',i===48?1.8:.7);sol.visible=true;sol.position.y=-6;return{l1,l2,ph}}
/* ---------- tube cintré : rayon R à l'axe, diamètre D, aplatissement ov, plis pl ---------- */
const tG=G2(),GAL=mat('#8b9197',.85,.32);const galet=(x,y,D,re,g)=>{const p=[],w=D*.95,r1=re+D*.42;p.push(new T.Vector2(6,-w),new T.Vector2(r1,-w));for(let i=0;i<=14;i++){const a=Math.PI*(i/14);p.push(new T.Vector2(re+D/2-Math.sin(a)*D/2,-D/2*Math.cos(a)))}p.push(new T.Vector2(r1,w),new T.Vector2(6,w));const o=add(new T.LatheGeometry(p,48),GAL,g);o.material.side=T.DoubleSide;o.rotation.x=Math.PI/2;o.position.set(x,y,0);return o};
function tube(o){cache();net(tG);tG.visible=true;const D=o.D||34,Rc=o.R,ov=o.ov||0,pl=o.pl||0,A=Math.min(o.A||1.4,o.lg?o.lg/Rc:9),n=70,m=28,v=[],J=[],nn=[];for(let i=0;i<=n;i++){const a=A*(i/n-.5),w=Math.cos(Math.min(1,Math.abs(i/n-.5)*2)*Math.PI/2),q=ov*Math.sqrt(w);for(let j=0;j<=m;j++){const f=2*Math.PI*j/m,rx=D/2*(1-q),rz=D/2*(1+q*.8);let r=rx*Math.cos(f);if(pl&&Math.cos(f)<-.2)r+=pl*w*Math.sin(i*1.35)*-Math.cos(f)*D*.09;const R1=Rc+r;v.push(R1*Math.sin(a),Rc-R1*Math.cos(a),rz*Math.sin(f));nn.push(Math.cos(f)*Math.sin(a),-Math.cos(f)*Math.cos(a),Math.sin(f))}}
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;J.push(a,b,a+1,a+1,b,b+1)}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.setIndex(J);pl?G.computeVertexNormals():G.setAttribute('normal',new T.Float32BufferAttribute(nn,3));const P2=PEAU.clone();P2.map=P2.roughnessMap=null;add(G,P2,tG);
 const an=(i,c)=>{const a=A*(i-.5),r=D/2+.6,p=[];for(let j=0;j<=40;j++){const f=2*Math.PI*j/40,R1=Rc+r*Math.cos(f);p.push(new T.Vector3(R1*Math.sin(a),Rc-R1*Math.cos(a),r*Math.sin(f)))}tG.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),40,1.3,6),new T.MeshBasicMaterial({color:LC(c)})))};an(0,'#ff6c05');an(1,'#ff6c05');
 if(o.gal){galet(0,D/2+46+D*.08,D,46,tG);const a=Math.asin(Math.min(.9,150/(Rc+D/2+46)));[-1,1].forEach(s=>galet(s*(Rc+D/2+46)*Math.sin(a),Rc-(Rc+D/2+46)*Math.cos(a),D,46,tG))}sol.visible=true;sol.position.y=o.sol||-150}
/* section d'un tube : aplatie de ov */
function section(ov,ep,x=0){net(tG);const D=70,p=(d,s)=>[...Array(49)].map((_,i)=>{const f=2*Math.PI*i/48;return[x+(D/2-d)*(1+ov*.8)*Math.cos(f),(D/2-d)*(1-ov)*Math.sin(f)]});const s=new T.Shape(p(0).map(q=>new T.Vector2(...q)));s.holes.push(new T.Path(p(ep).map(q=>new T.Vector2(...q))));const g=new T.ExtrudeGeometry(s,{depth:90,bevelEnabled:false});g.translate(0,0,-90);tG.visible=true;const o=add(g,[TRA,PEAU],tG);return o}
/* ---------- dressage : plat cintré sur chant, chaude en triangle ---------- */
const HOT=new T.MeshBasicMaterial({color:LC('#f0360a'),toneMapped:false}),dG=G2();
function plat(c,h,o={}){cache();net(dG);dG.visible=true;const L=520,b=60,e=8,K=Math.max(1e-6,c*8/(L*L)),n=60,q=(s,v)=>{const a=s*K,r=1/K;return[(r+v)*Math.sin(a),-((r+v)*Math.cos(a)-r)+0]};const pts=[];for(let i=0;i<=n;i++)pts.push(q(L*(i/n-.5),b/2));for(let i=n;i>=0;i--)pts.push(q(L*(i/n-.5),-b/2));const s=new T.Shape(pts.map(p=>new T.Vector2(p[0],-p[1])));const g=new T.ExtrudeGeometry(s,{depth:e,bevelEnabled:false}),m=add(g,[PEAU,TRA],dG);m.rotation.x=-Math.PI/2;
 if(h>.02){const l=o.bas?-1:1,t=[q(-22,l*b/2),q(22,l*b/2),q(0,l*(b/2-b*.72*1))];const sh=new T.Shape(t.map(p=>new T.Vector2(p[0],-p[1])));const H=new T.ExtrudeGeometry(sh,{depth:e+.8,bevelEnabled:false}),hm=HOT.clone();hm.color.lerp(LC('#8d969e'),1-h);const k=add(H,hm,dG);k.rotation.x=-Math.PI/2}sol.visible=true;sol.position.y=-1}
function troisP(u){cache();net(dG);dG.visible=true;const L=420,e=12,f=26*(1-u),K=Math.max(1e-6,f*8/(L*L)),k=new Float32Array(140).fill(K),P=SIM.forme(k,L,L/2);const mx=Math.max(...P.map(p=>p[1]));bande([{z:-60,P:P.map(p=>[p[0],mx-p[1],-p[2]])},{z:60,P:P.map(p=>[p[0],mx-p[1],-p[2]])}],e);tole.position.set(0,0,0);[-1,1].forEach(s=>box(30,40,150,s*165,-e/2-20,0,OUV,dG));const y=mx+e/2;box(40,90,120,0,y+45,0,OUT,dG);sol.visible=true;sol.position.y=-47;return y}
/* flanc à plat, vu de dessus en perspective */
function flanc(L,w,o={}){cache();const n=20,sk=o.biais||0,P=[...Array(n+1)].map((_,i)=>[L*(.5-i/n),0,0]);bande([{z:-w/2,P,dz:q=>(q-.5)*sk},{z:w/2,P,dz:q=>(q-.5)*sk}],2,{ds:L/n});tole.position.set(0,0,0);tole.rotation.set(0,0,0);sol.visible=true;sol.position.y=-3;if(o.diag)[[-1,1],[1,-1]].slice(0,o.diag).forEach(([a],i)=>{const g=[[a*L/2,2,-w/2-a*sk/2*1],[-a*L/2,2,w/2+a*sk/2*1]].map(q=>new T.Vector3(...q));bd.add(new T.Mesh(new T.TubeGeometry(new T.LineCurve3(...g),2,1.6,6),new T.MeshBasicMaterial({color:LC(i?'#4fb0ff':'#ffc933')})))})}
/* deux flancs ou viroles côte à côte : anneau seul */
function virole(D,e,w,jour,o={}){cache();const P=anneau((D-e)/2,jour);bande([{z:-w/2,P},{z:w/2,P}],e,{ds:5});tole.position.set(0,0,0);tole.rotation.set(0,0,o.rot||0);sol.visible=true;sol.position.y=-3;if(o.gab){gabarit(o.gab,e,w/2+4,o.gc);gG.position.y=0}}
const anneaux=(P,w)=>{cache();bande([{z:-w/2,P},{z:w/2,P}],2,{ds:4});sol.visible=true;sol.position.y=-3};
/* virole fermée posée dans la machine déjà dessinée */
const fermee=(P,w,z1)=>{bande([{z:z1-w,P},{z:z1,P}],2,{ds:4});tole.position.set(0,0,0);tole.rotation.set(0,0,0)};
/* deux plateaux qui serrent la virole : y du dessous du plateau haut */
const sG=G2();function serre(y){net(sG);sG.visible=true;box(150,16,270,0,-9,0,OUV,sG);box(150,16,270,0,y+9,0,OUT,sG);box(26,60,60,0,y+47,0,OUT,sG);sol.visible=true;sol.position.y=-18}
/* virole qui glisse sur le rouleau supérieur tiré vers l'opérateur (pivot au bout gauche) */
function suitR(a,dz){const z0=PV.u[2];tole.rotation.y=-a;tole.position.set(0,-4,0);const p=new T.Vector3(0,0,-z0).applyAxisAngle(new T.Vector3(0,1,0),-a),q=new T.Vector3(0,0,dz).applyAxisAngle(new T.Vector3(0,1,0),-a);tole.position.x=p.x+q.x;tole.position.z=z0+p.z+q.z}
/* ---------- pièces entières, vraie géométrie ---------- */
const ENS={};
function lisse(V,J){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V.map(x=>x/10),3));g.setIndex(J);const n=g.toNonIndexed(),p=n.attributes.position,F=[],A=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3(),m={};
 for(let i=0;i<p.count;i+=3){A.fromBufferAttribute(p,i);B.fromBufferAttribute(p,i+1).sub(A);C.fromBufferAttribute(p,i+2).sub(A);const f=B.clone().cross(C),a=f.length();f.divideScalar(a||1);F.push([f,a]);for(let k=0;k<3;k++){const c=J[i+k];(m[c]=m[c]||[]).push(i/3)}}
 const N=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const f=F[Math.floor(i/3)][0],s=new T.Vector3();m[J[i]].forEach(q=>{if(F[q][0].dot(f)>.8)s.addScaledVector(F[q][0],F[q][1])});s.normalize();s.toArray(N,i*3)}n.setAttribute('normal',new T.BufferAttribute(N,3));return n}
const TEI=['#87919a','#a2abb2','#79838c','#b3bbc1','#929ca4'];
function ens(id,o={}){cache();tole.visible=false;let G=ENS[id];
 if(!G){G=ENS[id]=new T.Group();PIECES[id].forEach(([n,V,J],i)=>{const m=mat(n==='prisme'?'#ff7410':TEI[i%5],.7,.36);m.transparent=true;m.side=T.DoubleSide;const q=add(lisse(V,J),m,G);q.userData={n,i,j:PIECES[id].slice(0,i).filter(x=>x[0]===n).length}});sc.add(G)}
 G.visible=true;G.rotation.y=o.rot||0;const e=o.ecl||0,a=o.reste==null?1:o.reste;sol.visible=true;sol.position.y=-1;
 G.children.forEach(q=>{const u=q.userData,pr=(o.hi||['prisme']).includes(u.n),pi=u.n==='prisme';if(!u.c0)u.c0=q.material.color.clone();q.material.color.copy(pr?LC('#ff7410'):pi?LC('#8d99a5'):u.c0);q.material.opacity=pr?1:a;q.visible=q.material.opacity>.02;q.castShadow=q.material.opacity>.5;q.material.depthWrite=q.material.opacity>.6;q.position.set(0,0,0);q.scale.set(1,1,1);
  if(id==='rt'){const y={transfo:70,virole:120,arrivee:150,bouchon:150,bride:-25}[u.n]||0;q.position.y=y*e;if(pi)q.position.z=(u.j?-1:1)*45*e;if(u.n==='transfo')q.position.z=(u.j?-1:1)*20*e;if(u.n==='bouchon')q.position.x=-60*e;if(pi&&o.large)q.scale.x=1+o.large*8/180}});return G}

function cache(){[mach,gG,yG,cG,tG,dG,sG].forEach(g=>g.visible=false);tole.visible=tole2.visible=false;tole.rotation.set(0,0,0);tole.position.set(0,0,0);Object.values(ENS).forEach(g=>g.visible=false)}
/* ruban en couleur : p = points [x,y] dans le plan de coupe, w = épaisseur, z = profondeur du plan */
const RM={};function ruban(p,w,z,c){if(p.length>1)bd.add(rub(p,w,z,c))}
function rub(p,w,z,c){const m=RM[c]||(RM[c]=new T.MeshBasicMaterial({color:LC(c),side:T.DoubleSide,toneMapped:false})),v=[],id=[];p.forEach((q,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d*w/2,ny=(b[0]-a[0])/d*w/2;v.push(q[0]+nx,q[1]+ny,z,q[0]-nx,q[1]-ny,z);if(i)id.push(2*i-2,2*i-1,2*i,2*i,2*i-1,2*i+1)});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(id);return new T.Mesh(g,m)}
/* éclaire un rouleau */
function eclaire(k){[['sup',CY.sup],['inf',CY.inf],['arr',VERT]].forEach(([n,m])=>{if(!m.c0){m.c0=m.color.clone();m.m0=m.metalness}const on=k===n;m.color.copy(on?LC('#ffb800'):m.c0);m.metalness=on?.2:m.m0;const u=bout[n].userData;u.a.color.copy(on?LC('#d99a00'):u.c0)});[[9,'vol']].forEach(([i,n])=>{const m=MM[i];if(!m.c0)m.c0=m.color.clone();m.color.copy(k===n?LC('#ffb800'):m.c0)})}
return{fermee,serre,suitR,anneaux,roul,libre,gabarit,defaut,pyra,cone,tube,section,plat,troisP,flanc,virole,ens,ruban,eclaire,cadre,ajuste,tole,etq,dess,vers,vues,suivre,cam,rd,taille,R,sol,vide(){labs=[];while(bd.children.length){const o=bd.children.pop();o.geometry.dispose()}},rien(){cache()},arret(){anim++}}
})();
