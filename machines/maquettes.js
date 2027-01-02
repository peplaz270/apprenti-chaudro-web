/* Liste unique des maquettes 3D de l'atelier (V386). Lue par atelier.html (vue « Atelier 3D ») et contrôlée par l'audit de l'application.
   Une ligne = [modèle de l'atelier, dossier de la page, objet, nom, poste de l'atelier, L, P, H (encombrement de départ en m, remplacé
   par celui de la maquette dès qu'elle est chargée)].
   La page machines/<dossier>/machine.html doit exposer window.__maq3d = {v:1, modeles:{objet:nom}, objet(k)} : objet(k) rend une promesse
   {root, skip} (maquette dessinée dans la page, mètres, Y vers le haut, sol à y = 0, face avant vers +Z ; skip(o) écarte la pièce de
   démonstration, les repères, la simulation). L'atelier va chercher la maquette dans la page à chaque ouverture : une machine modifiée
   y est donc tout de suite à jour.
   NOUVELLE MACHINE : ajouter window.__maq3d à sa page, puis une ligne ici (le contrôle « Version 386 » de l'audit échoue sinon). */
window.MAQ3D = [
  ['maq:presse-60', 'presse', '60', 'Plieuse Jean Perrot 60 t', 'pre', 2.6, 2.2, 2.4],
  ['maq:presse-40', 'presse', '40', 'Plieuse Jean Perrot 40 t', 'pre', 2, 2.2, 2.4],
  ['maq:scie-fmb', 'scie', 'fmb', 'Scie à ruban FMB Calipso', 'sci', 4, 1.6, 1.8],
  ['maq:scie-mk', 'scie', 'mk', 'Scie à ruban Metallkraft', 'sci', 4, 1.6, 1.8],
  ['maq:chariot', 'scie', 'chariot', 'Chariot et palette (pièces sciées)', 'sci', 1.3, 0.9, 0.9],
  ['maq:rack-chutes', 'scie', 'rack', 'Rack à chutes', 'sto', 1.3, 0.6, 1.55],
  ['maq:benne', 'scie', 'benne', 'Benne à chutes', 'sci', 1.1, 0.6, 0.55],
  ['maq:treteau', 'scie', 'treteau', 'Tréteau à rouleaux', 'sci', 0.5, 0.5, 1],
  ['maq:robot', 'robot', 'robot', 'Cellule robot Yaskawa AR1440', 'rob', 5, 5, 2.9],
  ['maq:plasma', 'plasma', 'plasma', 'Table de découpe plasma ThunderCut et source Powermax85', 'pla', 4.67, 5.76, 2.35],
  ['maq:cisaille', 'cisaille', 'cisaille', 'Cisaille guillotine Boutillon CIPJ 3008', 'cis', 4.73, 3.55, 1.82],
  ['maq:perceuse', 'perceuse', 'perceuse', 'Perceuse à colonne Optimum DH 32 GSV', 'per', 0.6, 0.85, 2.25],
  ['maq:cintreuse', 'cintreuse', 'cintreuse', 'Cintreuse à galets Comac 304', 'cin', 2.3, 1.6, 1.15],
  ['maq:rouleuse-durma', 'rouleuse', 'durma', 'Rouleuse manuelle Durma RB 1003', 'rou', 1.59, 0.69, 1.16],
  ['maq:rouleuse-mk', 'rouleusemk', 'mk', 'Rouleuse motorisée Metallkraft RBM 1050-30 E', 'rou', 1.63, 0.7, 1.2],
  ['maq:rouleuse-bombled', 'rouleusebombled', 'bombled', 'Rouleuse manuelle Bombled Paris', 'rou', 1.7, 0.65, 1.15],
  ['maq:rack-tole', 'racktole', 'rack', 'Rack à tôles (modèle TopSolid)', 'sto', 2.15, 1.25, 2.05],
  ['maq:skid', 'skid', 'skid', 'Structure tuyauterie (skid)', 'tuy', 2.95, 1.42, 2.61],
  ['maq:chantier', 'chantier', 'chantier', 'Zone chantier (ensemble anti-retour)', 'chz', 2.8, 3.5, 2.96]
];
