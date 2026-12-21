/* Service worker de la copie installable : met l'appli en cache pour qu'elle marche sans internet.
   CLE et PRE sont écrits par preparer-pwa.mjs. Une nouvelle version = une nouvelle CLE : le nouveau
   cache est rempli, puis l'ancien est effacé. */
const CLE = "V653-8c0c21a559";
const PRE = ["./","./index.html","./acierie.html","./postes.html","./atelier.html","./app.js","./audit190.js","./confort.js","./donnees192.js","./donnees411.js","./fsp149.js","./img/e2/step/aspir.json","./img/e2/step/bar.json","./img/e2/step/brasero.json","./img/e2/step/collect.json","./img/e2/step/coude.json","./img/e2/step/cuve.json","./img/e2/step/distrib.json","./img/e2/step/gaveur.json","./img/e2/step/purge.json","./img/f/AtkinsonHyperlegible-400-latin-ext.woff2","./img/f/AtkinsonHyperlegible-400-latin.woff2","./img/f/AtkinsonHyperlegible-700-latin-ext.woff2","./img/f/AtkinsonHyperlegible-700-latin.woff2","./img/f/Carlito-Bold-v104.ttf","./img/f/Carlito-BoldItalic-v104.ttf","./img/f/Carlito-Italic-v104.ttf","./img/f/Carlito-Regular-v104.ttf","./img/f/IBMPlexMono-400-latin-ext.woff2","./img/f/IBMPlexMono-400-latin.woff2","./img/f/IBMPlexMono-500-latin-ext.woff2","./img/f/IBMPlexMono-500-latin.woff2","./img/f/IBMPlexSans-400-greek.woff2","./img/f/IBMPlexSans-400-latin-ext.woff2","./img/f/IBMPlexSans-400-latin.woff2","./img/f/IBMPlexSansCondensed-500-latin-ext.woff2","./img/f/IBMPlexSansCondensed-500-latin.woff2","./img/f/IBMPlexSansCondensed-600-latin-ext.woff2","./img/f/IBMPlexSansCondensed-600-latin.woff2","./img/f/IBMPlexSansCondensed-700-latin-ext.woff2","./img/f/IBMPlexSansCondensed-700-latin.woff2","./img/f/Lexend-400-latin-ext.woff2","./img/f/Lexend-400-latin.woff2","./img/f/Mulish-400-latin-ext.woff2","./img/f/Mulish-400-latin.woff2","./img/f/OpenDyslexic-Bold.otf","./img/f/OpenDyslexic-BoldItalic.otf","./img/f/OpenDyslexic-Italic.otf","./img/f/OpenDyslexic-Regular.otf","./img/f/fonts72.css","./img/m/cintreuse-1.jpg","./img/m/cintreuse-2.jpg","./img/m/cintreuse-3.jpg","./img/m/lex-bride.jpg","./img/m/lex-matrice.jpg","./img/m/lex-multive.jpg","./img/m/lex-poincon.jpg","./img/m/lex-reduction.jpg","./img/m/lex-te.jpg","./img/m/lex-vireur.jpg","./img/m/perceuse-1.jpg","./img/m/perceuse-2.jpg","./img/m/perceuse-3.jpg","./img/m/plasma-1.jpg","./img/m/plasma-2.jpg","./img/m/plasma-3.jpg","./img/m/postes-1.jpg","./img/m/postes-10.jpg","./img/m/postes-11.jpg","./img/m/postes-12.jpg","./img/m/postes-2.jpg","./img/m/postes-3.jpg","./img/m/postes-4.jpg","./img/m/postes-5.jpg","./img/m/postes-6.jpg","./img/m/postes-7.jpg","./img/m/postes-8.jpg","./img/m/postes-9.jpg","./img/m/presse-1.jpg","./img/m/presse-2.jpg","./img/m/presse-3.jpg","./img/m/presse-4.jpg","./img/m/presse-5.jpg","./img/m/presse-6.jpg","./img/m/presse-7.jpg","./img/m/presse-8.jpg","./img/m/racktole-1.jpg","./img/m/racktole-2.jpg","./img/m/racktole-3.jpg","./img/m/racktole-4.jpg","./img/m/rouleuse-1.jpg","./img/m/rouleuse-2.jpg","./img/m/rouleuse-3.jpg","./img/m/rouleusebombled-1.jpg","./img/m/rouleusebombled-2.jpg","./img/m/rouleusebombled-3.jpg","./img/m/rouleusemk-1.jpg","./img/m/rouleusemk-2.jpg","./img/m/rouleusemk-3.jpg","./img/m/scie-1.jpg","./img/m/scie-2.jpg","./img/m/scie-3.jpg","./img/p3d/cdc.json","./img/p3d/ce.json","./img/p3d/chas.json","./img/p3d/ear.json","./img/p3d/mezz.json","./img/p3d/pl.json","./img/p3d/silo.json","./img/p3d/tc.json","./img/p3d/te.json","./img/ph-arc-enrobe.jpg","./img/ph-electrodes.jpg","./img/ph-oxy.jpg","./img/ph-tig.jpg","./img/pie510/et.json","./img/pie510/pl.json","./img/pie510/rb.json","./img/pie510/rt.json","./img/pie510/so.json","./img/pie510/st.json","./img/pie510/tc.json","./img/pie585/cdc.jpg","./img/pie585/ce.jpg","./img/pie585/dc.jpg","./img/pie585/et.jpg","./img/pie585/pl.jpg","./img/pie585/rb.jpg","./img/pie585/rt.jpg","./img/pie585/so.jpg","./img/pie585/sp.jpg","./img/pie585/st.jpg","./img/pie585/tc.jpg","./img/pie585/te.jpg","./img/r/apport.jpg","./img/r/atelier.jpg","./img/r/atelier2.jpg","./img/r/bride.jpg","./img/r/cao.jpg","./img/r/chanfrein.jpg","./img/r/chantier.jpg","./img/r/cintreuse.jpg","./img/r/cisaille.jpg","./img/r/cnd.jpg","./img/r/cone.jpg","./img/r/console.jpg","./img/r/cordon.jpg","./img/r/coude.jpg","./img/r/coupe.jpg","./img/r/cuve.jpg","./img/r/dechets.jpg","./img/r/eclate.jpg","./img/r/flexion.jpg","./img/r/gamme.jpg","./img/r/gps.jpg","./img/r/levage.jpg","./img/r/macro.jpg","./img/r/mag.jpg","./img/r/maint.jpg","./img/r/marbre.jpg","./img/r/nest.jpg","./img/r/outils.jpg","./img/r/perceuse.jpg","./img/r/pieces.jpg","./img/r/pied.jpg","./img/r/piquage.jpg","./img/r/plan.jpg","./img/r/plasma.jpg","./img/r/pli.jpg","./img/r/pom.jpg","./img/r/poste.jpg","./img/r/poutre.jpg","./img/r/presse.jpg","./img/r/profils.jpg","./img/r/risque.jpg","./img/r/robot.jpg","./img/r/rouleuse.jpg","./img/r/scie.jpg","./img/r/t446-apport.jpg","./img/r/t446-atelier2.jpg","./img/r/t446-bride.jpg","./img/r/t446-cao.jpg","./img/r/t446-chantier.jpg","./img/r/t446-cisaille.jpg","./img/r/t446-cordon.jpg","./img/r/t446-coude.jpg","./img/r/t446-cuve.jpg","./img/r/t446-dechets.jpg","./img/r/t446-eclate.jpg","./img/r/t446-mag.jpg","./img/r/t446-marbre.jpg","./img/r/t446-plan.jpg","./img/r/t446-pom.jpg","./img/r/t446-profils.jpg","./img/r/t446-risque.jpg","./img/r/t446-robot.jpg","./img/r/t446-robot2.jpg","./img/r/t446-tig.jpg","./img/r/t446-tuyau.jpg","./img/r/t446-virole.jpg","./img/r/tig.jpg","./img/r/tuyau.jpg","./img/r/virole.jpg","./img/v/v_boite.mp4","./img/v/v_chute.mp4","./img/v/v_gant.mp4","./img/v/v_moulinet.mp4","./img/v/v_perceuse.mp4","./img/v/v_scie.mp4","./img/v/v_virole.mp4","./lib/BufferGeometryUtils.js","./lib/GLTFExporter.js","./lib/GLTFLoader.js","./lib/OrbitControls.js","./lib/RoomEnvironment.js","./lib/USDZExporter.js","./lib/fflate.umd.js","./lib/html2canvas.min.js","./lib/jspdf.plugin.autotable.min.js","./lib/jspdf.umd.min.js","./lib/pdfmake.min.js","./lib/svg2pdf.umd.min.js","./lib/three.min.js","./lib/three160/addons/controls/OrbitControls.js","./lib/three160/addons/environments/RoomEnvironment.js","./lib/three160/addons/geometries/RoundedBoxGeometry.js","./lib/three160/three.module.js","./lib/vfs_fonts.js","./machines/chantier/machine.html","./machines/cintreuse/machine.html","./machines/cintreuse/tex/carter.webp","./machines/cintreuse/tex/coffret.jpg","./machines/cintreuse/tex/face.jpg","./machines/cintreuse/tex/peinture_claire.jpg","./machines/cintreuse/tex/peinture_grise.jpg","./machines/cintreuse/tex/pictos.jpg","./machines/cintreuse/tex/pupitre_bandeau.jpg","./machines/cintreuse/tex/pupitre_dessus.jpg","./machines/cintreuse/tex/pupitre_face.jpg","./machines/cintreuse/tex/rugosite.jpg","./machines/cintreuse/tex/sol.jpg","./machines/cintreuse/tex/warning.jpg","./machines/cisaille/machine.html","./machines/cisaille/tex/armoire.jpg","./machines/cisaille/tex/flanc_gauche.webp","./machines/cisaille/tex/panneau.jpg","./machines/cisaille/tex/peinture.jpg","./machines/cisaille/tex/peinture_rugosite.jpg","./machines/cisaille/tex/sol.jpg","./machines/cisaille/tex/table.jpg","./machines/cisaille/tex/tablier.jpg","./machines/maquettes.js","./machines/perceuse/fsp/epi.jpg","./machines/perceuse/fsp/fsp001_page1.jpg","./machines/perceuse/machine.html","./machines/perceuse/tex/acier_colonne.jpg","./machines/perceuse/tex/armoire.jpg","./machines/perceuse/tex/face.jpg","./machines/perceuse/tex/flanc_gauche.jpg","./machines/perceuse/tex/fsp_plaque.jpg","./machines/perceuse/tex/peinture_blanche.jpg","./machines/perceuse/tex/peinture_grise.jpg","./machines/perceuse/tex/rugosite.jpg","./machines/perceuse/tex/sol.jpg","./machines/plasma/machine.html","./machines/plasma/tex/armoire.jpg","./machines/plasma/tex/bout.jpg","./machines/plasma/tex/compresseur.jpg","./machines/plasma/tex/compresseur_cote.jpg","./machines/plasma/tex/manette.json","./machines/plasma/tex/plaque.jpg","./machines/plasma/tex/pm_face.jpg","./machines/plasma/tex/pm_flanc.jpg","./machines/plasma/tex/totem_bas.jpg","./machines/plasma/tex/totem_haut.jpg","./machines/presse/fig596.js","./machines/presse/machine.html","./machines/racktole/machine.html","./machines/robot/machine.html","./machines/robot/robot.json","./machines/rouleuse/machine.html","./machines/rouleusebombled/machine.html","./machines/rouleusemk/machine.html","./machines/scie/machine.html","./machines/skid/machine.html","./anat/dc-light.html","./anat/dc.html","./anat/debit.html","./pwa.js","./manifest.webmanifest","./confidentialite.html","./icones/apple-touch-icon.png","./icones/icone-192.png","./icones/icone-512.png","./icones/icone-masque-512.png"];
const CACHE = 'apprenti-chaudro-' + CLE;

self.addEventListener('install', (ev) => {
  ev.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // Par paquets, pour qu'un fichier en échec n'arrête pas tout.
    for (let i = 0; i < PRE.length; i += 20) {
      await Promise.all(PRE.slice(i, i + 20).map(async (u) => {
        try {
          const r = await fetch(u, { cache: 'reload' });
          if (r.ok) await c.put(u, r);
        } catch (e) { }
      }));
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('apprenti-chaudro-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', (ev) => {
  if (ev.data === 'etat') {
    caches.open(CACHE).then((c) => c.keys()).then((k) => ev.source && ev.source.postMessage({ t: 'etat-sw', cle: CLE, n: k.length, total: PRE.length }));
  }
});

// Vidéos : Safari demande des morceaux (Range) ; on les découpe dans la copie en cache.
async function partiel(rep, range) {
  const b = await rep.blob();
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  let a = m[1] === '' || m[1] === undefined ? NaN : +m[1], z = m[2] === '' || m[2] === undefined ? NaN : +m[2];
  if (isNaN(a)) { a = Math.max(0, b.size - (isNaN(z) ? b.size : z)); z = b.size - 1; }
  if (isNaN(z) || z >= b.size) z = b.size - 1;
  return new Response(b.slice(a, z + 1), { status: 206, headers: {
    'Content-Type': rep.headers.get('Content-Type') || 'application/octet-stream',
    'Content-Range': `bytes ${a}-${z}/${b.size}`, 'Content-Length': String(z - a + 1), 'Accept-Ranges': 'bytes' } });
}

self.addEventListener('fetch', (ev) => {
  const req = ev.request;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // HEAD : l'appli s'en sert pour savoir si un fichier existe (images retirées V90, pages 3D).
  if (req.method === 'HEAD') {
    ev.respondWith((async () => {
      const hit = await (await caches.open(CACHE)).match(url.href, { ignoreSearch: true });
      if (hit) return new Response(null, { status: 200, headers: hit.headers });
      try { return await fetch(req); } catch (e) { return new Response(null, { status: 404 }); }
    })());
    return;
  }
  if (req.method !== 'GET') return;
  // version.txt : toujours le réseau (pwa.js s'en sert pour voir qu'une nouvelle version est en ligne).
  if (url.pathname.endsWith('/version.txt')) {
    ev.respondWith(fetch(req, { cache: 'no-store' }).catch(() => new Response(CLE + '\n', { headers: { 'Content-Type': 'text/plain' } })));
    return;
  }
  ev.respondWith((async () => {
    const c = await caches.open(CACHE);
    // Page d'accueil : toujours index.html du cache (même avec ?…).
    const nav = req.mode === 'navigate' && (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'));
    const hit = nav ? (await c.match('./', { ignoreSearch: true }) || await c.match('./index.html', { ignoreSearch: true }))
      : await c.match(req, { ignoreSearch: true });
    if (hit && req.headers.has('range')) return partiel(hit, req.headers.get('range'));
    if (hit) return hit;
    try {
      const r = await fetch(req);
      if (r.ok && r.type === 'basic' && !req.headers.has('range')) c.put(req, r.clone());
      return r;
    } catch (e) {
      return new Response('Hors ligne : ce fichier n’a pas encore été ouvert avec internet.', { status: 504, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  })());
});
