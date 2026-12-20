/* Copie installable (Safari iPhone, Chrome) : enregistre le service worker (appli hors ligne),
   explique comment l'ajouter à l'écran d'accueil sur iPhone, prévient quand une nouvelle version
   est prête. Placé en tête de index.html par preparer-pwa.mjs. */
(function () {
  if (!('serviceWorker' in navigator)) return;
  var autonome = (window.navigator.standalone === true) || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  window.PWA_APP = { autonome: autonome };

  function bandeau(html, cle) {
    if (cle) { try { if (localStorage.getItem(cle)) return; } catch (e) { } }
    var d = document.createElement('div');
    d.setAttribute('role', 'status');
    d.style.cssText = 'position:fixed;left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:2147483100;' +
      'background:#005677;color:#fff;border-radius:12px;padding:12px 44px 12px 14px;font:15px/1.45 system-ui,-apple-system,sans-serif;' +
      'box-shadow:0 8px 24px rgba(0,0,0,.35);max-width:560px;margin:0 auto';
    d.innerHTML = html + '<button type="button" aria-label="Fermer" style="position:absolute;top:6px;right:6px;width:34px;height:34px;' +
      'border:0;border-radius:8px;background:rgba(255,255,255,.15);color:#fff;font-size:18px;cursor:pointer">✕</button>';
    d.querySelector('button[aria-label="Fermer"]').onclick = function () { d.remove(); if (cle) { try { localStorage.setItem(cle, '1'); } catch (e) { } } };
    document.body.appendChild(d);
    return d;
  }

  window.addEventListener('load', function () {
    // updateViaCache 'none' : sw.js jamais lu dans le cache HTTP (GitHub Pages le garde 10 min).
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
      verifier(reg);
      // L'appli de l'écran d'accueil reste souvent ouverte en arrière-plan : on revérifie au retour.
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') verifier(reg); });
    }).catch(function () { });

    // iPhone / iPad dans Safari, pas encore sur l'écran d'accueil.
    var ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (ios && !autonome) {
      setTimeout(function () {
        bandeau('<b>Installer l’appli sur votre iPhone :</b> touchez <b>Partager</b> ' +
          '<span aria-hidden="true" style="display:inline-block;border:1.5px solid #fff;border-radius:4px;padding:0 5px;font-size:13px">⬆</span>' +
          ' puis <b>« Sur l’écran d’accueil »</b>. Elle marchera ensuite sans internet.', 'pwa-astuce-ios');
      }, 2500);
    }
  });

  // Mise à jour à chaque ouverture (V652, demande de Pep : « toujours à jour à chaque relance ») :
  // compare version.txt en ligne à la version en cache ; si elle a changé, le nouveau service worker
  // s'installe et l'appli se recharge seule si l'on vient de l'ouvrir (sinon bandeau « Recharger »).
  var debut = Date.now();
  var cle = (document.currentScript && document.currentScript.getAttribute('data-cle')) || '';
  function verifier(reg) {
    if (!navigator.onLine) return;
    fetch('version.txt?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (v) {
      v = (v || '').trim();
      if (!v || !cle || v === cle) return;
      if (!reg.installing && !reg.waiting) reg.update().catch(function () { });
      if (!document.getElementById('pwa-maj')) {
        var d = bandeau('<b>Mise à jour vers ' + v.split('-')[0] + ' en cours…</b> L’appli se rechargera toute seule.');
        if (d) d.id = 'pwa-maj';
      }
    }).catch(function () { });
  }

  // Nouvelle version installée pendant que l'appli était ouverte.
  var avait = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (!avait) { avait = true; return; }
    // Juste après l'ouverture (ou si la mise à jour était annoncée) : rechargement automatique.
    if (Date.now() - debut < 60000 || document.getElementById('pwa-maj')) { location.reload(); return; }
    var d = bandeau('<b>Nouvelle version prête.</b> <button type="button" style="margin-left:6px;padding:6px 12px;border:0;border-radius:8px;' +
      'background:#fff;color:#005677;font-weight:700;cursor:pointer">Recharger</button>');
    if (d) d.querySelector('button:not([aria-label])').onclick = function () { location.reload(); };
  });
})();
