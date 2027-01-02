/* Page de contrôle de l'application sur le téléphone de Pep (V796, oui du 01/01/2027, 19 h 21, « Oui, avec les deux boutons »).
   Ouverte par le lien de l'application suivi de #controle, ou de #controle-<repère> (ex. #controle-piece-rb-pe) pour viser une modification.
   Trois essais au doigt, puis les écrans et les vues 3D se jouent seuls, puis un bilan à capturer. Chargée seulement par ce lien (bloc V796 d'app.js).
   RIEN N'EST ENREGISTRÉ : garde() retient toute écriture (navigateur et base) et remet l'appareil comme avant.
   Si le téléphone coupe la page, le contrôle reprend après l'écran en cause et le note (clé bac_ctl, effacée à la fin). */
(() => {
  if (window.CTRL) return;
  const CLE = 'bac_ctl', att = ms => new Promise(r => setTimeout(r, ms)), q = s => document.querySelector(s), e0 = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
  const FAUX = /.{0,30}(\bNaN\b|undefined|Infinity|\[object).{0,20}/, GR = ['Onglets', 'Outils', 'Cours', 'Pièces et projets', 'Vues 3D'];
  const C = window.CTRL = { fini: 0, bloque: 0, R: null, err: [] };
  const note = x => { x = String(x).slice(0, 120); if (C.err.length < 40 && !C.err.includes(x)) C.err.push(x); };
  const ecoute = w => { w.addEventListener('error', e => { const t = e.target; if (t && t !== w && t.tagName) { const u = t.currentSrc || t.src || t.href || ''; if (/^(IMG|SCRIPT|LINK)$/.test(t.tagName) && u && !/^(data|blob):/.test(u)) note('fichier absent : ' + u.split('?')[0].split('/').slice(-2).join('/')); } else note(e.message || 'erreur'); }, true);
    w.addEventListener('unhandledrejection', e => note(e.reason && e.reason.message || e.reason)); };
  /* ---- rien n'est enregistré ---- */
  const P = Storage.prototype, O = { g: P.getItem, s: P.setItem, r: P.removeItem, c: P.clear }, brut = { lit: () => { try { return JSON.parse(O.g.call(localStorage, CLE) || 'null'); } catch (e) { return null; } }, ecrit: v => { try { v ? O.s.call(localStorage, CLE, JSON.stringify(v)) : O.r.call(localStorage, CLE); } catch (e) { } } };
  const photo = st => { const m = {}; for (let i = 0; i < st.length; i++) { const k = st.key(i); if (k !== CLE) m[k] = O.g.call(st, k); } return m; };
  const remet = (st, m, noms) => { for (const k of Object.keys(photo(st))) if (!(k in m) && !(noms && noms.includes(k))) O.r.call(st, k); for (const k in m) if (O.g.call(st, k) !== m[k]) try { O.s.call(st, k, m[k]); } catch (e) { } };
  const ECRIT = /^(set|update|delete|add|create|put|remove|commit|merge)$/, px = o => !o || typeof o !== 'object' ? o : new Proxy(o, { get(t, k) { const v = t[k]; if (typeof v !== 'function') return v; if (ECRIT.test(k)) return async () => { C.bloque++; }; return (...a) => { const r = v.apply(t, a); return /^(doc|collection|where|orderBy|limit|batch)$/.test(k) ? px(r) : r; }; } });
  let G = null;
  function garde(anc) {
    if (G) return; if (anc && anc.ph) remet(localStorage, anc.ph, anc.noms);
    const sac = new Map([[localStorage, new Map()], [sessionStorage, new Map()]]), m = s => sac.get(s), S0 = {}; G = { l: photo(localStorage), s: photo(sessionStorage), S0, parc: parcCur().id, db: store.db };
    const DB = ['affaires', 'example', 'suivi', 'taches', 'wlog', 'dmlib', 'gmlib', 'edt', 'edtCom', 'prjCom', 'axcfg', 'evcfg', 'refcfg', 'grille']; for (const k in S) if (!DB.includes(k)) try { S0[k] = structuredClone(S[k]); } catch (e) { S0[k] = S[k]; }
    P.getItem = function (k) { const x = m(this); return x && x.has(String(k)) ? x.get(String(k)) : O.g.call(this, k); };
    P.setItem = function (k, v) { const x = m(this); x ? (C.bloque++, x.set(String(k), String(v))) : O.s.call(this, k, v); };
    P.removeItem = function (k) { const x = m(this); x ? x.set(String(k), null) : O.r.call(this, k); };
    P.clear = function () { if (!m(this)) O.c.call(this); };
    let vrai = store.db; Object.defineProperty(store, 'db', { configurable: true, enumerable: true, get: () => px(vrai), set: v => { vrai = v; } }); G.vrai = () => vrai;
  }
  const soigne = () => { if (G) { remet(localStorage, G.l); remet(sessionStorage, G.s); } };
  function rend() {
    if (!G) return; const g = G; try { ferme785(); } catch (e) { } try { if (parcCur().id !== g.parc) parcApply(g.parc, true); } catch (e) { }
    for (const k of Object.keys(S)) if (!(k in g.S0) && !['affaires', 'example', 'suivi', 'taches', 'wlog', 'dmlib', 'gmlib', 'edt', 'edtCom', 'prjCom', 'axcfg', 'evcfg', 'refcfg', 'grille'].includes(k)) delete S[k]; Object.assign(S, g.S0); G678.vue = '';
    try { renderMain(); } catch (e) { } const v = g.vrai(); delete store.db; store.db = v; Object.assign(P, { getItem: O.g, setItem: O.s, removeItem: O.r, clear: O.c }); soigne(); G = null; brut.ecrit(null);
  }
  /* ---- affichage ---- */
  const st = document.createElement('style'); st.textContent = `#ct{position:fixed;inset:0;z-index:2147483000;background:#141b22;color:#fff;overflow:auto;-webkit-overflow-scrolling:touch;padding:max(18px,env(safe-area-inset-top)) 18px 28px;font-size:16px;line-height:1.4;text-align:left}#ct *{box-sizing:border-box}#ct h1{font-size:25px;line-height:1.2;margin:0 0 8px;color:#fff}#ct p{margin:8px 0;color:#fff}#ct .c796{display:block;max-width:560px;margin:0 auto}
#ct .g{display:block;width:100%;min-height:54px;margin-top:14px;padding:8px 12px;background:#ff8420;color:#1a0d00;border:0;border-radius:4px;font-family:inherit;font-weight:700;font-size:18px;line-height:1.25}#ct .g small{display:block;font-size:14px;font-weight:500}#ct .s{background:#2a3742;color:#fff}#ct .l{display:grid;grid-template-columns:22px 1fr auto;gap:2px 8px;border-bottom:1px solid #ffffff22;padding:7px 0}#ct .l small{grid-column:2/-1;color:#c3ccd3;font-size:13.5px;overflow-wrap:anywhere}#ct .pt{font-size:13.5px;color:#c3ccd3}
#ct .v{color:#4fe08c}#ct .r{color:#ff8080}#ct .j{color:#ffc933}#cbv{position:fixed;inset:0;z-index:2147482990;touch-action:none}#cb{position:fixed;left:0;right:0;top:0;z-index:2147482999;background:#ffc933;color:#1c1500;font-size:16px;font-weight:600;line-height:1.3;padding:max(8px,env(safe-area-inset-top)) 12px 8px;text-align:left}#cb button{display:block;margin-top:6px;min-height:44px;padding:4px 14px;background:#1c1500;color:#fff;border:0;border-radius:4px;font-family:inherit;font-size:15px}.cible796{outline:5px solid #ff8420!important;outline-offset:3px}@media print{#ct,#cb,#cbv{display:none}}`; document.head.append(st);
  const pan = h => { let e = q('#ct'); if (!h) { if (e) e.remove(); return; } if (!e) { e = document.createElement('div'); e.id = 'ct'; document.body.append(e); } e.innerHTML = '<div class="c796">' + h + '</div>'; e.scrollTop = 0; return e; };
  const bar = (h, tient) => { let e = q('#cb'), v = q('#cbv'); if (!h) { if (e) e.remove(); if (v) v.remove(); return; } if (!e) { e = document.createElement('div'); e.id = 'cb'; document.body.append(e); } if (tient && !v) { v = document.createElement('div'); v.id = 'cbv'; document.body.append(v); } if (!tient && v) v.remove(); e.innerHTML = h; return e; };
  const vis = async () => { while (document.hidden) await att(300); };
  /* ---- ce qui est joué ---- */
  const T = s => String(s || '').replace(/<[^>]*>/g, '').trim(), R6 = (k, id) => '#' + k + '-' + ti678(id);
  const ongl = () => [...document.querySelectorAll('header.top [data-nav]')].filter(x => !x.hidden).map(x => ({ g: 0, n: T(x.textContent) || x.dataset.nav, h: R6('onglet', x.dataset.nav) }));
  const outil = t => ({ g: 1, n: T(t.titre || t.nom || t.t || t.id), h: R6('outil', t.id), id: t.id }), crs = c => ({ g: 2, n: T(c.titre || c.nom || c.t || c.id), h: R6('cours', c.id), id: c.id });
  const pie = P => ({ g: 3, n: T(P.court2 || P.titre || P.nom || P.t || P.id), h: R6('piece', P.id), id: P.id, k: 'piece' }), prj = P => ({ g: 3, n: T(P.court2 || P.titre || P.nom || P.t || P.id), h: R6('projet', P.id), id: P.id, k: 'projet' });
  const pie3 = P => { const b = pie(P); return [...(P3D478[P.id] ? [{ g: 4, n: b.n + ', éclaté', h: b.h + '-3d', id: P.id, k: 'piece', z: '#main .p3d478' }] : []), ...(GAM517[P.id] ? GAM517[P.id]() : []).filter(s => s.src || s.w523).map(s => ({ g: 4, n: b.n + ', ' + T(s.ab || s.tit || s.k), h: b.h + '-' + ti678(s.k), id: P.id, k: 'piece', z: '#main .gm517c' }))]; };
  const prj3 = P => P3D478[P.id] ? [{ ...prj(P), g: 4, n: prj(P).n + ', éclaté', h: R6('projet', P.id) + '-3d', z: '#main .p3d478' }] : [];
  const mac3 = m => ({ g: 4, n: T(m[1]) || m[0], h: R6('machine', m[0]), z: '#main #mbox148' }), ate3 = () => ({ g: 4, n: 'Atelier en 3D', h: '#outil-atelier3d', z: '#main', clic: 1 }), aci3 = () => ({ g: 4, n: 'Aciérie 3D', h: '#outil-acierie', z: '#main', clic: 1 }), jeu3 = () => ({ g: 4, n: 'Mini-jeu de bridage', h: '#jeu-bridage', z: '#pl785' });
  const pieces = () => PIE418.filter(x => !x.stub);
  const tout = () => [...ongl(), ...TOOLS.map(outil), ...COURS.map(crs), ...pieces().map(pie), ...PRJ562.map(prj), ...pieces().flatMap(pie3), ...PRJ562.flatMap(prj3), ...MACH148.map(mac3), ate3(), aci3(), jeu3()];
  /* la modification : repère du lien, sinon les liens directs écrits dans la dernière nouveauté */
  const LIEN = /#(piece|projet|cours|outil|machine|onglet|jeu)-[a-z0-9-]/;
  const vises = s => { const L = (s ? [s] : (JSON.stringify(CHG94.find(c => LIEN.test(JSON.stringify(c))) || '').match(/#(piece|projet|cours|outil|machine|onglet|jeu)-[a-z0-9-]+/g) || [])).map(x => lire678(x[0] === '#' ? x : '#' + x)).filter(r => r && ['piece', 'projet', 'cours', 'outil', 'machine', 'onglet', 'jeu'].includes(r.k)); return L.filter((r, i) => L.findIndex(x => x.k === r.k && x.id === r.id) === i); };
  function modif(s) {
    const o = [], vois = (L, id, f) => { const i = L.findIndex(x => x.id === id); return [L[i], L[i - 1], L[i + 1]].filter(Boolean).map(f); };
    for (const r of vises(s)) {
      if (r.k === 'piece') { const P = pie418(r.id), t = pie3(P), k = t.findIndex(x => r.s && x.h.endsWith('-' + r.s)); o.push(...vois(pieces(), r.id, pie)); if (k > 0) o.push(t.splice(k, 1)[0]); o.push(...t); }
      else if (r.k === 'projet') { const P = PRJ562.find(x => x.id === r.id); o.push(...vois(PRJ562, r.id, prj), ...prj3(P)); }
      else if (r.k === 'outil') { o.push(...vois(TOOLS, r.id, outil)); if (r.id === 'atelier3d') o.push(ate3()); if (r.id === 'acierie') o.push(aci3()); if (r.id === 'machines3d') o.push(...MACH148.map(mac3)); }
      else if (r.k === 'jeu') o.push(jeu3()); else if (r.k === 'cours') { o.push(...vois(COURS, r.id, crs)); const c = crs(COURS.find(c => c.id === r.id)); o.push({ ...c, n: c.n + ', document à l\'écran', h: c.h + ' ', pdf: 1 }); } else if (r.k === 'machine') o.push(mac3(MACH148.find(m => m[0] === r.id)), outil(TOOLS.find(t => t.id === 'machines3d')));
    }
    const L = o.length || vises(s).length ? [...o, ...ongl()] : []; return L.filter((x, i) => L.findIndex(y => y.h === x.h && y.g === x.g) === i);
  }
  /* ---- un écran ---- */
  const page = async f => { for (let t = 0; t < 60; t++) { let d = null; try { d = f && f.contentDocument; } catch (e) { } const b = d && d.body && d.readyState === 'complete' ? d.body.innerText : ''; if (b.trim().length > 80) return b; await att(200); } return ''; };
  const ferme = x => x.k === 'piece' ? S.view !== 'pie418' || S.p418 !== x.id : x.k === 'projet' ? S.view !== 'prj562' || S.p562 !== x.id : x.g === 2 ? S.view === 'parcours' : false;
  async function ecran(x) {
    const n = C.err.length, t0 = performance.now(); if (!va678(x.h)) return 'écran introuvable'; const ms = performance.now() - t0; if (ferme(x)) return null;
    const m = q('#main'); for (let k = 0; k < 20 && (m.innerText || '').trim().length < 80; k++) await att(150); await att(220);
    let t = m.innerText || ''; const rv = m.querySelector('.rv785 iframe'), cv = m.querySelector('.cv785');
    if (rv) { const u = await page(rv); if (!u) return 'page Réviser vide'; t += u; }
    if (cv) { V785.ouvre(cv.dataset.c785, 0); const fr = q('#pl785 iframe'), u = await page(fr); await att(250); let bas = ''; try { const b = fr.contentDocument.querySelector('#dn'), r = b && b.getBoundingClientRect(); if (r && r.height && (r.bottom > fr.clientHeight + 2 || fr.getBoundingClientRect().top + r.bottom > innerHeight + 2)) bas = 'boutons du bas coupés de ' + Math.round(Math.max(r.bottom - fr.clientHeight, fr.getBoundingClientRect().top + r.bottom - innerHeight)) + ' px ; cadre ' + fr.clientHeight + ', page ' + fr.contentWindow.innerHeight + ' / ' + fr.contentDocument.documentElement.clientHeight + ', appli ' + innerHeight + ', ' + (fr.contentDocument.documentElement.style.getPropertyValue('--hc') || 'ancien fichier'); } catch (e) { } V785.ferme(); soigne(); if (!u) return 'page du cours vide'; if (bas) return bas; t += u; }
    const f = t.match(FAUX); if (t.trim().length < 80) return 'écran vide'; if (f) return '« ' + f[0].trim() + ' »'; if (document.documentElement.scrollWidth > innerWidth + 3 || m.scrollWidth > m.clientWidth + 3) return 'dépasse à droite'; if (ms > 4000) return 'ouverture en ' + Math.round(ms / 1000) + ' s'; if (C.err.length > n) return C.err[C.err.length - 1]; return '';
  }
  /* ---- une vue 3D : elle s'affiche, elle n'est pas unie, et on compte ses images par seconde ---- */
  const toiles = z => { const o = [], voir = (d, w) => { d.querySelectorAll('canvas').forEach(c => { if (c.width > 50 && c.height > 50 && c.getBoundingClientRect().width > 40) o.push([c, w]); }); d.querySelectorAll('iframe').forEach(f => { try { if (f.contentDocument) voir(f.contentDocument, f.contentWindow); } catch (e) { } }); }; const r = q(z); if (r) voir(r, window); return o.sort((a, b) => b[0].width * b[0].height - a[0].width * a[0].height); };
  const suivis = new WeakSet(), suit = z => { const r = q(z); if (r) r.querySelectorAll('iframe').forEach(f => { try { const w = f.contentWindow; if (w && w.location.href !== 'about:blank' && !suivis.has(w.document)) { suivis.add(w.document); ecoute(w); } } catch (e) { } }); };
  const unie = async (c, w) => { /* lue juste après le dessin de la scène : sinon l'image est déjà effacée */
    const p = document.createElement('canvas'); p.width = p.height = 24; const g = p.getContext('2d', { willReadFrequently: true });
    for (let k = 0; k < 14; k++) { const u = await new Promise(r => setTimeout(() => { try { if (w.__atelier) w.__atelier.LT638.dirty = 1; if (w.bridage) w.dispatchEvent(new Event('resize')); /* dessiné seulement si ça bouge */ } catch (e) { } w.requestAnimationFrame(() => { try { g.clearRect(0, 0, 24, 24); g.drawImage(c, 0, 0, 24, 24); const d = g.getImageData(0, 0, 24, 24).data; let a = 255, b = 0; for (let i = 0; i < d.length; i += 4) { const v = d[i + 3] ? (d[i] + d[i + 1] + d[i + 2]) / 3 : 0; a = Math.min(a, v); b = Math.max(b, v); } r(b - a < 6); } catch (e) { r(false); } }); }, 0)); if (!u) return false; await att(150); } return true; };
  async function vue3(x) {
    const n = C.err.length, t0 = performance.now(); if (!va678(x.h)) return 'écran introuvable'; if (ferme(x)) return null;
    if (x.clic) { await att(300); const b = q('#main [data-act="frameload"]'); if (b) b.click(); }
    let c = null; while (performance.now() - t0 < 30000) { await vis(); suit(x.z); c = toiles(x.z)[0]; if (c) break; await att(150); } if (!c) return 'pas de vue 3D après 30 s' + (C.err.length > n ? ' (' + C.err[C.err.length - 1] + ')' : '');
    const s = (performance.now() - t0) / 1000; await att(900);
    if (x.h === '#outil-atelier3d') for (let k = 0, n0 = -1, m = 0; k < 40 && m < 4; k++) { await att(400); let n1 = 0; try { n1 = c[1].__atelier.R.info.render.calls; } catch (e) { } m = n1 && n1 === n0 ? m + 1 : 0; n0 = n1; } /* atelier : jugé quand toutes les machines sont posées */
    c = toiles(x.z)[0] || c; const gl = c[0].getContext('webgl2') || c[0].getContext('webgl'); if (gl && gl.isContextLost()) return '3D coupée par le téléphone'; if (await unie(...c)) return 'vue 3D vide';
    await vis(); let i = 0; const a = performance.now(); await new Promise(r => { const f = () => { i++; try { if (x.clic) c[1].__atelier.LT638.dirty = 1; } catch (e) { } performance.now() - a < 1200 ? c[1].requestAnimationFrame(f) : r(); }; c[1].requestAnimationFrame(f); setTimeout(r, 5000); });
    C.R.flu.push([x.n, Math.round(i * 1000 / (performance.now() - a)), Math.round(s * 10) / 10]); return C.err.length > n ? C.err[C.err.length - 1] : '';
  }
  /* ---- le document du cours à l'écran (V814) : il s'ouvre, toutes ses pages sont là, la première et la dernière ne sont pas blanches ---- */
  async function docu(x) {
    const n = C.err.length, t0 = performance.now(); if (!va678(x.h.trim())) return 'écran introuvable'; await att(400); if (ferme(x)) return null; const b = q(`#main [data-act="pdf48"][data-id="${x.id}"]`); if (!b) return 'bouton « Afficher le cours » absent'; b.click();
    const encre = () => { const k = [...document.querySelectorAll('#v812 .p814 canvas')], c = q('#v812 .v812c'), r = c.getBoundingClientRect(), v = k.find(e => { const s = e.getBoundingClientRect(); return s.bottom > r.top + 40 && s.top < r.bottom - 40; }); if (!v || !v.width) return 0; const p = document.createElement('canvas'); p.width = p.height = 80; const g = p.getContext('2d', { willReadFrequently: true }); g.drawImage(v, 0, 0, 80, 80); return [...g.getImageData(0, 0, 80, 80).data].filter((a, i) => i % 4 !== 3 && a < 225).length; };
    const voit = async () => { for (let k = 0; k < 75; k++) { await vis(); const v = q('#v812'); if (!v) return 0; if (v.dataset.fini && encre() > 60) return 1; await att(200); } return 0; };
    try { let k = 0; while (!(q('#v812') && q('#v812').dataset.fini) && k++ < 200) { if (k > 3 && !q('#v812')) return 'document refermé'; await att(200); } if (!await voit()) return 'première page blanche';
      const c = q('#v812 .v812c'), N = document.querySelectorAll('#v812 .p814').length; C.R.docu = N + ' pages en ' + Math.round((performance.now() - t0) / 100) / 10 + ' s'; c.scrollTop = c.scrollHeight; await att(300); if (!await voit()) return 'dernière page blanche'; if (c.scrollWidth > c.clientWidth + 2) return 'document trop large'; return C.err.length > n ? C.err[C.err.length - 1] : ''; } finally { ferme812(); }
  }
  const libere = async () => { try { ferme785(); } catch (e) { } document.querySelectorAll('#main iframe').forEach(f => f.remove()); q('#main').innerHTML = ''; soigne(); await att(250); };
  /* ---- au doigt ---- */
  async function doigts(s) {
    const r = vises(s).find(r => r.k === 'piece' && P3D478[r.id]), id = r ? r.id : pieces().find(p => P3D478[p.id]).id; va678(R6('piece', id)); await att(500); const box = q('#main .p3d478'), on = box.querySelector('[data-a478="on"]'), V = () => W478.v && W478.v.box === box ? W478.v : null; let c0 = null;
    const essai = async (n, txt, cible, ok) => { const c = cible(); if (!c) return false; c.classList.add('cible796'); c.scrollIntoView({ block: 'center' }); let r = null; const b = bar(`Au doigt, ${n} sur 3. ${txt}<button type="button">Ça ne marche pas</button>`); b.querySelector('button').onclick = () => { r = false; }; while (r === null) { await att(120); if (ok()) r = true; } c.classList.remove('cible796'); bar(`${n} sur 3 : ${r ? 'c\'est bon.' : 'noté.'}`); await att(900); return r; };
    const o = [await essai(1, 'Touchez le bouton entouré.', () => on, () => V())]; if (!V()) { mount478(box); await att(500); }
    await att(1300); o.push(await essai(2, 'Tournez la pièce avec un doigt.', () => { const k = box.querySelector('.cv478'); c0 = V() && V().C.position.clone(); return k; }, () => V() && c0 && V().C.position.distanceTo(c0) > c0.length() * .12));
    o.push(await essai(3, 'Tirez le curseur « Éclaté » vers la droite.', () => box.querySelector('[data-a478="ex"]'), () => V() && V().ex > .4)); await att(300);
    const nom = ['toucher un bouton', 'tourner la pièce', 'tirer un curseur']; C.R.doigt = [o.filter(Boolean).length, 3, nom.filter((_, i) => !o[i])]; await libere();
  }
  /* ---- déroulé ---- */
  const neuf = (mode, s) => ({ v: APP_VER, mode, s: s || '', i: 0, t: 0, doigt: null, g: GR.map(() => [0, 0, []]), flu: [], clos: 0, coupe: [], err: [] });
  async function joue(mode, s, anc, sansDoigt) {
    pan(); garde(anc); ecoute(window); C.R = anc ? anc.R : neuf(mode, s); const R = C.R; C.fini = 0; let t0 = performance.now(); const L = mode === 'tout' ? tout() : modif(s), ph = {}; let tl = 0;
    for (const k in G.l) if (!/^bac_aff/.test(k) && (tl += G.l[k].length) < 400000) ph[k] = G.l[k]; const base = { ph, noms: Object.keys(G.l) }, sauve = en => brut.ecrit({ ...base, R: { ...R, err: C.err }, en, d: Date.now() }); C.err.push(...R.err.filter(x => !C.err.includes(x)));
    try { if (navigator.wakeLock) navigator.wakeLock.request('screen').catch(() => { }); } catch (e) { }
    if (!R.doigt && !sansDoigt && !anc) { try { await doigts(s); } catch (e) { note('au doigt : ' + e.message); R.doigt = R.doigt || [0, 3, ['essais interrompus']]; } }
    for (; R.i < L.length; R.i++) {
      const x = L[R.i], g = R.g[x.g]; await vis(); bar(`Contrôle en cours, ${Math.round(R.i / L.length * 100)} %. ${e0(x.n)}.<br>Ne touchez à rien, gardez l'écran allumé.`, 1); R.t += performance.now() - t0; t0 = performance.now(); sauve(1);
      let e; try { e = await Promise.race([x.g === 4 ? vue3(x) : x.pdf ? docu(x) : ecran(x), att(60000).then(() => 'écran figé plus de 60 s')]); } catch (z) { e = z && z.message || String(z); }
      if (e === null) R.clos++; else { g[1]++; if (e) g[2].push(x.n + ' : ' + e); else g[0]++; } if (x.g === 4) await libere(); else soigne();
    }
    R.t += performance.now() - t0; bar(); brut.ecrit(null); await att(900); rend(); bilan();
  }
  const gl = () => { try { const g = document.createElement('canvas').getContext('webgl'), x = g.getExtension('WEBGL_debug_renderer_info'); return g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER); } catch (e) { return '?'; } };
  const app = () => { const u = navigator.userAgent, v = u.match(/OS (\d+)[_.](\d+)/); return `${/iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) ? 'iPad' : /Android/.test(u) ? 'Android' : 'Ordinateur'}${v ? ', iOS ' + v[1] + '.' + v[2] : ''}, écran ${screen.width} × ${screen.height}, ${String(gl()).slice(0, 30)}`; };
  const duree = ms => { const s = Math.round(ms / 1000); return s < 60 ? s + ' s' : Math.floor(s / 60) + ' min ' + String(s % 60).padStart(2, '0'); };
  function bilan() {
    const R = C.R, F = R.flu.slice().sort((a, b) => a[1] - b[1]), mi = F.length ? F[0][1] : null, cf = mi === null ? '' : mi >= 28 ? 'v' : mi >= 18 ? 'j' : 'r', lent = R.flu.slice().sort((a, b) => b[2] - a[2])[0], X = [['Au doigt', R.doigt], ...GR.map((n, i) => [n, R.g[i]])].filter(x => x[1] && x[1][1]), hors = C.err.filter(e => !X.some(x => x[1][2].some(y => y.includes(e))));
    const bad = X.reduce((a, x) => a + x[1][1] - x[1][0], 0) + (cf === 'r' ? 1 : 0) + hors.length + (X.length ? 0 : 1), quoi = R.mode === 'tout' ? 'toute l\'application' : 'la modification'; C.bad = bad; C.fini = 1;
    const li = (c, n, v, d) => `<div class="l"><b class="${c}">${c === 'v' ? '✓' : c === 'j' ? '!' : '✕'}</b><b>${n}</b><b class="${c}">${v}</b>${d ? `<small>${d}</small>` : ''}</div>`, max = (L, n) => L.slice(0, n).map(e0).join('<br>') + (L.length > n ? `<br>et ${L.length - n} autre${L.length - n > 1 ? 's' : ''}` : '');
    C.tx = [`Contrôle de ${quoi}, ${R.v}, ${duree(R.t)}`, app(), ...X.map(([n, x]) => `${n} ${x[0]}/${x[1]}${x[2].length ? ' (' + x[2].join(' ; ') + ')' : ''}`), ...(R.docu ? ['document à l\'écran : ' + R.docu] : []), 'images par seconde, les plus basses : ' + F.slice(0, 6).map(f => f[0] + ' ' + f[1]).join(' ; '), 'vues 3D les plus longues : ' + R.flu.slice().sort((a, b) => b[2] - a[2]).slice(0, 6).map(f => f[0] + ' ' + f[2] + ' s').join(' ; '), 'coupures ' + (R.coupe.join(' ; ') || 'aucune'), 'fermés pour ce compte ' + R.clos, 'autres erreurs ' + (hors.join(' ; ') || 'aucune')].join('\n');
    const e = pan(`<h1 class="${bad ? 'r' : 'v'}">${bad ? `${bad} point${bad > 1 ? 's' : ''} à corriger` : 'Tout passe'}</h1><p class="pt">${R.v}, ${quoi}. ${e0(app())}. Joué en ${duree(R.t)}.</p>${X.map(([n, x]) => li(x[0] === x[1] ? 'v' : 'r', n, `${x[0]} sur ${x[1]}`, max(x[2], 3))).join('')}
${mi === null ? '' : li(cf, 'Fluidité', cf === 'v' ? 'fluide' : cf === 'j' ? 'moyenne' : 'saccadée', `La plus basse : ${e0(F[0][0])}, ${mi} images par seconde.<br>La plus longue à ouvrir : ${e0(lent[0])}, ${String(lent[2]).replace('.', ',')} s.`)}${R.coupe.length ? li('j', 'Coupures', R.coupe.length, max(R.coupe, 2)) : ''}${li(hors.length ? 'r' : 'v', 'Autres erreurs', hors.length || 'aucune', max(hors, 3))}
<p class="pt">${R.clos ? `${R.clos} écran${R.clos > 1 ? 's' : ''} fermé${R.clos > 1 ? 's' : ''} pour ce compte, pas joué${R.clos > 1 ? 's' : ''}. ` : ''}Rien n'a été enregistré.</p><p>Faites une <b>capture d'écran</b> de ce bilan et envoyez-la dans le fil.</p><button type="button" class="g">Copier le bilan en texte</button><button type="button" class="g s">Revenir à l'application</button>`), [b1, b2] = e.querySelectorAll('button');
    b1.onclick = async () => { try { await navigator.clipboard.writeText(C.tx); b1.textContent = 'Copié'; } catch (x) { const a = document.createElement('textarea'); a.value = C.tx; a.readOnly = true; a.style.cssText = 'width:100%;height:170px;margin-top:10px;font-size:16px'; b1.replaceWith(a); a.focus(); a.select(); } }; b2.onclick = () => pan();
  }
  C.ouvre = s => {
    if (G) return; const a = brut.lit();
    if (a && a.R && a.R.v === APP_VER && a.en && Date.now() - a.d < 9e5) { const L = a.R.mode === 'tout' ? tout() : modif(a.R.s), x = L[a.R.i]; if (x) { const g = a.R.g[x.g]; g[1]++; g[2].push(x.n + ' : page coupée par le téléphone'); a.R.coupe.push(x.n); } a.R.i++; joue(a.R.mode, a.R.s, a); return; }
    if (a && a.ph) remet(localStorage, a.ph, a.noms); brut.ecrit(null); const m = modif(s), t = tout(), nb = L => `${L.filter(x => x.g < 4).length} écrans${L.some(x => x.g === 4) ? `, ${L.filter(x => x.g === 4).length} vues 3D` : ""}`;
    const e = pan(`<h1>Contrôle de l'application</h1><p class="pt">${APP_VER}, sur ce téléphone</p><p><b>D'abord trois essais au doigt</b>, guidés par une bande jaune en haut.</p><p><b>Ensuite, ne touchez plus à rien.</b> L'application se joue toute seule, écran allumé. À la fin, un bilan s'affiche : envoyez-en une capture.</p>${m.length ? `<button type="button" class="g" data-m="modif">Contrôler la modification<small>${e0(m[0].n)}<br>${nb(m)}</small></button>` : '<p class="j">Ce lien ne vise aucune modification précise.</p>'}<button type="button" class="g s" data-m="tout">Contrôler toute l'application<small>${nb(t)}</small></button><button type="button" class="g s" data-m="">Revenir à l'application</button><p class="pt">Rien n'est enregistré dans les comptes, les affaires ou les résultats.</p>`);
    e.querySelectorAll('button').forEach(b => { b.onclick = () => b.dataset.m ? joue(b.dataset.m, s) : pan(); });
  };
  C.joue = joue; C.listes = { tout, modif };
})();
