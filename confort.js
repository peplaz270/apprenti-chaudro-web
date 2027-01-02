/* V798 : sur iPhone et iPad, Safari bride à 30 images par seconde un cadre d'un autre site que l'on n'a pas encore touché, et chaque vue 3D est un cadre dans l'appli.
   Ici, la vue suit l'horloge de la page de l'appli, déjà touchée. Cadre hors de l'écran ou caché : horloge d'origine. Même bloc dans machines/marbre/controle.html. */
(function () {
  var w = window, h = w, d = document, u = navigator.userAgent; if (w.__raf798 || !/AppleWebKit/.test(u) || /Chrome\/|Android/.test(u)) return;
  try { while (h.parent !== h && h.parent.document) h = h.parent; } catch (e) { }
  if (h === w || h.parent === h || !h.performance.timeOrigin) return;   /* pas de cadre, ou page ouverte seule (copie installée) : Safari ne bride pas */
  var nat = w.requestAnimationFrame.bind(w), cn = w.cancelAnimationFrame.bind(w), dt = h.performance.timeOrigin - w.performance.timeOrigin, M = {}, n = 2e9, vu = false, tv = -1e9, fini = false, horl = w.performance.now.bind(w.performance);
  function la() { try { return !fini && !!w.frameElement && w.document === d; } catch (e) { return false; } }   /* page remplacée ou cadre retiré : plus rien */
  function visible() { var t = horl(); if (t - tv < 250) return vu; tv = t; vu = false; try { for (var x = w; x !== h; x = x.parent) { var r = x.frameElement.getBoundingClientRect(); if (!r.width || !r.height || r.bottom <= 0 || r.top >= x.parent.innerHeight || r.right <= 0 || r.left >= x.parent.innerWidth) return false; } vu = true; } catch (e) { } return vu; }
  w.addEventListener('pagehide', function () { fini = true; }); w.addEventListener('pageshow', function () { fini = false; });
  w.requestAnimationFrame = function (f) { if (!la() || !visible()) return nat(f); var i = ++n; M[i] = h.requestAnimationFrame(function (t) { if (!M[i]) return; delete M[i]; if (la()) f(t + dt); }); return i; };
  w.cancelAnimationFrame = function (i) { if (M[i]) { h.cancelAnimationFrame(M[i]); delete M[i]; } else if (i < 2e9) cn(i); };
  w.__raf798 = 1;
})();
/* V683 : page préparée d'avance (films : étape suivante ; atelier 3D : maquette). La page dont le cadre s'appelle « att683 » se charge et se dessine
   avec une horloge arrêtée, puis attend __go683() (film524) pour démarrer ; « att683-maq » (atelier 3D) ne dessine rien : seule sa maquette est lue. */
(function () {
  var w = window; if (!/^att683/.test(w.name || '')) return;
  var raf = w.requestAnimationFrame.bind(w), caf = w.cancelAnimationFrame.bind(w), now = performance.now.bind(performance), t0 = now(), dec = 0, att = true, muet = w.name === 'att683-maq', file = [], n = 0, dern = 0;
  performance.now = function () { return att ? t0 : saut ? tv : now() - dec; };
  /* en attente : 4 images par seconde pendant 2,5 s au plus après le chargement (matières et textures prêtes), puis plus rien */
  function vide() { if (!att || muet) return; var t = now(); if (document.readyState === 'complete' && !dern) dern = t + 2500; if (dern && t > dern) return; var L = file; file = []; raf(function () { L.forEach(function (x) { x.f(att ? t0 : now() - dec); }); }); }
  var tic = muet ? 0 : setInterval(vide, 250);
  /* après le départ : une seule file d'images et de minuteries, que __saute peut dérouler plus vite que l'horloge (films : aller à un moment choisi) */
  var saut = null, tv = 0, prevu = false, T = {}, nt = 1e6, st0 = w.setTimeout.bind(w), ct0 = w.clearTimeout.bind(w);
  function joue(L, t) { L.forEach(function (x) { if (!x.f) return; try { x.f(t); } catch (e) { st0(function () { throw e; }, 0); } }); }
  function image(t) { prevu = false; if (att || saut) return; var L = file; file = []; joue(L, t - dec); }
  function arme() { if (!prevu && !att && !saut) { prevu = true; raf(image); } }
  w.requestAnimationFrame = function (f) { file.push({ i: --n, f: f }); arme(); return n; };
  function lance(i) { var x = T[i]; if (!x) return; delete T[i]; x.f.apply(w, x.a); }
  if (!muet) {
    w.setTimeout = function (f, ms) { if (typeof f !== 'function') return st0(f, ms); var i = ++nt; ms = Math.max(0, +ms || 0); T[i] = { f: f, a: [].slice.call(arguments, 2), d: performance.now() + ms }; if (!saut) T[i].r = st0(lance, ms, i); return i; };
    w.clearTimeout = function (i) { var x = T[i]; if (x) { ct0(x.r); delete T[i]; } else ct0(i); };
  }
  w.__enSaut = function () { return !!saut; };   /* pendant un saut, la page calcule tout mais ne dessine rien (VUE2, lib/gestes3d.js) */
  /* __saute(durée en s, pas en s, conduire(secondes écoulées), fini()) : déroule la durée demandée le plus vite possible ; rend stop(), qui arrête net */
  w.__saute = function (D, pas, conduire, fini) {
    if (saut) saut.stop();
    if (att) { att = false; dec = now() - t0; clearInterval(tic); }
    var t1 = now() - dec, fin = t1 + D * 1000, C = new MessageChannel(), moi, arret = false, but = t1; tv = t1;
    Object.keys(T).forEach(function (i) { ct0(T[i].r); });
    function clos() { if (arret) return; arret = true; C.port1.close(); saut = null; dec = now() - tv; Object.keys(T).forEach(function (i) { T[i].r = st0(lance, Math.max(0, T[i].d - tv), i); }); arme(); }
    function pasSuivant() {   /* une minuterie ou une image à la fois : les attentes (async) de la page avancent entre deux */
      if (arret) return; var m = null; Object.keys(T).forEach(function (i) { if (T[i].d <= but && (m === null || T[i].d < T[m].d)) m = i; });
      if (m !== null) { tv = Math.max(tv, T[m].d); try { lance(m); } catch (e) { st0(function () { throw e; }, 0); } C.port2.postMessage(0); return; }
      tv = but; if (but > t1) { conduire((tv - t1) / 1000); var L = file; file = []; joue(L, tv); }
      if (but >= fin) { clos(); fini(); return; }
      but = Math.min(fin, but + pas * 1000); C.port2.postMessage(0); }
    saut = moi = { stop: clos }; C.port1.onmessage = pasSuivant; C.port2.postMessage(0); return clos; };
  w.cancelAnimationFrame = function (i) { if (i < 0) file = file.filter(function (x) { if (x.i === i) x.f = null; return x.i !== i; }); else caf(i); };
  w.__att683 = function () { return att; };   /* V717 : les attentes de la page (origine de la table plasma) s'arrêtent aussi */
  w.__go683 = function () { if (!att) return; att = false; dec = now() - t0; clearInterval(tic); arme(); };
})();
/* V400 — Réglages « Aa Confort » de l'application repris dans les pages 3D (machines/<dossier>/machine.html et atelier.html).
   Une seule source : la clé bac_a11 que l'application écrit (A11_PRE / A11_OPT, bloc V10 de app.js). Cette page la lit à l'ouverture ;
   l'application envoie aussi {t:'a11', a} à chaque cadre affiché quand un réglage change (a11Apply, bloc V400 de app.js), et la page
   le demande ({t:'a11?'}) si la lecture directe est refusée. Réglages repris ici : police, taille du texte (panneaux, pas la scène 3D),
   interlignage, espacement, texte à gauche, fond crème, grands boutons, règle de lecture, animations seulement à la demande.
   Animations : window.A11d(ms) rend 1 ms au lieu de la durée d'un déplacement de caméra quand « Animations seulement à la demande »
   est coché (la vue saute directement) ; les animations lancées par un bouton restent. Transitions CSS coupées. */
(function () {
  'use strict';
  var H = document.documentElement, me = document.currentScript, base = me && me.src ? me.src.replace(/confort\.js(\?.*)?$/, '') : '';
  var A = {}, FONTS = { lex: "'Lexend',Verdana,sans-serif", atk: "'Atkinson Hyperlegible',Verdana,sans-serif", odx: "'OpenDyslexic',Verdana,sans-serif" };
  var css = [
    /* police : variables des pages machines + tout le texte (y compris les cotes en chasse fixe, comme dans l'application) */
    'html.a-font{--f-body:var(--a11f)!important;--f-head:var(--a11f)!important;--f-mono:var(--a11f)!important}',
    'html.a-font body,html.a-font body :not(svg):not(svg *):not(canvas){font-family:var(--a11f)!important}',
    /* taille : panneaux de texte seulement (la scène 3D garde sa taille) */
    'html.a-size header,html.a-size aside,html.a-size dialog,html.a-size .top,html.a-size .side,html.a-size #stage>:not(canvas):not(#labels){zoom:var(--a11z)}',
    'html.a-lh :is(p,li,td,th,dd,dt,label,small,.sub,.hint){line-height:1.85!important}',
    'html.a-ls :is(p,li,td,th,dd,dt,h2,h3,label,small,.sub){letter-spacing:.035em;word-spacing:.14em}',
    'html.a-left :is(p,li,td,dd){text-align:left!important;hyphens:none!important}html.a-left :is(em,i){font-style:normal}',
    /* fond crème : couleurs claires forcées, même en thème sombre (pages machines : --bg/--panel/--ink… ; atelier : --panel2/--fg/--mute) */
    'html.a-cream.a-cream.a-cream{color-scheme:light;--bg:#f4eedd;--panel:#fbf6e6;--panel2:#f1ead6;--ink:#16191c;--fg:#16191c;--muted:#4f565d;--mute:#4f565d;--line:#cfc5a8;--signal-ink:#1a1600}',
    'html.a-cream body{background:#f4eedd}',
    /* atelier : étiquettes et encadrés sombres posés sur la 3D gardent un texte clair ; sous-titre orange foncé pour rester lisible sur le crème */
    'html.a-cream :is(.pin:not(.on),#mvb,#mvp textarea,#wtip){color:#ecf3f4}html.a-cream .card small{color:#8a4b00}',
    'html.a-big :is(button,select,input:not([type=checkbox]):not([type=range])){min-height:46px;font-size:16px!important}html.a-big input[type=range]{height:38px}html.a-big input[type=checkbox]{width:24px;height:24px}',
    'html.a-noanim *,html.a-noanim *::before,html.a-noanim *::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}',
    '#a11ruler{position:fixed;left:0;right:0;top:-100px;height:38px;margin-top:-19px;background:rgba(255,214,90,.28);border-top:1px solid rgba(160,110,0,.5);border-bottom:1px solid rgba(160,110,0,.5);pointer-events:none;z-index:2147483000}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'a11css'; st.textContent = css; (document.head || H).appendChild(st);
  function fonts() { if (document.getElementById('a11f') || document.querySelector('link[href*="fonts72.css"]')) return; var l = document.createElement('link'); l.id = 'a11f'; l.rel = 'stylesheet'; l.href = base + 'img/f/fonts72.css'; (document.head || H).appendChild(l); }
  function ruler(on) {
    var r = document.getElementById('a11ruler');
    if (on && !r && document.body) { r = document.createElement('div'); r.id = 'a11ruler'; r.setAttribute('aria-hidden', 'true'); document.body.appendChild(r); }
    if (r) r.hidden = !on;
  }
  function apply(a) {
    A = a && typeof a === 'object' ? a : {};
    var f = FONTS[A.font] || '', z = +A.size && +A.size !== 100 ? +A.size / 100 : 0, was = H.getAttribute('data-a11') || '';
    if (f) { fonts(); H.style.setProperty('--a11f', f); } else H.style.removeProperty('--a11f');
    H.classList.toggle('a-font', !!f);
    if (z) H.style.setProperty('--a11z', String(z)); else H.style.removeProperty('--a11z');
    H.classList.toggle('a-size', !!z);
    ['lh', 'ls', 'cream', 'left', 'big', 'noanim'].forEach(function (k) { H.classList.toggle('a-' + k, !!A[k]); });
    if (document.body) ruler(!!A.ruler); else document.addEventListener('DOMContentLoaded', function () { ruler(!!A.ruler); });
    var now = JSON.stringify(A); H.setAttribute('data-a11', now);
    /* la taille des panneaux change : la scène 3D se recale (ResizeObserver des pages, et 'resize' pour les autres) */
    if (was && was !== now) setTimeout(function () { try { dispatchEvent(new Event('resize')); } catch (e) { } }, 30);
  }
  function read() { try { return JSON.parse(localStorage.getItem('bac_a11') || '{}') || {}; } catch (e) { return null; } }
  window.A11 = { get: function () { return A; }, apply: apply, na: function () { return !!A.noanim; } };
  window.A11d = function (ms) { return A.noanim ? 1 : ms; };
  var a0 = read(); apply(a0 || {});
  if (!a0) { try { if (parent !== window) parent.postMessage({ t: 'a11?' }, '*'); } catch (e) { } }
  addEventListener('storage', function (e) { if (e.key === 'bac_a11') { var a = read(); if (a) apply(a); } });
  addEventListener('message', function (e) { var d = e.data; if (!d || d.t !== 'a11' || e.source !== parent) return; apply(d.a); relay(d.a); });
  addEventListener('pointermove', function (e) { var r = document.getElementById('a11ruler'); if (r && !r.hidden) r.style.top = e.clientY + 'px'; }, { passive: true });
  /* atelier.html ouvre des pages machines dans des cadres cachés : on leur transmet aussi les réglages */
  function relay(a) { try { document.querySelectorAll('iframe').forEach(function (f) { try { f.contentWindow.postMessage({ t: 'a11', a: a }, '*'); } catch (e) { } }); } catch (e) { } }
  addEventListener('message', function (e) { var d = e.data; if (!d || d.t !== 'a11?') return; try { e.source.postMessage({ t: 'a11', a: A }, '*'); } catch (x) { } });
})();
/* V469 — Pages machines sur téléphone (Pep : « Sur un vrai téléphone, les machines ne sont quasiment pas visibles ni exploitables »).
   Seulement les pages machines (en-tête avec cartouche, visionneuse #stage avec sa barre .views), quand l'écran fait 760 px de large
   ou moins, ou 520 px de haut ou moins : titre sur une ligne, caractéristiques et nomenclature repliées (un bouton chacune),
   boutons en une seule ligne qui défile, posée en bas de la vue (la 3D garde toute la surface : chaque page cale son rendu
   sur #stage), boutons plus grands au doigt. Classe html.m469 ; html.ct469 = caractéristiques ouvertes ; html.nm469 = nomenclature ouverte. */
(function () {
  'use strict';
  var H = document.documentElement, Q = '(max-width:760px),(max-height:520px)';
  var css = 'html.m469{-webkit-text-size-adjust:100%;text-size-adjust:100%}' /* V470 : Safari ne grossit plus le texte en paysage */
    + '@media ' + Q + '{' + [
    'html.m469 header{display:flex;align-items:center;gap:8px;padding-block:6px;position:relative}',
    'html.m469 header>div:first-child{flex:1;min-width:0}',
    'html.m469 h1{font-size:15px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    'html.m469 header .sub{display:none}',
    'html.m469 header .cartouche{display:none}',
    'html.m469.ct469 header .cartouche{display:grid;position:absolute;left:8px;right:8px;top:100%;z-index:30;background:var(--panel);box-shadow:0 6px 18px rgba(0,0,0,.25);justify-self:auto}',
    'html.m469 #ct469{flex:none;min-height:38px;padding:4px 10px;font-size:13px}',
    'html.m469 #stage{min-height:0}',
    'html.m469 #stage .views{top:auto;bottom:0;left:0;right:0;max-width:none;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;padding:6px 8px calc(6px + env(safe-area-inset-bottom,0px));gap:6px;background:color-mix(in srgb,var(--panel) 94%,transparent);border-top:1px solid var(--line);-webkit-overflow-scrolling:touch;scrollbar-width:thin;z-index:5}',
    'html.m469 #stage .views>*{flex:none}',
    'html.m469 #stage .views button{min-height:40px;font-size:14px;padding:6px 12px}',
    'html.m469 #stage .views .sep{align-self:stretch}',
    'html.m469 #step{bottom:62px!important;max-width:calc(100% - 16px)!important;left:8px!important;font-size:12.5px}',
    'html.m469 .pan{top:8px;max-height:calc(100% - 80px);overflow:auto}',
    'html.m469 main{flex-direction:column}',
    'html.m469 main>aside{width:auto!important;border-left:0!important;border-top:1px solid var(--line);max-height:none;flex:none;padding-top:0;padding-bottom:0;gap:8px}',
    'html.m469 main>aside>[data-m469h]{cursor:pointer;padding:10px 0;user-select:none}',
    'html.m469 main>aside>[data-m469h]>h2,html.m469 main>aside>h2[data-m469h]{margin:0}html.m469 main>aside>[data-m469h]::before{content:"\\25B8  ";font:600 13px var(--f-head);color:var(--muted)}',
    'html.m469.nm469 main>aside>[data-m469h]::before{content:"\\25BE  "}',
    'html.m469 main>aside>div[data-m469h]{display:flex!important;align-items:center;gap:6px}',
    'html.m469:not(.nm469) main>aside>:not([data-m469h]){display:none!important}',
    'html.m469.nm469 main>aside{max-height:45vh;overflow:auto;padding-bottom:12px}',
    /* V470 : panneaux de simulation posés sur la vue (plasma : #hud, manette #pad345) : compacts, au-dessus de la barre de boutons ;
       l'encadré ne montre que l'étape en cours (3 lignes), un toucher l'ouvre en entier (classe hx469) */
    'html.m469 #hud{bottom:62px;width:min(360px,calc(100% - 16px));max-height:calc(100% - 76px);overflow:auto;padding:6px 28px 6px 9px;font-size:11.5px;left:8px;cursor:pointer}',
    'html.m469 .pad345 #hud{width:min(360px,calc(100% - 200px))}',
    'html.m469 #hud>b{font-size:11px}html.m469 #hud>b::after{content:"  \\25B8 toucher pour tout lire";font:400 10.5px var(--f-body);text-transform:none;letter-spacing:0}html.m469 #hud.hx469>b::after{content:"  \\25BE"}',
    'html.m469 #hud:not(.hx469) #hud-ph{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}',
    'html.m469 #hud:not(.hx469) #hud-txt{display:none}html.m469 #hud .bar{margin:5px 0 3px}html.m469 #hud-xy{font-size:11px}',
    'html.m469 #pad345{right:6px;bottom:62px;width:auto;padding:5px 7px 7px}html.m469 #pad345 .cross{grid-template-columns:repeat(3,42px);grid-template-rows:repeat(3,30px);margin:3px 0}html.m469 #pad345 .ab{margin-top:5px}html.m469 #pad345 .ab button{width:46px;height:32px}html.m469 #pad345 .go{margin-top:5px;padding:4px 8px}',
    /* rouleuses : la page empilait la vue (420 px) et le panneau d'animation ; la 3D reprend toute la zone, le panneau se pose au-dessus des boutons */
    'html.m469 #stage{display:block!important}html.m469 #stage>canvas{height:100%!important;width:100%!important}',
    'html.m469 #stage>.anim{position:absolute!important;left:8px!important;right:8px!important;top:auto!important;bottom:60px!important;width:auto!important;max-width:none!important;max-height:40%;overflow:auto;z-index:4;background:color-mix(in srgb,var(--panel) 94%,transparent)}'
  ].join('') + '}';
  /* portrait étroit avec la manette : la page range l'encadré en haut et cache la barre (règle d'origine du plasma, gardée) */
  css += '@media (max-width:620px){html.m469 .pad345 #hud{bottom:auto;width:calc(100% - 12px)}html.m469 .pad345 #pad345{bottom:6px}}';
  /* V470 : paysage sur téléphone (390 px de haut environ) : en-tête, barre et nomenclature resserrés, manette sur deux colonnes */
  css += '@media (max-height:520px){' + [
    'html.m469 header{padding-block:2px}html.m469 h1{font-size:13px!important}html.m469 #ct469{min-height:30px;padding:2px 8px;font-size:12px}',
    'html.m469 #stage .views{padding:4px 6px}html.m469 #stage .views button{min-height:34px;padding:4px 10px;font-size:13px}',
    'html.m469 main>aside>[data-m469h]{padding:5px 0}',
    'html.m469 #hud,html.m469 #pad345{bottom:50px}html.m469 #step{bottom:50px!important}html.m469 #stage>.anim{bottom:50px!important}',
    'html.m469 #hud{max-height:calc(100% - 60px)}html.m469 #hud:not(.hx469) #hud-ph{-webkit-line-clamp:2}html.m469 .pad345 #hud{width:min(330px,calc(100% - 270px))}',
    'html.m469 #pad345{display:grid;grid-template-columns:auto auto;grid-template-areas:"cr vi" "cr ab" "cr go";gap:4px 8px;align-items:center}',
    'html.m469 #cw394{top:6px!important;bottom:auto!important;width:min(300px,40%)!important;max-height:calc(100% - 60px);overflow:auto}',
    'html.m469 #pad345>b{display:none}html.m469 #pad345 .cross{grid-area:cr;margin:0}html.m469 #pad345 .vit{grid-area:vi}html.m469 #pad345 .ab{grid-area:ab;margin:0}html.m469 #pad345 .go{grid-area:go;margin:0}'
  ].join('') + '}';  var st = document.createElement('style'); st.id = 'm469css'; st.textContent = css; (document.head || H).appendChild(st);
  function relay() { setTimeout(function () { try { dispatchEvent(new Event('resize')); } catch (e) { } }, 30); }
  /* portrait : angle de vue vertical élargi pour garder la largeur de champ d'un écran carré (les vues des pages sont réglées pour un écran large) */
  function cam() {
    var T = window.THREE; if (!T || !T.PerspectiveCamera || T.PerspectiveCamera.prototype._m469) return;
    var P = T.PerspectiveCamera.prototype, u = P.updateProjectionMatrix; P._m469 = 1;
    P.updateProjectionMatrix = function () {
      var f = this.fov, a = this.aspect;
      if (H.classList.contains('m469') && a > 0 && a < 1 && matchMedia(Q).matches) this.fov = Math.min(100, 2 * Math.atan(Math.tan(f * Math.PI / 360) / Math.max(a, 0.4)) * 180 / Math.PI);
      try { return u.apply(this, arguments); } finally { this.fov = f; }
    };
  }  function init() {
    var hd = document.querySelector('body>header'), ct = hd && hd.querySelector('.cartouche'), stg = document.querySelector('main>#stage'), as = document.querySelector('main>aside');
    if (!hd || !ct || !stg || !stg.querySelector('.views')) return; /* pas une page machine (atelier.html…) */
    H.classList.add('m469'); cam();
    /* rouleuses : la « Coupe en direct » démarre fermée sur téléphone, en paysage aussi (la page ne la ferme que sous 760 px de large) */
    var cwOff = function () { var c = document.getElementById('t-cw'); if (c && c.getAttribute('aria-pressed') === 'true' && matchMedia(Q).matches) c.click(); }; cwOff(); setTimeout(cwOff, 600);
    if (!document.getElementById('ct469')) {
      var b = document.createElement('button'); b.id = 'ct469'; b.type = 'button'; b.textContent = 'ⓘ Fiche'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'Caractéristiques de la machine');
      b.addEventListener('click', function () { var on = H.classList.toggle('ct469'); b.setAttribute('aria-expanded', String(on)); });
      hd.appendChild(b);
      var mq = matchMedia(Q), show = function () { b.hidden = !mq.matches; if (!mq.matches) H.classList.remove('ct469', 'nm469'); relay(); };
      if (mq.addEventListener) mq.addEventListener('change', show); else if (mq.addListener) mq.addListener(show); show();
    }
    var T = as && as.firstElementChild, h2 = T && (T.matches('h2') ? T : T.querySelector('h2'));
    if (T && h2 && !T.hasAttribute('data-m469h')) {
      T.setAttribute('data-m469h', ''); h2.dataset.m469 = '1'; T.setAttribute('role', 'button'); T.tabIndex = 0;
      var n = function () { var c = as.querySelectorAll('ol>li').length; return c ? ' (' + c + ')' : ''; }, base = h2.textContent.trim();
      var lab = function () { if (!h2.children.length) h2.textContent = base + n(); T.setAttribute('aria-expanded', String(H.classList.contains('nm469'))); };
      var tog = function () { H.classList.toggle('nm469'); lab(); relay(); };
      T.addEventListener('click', function (e) { if (matchMedia(Q).matches && !(e.target.closest && e.target.closest('button,select,input,a') && e.target !== T)) tog(); });
      T.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && matchMedia(Q).matches) { e.preventDefault(); tog(); } });
      setTimeout(lab, 800);
    }
  }
  /* V470 : un toucher sur l'encadré de simulation (hors bouton) l'ouvre ou le replie */
  addEventListener('click', function (e) { var h = e.target && e.target.closest && e.target.closest('#hud'); if (!h || !H.classList.contains('m469') || !matchMedia(Q).matches || e.target.closest('button,a,input,select')) return; h.classList.toggle('hx469'); }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.M469 = { q: Q };
})();
/* V668 — Textes repliés sur téléphone (Pep : « Replie tous les textes qui cachent la scène sur téléphone »).
   Téléphone seulement (petit côté de l'écran de 520 px au plus, écran tactile) : le PC et la tablette ne changent pas, même quand la page est
   dans un petit cadre. Sur la vue 3D il ne reste que le titre, sur une ligne ; un toucher ouvre le texte, un autre le replie (classe ov668).
   Les boutons et les pictogrammes de protection restent visibles ; un message d'erreur de la scie (#step.ko) reste en entier. */
(function () {
  'use strict';
  var H = document.documentElement, tel = false;
  try { tel = Math.min(screen.width, screen.height) <= 520 && matchMedia('(pointer:coarse)').matches; } catch (e) { }
  if (!tel) return;
  H.classList.add('tx668');
  /* [panneau, partie à toucher] ; le plasma (#hud) garde sa bascule de la V470 (classe hx469) */
  var PAN = [['#ro521', '#ro521'], ['#ro522', '#ro522'], ['#ro596', '#ro596'], ['#ro657', '#ro657'], ['#ro700', '#ro700'], ['#step', '#step'], ['.anim', '#ph'], ['#cut', '#c-step,#c-cap'], ['#drill', '#d-step,#d-cap'], ['#vis617', '#v7n,#v7t']];
  var one = '{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}', T = 'html.tx668 ', N = ':not(.ov668)';
  var css = [
    T + ':is(#ro521,#ro522,#ro596,#ro657,#ro700){pointer-events:auto!important;cursor:pointer;padding:8px 10px!important;z-index:6}',
    T + ':is(#ro521,#ro522,#ro596,#ro657,#ro700)' + N + ' b' + one, T + ':is(#ro521,#ro522,#ro596,#ro657,#ro700)' + N + ' :is(span,i){display:none}',
    T + '#step{pointer-events:auto;cursor:pointer;padding:8px 10px}', T + '#step' + N + ':not(.ko):not([hidden])' + one,
    T + '.anim #ph{cursor:pointer;padding:4px 0}', T + '.anim' + N + '{grid-template-columns:minmax(0,1fr)}', T + '.anim' + N + ' #ph' + one, T + '.anim' + N + ' #vals{display:none}',
    T + ':is(#cut,#drill){grid-template-columns:minmax(0,1fr)}', T + ':is(#c-step,#d-step){flex:1 1 100%;min-width:0;cursor:pointer;padding:4px 0}',
    T + ':is(#cut,#drill)' + N + ' :is(#c-step,#d-step)' + one, T + ':is(#cut,#drill)' + N + ' :is(p,.data){display:none}',
    'html.tx668.m469 :is(#cut,#drill){bottom:62px;max-height:calc(100% - 76px);overflow:auto}@media (max-height:520px){html.tx668.m469 :is(#cut,#drill){bottom:50px;max-height:calc(100% - 58px)}}',
    T + '#v7n{flex:1;min-width:0;cursor:pointer;padding:8px 0}', T + '#vis617' + N + ' #v7n' + one, T + '#vis617' + N + ' #v7t{display:none}', T + '#vis617' + N + '{padding-block:4px 8px}',
    T + '#hud:not(.hx469)>b{display:none}', T + '#hud:not(.hx469) #hud-ph{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;margin:0;min-height:0}',
    T + ':is(#ro521,#ro522,#ro596,#ro657,#ro700)' + N + ' b::before,' + T + '#step' + N + ':not(.ko)::before,' + T + '.anim' + N + ' #ph::before,' + T + ':is(#c-step,#d-step,#v7n)::before,' + T + '#hud:not(.hx469) #hud-ph::before{content:"\\25B8  "}',
    T + ':is(#ro521,#ro522,#ro596,#ro657,#ro700).ov668 b::before,' + T + '#step.ov668:not(.ko)::before,' + T + '.anim.ov668 #ph::before,' + T + '.ov668 :is(#c-step,#d-step,#v7n)::before{content:"\\25BE  "}'
  ].join('');
  var st = document.createElement('style'); st.id = 'm668css'; st.textContent = css; (document.head || H).appendChild(st);
  function hit(t) { for (var i = 0; t && t.closest && i < PAN.length; i++) { var z = t.closest(PAN[i][1]), p = z && z.closest(PAN[i][0]); if (p) return [p, z, PAN[i][1]]; } return null; }
  function tog(h) { var on = h[0].classList.toggle('ov668'); h[0].querySelectorAll('[data-t668]').forEach(function (z) { z.setAttribute('aria-expanded', String(on)); }); if (h[1].hasAttribute('data-t668')) h[1].setAttribute('aria-expanded', String(on)); }
  addEventListener('click', function (e) { if (e.target.closest && e.target.closest('button,a,input,select')) return; var h = hit(e.target); if (h) tog(h); });
  addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.hasAttribute && e.target.hasAttribute('data-t668')) { var h = hit(e.target); if (h) { e.preventDefault(); e.stopPropagation(); tog(h); } } }, true);
  function aria() { PAN.forEach(function (x) { var z = document.querySelector(x[1]); if (z && !z.hasAttribute('data-t668')) { z.setAttribute('data-t668', ''); z.setAttribute('role', 'button'); z.tabIndex = 0; z.setAttribute('aria-expanded', 'false'); } }); }
  if (document.readyState === 'complete') aria(); else addEventListener('load', aria);
})();
/* V670 — Page du robot sur téléphone (Pep : « Oui corrige ») : les panneaux Axes, Teach, Pièce, Bridage et Cordon s'ouvraient sous le bas de l'écran
   (la page les range sous la vue, mais la V469 donne toute la hauteur à la 3D). Panneau ouvert (body.panel, posé par la page) : la vue se partage,
   debout la 3D au-dessus et le panneau dessous, couché la 3D à gauche et le panneau à droite ; la barre de boutons reste en bas. */
(function () {
  'use strict';
  var S = 'html.m469 body.panel #stage', st = document.createElement('style'); st.id = 'm670css';
  st.textContent = '@media (max-width:760px),(max-height:520px){' + [
    S + '{display:grid!important;grid-template:"cv" minmax(0,1fr) "pan" auto "bar" auto/minmax(0,1fr)}',
    S + '>canvas{grid-area:cv;min-width:0;min-height:0}',
    S + '>.views{grid-area:bar;position:relative;min-width:0}',
    S + '>.pan{grid-area:pan;position:relative;left:auto;right:auto;top:auto;bottom:auto;width:auto;min-width:0;max-height:46vh;border-radius:0;border-width:1px 0 0;padding:8px 12px;box-shadow:none;overscroll-behavior:contain}',
    S + '>.pan>.pan-top:first-child{position:sticky;top:-8px;z-index:1;background:var(--panel);margin:-8px -12px 0;padding:8px 12px 4px}'
  ].join('') + '}@media (max-height:520px) and (orientation:landscape){' + [
    S + '{grid-template:"cv pan" minmax(0,1fr) "bar bar" auto/minmax(0,1fr) minmax(0,46%)}',
    S + '>.pan{max-height:none;min-height:0;align-content:start;border-width:0 0 0 1px}'
  ].join('') + '}';
  (document.head || document.documentElement).appendChild(st);
})();
