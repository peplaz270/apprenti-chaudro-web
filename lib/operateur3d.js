/* ===== Opérateur des films (V731, Pep, 27/12/2026 : « plus de réalisme sur l'humanoide qui utilise la disqueuse ») =====
   Corps : lib/operateur.json (MakeHuman, CC0 1.0), fabriqué par scripts/operateur.py : veste, pantalon, gants à manchette, chaussures, calotte.
   Ici : tenue de travail, lunette-masque, casque antibruit, os, posture et bras calculés à chaque image. Unités : mètres ; l'opérateur regarde vers + z de son repère, sol à y = 0.
   OPER.cree(lineaire) rend un groupe tout de suite (vide tant que le corps n'est pas chargé) :
   g.pose({bassin, buste, regard, mains}) ; voir la fonction. */
(() => {
const V = (x, y, z) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion(), X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
let att = null; const ici = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
const dec = (s, T) => { const b = atob(s), u = new Uint8Array(b.length); for(let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer); };
const charge = () => att || (att = fetch(ici + 'operateur.json').then(r => { if(!r.ok) throw new Error('operateur.json ' + r.status); return r.json(); }).then(d => { const g = new THREE.BufferGeometry(), p = dec(d.p, Int16Array), n = dec(d.no, Int8Array), pos = new Float32Array(p.length), no = new Float32Array(n.length), c = new Uint8Array(dec(d.c, Uint8Array)), w = dec(d.w, Uint8Array), sw = new Float32Array(w.length);
  for(let i = 0; i < p.length; i++){ pos[i] = p[i]*d.k; no[i] = n[i]/127; } for(let i = 0; i < w.length; i++) sw[i] = w[i]/255;
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(no, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3, true)); g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint16Array(dec(d.j, Uint8Array)), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); g.setIndex(new THREE.BufferAttribute(dec(d.i, Uint16Array), 1));
  d.g.forEach(([k, a, b], i) => g.addGroup(a, b, i)); d.geo = g; return d; }));
/* couleurs écrites en sRVB ; lin = la page travaille en linéaire (sortie sRVB) */
const RUG = {tete:.55, calotte:.95, bleu:.93, gantL:.8, gantR:.8, chaussures:.6};
function cree(lin = true){ const G = new THREE.Group(); G.pret = false; G.pose = p => { G.attente = p; }; charge().then(d => { monte(G, d, lin); if(G.attente) G.pose(G.attente); }).catch(e => { G.err = String(e); }); return G; }
function monte(G, d, lin){
  const B = {}, os = d.os.map(([n, p, x, y, z]) => { const b = new THREE.Bone(); b.name = n; B[n] = b; b.r = V(x, y, z); return b; });
  d.os.forEach(([n, p], i) => { os[i].position.copy(os[i].r); if(p >= 0){ os[i].position.sub(os[p].r); os[p].add(os[i]); } });
  let geo = d.geo; if(lin && !d.lin){ d.lin = 1; const c = geo.attributes.color.array, k = new THREE.Color(); const f = new Float32Array(c.length); for(let i = 0; i < c.length; i += 3){ k.setRGB(c[i]/255, c[i+1]/255, c[i+2]/255).convertSRGBToLinear(); f[i] = k.r; f[i+1] = k.g; f[i+2] = k.b; } geo.setAttribute('color', new THREE.BufferAttribute(f, 3)); }
  const mats = d.g.map(([k]) => new THREE.MeshStandardMaterial({vertexColors:true, skinning:true, roughness:RUG[k] || .9, metalness:0, side:k === 'bleu' || k[0] === 'g' ? THREE.DoubleSide : THREE.FrontSide}));
  mats.forEach((m, i) => { m.onBeforeCompile = d.g[i][0] === 'bleu' ? tenue : s => { s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n if(!gl_FrontFacing) diffuseColor.rgb *= .22;'); }; });   /* envers du tissu : sombre */
  const m = new THREE.SkinnedMesh(geo, mats); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.userData.demo = true; const racine = os[0]; m.add(racine); m.updateMatrixWorld(true); m.bind(new THREE.Skeleton(os)); G.add(m); G.mesh = m; G.os = B;
  protections(B, lin);
  G.pose = p => pose(G, B, p); G.pret = true; }
/* tenue de travail dessinée sur le tissu d'après la pose de repos (m) : patte boutonnée, col, empiècement, poches de poitrine à rabat, ceinture, poches et genouillères, ourlets, surpiqûres */
function tenue(s){ s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRep; varying vec3 vNRep;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vRep = position; vNRep = normal;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vRep; varying vec3 vNRep;
float trT(float d, float e){ float w = max(fwidth(d), .0004); return 1. - smoothstep(e, e + w, abs(d)); }                       /* trait de demi-largeur e */
float reT(vec2 p, vec2 c, vec2 h){ vec2 q = abs(p - c) - h; return length(max(q, 0.)) + min(max(q.x, q.y), 0.); }           /* distance à un rectangle */
float piT(float u){ return step(.35, fract(u/.0050)); }
float grT(vec3 p){ return fract(sin(dot(floor(p), vec3(12.9898, 78.233, 37.719)))*43758.5453); }`)
  .replace('#include <color_fragment>', `#include <color_fragment>
{ vec3 p = vRep; float ax = abs(p.x), av = smoothstep(.15, .35, vNRep.z), tr = step(ax, .235)*step(.985, p.y), so = 0., pi = 0.; vec3 gris = vec3(.045, .050, .058);
  float emp = smoothstep(1.402, 1.404, p.y + .10*ax)*step(ax, .30); diffuseColor.rgb = mix(diffuseColor.rgb, gris, emp);                               /* empiècement des épaules */
  so += trT(p.y + .10*ax - 1.403, .0009)*step(ax, .30); pi += trT(p.y + .10*ax - 1.398, .0006)*piT(p.x)*step(ax, .30);
  float pat = av*tr*step(p.y, 1.475); so += pat*trT(ax - .019, .0008); pi += pat*trT(ax - .0165, .0006)*piT(p.y);                                      /* patte */
  float by = (fract((p.y - 1.03)/.082) - .5)*.082; float bo = pat*(1. - smoothstep(.0048, .0056, length(vec2(p.x, by)))); 
  float po = reT(vec2(ax, p.y), vec2(.090, 1.270), vec2(.046, .062)), ra = reT(vec2(ax, p.y), vec2(.090, 1.318), vec2(.049, .018));                       /* poches de poitrine et rabats */
  so += av*tr*max(trT(po, .0009)*step(p.y, 1.300), trT(ra, .0010)); pi += av*tr*max(trT(po + .004, .0006)*step(p.y, 1.298), trT(ra + .004, .0006))*piT(p.x + p.y);
  float cei = trT(p.y - .985, .0011); so += cei*step(ax, .235);                                                                                           /* bas de la veste */
  float ge = reT(vec2(ax, p.y), vec2(.150, .520), vec2(.046, .105))*1.; float dev = step(.012, p.z)*step(p.y, .70); float gen = dev*(1. - smoothstep(0., .0008, ge)); diffuseColor.rgb = mix(diffuseColor.rgb, gris*1.25, gen*.92);   /* genouillères */
  so += dev*trT(ge, .0009); pi += dev*trT(ge + .005, .0006)*piT(p.x + p.y);
  float cu = reT(vec2(p.z, p.y), vec2(.03, .73), vec2(.055, .080))*1., cot = step(.55, abs(vNRep.x))*step(p.y, .86)*step(.60, p.y)*step(.13, ax); so += cot*trT(cu, .0010); pi += cot*trT(cu + .004, .0006)*piT(p.z + p.y);   /* poche de cuisse */
  so += trT(p.y - .118, .0008)*step(p.y, .2);
  float gr = grT(p*vec3(900.)); diffuseColor.rgb *= .94 + .10*gr;                                                                                          /* grain de la toile */
  diffuseColor.rgb *= 1. - .62*clamp(so, 0., 1.); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.30, .34, .40), .55*clamp(pi, 0., 1.)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.16, .17, .18), bo); }
 if(!gl_FrontFacing) diffuseColor.rgb *= .22;`)
  .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n reflectedLight.directSpecular *= .15; reflectedLight.indirectSpecular *= .15;'); }   /* toile mate : pas de reflet clair dans les plis */
/* lunette-masque et casque antibruit (fiche de sécurité SSE-FSP002-03 du Pôle, meuleuse d'angle) : attachés à la tête */
function protections(B, lin){ const M = (c, r = .5, o = {}) => { const m = new THREE.MeshStandardMaterial(Object.assign({color:c, roughness:r, metalness:0}, o)); if(lin) m.color.convertSRGBToLinear(); return m; }, h = B.head, g = new THREE.Group(); h.add(g); G_protec(g, M); g.traverse(o => { if(o.isMesh){ o.userData.demo = true; o.castShadow = !o.material.transparent; } }); }
function G_protec(g, M){ g.position.copy(g.parent.r).negate();   /* repère du corps au repos */
  const noir = M(0x1c1f22, .6), mousse = M(0x24272a, .95), jupe = M(0x39414a, .75, {side:THREE.DoubleSide}), a = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
  const clair = new THREE.MeshStandardMaterial({color:0xdfeaf0, roughness:.06, metalness:0, transparent:true, opacity:.26, side:THREE.DoubleSide, depthWrite:false});
  /* écran courbe : ellipse vue de dessus ; contour arrondi, relevé au-dessus du nez */
  const E = (x, y, b, zc) => V(x, y, zc + b*Math.sqrt(Math.max(0, 1 - (x/.094)**2))), N = 96, cont = k => { const t = k/N*Math.PI*2, c = Math.cos(t), s = Math.sin(t), p = .42, x = .074*Math.sign(c)*Math.abs(c)**p; let y = 1.671 + .031*Math.sign(s)*Math.abs(s)**p; if(s < 0) y += .017*Math.exp(-((x/.017)**2)); return [x, y]; };
  const av = [], ar = []; for(let k = 0; k < N; k++){ const [x, y] = cont(k); av.push(E(x, y, .143, .045)); ar.push(E(x*1.04, 1.671 + (y - 1.671)*1.10, .104, .045)); }
  const ruban = (P, R) => { const v = [], ix = []; P.forEach((p, k) => { v.push(p.x, p.y, p.z, R[k].x, R[k].y, R[k].z); const q = (k + 1) % N; ix.push(2*k, 2*k + 1, 2*q, 2*q, 2*k + 1, 2*q + 1); }); const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); o.setIndex(ix); o.computeVertexNormals(); return o; };
  a(ruban(av, ar), jupe, 0, 0, 0); a(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(av, true), 160, .0036, 8, true), noir, 0, 0, 0); a(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ar, true), 160, .0026, 8, true), mousse, 0, 0, 0);
  { const v = [], ix = [], m = 24, n = 8; for(let i = 0; i <= m; i++){ const x = -.0735 + .147*i/m; let h = 1.702, b = 1.640; const u = Math.abs(x)/.074, d = .031*(1 - Math.max(0, 1 - u**(2/.42))**.21); h -= d; b += d + .017*Math.exp(-((x/.017)**2)); for(let j = 0; j <= n; j++){ const q = E(x, b + (h - b)*j/n, .143, .045); v.push(q.x, q.y, q.z); if(i < m && j < n){ const k = i*(n + 1) + j; ix.push(k, k + n + 1, k + 1, k + 1, k + n + 1, k + n + 2); } } }
    const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); o.setIndex(ix); o.computeVertexNormals(); a(o, clair, 0, 0, 0).renderOrder = 5; }
  /* sangle élastique, de la jupe à l'arrière de la tête */
  { const v = [], ix = [], n = 48; for(let i = 0; i <= n; i++){ const t = -.62 + (Math.PI + 1.24)*i/n, x = .0935*Math.cos(t), z = .045 - .100*Math.sin(t), y = 1.671 + .012*Math.sin(Math.max(0, Math.min(Math.PI, t))); v.push(x, y - .010, z, x, y + .010, z); if(i < n) ix.push(2*i, 2*i + 1, 2*i + 2, 2*i + 2, 2*i + 1, 2*i + 3); } const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); o.setIndex(ix); o.computeVertexNormals(); a(o, M(0x24272a, .95, {side:THREE.DoubleSide}), 0, 0, 0); }
  /* casque antibruit */
  [-1, 1].forEach(k => { const c = new THREE.SphereGeometry(1, 22, 16); const o = a(c, M(0xa86a16, .5), k*.104, 1.655, .045); o.scale.set(.018, .038, .029); const j = new THREE.CylinderGeometry(1, 1, 1, 24); j.rotateZ(Math.PI/2); const q = a(j, mousse, k*.092, 1.655, .045); q.scale.set(.016, .036, .028); });
  { const t = new THREE.TorusGeometry(.104, .0035, 8, 40, Math.PI); const m = a(t, noir, 0, 1.690, .052); m.scale.set(.96, .93, 1.9); } }
/* ---------- posture ----------
   p = {lieu:V (sol, sous le bassin), cap (rad, 0 = regard vers + z du parent), pen (buste penché, rad), tor (buste tourné), bas (genoux : bassin descendu, m), pieds:{L:[x, z, cap], R:[…]} dans le repère du corps,
        regard:V, mains:{L|R:{c, ax, n, f, r, coude}}} : c = point de l'axe tenu, ax = sens de l'axe, n = de la paume vers l'objet, f = du poignet vers les doigts, r = rayon tenu, coude = côté où part le coude.
   Tout vecteur de main est donné dans le repère du parent de G (mètres). */
const base = (x, y) => { x = x.clone().normalize(); y = y.clone().addScaledVector(x, -y.dot(x)).normalize(); return new THREE.Matrix4().makeBasis(x, y, x.clone().cross(y)); };
const tourne = (x0, y0, x1, y1) => Q().setFromRotationMatrix(base(x1, y1).multiply(base(x0, y0).transpose()));
const met = (b, W, q) => { W[b.name] = q; const p = b.parent && b.parent.isBone ? W[b.parent.name] || (W[b.parent.name] = Q()) : null; b.quaternion.copy(p ? p.clone().invert().multiply(q) : q); };
const torsion = (q, ax) => { const d = q.x*ax.x + q.y*ax.y + q.z*ax.z, t = new THREE.Quaternion(ax.x*d, ax.y*d, ax.z*d, q.w); if(t.w < 0) t.set(-t.x, -t.y, -t.z, -t.w); return t.lengthSq() < 1e-9 ? Q() : t.normalize(); };
const part = (q, k) => Q().slerp(q, k);
/* deux os : articulation donnée par la longueur, côté du pli donné par pole. Rend [milieu, bout atteint] */
function pli(S, T, l1, l2, pole){ const d = T.clone().sub(S), L = Math.min(d.length(), (l1 + l2)*.999), u = d.normalize(), h = pole.clone().addScaledVector(u, -pole.dot(u)).normalize(), a = (l1*l1 - l2*l2 + L*L)/(2*L), b = Math.sqrt(Math.max(0, l1*l1 - a*a)); return [S.clone().addScaledVector(u, a).addScaledVector(h, b), S.clone().addScaledVector(u, L)]; }
const lieuOs = (B, W, n) => { let b = B[n], v = V(0, 0, 0), c = []; while(b && b.isBone){ c.push(b); b = b.parent; } c.reverse().forEach((o, i) => { const q = i ? W[c[i-1].name] || Q() : Q(); v.add(o.position.clone().applyQuaternion(q)); }); return v; };
function main0(B, s){ const w = B['wrist.' + s].r, k = i => B[`finger${i}-1.` + s].r, K = k(2).clone().add(k(3)).add(k(4)).add(k(5)).multiplyScalar(.25), f = K.clone().sub(w).normalize(), a = k(2).clone().sub(k(5)); a.addScaledVector(f, -a.dot(f)).normalize(); const n = s === 'L' ? f.clone().cross(a) : a.clone().cross(f); return {K:K.sub(w), f, n}; }
/* place de la main pour une prise g : [orientation, poignet] */
function placeMain(M0, g){ const qh = tourne(M0.f, M0.n, g.f, g.n), n1 = M0.n.clone().applyQuaternion(qh), f1 = M0.f.clone().applyQuaternion(qh); return [qh, g.c.clone().addScaledVector(n1, -(g.dn || g.r + .021)).addScaledVector(f1, g.df === undefined ? .010 : g.df).sub(M0.K.clone().applyQuaternion(qh))]; }
/* prise de l'écriture : crayon pincé entre le pouce et l'index, posé sur le majeur, couché dans le creux de la main ; annulaire et auriculaire repliés.
   Dans le repère de la main au repos : P = point pincé, ax = axe du crayon vers le haut, D = rotation de chaque phalange */
const PLIS = {2:[.62, .72, .30], 3:[.80, .92, .45], 4:[1.00, 1.10, .60], 5:[1.10, 1.15, .65]};
function plume(G, B, s, r){ const mem = G.plume || (G.plume = {}), cp = s + r; if(mem[cp]) return mem[cp]; const M0 = main0(B, s), r0 = B['wrist.' + s].r, J = i => [1, 2, 3].map(k => B[`finger${i}-${k}.` + s].r.clone().sub(r0)), D = {}, tr = M0.f.clone().cross(M0.n).normalize(), lat = J(2)[0].clone().sub(J(5)[0]); lat.addScaledVector(M0.f, -lat.dot(M0.f)).normalize();
  const bout = {}; for(const i of [2, 3, 4, 5]){ const j = J(i), v = [j[1].clone().sub(j[0]), j[2].clone().sub(j[1])]; v.push(v[1].clone().multiplyScalar(.95)); let a = 0, p = j[0].clone(), q; v.forEach((w, k) => { a += PLIS[i][k]; q = Q().setFromAxisAngle(tr, a); D[`finger${i}-${k+1}.` + s] = q; p.add(w.clone().applyQuaternion(q)); }); bout[i] = {p, n:M0.n.clone().applyQuaternion(q)}; }
  const P = bout[2].p.clone().addScaledVector(bout[2].n, r + .008).addScaledVector(lat, .004), C = J(2)[0].clone().addScaledVector(lat, .024).addScaledVector(M0.n, .004), ax = C.sub(P).normalize();
  /* pouce : trois articulations amenées peu à peu contre le crayon, en face de l'index */
  const c = lat.clone().multiplyScalar(.9).addScaledVector(M0.n, .55); c.addScaledVector(ax, -c.dot(ax)).normalize(); const but = P.clone().addScaledVector(c, r + .010).addScaledVector(ax, .006), t = J(1); t.push(t[2].clone().addScaledVector(t[2].clone().sub(t[1]), .85)); const q = [Q(), Q(), Q()];
  for(let n = 0; n < 40; n++) for(let k = 2; k >= 0; k--){ const d = Q().setFromUnitVectors(t[3].clone().sub(t[k]).normalize(), but.clone().sub(t[k]).normalize()); const e = Q().slerp(d, k ? .25 : .35); for(let m = k; m < 3; m++){ q[m].premultiply(e); t[m+1].sub(t[k]).applyQuaternion(e).add(t[k]); } }
  q.forEach((x, k) => { D[`finger1-${k+1}.` + s] = x; }); return mem[cp] = {P, ax, D, f:M0.f}; }
/* tôle pincée par un bord (Pep, 29/12/2026 : « L'opérateur doit pincer la tole avec ces mains ») : quatre doigts presque tendus dessous, leurs pulpes sur un même plan, pouce dessus en face
   de l'index et du majeur. Rend la même chose que plume : P = milieu de l'épaisseur, ax = de la face du dessous vers celle du dessus, f = sens des bouts de doigts. r = demi-épaisseur */
/* bille : le pouce vient juste en face de l'index, pour tenir une boule ou un bord étroit ; bille = 2 : cornière (Pep, 30/12/2026, 13 h 57), pouce dans le coin du L, index sur une aile, majeur sur l'autre ;
   P = arête extérieure du L, ax = de l'arête vers l'intérieur, r = épaisseur ; l'annulaire et l'auriculaire restent ouverts */
function pinceTole(G, B, s, r, plis = 1, bille = 0){ const mem = G.plume || (G.plume = {}), cp = s + 'p' + r + '/' + plis + (bille ? 'b' + bille : ''); if(mem[cp]) return mem[cp]; const M0 = main0(B, s), r0 = B['wrist.' + s].r, J = i => [1, 2, 3].map(k => B[`finger${i}-${k}.` + s].r.clone().sub(r0)), D = {}, tr = M0.f.clone().cross(M0.n).normalize(), lat = J(2)[0].clone().sub(J(5)[0]); lat.addScaledVector(M0.f, -lat.dot(M0.f)).normalize();
  const A = [.72, .58, .22].map(x => x*plis), S = A[0] + A[1] + A[2], N = M0.n.clone().applyAxisAngle(tr, S), F = M0.f.clone().applyAxisAngle(tr, S), bout = (i, x) => { const j = J(i), v = [j[1].clone().sub(j[0]), j[2].clone().sub(j[1])]; v.push(v[1].clone().multiplyScalar(.80)); let a = 0; const p = j[0].clone(), q = v.map((w, k) => { a += k ? A[k] : x; const e = Q().setFromAxisAngle(tr, a); p.add(w.clone().applyQuaternion(e)); return e; }); return {p, q, h:p.dot(N)}; };
  const i2 = bout(2, A[0]), H = i2.h, P2 = {2:i2}; for(const i of [3, 4, 5]){ let a = .1, b = 1.3; for(let n = 0; n < 24; n++){ const m = (a + b)/2; if(bout(i, m).h < H - (bille === 2 && i > 3 ? .009*(i - 3) : 0)) a = m; else b = m; } P2[i] = bout(i, (a + b)/2); }
  for(const i of [2, 3, 4, 5]) P2[i].q.forEach((q, k) => { D[`finger${i}-${k+1}.` + s] = q; });
  const L2 = bille === 2 ? P2[2].p.distanceTo(P2[3].p)/2 : 0, P = bille === 2 ? P2[2].p.clone().lerp(P2[3].p, .5).addScaledVector(N, .0158 - L2) : P2[2].p.clone().lerp(P2[3].p, bille ? .12 : .35).addScaledVector(N, r + .0112), but = P.clone().addScaledVector(N, bille === 2 ? r*1.414 + .0045 : r + .0028).addScaledVector(F, bille ? 0 : -.008), t = J(1); t.push(t[2].clone().addScaledVector(t[2].clone().sub(t[1]), .85)); const q = [Q(), Q(), Q()];
  for(let n = 0; n < 60; n++) for(let k = 2; k >= 0; k--){ const d = Q().setFromUnitVectors(t[3].clone().sub(t[k]).normalize(), but.clone().sub(t[k]).normalize()), e = Q().slerp(d, k ? .25 : .35); for(let m = k; m < 3; m++){ q[m].premultiply(e); t[m+1].sub(t[k]).applyQuaternion(e).add(t[k]); } }
  q.forEach((x, k) => { D[`finger1-${k+1}.` + s] = x; }); return G.ecart = t[3].distanceTo(but) /* pouce à la tôle */, mem[cp] = {P, ax:N, D, f:F}; }
/* main posée sur une barre : la paume s'approche jusqu'à toucher, puis chaque phalange se ferme jusqu'à toucher. Le contact est cherché avec les points du gant
   lui-même (pas avec un doigt supposé rond), donc rien n'entre dans la barre. g.forme = {cle, sd(x, y) : distance au contour, < 0 dedans}, g.u et g.v = axes x et y
   du contour, g.recul = main écartée (m), g.ferme = de 0 (ouverte) à 1 (fermée) */
const JEU = .0006, tourneAxe = (ax, a) => Q().setFromAxisAngle(ax, a);
function serre(G, B, s, g){ const M0 = main0(B, s), qi = tourne(g.f, g.n, M0.f, M0.n), h = v => v.clone().applyQuaternion(qi).normalize(), ax = h(g.ax), u = h(g.u), v = h(g.v), mem = G.serre || (G.serre = {}), cle = s + g.forme.cle + (g.df || 0).toFixed(3) + [ax, u, v].map(x => x.toArray().map(y => (Math.round(y*250)/250 + 0).toFixed(3))).join();
  let A = mem[cle]; if(A) return A;
  const {K, n, f} = M0, r0 = B['wrist.' + s].r, J = [0, 1, 2, 3, 4, 5].map(i => i && [1, 2, 3].map(k => B[`finger${i}-${k}.` + s].r.clone().sub(r0))), pli0 = f.clone().cross(n).normalize(), travers = f.clone().addScaledVector(ax, -f.dot(ax)).normalize(), cote = J[2][0].clone().sub(J[5][0]).normalize(), pouce = n.clone().cross(travers).normalize();
  const base1 = Q().setFromUnitVectors(J[1][1].clone().sub(J[1][0]).normalize(), n.clone().multiplyScalar(.75).addScaledVector(cote, .45).addScaledVector(travers, -.55).normalize());
  /* angles cumulés d'un doigt → rotation de ses trois phalanges */
  /* V764 : doigts rapprochés (la main du modèle est au repos doigts écartés en éventail) */
  const serreD = [0, 0, 2, 3, 4, 5].map(i => { if(!i) return Q(); const d = J[i][1].clone().sub(J[i][0]).normalize(); return Q().setFromUnitVectors(d, d.clone().addScaledVector(cote, -.70*d.dot(cote)).normalize()); });
  const phal = (i, x) => { let a = 0; return x.map(y => { a += y; return i === 1 ? tourneAxe(pouce, a).multiply(base1) : tourneAxe(pli0, a).multiply(serreD[i]); }); };
  /* points du gant : [paume, pouce, index, majeur, annulaire, auriculaire], avec leurs poids par phalange */
  const at = G.mesh.geometry.attributes, os = G.mesh.skeleton.bones.map(b => b.name), P = at.position, W = at.skinWeight.array, I = at.skinIndex.array, pts = [[], [], [], [], [], []];
  for(let i = 0; i < P.count; i++){ const w = [0, 0, 0, 0]; let q = 0, d = 0; for(let j = 0; j < 4; j++){ const p = W[i*4+j], m = p ? os[I[i*4+j]] : ''; if(!m.endsWith('.' + s)) continue; const e = /^finger(\d)-(\d)/.exec(m); if(e){ q = +e[1]; w[+e[2]] += p; } else { w[0] += p; if(m.startsWith('wrist')) d += p; } }
    if(q || d > .3) pts[q].push([V(P.getX(i), P.getY(i), P.getZ(i)).sub(r0), w]); }
  let dn = 0; const c = V(0, 0, 0), t = V(0, 0, 0), e = V(0, 0, 0), place = () => c.copy(K).addScaledVector(n, dn).addScaledVector(f, -(g.df === undefined ? .010 : g.df));
  const jeu = (i, x) => { const j = J[i], q = i && phal(i, x), o = i && [j[0]]; if(i) for(let k = 1; k < 3; k++) o[k] = j[k].clone().sub(j[k-1]).applyQuaternion(q[k-1]).add(o[k-1]); let m = 1;
    for(const [p, w] of pts[i]){ t.copy(p).multiplyScalar(w[0]); if(i) for(let k = 0; k < 3; k++) if(w[k+1]) t.addScaledVector(e.copy(p).sub(j[k]).applyQuaternion(q[k]).add(o[k]), w[k+1]); t.sub(c); const d = g.forme.sd(t.dot(u), t.dot(v), t.dot(ax)); if(d < m) m = d; } return m; };
  const MIN = [0, [-1.0, -.1, -.1], ...[2, 3, 4, 5].map(() => [-.50, 0, 0])], MAX = [0, [1.1, .7, .8], ...[2, 3, 4, 5].map(() => [1.2, 1.5, 1.0])];
  place(); while(dn < .15 && (jeu(0) < 3*JEU || [1, 2, 3, 4, 5].some(i => jeu(i, MIN[i]) < JEU))){ dn += .001; place(); }
  const ferme = () => MIN.map((m, i) => { if(!i) return 0; const x = m.slice(); for(let k = 0; k < 3; k++) for(let d = .10; d > .005; d /= 2) while(x[k] + d <= MAX[i][k]){ x[k] += d; if(jeu(i, x) < JEU){ x[k] -= d; break; } } return x; });
  /* peau entre deux doigts : ces points suivent les deux doigts à la fois. On les vérifie tous ensemble, main fermée, et la paume recule du peu qui manque */
  const mix = []; for(let i = 0; i < P.count; i++){ const l = [], z = new Set(); let w0 = 0; for(let j = 0; j < 4; j++){ const p = W[i*4+j], m = p ? os[I[i*4+j]] : ''; if(!m.endsWith('.' + s)) continue; const e = /^finger(\d)-(\d)/.exec(m); if(e){ l.push([+e[1], +e[2] - 1, p]); z.add(e[1]); } else w0 += p; } if(z.size > 1) mix.push([V(P.getX(i), P.getY(i), P.getZ(i)).sub(r0), w0, l]); }
  const jeuMix = x => { const q = [0], o = [0]; for(let i = 1; i <= 5; i++){ q[i] = phal(i, x[i]); o[i] = [J[i][0]]; for(let k = 1; k < 3; k++) o[i][k] = J[i][k].clone().sub(J[i][k-1]).applyQuaternion(q[i][k-1]).add(o[i][k-1]); } let m = 1;
    for(const [p, w, l] of mix){ t.copy(p).multiplyScalar(w); for(const [i, k, z] of l) t.addScaledVector(e.copy(p).sub(J[i][k]).applyQuaternion(q[i][k]).add(o[i][k]), z); t.sub(c); m = Math.min(m, g.forme.sd(t.dot(u), t.dot(v), t.dot(ax))); } return m; };
  let clos = ferme(); for(let i = 0; i < 6; i++){ const m = jeuMix(clos); if(m >= 0) break; dn += JEU - m; place(); clos = ferme(); }
  /* V764 (Pep : « les doigts de l'opérateur partent en vrille ») : main ouverte = main détendue, doigts un peu pliés, jamais retournés en arrière ; près d'un objet large elle s'ouvre juste ce qu'il faut */
  const DET = [0, [-.25, .10, .15], [.20, .28, .16], [.26, .34, .20], [.32, .40, .24], [.38, .44, .28]], OUV = MIN.map((m, i) => i ? m.map((x, j) => Math.min(DET[i][j], x + (clos[i][j] - x)*.62)) : 0);
  /* fermeture dans l'ordre où elle a été contrôlée : la base du doigt part la première, le bout finit (toutes ensemble, le bout traversait l'angle du tube carré) */
  const suite = (i, k) => clos[i].map((x, j) => OUV[i][j] + (x - OUV[i][j])*Math.max(0, Math.min(1, (k - .2*j)/.6)));
  A = mem[cle] = {dn, MIN, clos, D:k => { const D = {}; for(let i = 1; i <= 5; i++) phal(i, suite(i, k)).forEach((q, j) => { D[`finger${i}-${j+1}.` + s] = q; }); return D; }};
  return A; }
/* doigts refermés sur un cylindre : chaque phalange suit la surface. Calcul dans le repère de la main au repos, gardé d'une image à l'autre */
function doigts(G, B, s, g){ if(g.forme) return serre(G, B, s, g).D(g.ferme === undefined ? 1 : g.ferme); if(g.plume) return (g.plume === 2 ? pinceTole : plume)(G, B, s, g.r, g.plis, g.bille).D; const M0 = main0(B, s), [qh, wr] = placeMain(M0, g), m = g, cle = [m.r, ...[m.ax, m.n, m.f].map(v => v.clone().applyQuaternion(qh.clone().invert()).toArray().map(x => x.toFixed(2)))].join(), mem = G.doigts || (G.doigts = {L:{}, R:{}}); let D = mem[s][cle];
  if(!D){ D = {}; const iq = qh.clone().invert(), ax = m.ax.clone().normalize().applyQuaternion(iq), c = m.c.clone().sub(wr).applyQuaternion(iq), f = m.f.clone().normalize().applyQuaternion(iq), n = m.n.clone().normalize().applyQuaternion(iq), r0 = B['wrist.' + s].r;
    const rad = p => { const v = p.clone().sub(c); return v.addScaledVector(ax, -v.dot(ax)); };
    for(let i = 1; i <= 5; i++){ const j = [1, 2, 3].map(k => B[`finger${i}-${k}.` + s].r.clone().sub(r0)), P = j[0].clone(), R = m.r + (i === 1 ? .014 : .0115); let sg = 0;
      for(let k = 0; k < 3; k++){ const v0 = k < 2 ? j[k+1].clone().sub(j[k]) : j[2].clone().sub(j[1]).multiplyScalar(.85), L = v0.length(), d0 = v0.clone().normalize(), rh = rad(P).normalize(), ta = ax.clone().cross(rh); if(!sg) sg = Math.sign(ta.dot(i === 1 ? n.clone().addScaledVector(f, .25) : f.clone().addScaledVector(n, .4))) || 1; ta.multiplyScalar(sg);
        const der = i === 1 ? .55*(ax.dot(d0) < 0 ? -1 : 1) : .55*f.dot(ax)*(k ? .5 : 1), E = P.clone().addScaledVector(ta.addScaledVector(ax, der).normalize(), L), re = rad(E), l = re.length(); if(l < R || l > R + .002) E.addScaledVector(re.normalize(), R - l);
        const d = E.sub(P).normalize(); if(i === 1 && k === 0) d.lerp(d0, .55).normalize(); const q = Q().setFromUnitVectors(d0, d); D[`finger${i}-${k+1}.` + s] = q; P.addScaledVector(d, L); } }
    if(Object.keys(mem[s]).length > 40) mem[s] = {}; mem[s][cle] = D; }
  return D; }
/* mécanique du corps : le buste, le bassin, les genoux et les coudes suivent les mains avec un peu de retard et se posent en douceur (masse, ressort, frein), le poids passe
   d'un pied à l'autre, la respiration soulève le buste. Les mains, elles, restent exactement sur l'outil. p.vie = temps du geste en s ; saut dans le film = pose directe. */
const NEUTRE = [0, 1.06, .44];
function vie(G, p){ const t = p.vie, m = p.mains || {}, iG = Q().setFromAxisAngle(Y, -(p.cap || 0)), lo = v => v.clone().sub(p.lieu).applyQuaternion(iG), cl = (x, a) => Math.max(-a, Math.min(a, x)), cb = g => g.B ? g.c.clone().lerp(g.B.c, .75) : g.c /* le corps part vers le but avant la main */, L = m.L && lo(cb(m.L)), R = m.R && lo(cb(m.R)), h = L && R ? L.clone().add(R).multiplyScalar(.5) : L || R || V(...NEUTRE);
  const x = cl(h.x - NEUTRE[0], .35), y = cl(h.y - NEUTRE[1], .30), z = cl(h.z - NEUTRE[2], .30), e = L && R ? cl(L.y - R.y, .30) : 0, dv = L && R ? cl(L.z - R.z, .40) : 0, si = (T, f = 0) => Math.sin(2*Math.PI*t/T + f);
  const but = {pen:(p.pen || 0) + .30*z - .28*y, tor:(p.tor || 0) + .55*x - .55*dv, inc:(p.inc || 0) - .22*x + .28*e, dx:(p.dx || 0) + .30*x, dz:(p.dz || 0) + .22*z, bas:(p.bas || 0) + .10*Math.max(0, -y) + .05*Math.abs(x), lx:p.lieu.x, lz:p.lieu.z, ox:p.regard.x, oy:p.regard.y, oz:p.regard.z};
  for(const s of ['L', 'R']){ const c = m[s] && m[s].coude || V(0, -1, 0); but['c' + s + 'x'] = c.x; but['c' + s + 'y'] = c.y; but['c' + s + 'z'] = c.z; }
  const E = G.vie, dt = E ? t - E.t : 9; if(!E || dt < 0 || dt > .30) G.vie = {t, v:Object.assign({}, but), d:{}};
  else { const n = Math.max(1, Math.ceil(dt/.01)), k = dt/n; for(const q in but){ const w = q[0] === 'o' ? 11 : q[0] === 'c' ? 9 : 8, f = q[0] === 'o' ? 1 : .78; let v = E.v[q], d = E.d[q] || 0; for(let i = 0; i < n; i++){ d += (w*w*(but[q] - v) - 2*f*w*d)*k; v += d*k; } E.v[q] = v; E.d[q] = d; } E.t = t; }
  const o = G.vie.v, r = Object.assign({}, p, {pen:o.pen + .007*si(3.7), tor:o.tor + .010*si(6.1, 1), inc:o.inc + .010*si(7.3, 2), dx:o.dx + .012*si(7.3), dz:o.dz + .005*si(5.2, .5), bas:o.bas + .003*si(3.7, 1.6), lieu:V(o.lx, p.lieu.y, o.lz), regard:V(o.ox, o.oy, o.oz), souffle:si(3.7), mains:{}});
  /* pieds plantés au sol ; quand le corps s'éloigne de plus de 5 cm, un pied à la fois se lève, avance et se repose (ils glissaient) */
  if(p.pieds){ const A = Q().setFromAxisAngle(Y, p.cap || 0), F = G.vie.f || (G.vie.f = {}); r.pieds = {};
    for(const s of ['L', 'R']){ const [a, b, c] = p.pieds[s], w = V(a, 0, b).applyQuaternion(A).add(p.lieu), g = F[s] || (F[s] = {p:w.clone(), c, k:1}), o2 = F[s === 'L' ? 'R' : 'L'];
      if(g.k >= 1 && !(o2 && o2.k < 1) && Math.hypot(w.x - g.p.x, w.z - g.p.z) + .12*Math.abs(c - g.c) > .05){ g.k = 0; g.a = g.p.clone(); g.ca = g.c; }
      if(g.k < 1){ g.k = Math.min(1, g.k + (dt > 0 && dt <= .30 ? dt : 1)/.50); const k = g.k*g.k*(3 - 2*g.k); g.p.copy(g.a).lerp(w, k); g.c = g.ca + (c - g.ca)*k; }
      const q = g.p.clone().sub(r.lieu).applyQuaternion(iG); r.pieds[s] = [q.x, q.z, g.c, g.k < 1 ? .045*Math.sin(Math.PI*g.k) : 0]; } }
  for(const s of ['L', 'R']) if(m[s]) r.mains[s] = Object.assign({}, m[s], {coude:V(o['c' + s + 'x'], o['c' + s + 'y'], o['c' + s + 'z'])}); return r; }
function pose(G, B, p){ if(p.vie !== undefined) p = vie(G, p); const W = {}, cap = p.cap || 0; G.position.copy(p.lieu); G.rotation.set(0, cap, 0); const iG = Q().setFromAxisAngle(Y, -cap), lo = v => v.clone().sub(p.lieu).applyQuaternion(iG), di = v => v.clone().applyQuaternion(iG);
  /* bassin et buste */
  const pen = p.pen || 0, tor = p.tor || 0, inc = p.inc || 0, ro = (x, y, z) => Q().setFromEuler(new THREE.Euler(x, y, z, 'YXZ')), qb = ro(pen*.35, tor*.2, inc*.3); B.root.position.copy(B.root.r).add(V(p.dx || 0, -(p.bas || 0), -.10*pen + (p.dz || 0))); met(B.root, W, qb);
  ['spine05', 'spine04', 'spine03', 'spine02', 'spine01'].forEach((n, i) => { const k = (i + 1)/5; met(B[n], W, ro(pen*(.35 + .65*k), tor*(.2 + .8*k), inc*(.3 + .7*k))); });
  /* tête : elle suit le point de contact */
  { const o = lieuOs(B, W, 'head').add(V(0, .035, .08)), d = lo(p.regard).sub(o).normalize(), y = Math.max(-.9, Math.min(.9, Math.atan2(d.x, d.z))), x = Math.max(-.5, Math.min(1.0, Math.asin(-d.y) - .10)), h = ro(x, y, 0), c = W.spine01; [['neck01', .25], ['neck02', .5], ['neck03', .75], ['head', 1]].forEach(([n, k]) => met(B[n], W, c.clone().slerp(h, k))); }
  /* jambes */
  for(const s of ['L', 'R']){ const k = s === 'L' ? 1 : -1, [x, z, c, le = 0] = (p.pieds || {})[s] || [k*.16, 0, k*.2], h = B['upperleg01.' + s], ge = B['lowerleg01.' + s], ch = B['foot.' + s], S = lieuOs(B, W, 'upperleg01.' + s), T = V(x, ch.r.y + le, z), u0 = ge.r.clone().sub(h.r), v0 = ch.r.clone().sub(ge.r), po = V(Math.sin(c)*.9 + k*.05, 0, Math.cos(c)), [K, F] = pli(S, T, u0.length(), v0.length(), po), ax0 = X, ax1 = po.clone().normalize().cross(V(0, -1, 0)).negate();
    ax1.copy(Y).cross(po).normalize(); const qc = tourne(u0, ax0, K.clone().sub(S), ax1), qj = tourne(v0, ax0, F.clone().sub(K), ax1); met(h, W, qc); met(B['upperleg02.' + s], W, qc.clone()); met(ge, W, qj); met(B['lowerleg02.' + s], W, qj.clone()); met(ch, W, ro(le*3, c - k*.18, 0)); }
  /* bras */
  G.manque = 0; for(const s of ['L', 'R']){ const k = s === 'L' ? 1 : -1, g = (p.mains || {})[s], h = B['upperarm01.' + s], co = B['lowerarm01.' + s], po = B['wrist.' + s], u0 = co.r.clone().sub(h.r), v0 = po.r.clone().sub(co.r), n0 = u0.clone().cross(v0).normalize(), M0 = main0(B, s), c = W.spine01; let qh, T, pole, m;
    if(g){ m = g; T = lo(g.c).addScaledVector(di(g.f), -.09); pole = di(g.coude || V(0, -1, 0)); }
    else { T = lieuOs(B, W, 'upperarm01.' + s).add(V(k*.10, -.50, .10)); pole = V(k*.5, 0, -1); qh = null; }
    /* l'épaule avance vers la main quand le bras se tend */
    const S0 = lieuOs(B, W, 'upperarm01.' + s), lg = u0.length() + v0.length(), av = Math.max(0, Math.min(1, (T.distanceTo(S0)/lg - .75)/.3)), cl0 = B['clavicle.' + s], dirc = B['shoulder01.' + s].r.clone().sub(cl0.r).applyQuaternion(c), vers = T.clone().sub(S0).normalize(); const qe = Q().setFromUnitVectors(dirc.clone().normalize(), dirc.clone().normalize().addScaledVector(vers, .30*av).normalize()).multiply(c); met(cl0, W, qe); met(B['shoulder01.' + s], W, qe.clone());
    const S = lieuOs(B, W, 'upperarm01.' + s); let [E, F] = pli(S, T, u0.length(), v0.length(), pole);
    /* poignée ronde : la main tourne autour, dans l'alignement de l'avant-bras (poignet jamais cassé) */
    if(g){ const suit = (g, z = 0) => { if(g.plume){ const k = (g.plume === 2 ? pinceTole : plume)(G, B, s, g.r, g.plis, g.bille), q = tourne(k.ax, k.f, di(g.ax), di(g.f)); return [q, lo(g.c).sub(k.P.clone().applyQuaternion(q))]; } let r = placeMain(M0, {c:lo(g.c), n:di(g.n), f:di(g.f), r:g.r, dn:g.forme ? serre(G, B, s, g).dn + (g.recul || 0) : g.dn, df:g.df}); if(g.libre) for(let i = 0; i < 3; i++){ const [e, b] = pli(S, r[1], u0.length(), v0.length(), pole), ax = di(g.ax).normalize(), f0 = di(g.f), pf = f0.clone().addScaledVector(ax, -f0.dot(ax)).normalize(), f1 = b.sub(e).normalize(); f1.addScaledVector(ax, -f1.dot(ax)); const w = Math.min(1, f1.length()/.35), L = G.vie && (G.vie.an || (G.vie.an = {})), cl = s + z; let an = Math.atan2(pf.clone().cross(f1).dot(ax), pf.dot(f1))*w;
      /* angle suivi d'une image à l'autre, sans saut d'un demi-tour ; gelé pendant que la main quitte la poignée */
      if(L){ if(z === 1 && L[s + 0] !== undefined) an = L[s + 0]; else { if(L[cl] !== undefined) an = L[cl] + Math.max(-.05, Math.min(.05, Math.atan2(Math.sin(an - L[cl]), Math.cos(an - L[cl])))); if(i === 2) L[cl] = an; if(z === 2 && i === 2) L[s + 0] = an; } }
      const tq = Q().setFromAxisAngle(ax, an*g.libre); r = placeMain(M0, {c:lo(g.c), n:di(g.n).applyQuaternion(tq), f:f0.applyQuaternion(tq), r:g.r, dn:g.dn, df:g.df}); } return r; };
      if(g.A){ const a = suit(g.A, 1), b = suit(g.B, 2); if(g.vo){ const v = tourne(M0.f, M0.n, di(g.vo.f), di(g.vo.n)); qh = a[0].clone().slerp(v, g.k).slerp(v.clone().slerp(b[0], g.k), g.k); } /* V764 : en passant par une main dans l'axe de l'avant-bras */ else qh = a[0].slerp(b[0], g.k); T = a[1].lerp(b[1], g.k).addScaledVector(M0.n.clone().applyQuaternion(qh), -g.l*Math.sin(Math.PI*g.k)); if(g.via) T.addScaledVector(di(g.via), Math.sin(Math.PI*g.k)); } else [qh, T] = suit(g); [E, F] = pli(S, T, u0.length(), v0.length(), pole); }
    { const q = F.distanceTo(T); if(q > G.manque){ G.manque = q; G.manqueCote = s; } } const u1 = E.clone().sub(S), v1 = F.clone().sub(E), n1 = u1.clone().cross(v1).normalize(); if(n1.lengthSq() < .5) n1.copy(n0);
    const qu = tourne(u0, n0, u1, n1), qf = tourne(v0, n0, v1, n1), t = torsion(qe.clone().invert().multiply(qu), u0.clone().normalize()), sw = qu.clone().multiply(t.clone().invert()); met(h, W, sw.clone().multiply(part(t, .55))); met(B['upperarm02.' + s], W, qu);
    if(!qh) qh = qf.clone(); const tw = torsion(qf.clone().invert().multiply(qh), v0.clone().normalize()); /* paume vers le haut pour pincer une tôle : la rotation de l'avant-bras continue du même côté au-delà d'un demi-tour, sans repartir à l'envers */
    const vn = v0.clone().normalize(), pt2 = m && (m.plume === 2 || (m.A && (m.A.plume === 2 || m.B.plume === 2))); let at = 0; if(pt2){ at = 2*Math.atan2(tw.x*vn.x + tw.y*vn.y + tw.z*vn.z, tw.w); const tg = [m, m.A, m.B].map(g => g && g.tour).find(x => x !== undefined), mil = tg === undefined ? (s === 'R' ? Math.PI/2 : -Math.PI/2) : tg; /* tour : milieu de la plage de rotation de l'avant-bras pour cette prise */ while(at < mil - Math.PI) at += 2*Math.PI; while(at > mil + Math.PI) at -= 2*Math.PI; } const pa = k => pt2 ? tourneAxe(vn, at*k) : part(tw, k);
    met(co, W, qf.clone().multiply(pa(.25))); met(B['lowerarm02.' + s], W, qf.clone().multiply(pa(.75))); met(po, W, qh);
    if(m){ const D = doigts(G, B, s, m.A || m), E2 = m.A && doigts(G, B, s, m.B); for(const n in D) met(B[n], W, qh.clone().multiply(E2 ? D[n].clone().slerp(E2[n], m.k) : D[n])); } }
}
/* prises sur la meuleuse (repère de GESTES.meuleuse : disque à l'origine, y = axe du disque, z = vers l'avant, poignée latérale côté + x), en mm */
const MEUL = {R:{c:[0, 60, -262], ax:[0, 0, 1], n:[.97, -.25, 0], f:[-.15, -.58, .80], r:29, libre:.45}, L:{c:[96, 52, -72], ax:[1, 0, 0], n:[0, -.62, .78], f:[0, .70, .62], r:17, libre:1}};
/* marteau : pouce vers la tête, on frappe vers − y ; burin : pouce vers le haut ; feutre : tenu à trois doigts */
const MART = {R:{c:[0, 52, 235], ax:[0, 0, -1], n:[-1, 0, 0], f:[0, -.80, -.60], r:15}}, BURIN = {L:{c:[0, 76, 0], ax:[0, 1, 0], r:9}}, FEUTRE = {R:{c:[0, 33, 0], ax:[0, 1, 0], r:8.6, plume:1}};
/* mains sur un outil : o = objet de l'outil (échelle mm), rep = parent de l'opérateur */
function prises(o, rep, P, coudes){ o.updateWorldMatrix(true, false); rep.updateWorldMatrix(true, false); const m = rep.matrixWorld.clone().invert().multiply(o.matrixWorld), n = new THREE.Matrix3().setFromMatrix4(m), r = {}; for(const s in P){ const g = P[s], d = a => V(...a).applyMatrix3(n).normalize(); r[s] = {c:V(...g.c).applyMatrix4(m), ax:d(g.ax), n:g.n && d(g.n), f:g.f && d(g.f), r:g.r/1000, coude:coudes[s], dn:g.dn, df:g.df, plume:g.plume, libre:g.libre}; } return r; }
/* passage d'une prise à l'autre (k de 0 à 1), la main décollant un peu en chemin ; via = détour à mi-chemin, pour contourner la pièce */
const melange = (a, b, k, l = .05, via) => { if(k <= 0) return a; if(k >= 1) return b; const r = {A:a, B:b, k, l, via}; for(const x of ['ax', 'n', 'f']) r[x] = a[x].clone().lerp(b[x], k).normalize(); r.c = a.c.clone().lerp(b.c, k).addScaledVector(r.n, -l*Math.sin(Math.PI*k)); r.r = a.r + (b.r - a.r)*k + .02*Math.sin(Math.PI*k); r.coude = (a.coude || V(0, -1, 0)).clone().lerp(b.coude || V(0, -1, 0), k); return r; };
/* les gants seuls de lib/gestes3d.js s'effacent quand l'opérateur est là */
const gants = (g, on) => g.traverse(o => { if(o.viser) o.visible = on; });
/* corps chargé d'avance : il est là dès le premier geste */
setTimeout(() => { charge().catch(() => {}); }, 600);
window.OPER = {cree, charge, prises, melange, gants, MEUL, MART, BURIN, FEUTRE};
})();
