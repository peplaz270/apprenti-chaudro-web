/* V596 : presse plieuse, mode « vraie tôle » : #fig596&k=<clé> (chargé par machine.html)
   Travail lu dans window.parent.FIG596[clé] (app.js, bloc V596) : tole (développé et plis lus dans le STEP plié), steps (programme ESA :
   pli, côté contre la butée, butée), calculs partagés window.parent.V596 (fold596, strip596, pose596).
   Tôle : chaque volet = son contour réel extrudé à l'épaisseur ; chaque pli = bande cintrée (rayon = largeur / angle, Ri à la fin).
   Pas d'opérateur (Pep, 13/12/2026 : « enlève l'opérateur 3D ») : la tôle se déplace seule entre les plis.
   Pas de dépendance au mode fig521. Contrôles : window.__fig596 (at, TOT, mailles) et scripts/col596.js. */
(function(){
  const key = (location.hash.match(/[&#]k=([\w-]+)/) || [])[1]; let J = null, V5 = null;
  try { J = window.parent.FIG596[key]; V5 = window.parent.V596; } catch(e){}
  if(!J || !V5) return;
  const T3 = THREE, D = J.tole, e = D.e, X5 = window.__p596; if(!X5) return;
  const {DIE_TOP, OPEN, camera, controls, BUT, setBut, setRam, outil, pedale} = X5;
  document.documentElement.classList.add('fig596');
  const st = document.createElement('style'); st.textContent = `
html.fig596,html.fig596 body{margin:0;height:100%;overflow:hidden}
html.fig596 header,html.fig596 aside,html.fig596 .views,html.fig596 .pan,html.fig596 #labels,html.fig596 .hint,html.fig596 #step,html.fig596 [class*="a11"]{display:none!important}
html.fig596 main{display:block!important;position:fixed!important;inset:0!important;margin:0!important;padding:0!important;grid-template-columns:none!important}
html.fig596 #stage{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;margin:0!important;border:0!important;border-radius:0!important}
html.fig596 #stage canvas{width:100%!important;height:100%!important;display:block}
#ro596{position:fixed;left:8px;top:8px;max-width:min(520px,calc(100vw - 16px));background:rgba(250,250,247,.94);padding:6px 9px;border-radius:7px;box-shadow:0 1px 3px rgba(0,0,0,.2);font:600 13px/1.35 system-ui,"Segoe UI",sans-serif;color:#15181b;pointer-events:none}
#ro596 span{display:block;font-weight:500}
#ro596 i{display:block;font-style:normal;font-weight:500;color:#8a2b12}
@media (max-width:520px){#ro596{font-size:11px}}`;
  document.head.appendChild(st);
  const ro = document.createElement('div'); ro.id = 'ro596'; ro.innerHTML = '<b></b><span></span><i></i>'; document.body.appendChild(ro);
  const roB = ro.querySelector('b'), roS = ro.querySelector('span'), roI = ro.querySelector('i');
  const f1 = v => (Math.round(v*10)/10).toLocaleString('fr-FR'), f2 = v => (Math.round(v*100)/100).toLocaleString('fr-FR');
  if(J.lt){ window.LT521 = J.lt/1000; window.LX521 = (J.dx || 0)/1000; window.LT521S = J.lts || null; window.LT521M = J.ltsM || null; } window.ST602 = J.st602 || null; window.PO607 = J.postes || null;   /* V607 : postes d'outils côte à côte */   /* V602 : longueur du poste principal, second poste en bord d'outil */
  try { outil(J.pz, J.v); } catch(err){}
  const OP = {top: DIE_TOP, V: X5.V};
  /* V767 : remise à plat (step.plat) : le pli du contre-pli est posé sur l'outil plat, bosse vers le haut ; le dessous de la tôle porte sur les deux arêtes de l'outil (± PW) */
  const PW = 0.015, plat = (al, s) => { const b = D.plis.find(p => p.face === s.face), h = (al[s.face] || 0)/2, P = V5.pose596(D, al, s.face, s.back, OP), dO = (b.inA ? 1 - D.K : D.K)*e/1000;
    const sh = 2*DIE_TOP + (PW - OP.V/2)*Math.tan(h) + e/1000/Math.cos(h);   /* pose du vé retournée autour de l'axe avant / arrière */
    P.W = new T3.Matrix4().makeTranslation(0, sh, 0).multiply(new T3.Matrix4().makeRotationZ(Math.PI)).multiply(P.W); P.tip = sh - P.yl + dO; return P; };
  const P5 = (al, i) => { const s = J.steps[i]; if(s.plat) return plat(al, s); const P = V5.pose596(D, al, s.face, s.back, OP); if(s.tx) P.W = new T3.Matrix4().makeTranslation(s.tx, 0, 0).multiply(P.W); return P; };   /* V602 : pièce au poste de l'étape */
  /* V672 : outil propre à chaque pli (J.steps[i].lts) : la presse est reconstruite avec les nouveaux segments pendant que la tôle est sortie */
  const cle672 = st => (st.lts || J.lts || []).join('+') + '|' + (st.pz || J.pz) + '|' + (st.plat ? 'plat' : J.v);   /* V767 : poinçon et dessous propres à une étape */
  let tool672 = (J.lts || []).join('+') + '|' + J.pz + '|' + J.v;
  const setTool = i => { const st = J.steps[Math.max(0, Math.min(J.steps.length - 1, i))]; if(!J.steps.some(s => s.lts || s.pz) || cle672(st) === tool672) return;
    tool672 = cle672(st); if(st.lts){ window.LT521 = st.lt/1000; window.LT521S = st.lts; } const K = X5.root.children.filter(o => o.userData.garde672); K.forEach(o => X5.root.remove(o));
    try { outil(st.pz || J.pz, st.plat ? 'plat' : J.v); } catch(err){} K.forEach(o => X5.root.add(o)); lastX.v = null; };
  const N = J.steps.length, DEV = J.steps.map(s => s.dev*Math.PI/180);

  /* ---------- tôle ---------- */
  const mat = new T3.MeshStandardMaterial({color:0xc9d3da, metalness:0.45, roughness:0.38, flatShading:true});   /* facettes : la bande du pli a le même éclairage que les volets, pas de liseré à plat (V598) */ mat.color.convertSRGBToLinear();   /* acier clair : se lit sur la matrice */
  const lineM = new T3.LineBasicMaterial({color:0x1c2a33});
  const SH = []; const PAN = D.volets.map(v => {
    const sh = new T3.Shape(); v.loops[0].forEach((q, i) => i ? sh.lineTo(q[0], q[1]) : sh.moveTo(q[0], q[1]));
    v.loops.slice(1).forEach(L => { const h = new T3.Path(); L.forEach((q, i) => i ? h.lineTo(q[0], q[1]) : h.moveTo(q[0], q[1])); sh.holes.push(h); });
    /* contour du volet sans les bords le long des lignes de pli : sinon la tôle à plat paraît rainurée (Pep, 13/12/2026 : « enlève les encoches ») */
    const onBend = q => D.plis.some(b => { const d = (q[0] - b.O[0])*b.D[0] + (q[1] - b.O[1])*b.D[1]; return Math.abs(d) < 0.02 || Math.abs(d - b.w) < 0.02; });
    const sameBend = (...R) => D.plis.some(b => [0, b.w].some(d0 => R.every(r => Math.abs((r[0] - b.O[0])*b.D[0] + (r[1] - b.O[1])*b.D[1] - d0) < 0.02)));
    const g0 = new T3.ExtrudeGeometry(sh, {depth:e, bevelEnabled:false, curveSegments:1}); g0.translate(0, 0, -e);
    /* V599 : tranches du volet le long des lignes de pli retirées (cachées dans la vraie pièce ; elles faisaient un liseré clair, « encore présents ») */
    const pa = g0.attributes.position.array, keep = []; for(let i = 0; i < pa.length; i += 9){ const V3 = [0, 3, 6].map(k => [pa[i + k], pa[i + k + 1]]);
      if(!sameBend(...V3)) for(let k = 0; k < 9; k++) keep.push(pa[i + k]); }
    const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(keep, 3)); g.computeVertexNormals(); g0.dispose();
    const m = new T3.Mesh(g, mat); m.matrixAutoUpdate = false; m.castShadow = m.receiveShadow = true; m.userData.tole596 = 1; m.userData.pan596 = 1; X5.root.add(m); SH.push(m);
    const lp = []; v.loops.forEach(L => L.forEach((p, i) => { const q = L[(i + 1) % L.length]; if(sameBend(p, q)) return; [0, -e].forEach(z => lp.push(p[0], p[1], z, q[0], q[1], z)); if(!onBend(p)) lp.push(p[0], p[1], 0, p[0], p[1], -e); }));
    const eg = new T3.BufferGeometry(); eg.setAttribute('position', new T3.Float32BufferAttribute(lp, 3));
    const ed = new T3.LineSegments(eg, lineM); ed.matrixAutoUpdate = false; ed.userData.tole596 = 1; ed.userData.line = 1; X5.root.add(ed); return {v, m, ed}; });
  const matS = mat;
  const NU = 10;
  const STR = D.plis.map(b => {   /* bande du pli : grille (u, t, z), sommets recalculés à chaque image */
    const nv = (NU + 1)*2*2, pos = new Float32Array(nv*3), id = (iu, it, iz) => (iu*2 + it)*2 + iz, I = [];
    for(let iu = 0; iu < NU; iu++){ const hd = b.X[0]*b.D[1] - b.X[1]*b.D[0], q = (a, b, c, d) => hd > 0 ? I.push(a, c, b, a, d, c) : I.push(a, b, c, a, c, d);   /* sens des faces selon le repère du pli (X, D) : direct ou indirect (V599 : le pli talon / fond était resté à l'envers) */   /* faces vers l'extérieur (V598 : elles étaient à l'envers, on voyait le dessous de la bande, 1,5 mm plus bas : « encoches ») */
      q(id(iu, 0, 0), id(iu + 1, 0, 0), id(iu + 1, 1, 0), id(iu, 1, 0)); q(id(iu, 0, 1), id(iu, 1, 1), id(iu + 1, 1, 1), id(iu + 1, 0, 1));
      q(id(iu, 0, 0), id(iu, 0, 1), id(iu + 1, 0, 1), id(iu + 1, 0, 0)); q(id(iu, 1, 0), id(iu + 1, 1, 0), id(iu + 1, 1, 1), id(iu, 1, 1)); }
    const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(pos, 3)); g.setIndex(I);
    const m = new T3.Mesh(g, matS); m.matrixAutoUpdate = false; m.castShadow = true; m.frustumCulled = false; m.userData.tole596 = 1; X5.root.add(m); SH.push(m); return {b, m, pos, id}; });
  /* trait tracé sur la tôle à plat, dans l'axe du pli fait au trait (step.trace) : visible jusqu'à la fin de ce pli */
  const TRA = J.steps.filter(s => s.trace).map(s => { const b = D.plis.find(p => p.face === s.face), g = new T3.BufferGeometry(), pos = new Float32Array(12); g.setAttribute('position', new T3.BufferAttribute(pos, 3)); g.setIndex([0, 1, 2, 2, 1, 3]);
    const m = new T3.Mesh(g, new T3.MeshBasicMaterial({color:0xd9480f, side:T3.DoubleSide, polygonOffset:true, polygonOffsetFactor:-4, polygonOffsetUnits:-4})); m.matrixAutoUpdate = false; m.frustumCulled = false; m.userData.garde672 = 1; m.userData.tole596 = 1; X5.root.add(m); return {b, m, pos}; });
  function drawSheet(W, al){
    const F = V5.fold596(D, al);
    PAN.forEach(P => { P.m.matrix.copy(W).multiply(F.M[P.v.face]); P.m.matrixWorldNeedsUpdate = true; P.ed.matrix.copy(P.m.matrix); P.ed.matrixWorldNeedsUpdate = true; });
    STR.forEach(s => { const b = s.b, A = F.S[b.face]; for(let iu = 0; iu <= NU; iu++) [b.t0, b.t1].forEach((t, it) => [0, -e].forEach((z, iz) => {
        const p = V5.strip596(D, b, A.a, b.w*iu/NU, t, z)   /* la bande s'arrête au bord des volets (V599 : un débordement faisait des pointillés) */.applyMatrix4(A.P), k = s.id(iu, it, iz)*3; s.pos[k] = p.x; s.pos[k + 1] = p.y; s.pos[k + 2] = p.z; }));
      s.m.geometry.attributes.position.needsUpdate = true; s.m.geometry.computeVertexNormals(); s.m.geometry.computeBoundingSphere(); s.m.matrix.copy(W); s.m.matrixWorldNeedsUpdate = true; });
    TRA.forEach(r => { const b = r.b, A = F.S[b.face], z = b.inA ? 0.15 : -e - 0.15; r.m.visible = A.a < 1.5; let k = 0;
      [-0.6, 0.6].forEach(d => [b.t0, b.t1].forEach(t => { const p = V5.strip596(D, b, A.a, b.w/2 + d, t, z).applyMatrix4(A.P); r.pos[k++] = p.x; r.pos[k++] = p.y; r.pos[k++] = p.z; }));
      r.m.geometry.attributes.position.needsUpdate = true; r.m.matrix.copy(W); r.m.matrixWorldNeedsUpdate = true; });
    return F;
  }
  /* pièce STEP (contrôle final) : volets du STEP, en vert translucide */
  const GH = new T3.Group(); GH.visible = false; GH.matrixAutoUpdate = false; X5.root.add(GH);
  { const gm = new T3.MeshBasicMaterial({color:0x22b04a, transparent:true, opacity:0.45, side:T3.DoubleSide, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-2, polygonOffsetUnits:-2});
    D.volets.forEach(v => { const L = v.ref[0], p = [];
      for(let i = 1; i < L.length - 1; i++) p.push(...L[0], ...L[i], ...L[i + 1]);
      const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); GH.add(new T3.Mesh(g, gm)); }); }

  if(J.steps.some(s => s.lts || s.pz)) X5.root.children.forEach(o => { if(o.userData.tole596 || o === GH) o.userData.garde672 = 1; });
  /* ---------- états de la gamme ---------- */
  const faces602 = s => s.faces || [s.face];   /* V602 : morceaux d'un même pli (rebord coupé par les plis du U), pliés ensemble */
  const alAt = s => { const al = {}; for(let j = 0; j < s; j++) faces602(J.steps[j]).forEach(f => al[f] = DEV[j]); return al; };
  const POSE = J.steps.map((s, i) => P5(alAt(i), i));
  const dec = M => { const p = new T3.Vector3(), q = new T3.Quaternion(), sc = new T3.Vector3(); M.decompose(p, q, sc); return {p, q}; };
  const comp = (p, q) => new T3.Matrix4().compose(p, q, new T3.Vector3(0.001, 0.001, 0.001));
  /* pose d'arrivée (tôle à plat devant la presse) et de contrôle (pièce finie levée devant la presse) ; plus d'opérateur (Pep, 13/12/2026 : « enlève l'opérateur 3D ») */
  const OZ = 0.63;   /* distance de présentation devant la matrice (m) */
  const cenL = al => { const P = V5.pts596(D, V5.fold596(D, al)); return P.reduce((m, p) => m.add(p), new T3.Vector3()).multiplyScalar(1/P.length); };
  const P0 = dec(POSE[0].W), PRISE = {q: P0.q.clone(), c: cenL({}).applyMatrix4(POSE[0].W).add(new T3.Vector3(0, 0.12, 0.30))};
  const alEnd = alAt(N), last = P5(alEnd, N - 1), L0 = dec(last.W);
  const CTRL = {p: new T3.Vector3(0, DIE_TOP + 0.28, OZ - 0.40), q: new T3.Quaternion().setFromAxisAngle(new T3.Vector3(1, 0, 0), -0.5).multiply(L0.q)};
  /* centre de la pièce pour la pose de contrôle : la pièce tourne autour de son centre */
  const cen = (al, W) => { const F = V5.fold596(D, al), P = V5.pts596(D, F); const c = P.reduce((m, p) => m.add(p), new T3.Vector3()).multiplyScalar(1/P.length); return c.applyMatrix4(W); };

  const ease = u => u < .5 ? 2*u*u : 1 - Math.pow(-2*u + 2, 2)/2, cl = v => Math.max(0, Math.min(1, v)), seg = (u, a, b) => ease(cl((u - a)/(b - a)));

  /* ---------- chronologie : par pli, transfert, pause, descente, pliage, remontée ---------- */
  const D5 = {tr:5.2, pe:0.8, de:1.0, pl:4.0, mo:1.4, pa:0.6}, CY = D5.tr + D5.pe + D5.de + D5.pl + D5.mo + D5.pa, TC = 8, TOT = N*CY + TC + 1.5, D5N = Object.assign({}, D5), D5D = {tr:5.2, pe:0.6, de:1.0, pl:2.8, mo:3.2, pa:0.2};   /* remontée en deux temps (deb) : même durée totale, geste plus lent */
  const PMH = DIE_TOP + OPEN; let s728 = 0;
  /* ouverture du coulisseau pendant un transfert : 20 mm au-dessus de la tôle (V570), plus si la partie arrière dépasse */
  const DG608 = (W, i, g) => J.steps[i].deb ? new T3.Matrix4().makeTranslation(0, J.steps[i].deb[0]*g, J.steps[i].deb[1]*g).multiply(W) : J.steps[i].deg ? new T3.Matrix4().makeTranslation(J.steps[i].deg*g, 0, 0).multiply(W) : W;   /* V608 : dégagement de la corne sous le retour d'un rebord */
  const END = J.steps.map((s, i) => DG608(P5(alAt(i + 1), i).W, i, 1));   /* pièce en fin de pli i, encore dans le vé */
  const hBack = i => { if(i <= 0) return 0.02; const P = V5.pts596(D, V5.fold596(D, alAt(i))).map(p => p.applyMatrix4(END[i - 1])); return Math.max(0, ...P.filter(p => p.z < 0.02).map(p => p.y - DIE_TOP)); };
  const OPENi = J.steps.map((s, i) => Math.min(PMH, DIE_TOP + e/1000 + Math.max(J.arr ? J.arr + 0.012 : 0.02, hBack(i) + (J.arr || 0) + 0.012, (s.ouv || 0)/1000 + 0.012)));   /* V606 : la partie arrière arrive à J.arr au-dessus de la matrice : ouverture = somme */
  /* V801 : hauteur du doigt dessiné = R1 de la commande. Dessus de la marche basse au niveau de la matrice à R1 = 70 (appui sur le soutien), donc écart = R1 - 74 par rapport au dessin ;
     butée normale : R1 = 75 + e/2, le nez de 10 mm est centré sur l'épaisseur de la tôle */
  const R801 = st => (st && st.R1 != null ? st.R1 : 75 + e/2) - 74;
  /* V604 : doigts de butée réellement en contact avant chaque pli (Pep) */
  const FING604 = (() => { const R = [], A = new T3.Vector3(), B = new T3.Vector3(), C = new T3.Vector3(), HW = 0.033, Lp = (X5.S && X5.S.m && X5.S.m.Lp) || 2.1;
    J.steps.forEach((st, s) => { try {
      if(st.trait){ R.push({ok: true, trait: true, X: st.X, Xp: st.X, g: -300, d: 300, un: false}); return; }   /* V607 : pli au trait, sans butée (Pep) : doigts reculés */
      drawSheet(POSE[s].W, alAt(s)); SH.forEach(m => m.updateMatrixWorld(true));
      const r = R801(st)/1000, y0 = DIE_TOP - 0.006 + r + (st.sdx ? 0.010 : 0), y1 = y0 + (st.sdx ? 0.01035 : 0.010), P = {};
      SH.forEach(m => { const g = m.geometry, pa = g.attributes.position, ix = g.index, n = ix ? ix.count : pa.count, k = q => ix ? ix.getX(q) : q;
        for(let q = 0; q < n; q += 3){ A.fromBufferAttribute(pa, k(q)).applyMatrix4(m.matrixWorld); B.fromBufferAttribute(pa, k(q + 1)).applyMatrix4(m.matrixWorld); C.fromBufferAttribute(pa, k(q + 2)).applyMatrix4(m.matrixWorld);
          if(Math.max(A.y, B.y, C.y) < y0 || Math.min(A.y, B.y, C.y) > y1) continue;
          const M = Math.max(1, Math.ceil(Math.max(A.distanceTo(B), B.distanceTo(C), C.distanceTo(A))/0.003));
          for(let i = 0; i <= M; i++) for(let j = 0; j <= M - i; j++){ const u = 1 - (i + j)/M, v = i/M, w = j/M, y = A.y*u + B.y*v + C.y*w; if(y < y0 || y > y1) continue; const bx = Math.round((A.x*u + B.x*v + C.x*w)/0.002), z = A.z*u + B.z*v + C.z*w; if(!(bx in P) || z < P[bx]) P[bx] = z; } } });   /* point le plus en arrière par tranche de 2 mm */
      const KB = Object.keys(P).map(Number); if(!KB.length){ R.push({ok: false}); return; }
      let bmin = Infinity, bmax = -Infinity; KB.forEach(b => { if(b < bmin) bmin = b; if(b > bmax) bmax = b; }); const FING605 = 0.045; let x0 = Math.max(-Lp/2 + HW, bmin*0.002 + FING605), x1 = Math.min(Lp/2 - HW, bmax*0.002 - FING605); if(x1 < x0){ x0 = x1 = Math.max(-Lp/2 + HW, Math.min(Lp/2 - HW, (bmin + bmax)*0.001)); }   /* V605 : doigt à 45 mm des bouts du bord (jamais au ras du bout de la tôle) */
      const c = x => { let m = Infinity; for(let b = Math.ceil((x - HW)/0.002); b <= Math.floor((x + HW)/0.002); b++) if(b in P && P[b] < m) m = P[b]; return m; };
      const G = []; for(let x = x0; x <= x1 + 1e-9; x += 0.004) G.push([x, c(x)]);
      const cs = Math.min(...G.map(g => g[1])), K = G.filter(g => g[1] <= cs + 0.0003).map(g => g[0]);
      let g = Math.min(...K), d = Math.max(...K);
      if(d - g < 0.10){ const m = (g + d)/2; g = d = m;   /* bord court : un seul doigt au milieu, l'autre écarté là où il ne touche rien */
        const free = x => Math.abs(x) <= Lp/2 - HW && c(x) > cs + 0.03;
        let o = null; for(let k2 = 0.10; k2 < Lp && o == null; k2 += 0.01){ if(free(m + k2)) o = m + k2; else if(free(m - k2)) o = m - k2; }
        if(o == null) o = m + 0.10; if(o < m){ g = o; d = m; } else { g = m; d = o; } }
      R.push({ok: true, X: Math.round((-cs*1000 + (st.sdx || 0))*100)/100, Xp: Math.round(-cs*100000)/100, g: Math.round(g*1000), d: Math.round(d*1000), un: K.length && Math.max(...K) - Math.min(...K) < 0.10}); }
      catch(err){ R.push({ok: false, err: String(err)}); } });
    return R; })();
  const okX604 = s => FING604[s] && FING604[s].ok;
  function state(t){
    const s = Math.floor(t/CY), u = t - s*CY;
    if(s >= N) return {s: N, u: t - N*CY, ph: 'ctl'};
    Object.assign(D5, J.steps[s].deb ? D5D : D5N);
    let ph = 'tr'; const c = [D5.tr, D5.pe, D5.de, D5.pl, D5.mo, D5.pa]; let a = 0; for(const [k, d] of [['tr', c[0]], ['pe', c[1]], ['de', c[2]], ['pl', c[3]], ['mo', c[4]], ['pa', c[5]]]){ if(u < a + d){ ph = k; break; } a += d; }
    return {s, u, ph};
  }
  const lastX = {v: null};
  function setX(x, s, Wp){ try { const o = BUT[X5.S.k], Fg = FING604[Math.min(s, N - 1)]; o.X = Fg && Fg.ok ? Fg.X : x; o.R = R801(J.steps[Math.min(s, J.steps.length - 1)]);   /* V603 : hauteur du doigt (appui sur le soutien) ; V604 : X du contact réel */
      if(Fg && Fg.ok){ o.g = Fg.g; o.d = Fg.d; setBut(); return; }   /* V604 : doigts là où la tôle est la plus en arrière */
      /* doigts derrière le bord en butée : à 45 mm des bouts si le bord fait 180 mm et plus */
      const al = alAt(s), F = V5.fold596(D, al), P = V5.pts596(D, F).map(p => p.applyMatrix4(Wp)), z0 = Math.min(...P.map(p => p.z)), E = P.filter(p => p.z < z0 + 0.002);
      const a = Math.min(...E.map(p => p.x))*1000, b = Math.max(...E.map(p => p.x))*1000; if(b - a >= 180){ o.g = Math.round(a + 45); o.d = Math.round(b - 45); }
      setBut(); } catch(err){} }
  /* V801 : X, R et écartement des doigts du pli s, recul compris (gb de 0 à 1), posés à chaque image : juste aussi quand on saute dans la barre du film.
     Recul propre au pli (V672) ; au trait, doigts déjà reculés (V607) */
  function but801(s, gb){ const S0 = J.steps[s], rc = S0.trait ? 0 : S0.rec != null ? S0.rec : Math.max(20, S0.Xc);
    setX(S0.Xc + (S0.sdx || 0), s, POSE[s].W);
    try { const o = BUT[X5.S.k]; o.X = lastX.v = Math.round(((okX604(s) ? FING604[s].X : S0.Xc + (S0.sdx || 0)) + rc*gb)*10)/10; setBut(); } catch(err){} }
  function frame(t){
    const St = state(t), s = St.s; setTool(St.ph === 'tr' && St.u < D5.tr*0.5 ? s - 1 : s);
    if(St.ph === 'ctl'){   /* contrôle final : la pièce sortie, levée devant la presse, comparée au STEP */
      const r = cl(St.u/2.5), A = dec(END[N - 1]), cL = cenL(alEnd), cA = cL.clone().applyMatrix4(END[N - 1]), LN = J.steps[N - 1].lat || J.latFin || 0,   /* V607 : pièce sortie en glissant par le bout du dernier poste */ cO = cA.clone().add(new T3.Vector3(LN, LN ? 0.006 : 0.06, LN ? 0 : 0.20)), cP = LN ? cO : CTRL.p, cU = cA.clone().add(new T3.Vector3(0, 0.06, 0));   /* V606 : lever avant de sortir */   /* V602 : U sorti en glissant par le bout de l'outil */
      const c = r < 0.3 ? (LN ? cA.clone().lerp(cO, seg(r, 0, 0.3)) : r < 0.15 ? cA.clone().lerp(cU, seg(r, 0, 0.15)) : cU.clone().lerp(cO, seg(r, 0.15, 0.3))) : cO.clone().lerp(cP, seg(r, 0.3, 1)), q = A.q.clone().slerp(LN ? A.q : CTRL.q, seg(r, 0.35, 1)), p = c.clone().sub(cL.clone().multiplyScalar(0.001).applyQuaternion(q));
      const W = comp(p, q); drawSheet(W, alEnd); GH.matrix.copy(W); GH.matrixWorldNeedsUpdate = true; GH.visible = St.u > 2.8;
      but801(N - 1, J.fold === 'V602' ? 1 : 0); setRam(PMH); try { pedale(-1); } catch(err){}
      if(performance.now() - man596 > 6000 && window.__hold596 == null){ const cw = cenL(alEnd).applyMatrix4(W), k = seg(St.u, 2.5, 4.5); camera.position.lerp(cw.clone().add(new T3.Vector3(0.62, 0.20, 0.16)), 0.06*k); controls.target.lerp(cw, 0.08*k); controls.update(); }   /* plan rapproché sur le profil pendant le contrôle */
      roB.textContent = `${J.nom} plié : ${J.coups ? D.plis.length + ' plis en ' + N + ' coups de presse' : J.steps.some(s => s.plat) ? N + ' étapes' : N + ' plis'}`;   /* V607 */ roS.textContent = J.ctl; roI.textContent = GH.visible ? `${J.plan ? 'Forme du plan' : 'Pièce STEP'} en vert : écart maxi ${J.ecart < 0.01 ? 'moins de 0,01' : f2(J.ecart)} mm${J.tol ? ' (tolérance ± ' + f2(J.tol) + ' mm)' : ''}` : '';
      return {s, ph: 'ctl', W, al: alEnd, tip: PMH};
    }
    GH.visible = false;
    const S0 = J.steps[s], P = POSE[s], B = dec(P.W), al = alAt(s);
    let W = P.W, tip = PMH;
    if(St.ph === 'tr'){ const r = St.u/D5.tr;
      /* la pièce tourne autour de son centre : W = T(c) R(q) S T(−cL) */
      const A = s === 0 ? PRISE : dec(END[s - 1]), out = J.out || 0.24, up = J.up || 0.10,   /* V602 : grandes pièces retournées plus loin devant la machine */ cL = cenL(al), cA = s === 0 ? PRISE.c : cL.clone().applyMatrix4(END[s - 1]), cB = cL.clone().applyMatrix4(P.W);
      const cAo = cA.clone().add(new T3.Vector3(0, up, out)), cBo = cB.clone().add(new T3.Vector3(0, up, out));
      let c, q;
      const latA = s > 0 ? (J.steps[s - 1].lat || 0) : 0, latB = S0.lat || 0;
      if(s > 0 && (latA || latB)){   /* V602 : poste en bord d'outil : la pièce glisse le long du poinçon par le bout de l'outil (U autour du poinçon) */
        const cAl = cA.clone().add(new T3.Vector3(latA, 0.004, 0)), cBl = cB.clone().add(new T3.Vector3(latB, 0.004, 0)), cAo2 = cAl.clone().add(new T3.Vector3(0, up, out)), cBo2 = cBl.clone().add(new T3.Vector3(0, up, out));
        if(r < 0.15){ c = cA.clone().add(new T3.Vector3(latA*seg(r, 0, 0.15), 0.004*seg(r, 0, 0.03), 0)); q = A.q.clone(); }
        else if(r < 0.30){ const g = seg(r, 0.15, 0.30); c = cAl.clone().add(new T3.Vector3(0, up*g, out*g)); q = A.q.clone(); }
        else if(r < 0.70){ const g = seg(r, 0.30, 0.70); c = cAo2.clone().lerp(cBo2, g); q = A.q.clone().slerp(B.q, g); }
        else if(r < 0.85){ const g = seg(r, 0.70, 0.85); c = cBo2.clone().add(new T3.Vector3(0, -up*g, -out*g)); q = B.q.clone(); }
        else { c = cBl.clone().add(new T3.Vector3(-latB*seg(r, 0.85, 0.97), -0.004*seg(r, 0.97, 1), 0)); q = B.q.clone(); }
      }
      else {
      if(s === 0){ c = cA.clone().lerp(cB.clone().add(new T3.Vector3(0, 0.006, 0.02)), seg(r, 0, 0.8)); q = A.q.clone().slerp(B.q, seg(r, 0, 0.8)); if(r > 0.85) c = cB.clone().add(new T3.Vector3(0, 0.006*(1 - seg(r, 0.85, 1)), 0.02*(1 - seg(r, 0.85, 1)))); }
      else if(r < 0.30){ const L0 = J.lift0 || 0.006; c = cA.clone().add(new T3.Vector3(0, L0*seg(r, 0, 0.04) + (J.lift0 ? up - L0 : up)*seg(r, 0.20, 0.30), out*seg(r, 0.04, 0.20))); q = A.q.clone(); }   /* V602 : J.lift0 = levée sous le poinçon avant de tirer (rebord tourné vers le bas) */   /* sortie à plat sous le poinçon, puis lever */
      else if(r < 0.70){ const g = seg(r, 0.30, 0.70); c = cAo.clone().lerp(cBo, g); q = A.q.clone().slerp(B.q, g); }   /* rotation devant la machine */
      else if(J.arr){ const A0 = J.arr; c = cBo.clone().add(new T3.Vector3(0, -(up - A0)*seg(r, 0.70, 0.80) - A0*seg(r, 0.94, 1), -out*seg(r, 0.80, 0.94))); q = B.q.clone(); }   /* V602 : arrivée à A0 au-dessus de la matrice, recul, puis descente (rebord tourné vers le bas au-dessus des bras supports) */
      else { c = cBo.clone().add(new T3.Vector3(0, -(up - 0.006)*seg(r, 0.70, 0.80) - 0.006*seg(r, 0.96, 1), -(out - 0.02)*seg(r, 0.80, 0.94) - 0.02*seg(r, 0.94, 1))); q = B.q.clone(); }   /* V606 : arrêt 20 mm devant, puis glissé jusqu'aux doigts (plus de passage dans les doigts) */   /* poser, pousser, plaquer contre les doigts */
      }
      const p = c.clone().sub(cL.clone().multiplyScalar(0.001).applyQuaternion(q));      W = comp(p, q); tip = s === 0 ? PMH : OPENi[s];
      if(S0.rec != null && s > 0 && r < 0.30){ const pv = J.steps[s - 1], o = BUT[X5.S.k]; o.X = (okX604(s - 1) ? FING604[s - 1].X : pv.Xc) + (pv.trait ? 0 : pv.rec || 0); o.R = R801(pv); if(okX604(s - 1)){ o.g = FING604[s - 1].g; o.d = FING604[s - 1].d; } setBut(); lastX.v = null; }   /* V672 : la butée va à la cote suivante quand la tôle est sortie */
      else setX(S0.Xc + (S0.sdx || 0), s, P.W); }   /* V603 : correction de X1 (appui sur le soutien) */
    else { const u = St.u - D5.tr;
      if(St.ph === 'pe'){ tip = s === 0 ? PMH : OPENi[s]; }
      else if(St.ph === 'de'){ const g = seg(u - D5.pe, 0, D5.de), t0 = s === 0 ? PMH : OPENi[s]; tip = t0 + (P.tip + 0.0005 - t0)*g; }
      else if(St.ph === 'pl'){ const g = seg(u - D5.pe - D5.de, 0, D5.pl); faces602(S0).forEach(f => { const a0 = S0.plat ? P.F.S[f].a : 0; al[f] = a0 + (DEV[s] - a0)*g; }); const Pg = P5(al, s); W = Pg.W; tip = Pg.tip; }
      else { faces602(S0).forEach(f => al[f] = DEV[s]); const Pg = P5(al, s); W = Pg.W;
        const g = St.ph === 'mo' ? seg(u - D5.pe - D5.de - D5.pl, 0, D5.mo) : 1, top = s === N - 1 ? PMH : OPENi[Math.min(N - 1, s + 1)]; tip = Pg.tip + (Math.max(top, Pg.tip + 0.02) - Pg.tip)*g;
        if(S0.deg || S0.deb){ const m = St.ph === 'mo' ? (u - D5.pe - D5.de - D5.pl)/D5.mo : 1, h = Math.max(top, Pg.tip + 0.02) - Pg.tip; W = DG608(Pg.W, s, seg(m, 0.30, 0.65)); tip = Pg.tip + 0.010*seg(m, 0, 0.30) + (h - 0.010)*seg(m, 0.65, 1); } }   /* V608 */
      /* butée : recule dès que la tôle est pincée (au moins la hauteur du rebord qui se lève) puis revient */
      const gb = St.ph === 'de' ? 0 : St.ph === 'pl' ? seg(u - D5.pe - D5.de, 0, 0.5*D5.pl) :   /* V604 : recul seulement après le pincement (début du pliage) */ St.ph === 'mo' ? (J.fold === 'V602' ? 1 : 1 - seg(u - D5.pe - D5.de - D5.pl, 0, D5.mo)) : (J.fold === 'V602' && St.ph === 'pa' ? 1 : 0);   /* V602 : doigts reculés jusqu'au transfert suivant */
      but801(s, gb); }
    drawSheet(W, al); setRam(tip); try { pedale(-1); } catch(err){}
    /* textes courts */
    roB.textContent = S0.plat ? `Étape ${s + 1} / ${N} · remise à plat du contre-pli` : S0.trait ? `Pli ${s + 1} / ${N} · ${f1(S0.ang)}° · au trait, sans butée (doigts reculés à ${f2(S0.X)} mm)` : `Pli ${s + 1} / ${N} · ${f1(S0.ang)}° · butée X = ${f2(okX604(s) ? FING604[s].Xp : S0.X)} mm` + (okX604(s) && Math.abs(FING604[s].Xp - S0.X) > 0.5 ? ` (gamme ${f2(S0.X)})` : '') + (okX604(s) && FING604[s].un ? ' · un doigt' : '') + (S0.sdx ? ` · correction X1 ${f2(S0.sdx)} mm · R1 ${f2(S0.R1)} mm` : '');   /* V603 */
    roS.textContent = !okX604(s) ? 'Pli refusé : aucune butée en contact avec la tôle' : St.ph === 'tr' ? (S0.turn ? 'Pièce tournée · ' : '') + S0.cue : St.ph === 'mo' ? (S0.deb ? 'Lever de 10 mm, pousser la tôle de ' + Math.round(-S0.deb[1]*1000) + ' mm vers la butée, puis finir de monter' : S0.deg ? 'Lever de 10 mm, glisser de ' + Math.round(Math.abs(S0.deg)*1000) + ' mm (la corne sort de sous le retour), puis remontée' : 'Remontée du coulisseau') : S0.plat ? S0.sec : J.sec;
    roI.textContent = '';
    s728 = s; return {s, ph: St.ph, W, al, tip};
  }
  /* V605 : vue de chaque pli : de trois quarts, d'au-dessus, du côté libre de la presse, à la taille de la pièce */
  const CAMS605 = J.steps.map((st, s) => { const al = alAt(s), F = V5.fold596(D, al), P = V5.pts596(D, F).map(p => p.applyMatrix4(POSE[s].W));
    let a = Infinity, b = -Infinity, za = Infinity, zb = -Infinity; P.forEach(p => { if(p.x < a) a = p.x; if(p.x > b) b = p.x; if(p.z < za) za = p.z; if(p.z > zb) zb = p.z; });
    const cx = (a + b)/2, k = Math.max(0.75, (b - a)/1.0), sd = cx < -0.1 ? 1 : -1, tg = new T3.Vector3(cx, DIE_TOP + 0.04, 0);   /* cadrage sur la longueur de la ligne de pli (selon X) */
    return {tg, pos: new T3.Vector3(cx + sd*0.55*k, DIE_TOP + 0.30*k, 0.85*k), pr: new T3.Vector3((sd > 0 ? b : a) + sd*0.42, DIE_TOP + 0.10, 0.16), pt: new T3.Vector3(sd > 0 ? b : a, DIE_TOP + 0.02, 0)}; });   /* pr, pt : deuxième vue (V728), en bout de pli */
  const cam605 = (s, f) => { const c = CAMS605[Math.max(0, Math.min(N - 1, s))]; if(!c) return; camera.position.lerp(c.pos, f); controls.target.lerp(c.tg, f); controls.update(); };
  /* ---------- boucle ---------- */
  /* V614 : pli seul (adresse &pli=n, ou message {t:'sel614', i}, -1 = tout), rejoué en boucle ; horloge propre : la pause ne fait plus sauter l'image */
  let off = false, clk = 0, lastN = performance.now(), SEL = null, neuf = true;
  const win614 = () => SEL == null ? [0, TOT] : [SEL*CY, (SEL + 1)*CY];
  const sel614 = i => { SEL = i >= 0 && i < N ? i : null; clk = win614()[0]; man596 = 0; neuf = true; };
  addEventListener('message', ev => { const d = ev.data; if(!d) return; if(d.t === 'vis516') off = !d.on; else if(d.t === 'sel614') sel614(d.i); });
  function profil728(){ const c = CAMS605[Math.max(0, Math.min(N - 1, s728))]; if(c && window.VUE2) window.VUE2.montre('De profil', c.pr, c.pt, 28); }
  function step(now){ requestAnimationFrame(step); profil728(); const dt = Math.max(0, Math.min(0.1, (now - lastN)/1000)); lastN = now; if(window.__hold596 != null || (off && !neuf)) return;
    if(!off){ clk += dt*(window.__simSpeed || 1); if(window.__max596 != null) clk = Math.min(clk, Math.max(0, window.__max596)); }   /* V747 : le film ne dépasse jamais l'instant voulu (sinon la presse repart du premier pli) */ const [a, b] = win614(); if(clk >= b + (SEL == null ? 0 : 0.8)){ clk = a; if(performance.now() - man596 > 6000) CAM0(); } if(neuf){ neuf = false; CAM0(); } const r605 = frame(Math.min(clk, b - 0.001)); if(r605 && r605.ph !== 'ctl' && performance.now() - man596 > 6000) cam605(r605.s, 0.035); }   /* V605 : la vue suit le poste du pli */
  const CAM0 = () => cam605(SEL || 0, 1);   /* V605 : vue du premier pli, centrée sur son poste */   /* vue de départ : la tôle, le poinçon, la butée, de trois quarts */
  let man596 = 0; try { controls.addEventListener('start', () => { man596 = performance.now(); }); } catch(err){}
  sel614(+((location.hash.match(/[&#]pli=(\d+)/) || [])[1] || 0) - 1);
  setTimeout(() => { X5.noAnim(); CAM0(); lastN = performance.now(); requestAnimationFrame(step); }, 600);
  window.__fig596 = {va: t => { clk = Math.max(0, Math.min(TOT - 0.001, t)); neuf = false; const r = frame(clk); man596 = 0; if(r) cam605(r.s, 1); }, J, TOT, CY, N, POSE, contact: FING604, cams: CAMS605, cam: cam605, frame, state, at: t => frame(t), sheet: SH, ghost: GH, sel: sel614, get etat(){ return {SEL, clk, off}; }, hold: t => { window.__hold596 = t; return frame(t); }, play: () => { window.__hold596 = null; }};
  window.__lec = {get D(){ const [a, b] = win614(); return b - a; }, get t(){ const [a, b] = win614(); return Math.min(clk, b) - a; }, va(x){ const [a, b] = win614(); clk = Math.max(a, Math.min(b - 0.001, a + x)); neuf = false; const r = frame(clk); if(r && r.ph !== 'ctl') cam605(r.s, 1); }};   /* barre de l'étape : durée, instant courant, aller à un instant (s) */
})();
