/* Outils à main de l'atelier, d'après les photos et les notes de Pep (26/12/2026). Cotes en mm. Ne dépend que de THREE.
   Chaque outil est posé sur son point de travail : origine = tranchant, face de frappe ou point de contact.
   « estimé » = cote lue sur la photo ou choisie, absente des notes. */
(()=>{
const PI=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z),V2=(x,y)=>new THREE.Vector2(x,y);
const M=(c,s=20,sp=0x222222)=>new THREE.MeshPhongMaterial({color:c,shininess:s,specular:sp,side:THREE.DoubleSide});
const INOX=M(0xc9ced2,60,0x666666),CHR=M(0xcfd4d8,90,0x888888),ACI=M(0x9aa1a7,40,0x444444),NOIR=M(0x24282b,25,0x2a2a2a),GOMME=M(0x33383c,12),ALU=M(0xa9adb0,35,0x444444),ROUGE=M(0xd3231d,40,0x3a2a2a),HETRE=M(0xdcb98d,8,0x111111),HICK=M(0xd9b37c,10,0x111111),BLEU=M(0x2237b8,45,0x333344),JAUNE=M(0xe8d21c,25),GRAN=M(0x4d524f,30,0x222222),MEUL=M(0x5a4a3f,5,0x111111),LAIT=M(0xb58a3c,50,0x443311),CREUX=M(0x4b5257,20),FORGE=M(0xc3c8ca,55,0x5a5a5a),ENCRE=new THREE.MeshBasicMaterial({color:0x15191c}),TRT=new THREE.LineBasicMaterial({color:0x1c262c,transparent:true,opacity:.55});
const G0=()=>new THREE.Group();
const add=(G,g,m,p,a=32)=>{const o=new THREE.Mesh(g,m);if(a)o.add(new THREE.LineSegments(new THREE.EdgesGeometry(g,a),TRT));if(p)o.position.set(...p);G.add(o);return o};
const box=(G,x0,x1,y0,y1,z0,z1,m)=>add(G,new THREE.BoxGeometry(x1-x0,y1-y0,z1-z0),m,[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2]);
const cyl=(G,r,h,p,m,ax='y',n=28,r2=r)=>{const o=add(G,new THREE.CylinderGeometry(r2,r,h,n),m,p);if(ax==='z')o.rotation.x=PI/2;if(ax==='x')o.rotation.z=PI/2;return o};
const tour=(G,pts,m,n=36,a=32)=>add(G,new THREE.LatheGeometry(pts.map(p=>V2(...p)),n),m,null,a);
const tube=(G,pts,r,m,n=60,k=12)=>add(G,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V(...p)),false,'catmullrom',.35),n,r,k,false),m,null,0);
const forme=(pts,trous=[])=>{const s=new THREE.Shape(pts.map(p=>V2(...p)));trous.forEach(t=>s.holes.push(new THREE.Path(t.map(p=>V2(...p)))));return s};
const ext=(G,pts,ep,m,o={})=>{const b=o.b||0,g=new THREE.ExtrudeGeometry(forme(pts,o.trous),{depth:ep-2*b,bevelEnabled:!!b,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:2,curveSegments:16});g.translate(0,0,-ep/2+b);return add(G,g,m,null,o.a||32)};
const lisse=(pts,n=60,t=.5)=>new THREE.CatmullRomCurve3(pts.map(p=>V(p[0],p[1],0)),true,'catmullrom',t).getPoints(n).slice(0,-1).map(p=>[p.x,p.y]);
/* passage de sections le long de y : [y, demi-largeur x, demi-épaisseur z, exposant (2 = ovale, 8 = carré), décalage z] */
const passe=(G,S,m,n=32,a=34)=>{const v=[],ix=[];S.forEach(([y,w,e,k=2,dz=0])=>{for(let i=0;i<n;i++){const t=2*PI*(i+.5)/n,c=Math.cos(t),s=Math.sin(t);v.push(w*Math.sign(c)*Math.abs(c)**(2/k),y,dz+e*Math.sign(s)*Math.abs(s)**(2/k))}});const L=S.length;for(let j=0;j<L-1;j++)for(let i=0;i<n;i++){const a0=j*n+i,b=j*n+(i+1)%n;ix.push(a0,a0+n,b,b,a0+n,b+n)}
 [0,L-1].forEach(j=>{const c=v.length/3;v.push(0,S[j][0],S[j][4]||0);for(let i=0;i<n;i++){const p=j*n+i,q=j*n+(i+1)%n;j?ix.push(c,q,p):ix.push(c,p,q)}});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return add(G,g,m,null,a)};

/* burin plat 150, chrome-vanadium, laqué bleu. Tranchant suivant x à l'origine, corps vers + y. Section 17 × 11 estimée */
function burin(){const g=G0();passe(g,[[0,8.6,.15,7],[3.2,8.6,2,7],[27,8.6,3.9,7]],ACI);passe(g,[[27,8.6,3.95,7],[42,8.6,4.7,5],[60,8.6,5.5,2.8],[146,8.6,5.5,2.8]],BLEU);passe(g,[[146,8.6,5.5,2.8],[150,7,4.2,2.6]],ACI);return g}
/* marteau rivoir 40 mm, 1 000 g, manche hickory : tête 115 × 40, longueur 335. Frappe à l'origine vers − y, manche vers + z */
function marteau(){const g=G0();passe(g,[[0,16.5,16.5,9],[4,20,20,9],[9,20,20,9]],ACI);passe(g,[[9,20,20,9],[12,18.5,18.5,9],[30,18.5,18.5,9],[36,20,20,9],[68,20,20,9],[110,19.5,4,9]],NOIR);passe(g,[[110,19.5,4,9],[115,19,2.2,6]],ACI);
 const h=G0();passe(h,[[-22,8,13,2.6],[20,8,13,2.6],[60,8.5,11.5,2.4],[130,10.5,13,2.4],[230,12.5,16.5,2.4],[290,13.5,18,2.4],[308,13,17.5,2.4],[313,9,13,2.4]],HICK,32,50);h.rotation.x=PI/2;h.position.y=52;g.add(h);return g}
/* meuleuse Milwaukee filaire Ø 125 à palette de sécurité. Contact à l'origine, disque d'axe y, corps vers − z. Longueurs lues sur la photo */
function meuleuse(){const g=G0(),C=G0();C.position.set(0,0,-62.5);g.add(C);
 /* disque à lamelles */tour(C,[[11,2.5],[40,2.5],[62.5,1.6],[62.5,-1.2],[42,-1.6],[11,-1]],MEUL,48);{const n=40,w=new THREE.InstancedMesh(new THREE.BoxGeometry(20,.9,11),M(0xa8482e,5),n),m=new THREE.Matrix4(),q=new THREE.Quaternion();for(let i=0;i<n;i++){const a=2*PI*i/n;q.setFromEuler(new THREE.Euler(.16,-a,0,'YXZ'));m.compose(V(51.5*Math.cos(a),-1.6,51.5*Math.sin(a)),q,V(1,1,1));w.setMatrixAt(i,m)}w.frustumCulled=false;C.add(w)}
 cyl(C,13,5,[0,-1,0],ACI,'y',6);cyl(C,10,12,[0,9,0],ACI);
 /* carter de protection, côté corps */{const s=new THREE.LatheGeometry([[24,24],[66,24],[69,21],[69,-5],[66.5,-5],[66.5,20.5],[24,21]].map(p=>V2(...p)),40,PI*.5,PI);add(C,s,NOIR,null,40)}cyl(C,30,9,[0,24,0],NOIR);
 /* renvoi d'angle alu : contour vu de dessus */const nez=lisse([[-24,-30],[-29,8],[-18,30],[18,30],[29,8],[24,-30],[27,-52],[-27,-52]],70);const r=ext(C,nez.map(p=>[p[0],-p[1]]),42,ALU,{b:5,a:40});r.rotation.x=-PI/2;r.position.y=51;cyl(C,17,5,[0,73,4],ALU);cyl(C,8,3,[0,76.5,4],ROUGE);[-20,20].forEach(x=>cyl(C,3.4,3,[x,72,-42],NOIR,'y',6));cyl(C,8.5,6,[-29,54,-18],ACI,'x',20);
 /* corps : rouge puis noir, légèrement relevé */const K=G0();K.position.set(0,52,-50);K.rotation.x=-PI/2-.035;C.add(K);passe(K,[[0,31,30,4],[10,33,33,4],[70,33,33,3.6],[80,32,32,3.4]],ROUGE,36,40);passe(K,[[78,33.5,33.5,3.4],[95,33,32,3.2],[150,29,26,3],[185,28,25,3],[225,31,33,3.4],[255,32,35,3.6],[262,28,31,3.6]],GOMME,36,45);
 for(let i=0;i<4;i++)[-1,1].forEach(s=>box(K,s*29.5-2,s*29.5+2,196+0,238,-14+7*i,-11+7*i,NOIR));[-1,1].forEach(s=>[100,108].forEach(y=>box(K,s*31.5-1.6,s*31.5+1.6,y,y+3.5,-14,12,NOIR)));
 /* palette rouge, sous la poignée */const pl=ext(K,[[92,34],[104,41],[126,43],[205,33],[205,29],[150,31],[108,33]].map(p=>[p[0],-p[1]]),24,ROUGE,{b:1.5});pl.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0,1,0),V(0,0,1),V(1,0,0)));
 tube(K,[[0,260,0],[0,285,0],[0,320,3],[0,365,14],[0,400,34]],4.2,NOIR);tour(K,[[0,260],[11,260],[9,285],[6,300],[0,300]],NOIR,20);
 /* poignée latérale */const S=G0();S.position.set(29,52,-10);S.rotation.z=-PI/2;C.add(S);tour(S,[[0,0],[9,0],[9,8],[24,10],[24,15],[15,19],[14,40],[16,75],[14.5,100],[21,106],[21,116],[14,121],[0,121]],NOIR,30,45);tour(S,[[15.6,34],[16.6,38],[17.4,75],[16,94],[15.2,96]],ROUGE,30,0);return g}
/* brosse métallique en bois : pointe des fils à l'origine (y = 0), longueur suivant z, manche vers + z. Longueur 290 estimée */
function brosse(){const g=G0(),c=lisse([[-70,44],[-40,41],[-20,41],[60,41],[84,42],[140,45],[185,47],[212,53],[216,63],[205,72],[170,71],[120,64],[84,69],[60,75],[-30,76],[-56,73],[-74,56]],120,.4);const o=ext(g,c.map(p=>[-p[0],p[1]-14]),27,HETRE,{b:4,a:60});o.rotation.y=PI/2;const t=cyl(g,4,27.6,[0,45,196],ENCRE,'x',18);
 const n=4*15*7,w=new THREE.InstancedMesh(new THREE.CylinderGeometry(.45,.45,30,5),ACI,n),m=new THREE.Matrix4(),q=new THREE.Quaternion();let s=3;const r=()=>(s=(s*16807)%2147483647)/2147483647-.5;for(let i=0;i<n;i++){const b=Math.floor(i/7),x=-8.4+5.6*(b%4),z=-62+8.6*Math.floor(b/4);q.setFromEuler(new THREE.Euler(r()*.22,0,r()*.22));m.compose(V(x+r()*2.6,14.6+r()*2,z+r()*2.6),q,V(1,1,1));w.setMatrixAt(i,m)}w.frustumCulled=false;g.add(w);return g}
/* tôle pliée en U le long de z : dos(p) = pli, bord(p) = bords libres, w = demi-largeur, e = épaisseur. p = profondeur, corps vers − z */
const lire=pts=>{const c=new THREE.CatmullRomCurve3(pts.map(q=>V(q[0],q[1],0)),false,'catmullrom',.35).getPoints(160);return p=>{for(let i=1;i<c.length;i++)if(p<=c[i].x){const a=c[i-1],b=c[i],t=(p-a.x)/((b.x-a.x)||1);return a.y+(b.y-a.y)*Math.max(0,t)}return c[c.length-1].y}};
const gout=(G,dos,bord,p0,p1,w,m,e=1.6,n=64)=>{const D=lire(dos),B=lire(bord),K=6,L=2*(K+1)+2,sec=(p,o)=>{const d=D(p),b=B(p),s=Math.sign(d-b)||1,W=w-o,y=d-s*o,r=Math.min(Math.max(.2,4-o),Math.max(.1,Math.abs(d-b)-o-.1)),q=[[-W,b]];for(let k=0;k<=K;k++){const t=PI/2*k/K;q.push([-W+r-r*Math.cos(t),y-s*(r-r*Math.sin(t))])}for(let k=K;k>=0;k--){const t=PI/2*k/K;q.push([W-r+r*Math.cos(t),y-s*(r-r*Math.sin(t))])}q.push([W,b]);return q.map(a=>[a[0],a[1],-p])};
 const S=o=>{const r=[];for(let i=0;i<=n;i++)r.push(sec(p0+(p1-p0)*i/n,o));return r},ex=S(0),it=S(e),nap=(A,mm,a)=>{const v=A.flat(2),c=A[0].length,ix=[];for(let i=0;i<A.length-1;i++)for(let k=0;k<c-1;k++){const q=i*c+k;ix.push(q,q+c,q+1,q+1,q+c,q+c+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return add(G,g,mm,null,a)};
 nap(ex,m,60);nap(it,CREUX,60);[0,L-1].forEach(k=>nap([ex.map(r=>r[k]),it.map(r=>r[k])],m,60));[0,n].forEach(i=>nap([ex[i],it[i]],m,60))};
/* pince-étau STANLEY becs coudés 225, profondeur 53, contours relevés sur la photo de Pep, largeurs estimées. Origine : bout des mors, au milieu du serrage ; serrage suivant y, corps vers − z. o = épaisseur serrée : la mâchoire du bas pivote sur le gros rivet et sa pointe recule (de 4 à 12 d'épaisseur, de 9 à 21, de 17 à 30) : arrêter le bord de la pièce à cette profondeur, sinon les dents entrent dedans */
function pinceEtau(o=5){const g=G0(),X=G0(),h=o/2,BX=62.6,BY=14.8,AX=71.8,AY=-21.3;X.position.y=h;g.add(X);
 const P=(G,pts,ep,m,b=1.2)=>{const e=ext(G,pts,ep,m,{b,a:40});e.rotation.y=PI/2;return e};
 const dents=(a,s)=>{const r=[];for(let i=0;i<a.length-1;i++){const[x0,y0]=a[i],[x1,y1]=a[i+1],n=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)/2.1));for(let k=0;k<n;k++){const t=k/n,u=(k+.5)/n;r.push([x0+(x1-x0)*t,y0+(y1-y0)*t],[x0+(x1-x0)*u,y0+(y1-y0)*u+s*1.3])}}r.push(a[a.length-1]);return r};
 const arc=q=>new THREE.CatmullRomCurve3(q.map(a=>V(a[0],a[1],0)),false,'centripetal').getPoints(q.length*5).map(a=>[a.x,a.y]);
 const rivet=(G,p,y,r,w)=>[-1,1].forEach(s=>{const d=tour(G,[[r*1.25,0],[r*1.25,.5],[r,.8],[r*.86,1.7],[r*.5,2.4],[0,2.6]],CHR,28,60);d.position.set(s*w,y,-p);d.rotation.z=-s*PI/2});
 /* mâchoire fixe */P(X,[...dents([[0,0],[4,3.6],[10,6.4],[17,6],[24,2.8]],1),[30,3.2],[36,1.5],[44,1],[60,4],[60,20],[34,22],...arc([[24,25.4],[15,25.2],[7,22],[.5,17],[-3.4,10.5],[-4,4],[-2.8,.6]])],11,FORGE,1);
 /* branche fixe : tôle pliée */gout(X,[[26,26.2],[45,26.2],[67,26.2],[108,26.8],[151,28.6],[202,28.7]],[[26,21],[31,13],[36,6],[43,.4],[54,-2.6],[64,-2.4],[74,.6],[88,8.6],[100,13.4],[114,15.4],[144,14.2],[202,14.2]],26,202,8.2,CHR);
 rivet(X,BX,BY,4.6,8.2);
 cyl(X,6.6,9,[0,21.4,-205],CHR,'z',30);cyl(X,3.6,10,[0,21.4,-211],ACI,'z',20);{const k=add(X,new THREE.CylinderGeometry(9.4,9.4,8.5,40),CHR,[0,21.4,-216.2],5);k.rotation.x=PI/2;cyl(X,7.4,.8,[0,21.4,-220.6],CHR,'z',30)}
 /* mâchoire mobile, pivot dans la branche fixe */const J=G0(),R=(G,x,y,a)=>{G.position.set(0,y,-x);G.rotation.x=a};let th=0;
 {let a=0,b=1;for(let i=0;i<40;i++){const t=(a+b)/2,y=BY-BX*Math.sin(t)-BY*Math.cos(t);-y<o?a=t:b=t}th=a}
 R(J,BX,BY,th);X.add(J);const jl=q=>q.map(a=>[a[0]-BX,a[1]-BY]);
 P(J,jl([...dents([[0,0],[6,-2.2],[14,-3.6],[26,-4]],-1),[31,-3.2],[37,-1.5],[46,-1.4],[54,-4],[56,18],[69,18],[72,-8],...arc([[80,-15],[81,-24],[75,-31],[66,-32.5],[56,-28.5],[46,-22.5],[34,-18.4],[20,-15.8],[8,-14],[1,-12.4],[-2.6,-9],[-3,-3.6],[-1.8,-.4]])]),11,FORGE,1);
 /* branche mobile : articulée sur la mâchoire, revient vers la branche fixe une fois serrée */const L=G0(),ll=q=>q.map(a=>[a[0]-AX,a[1]-AY]);R(L,AX-BX,AY-BY,-th*1.22);J.add(L);
 gout(L,ll([[64,-29],[72,-32],[84,-30],[98,-24],[115,-19],[143,-15.6],[170,-14.2],[203,-13.6]]),ll([[64,-16],[70,-11],[78,-8.4],[92,-3],[105,.8],[118,1],[132,-.8],[150,-2],[203,-3.4]]),64-AX,203-AX,7.2,CHR);
 rivet(L,0,0,4.6,7.2);rivet(L,97-AX,-7.5-AY,3.6,7.2);rivet(L,124-AX,-6.4-AY,1.7,7.2);
 /* levier de déblocage, bout gainé jaune */P(L,ll([[120,-10],[190,-10],[190,-4.6],[150,-5.4],[120,-5]]),4,ACI,.4);{const c=G0();passe(c,[[0,5,3.6,5],[2,5.6,4.6,5],[26,5.6,4.8,5],[33,5.2,4.2,3.6],[37,3.6,2.8,2.6]],JAUNE,28,50);c.rotation.x=-PI/2+.07;c.position.set(0,-7.4-AY,-(183-AX));L.add(c)}
 /* biellette, de la branche mobile à la vis */g.updateMatrixWorld(true);const a=X.worldToLocal(L.localToWorld(V(0,-7.5-AY,-(97-AX)))),b=V(0,18.5,-176),d=b.clone().sub(a),bi=box(X,-2.6,2.6,-3.2,3.2,0,d.length(),ACI);bi.position.copy(a).addScaledVector(d,.5);bi.quaternion.setFromUnitVectors(V(0,0,1),d.normalize());
 return g}
/* marbre granit 630 × 400 × 100, dessus à y = 0, centré */
function marbre(L=630,l=400){const g=G0();let m=GRAN;try{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#565b57';x.fillRect(0,0,256,256);let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<5200;i++){x.fillStyle=['#434845','#666c68','#4b504d','#7b817c'][i%4];x.fillRect(r()*256,r()*256,1+r()*1.6,1+r()*1.6)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,2);m=new THREE.MeshPhongMaterial({map:t,shininess:35,specular:0x222222})}catch(e){}add(g,new THREE.BoxGeometry(L,100,l),m,[0,-50,0]);return g}
/* équerre à chapeau : 150 × 100 (photo de Pep), 300 × 200 et 400 × 265 (tailles du commerce, sections estimées) ; angle à l'origine, lame vers + y, chapeau vers + x */
/* casse-coin : dégagement rond dans l'angle intérieur, pour passer sur une bavure ou un cordon. Rayon estimé */
const casse=(x,y,r)=>{const q=[];for(let i=0;i<=20;i++){const t=-PI*1.5*i/20;q.push([x+r*Math.cos(t),y+r*Math.sin(t)])}return q};
function equerre(H=150){const [L,l,e,r,c]={150:[100,20,5,3,11],300:[200,30,7,4,14],400:[265,35,8,4,16]}[H],g=G0();ext(g,[[0,0],[L,0],[L,l],...casse(l,l,r),[l,H],[0,H]],e,INOX,{b:.3});box(g,0,L+8,0,e,-c,c,INOX);return g}
/* équerre simple rectifiée 100 × 70, rainure de dégagement dans l'angle */
function equerreSimple(){const g=G0();ext(g,[[0,0],[70,0],[70,15],...casse(15,15,2.5),[15,100],[0,100]],5,INOX,{b:.3});return g}
/* rapporteur d'angles BETA 1676, taille 150 : A 165, L1 120. Pivot à l'origine, règle vers + x, à plat dans (x, y). a = angle affiché */
function rapporteur(a=0){const g=G0(),R=60,c=[];for(let i=0;i<=40;i++){const t=PI/2+PI*i/40;c.push([R*Math.cos(t),R*Math.sin(t)])}const tr=[];for(let i=0;i<=36;i++){const t=PI*1.5-.24-(PI-.48)*i/36;tr.push([46*Math.cos(t),46*Math.sin(t)])}tr.push([-8,42],[-8,-42]);ext(g,[...c,[9,-R],[9,R]].map(p=>p),2,INOX,{trous:[tr]});
 for(let i=0;i<=36;i++){const t=PI/2+PI*i/36,l=i%2?5:9,m=new THREE.Mesh(new THREE.BoxGeometry(l,.5,.3),ENCRE);m.position.set((R-l/2-1)*Math.cos(t),(R-l/2-1)*Math.sin(t),1.2);m.rotation.z=t;g.add(m)}
 const r=G0();r.position.z=2.2;r.rotation.z=a;ext(r,[[-55,0],[-48,3],[-40,3],[-37,7],[-24,7],[-20,7.5],[165,7.5],[165,-7.5],[-20,-7.5],[-24,-7],[-37,-7],[-40,-3],[-48,-3]],2,INOX);g.add(r);const k=cyl(g,7,7,[0,0,6.5],NOIR,'z',26);g.regle=r;return g}
/* trusquin plat inox 250, règle de 40. Repère : dessus de la pièce à z = 0, arête trempée du bout sur y = 0, règle vers − y ; le coulisseau descend sous le dessus de la pièce (4,6 mm) et bute contre le chant. d = cote réglée : le coulisseau s'appuie sur le chant, à y = − d */
function trusquin(d=50){const g=G0(),rg=G0(),co=G0();g.add(rg,co);
 ext(rg,[[-20,-18],[20,-18],[20,-286],[-20,-286]],2,INOX,{trous:[[[-1,-25],[7,-25],[7,-262],[-1,-262]]]}).position.z=4;const bl=ext(rg,[[0,0],[-19,2.9],[-19,5.15],[0,5.15]],40,ACI);bl.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0,1,0),V(0,0,1),V(1,0,0)));
 for(let i=20;i<=250;i+=5){const l=i%10?4:7,m=new THREE.Mesh(new THREE.BoxGeometry(l,.45,.2),ENCRE);m.position.set(-20+l/2,-i,5.1);rg.add(m)}
 ext(co,[[-27,0],[27,0],[27,-61],[-27,-61]],7.4,INOX,{b:.6}).position.z=-.9;[-1,1].forEach(s=>box(co,s*23.7-3.2,s*23.7+3.2,-61,0,2.8,5.2,INOX));cyl(co,3.4,8,[3,-26,5],ACI,'z',16);cyl(co,12,10,[3,-26,12],NOIR,'z',14);cyl(co,10,1.5,[3,-26,17.5],GOMME,'z',26);
 g.regler=v=>{co.position.y=-v-.2};g.regler(d);return g}
/* pointe à tracer droite 150 × Ø 6, moletée au milieu (cotes courantes, sans photo) : pointe à l'origine, corps vers + y */
function pointeTracer(){const g=G0();tour(g,[[0,0],[.25,.6],[1.6,16],[2,22],[2,46],[3,49]],ACI,20,40);tour(g,[[3,49],[3.4,50],[3.4,122],[3,123]],NOIR,12,20);tour(g,[[3,123],[3,145],[2.2,150],[0,150]],ACI,20,40);return g}
/* pointeau 120 × Ø 10 : pointe à l'origine, corps vers + y */
function pointeau(){const g=G0();tour(g,[[0,0],[2,3.4],[2.6,5],[4.6,34],[5,36]],ACI,24);tour(g,[[5,36],[5.3,38],[5.3,104],[5,106]],NOIR,10,20);tour(g,[[5,106],[4.6,117],[3.4,120],[0,120]],ACI,24);return g}
/* maillet en bois : frappe à l'origine vers − y, manche vers + z. Tête Ø 80 × 130 estimée */
function maillet(){const g=G0();tour(g,[[0,0],[36,0],[40,4],[42,65],[40,126],[36,130],[0,130]],HETRE,40,45);const h=G0();passe(h,[[-46,11,11],[60,11.5,11.5],[160,14,14],[270,15.5,15.5],[290,12,12]],HICK,28,60);h.rotation.x=PI/2;h.position.y=65;g.add(h);return g}
/* graduations : une plaque transparente encrée, posée à plat (dessus vers + y), zéro à x = 0. Traits au millimètre, chiffres en centimètres.
   Traits sur les deux rives, chiffres au milieu ; t = 'met' : dizaines en rouge. bout = longueur sans trait après le dernier. Une image par tranche de 100 mm, gardée */
const GRAD={};
function gradue(L,w,t='reg',bout=0){const G=G0(),K=10.24,F='"Arial Narrow",Arial,sans-serif';for(let d=0;d*100<L-.01;d++){const l=Math.min(100,L-d*100),fin=(d+1)*100>=L-.01,e0=l+(fin?bout:0),c0=t+w+'_'+d+(fin?'_'+l+'_'+bout:'');let m=GRAD[c0];
 if(!m){const c=document.createElement('canvas');c.width=Math.round(e0*K);c.height=Math.round(w*K);const x=c.getContext('2d'),H=c.height;x.textAlign='center';x.textBaseline='middle';
  for(let i=0;i<=l+.01;i++){const h=(i%10?i%5?.15:.22:.32)*w,e=(i%10?.24:.36)*K,X=i*K-e/2;x.fillStyle='#0c1013';const a=t==='met'?1:.86,b=t==='met'?(i%10?.8:.7):.86;x.fillRect(X,H-h*a*K,e,h*a*K);x.fillRect(X,0,e,h*b*K)}
  for(let i=0;i<=10;i++){const n=d*10+i;if(!n||i*10>l+.01)continue;const z=t==='met'&&n%10===0;x.fillStyle=z?'#c01818':'#0c1013';x.font=`bold ${(z?.42:.36)*w*K}px ${F}`;x.fillText(n,i*10*K,H*.5,9.2*K)}
  const T=new THREE.CanvasTexture(c);T.anisotropy=8;T.wrapS=T.wrapT=THREE.ClampToEdgeWrapping;m=GRAD[c0]=new THREE.MeshBasicMaterial({map:T,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}
 const g=new THREE.PlaneGeometry(e0,w);g.rotateX(-PI/2);g.translate(d*100+e0/2,0,0);const o=new THREE.Mesh(g,m);o.userData.grad=1;G.add(o)}return G}
/* réglet inox gradué des deux côtés (rives et faces) : de 0 à L suivant x, dessus à y = 1. Large de 20 jusqu'à 200, de 30 au-delà (cotes courantes) */
function reglet(L=200,l=L>200?30:20){const g=G0();box(g,0,L+8,0,1,-l/2,l/2,INOX);const e=gradue(L,l,'reg',8),f=gradue(L,l,'reg',8);e.position.y=1.06;f.position.y=-.06;f.rotation.x=PI;g.add(e,f);return g}
/* mètre à ruban de 25 : crochet à x = 0 (cr = 0 : bout posé, sans crochet), ruban sorti de L + dep, boîtier estimé */
function metre(L=300,dep=14,cr=1){const g=G0(),R=M(0xf4c91e,15,0x111111);box(g,0,L+dep,.2,.9,-12.5,12.5,R);if(cr)box(g,-1.2,0,-9,1,-10,10,ACI);const e=gradue(L+dep,25,'met');e.position.y=.96;g.add(e);box(g,L+dep,L+dep+64,.2,62,-17,17,R);box(g,L+dep+10,L+dep+54,12,52,-18,18,NOIR);return g}
/* marqueur : pointe à l'origine, corps vers + y */
function feutre(){const g=G0();tour(g,[[0,0],[2.4,.6],[2.6,7],[5,8],[7,16],[7.4,18]],ENCRE,20);tour(g,[[7.4,18],[8.6,20],[8.6,108],[7.8,112],[0,112]],NOIR,26);tour(g,[[8.8,50],[8.8,92]],M(0xf2f4f5,15),26,0);return g}
/* serre-joint à vis : origine sous le patin, serrage vers + y (dessus de la pièce), dos vers − z. H = distance entre patin et mors fixe */
function serreJoint(H=40,sa=110){const g=G0();box(g,-5,5,-H-34,150,-sa-26,-sa,ACI);box(g,-9,9,-H-24,-H-4,-sa-4,14,NOIR);cyl(g,11,4,[0,-H-2,0],ACI);const y=62;box(g,-9,9,y,y+22,-sa-34,14,NOIR);cyl(g,6,110,[0,59,0],ACI,'y',18);cyl(g,12,4,[0,2,0],ACI);tour(g,[[0,114],[12,114],[14.5,122],[13,190],[15,214],[11,224],[0,224]],HETRE,20);return g}
/* cornière 50 × 50 rouge de la Bombled, avec sa poignée. Épaisseur 5 et longueur estimées d'après la photo. Angle à l'origine, longueur suivant x */
function corniere(L=400){const g=G0(),o=ext(g,[[0,0],[50,0],[50,5],[5,5],[5,50],[0,50]],L,ROUGE);o.rotation.y=PI/2;tube(g,[[-60,5,-28],[-60,36,-28],[-56,42,-28],[56,42,-28],[60,36,-28],[60,5,-28]],4,ACI,80);return g}
/* torche TIG SR17 GRIP à lamelle : électrode à l'origine, tête suivant + y, poignée à 73° de la coiffe dans g.H. Cotes : T706.tig de app.js (échelle prise sur une photo, estimée) */
function torcheTIG(){const g=G0(),BO=M(0x8a2f3f,20),BL=M(0xe6e1d4,20);cyl(g,.8,14,[0,7,0],ACI,'y',12);tour(g,[[4,5],[6.4,5.4],[7.1,8],[8.7,16],[9.6,38],[0,38]],BO,30);tour(g,[[0,38],[10.2,38.5],[10.2,46.5],[0,47]],BL,30);tour(g,[[0,47],[11.2,48],[11.2,72],[10.4,73.4],[0,73.4]],NOIR,30);tour(g,[[8.6,72],[8.6,77],[6.6,120],[4.8,163],[3.6,165],[0,165]],NOIR,26);const H=g.H=G0();H.position.y=57;g.add(H);tour(H,[[0,0],[9,0],[9,40],[13,44],[14,62],[0,62]],NOIR,28);tour(H,[[13,62],[14.4,64],[14.5,90],[13.9,104],[14.4,122],[13.9,142],[14.5,158],[13.2,165],[11.5,172],[0,172]],GOMME,28);const L=G0();L.position.set(-14,58,0);L.rotation.z=-.28;H.add(L);box(L,-1.7,-.3,-34,0,-4,4,ACI);box(L,-1.5,3.5,-4.5,4.5,-5.5,5.5,NOIR);tube(H,[[0,165,0],[0,260,0],[0,330,4]],11.5,GOMME);H.rotation.z=-73*PI/180;return g}
/* torche MAG MB EVO PRO 501 D (eau) : fil à l'origine, buse suivant + y, col de 50° (X = 150, Y = 95), poignée dans g.H. Buse Ø 16 × 76. Cotes : T706.mag de app.js ; poignée estimée */
function torcheMAG(){const g=G0();cyl(g,.5,18,[0,9,0],LAIT,'y',10);tour(g,[[8,15],[9.6,15],[10.6,19],[12.5,43],[12.5,90.4],[0,91]],CHR,30);tour(g,[[0,90],[11,91],[11,97],[0,98]],NOIR,26);const a=50*PI/180,c=[Math.sin(a),Math.cos(a)],C=[60*(1-c[1]),111+60*c[0]],P=[[0,96,0],[0,104,0]];for(let i=0;i<=8;i++)P.push([60*(1-Math.cos(a*i/8)),111+60*Math.sin(a*i/8),0]);P.push([C[0]+46*c[0],C[1]+46*c[1],0]);tube(g,P,9.5,CHR);const H=g.H=G0();H.position.set(C[0]+42*c[0],C[1]+42*c[1],0);H.rotation.z=-a;g.add(H);tour(H,[[0,-3],[11.5,-3],[15.5,6],[18.5,60],[20.5,108],[19.6,150],[16.5,189],[0,192]],NOIR,30);box(H,-22,-14,23,57,-4.5,4.5,GOMME);tour(H,[[0,182],[15,190],[15,198],[0,202]],ALU,24);tour(H,[[0,200],[16.5,203],[16.5,222],[14.5,290],[0,290]],NOIR,26);tube(H,[[0,288,0],[0,340,0],[-6,420,0]],12.5,NOIR);return g}
/* étau d'établi : dessus des mors à y = 0, serrage suivant z */
function etau(w=120,ouv=20,lm=150){const g=G0(),B=M(0x2f5f9e,30),mo=new THREE.Group(),ma=new THREE.Group();g.add(mo);mo.add(ma);ma.position.set(0,-84,138);g.mors=mo;g.manivelle=ma;/* V731 : mors mobile (z, mm) et manivelle (rotation z) animés par la page scie */[-1,1].forEach(s=>{const h=s>0?mo:g;box(h,-w/2,w/2,-18,0,Math.min(s*ouv/2,s*(ouv/2+8)),Math.max(s*ouv/2,s*(ouv/2+8)),ACI);const c=[[ouv/2+8,0],[ouv/2+26,-4],[ouv/2+34,-22],[ouv/2+34,-64],[ouv/2-0,-64],[ouv/2,-18],[ouv/2+8,-18]].map(p=>[p[0]*-s,p[1]]);const o=ext(h,c,w-4,B,{b:2,a:40});o.rotation.y=PI/2});box(g,-26,26,-104,-64,-72,72,B);passe(g,[[-150,58,58,3],[-138,58,58,3],[-128,34,34,3],[-104,34,34,3]],B,32,40);cyl(mo,11,60,[0,-84,100],ACI,'z');cyl(mo,14,18,[0,-84,136],ACI,'z');cyl(ma,5,lm,[0,0,0],ACI,'x');[-1,1].forEach(s=>add(ma,new THREE.SphereGeometry(8,16,12),ACI,[s*lm/2,0,0],0));return g}
/* main gantée qui serre un manche de rayon r (axe y) : pouce vers + y ; sg = 1 ou −1 selon la main. Avant-bras vers + x : g.viser(coude) l'oriente, coude dans le repère du parent. */
const CUIR=M(0xc9a873,4,0x080808),BLEUT=M(0x33507a,4,0x080808);
function bras(g,x,y,z){const B=G0();B.position.set(x,y,z);g.add(B);passe(B,[[-14,27,19,2.6],[8,30,22,2.6],[34,36,30,2.3],[70,41,37,2.2],[76,41,37,2.2]],CUIR,28,80);passe(B,[[62,36,32,2.2],[90,40,36,2.2],[190,46,42,2.1],[430,52,48,2]],BLEUT,28,80);B.rotation.z=-PI/2;const i=new THREE.Matrix4(),q0=B.quaternion.clone();
 g.viser=c=>{g.updateMatrix();i.copy(g.matrix).invert();B.quaternion.setFromUnitVectors(V(1,0,0),c.clone().applyMatrix4(i).sub(B.position).normalize()).multiply(q0);return g}}
const doigt=(g,P,r)=>{tube(g,P,r,CUIR,26,10);[P[0],P[P.length-1]].forEach(e=>add(g,new THREE.SphereGeometry(r,12,10),CUIR,e,0))};
function gant(r=15,sg=1){const g=G0(),k=r+9;
 for(let i=0;i<4;i++){const y=sg*(30-20*i),a0=PI*1.12,a1=i===3?-.05:-.25,P=[[-k*.35,y*.94,-k-5]];for(let j=0;j<=6;j++){const a=a0+(a1-a0)*j/6;P.push([k*Math.cos(a)*(j<2?1.08:1),y,k*Math.sin(a)])}doigt(g,P,i===3?8.4:9.6)}
 passe(g,[[-42,14,10,2.6],[-34,38,15,2.6],[0,44,17,2.7],[32,40,16,2.6],[42,20,11,2.4]],CUIR,30,80).position.set(16,0,-k-7);
 doigt(g,[[34,sg*26,-k+2],[k+10,sg*40,-6],[k+4,sg*50,10],[4,sg*52,k+3]],11);bras(g,54,0,-k-7);return g}
/* main gantée qui tient une pointe comme un crayon (axe y, bout à l'origine), doigts à la hauteur h */
function gantCrayon(h=46){const g=G0();
 doigt(g,[[44,h+40,16],[26,h+44,14],[10,h+22,12],[4,h-6,9.5]],8.8);doigt(g,[[50,h+34,-6],[28,h+26,-15],[10,h+10,-13],[3,h-2,-10.5]],9.6);doigt(g,[[46,h+26,14],[28,h+16,22],[12,h-4,14],[9,h-16,3]],8.8);
 doigt(g,[[52,h+12,16],[38,h-6,24],[22,h-22,18],[24,h-28,6]],8.6);doigt(g,[[58,h,12],[48,h-16,18],[34,h-30,14],[36,h-34,4]],8);
 {const p=passe(g,[[-44,16,10,2.5],[-30,28,18,2.5],[0,34,21,2.6],[30,30,19,2.6],[44,16,11,2.4]],CUIR,30,80);p.position.set(66,h+18,4);p.rotation.z=-.7}bras(g,92,h+2,4);return g}
/* trusquin de marbre 600 (V728) : modèle courant du commerce, cotes estimées, pas de photo de celui de l'atelier. Origine = dessous de la pointe, au contact, à hauteur 0 ;
   pied vers + x, sur le marbre (y = 0). regler(h) monte le coulisseau : la hauteur se lit au-dessus du marbre */
function trusquinMarbre(h=100,L=600){const g=G0(),co=G0(),X=98;g.add(co);
 ext(g,[[52,0],[164,0],[164,30],[148,52],[68,52],[52,34]],88,NOIR,{b:2});box(g,X,X+26,50,L+48,-6,6,INOX);[1,-1].forEach(s=>{const e=gradue(L,20,'reg');const r=G0();r.add(e);e.rotation.set(PI/2,0,0);if(s<0)e.rotation.set(-PI/2,0,0);r.rotation.z=PI/2;r.position.set(X+13,0,s*6.1);g.add(r)});box(g,X-2,X+28,L+46,L+54,-8,8,NOIR);
 box(co,X-14,X+40,-14,44,-13,13,ACI);[1,-1].forEach(s=>{const v=add(co,new THREE.PlaneGeometry(20,40),INOX,[X+13,16,s*13.2]);if(s<0)v.rotation.y=PI});cyl(co,8,16,[X+13,48,0],CHR,'x');cyl(co,7,12,[X+46,22,0],NOIR,'x');
 box(co,X-26,X-12,-3,13,-8,8,ACI);cyl(co,3.4,10,[X-19,17,0],CHR);ext(co,[[0,0],[X-12,0],[X-12,7],[14,7],[0,1.2]],8,CHR);
 g.regler=v=>{co.position.y=v};g.regler(h);return g}
/* lime plate de 200 × 20 × 5, taille croisée, manche en bois (cotes courantes, SUPPOSÉES, V764). Face qui coupe à y = 0, talon à l'origine, bout vers − z, manche vers + z */
function lime(){const g=G0();box(g,-10,10,0,5,-200,0,ACI);{const v=[];for(let z=-196;z<-6;z+=2.6)[-.08,5.08].forEach(y=>{v.push(-9.6,y,z,9.6,y,z+7,-9.6,y,z+5,9.6,y,z-1)});const h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.add(new THREE.LineSegments(h,new THREE.LineBasicMaterial({color:0x3d444a,transparent:true,opacity:.55})))}
 const m=G0();tour(m,[[0,8],[4,8],[4,14]],ACI,20);tour(m,[[4,14],[8.5,14],[8.5,27],[0,27]],CHR,28);tour(m,[[8,27],[10.5,34],[13,52],[13.6,78],[12.2,104],[13.8,120],[12,130],[6,134],[0,134.5]],HICK,32,60);m.rotation.x=PI/2;m.position.y=2.5;box(g,-3,3,1,4,0,15,ACI);g.add(m);return g}
window.OUT3D={lime,trusquinMarbre,gant,gantCrayon,burin,marteau,meuleuse,brosse,pinceEtau,marbre,equerre,equerreSimple,rapporteur,trusquin,pointeTracer,pointeau,maillet,gradue,reglet,metre,feutre,serreJoint,corniere,torcheTIG,torcheMAG,etau};
Object.keys(OUT3D).forEach(k=>{const f=OUT3D[k];OUT3D[k]=(...a)=>{const g=f(...a);g.userData.outil=k;return g}});
})();
