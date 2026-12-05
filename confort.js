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
