/* ===== Gestes manuels des films (V728, Pep, 27/12/2026 : « tout est robotisé et ça ne rend pas bien ») et deuxième vue =====
   Outils tenus par des mains gantées (lib/outils3d.js : gant, gantCrayon), coups irréguliers, reprises, allers-retours. Unités : mètres.
   Meuleuse tenue à deux mains, disque à environ 25° et balayage dans la longueur : guide Norton « apprentis du travail du métal » (ébarbage grossier).
   DEUX VUES (Pep, 27/12/2026 : « donne moi deux vues et donne aussi la possibilité de changer de place la fenêtre ») : VUE2. */
(() => {
const V = (x, y, z) => new THREE.Vector3(x, y, z), ez = u => u <= 0 ? 0 : u >= 1 ? 1 : u*u*(3 - 2*u), cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const outil = (k, ...a) => { const g = new THREE.Group(), o = OUT3D[k](...a); o.scale.setScalar(0.001); g.add(o); g.o = o; g.userData.demo = true; teinte(g); return g; };
const teinte = g => g.traverse(m => { if(!m.isMesh) return; m.castShadow = true; m.userData.demo = true; const c = m.material; if(!c.userData.l7){ c.userData.l7 = 1; if(c.color) c.color.convertSRGBToLinear(); } });
const orient = (g, y, z) => { y = y.clone().normalize(); z = z.clone().addScaledVector(y, -z.dot(y)).normalize(); g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(y.clone().cross(z), y, z)); return g; };
/* main posée sur un outil : repère de l'outil en mm ; coude donné dans le repère de la scène (mètres) */
function main(o, h, p, y, z){ h.position.set(...p); orient(h, y, z); o.add(h); return h; }
const vise = (o, h, coude) => { o.updateWorldMatrix(true, false); h.viser(coude.clone().applyMatrix4(o.matrixWorld.clone().invert())); };
/* outils avec leurs mains (droitier) */
function marteau(){ const g = outil('marteau'), h = main(g.o, OUT3D.gant(15, 1), [0, 52, 235], V(0, 0, -1), V(0, -1, 0)); teinte(g); g.coude = c => vise(g.o, h, c); return g; }
function burin(){ const g = outil('burin'), h = main(g.o, OUT3D.gant(8, 1), [0, 92, 0], V(0, 1, 0), V(0, 0, 1)); teinte(g); g.main = h; g.coude = c => vise(g.o, h, c); return g; }
function pointeau(){ const g = outil('pointeau'), h = main(g.o, OUT3D.gant(5, 1), [0, 70, 0], V(0, 1, 0), V(0, 0, 1)); teinte(g); g.main = h; g.coude = c => vise(g.o, h, c); return g; }
function meuleuse(){ const g = outil('meuleuse'), d = main(g.o, OUT3D.gant(29, -1), [0, 60, -272], V(0, 0, -1), V(0, -1, 0)), l = main(g.o, OUT3D.gant(17, -1), [92, 52, -72], V(1, 0, 0), V(0, -1, 0)); teinte(g); g.coudes = (a, b) => { vise(g.o, d, a); vise(g.o, l, b); }; return g; }
function pointe(){ const g = outil('pointeTracer'), h = OUT3D.gantCrayon(); g.o.add(h); teinte(g); g.coude = c => vise(g.o, h, c); return g; }
function trusquin(d){ const g = outil('trusquin', d), h = OUT3D.gant(15, 1); g.o.add(h); teinte(g); g.regler = v => { g.o.regler(v); h.position.set(0, -v - 61 - 46, 5); orient(h, V(0, 1, 0), V(0, 0, -1)); }; g.regler(d); g.coude = c => vise(g.o, h, c); return g; }
function feutre(){ const g = outil('feutre'), h = OUT3D.gantCrayon(52); g.o.add(h); teinte(g); g.coude = c => vise(g.o, h, c); return g; }
/* coup de marteau : on lève en ralentissant, on tombe vite, léger rebond. u de 0 à 1, rend 1 en haut et 0 au contact (à u = 0,78) */
const coup = u => u < .56 ? ez(u/.56) : u < .78 ? 1 - ((u - .56)/.22)**2 : .10*Math.sin(Math.PI*(u - .78)/.22);
/* variation propre à la main : lente, faible, toujours la même au même instant */
const trem = (t, k = 0) => .5*Math.sin(t*2.3 + k*1.7) + .3*Math.sin(t*3.7 + k*2.9) + .2*Math.sin(t*6.1 + k*.8);
/* allers-retours de la meuleuse sur [0, 1] : on avance de plus loin qu'on ne revient, on ralentit aux bouts. n = nombre d'allers */
function passes(u, n = 3){ const N = 2*n - 1, x = cl(u)*N, i = Math.min(N - 1, Math.floor(x)), f = ez(x - i), av = i >> 1, pas = 1/(n + .6), A = av*pas*.92, B = Math.min(1, A + pas*1.9), C = (av + 1)*pas*.92; return i % 2 ? B + (C - B)*f : A + (B - A)*f; }
/* étincelles : elles partent à la tangente du disque, retombent, et ne sont jamais deux fois pareilles */
function gerbe(n = 220, t = 0.0045){ const p = new Float32Array(n*3), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const o = new THREE.Points(g, new THREE.PointsMaterial({color:0xff7a12, size:t, transparent:true, opacity:.9, depthWrite:false})); o.frustumCulled = false;
  o.jet = (c, d, lat, f = 1) => { for(let i = 0; i < n; i++){ const a = Math.random()**1.4, l = .42*a*f, w = (Math.random() - .5)*.30*a; p[3*i] = c.x + d.x*l + lat.x*w; p[3*i+1] = c.y + d.y*l + lat.y*w - .22*a*a + (Math.random() - .4)*.05*a; p[3*i+2] = c.z + d.z*l + lat.z*w; } g.attributes.position.needsUpdate = true; }; return o; }
window.GESTES = {V, ez, cl, outil, orient, marteau, burin, pointeau, meuleuse, pointe, trusquin, feutre, coup, trem, passes, gerbe};

/* ---------- deuxième vue : petite fenêtre que l'on déplace au doigt ; un toucher échange les deux vues ----------
   Dessinée par le même moteur, après la vue principale (découpe d'écran) : aucun changement dans les boucles des pages.
   VUE2.montre(id, titre, œil, cible) à chaque image ; sans appel pendant 200 ms, elle se range. */
const S = {on:false}; let ctx = null, box = null, cap = null, sans = 0, titre = '', ech = false, cam = null, tenu = false;
const mem = () => { try { return window.parent.__vue2 || (window.parent.__vue2 = {}); } catch(e){ return window.__vue2 || (window.__vue2 = {}); } };
const FILM = () => { try { return !!(window.frameElement && window.frameElement.closest('#film524')); } catch(e){ return false; } };
if(FILM()) document.documentElement.classList.add('film734');   /* cartes réduites dans le film (Pep, 28/12/2026 : « L'encadré prend trop de place ») */
/* fenêtre flottante : même place d'une étape à l'autre (mémorisée en proportion de la scène), déplaçable au doigt */
const bas2 = () => FILM() ? 56 : 0;   /* dans un film, la légende garde le bas de l'image */
const pose2 = (el, stage) => { const m = mem(), g = 10, W = stage.clientWidth - el.offsetWidth - 2*g, H = stage.clientHeight - el.offsetHeight - 2*g - bas2(), x = m.x === undefined ? 0 : m.x, y = m.y === undefined ? (FILM() ? 0 : 1) : m.y;
  el.style.right = el.style.bottom = 'auto'; el.style.left = Math.round(g + x*Math.max(0, W)) + 'px'; el.style.top = Math.round(g + y*Math.max(0, H)) + 'px'; };
const taille2 = stage => Math.round(Math.max(FILM() ? 132 : 150, Math.min(stage.clientWidth*(FILM() ? .25 : .32), stage.clientHeight*(FILM() ? .46 : .55)*1.5, 400)));
/* V734 : la vue principale est décalée du côté libre, la fenêtre ne cache plus le geste. Rend le décalage de l'image (px), amené en douceur */
const dec = {x:0, y:0, t:0};
function decale(el, stage, vu2){ const W = stage.clientWidth, H = stage.clientHeight, now = performance.now(), k = 1 - Math.exp(-Math.min(.2, (now - dec.t)/1000)/.35); let x = 0, y = 0; if(FILM() && W > H) y = -.045*H;
  if(vu2 && el && el.offsetWidth){ const l = el.offsetLeft, t = el.offsetTop, w = el.offsetWidth, h = el.offsetHeight; if(W > H*.9) x = .42*(l + w/2 < W/2 ? l + w : l - W); else y += .42*(t + h/2 < H/2 ? t + h : t - H); }
  if(!dec.t){ dec.x = x; dec.y = y; } else { dec.x += (x - dec.x)*k; dec.y += (y - dec.y)*k; } dec.t = now; return [Math.round(dec.x*2)/2, Math.round(dec.y*2)/2]; }
function glisse(el, stage, tap){ let d = null; const lache = () => { d = null; el.classList.remove('pris'); };
  el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); el.setPointerCapture(e.pointerId); d = {x:e.clientX, y:e.clientY, l:el.offsetLeft, t:el.offsetTop, b:false}; });
  el.addEventListener('pointermove', e => { if(!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; if(!d.b && Math.hypot(dx, dy) < 6) return; d.b = true; el.classList.add('pris'); const W = stage.clientWidth - el.offsetWidth - 20, H = stage.clientHeight - el.offsetHeight - 20 - bas2(), m = mem(); m.x = cl((d.l + dx - 10)/Math.max(1, W)); m.y = cl((d.t + dy - 10)/Math.max(1, H)); pose2(el, stage); });
  el.addEventListener('pointerup', () => { if(d && !d.b && tap) tap(); lache(); }); el.addEventListener('pointercancel', lache); addEventListener('resize', () => pose2(el, stage)); }
function place(){ if(!box) return; const w = taille2(ctx.stage); box.style.width = w + 'px'; box.style.height = Math.round(w/1.5) + 'px'; pose2(box, ctx.stage); }
function init(c){ if(ctx || !c.renderer) return; ctx = c; cam = new THREE.PerspectiveCamera(34, 1.5, c.near || .02, c.far || 60);
  const st = document.createElement('style'); st.textContent = '#vue2{position:absolute;z-index:6;box-sizing:border-box;border:2px solid #fff;border-radius:10px;box-shadow:0 3px 14px rgba(0,0,0,.38);cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}#vue2.pris{cursor:grabbing;border-color:#e8a33d}#vue2 b{position:absolute;left:6px;bottom:5px;font:600 11px/1 system-ui,sans-serif;color:#fff;background:rgba(17,20,23,.66);padding:4px 7px;border-radius:99px;pointer-events:none}#vue2 i{position:absolute;right:6px;top:6px;width:22px;height:22px;border-radius:50%;background:rgba(17,20,23,.55) url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'white\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M12 4v16M4 12h16M12 4l-2.5 2.5M12 4l2.5 2.5M12 20l-2.5-2.5M12 20l2.5-2.5M4 12l2.5-2.5M4 12l2.5 2.5M20 12l-2.5-2.5M20 12l-2.5 2.5\'/%3E%3C/svg%3E") center/16px no-repeat;pointer-events:none}#vue2[hidden]{display:none}'; document.head.appendChild(st);
  box = document.createElement('div'); box.id = 'vue2'; box.hidden = true; box.tabIndex = 0; box.setAttribute('role', 'button'); box.innerHTML = '<b></b><i></i>'; cap = box.firstChild; ctx.stage.appendChild(box);
  glisse(box, ctx.stage, () => { ech = !ech; });
  box.addEventListener('keydown', e => { if(e.key === 'Enter'){ ech = !ech; e.preventDefault(); } }); addEventListener('resize', place); place();
  const R = ctx.renderer, r0 = R.render.bind(R); R.render = (sc, c) => { if(c !== ctx.camera || tenu || R.getRenderTarget()) return r0(sc, c);
    /* rangée après 4 images sans appel (et non 200 ms : sur un téléphone lent, la fenêtre restait vide) */
    if(S.on && ++sans > 4){ box.hidden = true; S.on = false; ech = false; }
    if(window.__enSaut && window.__enSaut()){ sc.updateMatrixWorld(); c.updateMatrixWorld(); return; }   /* film avancé à un moment choisi : calcul seul, sans dessin */
    const w = R.domElement.clientWidth, h = R.domElement.clientHeight, [dx, dy] = decale(box, ctx.stage, S.on), pos = () => { if(dx || dy) c.setViewOffset(w, h, -dx, -dy, w, h); };
    if(!S.on){ pos(); try { r0(sc, c); } finally { if(c.view && c.view.enabled) c.clearViewOffset(); } return; }
    const x = box.offsetLeft, y = h - box.offsetTop - box.offsetHeight, a = box.offsetWidth, b = box.offsetHeight, A0 = c.aspect; tenu = true; try {
      cam.aspect = ech ? w/h : a/b; cam.updateProjectionMatrix(); if(ech){ c.aspect = a/b; c.updateProjectionMatrix(); }
      if(ech){ cam.setViewOffset(w, h, -dx, -dy, w, h); r0(sc, cam); cam.clearViewOffset(); } else { pos(); r0(sc, c); if(c.view && c.view.enabled) c.clearViewOffset(); } R.setScissorTest(true); R.setViewport(x + 2, y + 2, a - 4, b - 4); R.setScissor(x + 2, y + 2, a - 4, b - 4); r0(sc, ech ? c : cam);
    } finally { R.setScissorTest(false); R.setViewport(0, 0, w, h); if(ech){ c.aspect = A0; c.updateProjectionMatrix(); } tenu = false; } }; }
S.init = init; S.montre = (t, oeil, cible, fov = 34) => { if(!ctx) return; sans = 0; if(!S.on){ S.on = true; box.hidden = false; place(); } if(t !== titre){ titre = t; cap.textContent = t; box.setAttribute('aria-label', t + ' : glisser pour déplacer, toucher pour agrandir'); } cam.fov = fov; cam.position.copy(oeil); cam.lookAt(cible); };
S.cache = () => { if(box) box.hidden = true; S.on = false; ech = false; }; S.place = place; S.glisse = glisse; S.pose = pose2; S.decale = decale; S.film = FILM; S.taille = taille2; window.VUE2 = S;
})();
