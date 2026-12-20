/* ===== V192 (R9, tâche 6b, lot 1) : grandes données de l'application, sorties de index.html sans changement.
   Chargé par <script src="donnees192.js"> juste avant le script principal ; dans index.html, chaque bloc est lu par « const X = D192.X; ».
   Données pures (aucun calcul, aucune référence au code). Toute modification d'un bloc se fait ici. ===== */
window.D192 = {};

/* LREF (index.html V191, ligne 639) */
D192.LREF = {
  'Schéma statique': 'RDM — schéma isostatique', 'Acier': 'EN 1993-1-1 §3.2.1 tab. 3.1 ; §6.1(1) et AN (γM)', 'Charges réparties': 'EN 1991-1-1 ; CCTP',
  'Charge ponctuelle': 'EN 1990 éq. 6.10', 'Combinaisons': 'EN 1990 éq. 6.10, tab. A1.2(B) ; éq. 6.14b', 'Charge répartie': 'EN 1990 éq. 6.10 ; tab. A1.2(B)',
  'Moment maxi': 'RDM', 'Effort tranchant maxi': 'RDM', 'Classe retenue': 'EN 1993-1-1 §5.5.2(6)',
  'Semelle (paroi en console comprimée)': 'EN 1993-1-1 tab. 5.2 (feuille 2)', 'Âme (paroi interne fléchie)': 'EN 1993-1-1 tab. 5.2 (feuille 1)', 'Âme (paroi interne comprimée)': 'EN 1993-1-1 tab. 5.2 (feuille 1)',
  'Paroi comprimée (b − 3t)': 'EN 1993-1-1 tab. 5.2 (feuille 1)', 'Paroi fléchie (h − 3t)': 'EN 1993-1-1 tab. 5.2 (feuille 1)', 'Paroi la plus élancée (max(b,h) − 3t)': 'EN 1993-1-1 tab. 5.2 (feuille 1)', 'Tube rond d/t': 'EN 1993-1-1 tab. 5.2 (feuille 3)',
  'Module retenu': 'EN 1993-1-1 §6.2.5(2)', 'Moment résistant': 'EN 1993-1-1 éq. 6.13 (cl. 1-2) / 6.14 (cl. 3)', 'Aire de cisaillement': 'EN 1993-1-1 §6.2.6(3)', 'Effort tranchant résistant': 'EN 1993-1-1 éq. 6.18',
  'Interaction M-V (§6.2.8)': 'EN 1993-1-1 §6.2.8(3) et (5) éq. 6.29, 6.30', 'Longueur de déversement': 'Distance entre maintiens latéraux', 'Coefficient de moment': 'NCCI SN003 (SCI / CTICM)',
  'Moment critique': 'NCCI SN003 — formule à 3 facteurs, k = kw = 1', 'Élancement réduit': 'EN 1993-1-1 §6.3.2.2(1)', 'Courbe de déversement': 'EN 1993-1-1 tab. 6.3 et 6.4',
  'Coefficient de réduction': 'EN 1993-1-1 éq. 6.56', 'Moment résistant au déversement': 'EN 1993-1-1 éq. 6.55', 'Hypothèse': 'EN 1993-1-1 §6.3.2.1(2)',
  'Formule': 'RDM — poutre élastique', 'Flèche totale G + Q': 'EN 1990 éq. 6.14b', 'Flèche admissible': 'EN 1993-1-1 §7.2.1 et AN française', 'Flèche variable Q seule': 'EN 1993-1-1 §7.2.1 et AN française',
  'Poids propre du poteau': 'EN 1991-1-1', 'Hauteur du poteau': '—', 'Conditions d\'appui': 'Longueurs de flambement théoriques (Euler)', 'Efforts': 'EN 1990 éq. 6.10',
  'Courbes de flambement (tab. 6.2)': 'EN 1993-1-1 tab. 6.1 et 6.2', 'Axe y-y': 'EN 1993-1-1 éq. 6.49 et 6.50', 'Axe z-z': 'EN 1993-1-1 éq. 6.49 et 6.50', 'Résistance au flambement': 'EN 1993-1-1 éq. 6.47',
  'Matériau le plus faible': 'EN 1993-1-8 tab. 4.1 ; EN 1993-1-1 tab. 3.1 ; γM2 : EN 1993-1-8 tab. 2.1 et AN', 'Cordons': '—', 'Longueur efficace': 'EN 1993-1-8 §4.5.1', 'Efforts ELU': 'EN 1990 éq. 6.10',
  'Contraintes sur la gorge': 'EN 1993-1-8 §4.5.3.2(3) et (5)', '': 'EN 1993-1-8 §4.5.3.2(5)', 'Critère 1': 'EN 1993-1-8 éq. 4.1', 'Critère 2': 'EN 1993-1-8 éq. 4.1',
  'Résistance de calcul au cisaillement': 'EN 1993-1-8 éq. 4.4', 'Résistance par unité de longueur': 'EN 1993-1-8 éq. 4.3', 'Effort par unité de longueur': 'EN 1993-1-8 §4.5.3.3(2)',
  'Poteau': '—', 'Platine': 'EN 1993-1-1 tab. 3.1', 'Béton de fondation': 'EN 1992-1-1 §3.1.6 éq. 3.15 (αcc = 1,0 AN) ; tab. 2.1N',
  'Résistance du matériau de scellement': 'EN 1993-1-8 §6.2.5(7) éq. 6.6', 'Largeur d\'appui additionnelle': 'EN 1993-1-8 §6.2.5(4) éq. 6.5', 'Débord disponible': 'EN 1993-1-8 §6.2.5(4) fig. 6.4',
  'Aire d\'appui efficace': 'EN 1993-1-8 §6.2.5(3) et fig. 6.4', 'Résistance à la compression': 'EN 1993-1-8 §6.2.8.2', 'Frottement': 'EN 1993-1-8 §6.2.2(6) éq. 6.1', 'Conclusion': '—',
  'Reprise par les chevilles': 'ETE (Évaluation Technique Européenne) du fabricant', 'Interaction traction / cisaillement': 'EN 1992-4, forme générale'
};

/* NORMES (index.html V191, ligne 660) */
D192.NORMES = [
  ['NF EN 1990 (mars 2003)', 'Bases de calcul des structures — combinaisons d\'actions', 'texte lu', 'Texte NF relu (dossier des normes, 17/11/2026)'],
  ['NF EN 1990/NA (décembre 2011)', 'Annexe nationale — γG, γQ', 'à confirmer', 'Édition : liste AFNOR des Eurocodes (novembre 2020)'],
  ['NF EN 1991-1-1 (mars 2003)', 'Actions — poids volumiques, poids propres, charges d\'exploitation', 'texte lu', 'Texte NF relu (dossier des normes)'],
  ['NF EN 1991-1-1/NA (juin 2004) + A1 (mars 2009)', 'Annexe nationale', 'à confirmer', 'Édition : liste de normes de 2016'],
  ['NF EN 1993-1-1 (octobre 2005) + A1 (juillet 2014)', 'Calcul des structures en acier — règles générales', 'texte lu', 'EN 1993-1-1:2005 relue (version anglaise) ; A1 non lu'],
  ['NF EN 1993-1-1/NA (août 2013)', 'Annexe nationale — γM0 = γM1 = 1,00 ; fy et fu (tableau 3.1)', 'texte lu', 'Tableau 3.1 lu par le formateur le 17/11/2026 ; édition : boutique AFNOR'],
  ['NF EN 1993-1-8 (décembre 2005)', 'Calcul des assemblages', 'texte lu', 'EN 1993-1-8:2005 relue (version anglaise, corrigenda 2006)'],
  ['NF EN 1993-1-8/NA (juillet 2007)', 'Annexe nationale — γM2 = 1,25', 'texte lu', 'Texte NF relu (dossier des normes)'],
  ['NF EN 1993-1-9 (décembre 2005)', 'Fatigue — catégories de détail (raboutage biseauté à 1 pour 4)', 'texte lu', 'EN 1993-1-9:2005 relue (version anglaise)'],
  ['NF EN 1993-1-9/NA (avril 2007)', 'Annexe nationale', 'à confirmer', 'Édition : liste AFNOR des Eurocodes (novembre 2020)'],
  ['NF EN 1993-1-5 (mars 2007) et NF EN 1993-1-5/NA (octobre 2007)', 'Plaques planes — coefficient η de l\'aire de cisaillement', 'à confirmer', 'Édition : liste AFNOR des Eurocodes (novembre 2020)'],
  ['NF EN 1992-1-1 (octobre 2005)', 'Béton — résistance de calcul du béton de fondation', 'texte lu', 'Texte NF relu ; annulation annoncée par l\'AFNOR (octobre 2026) : à vérifier'],
  ['NF EN 1992-1-1/NA (mars 2016) + NA/A1', 'Annexe nationale — αcc, γc', 'à confirmer', 'Édition : boutique AFNOR (date de l\'A1 à vérifier)'],
  ['NF EN 1992-4 (septembre 2018)', 'Ancrages dans le béton — en complément de l\'ETE des chevilles', 'à confirmer', 'Aperçu de 9 pages seulement dans le dossier'],
  ['NF EN 1992-4/NA (décembre 2022)', 'Annexe nationale', 'texte lu', 'Texte NF relu (dossier des normes)'],
  ['NF EN 10025-2 (2019)', 'Aciers de construction non alliés — nuances et caractéristiques', 'texte lu', 'EN 10025-2:2019 relue (version BS)'],
  ['NF EN 10219-2 (2019)', 'Profils creux formés à froid — tolérances et dimensions', 'texte lu', 'EN 10219-2:2019 relue'],
  ['NF EN 10365 (2017)', 'Profilés laminés U, I, H — dimensions et masses', 'texte lu', 'EN 10365:2017 relue (version DIN en anglais)'],
  ['NF EN 1090-2+A1 (mai 2024) et NF EN 1090-2/CN (novembre 2020)', 'Exécution des structures en acier — classes d\'exécution, CND', 'à confirmer', 'EN 1090-2:2018 relue ; A1 et complément national non lus (édition : boutique AFNOR)']
];

/* PEDA (index.html V191, ligne 2428) */
D192.PEDA = {
  statique: { m: 'meca', bloc: ['S2'], pre: "Notions de forces et de moments (niveau bac).", obj: ["Convertir une charge surfacique en charge linéique", "Modéliser les appuis d'une pièce", "Calculer les réactions d'une poutre isostatique par le PFS"], q: [
    ["Une passerelle de 1,2 m de large repose sur deux poutres. Charge d'exploitation 2,5 kN/m². Quelle charge q reprend une poutre ?", ["3 kN/m", "1,5 kN/m", "2,5 kN/m"], 1, "Chaque poutre reprend la moitié de la largeur : 2,5 × 0,6 = 1,5 kN/m."],
    ["Combien de réactions offre un encastrement dans le plan ?", ["1", "2", "3 (2 forces et 1 moment)"], 2, "L'encastrement bloque les deux translations et la rotation."],
    ["Poutre de 6 m, charge de 12 kN à 2 m de l'appui A. Réaction en B ?", ["4 kN", "8 kN", "6 kN"], 0, "ΣM/A = 0 : RB × 6 = 12 × 2, donc RB = 4 kN (et RA = 8 kN)."]] },
  bases: { m: 'meca', bloc: ['S2'], pre: "Module « Statique ».", obj: ["Citer les parties d'une note de calcul et leur rôle", "Calculer une contrainte et une déformation simples", "Reconnaître les cinq sollicitations simples et la répartition de leurs contraintes", "Expliquer le phénomène de flambement et les combinaisons ELU / ELS"], q: [
    ["Un plat de 500 mm² est tendu par 60 kN. Quelle est la contrainte ?", ["12 MPa", "120 MPa", "1 200 MPa"], 1, "σ = N/A = 60 000 N / 500 mm² = 120 MPa."],
    ["En flexion, où la contrainte normale est-elle nulle ?", ["Sur les fibres extrêmes", "Sur l'axe neutre", "Aux appuis seulement"], 1, "La contrainte varie linéairement avec la distance à l'axe neutre, où elle est nulle."],
    ["Un poteau en console (encastré en pied, libre en tête) a une longueur de flambement de :", ["0,5 L", "L", "2 L"], 2, "K = 2 : la charge critique est quatre fois plus faible qu'en bi-articulé."],
    ["Quelle combinaison sert à vérifier la résistance (ELU) ?", ["G + Q", "1,35 G + 1,5 Q", "G + 0,5 Q"], 1, "NF EN 1990, équation 6.10 avec l'annexe nationale française."]] },
  poutre: { m: 'meca', bloc: ['S2'], pre: "Modules « Statique » et « Bases d'une note de calcul ».", obj: ["Calculer moment, effort tranchant et flèche d'une poutre sur deux appuis", "Vérifier une section en flexion selon l'EN 1993-1-1", "Identifier le risque de déversement et les maintiens nécessaires"], q: [
    ["Si l'on double la portée d'une poutre sous charge répartie, la flèche est multipliée par :", ["2", "4", "16"], 2, "La flèche varie comme L⁴."],
    ["Le déversement concerne surtout :", ["la semelle tendue", "la semelle comprimée non maintenue", "l'âme d'un tube carré"], 1, "La semelle comprimée se comporte comme un poteau qui s'échappe latéralement."],
    ["La flèche se vérifie avec :", ["les charges majorées 1,35 G + 1,5 Q", "les charges non majorées (ELS)", "le seul poids propre"], 1, "Les flèches sont des critères de service, sans majoration."]] },
  poteau: { m: 'meca', bloc: ['S2'], pre: "Module « Bases d'une note de calcul ».", obj: ["Déterminer la longueur de flambement selon les appuis", "Calculer Ncr, λ̄ et χ", "Vérifier un poteau comprimé selon l'EN 1993-1-1"], q: [
    ["Ncr varie comme :", ["1/Lcr", "1/Lcr²", "Lcr²"], 1, "Ncr = π²EI/Lcr²."],
    ["Pour un HEA, l'axe de flambement le plus défavorable est en général :", ["l'axe fort y-y", "l'axe faible z-z", "aucun, ils sont équivalents"], 1, "L'inertie Iz est environ trois fois plus faible que Iy."],
    ["Pourquoi χ est-il inférieur à la courbe d'Euler ?", ["À cause des imperfections réelles", "Parce que E est réduit", "À cause du coefficient γM1"], 0, "Défauts de rectitude et contraintes résiduelles provoquent une plastification avant Ncr."]] },
  procsoud: { m: 'soud', bloc: ['S3'], pre: "Connaissance de l'atelier de soudage.", obj: ["Choisir un procédé de soudage adapté à la pièce et au lieu", "Lire et écrire un symbole de soudure selon l'ISO 2553", "Distinguer DMOS, QMOS et qualification de soudeur"], q: [
    ["Quel procédé est le plus adapté au soudage sur chantier par vent ?", ["141 TIG", "111 électrode enrobée", "135 MAG fil plein"], 1, "Le laitier et les gaz de l'enrobage protègent le bain sans dépendre d'un gaz soufflé."],
    ["Le document qui prouve par essais qu'un mode opératoire donne une soudure conforme est :", ["le DMOS", "le QMOS", "le certificat EN 10204"], 1, "La QMOS (ISO 15614-1) qualifie le mode opératoire."],
    ["Sur un symbole, « a5 » signifie :", ["côté du cordon 5 mm", "gorge du cordon 5 mm", "5 cordons"], 1, "a désigne la gorge, z le côté."]] },
  metallo: { m: 'soud', bloc: ['S3'], pre: "Module « Procédés de soudage ».", obj: ["Situer zone fondue, ZAT et métal de base", "Expliquer les trois causes de la fissuration à froid", "Estimer le besoin de préchauffage avec le carbone équivalent", "Proposer des parades contre les déformations"], q: [
    ["La fissuration à froid demande la présence simultanée de :", ["hydrogène, structure dure, contraintes", "soufre, chaleur, vitesse", "humidité, inox, TIG"], 0, "Supprimer un des trois facteurs suffit à l'éviter."],
    ["Un carbone équivalent élevé indique :", ["une meilleure soudabilité", "un besoin de préchauffage", "un acier inoxydable"], 1, "Plus le CE est élevé, plus la ZAT risque de durcir."],
    ["Passer d'une gorge a4 à a6 multiplie le métal déposé par :", ["1,5", "2,25", "3"], 1, "La section varie comme a² : (6/4)² = 2,25."]] },
  soudure: { m: 'soud', bloc: ['S2', 'S3'], pre: "Modules « Bases d'une note de calcul » et « Procédés de soudage ».", obj: ["Relier la gorge du plan à la résistance du cordon", "Vérifier un cordon d'angle par la méthode directionnelle et la méthode simplifiée", "Appliquer les règles de longueur efficace et de gorge minimale"], q: [
    ["La gorge minimale d'un cordon d'angle porteur selon l'EN 1993-1-8 est :", ["2 mm", "3 mm", "5 mm"], 1, "§4.5.2(2)."],
    ["Sans retour, la longueur efficace d'un cordon de 150 mm en a4 vaut :", ["150 mm", "142 mm", "146 mm"], 1, "L eff = L − 2a = 150 − 8 = 142 mm."],
    ["Quel matériau sert au calcul d'un assemblage S235 / S355 ?", ["Le S355", "Le S235, le plus faible", "La moyenne des deux"], 1, "On prend fu et βw de la pièce la plus faible."]] },
  cnd: { m: 'soud', bloc: ['S3', 'S4'], pre: "Module « Procédés de soudage ».", obj: ["Nommer les principaux défauts de soudure", "Associer chaque méthode CND aux défauts qu'elle détecte", "Situer les exigences de contrôle de l'EN 1090-2 et les chiffrer"], q: [
    ["Quelle méthode ne fonctionne pas sur l'inox austénitique ?", ["Ressuage", "Magnétoscopie", "Ultrasons"], 1, "La magnétoscopie exige un matériau ferromagnétique."],
    ["Un manque de fusion interne se détecte de préférence par :", ["contrôle visuel", "ressuage", "ultrasons"], 2, "Il n'est pas débouchant : il faut une méthode volumique."],
    ["Quel contrôle est réalisé sur 100 % des soudures ?", ["Le contrôle visuel", "La radiographie", "Les ultrasons"], 0, "Le contrôle visuel précède toujours les autres CND."]] },
  concept: { m: 'conc', bloc: ['S1'], pre: "Aucun.", obj: ["Rédiger un extrait de cahier des charges fonctionnel", "Comparer des variantes avec une matrice multicritère pondérée", "Intégrer les contraintes de fabrication dès la conception"], q: [
    ["Une fonction de cahier des charges comporte :", ["un critère, un niveau, une flexibilité", "un profil et une nuance", "un prix et un délai"], 0, "Le cahier des charges fonctionnel n'impose pas la solution."],
    ["Taux de travail à viser lors de l'optimisation d'un élément :", ["30 à 50 %", "70 à 90 %", "100 % exactement"], 1, "Assez pour utiliser la matière, avec une marge pour les modifications."],
    ["Pour réduire le coût d'une structure soudée, il vaut souvent mieux :", ["ajouter des raidisseurs pour gagner de la matière", "réduire le nombre de pièces et de cordons", "augmenter les gorges"], 1, "La main-d'œuvre pèse souvent plus que la matière."]] },
  chiffrage: { m: 'conc', bloc: ['S6'], pre: "Module « Démarche de conception ».", obj: ["Décomposer un prix en coûts directs, prix de revient et prix de vente", "Estimer un temps de soudage par la masse déposée", "Éviter la confusion entre marge et coefficient"], q: [
    ["PR = 10 000 €, marge visée 20 % du prix de vente. PV = ?", ["12 000 €", "12 500 €", "11 800 €"], 1, "PV = PR / (1 − 0,20) = 12 500 €."],
    ["Les frais généraux couvrent :", ["la matière de l'affaire", "les charges de structure de l'entreprise", "les déplacements du chantier"], 1, "Ils sont répartis sur toutes les affaires."],
    ["Le temps de soudage d'un cordon d'angle varie avec la gorge comme :", ["a", "a²", "a³"], 1, "La section, donc la masse déposée, varie comme a²."]] },
  platine: { m: 'conc', bloc: ['S2', 'S1'], pre: "Module « Poteau comprimé ».", obj: ["Suivre le chemin des efforts du poteau au massif", "Vérifier la compression sous une platine (EN 1993-1-8)", "Distinguer ce qui relève du calcul et de l'ETE des chevilles"], q: [
    ["Les résistances d'une cheville proviennent :", ["de l'Eurocode 3", "de l'ETE du fabricant", "du catalogue de profilés"], 1, "L'Évaluation Technique Européenne donne les valeurs de calcul."],
    ["Une platine plus épaisse :", ["réduit la largeur d'appui c", "augmente la largeur d'appui c", "n'a aucun effet"], 1, "c = tp·√(fy/(3·fjd·γM0))."],
    ["L'entraxe critique entre deux chevilles en traction vaut environ :", ["1,5 hef", "3 hef", "hef"], 1, "En deçà, les cônes de béton se recouvrent."]] },
  prepa: { m: 'prod', bloc: ['S4'], pre: "Lecture de plans.", obj: ["Constituer un dossier de fabrication", "Rédiger une gamme de fabrication avec ses contrôles", "Calculer un temps de lot et construire un planning"], q: [
    ["Lot de 4 pièces, Tps = 30 min, Tu = 10 min. Temps total ?", ["40 min", "70 min", "120 min"], 1, "T = 30 + 4 × 10 = 70 min."],
    ["Dans une barre de 12 m, combien de poteaux de 3,5 m ?", ["3", "4", "2"], 0, "3 × 3,5 = 10,5 m, chute de 1,5 m."],
    ["Une tâche du chemin critique qui prend du retard :", ["n'a pas d'effet", "décale la date de fin", "réduit la charge atelier"], 1, "Le chemin critique n'a pas de marge."]] },
  qualite: { m: 'prod', bloc: ['S4', 'T5'], pre: "Aucun.", obj: ["Placer les contrôles dans le flux de production", "Traiter une non-conformité jusqu'à l'action corrective", "Utiliser Ishikawa et Pareto pour prioriser les actions"], q: [
    ["Dans les 5M, « milieu » désigne :", ["l'environnement (air, température)", "le milieu de la pièce", "le management"], 0, "Courants d'air, froid, humidité au poste."],
    ["Un diagramme de Pareto sert à :", ["planifier", "hiérarchiser les causes", "calculer un développé"], 1, "On traite d'abord les causes les plus fréquentes."],
    ["Une dérogation est :", ["l'acceptation d'un écart avec l'accord du client", "la mise au rebut", "une retouche"], 0, "Elle doit être écrite et tracée."]] },
  risques: { m: 'prod', bloc: ['S4', 'T5'], pre: "Aucun.", obj: ["Appliquer les principes généraux de prévention", "Identifier les obligations d'une intervention en site occupé", "Transformer un risque en provision ou en réserve chiffrée"], q: [
    ["Un plan de prévention écrit est obligatoire à partir de :", ["100 h sur 12 mois", "400 h sur 12 mois ou travaux dangereux", "1 000 h"], 1, "Code du travail R4512-7."],
    ["La protection collective passe :", ["après les EPI", "avant les EPI", "au même niveau"], 1, "L4121-2 : priorité à la protection collective."],
    ["Les fumées de soudage sont classées :", ["non dangereuses", "cancérogènes pour l'homme (groupe 1)", "irritantes seulement"], 1, "CIRC, 2017."]] },
  implantation: { m: 'prod', bloc: ['S1', 'T1'], pre: "Module « Pliage » (flanc capable).", obj: ["Calculer le nombre de flancs par tôle selon le procédé de découpe", "Choisir un format et une mise en tôle par le rendement et le coût", "Justifier l'orientation des flancs (sens de laminage) et le sort des chutes"], q: [
    ["Tôle 2 500 × 1 250, flancs 500 × 200 à la cisaille, 500 dans la longueur. Nombre de flancs par tôle, sans la chute :", ["25", "30", "31"], 1, "⌊2 500 ÷ 500⌋ × ⌊1 250 ÷ 200⌋ = 5 × 6."],
    ["À la table plasma de l'atelier, on laisse :", ["15 mm au bord et 10 mm entre pièces", "rien : les flancs sont jointifs", "1 mm entre pièces, la saignée seule"], 0, "Le bord et l'écart contiennent la saignée et la chaleur."],
    ["Le rendement matière d'une tôle se calcule par :", ["masse des pièces ÷ prix de la tôle", "nombre de pièces ÷ nombre de tôles", "surface des pièces ÷ surface de la tôle"], 2, "Le reste est la chute."]] },
  decoupe: { m: 'proc', bloc: ['S5'], pre: "Aucun.", obj: ["Comparer les procédés de découpe", "Expliquer le principe et les limites de l'oxycoupage", "Choisir un procédé selon matière, épaisseur et précision"], q: [
    ["Quel procédé ne coupe pas l'inox ?", ["Plasma", "Oxycoupage", "Laser"], 1, "L'oxycoupage repose sur la combustion du fer, impossible avec l'inox."],
    ["Pour découper sans échauffer la matière :", ["jet d'eau", "plasma", "oxycoupage"], 0, "Le jet d'eau abrasif n'a pas de ZAT."],
    ["La saignée est :", ["la bavure de coupe", "la largeur de matière enlevée", "la vitesse de coupe"], 1, "Elle est compensée par la programmation."]] },
  pliage: { m: 'proc', bloc: ['S5'], pre: "Module « Bases d'une note de calcul » (déformations).", obj: ["Calculer un développé de pièce pliée sur la fibre neutre", "Choisir une ouverture de V et estimer la force de pliage", "Anticiper le retour élastique et les limites de pliage"], q: [
    ["Le développé se calcule sur :", ["la fibre intérieure", "la fibre neutre", "la fibre extérieure"], 1, "Seule la fibre neutre garde sa longueur."],
    ["Ouverture de V courante pour une tôle de 3 mm :", ["8 mm", "24 mm", "60 mm"], 1, "V ≈ 8 × e."],
    ["Le retour élastique est plus marqué sur :", ["l'acier doux en rayon serré", "l'inox et les aciers à haute limite", "le plomb"], 1, "Il croît avec la limite d'élasticité."]] },
  formage: { m: 'proc', bloc: ['S5'], pre: "Module « Pliage ».", obj: ["Calculer la longueur de débit d'une virole", "Développer un tronc de cône", "Décrire roulage, cintrage, emboutissage et méthodes de traçage"], q: [
    ["Virole Di = 800 mm, e = 8 mm. Longueur à débiter ?", ["2 513 mm", "2 538 mm", "2 563 mm"], 1, "L = π × (800 + 8) = 2 538 mm."],
    ["Le croquage sert à :", ["éviter le méplat aux bords", "réduire l'épaisseur", "souder plus vite"], 0, "Les bords sont pré-pliés avant roulage."],
    ["L'angle du secteur développé d'un cône vaut :", ["360° × sin φ", "360° × cos φ", "180° × tan φ"], 0, "L'arc π·D égale R·θ avec R = D/(2 sin φ)."]] }
};

/* VF (index.html V191, ligne 3152) */
D192.VF = {
  meca: [["Le module d'Young dépend de la nuance d'acier (S235 ou S355).", false, "E = 210 000 MPa pour tous les aciers de construction ; seule la résistance change."], ["À l'ELS, les charges ne sont pas majorées.", true, "Les flèches se vérifient sous G + Q."], ["Doubler la hauteur d'une section rectangulaire multiplie son inertie par 8.", true, "I = b·h³/12 : (2h)³ = 8h³."], ["Un poteau bi-encastré a une longueur de flambement de 2 L.", false, "0,5 L ; 2 L correspond au poteau en console."], ["En flexion simple, la contrainte est maximale sur l'axe neutre.", false, "Elle y est nulle."], ["Un tube rond ne déverse pas.", true, "Section fermée, identique dans toutes les directions."], ["1 MPa vaut 1 N/mm².", true, "C'est l'unité de contrainte des Eurocodes."], ["Le poids propre d'une poutre est une action variable.", false, "C'est une action permanente G."]],
  soud: [["La magnétoscopie convient à l'aluminium.", false, "Elle exige un matériau ferromagnétique."], ["Une QMOS s'obtient par des essais sur éprouvette.", true, "ISO 15614-1."], ["Le préchauffage augmente le risque de fissuration à froid.", false, "Il le réduit en ralentissant le refroidissement."], ["La gorge d'un cordon à côtés égaux vaut le côté divisé par √2.", true, "a = z / √2."], ["Le TIG utilise une électrode fusible.", false, "L'électrode de tungstène ne fond pas."], ["Le contrôle visuel précède toujours les autres CND.", true, "Il est fait sur 100 % des soudures."], ["Le soudage de l'inox émet du chrome VI.", true, "Captage à la source indispensable."]],
  conc: [["Une marge de 20 % du prix de vente revient à multiplier le prix de revient par 1,20.", false, "PV = PR / 0,8 = 1,25 × PR."], ["Les résistances d'une cheville se trouvent dans son ETE.", true, "Évaluation Technique Européenne du fabricant."], ["Un cahier des charges fonctionnel impose la solution technique.", false, "Il exprime le besoin, pas la solution."], ["Les frais généraux sont imputés à une seule affaire.", false, "Ils sont répartis sur toutes les affaires."], ["Une platine plus épaisse élargit la zone d'appui sur le béton.", true, "c = tp·√(fy/(3·fjd·γM0))."], ["L'acier issu de ferraille au four électrique émet en général moins de CO2 que l'acier de haut fourneau.", true, "Un peu plus de deux fois moins : 0,938 contre 2,211 kg éq. CO2 par kg (Base Carbone de l'ADEME)."]],
  prod: [["Un plan de prévention écrit est obligatoire à partir de 400 h de travaux sur 12 mois.", true, "Code du travail R4512-7."], ["Les EPI passent avant la protection collective.", false, "C'est l'inverse (L4121-2)."], ["Le TRS est le rapport du temps utile au temps d'ouverture.", true, "Taux de rendement synthétique."], ["Une dérogation peut être décidée sans l'accord du client.", false, "Elle demande son accord écrit."], ["Une tâche du chemin critique n'a aucune marge.", true, "Tout retard décale la fin."], ["Au-delà de 2,55 m de large, un transport routier devient exceptionnel.", true, "Code de la route."]],
  proc: [["L'oxycoupage coupe l'inox.", false, "La combustion du fer n'y est pas possible."], ["Le développé d'une pièce pliée se calcule sur la fibre neutre.", true, "Seule elle garde sa longueur."], ["Le retour élastique est plus faible sur l'inox que sur l'acier doux.", false, "Il est plus fort : limite d'élasticité plus élevée."], ["La longueur de débit d'une virole vaut π·(Di + e).", true, "Diamètre de la fibre moyenne."], ["Le jet d'eau crée une zone affectée thermiquement.", false, "Il n'échauffe pas la matière."], ["Le croquage se fait après le roulage.", false, "Avant, pour éviter les méplats."]]
};

/* ENG (index.html V191, ligne 3476) */
D192.ENG = { elu: 'ultimate limit state (ULS)', els: 'serviceability limit state (SLS)', actg: 'permanent action, dead load', actq: 'variable action, imposed load', comb: 'load combination', gamma: 'partial factor', contrainte: 'stress', deformation: 'strain', hooke: "Hooke's law", young: "Young's modulus", fy: 'yield strength', fu: 'ultimate tensile strength', poisson: "Poisson's ratio", elastique: 'elastic range', plastique: 'yielding', effn: 'axial force', effv: 'shear force', moment: 'bending moment', traction: 'tension', compression: 'compression', cisaillement: 'shear', flexion: 'bending', torsion: 'torsion', axeneutre: 'neutral axis', inertie: 'second moment of area', module: 'section modulus', giration: 'radius of gyration', elancement: 'slenderness', flambement: 'buckling', ncr: 'Euler critical load', lcr: 'buckling length', chi: 'reduction factor', imperfection: 'imperfections', deversement: 'lateral-torsional buckling', voilement: 'plate buckling', classe: 'cross-section class', fleche: 'deflection', appui: 'support', reaction: 'support reaction', pfs: 'equilibrium equations', iso: 'statically determinate / indeterminate', vonmises: 'von Mises criterion', taux: 'utilisation ratio', eurocode: 'Eurocodes', an: 'National Annex', nuance: 'steel grade', gorge: 'throat thickness', cordon: 'fillet weld', bab: 'butt weld', chanfrein: 'bevel, groove', dmos: 'WPS (welding procedure specification)', qmos: 'WPQR (procedure qualification record)', qsoudeur: 'welder qualification', coord: 'welding coordinator', zat: 'HAZ (heat-affected zone)', zf: 'weld metal, fusion zone', prechauffage: 'preheating', ce: 'carbon equivalent', energie: 'heat input', fissfroid: 'cold cracking', mag: 'MAG welding', tig: 'TIG welding', electrode: 'manual metal arc welding', saw: 'submerged arc welding', position: 'welding position', fdm: 'duty cycle, arc time ratio', depot: 'deposition rate', symb: 'welding symbol', defaut: 'weld imperfections', cnd: 'NDT (non-destructive testing)', vt: 'visual testing', pt: 'penetrant testing', mt: 'magnetic particle testing', ut: 'ultrasonic testing', rt: 'radiographic testing', iso5817: 'quality levels', exc: 'execution class', en1090: 'EN 1090', iso3834: 'ISO 3834', en10204: 'inspection certificate', cdcf: 'functional specification', cctp: 'technical specification', af: 'functional analysis', multicritere: 'decision matrix', dfm: 'design for manufacturing', cd: 'direct costs', pr: 'cost price', pv: 'selling price', marge: 'margin', fg: 'overheads', aleas: 'contingency', platine: 'base plate', cheville: 'anchor', ete: 'ETA (European Technical Assessment)', calage: 'grout', fck: 'concrete strength', tolerance: 'tolerance', gamme: 'process sheet, routing', nomenclature: 'bill of materials', debit: 'cutting to length', imbrication: 'nesting', ordo: 'scheduling', gantt: 'Gantt chart', tempsalloue: 'standard time', trs: 'OEE (overall equipment effectiveness)', nc: 'non-conformity', pdca: 'PDCA cycle', ishikawa: 'fishbone diagram', pareto: 'Pareto chart', '5s': '5S', smed: 'SMED', tracabilite: 'traceability', pdp: 'prevention plan', permisfeu: 'hot work permit', atex: 'explosive atmosphere', caces: 'equipment operator licence', epi: 'PPE (personal protective equipment)', protcoll: 'collective protection', desp: 'PED (Pressure Equipment Directive)', oxycoupage: 'oxy-fuel cutting', plasma: 'plasma cutting', laser: 'laser cutting', jeteau: 'waterjet cutting', saignee: 'kerf', pliage: 'press brake bending', rayonpli: 'bend radius', developpe: 'flat pattern, blank length', kfact: 'K-factor', retour: 'springback', roulage: 'plate rolling', croquage: 'pre-bending', cintrage: 'pipe/section bending', emboutissage: 'deep drawing, spinning', tracage: 'layout, development', piquage: 'branch connection', force: 'force', moment1: 'moment of a force, lever arm', couple: 'couple, torque', resultante: 'resultant', chrep: 'distributed load', chponct: 'point load', poutreg: 'beam', console: 'cantilever', portee: 'span', poteaug: 'column', treillis: 'truss', contrevent: 'bracing', entretoise: 'tie, strut', maintien: 'lateral restraint', raidisseur: 'stiffener', gousset: 'gusset plate', semelle: 'flange', ame: 'web', profile: 'hot-rolled section', profcreux: 'hollow section', effint: 'internal forces', diagramme: 'shear/moment diagram', ctrnorm: 'normal stress', ctrtang: 'shear stress', csecu: 'safety factor', allong: 'elongation at break', ductilite: 'ductility', fragilite: 'brittleness', resilience: 'impact toughness (Charpy)', durete: 'hardness', gmod: 'shear modulus', cdg: 'centre of gravity', huygens: 'parallel axis theorem', rotule: 'plastic hinge', mcr: 'elastic critical moment', raideur: 'stiffness', fatigue: 'fatigue', concentr: 'stress concentration', flexcomp: 'combined bending and axial force', it: 'torsion constant, warping', pdiam: 'bearing resistance', hr: 'preloaded bolt' };

/* DEFS (index.html V191, ligne 3610) */
D192.DEFS = {
  sou: ['Soufflures', '2011', ['Courant d\'air, débit de gaz trop faible ou trop fort', 'Buse encrassée, fuite sur le circuit', 'Pièce grasse, humide, peinte ou oxydée', 'Arc trop long, électrodes humides'], ['Abriter le poste, régler le débit', 'Nettoyer la buse, vérifier les raccords', 'Dégraisser et sécher le joint', 'Raccourcir l\'arc, étuver les électrodes basiques'], 'VT si débouchant, RT'],
  can: ['Caniveaux et morsures', '5011', ['Intensité ou tension trop élevée', 'Vitesse d\'avance trop rapide', 'Angle de torche incorrect, arc trop long'], ['Baisser l\'intensité', 'Ralentir, marquer un temps sur les bords', 'Corriger l\'angle, raccourcir l\'arc'], 'VT'],
  mdp: ['Manque de pénétration', '4021', ['Intensité trop faible, avance trop rapide', 'Chanfrein trop étroit, talon trop fort, jeu insuffisant', 'Pièce épaisse et froide'], ['Augmenter l\'intensité, ralentir', 'Revoir la préparation', 'Préchauffer si nécessaire'], 'UT, RT, VT envers'],
  col: ['Collage, manque de fusion', '401', ['Énergie insuffisante, bain qui devance l\'arc', 'Mauvais angle, chanfrein mal accessible', 'Court-circuit en forte épaisseur'], ['Augmenter l\'énergie, garder l\'arc sur le bain', 'Corriger l\'angle, ouvrir le chanfrein', 'Passer en pulvérisation ou pulsé'], 'UT, macrographie'],
  inc: ['Inclusions de laitier', '301', ['Laitier mal retiré entre passes', 'Cordon trop bombé, caniveau retenant le laitier', 'Courant trop faible'], ['Piquer et brosser à chaque passe', 'Meuler les reliefs', 'Augmenter l\'intensité'], 'RT, UT'],
  tun: ['Inclusion de tungstène', '3041', ['Électrode touchant le bain', 'Amorçage par contact, intensité trop forte pour le Ø'], ['Écarter l\'électrode, affûter', 'Amorçage haute fréquence, Ø adapté'], 'RT'],
  fch: ['Fissuration à chaud', '100 (famille des fissures ; 1011 = fissure longitudinale dans le métal fondu)', ['Soufre ou phosphore, joint étroit et profond', 'Cordon trop petit, cratère de fin non rempli', 'Apport incompatible'], ['Élargir le chanfrein, cordon plus large', 'Remplir le cratère par un léger retour', 'Apport adapté, électrode basique'], 'PT, MT, RT'],
  ffr: ['Fissuration à froid', '100', ['Hydrogène (humidité, rouille, graisse)', 'Structure dure : refroidissement rapide, CE élevé', 'Bridage et tensions internes'], ['Électrodes basiques étuvées, pièces propres', 'Préchauffer, refroidir lentement', 'Séquence moins bridée, contrôle différé'], 'MT, UT, 48 h après'],
  pro: ['Projections', '602', ['Courant trop fort, arc trop long', 'Gaz inadapté, soufflage magnétique', 'Mode globulaire'], ['Régler intensité et tension', 'Gaz plus riche en argon, déplacer la masse', 'Changer de plage de transfert'], 'VT'],
  eff: ['Effondrement, trou', '509 (effondrement) ; 510 (trou)', ['Vitesse trop lente sur tôle mince', 'Intensité trop élevée, jeu trop grand'], ['Accélérer, souder par points ou pulsé', 'Réduire l\'intensité et le jeu'], 'VT'],
  sur: ['Surépaisseur ou convexité', '502', ['Trop de métal déposé, vitesse trop lente', 'Tension trop basse'], ['Accélérer', 'Augmenter la tension, mouiller les bords'], 'VT, jauge'],
  anc: ['Défaut d\'alignement', '507', ['Pièces mal maintenues, pointage insuffisant', 'Retrait non anticipé'], ['Brider et pointer en séquence', 'Contre-flèche, soudage symétrique'], 'VT, jauge'],
  pol: ['Pollution ferreuse (inox)', '—', ['Outils ou brosses ayant servi sur l\'acier', 'Projections d\'acier, stockage mixte'], ['Outillage dédié inox', 'Décaper et passiver, séparer les stocks'], 'Test ferroxyl'],
  ten: ['Teintes d\'oxydation (inox)', '—', ['Protection envers ou traînante insuffisante', 'Température trop élevée'], ['Purger, ajouter une protection', 'Limiter l\'énergie, décaper-passiver'], 'VT, nuancier']
};

/* SOUD_M (index.html V191, ligne 4090) */
D192.SOUD_M = [
  ['ac', 'Acier doux S235, S275', 'Acier', 5, '111, 135, 136, 138, 121, 141', 'G 42 4 M21 3Si1, E 42 B', 'M21', 'Aucun jusqu\'à 25 mm environ', '250 °C', 'Rouille et humidité : soufflures.', 'Très tolérant, le matériau de référence.'],
  ['s355', 'Acier S355', 'Acier', 4, '111, 135, 136, 121', 'G 46 4 M21 4Si1, E 46 B', 'M21', 'Selon CE et épaisseur (EN 1011-2)', '250 °C', 'Fissuration à froid sur fortes épaisseurs.', 'Électrodes basiques étuvées.'],
  ['hle', 'Acier haute limite S690, S960', 'Acier', 3, '135, 136, 111', 'Apport à limite adaptée, bas hydrogène', 'M21', 'Selon fabricant, 100 à 200 °C', 'Plage serrée du fabricant', 'Fissuration à froid, perte de résistance si énergie excessive.', 'Respecter la fenêtre d\'énergie, souvent t8/5 imposé.'],
  ['us', 'Tôle anti-usure 400, 500 HB', 'Acier', 2, '135, 111', 'Apport tendre ou inox 307', 'M21', 'Selon fabricant et épaisseur', 'Inférieure à 200 °C', 'Fissuration à froid, adoucissement.', 'Hydrogène très bas.'],
  ['crmo', 'Acier Cr-Mo 16Mo3, 13CrMo4-5', 'Acier', 3, '141, 111, 135', 'Apport Mo ou CrMo1', 'M21 ou I1', '100 à 200 °C', '300 °C', 'Fissuration à froid, fragilisation au revenu.', 'Traitement après soudage selon épaisseur et code.'],
  ['pat', 'Acier patinable S355J2W', 'Acier', 4, '135, 136, 111', 'Apport Ni-Cu patinable', 'M21', 'Selon épaisseur', '250 °C', 'Cordon d\'aspect différent, coulures.', 'Apport patinable sur les passes visibles.'],
  ['gal', 'Acier galvanisé', 'Acier', 3, '135, 136, 111', 'Fil courant, gaz M21', 'M21', 'Aucun', '—', 'Fumées de zinc, soufflures, perte de protection.', 'Retirer le zinc au joint, captage obligatoire, retoucher.'],
  ['fon', 'Fonte grise, fonte GS', 'Fonte', 2, '111', 'Électrode base nickel (Ni, NiFe)', '—', 'Petits cordons à froid ou préchauffage 200 à 400 °C', 'Pièce à peine tiède à froid', 'Fissuration, zone dure.', 'Cordons courts martelés, refroidissement lent.'],
  ['aus', 'Inox austénitique 304L, 316L', 'Inox', 4, '141, 131, 135, 111', '308LSi, 316LSi', 'I1, M12', 'Aucun', '150 °C', 'Déformation, carbures de chrome, teintes, pollution ferreuse.', 'Nuance L, protection envers, décapage-passivation.'],
  ['fer', 'Inox ferritique 430, 1.4016', 'Inox', 3, '141, 135', '430LNb ou 308L', 'I1, M12', 'Aucun à 150 °C', '150 °C', 'Grossissement du grain, fragilité.', 'Énergie basse, stabilisé au titane ou niobium.'],
  ['mar', 'Inox martensitique 410, 420', 'Inox', 2, '141, 111', '410NiMo ou austénitique', 'I1', '200 à 300 °C', '300 °C', 'Trempe, fissuration à froid.', 'Traitement après soudage.'],
  ['dup', 'Duplex 2205 (1.4462)', 'Inox', 3, '141, 135, 111', '22 9 3 N L (2209)', 'I1 + N2, M12', 'Aucun', '150 °C', 'Déséquilibre ferrite-austénite, phases fragiles.', 'Énergie 0,5 à 2,5 kJ/mm, azote dans le gaz.'],
  ['sdu', 'Super-duplex 2507', 'Inox', 2, '141', '25 9 4 N L (2594)', 'I1 + N2', 'Aucun', '100 °C', 'Phases sigma si trop chaud.', 'Fenêtre étroite, contrôle des temps de refroidissement.'],
  ['a5', 'Aluminium série 5000 (5754, 5083)', 'Aluminium', 4, '131, 141', '5356, 5183', 'I1, I3', 'Aucun, 50 à 100 °C si épais', '100 °C', 'Soufflures, oxyde, fissuration à chaud.', 'Brossage inox dédié juste avant soudage, gaine téflon.'],
  ['a6', 'Aluminium série 6000 (6060, 6082)', 'Aluminium', 3, '131, 141', '4043, 5356', 'I1, I3', 'Aucun', '100 °C', 'Fissuration à chaud, perte de résistance de la ZAT.', 'Ne jamais souder sans apport.'],
  ['a7', 'Aluminium 2000, 7075', 'Aluminium', 1, 'Soudage par friction, rivetage', 'À proscrire à l\'arc pour le 7075 et 2024', '—', '—', '—', 'Fissuration à chaud sévère.', 'Préférer l\'assemblage mécanique.'],
  ['ti', 'Titane grade 2, grade 5', 'Non-ferreux', 3, '141, plasma, laser', 'Apport de même grade', 'I1 très pur', 'Aucun', '150 °C', 'Contamination par l\'air : cordon bleu ou gris fragile.', 'Protection totale : endroit, envers, traînante. Propreté absolue.'],
  ['cu', 'Cuivre', 'Non-ferreux', 2, '141, 131', 'CuSn, CuSi, CuAg', 'I1, I3 (hélium utile)', '200 à 500 °C au-delà de 3 mm', 'Selon épaisseur', 'Chaleur évacuée, manque de fusion, soufflures.', 'Cuivre désoxydé (Cu-DHP), fort préchauffage.'],
  ['lai', 'Laiton', 'Non-ferreux', 2, '141, brasage', 'CuSi3, CuSn, brasure', 'I1', '200 à 300 °C selon teneur', 'Selon alliage', 'Le zinc s\'évapore : soufflures et fumées dangereuses.', 'Le brasage est souvent préférable, captage indispensable.'],
  ['bro', 'Bronze, cupro-aluminium', 'Non-ferreux', 3, '141, 131', 'CuAl8, CuSn6', 'I1, I3', 'Pièces épaisses seulement', 'Selon alliage', 'Fissuration à chaud, oxydes.', 'Décaper soigneusement.'],
  ['cuni', 'Cupronickel 90/10, 70/30', 'Non-ferreux', 4, '141, 131', 'CuNi30', 'I1, I3', 'Aucun', '150 °C', 'Soufflures si pollution.', 'Très bonne tenue à l\'eau de mer.'],
  ['ni', 'Nickel et alliages (Inconel 625)', 'Non-ferreux', 3, '141, 131, 111', 'NiCr22Mo9Nb', 'I1, I3', 'Aucun', '150 °C', 'Fissuration à chaud si soufre, bain peu fluide.', 'Propreté absolue, chanfrein plus ouvert.'],
  ['mg', 'Magnésium', 'Non-ferreux', 2, '141', 'AZ61, AZ92', 'I1, I3', '150 à 300 °C selon alliage', 'Selon alliage', 'Risque d\'inflammation des copeaux, fissuration.', 'Copeaux éliminés, zone sans point chaud.']
];

/* AXES (index.html V191, ligne 4426) */
D192.AXES = [
  ['A1', 'Fiabilité', 'Faire relire les données techniques par un coordinateur en soudage et un formateur', 'ISO 5817, EN 1092-1, soudabilité, réglages et DESP ont été saisis sans la norme sous les yeux : une erreur s\'apprendrait comme une vérité.', 'Fort', 'Faible', 'Maintenant'],
  ['A2', 'Fiabilité', 'Tester à plusieurs comptes réels', 'Gantt, registre, DMOS, gammes et résultats sont vérifiés en local, jamais à plusieurs. Prévoir une séance avec trois apprenants.', 'Fort', 'Faible', 'Maintenant'],
  ['A3', 'Évaluation', 'Ajouter des études de cas à la banque de questions', 'La banque atteint 15 QCM et 3 vrai ou faux par module. Il manque encore des cas complets à plusieurs questions, où l\'on raisonne sur une situation d\'affaire.', 'Fort', 'Moyen', 'Maintenant'],
  ['A4', 'Évaluation', 'Noter hors de la page pour les épreuves importantes', 'Les corrigés sont dans le code de la page : une personne avertie peut les lire. Pour une note qui compte, garder la surveillance en salle ou un correcteur côté serveur.', 'Fort', 'Fort', 'Ensuite'],
  ['A5', 'Évaluation', 'Attribuer les résultats au compte plutôt qu\'au nom saisi', 'Le nom se tape à la main : confusion et usurpation restent possibles. L\'identité du compte devrait s\'afficher au formateur.', 'Moyen', 'Faible', 'Ensuite'],
  ['A6', 'Métier', 'Relier les outils autour de l\'affaire', 'Gamme, mise en barre, planning, DMOS et chiffrage ne se parlent pas encore : on ressaisit. La nomenclature devrait alimenter la mise en barre, la gamme le planning et le chiffrage.', 'Fort', 'Moyen', 'Ensuite'],
  ['A7', 'Métier', 'Saisir le vrai outillage et les abaques de l\'atelier', 'Poinçons, blocs multi-V, force de la presse et abaque ΔL sont encore génériques. Il faut les références réelles relevées sur les machines.', 'Fort', 'Faible', 'Maintenant'], ['A17', 'Métier', 'Actualiser le planning sans manipulation', 'Le serveur Net-YParéo ne permet pas la lecture directe depuis la page : il faut télécharger puis importer le fichier. Un petit relais sécurisé, ou l\'accord du CFA, supprimerait ce geste.', 'Moyen', 'Moyen', 'Plus tard'], ['A18', 'Pédagogie', 'Tester l\'ergonomie avec de vrais apprentis', 'La nouvelle interface n\'a pas encore été observée en situation réelle : temps pour trouver un outil, incompréhensions, usage sur téléphone en atelier.', 'Fort', 'Faible', 'Maintenant'],
  ['A8', 'Métier', 'Domaine de validité QMOS et qualification soudeur', 'Le DMOS se remplit sans vérifier qu\'il reste dans le domaine d\'une QMOS (épaisseur, groupe, position).', 'Moyen', 'Moyen', 'Plus tard'],
  ['A9', 'Pédagogie', 'Couvrir les UE sans module propre', 'USCM09 (communication), USCM0A (anglais) et USCM07 (recherche-entreprises, propriété industrielle) n\'ont pas de module : 12 ECTS sans parcours guidé. UAME0V reste l\'activité en entreprise, ce n\'est pas un manque.', 'Fort', 'Moyen', 'Ensuite'],
  ['A10', 'Pédagogie', 'Exercices corrigés par étapes', 'Le cours montre la méthode, les QCM vérifient le résultat. Manque l\'entre-deux : refaire un calcul pas à pas avec aide progressive.', 'Fort', 'Moyen', 'Ensuite'],
  ['A11', 'Pédagogie', 'Répétition espacée à l\'échelle du compte', 'Les évaluations reposent déjà d\'abord les questions ratées, puis les inédites, mais cette mémoire reste sur l\'appareil. Elle devrait suivre le compte et nourrir le défi du jour.', 'Moyen', 'Moyen', 'Ensuite'],
  ['A12', 'Ergonomie', 'Tester sur téléphone en atelier', 'Les tableaux larges et la 3D automatique pèsent sur téléphone. Prévoir un démarrage en 2D sur petit écran et un mode gants.', 'Moyen', 'Faible', 'Ensuite'],
  ['A13', 'Accessibilité', 'Audit clavier et lecteur d\'écran', 'Les animations et la 3D n\'ont pas d\'équivalent texte complet ; c\'est aussi attendu par Qualiopi (indicateur 26).', 'Moyen', 'Moyen', 'Plus tard'],
  ['A14', 'Technique', 'Découper le code et retirer le code mort', 'Un seul fichier très lourd, construit par ajouts successifs, avec d\'anciennes fonctions encore présentes. Chaque évolution devient plus risquée et plus longue à charger.', 'Moyen', 'Fort', 'Plus tard'],
  ['A15', 'Technique', 'Hors ligne et dépendances', 'La 3D et les PDF dépendent de bibliothèques chargées en ligne : sans réseau en atelier, ces fonctions tombent.', 'Moyen', 'Moyen', 'Plus tard'],
  ['A16', 'Données', 'Sauvegarde et droits fins', 'Toute personne autorisée à interagir peut modifier ou supprimer les affaires des autres. Prévoir propriétaire par affaire, corbeille et export global.', 'Fort', 'Moyen', 'Ensuite']
];

/* QB2 (index.html V191, ligne 4465) */
D192.QB2 = {
statique: [
["Dans le plan, une articulation offre :","2 réactions",["1 réaction","3 réactions"],"Deux efforts bloqués, la rotation reste libre."],
["Dans le plan, un appui simple à rouleau offre :","1 réaction",["2 réactions","3 réactions"],"Seul le déplacement perpendiculaire à l'appui est bloqué."],
["L'équilibre d'un solide dans le plan s'écrit avec :","3 équations : ΣFx, ΣFy et ΣM",["2 équations : ΣFx et ΣFy","1 équation : ΣM seule"],"Deux projections de forces et un moment."],
["Une force de 10 kN agit avec un bras de levier de 2 m. Son moment :","20 kN·m",["5 kN·m","12 kN·m"],"M = F × d."],
["Le poids propre d'une structure est une action :","permanente",["variable","accidentelle"],"Il reste présent pendant toute la vie de l'ouvrage."],
["La neige sur une toiture est une action :","variable",["permanente","de montage"],"Son intensité change au fil du temps."],
["Une tôle d'acier de 1 m² et 10 mm d'épaisseur pèse environ :","78,5 kg",["7,85 kg","785 kg"],"0,01 m³ × 7 850 kg/m³."],
["Poutre de 6 m sur deux appuis, 5 kN/m répartis. Réaction par appui :","15 kN",["30 kN","7,5 kN"],"Charge totale 30 kN, partagée par symétrie."],
["Poutre sur deux appuis, 10 kN au milieu. Réaction par appui :","5 kN",["10 kN","2,5 kN"],"La charge centrée se partage également."],
["Une structure hyperstatique possède :","plus d'inconnues que d'équations",["autant d'inconnues que d'équations","moins d'inconnues que d'équations"],"La statique seule ne suffit plus : il faut les déformations."],
["Une structure hypostatique :","peut bouger, elle forme un mécanisme",["est plus rigide qu'une structure isostatique","reprend mieux les charges horizontales"],"Il lui manque des liaisons pour être stable."],
["Une charge de 1 tonne correspond à environ :","10 kN",["1 kN","100 kN"],"1 000 kg × 9,81 m/s² ≈ 9,8 kN."]],
bases: [
["1 MPa équivaut à :","1 N/mm²",["1 kN/mm²","1 N/m²"],"Conversion à connaître par cœur."],
["La limite d'élasticité d'un S355 de faible épaisseur vaut :","355 MPa",["235 MPa","490 MPa"],"Le nombre de la nuance est fy en MPa pour les épaisseurs courantes. 490 MPa est sa résistance à la traction fu jusqu'à 40 mm, dans le tableau 3.1 de l'annexe nationale de la NF EN 1993-1-1."],
["Le module d'Young de l'acier vaut environ :","210 000 MPa",["21 000 MPa","70 000 MPa"],"70 000 MPa correspond à l'aluminium."],
["En flexion, la contrainte normale maximale se situe :","sur les fibres extrêmes",["sur la fibre neutre","au centre de l'âme"],"Elle croît linéairement avec la distance à la fibre neutre."],
["Une force parallèle à la section produit :","du cisaillement",["de la traction","de la compression"],"La contrainte est alors tangentielle."],
["Les vérifications ELS concernent :","la déformation et le confort",["la ruine de l'élément","la seule stabilité au feu"],"Service : flèche, vibrations, aspect."],
["La combinaison ELS caractéristique courante s'écrit :","G + Q",["1,35 G + 1,5 Q","1,5 G + 1,35 Q"],"Les charges y sont sans coefficient majorateur."],
["Un taux de travail de 0,85 signifie que l'élément :","utilise 85 % de sa résistance",["a dépassé sa limite de 15 %","a perdu 85 % de sa résistance"],"Sollicitation divisée par résistance."],
["Une note de calcul commence par :","les hypothèses : charges, matériaux, normes",["le dessin de fabrication définitif","le prix de revient de l'ouvrage"],"Sans hypothèses, le résultat n'est pas vérifiable."],
["Le moment résistant élastique d'une section vaut :","Wel × fy / γM0",["Wel × fu × γM0","A × fy / γM0"],"A × fy / γM0 est la résistance en traction."],
["Le flambement est un risque propre aux éléments :","comprimés",["tendus","uniquement cisaillés"],"Une pièce tendue tend au contraire à se redresser."],
["Pour la résistance des sections, γM0 vaut en général en acier :","1,0",["1,25","1,5"],"1,25 est γM2, utilisé pour les assemblages."]],
maths: [
["1 kN/m vaut :","1 N/mm",["10 N/mm","1 000 N/mm"],"1 000 N sur 1 000 mm."],
["300 MPa valent :","30 kN/cm²",["3 kN/cm²","300 kN/cm²"],"1 kN/cm² = 10 MPa."],
["sin 30° vaut :","0,5",["0,707","0,866"],"Valeur remarquable."],
["10 kN inclinés à 60° de l'horizontale. Composante horizontale :","5 kN",["8,66 kN","10 kN"],"F × cos 60°."],
["Le périmètre d'un tube de Ø 200 mm vaut environ :","628 mm",["314 mm","1 256 mm"],"π × D."],
["L'aire d'un disque de Ø 100 mm vaut environ :","7 854 mm²",["31 416 mm²","314 mm²"],"π × D² / 4."],
["Une pente de 5 % sur 10 m correspond à un dénivelé de :","0,5 m",["5 m","0,05 m"],"10 × 0,05."],
["Rectangle b = 100 mm, h = 200 mm : moment quadratique autour de l'axe fort :","66,7 × 10⁶ mm⁴",["16,7 × 10⁶ mm⁴","33,3 × 10⁶ mm⁴"],"b × h³ / 12."],
["Le module élastique d'un rectangle vaut :","b × h² / 6",["b × h³ / 6","b × h / 2"],"I divisé par h/2."],
["Un profil pèse 50 kg pour 4 m. Pour 10 m :","125 kg",["100 kg","200 kg"],"12,5 kg/m × 10 m."],
["Le théorème de Huygens (Steiner) s'écrit :","I = I₀ + A × d²",["I = I₀ + A × d","I = I₀ × A × d²"],"La distance intervient au carré."],
["Longueur horizontale 2 000 mm, angle 45° : la hauteur vaut :","2 000 mm",["1 414 mm","2 828 mm"],"h = L × tan 45° = L."]],
metaux: [
["La masse volumique de l'aluminium vaut environ :","2 700 kg/m³",["7 850 kg/m³","8 900 kg/m³"],"Environ trois fois moins que l'acier."],
["Dans S355, le nombre 355 indique :","la limite d'élasticité minimale en MPa",["la résistance à la rupture minimale en MPa","la température maximale d'emploi"],"Limite garantie pour les faibles épaisseurs."],
["Le symbole J2 dans S355J2 garantit :","27 J à −20 °C",["27 J à 20 °C","40 J à −40 °C"],"JR : 20 °C, J0 : 0 °C, J2 : −20 °C."],
["Le L de l'inox 304L indique :","une teneur réduite en carbone",["une teneur accrue en chrome","une aptitude au laminage"],"Il limite la précipitation de carbures au soudage."],
["Le 316 se distingue du 304 surtout par :","l'ajout de molybdène",["l'absence de nickel","l'ajout de plomb"],"Le molybdène améliore la tenue à la corrosion par piqûres."],
["L'élément principal des alliages d'aluminium de série 5000 est :","le magnésium",["le cuivre","le silicium seul"],"Exemple : 5083, courant en construction soudée."],
["Quand le carbone augmente dans un acier :","la dureté monte, la soudabilité baisse",["la dureté baisse, la soudabilité monte","seule la couleur change"],"Le risque de trempe en ZAT augmente."],
["L'essai de traction fournit :","Re, Rm et l'allongement A %",["la dureté Vickers uniquement","l'énergie de rupture à froid"],"La résilience vient de l'essai Charpy."],
["La fonte se soude difficilement à cause de :","sa forte teneur en carbone",["sa faible masse volumique","son absence de fer"],"Risque élevé de fissuration."],
["Un inox duplex présente une structure :","austéno-ferritique",["entièrement martensitique","entièrement perlitique"],"Environ moitié austénite, moitié ferrite."],
["Une pièce d'alu fixée sur de l'inox en milieu humide : quel métal se corrode ?","l'aluminium",["l'inox","aucun des deux"],"Le métal le moins noble du couple galvanique se dégrade."],
["Un acier patinable comme le S355J2W :","forme une couche d'oxyde protectrice",["ne s'oxyde jamais","doit rester toujours immergé"],"La patine ralentit la corrosion, sous conditions d'emploi."]],
plans: [
["À l'échelle 1:10, 1 cm sur le plan représente :","10 cm réels",["1 cm réel","1 mm réel"],"Le rapport est dessin : réel."],
["Un trait interrompu fin représente :","une arête cachée",["un axe de symétrie","une ligne de cote"],"Le trait mixte fin sert pour les axes."],
["Un trait mixte fin représente :","un axe",["une arête vue","une hachure"],"Axes et plans de symétrie."],
["En projection européenne, la vue de dessus se place :","sous la vue de face",["au-dessus de la vue de face","à droite de la vue de face"],"La vue est projetée à l'opposé de l'observateur."],
["Les hachures indiquent :","la matière coupée",["une surface peinte","une zone à souder"],"Elles apparaissent sur les coupes et sections."],
["La nomenclature liste :","repères, quantités, matières",["soudeurs, dates, salaires","seulement les cotes"],"Elle lie le plan aux approvisionnements."],
["Sur un symbole, le cercle au coude de la flèche signifie :","soudure tout autour",["soudure sur chantier","contrôle obligatoire"],"Le drapeau, lui, indique le chantier."],
["Dans l'ISO 2553 système A, un symbole placé sur le trait interrompu vise :","le côté opposé à la flèche",["le côté de la flèche","les deux côtés"],"Le trait continu correspond au côté de la flèche."],
["Le triangle sur la ligne de référence désigne :","un cordon d'angle",["un chanfrein en V","un point de soudure"],"Il rappelle la section du cordon."],
["Le passage d'un plan de l'indice A à l'indice B signale :","une modification du plan",["une échelle différente","un changement de format"],"La zone modifiée se note dans le tableau d'indices."],
["Le format A3 mesure :","297 × 420 mm",["210 × 297 mm","420 × 594 mm"],"210 × 297 est l'A4 et 420 × 594 l'A2."],
["Le cartouche doit contenir au minimum :","titre, échelle, repère, indice",["uniquement le logo","toutes les cotes"],"Il identifie le document sans ambiguïté."]],
cotation: [
["Selon ISO 2768-m, la tolérance d'une cote de 50 mm vaut :","±0,3 mm",["±0,1 mm","±0,8 mm"],"Tranche de 30 à 120 mm."],
["Une cote de 100 +0,5/−0,1 se règle de préférence à :","100,2 mm",["100,0 mm","100,5 mm"],"Le milieu de la tolérance laisse le plus de marge."],
["L'intervalle de tolérance d'une cote 20 ±0,2 vaut :","0,4 mm",["0,2 mm","0,1 mm"],"Écart total entre mini et maxi."],
["Une cote entre parenthèses est :","une cote auxiliaire d'information",["une cote à tolérance serrée","une cote à contrôler en priorité"],"Elle n'est pas à contrôler ni à respecter."],
["Une chaîne de cotes fermée pose problème car :","une cote est de trop et contredit les autres",["elle manque d'une cote pour fabriquer","elle impose un format plus grand"],"Il faut laisser une cote libre."],
["La planéité est une tolérance :","de forme, sans référence",["de position, avec référence","d'orientation, avec référence"],"Elle ne compare la surface qu'à elle-même."],
["La perpendicularité est une tolérance :","d'orientation, avec référence",["de forme, sans référence","de dimension uniquement"],"Elle se rapporte à une surface ou un axe de référence."],
["La référence de cotation se choisit d'abord selon :","la fonction et l'assemblage",["le coin le plus proche du cartouche","le plus petit trou de la pièce"],"Elle correspond à la surface qui positionne la pièce."],
["3 cotes à ±0,3 mm : cumul statistique en série :","environ ±0,52 mm",["±0,9 mm","±0,3 mm"],"√3 × 0,3 ; le pire cas donnerait ±0,9 mm."],
["Selon ISO 13920 classe B, une cote de 500 mm a pour tolérance :","±3 mm",["±1 mm","±9 mm"],"Tranche de 400 à 1 000 mm."],
["Resserrer les tolérances sans besoin fonctionnel :","augmente le coût de fabrication et de contrôle",["réduit toujours le prix de la pièce","supprime le besoin de contrôler"],"La précision se paie : on la réserve aux fonctions."]],
aerer: [
["La première ligne de cote se place à environ :","8 à 10 mm de la pièce",["1 à 2 mm de la pièce","40 à 50 mm de la pièce"],"Assez loin pour rester lisible, assez près pour rester liée."],
["Les lignes d'attache se tracent en :","trait continu fin",["trait continu fort","trait mixte fort"],"Elles doivent passer au second plan."],
["Pour montrer une forme intérieure, on préfère :","une coupe",["des pointillés multiples","une note descriptive"],"La coupe se lit bien mieux."],
["Pour une pièce longue à section constante, on utilise :","une vue interrompue",["une échelle de 1:500","une vue sans cotes"],"La cote reste la vraie longueur."],
["Une ligne d'attache doit croiser une cote : on :","interrompt la ligne d'attache",["supprime la cote","écrit la cote plus petite"],"La cote reste continue et lisible."],
["Les notes générales se regroupent :","près du cartouche",["dans chaque vue","au dos du plan"],"On les trouve toujours au même endroit."],
["Une vue isométrique sert surtout à :","comprendre la forme, à titre d'information",["porter toutes les cotes de fabrication","remplacer toutes les autres vues"],"On y évite les cotes."],
["Les contours vus se tracent en :","trait continu fort",["trait continu fin","trait interrompu"],"Le contraste fait ressortir la forme."],
["Pour un ensemble soudé complexe, on prévoit :","ensemble, plans de repères et nomenclature",["une seule feuille avec tout dessus","la nomenclature sans aucun plan"],"Chaque niveau d'information a sa place."],
["Une zone dense se traite avec un détail à l'échelle :","5:1",["1:5","1:50"],"5:1 agrandit ; 1:5 réduit."],
["Pour vérifier qu'un plan est lisible, on :","l'imprime au format réel",["zoome à 400 % sur l'écran","supprime les tolérances"],"L'écran masque les problèmes de densité."],
["Une série de 3 pas de 40 mm se note de préférence :","3 × 40 (= 120)",["40 40 40 40","120 / 40 / 3"],"La répétition se lit d'un coup d'œil."]],
decoupe: [
["L'oxycoupage repose sur :","la combustion du fer dans l'oxygène",["l'érosion par un abrasif","la fusion par arc électrique"],"Il faut un oxyde qui fond moins haut que le métal."],
["L'oxycoupage convient bien :","aux aciers au carbone de forte épaisseur",["aux tôles d'aluminium fines","aux inox austénitiques"],"Inox et aluminium forment des oxydes réfractaires."],
["Le plasma coupe :","les métaux conducteurs",["seulement les matières plastiques","toutes matières, même isolantes"],"L'arc doit se fermer sur la pièce."],
["Pour découper une tôle d'acier fine très précisément, on choisit :","le laser",["l'oxycoupage manuel","le gougeage arc-air"],"Saignée fine et petite ZAT."],
["Le jet d'eau abrasif est choisi pour :","éviter tout effet thermique",["sa grande vitesse sur tôle mince","son prix horaire très bas"],"Il coupe aussi des matériaux sensibles à la chaleur."],
["La cisaille guillotine produit :","une coupe droite sans saignée",["une coupe courbe à tout rayon","une coupe avec forte ZAT"],"Pas de perte de matière, mais pas de contour."],
["Pour débiter des profilés en atelier, on utilise surtout :","la scie à ruban",["le jet d'eau","la cisaille guillotine"],"Bon marché, coupe propre et d'équerre."],
["Sur une cisaille, un jeu entre lames trop grand donne :","des bavures importantes",["une coupe plus précise","une force nulle"],"Le jeu se règle selon l'épaisseur."],
["Pour découper 150 mm d'acier S355, le plus économique est en général :","l'oxycoupage",["le laser fibre","la cisaille"],"Il garde sa vitesse en très forte épaisseur."],
["Le bord d'une coupe thermique sur acier peut être :","durci par la trempe locale",["adouci comme après un recuit complet","exempt de toute modification"],"On le meule si le soudage ou le pliage l'exigent."],
["L'imbrication sert à :","réduire les chutes de tôle",["augmenter l'épaisseur coupée","supprimer la saignée"],"Plus de pièces par tôle, moins de déchets."],
["Sur l'aluminium, le laser fibre est préféré car :","il gère mieux les métaux réfléchissants",["il fait fondre l'oxyde par réaction chimique","il travaille sans aucun gaz de coupe"],"Sa longueur d'onde est mieux absorbée que celle du CO₂."]],
poutre: [
["Poutre sur deux appuis sous charge répartie : moment maximal :","q × L² / 8",["q × L² / 2","q × L / 2"],"À mi-portée."],
["Poutre sur deux appuis sous charge répartie : effort tranchant maximal :","q × L / 2",["q × L² / 8","q × L / 8"],"Aux appuis."],
["Poutre sur deux appuis, charge P au milieu : moment maximal :","P × L / 4",["P × L / 8","P × L / 2"],"Réaction P/2 fois L/2."],
["Flèche d'une poutre simple sous charge répartie :","5 q L⁴ / (384 E I)",["q L³ / (48 E I)","q L² / (8 E I)"],"Le terme L³/48 correspond à une charge ponctuelle centrée."],
["Console de longueur L, charge P en bout : moment à l'encastrement :","P × L",["P × L / 4","P × L / 8"],"Le bras de levier est entier."],
["Sous charge répartie, l'effort tranchant s'annule :","là où le moment est maximal",["là où le moment est nul","sur les appuis"],"V est la dérivée de M."],
["On place un IPE âme verticale car :","l'inertie forte est utilisée",["il est plus léger ainsi","il se soude plus facilement"],"Même masse, bien plus d'inertie."],
["Le déversement se réduit en :","maintenant la semelle comprimée",["allongeant la portée sans appui","retirant les raidisseurs"],"Pannes et butons limitent la longueur de déversement."],
["IPE 200 (Wpl ≈ 221 cm³) en S235 : Mpl,Rd vaut environ :","52 kN·m",["221 kN·m","24 kN·m"],"221 × 10³ mm³ × 235 MPa."],
["Limite de flèche L/200 pour une portée de 6 m :","30 mm",["12 mm","300 mm"],"6 000 / 200."],
["Si l'on double I, la flèche :","est divisée par 2",["est divisée par 4","ne change pas"],"Elle est inversement proportionnelle à I."],
["Dans un IPE fléchi, le tranchant est repris surtout par :","l'âme",["les semelles","les congés"],"Les semelles reprennent surtout le moment."]],
poteau: [
["La charge critique d'Euler vaut :","π² E I / Lcr²",["π E I / Lcr","E I / Lcr³"],"Elle dépend de la rigidité, pas de la nuance."],
["Si Lcr double, Ncr :","est divisée par 4",["est divisée par 2","reste identique"],"Lcr intervient au carré."],
["Poteau bi-encastré : Lcr vaut :","0,5 L",["2 L","L"],"Cas théorique le plus favorable."],
["Poteau bi-articulé : Lcr vaut :","L",["0,7 L","2 L"],"Le cas de référence d'Euler."],
["Poteau encastré en pied, articulé en tête : Lcr vaut :","0,7 L",["0,5 L","2 L"],"Cas intermédiaire."],
["L'élancement s'écrit :","Lcr / i",["i / Lcr","A / Lcr"],"i est le rayon de giration."],
["Le coefficient χ est compris :","entre 0 et 1",["entre 1 et 2","entre 1,0 et 1,35"],"Il réduit la résistance de section."],
["La résistance au flambement s'écrit :","χ × A × fy / γM1",["A × fu / γM2","χ × Wel × fu"],"Vérification Eurocode 3 en compression."],
["Un contreventement agit car il :","réduit la longueur de flambement",["augmente la limite d'élasticité","diminue le poids propre du poteau"],"Il fixe des points intermédiaires."],
["HEA 200 (A ≈ 53,8 cm²) en S235 : résistance de section :","environ 1 264 kN",["environ 126 kN","environ 1 912 kN"],"5 380 mm² × 235 MPa ; 1 912 kN correspondrait à S355."],
["Sur un poteau très élancé, passer de S235 à S355 :","apporte peu de gain",["multiplie la résistance par 1,5","supprime tout flambement"],"E reste le même : Ncr ne change pas."],
["Un tube carré est intéressant en compression car il :","a la même inertie sur les deux axes",["est toujours moins cher qu'un IPE","n'a pas besoin de vérification"],"Aucun axe faible."]],
procsoud: [
["Le numéro de procédé 135 désigne :","le MAG fil plein",["le TIG","l'électrode enrobée"],"131 = MIG, 136 = fil fourré sous gaz."],
["Le numéro de procédé 141 désigne :","le TIG",["le MAG","l'arc submergé"],"Électrode de tungstène non fusible."],
["Le numéro de procédé 111 désigne :","l'électrode enrobée",["le fil fourré sans gaz","le TIG"],"Soudage manuel à l'arc."],
["L'arc submergé (121) se distingue par :","son fort taux de dépôt à plat",["son usage sur tôle de 1 mm","sa facilité en position plafond"],"Procédé automatisé pour les grosses épaisseurs."],
["Le MAG se distingue du MIG par :","un gaz actif",["une électrode en tungstène","l'absence de fil"],"Mélange argon-CO₂ ou CO₂ pur."],
["Le DMOS :","décrit les paramètres à appliquer",["atteste la compétence du soudeur","liste les prix du procédé"],"Il donne les consignes au soudeur."],
["La qualification des soudeurs sur acier relève de :","ISO 9606-1",["ISO 5817","ISO 6520-1"],"ISO 5817 traite les niveaux de qualité."],
["La qualification d'un mode opératoire par essai relève de :","ISO 15614-1",["ISO 9606-1","ISO 2553"],"Elle aboutit à une QMOS."],
["Une électrode basique doit être :","étuvée avant emploi",["humidifiée avant emploi","utilisée sans courant"],"On limite ainsi l'hydrogène."],
["La position PA correspond à :","la soudure à plat",["la verticale montante","le plafond"],"PF : verticale montante ; PE : plafond."],
["Sur un plan, FW et BW désignent :","cordon d'angle et bout à bout",["soudage manuel et automatique","acier et aluminium"],"Fillet Weld, Butt Weld."],
["Les classes d'exécution de l'EN 1090-2 vont de :","EXC1 à EXC4",["A à D","1 à 10"],"Elles dépendent des conséquences d'une défaillance."]],
arc: [
["Une électrode enrobée basique s'utilise habituellement en :","courant continu, électrode au +",["courant continu, électrode au −","courant continu sans mise à la terre"],"La polarité inverse donne un arc stable."],
["Le TIG sur acier s'utilise en :","courant continu, électrode au −",["courant continu, électrode au +","courant alternatif uniquement"],"La chaleur va surtout à la pièce."],
["Sur aluminium, l'alternance positive sert à :","décaper la couche d'alumine",["augmenter la dureté du bain","refroidir la pièce"],"L'alumine fond vers 2 000 °C."],
["Le transfert par courts-circuits convient surtout :","aux tôles fines, en toutes positions",["aux fortes épaisseurs, à plat uniquement","au soudage à très haute énergie"],"Faible énergie, bain maîtrisable."],
["En MAG, augmenter la vitesse de fil :","augmente l'intensité",["diminue l'intensité","ne change rien à l'intensité"],"La source à tension constante fournit le courant demandé."],
["U = 25 V, I = 200 A, v = 300 mm/min. Énergie de l'arc :","1 kJ/mm",["0,1 kJ/mm","10 kJ/mm"],"25 × 200 / 5 mm/s = 1 000 J/mm."],
["Le coefficient thermique k du MAG vaut :","0,8",["0,4","1,5"],"Le TIG est à 0,6 et l'arc submergé à 1."],
["Un terminal de contact trop loin de la pièce :","réduit l'intensité et la protection gazeuse",["augmente l'intensité et la pénétration","n'a aucun effet"],"Le fil chauffe plus, l'intensité baisse."],
["Plus de CO₂ dans le gaz MAG donne :","plus de pénétration et de projections",["moins de pénétration et aucune projection","un arc qui ne s'amorce plus"],"Arc plus énergétique mais plus instable."],
["Le soufflage magnétique :","dévie l'arc",["refroidit le bain","améliore le mouillage"],"On change la prise de masse ou on passe en alternatif."],
["En TIG, l'électrode de tungstène :","ne fond pas et n'apporte pas de métal",["fond pour remplir le joint","s'use à chaque cordon par transfert"],"Le métal d'apport vient d'une baguette."],
["Le mode pulsé apporte :","un transfert stable avec moins d'énergie moyenne",["une énergie plus élevée en permanence","un soudage sans gaz de protection"],"Le pic détache la goutte, la base entretient l'arc."]],
joints: [
["Un joint à bords droits convient aux épaisseurs d'environ :","jusqu'à 3 à 4 mm",["de 20 à 30 mm","de plus de 50 mm"],"Au-delà, il faut un chanfrein pour pénétrer."],
["L'angle d'ouverture courant d'un chanfrein en V sur acier :","60°",["15°","120°"],"Compromis entre accès et volume de métal."],
["Par rapport à un V, le chanfrein en X :","demande moins de métal et déforme moins",["demande plus de métal et déforme plus","supprime tout besoin de préparation"],"Passes alternées des deux côtés."],
["Pour de très fortes épaisseurs, on préfère :","un chanfrein en U ou J",["un bord droit","un V à 90°"],"Le volume de métal reste réduit."],
["Un jeu trop faible à la racine entraîne :","un manque de pénétration",["un excès de pénétration","une fissure à chaud systématique"],"L'arc n'atteint pas le fond."],
["Un talon trop important entraîne :","un manque de pénétration",["une perforation","une soufflure de surface"],"Il y a trop de matière à fondre à la racine."],
["Le gougeage arc-air utilise :","une électrode carbone et de l'air comprimé",["un fil MAG et de l'argon","une électrode tungstène et de l'hélium"],"Le carbone chauffe, l'air chasse le métal fondu."],
["Avant une reprise à l'envers, on gouge pour :","atteindre le métal sain",["préchauffer la pièce","marquer le repère"],"On retire les défauts de la première passe."],
["Un support céramique permet de :","réussir la racine d'un seul côté",["supprimer le gaz de protection","souder sans métal d'apport"],"Il soutient le bain."],
["Le dégraissage avant soudage évite surtout :","les soufflures",["les caniveaux","les déformations"],"Les huiles libèrent des gaz dans le bain."],
["Les pointes de pré-assemblage doivent être :","propres et reprises dans le cordon",["laissées froides sans aucun contrôle","plus grosses que le cordon final"],"Une pointe fissurée se retrouve dans le joint."],
["Sur inox en pleine pénétration, l'envers est protégé par :","un gaz inerte de protection",["de l'air comprimé","un film d'huile"],"Il évite l'oxydation de la racine."]],
pliage: [
["En pliage en l'air, le rayon intérieur obtenu est proche de :","V / 6",["V × 2","e / 10"],"C'est l'ouverture du V qui fixe le rayon ; à l'atelier, la valeur se lit au calculateur THIBIER."],
["Si l'on double l'ouverture du V, la force :","est divisée par 2",["est divisée par 4","double"],"F est inversement proportionnelle à V."],
["Si l'on double l'épaisseur, la force :","est multipliée par 4",["est multipliée par 2","reste identique"],"F varie comme e²."],
["La fibre neutre est la couche qui :","ne change pas de longueur",["s'allonge le plus","se raccourcit le plus"],"La longueur à plat s'y mesure."],
["Le coefficient k indique :","la position de la fibre neutre",["la limite d'élasticité","la force de la presse"],"Environ un tiers de l'épaisseur en pliage en l'air (DIN 6935)."],
["Pour limiter le risque de fissure, on plie de préférence :","perpendiculairement au sens de laminage",["parallèlement au sens de laminage","sans tenir compte du sens"],"Surtout pour les petits rayons."],
["Le surpliage sert à :","compenser le retour élastique",["augmenter l'épaisseur","réduire la longueur à débiter"],"On plie au-delà de l'angle visé."],
["L'aile minimale pliable est d'environ :","0,7 × V",["0,1 × V","3 × V"],"L'aile doit reposer sur les deux épaules."],
["Une décharge de pliage sert à :","éviter une déchirure en bout de pli",["alléger la force de pliage de moitié","réduire le retour élastique"],"Nécessaire quand le pli s'arrête dans la tôle."],
["Un poinçon col de cygne sert à :","loger une aile déjà pliée",["augmenter la force maximale","plier sans matrice"],"Son évidement dégage la pièce."],
["Dans une boîte à retours, on plie en dernier :","un des grands côtés",["toujours le plus petit retour","n'importe quel pli, sans effet"],"Les plis précédents dégagent le poinçon."],
["La butée se règle sur l'aile :","dont la cote est la plus précise",["la plus longue, par principe","que le poinçon touche"],"La cote libre encaisse les écarts."]],
metallo: [
["La ZAT est la zone :","modifiée par la chaleur sans avoir fondu",["fondue puis solidifiée","restée à température ambiante"],"Ses propriétés peuvent y être dégradées."],
["La formule CE de l'IIW commence par :","C + Mn/6",["C + Si/2","Mn + C/6"],"C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15."],
["Le préchauffage agit car il :","ralentit le refroidissement",["accélère le refroidissement","empêche la fusion"],"Moins de structures dures, plus de temps pour que l'hydrogène diffuse."],
["L'hydrogène en soudage vient souvent :","de l'humidité des enrobages",["de l'argon de protection","de l'oxygène de l'air seul"],"D'où l'étuvage des électrodes basiques."],
["La martensite est une structure :","très dure et fragile",["très ductile et tendre","propre à l'aluminium"],"Elle peut se former en ZAT."],
["Le temps Δt 8/5 correspond au refroidissement :","de 800 à 500 °C",["de 500 à 800 °C","de 85 à 20 °C"],"Il pilote la structure obtenue en ZAT."],
["Une énergie de soudage trop faible provoque :","un refroidissement rapide et une ZAT dure",["un grossissement du grain","une baisse de la pénétration seule"],"Le risque de fissuration à froid augmente."],
["Une énergie trop élevée provoque :","un grossissement du grain et moins de résilience",["une ZAT plus dure et une trempe","une absence de déformation"],"D'où un maximum dans certains DMOS."],
["Plus l'épaisseur augmente :","plus le refroidissement est rapide",["plus le refroidissement est lent","rien ne change"],"La masse froide évacue mieux la chaleur."],
["La fissuration à chaud apparaît :","pendant la solidification",["des jours après le soudage","seulement en TIG"],"Liée aux impuretés et à une forme de bain défavorable."],
["La sensibilisation d'un inox austénitique a lieu vers :","450 à 850 °C",["20 à 100 °C","1 400 à 1 600 °C"],"Formation de carbures de chrome aux joints de grains."],
["La température entre passes :","se contrôle avant chaque passe",["n'a d'effet que sur la première passe","remplace toujours le préchauffage"],"Elle est fixée dans le DMOS."]],
deform: [
["La déformation de soudage vient surtout :","du retrait du métal en refroidissant",["du poids du métal d'apport","de la pression du gaz"],"La zone chauffée se contracte, le reste s'y oppose."],
["Un cordon d'angle d'un seul côté provoque :","une déformation angulaire",["aucune déformation","un allongement de la pièce"],"Le retrait n'est pas équilibré."],
["Le soudage à pas de pèlerin sert à :","répartir la chaleur",["augmenter la vitesse sans limite","supprimer le chanfrein"],"Le retrait se répartit au lieu de s'accumuler."],
["Une contre-flèche consiste à :","déformer la pièce à l'avance en sens inverse",["souder deux fois le même cordon","supprimer toute pointe"],"Le retrait ramène la pièce en place."],
["Pour limiter la flèche d'un profil soudé, on soude :","symétriquement autour de l'axe neutre",["uniquement d'un seul côté","d'abord les cordons les plus éloignés d'un côté"],"Les retraits se compensent."],
["Une gorge trop forte :","augmente les déformations",["réduit les déformations","les supprime"],"Plus de métal, plus de chaleur, plus de retrait."],
["L'inox austénitique se déforme plus que l'acier car il :","se dilate plus et conduit moins la chaleur",["se dilate moins et conduit mieux la chaleur","fond à une température très élevée"],"La chaleur reste concentrée."],
["Un fort bridage :","augmente les contraintes résiduelles",["annule les contraintes résiduelles","augmente la déformation libre"],"La déformation empêchée devient de la contrainte."],
["Un traitement de détensionnement sert à :","relaxer les contraintes résiduelles",["durcir l'acier par trempe","ajouter de la matière"],"Il se réalise au four selon une courbe définie."],
["Sur un acier courant, une chaude de retrait reste en général sous :","650 °C environ",["200 °C environ","1 200 °C environ"],"Au-delà, les propriétés risquent de se dégrader : voir la nuance et le DMOS."],
["Sur une grande tôle, on soude de préférence :","du centre vers les bords",["des bords vers le centre","en commençant par les extrémités bridées"],"Le retrait reste libre vers l'extérieur."],
["Passer d'un cordon continu surdimensionné à un cordon juste dimensionné :","réduit la déformation et le coût",["augmente la déformation et le coût","ne change rien"],"Moins de métal déposé."]],
defauts: [
["Un caniveau vient souvent :","d'une tension ou d'une vitesse trop élevée",["d'un excès de préchauffage seul","d'une épaisseur trop forte de la tôle"],"Le bord fondu n'est pas rempli."],
["Un manque de pénétration vient souvent :","d'une intensité faible ou d'un jeu insuffisant",["d'une intensité excessive et d'un grand jeu","d'un gaz trop pur"],"Le fond du joint n'est pas atteint."],
["Un collage vient souvent :","d'une énergie trop faible ou d'une torche mal orientée",["d'une énergie trop forte seule","d'un fil trop propre"],"Le bain coule sans fondre le bord."],
["Des inclusions de laitier indiquent :","un nettoyage insuffisant entre passes",["un manque de gaz de protection","une tôle trop mince"],"Piquer et brosser entre chaque passe."],
["Une inclusion de tungstène est propre :","au TIG",["au MAG","à l'électrode enrobée"],"L'électrode a touché le bain."],
["Une surépaisseur excessive pose problème car elle :","concentre les contraintes",["augmente la pénétration","réduit le coût du cordon"],"Le raccordement devient brutal, ce qui nuit en fatigue."],
["Selon ISO 5817, le niveau de qualité le plus sévère est :","B",["C","D"],"B est plus exigeant que C, puis D."],
["L'ISO 6520-1 sert à :","classer les défauts par groupes numérotés",["qualifier les soudeurs par procédé","calculer les cordons de soudure"],"100 fissures, 200 cavités, 300 inclusions…"],
["Face à une fissure, on doit :","l'éliminer entièrement puis ressouder",["la recouvrir d'une passe","la meuler en surface seulement"],"Une fissure recouverte reste active."],
["Une perforation vient souvent :","d'une intensité trop forte ou d'un jeu trop grand",["d'une intensité trop faible","d'un talon trop gros"],"Le bain traverse la tôle."],
["Un défaut répété sur plusieurs cordons appelle :","une analyse de la cause et une action corrective",["des reprises sans autre analyse","l'arrêt de tout contrôle"],"On traite la cause, pas seulement l'effet."],
["Une projection excessive en MAG se réduit d'abord en :","ajustant la tension et le gaz",["doublant la gorge du cordon","retirant le gaz de protection"],"Le réglage de l'arc est le premier levier."]],
soudure: [
["La gorge a d'un cordon d'angle est :","la hauteur du triangle inscrit",["le côté du cordon","l'épaisseur de la tôle"],"Pour un cordon à 90° isocèle, z ≈ a × √2."],
["Un cordon a5 a un côté z d'environ :","7 mm",["5 mm","10 mm"],"5 × 1,41."],
["Le coefficient βw d'un S355 vaut :","0,9",["0,8","1,25"],"S235 : 0,8 ; S275 : 0,85."],
["Le coefficient γM2 des soudures vaut :","1,25",["1,0","1,5"],"Valeur courante pour les assemblages."],
["Méthode simplifiée pour S235 : résistance de cisaillement du cordon :","environ 208 MPa",["235 MPa","360 MPa"],"360 / (√3 × 0,8 × 1,25)."],
["S235, a = 5 mm : effort résistant par mm de cordon :","environ 1,04 kN/mm",["5 kN/mm","0,2 kN/mm"],"208 MPa × 5 mm."],
["La longueur efficace minimale d'un cordon est :","max(30 mm ; 6a)",["10 mm quelle que soit la gorge","toujours 150 mm"],"Un cordon trop court est ignoré dans le calcul."],
["Sur un assemblage très long (au-delà de 150a), on applique :","un coefficient réducteur βLw",["un coefficient majorateur","aucune réduction"],"L'effort n'est plus uniforme sur la longueur."],
["Un joint bout à bout à pleine pénétration a pour résistance :","celle de la pièce la plus faible",["la moitié de celle de la pièce","celle du cordon a3"],"Il ne demande pas de calcul de gorge s'il est conforme."],
["Passer de a3 à a6 multiplie le volume de métal par :","4",["2","8"],"Le volume varie comme a²."],
["La méthode simplifiée de l'EN 1993-1-8 :","ignore l'orientation de l'effort",["ne vaut que pour les cordons bout à bout","donne toujours la résistance la plus élevée"],"Elle est prudente ; la méthode directionnelle est plus fine."],
["Pour une tôle de 8 mm soudée en angle, une gorge pratique se situe vers :","4 à 5,5 mm",["10 à 12 mm","1 à 2 mm"],"Environ 0,5 à 0,7 × l'épaisseur mince."]],
cnd: [
["L'ISO 17637 traite de :","l'examen visuel des soudures",["le ressuage","la radiographie"],"C'est le premier contrôle à réaliser."],
["Le ressuage détecte :","les défauts débouchants",["tous les défauts internes","les écarts de composition"],"Le produit pénètre par la surface."],
["La magnétoscopie s'applique :","aux matériaux ferromagnétiques",["à l'aluminium uniquement","à tous les inox austénitiques"],"Elle révèle les défauts en surface et proches."],
["La radiographie détecte bien :","les défauts volumiques comme les soufflures",["les fissures fines mal orientées, à coup sûr","les seuls défauts de surface"],"Une fissure mal orientée peut échapper au film."],
["La radiographie impose surtout :","des mesures de radioprotection",["un produit pénétrant","un aimant"],"Balisage et personnel habilité."],
["La certification des contrôleurs CND relève de :","ISO 9712",["ISO 9606-1","ISO 2553"],"Trois niveaux de certification."],
["Les niveaux d'acceptation visuels se rapportent à :","ISO 5817",["ISO 8015","ISO 2768"],"La norme de contrôle dit comment faire, l'acceptation dit ce qui est admis."],
["Un délai d'attente avant CND sert à :","laisser apparaître une fissure à froid",["faire refroidir le contrôleur","sécher la peinture"],"L'hydrogène peut agir plusieurs heures après soudage."],
["L'ordre du ressuage est :","nettoyage, pénétrant, rinçage, révélateur",["révélateur, nettoyage, pénétrant, rinçage","pénétrant, révélateur, rinçage, nettoyage"],"Un mauvais nettoyage fausse tout."],
["La macrographie est un essai :","destructif",["non destructif","uniquement visuel sur chantier"],"Elle demande de découper et d'attaquer un échantillon."],
["Avant un examen visuel, on doit :","nettoyer le cordon et bien l'éclairer",["peindre le cordon pour le protéger","meuler toutes les soudures"],"Un cordon sale ou mal éclairé ne se juge pas."],
["Les ultrasons sont utiles car ils :","détectent les défauts plans en profondeur",["se passent de personnel qualifié","ne demandent aucun couplage ni accès"],"Bons pour collages et fissures, avec interprétation qualifiée."]],
formage: [
["La virole Di = 2 000 mm, e = 10 mm se débite à environ :","6 315 mm",["6 283 mm","6 346 mm"],"π × (Di + e) = π × 2 010."],
["En rouleuse à 3 rouleaux, on atteint le rayon :","par passes progressives",["d'un seul coup à fond","sans mesurer le rayon"],"Le retour élastique impose de contrôler au gabarit."],
["Un défaut classique du cintrage de tube est :","l'ovalisation",["l'augmentation du diamètre extérieur partout","la disparition de l'épaisseur"],"Un mandrin ou des galets la limitent."],
["Sans serre-flan, l'emboutissage produit :","des plis sur le bord",["une épaisseur parfaitement constante","un retour élastique nul"],"Le flan doit être retenu."],
["La fibre neutre d'une virole épaisse à grand rayon se situe :","à mi-épaisseur environ",["sur la peau extérieure","sur la peau intérieure"],"D'où le calcul au diamètre moyen."],
["Le toit (peaking) est :","un défaut de forme au droit du joint",["un outil de pliage","un type de chanfrein"],"Il provient souvent d'un bord non croqué."],
["La force de roulage varie avec l'épaisseur comme :","e²",["e","1 / e"],"Une tôle deux fois plus épaisse demande quatre fois plus."],
["Une rouleuse à 4 rouleaux :","réduit la partie plate en bout",["ne peut pas rouler de cône","travaille sans moteur"],"La tôle reste pincée pendant le croquage."],
["Le formage à chaud se choisit surtout pour :","les fortes épaisseurs et petits rayons",["les tôles de 1 mm","réduire la consommation d'énergie"],"La matière se déforme plus facilement."],
["Génératrice 500 mm, rayon de base 250 mm : angle du secteur :","180°",["90°","250°"],"360 × R / g."],
["Après roulage, le contrôle de forme se fait avec :","un gabarit de rayon",["un pied à coulisse seul","un multimètre"],"Il révèle plats et toits."],
["Une cintreuse à galets sert à :","courber des profilés",["découper des tôles","souder des viroles"],"Cornières, UPN et tubes."]],
tracage: [
["Un cylindre coupé par un plan se développe par :","génératrices parallèles",["triangulation seule","projection radiale"],"Chaque génératrice garde sa vraie hauteur."],
["Un segment apparaît en vraie grandeur sur une vue s'il est :","parallèle au plan de cette vue",["perpendiculaire au plan de cette vue","caché"],"Sinon on calcule sa longueur par Pythagore."],
["L'intersection de deux cylindres se nomme :","ligne de pénétration",["ligne d'attache","ligne de rappel"],"Elle se construit point par point."],
["En triangulation, multiplier les triangles :","rend le patron plus précis",["rend le patron toujours faux","ne change rien"],"La surface réelle est mieux approchée."],
["Cône R = 300 mm, h = 400 mm : génératrice :","500 mm",["700 mm","350 mm"],"√(300² + 400²)."],
["Le patron d'une tôle épaisse se dessine sur :","la fibre neutre",["la peau extérieure","la peau intérieure"],"C'est la seule longueur inchangée."],
["Lorsqu'on trace un patron, il faut penser à :","la saignée et le jeu de soudage",["la couleur de la peinture","la marque de la presse"],"Ils modifient les cotes réelles."],
["Quelle surface n'est pas développable exactement ?","la sphère",["le cône","le cylindre"],"On la découpe en fuseaux."],
["Une virole coupée à 45° donne un développé dont le bord est :","une sinusoïde",["une droite","un arc de cercle"],"La hauteur varie en sinus de l'angle."],
["Dans une trémie, on calcule d'abord :","les vraies grandeurs des arêtes",["la couleur des faces","le poids de la soudure"],"Une arête inclinée paraît plus courte sur la vue en plan."],
["Le fichier fourni à une découpe automatique est le plus souvent :","un DXF",["un fichier MP3","une image JPEG"],"Il contient les contours en vraie grandeur."],
["Un piquage sur un collecteur demande de développer :","le piquage et le trou du collecteur",["seulement le piquage","seulement le collecteur"],"Deux patrons liés par la ligne de pénétration."]],
concept: [
["Le cahier des charges fonctionnel exprime :","le besoin, pas la solution",["la solution, pas le besoin","uniquement le prix"],"Il laisse ouvert le choix technique."],
["Un critère d'une fonction est accompagné :","d'un niveau et d'une flexibilité",["d'un fournisseur imposé","d'une marque de profil"],"Exemple : 500 kg, sans tolérance vers le bas."],
["Une matrice de décision sert à :","comparer des solutions par critères pondérés",["calculer la gorge des soudures","dessiner les patrons"],"Elle rend le choix argumenté."],
["L'AMDEC sert à :","analyser les modes de défaillance",["calculer les temps de fabrication","rédiger le contrat de vente"],"Gravité, occurrence, détection."],
["Une structure qui doit être livrée par route impose de penser :","au gabarit et au découpage en modules",["à la couleur du camion","à la seule nuance d'acier"],"Le transport est une vraie contrainte de conception."],
["Sur chantier, on privilégie le plus souvent :","les assemblages boulonnés",["les soudures à plat en atelier","des assemblages sans aucun contrôle"],"Montage plus rapide et moins dépendant de la météo."],
["Prévoir l'accès à une soudure dès la conception :","évite des reprises et des défauts",["augmente toujours le coût de 50 %","ne concerne que le soudeur"],"Un cordon inaccessible est un défaut en puissance."],
["Pour une petite série, un profilé marchand est souvent préférable à :","un profil reconstitué soudé",["une pièce achetée en magasin","une barre standard"],"Moins de main-d'œuvre, disponibilité rapide."],
["Un élément à un taux de travail de 0,35 :","est sans doute à optimiser",["est en rupture","respecte à coup sûr tous les autres critères"],"Vérifiez toutefois flèche et flambement avant de réduire."],
["Une revue de conception sert à :","détecter les problèmes avant la fabrication",["payer les fournisseurs","remplacer les essais obligatoires"],"Corriger coûte moins cher tôt."],
["Standardiser les pièces d'un projet permet de :","réduire les références et les erreurs",["multiplier les gammes","supprimer les plans"],"Moins de cas à gérer en atelier."],
["La durée de vie visée influence d'abord :","la protection anticorrosion et la maintenance",["la couleur du cartouche","le logiciel de CAO"],"Le coût global ne se limite pas à l'achat."]],
chiffrage: [
["Le déboursé sec comprend :","matière, main-d'œuvre, sous-traitance",["frais généraux et bénéfice","TVA et marge"],"Ce sont les coûts directs de l'affaire."],
["PR = 8 000 €, marge 20 % du prix de vente. PV :","10 000 €",["9 600 €","8 800 €"],"8 000 / 0,8 ; 9 600 € serait 20 % du coût."],
["PR = 1 000 €, PV = 1 250 €. La marge sur PV vaut :","20 %",["25 %","12,5 %"],"250 / 1 250 ; 25 % est le taux sur le coût."],
["30 heures à 45 €/h coûtent :","1 350 €",["1 500 €","75 €"],"30 × 45."],
["500 kg d'acier à 2 €/kg coûtent :","1 000 €",["250 €","2 500 €"],"Avant chutes et transport."],
["Pour tenir compte de 10 % de chutes sur 1 000 kg nets :","acheter environ 1 111 kg",["acheter exactement 1 000 kg","acheter 1 010 kg"],"1 000 / 0,9, ou 1 100 kg si le taux est rapporté au net."],
["Une provision pour aléas sert à couvrir :","les risques identifiés mais incertains",["le bénéfice de l'actionnaire","la TVA collectée"],"Elle se justifie par une analyse des risques."],
["Le seuil de rentabilité est le point où :","la marge couvre les charges fixes",["le chiffre d'affaires est nul","la TVA s'annule"],"Au-delà, l'activité dégage du bénéfice."],
["Dans un devis à un professionnel, la TVA :","ne fait pas partie de la marge",["augmente le bénéfice","s'ajoute au prix de revient"],"Elle est collectée pour l'État."],
["Le ratio d'heures par tonne sert à :","vérifier l'ordre de grandeur d'un chiffrage",["calculer une flèche","remplacer les plans"],"Comparez avec les affaires précédentes."],
["Le retour d'expérience après une affaire compare :","le prévu et le réalisé",["deux couleurs de peinture","le plan et le cartouche"],"Il améliore les prochains chiffrages."],
["Une remise de 5 % sur un PV à 10 % de marge :","réduit la marge de moitié environ",["ne touche que la TVA","réduit la marge de 5 % d'elle-même"],"Sur 100 €, la marge passe de 10 € à 5 €."]],
platine: [
["La platine sert d'abord à :","répartir l'effort sur le béton",["décorer le pied de poteau","remplacer les chevilles"],"Le béton résiste bien moins que l'acier."],
["Dans un C25/30, fck vaut :","25 MPa",["30 MPa","5,5 MPa"],"Résistance sur cylindre ; 30 sur cube."],
["fcd d'un C25/30 avec γc = 1,5 et αcc = 1 :","environ 16,7 MPa",["25 MPa","37,5 MPa"],"25 / 1,5."],
["Le calage se finit par :","un mortier sans retrait",["une couche de graisse","du sable sec"],"Il transmet uniformément l'effort."],
["500 kN sur un béton à 10 MPa demandent une surface de :","50 000 mm²",["5 000 mm²","500 000 mm²"],"Soit une platine d'environ 225 × 225 mm."],
["Rapprocher une cheville du bord du béton :","réduit sa résistance",["augmente sa résistance","ne change rien"],"Le cône de béton est tronqué."],
["La résistance d'une cheville se justifie par :","son évaluation technique (ETE)",["sa couleur","son prix d'achat"],"Elle donne les valeurs et conditions de pose."],
["Une cheville chimique se distingue car elle :","n'exerce pas d'effort d'expansion",["se pose sans perçage","reste sans temps de durcissement"],"Elle permet de se rapprocher des bords et des autres chevilles."],
["Un moment en pied de poteau provoque souvent :","de la traction sur une rangée de tiges",["une disparition de la compression","une baisse du poids propre"],"La platine bascule autour de la zone comprimée."],
["Une bêche sous platine sert à reprendre :","l'effort horizontal",["la flexion du poteau en tête","la corrosion"],"Utile quand le frottement et les tiges ne suffisent pas."],
["Pour des trous de platine surdimensionnés, on prévoit :","des rondelles plaques adaptées",["aucune rondelle","un cordon sur le filetage"],"Sinon l'écrou n'a pas assez d'appui."],
["Avant de poser une cheville, on doit :","nettoyer le trou selon l'ETE",["huiler le trou","agrandir le trou d'au moins 10 mm"],"La poussière réduit fortement la tenue."]],
prepa: [
["La gamme de fabrication donne :","l'ordre et les moyens des opérations",["uniquement les prix","la seule liste des clients"],"Une gamme fixe aussi les temps et les contrôles."],
["Le temps de préparation Tps se compte :","une fois par lot",["une fois par pièce","jamais"],"Il se répartit sur la quantité."],
["Le chemin critique est :","la suite de tâches la plus longue",["la suite de tâches la plus courte","toujours la première tâche"],"Il fixe la date de fin."],
["La marge totale d'une tâche indique :","le retard admissible sans décaler la fin",["le bénéfice dégagé par la tâche","le nombre de salariés"],"Elle est nulle sur le chemin critique."],
["Charge 200 h, capacité 160 h :","surcharge de 40 h",["sous-charge de 40 h","équilibre"],"On réagit par heures supplémentaires, sous-traitance ou lissage."],
["Un goulot d'étranglement :","limite le débit de tout l'atelier",["n'a aucun effet","concerne le magasin uniquement"],"Une heure perdue là est perdue partout."],
["La mise en barre cherche à :","réduire les chutes",["augmenter le poids des pièces","allonger les barres"],"Elle compte aussi la largeur du trait de scie."],
["Un ordre de fabrication sert à :","lancer et suivre un travail",["facturer le client","qualifier un soudeur"],"Il lie quantité, délai et gamme."],
["Un certificat matière EN 10204 type 3.1 est :","validé par un représentant indépendant de la production",["rédigé par le client final","fourni sans essai"],"Il atteste des essais sur le lot livré."],
["Le délai d'approvisionnement se compte :","dans le planning, avant les opérations",["après l'expédition","seulement sur les petites affaires"],"C'est souvent un poste critique."],
["Un jalon sur un Gantt est :","un événement sans durée à contrôler",["une tâche de très longue durée","une ressource humaine"],"Exemple : validation des plans."],
["Lisser une charge consiste à :","répartir le travail dans le temps",["supprimer les contrôles","augmenter la taille des lots"],"On évite les pics que l'atelier ne peut pas absorber."]],
qualite: [
["PDCA signifie :","planifier, faire, vérifier, agir",["produire, déclarer, compter, archiver","prévoir, dessiner, couper, assembler"],"Roue de Deming."],
["La méthode des 5 pourquoi sert à :","remonter à la cause racine",["classer les coûts","organiser l'atelier"],"On questionne jusqu'à la cause sur laquelle agir."],
["Le diagramme d'Ishikawa classe :","les causes possibles d'un effet",["les pièces par ordre de prix","les tâches du planning"],"Souvent selon les 5M."],
["Une correction se distingue d'une action corrective car elle :","traite le défaut, pas sa cause",["traite la cause, pas le défaut","concerne seulement les audits"],"L'action corrective évite la récidive."],
["Une pièce non conforme doit d'abord être :","identifiée et isolée",["expédiée rapidement","détruite sans analyse"],"Pour éviter une utilisation par erreur."],
["L'ISO 3834 définit :","les exigences de qualité en soudage",["le calcul des poutres","la cotation des plans"],"Trois niveaux de qualité (2, 3, 4)."],
["Le marquage CE d'une structure en acier repose sur :","l'EN 1090-1",["l'ISO 2768","l'ISO 6520-1"],"Avec un contrôle de la production en usine."],
["Le 5S vise à :","organiser et tenir le poste de travail",["calculer le coût des soudures","remplacer la maintenance"],"Trier, ranger, nettoyer, standardiser, maintenir."],
["Le coût de non-qualité inclut :","rebuts, reprises, retards",["uniquement le salaire du contrôleur","les seuls achats de matière"],"Une part reste souvent invisible."],
["Un audit qualité sert à :","vérifier que les dispositions sont appliquées",["sanctionner une personne","supprimer des plans"],"Il cherche des preuves et des écarts."],
["Un plan d'assurance qualité décrit :","les dispositions propres à une affaire",["les congés de l'équipe","la seule liste de prix"],"Contrôles, documents, responsabilités."],
["Un indicateur utile doit être :","mesurable et relié à un objectif",["compliqué et rarement mis à jour","connu d'une seule personne"],"Sinon il ne déclenche aucune décision."]],
risques: [
["Le premier principe de prévention est :","éviter le risque",["porter un EPI","afficher une consigne"],"Puis évaluer, combattre à la source…"],
["Les EPI interviennent :","après les protections collectives",["avant toute autre mesure","uniquement pour les visiteurs"],"Ils ne suppriment pas le risque."],
["Le DUERP regroupe :","l'évaluation des risques de l'entreprise",["les plans d'exécution","les factures des fournisseurs"],"Il est obligatoire et à mettre à jour."],
["Le PPSPS est lié :","à un chantier avec coordination SPS",["à la fiche de paie","au dossier de qualification du soudeur"],"Il décrit les mesures de sécurité de l'entreprise sur place."],
["Contre les fumées de soudage, on privilégie :","le captage à la source",["l'ouverture d'une porte seule","un simple masque en papier"],"La ventilation générale ne suffit pas."],
["En hauteur, la protection à privilégier est :","le garde-corps",["le harnais seul","la consigne orale"],"Le harnais vient quand le collectif n'est pas possible."],
["Un permis de feu est exigé pour :","un travail par point chaud hors zone prévue",["tout achat de gaz","un déplacement de personnel"],"Il prévoit la surveillance après travaux."],
["Le « coup d'arc » est causé par :","les rayons ultraviolets",["le bruit","la chaleur du fil"],"Les yeux et la peau doivent être protégés."],
["La capacité d'une élingue s'indique par :","sa CMU",["son poids propre","sa couleur seule"],"Charge maximale d'utilisation, à réduire selon l'angle."],
["Dans un espace confiné, on prévoit notamment :","ventilation, contrôle de l'air et surveillant",["une intervention rapide d'une personne seule","un chalumeau d'éclairage"],"L'atmosphère peut être toxique ou explosive."],
["Le niveau d'un risque s'estime souvent par :","gravité × probabilité",["coût × surface","hauteur + largeur"],"Il sert à prioriser les actions."],
["Une VGP d'appareil de levage est :","une vérification générale périodique obligatoire",["une visite médicale du personnel","un test facultatif du constructeur"],"Sa périodicité dépend de l'équipement."]],
implantation: [
["Pour une pièce pliée, on place les lignes de pli de préférence :", "en travers du sens de laminage", ["dans le sens du laminage", "en diagonale de la tôle"], "Pliée dans le sens du laminage, la tôle peut se fissurer à l'extérieur du pli."],
["Le coût matière d'une pièce se calcule sur :", "la tôle achetée, chute comprise", ["la masse de la pièce seule", "la surface de la chute seule"], "On paie toute la tôle."],
["Masse d'une tôle 2 000 × 1 000 × 3 en acier (7,85 kg/dm³) :", "47,1 kg", ["15,7 kg", "62,8 kg"], "20 × 10 × 0,03 = 6 dm³ ; 6 × 7,85."],
["800 flancs, 44 par tôle : nombre de tôles à commander :", "19", ["18", "20"], "800 ÷ 44 = 18,2 : on arrondit à l'entier supérieur."],
["Avant de calculer, on essaie toujours :", "les deux orientations du flanc", ["une seule orientation, la plus longue", "le plus grand format disponible"], "Puis on remplit la chute."],
["Entre deux formats de tôle, on retient celui qui donne :", "le coût matière par pièce le plus bas", ["le plus de pièces par tôle", "la plus petite chute en mm²"], "Un grand format peut placer plus de pièces et coûter plus cher par pièce."],
["La saignée de la torche plasma :", "est compensée par la trajectoire et comprise dans l'écart", ["réduit la cote finie de la pièce", "n'existe pas en découpe thermique"], "La trajectoire est décalée d'une demi-saignée."],
["Une chute réutilisable part au stock :", "marquée de sa nuance, de son épaisseur et de sa coulée", ["sans marquage, pour gagner du temps", "seulement si elle est carrée"], "Sans marquage, elle ne peut plus servir sur une pièce tracée."],
["Le coût de revient de la matière se compte :", "hors taxe", ["toutes taxes comprises", "avec une TVA à 5,5 %"], "L'entreprise récupère la TVA payée au fournisseur."],
["Rendement de 40 flancs 450 × 140 dans une tôle 2 500 × 1 250 :", "80,6 %", ["88,7 %", "72,0 %"], "40 × 63 000 ÷ 3 125 000."],
["Une imbrication mixte consiste à :", "placer sur une tôle des pièces de plusieurs commandes de même nuance et épaisseur", ["découper deux épaisseurs de tôle en même temps", "mélanger cisaille et plasma sur une même pièce"], "Elle remplit la dernière tôle d'une série."],
["Pourquoi le plasma place-t-il souvent moins de flancs que la cisaille sur la même tôle ?", "à cause du bord et de l'écart entre pièces", ["parce que la torche coupe plus lentement", "parce que la tôle doit être plus épaisse"], "15 mm au bord, 10 mm entre pièces à l'atelier."]],
eco: [
["L'ACV analyse un produit :","sur tout son cycle de vie",["uniquement pendant son transport","uniquement à sa fabrication"],"De l'extraction à la fin de vie."],
["Le premier levier pour réduire l'impact d'une structure est :","d'optimiser la quantité de matière",["de choisir une autre peinture de finition","de raccourcir les plans"],"Moins de matière, moins d'émissions."],
["Dans la hiérarchie des déchets, avant le recyclage, on trouve :","le réemploi",["l'élimination","la mise en décharge"],"Une pièce réemployée n'a pas besoin d'être refondue."],
["La filière électrique par rapport au haut-fourneau émet en général :","moins de CO₂ par tonne",["beaucoup plus de CO₂","exactement autant"],"Elle utilise surtout de la ferraille recyclée."],
["Avec le facteur de l'ADEME pour l'acier neuf (2,211 kg CO₂e/kg), 1 000 kg d'acier représentent environ :","2,2 t CO₂e",["0,22 t CO₂e","22 t CO₂e"],"1 000 × 2,211 = 2 211 kg."],
["La RE2020 concerne :","les constructions neuves",["uniquement les véhicules","les soudeurs indépendants"],"Elle intègre l'impact carbone du bâtiment."],
["Une bonne protection anticorrosion réduit l'impact car elle :","prolonge la durée de vie",["supprime tout entretien pour toujours","diminue le poids propre"],"Moins de remplacements sur la durée."],
["Réduire les chutes en atelier grâce à la mise en barre :","réduit la matière achetée",["augmente les émissions","n'a aucun effet"],"Le gain est économique et environnemental."],
["L'acier présente l'avantage d'être :","recyclable en grande partie",["non recyclable","biodégradable"],"Il se sépare facilement par aimantation."],
["Concevoir pour le démontage signifie :","faciliter la séparation et le réemploi",["souder tous les assemblages","supprimer la nomenclature"],"Le boulonnage y contribue."],
["Un transport par camion sur longue distance :","pèse dans le bilan carbone",["n'est jamais compté","réduit l'impact de l'acier"],"On compare provenance et mode."],
["Les FDES sont les fiches qui donnent :","les impacts environnementaux d'un produit",["la composition du gaz de soudage","les plans d'exécution"],"Elles alimentent le calcul RE2020."]]
};

/* VFM (index.html V191, ligne 4843) */
D192.VFM = {
statique: [["Une console encastrée est isostatique.",true,"Trois réactions, trois équations."],["Le moment d'une force est nul si sa ligne d'action passe par le point considéré.",true,"Le bras de levier est nul."],["Une charge répartie se remplace toujours par sa résultante pour calculer le moment en tout point de la poutre.",false,"Valable pour les réactions, pas pour les moments internes."]],
bases: [["Une contrainte de 300 MPa dans un S235 reste élastique.",false,"Elle dépasse fy = 235 MPa."],["Le coefficient 1,35 s'applique aux charges permanentes défavorables à l'ELU.",true,"Combinaison 1,35 G + 1,5 Q."],["Un ordre de grandeur aide à repérer une erreur de saisie.",true,"C'est une vérification simple à faire systématiquement."]],
maths: [["1 cm⁴ vaut 10 000 mm⁴.",true,"10⁴."],["1 m² vaut 1 000 cm².",false,"1 m² = 10 000 cm²."],["Doubler la hauteur d'un rectangle multiplie son moment quadratique par 8.",true,"I varie avec h³."]],
metaux: [["Un acier à 0,6 % de carbone se soude aussi facilement qu'un S235.",false,"Risque de trempe et de fissuration."],["L'aluminium conduit mieux la chaleur que l'acier.",true,"D'où des énergies et préparations adaptées."],["L'inox austénitique se dilate plus que l'acier au carbone.",true,"D'où des déformations plus fortes."]],
plans: [["Mesurer à la règle sur un plan imprimé est une méthode fiable.",false,"L'impression change l'échelle : on lit les cotes."],["Une coupe sert à montrer l'intérieur d'une pièce.",true,"Elle évite les pointillés."],["Le format A1 est plus grand que le format A3.",true,"Chaque numéro de moins double la surface."]],
cotation: [["Coter depuis une référence évite le cumul des écarts par rapport à cette référence.",true,"Chaque cote garde sa propre tolérance."],["Une cote sans tolérance relève de la tolérance générale du cartouche.",true,"Si celle-ci est indiquée."],["Une tolérance plus serrée n'a jamais de coût.",false,"Elle coûte en fabrication et en contrôle."]],
aerer: [["On choisit l'échelle après avoir prévu la place des cotes.",true,"Sinon le plan devient serré."],["Répéter une cote sur deux vues facilite la lecture et sécurise le plan.",false,"Les deux finissent par se contredire."],["Sortir les cotes de la vue améliore en général la lisibilité.",true,"Le dessin reste dégagé."]],
decoupe: [["L'oxycoupage convient à l'aluminium.",false,"L'oxyde formé est réfractaire."],["Le jet d'eau crée une importante zone affectée thermiquement.",false,"Il n'échauffe quasiment pas."],["La saignée se compense dans le programme de découpe.",true,"Sinon les pièces sortent trop petites."]],
poutre: [["Le moment est nul sur un appui simple d'extrémité.",true,"Il n'y a pas de bras de levier."],["Passer de S235 à S355 réduit la flèche à section égale.",false,"La flèche dépend de E et I, pas de fy."],["Sous charge répartie, le moment maximal d'une poutre simple est à mi-portée.",true,"Là où V s'annule."]],
poteau: [["Le flambement peut être brutal.",true,"D'où des marges de sécurité importantes."],["Un poteau très court cède plutôt par plastification de sa section.",true,"Le flambement n'y gouverne pas."],["Les courbes de flambement ignorent les imperfections réelles.",false,"Elles les intègrent, d'où χ inférieur à Euler."]],
procsoud: [["Le TIG dépose généralement plus vite que le MAG.",false,"Il est lent mais très précis."],["Un soudeur qualifié peut souder hors de son domaine de validité.",false,"Il doit rester dans son domaine."],["Une QMOS sert de base à la rédaction de DMOS.",true,"Elle prouve par essais les paramètres."]],
arc: [["En MAG, la tension règle surtout la longueur d'arc.",true,"La vitesse de fil règle l'intensité."],["Augmenter la vitesse d'avance augmente l'énergie linéaire.",false,"L'énergie diminue quand la vitesse augmente."],["En TIG sur acier, la pièce reçoit le plus de chaleur avec l'électrode au moins.",true,"D'où une bonne pénétration."]],
joints: [["Un chanfrein plus ouvert demande plus de métal d'apport.",true,"Le volume à remplir augmente."],["La calamine peut rester sans conséquence sur la qualité.",false,"Elle gêne le mouillage et favorise des défauts."],["Meuler un inox avec un disque ayant servi sur acier peut le contaminer.",true,"Des particules de fer se déposent et rouillent."]],
pliage: [["En pliage en l'air, l'angle dépend de la descente du poinçon.",true,"Le V n'impose pas l'angle."],["Le retour élastique est plus fort sur S355 que sur S235, à conditions égales.",true,"Il croît avec la limite d'élasticité."],["La longueur à débiter est égale à la somme des cotes extérieures.",false,"Il faut retirer la déduction de pli."]],
metallo: [["Une électrode basique apporte moins d'hydrogène qu'une rutile.",true,"Si elle est correctement étuvée."],["Le préchauffage ne sert à rien sur un acier épais.",false,"C'est souvent là qu'il sert le plus."],["Un inox austénitique ne forme pas de martensite en ZAT au soudage courant.",true,"Il ne trempe pas comme un acier au carbone."]],
deform: [["Une pièce bridée n'a plus de contraintes après soudage.",false,"Le bridage en crée davantage."],["Souder plus lentement augmente en général la déformation.",true,"La chaleur apportée est plus forte."],["Un X à passes alternées équilibre la déformation angulaire.",true,"Les retraits se compensent."]],
defauts: [["Une fissure est en général inacceptable quel que soit le niveau de qualité.",true,"Les niveaux ISO 5817 ne l'admettent pas en pratique."],["Un bel aspect garantit l'absence de défaut interne.",false,"Seul un contrôle volumique peut le dire."],["Les soufflures peuvent venir d'un courant d'air sur le gaz.",true,"La protection est alors insuffisante."]],
soudure: [["La résistance d'un cordon dépend de l'acier le moins résistant assemblé.",true,"On retient fu et βw du plus faible."],["Sans retour, on retire 2a à la longueur réelle du cordon.",true,"Les extrémités sont moins efficaces."],["Une gorge plus forte n'augmente jamais le coût.",false,"Le coût croît environ comme a²."]],
cnd: [["Un contrôle par ultrasons peut aussi mesurer une épaisseur.",true,"Il sert aussi en maintenance."],["Le ressuage détecte les défauts internes non débouchants.",false,"Il ne voit que ceux qui s'ouvrent en surface."],["Un contrôle ne remplace pas la maîtrise du procédé.",true,"La qualité se construit à la fabrication."]],
formage: [["Une petite rouleuse permet les mêmes rayons et épaisseurs qu'une grande.",false,"Ses limites dépendent de son diamètre et de sa force."],["Sans croquage, la virole garde des plats en bord de tôle.",true,"Ils forment un toit à l'assemblage."],["Le cintrage sans mandrin n'ovalise jamais un tube.",false,"C'est au contraire son principal risque."]],
tracage: [["Un cône est développable.",true,"Il se déplie en secteur de disque."],["Une sphère est exactement développable.",false,"On l'approche par fuseaux."],["La longueur mesurée sur une vue est toujours la vraie longueur.",false,"Seulement si le segment est parallèle au plan de vue."]],
concept: [["Le besoin doit être exprimé avant de choisir la solution.",true,"Sinon on limite les options."],["La solution la moins lourde est toujours la moins chère.",false,"La main-d'œuvre peut peser plus que la matière."],["La fabrication et le montage influencent le choix de conception.",true,"La faisabilité se pense dès l'étude."]],
chiffrage: [["Marge sur coût et marge sur prix de vente donnent le même résultat.",false,"20 % de marge sur PV équivalent à 25 % sur le coût."],["Les frais généraux doivent se retrouver dans le prix de revient.",true,"Sinon l'entreprise perd de l'argent."],["Une affaire à prix de vente élevé est toujours rentable.",false,"Tout dépend du prix de revient réel."]],
platine: [["Le béton résiste mieux en compression qu'en traction.",true,"Sa résistance à la traction est faible."],["Une cheville se pose à n'importe quelle distance du bord.",false,"L'ETE fixe les distances minimales."],["Une platine trop mince peut fléchir et concentrer l'effort sur le béton.",true,"La répartition n'est plus uniforme."]],
prepa: [["Le temps de préparation pèse moins par pièce sur un grand lot.",true,"Il se répartit."],["Un retard sur une tâche à forte marge décale forcément la fin.",false,"Pas tant que la marge n'est pas consommée."],["La largeur du trait de scie compte dans une mise en barre.",true,"Elle s'ajoute à chaque coupe."]],
qualite: [["Une dérogation se décide sans le client quand la pièce paraît bonne.",false,"Elle est écrite et acceptée par le client ou son représentant."],["Traiter la cause évite la récidive.",true,"C'est le rôle de l'action corrective."],["L'ISO 3834 s'applique au soudage.",true,"Elle définit des niveaux d'exigence qualité."]],
risques: [["Le port d'un EPI supprime le risque.",false,"Il limite les conséquences."],["Les fumées de soudage appellent un captage à la source.",true,"La protection collective prime."],["Le DUERP se rédige une fois pour toutes.",false,"Il se met à jour au moins en cas de changement."]],
implantation: [["Le coût matière d'une pièce se calcule sur la masse de la pièce seule.",false,"On paie la tôle entière, chute comprise."],["À la cisaille guillotine, deux flancs voisins peuvent être jointifs.",true,"La coupe n'enlève pas de matière."],["Le format qui place le plus de pièces est toujours le moins cher par pièce.",false,"On compare le coût par pièce : un grand format peut perdre plus."]],
eco: [["L'optimisation de la masse réduit à la fois coût et émissions.",true,"Double bénéfice."],["Le réemploi a en général moins d'impact que le recyclage.",true,"Pas de nouvelle fusion."],["Une FDES ne concerne que les peintures.",false,"Elle couvre tous les produits de construction."]]
};

/* QDIS (index.html V191, ligne 4888) */
D192.QDIS = {
"Combien de réactions offre un encastrement":["2 (1 force et 1 moment)","2 (2 forces, sans moment)"],
"Pour caler la perspective":["l'opacité de la maquette insérée","la mire de hauteur du premier plan"],
"Une dérogation est":["la mise au rebut d'une pièce non conforme","une retouche réalisée sans aucun accord"],
"En projection européenne, la vue de gauche":["à gauche de la vue de face","au-dessus de la vue de face"],
"Un assemblage boulonné plutôt":["la réduction de masse de l'ouvrage","la suppression de toute corrosion"],
"3 cotes à ±0,3 mm":["environ ±0,90 mm","environ ±0,30 mm"],
"Le ratio d'heures par tonne":["calculer le poids exact d'un ouvrage","fixer le taux horaire de l'atelier"],
"Un plan de prévention écrit":["100 h sur 12 mois ou travaux dangereux","1 000 h sur 12 mois, sans autre critère"],
"Pour un rendu réaliste":["la résolution seule de la photographie","la date de prise de vue du projet"],
"Méthode simplifiée pour S235":["environ 235 MPa","environ 360 MPa"],
"Un certificat matière":["rédigé par le client final à réception","établi par le fabricant sans essai du lot"],
"La pulvérisation axiale":["du CO₂ pur comme seul gaz","une tension la plus basse possible"],
"Le bridage":["supprime toute tension dans l'assemblage","augmente à coup sûr la déformation finale"],
"Si l'on double la portée":["8","32"],
"S235, a = 5 mm":["environ 0,21 kN/mm","environ 5,00 kN/mm"],
"fcd d'un C25/30":["environ 37,5 MPa","environ 25,0 MPa"],
"Pour une bonne prise de vue":["au plus près de l'ouvrage, sans aucun recul","face au soleil, pour bien éclairer l'objectif"],
"La durée de vie visée":["le choix du logiciel de modélisation","la seule section des profilés principaux"],
"L'acier présente l'avantage":["recyclable une seule et unique fois","biodégradable en quelques années"],
"La résistance d'une cheville":["son prix d'achat et sa marque","la seule section de sa tige filetée"],
"Un audit qualité sert":["sanctionner une personne en cas d'écart","remplacer les contrôles de fabrication"],
"L'ISO 17637 traite":["l'essai de ressuage des soudures","la radiographie des soudures"],
"Les classes d'exécution":["EXA à EXD","CL1 à CL3"],
"Une perforation vient":["d'un talon trop gros ou d'un jeu trop faible","d'une intensité trop faible et d'un arc court"],
"Les fumées de soudage sont classées":["irritantes, sans effet cancérogène reconnu","cancérogènes seulement sur l'inox"],
"Un collage vient":["d'une énergie trop forte et d'un bain trop chaud","d'un préchauffage prévu au mode opératoire"],
"Le toit (peaking)":["un type de chanfrein en bord de tôle","un outil de pliage à forte ouverture"],
"Standardiser les pièces":["multiplier les gammes spécifiques","se passer de plans de fabrication"],
"Un plan d'assurance qualité":["les seuls prix de vente de l'affaire","le planning de congés de l'équipe"],
"Pour de très fortes épaisseurs":["un joint à bords droits","un chanfrein en V à 90°"],
"Quel procédé ne coupe pas l'inox":["Découpe plasma","Découpe laser"],
"Le cartouche doit contenir":["toutes les cotes de la pièce","le logo et rien d'autre"],
"Poteau bi-encastré":["1,0 L","2,0 L"],
"L'ISO 3834 définit":["la cotation des plans de soudage","le calcul de résistance des cordons"],
"Une fonction de cahier des charges":["un profil, une nuance et une masse","un prix, un délai et un fournisseur"],
"Le déversement concerne":["la semelle tendue non maintenue","l'âme d'un tube carré comprimé"],
"Dans les 5M":["le milieu géométrique de la pièce","le management de l'encadrement"],
"Un permis de feu":["tout achat de gaz pour l'atelier","un déplacement de personnel sur site"],
"Sur inox en pleine pénétration":["de l'air comprimé sec","un film d'huile de coupe"],
"La fissuration à froid demande":["soufre, chaleur, vitesse de soudage","humidité, inox austénitique, TIG"],
"Quelle combinaison sert à vérifier la résistance":["1,00 G + 1,00 Q","1,00 G + 0,50 Q"],
"Le talon sert":["augmenter la marge de calcul","guider le gaz vers le bain"],
"Un défaut répété":["l'arrêt de tout contrôle sur l'atelier","des reprises successives sans autre analyse"],
"La saignée est":["la bavure laissée en bas de coupe","la vitesse d'avance de la coupe"],
"Une cote de fermeture":["la plus serrée de toute la chaîne","toujours la plus grande du plan"],
"Un piquage sur un collecteur":["le piquage, sans le trou du collecteur","le trou, sans le piquage lui-même"],
"La radiographie impose":["un aimant et une poudre magnétique","un produit pénétrant et un révélateur"],
"Le fichier fourni à une découpe":["un PDF scanné","une image JPEG"],
"Après roulage, le contrôle":["un pied à coulisse seul","un niveau à bulle"]
};

/* THIB170 (index.html V191, ligne 4965) */
D192.THIB170 = [
  [1, 6, 1, 11, 4, [-0.2, -0.4, -0.6, -0.9, -1.3, -1.9, -1.6, -1.2, -0.9, -0.5, -0.2, 0.2]],
  [1, 8, 1.3, 8, 5.5, [-0.2, -0.4, -0.6, -0.9, -1.4, -2, -1.6, -1.1, -0.7, -0.3, 0.2, 0.6]],
  [1, 10, 1.6, 7, 7, [-0.2, -0.4, -0.6, -0.9, -1.4, -2.1, -1.6, -1.1, -0.5, 0, 0.5, 1]],
  [1, 12, 2, 6, 8.5, [-0.2, -0.4, -0.6, -1, -1.5, -2.2, -1.6, -1, -0.3, 0.3, 0.9, 1.6]],
  [1.2, 6, 1, 16, 4, [-0.2, -0.5, -0.8, -1.1, -1.6, -2.3, -1.9, -1.5, -1.2, -0.8, -0.5, -0.1]],
  [1.2, 8, 1.3, 12, 5.5, [-0.2, -0.5, -0.7, -1.1, -1.6, -2.3, -1.9, -1.4, -1, -0.6, -0.1, 0.3]],
  [1.2, 10, 1.6, 10, 7, [-0.2, -0.4, -0.7, -1.1, -1.6, -2.4, -1.9, -1.4, -0.8, -0.3, 0.2, 0.8]],
  [1.2, 12, 2, 8, 8.5, [-0.2, -0.4, -0.7, -1.1, -1.7, -2.5, -1.9, -1.3, -0.6, 0, 0.7, 1.3]],
  [1.2, 16, 2.6, 6, 11, [-0.2, -0.4, -0.7, -1.2, -1.8, -2.7, -1.9, -1.1, -0.3, 0.5, 1.3, 2.1]],
  [1.5, 8, 1.3, 17, 5.5, [-0.3, -0.6, -0.9, -1.4, -2, -2.8, -2.4, -1.9, -1.5, -1, -0.5, -0.1]],
  [1.5, 10, 1.6, 15, 7, [-0.3, -0.6, -0.9, -1.4, -2, -2.9, -2.4, -1.8, -1.3, -0.7, -0.2, 0.4]],
  [1.5, 12, 2, 13, 8.5, [-0.3, -0.6, -0.9, -1.4, -2.1, -3, -2.4, -1.7, -1, -0.4, 0.3, 1]],
  [1.5, 16, 2.6, 9, 11, [-0.3, -0.5, -0.9, -1.4, -2.1, -3.2, -2.4, -1.5, -0.7, 0.1, 1, 1.8]],
  [1.5, 20, 3.3, 8, 14, [-0.2, -0.5, -0.9, -1.4, -2.2, -3.4, -2.4, -1.4, -0.4, 0.7, 1.7, 2.7]],
  [2, 10, 1.6, 27, 7, [-0.4, -0.8, -1.3, -1.9, -2.7, -3.7, -3.2, -2.6, -2, -1.4, -0.9, -0.3]],
  [2, 12, 2, 22, 8.5, [-0.4, -0.8, -1.2, -1.8, -2.7, -3.8, -3.1, -2.5, -1.8, -1.1, -0.4, -0.3]],
  [2, 16, 2.6, 17, 11, [-0.3, -0.7, -1.2, -1.9, -2.7, -4, -3.1, -2.3, -1.4, -0.5, -0.3, -1.2]],
  [2, 20, 3.3, 13, 14, [-0.3, -0.7, -1.2, -1.9, -2.8, -4.2, -3.2, -2.1, -1, 0, 1.1, 2.2]],
  [2, 25, 4, 11, 17.5, [-0.3, -0.7, -1.2, -1.9, -2.9, -4.5, -3.2, -1.9, -0.7, 0.6, 1.8, 3.1]],
  [2.5, 12, 2, 35, 8.5, [-0.5, -1, -1.6, -2.3, -3.3, -4.7, -4, -3.2, -2.5, -1.8, -1.1, -0.4]],
  [2.5, 16, 2.6, 26, 11, [-0.5, -0.9, -1.5, -2.3, -3.3, -4.8, -3.9, -3, -2.1, -1.2, -0.3, 0.6]],
  [2.5, 20, 3.3, 21, 14, [-0.4, -0.9, -1.5, -2.3, -3.4, -5, -3.9, -2.8, -1.7, -0.6, 0.5, 1.6]],
  [2.5, 25, 4, 17, 17.5, [-0.4, -0.9, -1.5, -2.3, -3.5, -5.2, -3.9, -2.6, -1.4, -0.1, 1.2, 2.5]],
  [2.5, 32, 5, 13, 22, [-0.4, -0.9, -1.5, -2.4, -3.6, -5.6, -4, -2.4, -0.8, 0.7, 2.3, 3.9]],
  [3, 16, 2.6, 38, 11, [-0.6, -1.2, -1.9, -2.8, -4, -5.7, -4.7, -3.8, -2.9, -2, -1.1, -0.1]],
  [3, 20, 3.3, 30, 14, [-0.5, -1.1, -1.8, -2.8, -4, -5.8, -4.7, -3.6, -2.5, -1.3, -0.2, 0.9]],
  [3, 25, 4, 24, 17.5, [-0.5, -1.1, -1.8, -2.8, -4.1, -6, -4.7, -3.4, -2.1, -0.7, -0.6, 1.9]],
  [3, 32, 5, 19, 22, [-0.5, -1.1, -1.8, -2.8, -4.2, -6.3, -4.7, -3.1, -1.5, 0.1, 1.7, 3.3]],
  [3, 40, 6.5, 15, 28, [-0.5, -1, -1.8, -2.9, -4.5, -6.8, -4.8, -2.8, -0.8, 1.3, 3.3, 5.3]],
  [4, 20, 3.3, 54, 14, [-0.7, -1.6, -2.5, -3.7, -5.3, -7.5, -6.3, -5.2, -4, -2.8, -1.6, -0.4]],
  [4, 25, 4, 42, 17.5, [-0.7, -1.5, -2.5, -3.7, -5.3, -7.7, -6.3, -4.9, -3.5, -2.1, -0.7, 0.7]],
  [4, 32, 5, 34, 22, [-0.7, -1.5, -2.4, -3.7, -5.4, -7.9, -6.3, -4.6, -2.9, -1.2, 0.4, 2.1]],
  [4, 40, 6.5, 27, 28, [-0.7, -1.4, -2.4, -3.7, -5.6, -8.4, -6.3, -4.2, -2.1, 0, 2.1, 4.2]],
  [4, 50, 8, 21, 35, [-0.6, -1.2, -2.4, -3.8, -5.8, -8.9, -6.4, -3.9, -1.3, 1.2, 3.7, 6.2]],
  [5, 25, 4, 67, 17.5, [-0.9, -1.9, -3.1, -4.6, -6.6, -9.4, -7.9, -6.5, -5.1, -3.6, -2.2, -0.7]],
  [5, 32, 5, 52, 22, [-0.9, -1.9, -3.1, -4.6, -6.7, -9.6, -7.9, -6.1, -4.4, -2.7, -0.9, 0.8]],
  [5, 40, 6.5, 42, 28, [-0.9, -1.8, -3, -4.6, -6.8, -10, -7.8, -5.7, -3.5, -1.3, 0.8, 3]],
  [5, 50, 8, 33, 35, [-0.8, -1.8, -3, -4.7, -7, -10, -7.9, -5.3, -2.7, -0.1, 2.5, 5.1]],
  [5, 63, 10, 26, 45, [-0.8, -1.7, -3, -4.7, -7.3, -11, -8, -4.8, -1.7, 1.5, 4.6, 7.8]],
  [6, 32, 5, 75, 22, [-1.1, -2.3, -3.8, -5.6, -8, -11, -9.5, -7.7, -5.9, -4.1, -2.3, -0.6]],
  [6, 40, 6.5, 60, 28, [-1.1, -2.3, -3.7, -5.5, -8.1, -12, -9.4, -7.2, -5, -2.7, -0.5, 1.7]],
  [6, 50, 8, 48, 35, [-1, -2.2, -3.6, -5.5, -8.2, -12, -9.4, -6.8, -4.1, -1.4, 1.2, 3.9]],
  [6, 63, 10, 38, 45, [-1, -2.1, -3.6, -5.6, -8.5, -13, -9.5, -6.2, -3, 0.2, 3.4, 6.6]]];

/* PMETH (index.html V191, ligne 5040) */
D192.PMETH = {
  pli: { cn: ['Presse plieuse CN', ['Débiter à Σ cotes + ΔL.', 'Monter le poinçon et la matrice, choisir le V.', 'Régler la butée à cote + ΔL/2, plier une chute.', 'Mesurer l\'angle, corriger, lancer la série.']], tablier: ['Plieuse à tablier', ['Débiter à Σ cotes + ΔL (tablier).', 'Tracer la ligne de pli ou régler la butée arrière.', 'Serrer la tôle sous le nez, relever le tablier au-delà de l\'angle.', 'Contrôler à l\'équerre : le retour élastique se corrige à la main.']] },
  virole: { r3: ['Rouleuse 3 rouleaux', ['Croquer les deux bords à la presse ou sur la rouleuse.', 'Rouler par passes, contrôler au gabarit.', 'Pointer le joint, finir de rouler si besoin.', 'Souder puis recalibrer.']], r4: ['Rouleuse 4 rouleaux', ['Pincer la tôle : le bord se croque directement.', 'Rouler en une ou plusieurs passes.', 'Croquer l\'autre bord, fermer, pointer.']], croq: ['Presse plieuse : plis successifs', ['Tracer les lignes de pli au pas calculé.', 'Plier chaque ligne à l\'angle unitaire, sans déplacer le réglage.', 'Fermer avec les derniers plis au poinçon adapté.', 'Pointer, souder et contrôler au gabarit : la forme reste à facettes.']] },
  cone: { r3: ['Rouleuse, rouleau incliné', ['Découper le secteur.', 'Incliner le rouleau, ou freiner le petit côté.', 'Rouler par petites passes en guidant la tôle.', 'Contrôler les deux diamètres au gabarit.']], croq: ['Presse plieuse : par génératrices', ['Tracer les génératrices sur le secteur.', 'Plier chaque génératrice, du grand au petit côté.', 'Fermer, pointer, souder.', 'Contrôler les deux diamètres.']] },
  cylcoupe: { tube: ['Tube du commerce', ['Imprimer le gabarit et l\'enrouler autour du tube.', 'Tracer puis couper à la scie ou au plasma.', 'Ébavurer et préparer le joint.']], r3: ['Tôle roulée', ['Découper le développé.', 'Croquer, rouler, pointer.', 'Souder la génératrice, contrôler.']], croq: ['Presse plieuse : plis successifs', ['Découper le développé.', 'Plier suivant les génératrices.', 'Fermer et souder.']] },
  cylcyl: { tube: ['Tube du commerce', ['Tracer le piquage au gabarit, couper.', 'Tracer le trou sur le collecteur, couper.', 'Présenter, ajuster, pointer, souder.']], r3: ['Tôle roulée', ['Découper les deux flancs.', 'Rouler et souder chaque virole.', 'Assembler selon la ligne de pénétration.']] },
  tremie: { pli: ['Une seule tôle pliée', ['Découper le développé d\'un seul tenant.', 'Plier suivant les lignes de pli.', 'Fermer par une soudure, sur l\'arête la plus simple.']], faces: ['Faces découpées et soudées', ['Découper chaque face en vraie grandeur.', 'Préparer les arêtes selon le DMOS.', 'Assembler sur gabarit, pointer, souder.']], croq: ['Partie ronde par génératrices', ['Découper le développé et tracer les génératrices.', 'Plier chaque génératrice, de la partie plane vers la partie ronde.', 'Fermer, pointer, souder.']] },
  carrerond: { croq: ['Pliage par génératrices', ['Découper le développé.', 'Plier chaque génératrice progressivement à la presse.', 'Fermer par une soudure et recalibrer le rond.']], deux: ['Deux demi-coques', ['Découper deux demi-développés.', 'Plier chaque coque séparément.', 'Assembler par deux soudures, souvent plus simple sur grande pièce.']] }
};

/* TINFO (index.html V191, ligne 5174) */
D192.TINFO = { profils: ['Comparer les sections et vérifier une barre.', 'Formules de géométrie des sections, dimensions usuelles des catalogues, EN 1993-1-1.'], masse: ['Estimer une masse pour le levage, le transport ou le chiffrage.', 'Masses volumiques courantes, géométrie.'], boulons: ['Vérifier un boulon au cisaillement et à la traction.', 'EN 1993-1-8.'], soudage: ['Vérifier un cordon d\'angle.', 'EN 1993-1-8, méthode simplifiée.'], dmos: ['Préparer un mode opératoire à faire valider.', 'Trame inspirée de l\'ISO 15609-1 ; la validation reste celle du coordinateur.'], devel: ['Calculer vite un développé simple.', 'Géométrie et fibre neutre.'], pression: ['Approcher une épaisseur ou une pression de tube.', 'Formule de la contrainte circonférentielle, à confirmer avec le code applicable.'], elingage: ['Comprendre l\'effet de l\'angle d\'élingage sur la charge.', 'Statique, bonnes pratiques de levage.'], convert: ['Convertir sans erreur d\'unité.', 'Système international.'], regl: ['Avoir un point de départ de réglage.', 'Ordres de grandeur d\'atelier. Le DMOS et la fiche produit priment.'], retrait: ['Anticiper le retrait et l\'écart à prévoir.', 'Formules empiriques de retrait, à recaler sur vos essais.'], gaz: ['Choisir un gaz, un débit et estimer une purge.', 'ISO 14175 pour la désignation ; débits d\'usage.'], espace: ['Répartir des cordons discontinus.', 'EN 1993-1-8.'], compat: ['Savoir si deux matériaux s\'assemblent et avec quel apport.', 'Règles générales de métallurgie ; fiche du fabricant.'], defauts: ['Passer d\'un défaut observé à ses causes.', 'ISO 6520-1 pour la classification, retours d\'atelier.'], iso5817: ['Connaître les limites d\'un défaut selon le niveau.', 'Résumé de l\'ISO 5817 : seule la norme fait foi.'], torche: ['Reconnaître et remonter les pièces d\'une torche.', 'Dispositions courantes du commerce ; notice de votre torche.'], electrode: ['Choisir, conserver et régler une électrode enrobée.', 'ISO 2560-A, AWS A5.1 ; ordres de grandeur, fiche du fabricant.'], registre: ['Garder la trace des soudures et des contrôles.', 'Principes de traçabilité de l\'EN 1090 et de l\'ISO 3834.'], offset: ['Trouver la longueur à couper entre deux coudes.', 'Trigonométrie, encombrement théorique des coudes EN 10253.'], cintre: ['Préparer un cintrage de tube.', 'Géométrie de la fibre moyenne.'], piquage: ['Imprimer le gabarit d\'un piquage.', 'Géométrie de l\'intersection de cylindres.'], iso: ['Dessiner une ligne en quelques touches et obtenir la liste de débit.', 'Géométrie, coudes à 90° théoriques.'], bank: ['Garder l\'entraxe dans une batterie de tuyaux.', 'Trigonométrie.'], coude: ['Recouper un coude ou tracer un coude en tronçons.', 'Géométrie.'], hydro: ['Préparer une épreuve hydraulique.', 'DESP annexe I §7.4 ; le code et l\'organisme priment.'], poids: ['Connaître la charge d\'une ligne pour ses supports.', 'Géométrie, masses volumiques.'], pente: ['Convertir une pente.', 'Trigonométrie.'], tremie: ['Développer une trémie quelle que soit sa forme.', 'Triangulation, vraies grandeurs.'], coupe1: ['Débiter des barres avec le moins de chute possible.', 'Rangement glouton, tête-bêche, géométrie des coupes.'], coupe2: ['Estimer le nombre de tôles.', 'Imbrication par rangées.'], dxf: ['Créer un fichier de découpe de platine.', 'Format DXF, géométrie.'], onglet: ['Trouver les angles d\'un assemblage en onglet.', 'Trigonométrie.'], presse: ['Vérifier la force et choisir le V.', 'Formule d\'atelier F ≈ 1,33·Rm·e²·L/V ; abaque de la presse.'], trig: ['Mettre d\'équerre et calculer un angle.', 'Trigonométrie.'], percage: ['Régler une perceuse et choisir un avant-trou.', 'Vitesses de coupe usuelles, ISO métrique.'], spec: ['Choisir une nuance selon l\'usage.', 'Séries EN 10025, 10028, 10088, 10216 et 10217.'], bride: ['Retrouver une bride et ses boulons.', 'Rappel de l\'EN 1092-1 : à vérifier sur la norme.'], codes: ['Retrouver une couleur, une polarité, une cote de coude.', 'NF X 08-100, usages d\'atelier.'], symb: ['Lire un symbole de soudage.', 'ISO 2553.'], frac: ['Passer des pouces aux millimètres.', '1 pouce = 25,4 mm.'], piece: ['Voir la pièce formée, son développé et sa fabrication.', 'Géométrie, fibre neutre, triangulation, ΔL d\'atelier.'], cotes: ['Trouver la longueur à débiter et les butées.', 'Σ cotes extérieures + ΔL ; abaque de la presse à privilégier.'], roulage: ['Préparer le roulage d\'une virole.', 'Géométrie à 3 rouleaux, retour élastique de Gardiner.'], gamme: ['Écrire une gamme de fabrication et de montage.', 'Pratiques de préparation.'], barre: ['Comparer des plans de coupe.', 'Optimisation de mise en barre.'], soudab: ['Connaître les précautions d\'un matériau.', 'Règles générales de soudabilité, à confirmer.'], codap: ['S\'initier au dimensionnement d\'une enveloppe.', 'Formules d\'étude inspirées des codes ; n\'est pas le CODAP.'], sequence: ['Trouver l\'ordre de pliage et tenir les tolérances.', 'Modèle géométrique 2D, formules d\'atelier, abaque de presse.'] };

/* MISS (index.html V191, ligne 5205) */
D192.MISS = {
  besoin: ['Comprendre le besoin', 'Reformulez la demande du client : fonctions, critères, niveaux. Listez trois questions à lui poser.', 'Une page d\'analyse fonctionnelle', [], ['concept'], 'USCN0Q', 45],
  concept: ['Proposer deux solutions', 'Dessinez deux solutions à main levée et comparez-les dans une matrice : coût, délai, fabrication, montage.', 'Deux croquis et une matrice de décision', [], ['concept'], 'USCN0Q', 60],
  note: ['Écrire la note de calcul', 'Identifiez les charges et dimensionnez l\'élément principal. Vérifiez la résistance et la déformation.', 'Note de calcul signée', ['profils', 'masse'], ['poutre', 'poteau'], 'USME3K', 90],
  assem: ['Justifier un assemblage', 'Choisissez un assemblage critique et calculez ses cordons ou ses boulons.', 'Une page de calcul et un croquis', ['soudage', 'boulons'], ['soudure'], 'USMC8A', 45],
  plan: ['Dessiner le plan coté', 'Réalisez le plan de l\'élément principal, aéré, avec cartouche et tolérances générales.', 'Plan au format A3', [], ['cotation', 'aerer'], 'USCM08', 90],
  devel: ['Développer la pièce formée', 'Obtenez le développé, choisissez la méthode de mise en forme et exportez le DXF.', 'Fiche de développé et DXF', ['piece', 'tremie'], ['tracage', 'formage'], 'USMC89', 45],
  seq: ['Préparer le pliage', 'Définissez l\'ordre de pliage, l\'outillage et les butées, puis les cotes à surveiller.', 'Fiche de réglage de presse', ['sequence', 'cotes', 'presse'], ['pliage'], 'USMC89', 45],
  barre: ['Optimiser le débit', 'Listez les barres et les angles de coupe, puis réduisez la chute.', 'Plan de débit', ['coupe1', 'barre'], ['decoupe'], 'USMC8B', 30],
  dmos: ['Préparer le DMOS', 'Rédigez le mode opératoire d\'une soudure représentative et justifiez vos réglages.', 'DMOS à faire valider', ['dmos', 'regl', 'gaz'], ['procsoud', 'joints'], 'USMC8A', 60],
  gamme: ['Écrire la gamme', 'Décrivez les opérations, les machines de l\'atelier et les temps.', 'Gamme de fabrication et de montage', ['gamme'], ['prepa'], 'USMC8B', 60],
  chiffre: ['Chiffrer l\'affaire', 'Calculez le prix de revient et le prix de vente, avec une provision pour aléas.', 'Devis argumenté', [], ['chiffrage'], 'USCN0Q', 60],
  risque: ['Analyser les risques', 'Identifiez les risques à l\'atelier et sur site, puis les mesures de prévention.', 'Analyse de risques', [], ['risques'], 'USCN0B', 45],
  ctrl: ['Prévoir les contrôles', 'Choisissez le niveau de qualité, les contrôles et les preuves à conserver.', 'Plan de contrôle', ['iso5817', 'registre'], ['cnd', 'qualite'], 'USMC8A', 45],
  tuy: ['Tracer la ligne', 'Créez la ligne, sortez la liste de débit et préparez l\'épreuve.', 'Isométrique, débit et fiche d\'épreuve', ['iso', 'offset', 'hydro'], ['plans'], 'USMC8B', 60],
  eco: ['Mesurer l\'impact', 'Estimez la masse et le carbone. Proposez une amélioration concrète.', 'Une page de bilan', ['masse'], ['eco'], 'TED001', 30],
  com: ['Présenter au client', 'Écrivez le mail d\'envoi du devis, puis préparez cinq minutes de présentation orale.', 'Mail et support oral', [], [], 'USCM09', 45],
  en: ['Écrire au fournisseur en anglais', 'Rédigez une demande de prix en anglais pour un produit de l\'affaire.', 'Un court mail en anglais', [], [], 'USCM0A', 20]
};

/* PARC (index.html V191, ligne 5304) */
D192.PARC = [
  { id: 'lp', lib: 'Licence pro CACI', sub: 'Cnam LP12900B', niv: 'Niveau 6', blocs: [], ans: null },
  { id: 'bac', lib: 'Bac pro TCI', sub: 'Technicien en chaudronnerie industrielle', niv: 'Niveau 4', rncp: 'RNCP38337', url: 'https://www.francecompetences.fr/recherche/rncp/38337/', blocs: [['BC01', 'Analyse, exploitation des données techniques et préparation avec assistance numérique'], ['BC02', 'Fabrication de tout ou partie d\'un ensemble chaudronné'], ['BC03', 'Réhabilitation sur chantier d\'ensembles chaudronnés']], gen: 'Les autres blocs (mathématiques, physique-chimie, économie-gestion, PSE, langues, français, histoire-géographie, arts, EPS) ne sont pas traités ici, sauf quand un module les croise.', ans: [['2nde', 'Découvrir l\'atelier et les matières', 'metaux:D:1 plans:A:1 maths:D:1 cotation:D:1 decoupe:A:2 pliage:D:2 formage:D:2 procsoud:D:2 electrodes:D:2 risques:A:2', 'coupe1 percage masse trig presse torche postes acierie', 'carter'], ['1re', 'Préparer et fabriquer', 'statique:D:1 plans:M:1 cotation:A:1 aerer:A:1 tracage:A:1 decoupe:M:2 pliage:A:2 formage:A:2 joints:A:2 arc:A:2 deform:D:2 defauts:D:2 prepa:D:1 risques:A:2', 'piece cotes sequence tremie roulage gamme regl gaz postes', 'brasero'], ['Tle', 'Conduire une réalisation et intervenir sur chantier', 'tracage:M:1 pliage:M:2 formage:M:2 joints:M:2 procsoud:A:2 defauts:A:2 cnd:D:2 prepa:A:1 qualite:D:2 risques:M:3 chiffrage:D:1 implantation:D:3 eco:D:1', 'sequence piece tremie gamme barre dmos registre', 'tremie']], res: [['Technologie métier 2nde', 'https://claude.ai/artifact/TrvUiqYiQ9KsxQzPqJYa3g'], ['Exercices E2 Terminale', 'https://claude.ai/artifact/42q2JA5a1RJT9RFZvNT2vS'], ['CCF blanc E2', 'https://claude.ai/artifact/TMK9LinUDh2cibViwc5H9e']] },
  { id: 'bts', lib: 'BTS CRCI', sub: 'Conception et réalisation en chaudronnerie industrielle', niv: 'Niveau 5', rncp: 'RNCP37405', url: 'https://www.francecompetences.fr/recherche/rncp/37405/', blocs: [['BC01', 'Réponse à une affaire'], ['BC02', 'Conception d\'un ensemble chaudronné et de son processus de réalisation'], ['BC03', 'Organisation et suivi de la réalisation, préfabrication, installation et maintenance']], ans: [['1re année', 'Consolider les bases et concevoir', 'statique:A:2 bases:A:2 maths:A:2 metaux:A:2 plans:M:2 cotation:M:2 aerer:M:2 decoupe:A:3 pliage:M:2 formage:A:2 tracage:M:2 procsoud:A:2 arc:A:3 poutre:A:2 poteau:D:2 risques:A:3', 'profils masse soudage piece sequence tremie cotes roulage', 'carter'], ['2e année', 'Répondre à une affaire et l\'organiser', 'poteau:A:2 soudure:A:2 joints:M:2 metallo:A:2 deform:A:3 defauts:A:3 cnd:A:3 concept:M:1 chiffrage:M:1 platine:A:2 prepa:M:3 qualite:A:3 implantation:A:1 eco:A:1', 'dmos gamme barre codap iso5817 registre', 'portique']] },
  { id: 'csts', lib: 'CS Technicien en soudage', sub: 'Certificat de spécialisation', niv: 'Niveau 4', rncp: 'RNCP38311', url: 'https://www.francecompetences.fr/recherche/rncp/38311/', blocs: [['BC01', 'Analyse et exploitation des données préparatoires à une intervention'], ['BC02', 'Préfabrication et contrôle de tout ou partie d\'une ligne de tuyauterie'], ['BC03', 'Réalisation, montage et gestion du chantier en milieu professionnel']], warn: 'Intitulés tels que publiés sur la fiche : ils sont identiques à ceux du CS Technicien en tuyauterie, ce qui mérite une vérification sur le référentiel officiel.', ans: [['Année de spécialisation', 'Maîtriser les procédés et la qualité', 'metaux:M:1 plans:A:1 procsoud:M:2 electrodes:M:2 arc:M:2 joints:M:2 metallo:A:1 deform:A:2 defauts:M:2 cnd:A:2 soudure:A:1 qualite:A:3 risques:M:3', 'dmos regl gaz torche electrode postes defauts iso5817 soudab compat registre', 'cuve']] },
  { id: 'cstt', lib: 'CS Technicien en tuyauterie', sub: 'Certificat de spécialisation', niv: 'Niveau 4', rncp: 'RNCP38312', url: 'https://www.francecompetences.fr/recherche/rncp/38312/', blocs: [['BC01', 'Analyse et exploitation des données préparatoires à une intervention'], ['BC02', 'Préfabrication et contrôle de tout ou partie d\'une ligne de tuyauterie'], ['BC03', 'Réalisation, montage et gestion du chantier en milieu professionnel']], ans: [['Année de spécialisation', 'Tracer, préfabriquer et monter une ligne', 'plans:M:1 cotation:A:1 tracage:M:1 decoupe:A:2 joints:A:2 procsoud:A:2 deform:A:2 defauts:A:2 cnd:A:2 prepa:A:1 qualite:D:2 risques:M:3', 'iso offset piquage cintre coude bank hydro poids pente bride', 'vapeur']] },
  { id: 'sai', lib: 'Titre pro SAI', sub: 'Soudeur assembleur industriel', niv: 'Niveau 3', rncp: 'RNCP40037', url: 'https://www.francecompetences.fr/recherche/rncp/40037/', blocs: [['CCP1', 'Souder à plat des ouvrages métalliques en semi-automatique et TIG'], ['CCP2', 'Assembler les éléments d\'un ensemble métallique'], ['CCP3', 'Souder en toutes positions en semi-automatique et TIG']], ans: [['CCP1 : souder à plat', 'Régler son poste et réussir à plat', 'plans:D:1 metaux:D:1 procsoud:A:1 arc:A:1 joints:A:1 defauts:D:1 risques:A:1', 'regl gaz torche postes defauts', 'carter'], ['CCP2 : assembler', 'Tracer, pointer, monter d\'équerre', 'plans:A:2 cotation:D:2 decoupe:A:2 pliage:D:2 tracage:D:2 deform:A:2', 'trig masse coupe1 retrait piece', 'brasero'], ['CCP3 : toutes positions', 'Tenir le bain et contrôler son travail', 'arc:A:3 joints:A:3 defauts:A:3 cnd:D:3 qualite:D:3 metallo:D:3', 'regl iso5817 defauts dmos', 'gardecorps']] }
];

/* SEANCE (index.html V191, ligne 5327) */
D192.SEANCE = {
statique: { ess: ['Une structure immobile est en équilibre : forces et moments s\'annulent.', 'Chaque appui bloque des mouvements : c\'est ce qui crée des réactions.', 'On isole toujours un élément avant de calculer.', 'Les charges permanentes et variables se traitent séparément.'], acc: 'Pourquoi un chariot de 500 kg au milieu d\'une poutre charge-t-il autant chaque appui, alors que le même chariot près d\'un appui charge presque tout sur lui ?', plus: `<h3>Passer du réel au modèle</h3><p>Le calcul ne porte jamais sur la vraie structure, mais sur un modèle simplifié. Une platine boulonnée peut être modélisée par une articulation si elle laisse tourner, ou par un encastrement si elle est très rigide. Ce choix change complètement les résultats : c'est la première décision du chargé d'affaires, et elle doit être écrite dans la note de calcul.</p><table class="t"><thead><tr><th>Liaison réelle</th><th>Modèle courant</th><th>Réactions dans le plan</th></tr></thead><tbody><tr><td>Poutre posée sur un corbeau, trou oblong</td><td>Appui simple</td><td>1 force</td></tr><tr><td>Attache par cornières sur l'âme</td><td>Articulation</td><td>2 forces</td></tr><tr><td>Platine épaisse, 8 boulons, raidisseurs</td><td>Encastrement</td><td>2 forces et 1 moment</td></tr></tbody></table><h3>Les erreurs qui coûtent cher</h3><ul><li>Oublier le poids propre : sur une grande portée, il peut dépasser la charge utile.</li><li>Confondre kg et kN : 1 000 kg font environ 10 kN.</li><li>Prendre le moment par rapport à un point sans vérifier le sens de rotation.</li></ul>`, ex: ['Poutre de 5 m, charge de 20 kN à 1,5 m de A', ['On isole la poutre et on place RA et RB, verticales vers le haut.', 'Moment en A : RB × 5 − 20 × 1,5 = 0, donc RB = 30 / 5 = 6 kN.', 'Somme des forces verticales : RA + RB = 20, donc RA = 14 kN.', 'Contrôle : l\'appui le plus proche de la charge reprend le plus. C\'est bien A.'], 'RA = 14 kN, RB = 6 kN'], td: [['Poutre de 8 m, charge répartie de 6 kN/m. Réactions ?', 'Charge totale 48 kN, par symétrie RA = RB = 24 kN.'], ['Poutre de 4 m, 10 kN à 1 m de A et 10 kN à 3 m de A. Réactions ?', 'RB × 4 = 10 × 1 + 10 × 3 = 40, donc RB = 10 kN et RA = 10 kN.'], ['Console de 2 m, 5 kN en bout. Réactions à l\'encastrement ?', 'Force verticale 5 kN et moment 5 × 2 = 10 kN·m.'], ['Une élingue verticale porte une charge de 800 kg. Effort en kN ?', '800 × 9,81 / 1 000 ≈ 7,85 kN.']], at: 'Autour d\'un portique de l\'atelier : identifier les appuis réels, dessiner le modèle, comparer les avis du groupe.', cas: 'Un client veut suspendre un palan de 1 t à une panne existante. Quelles informations demandez-vous avant de répondre ?' },
bases: { ess: ['Contrainte = effort divisé par surface, en MPa.', 'On compare la sollicitation à la résistance : le taux de travail doit rester sous 1.', 'ELU pour la sécurité, ELS pour la déformation.', 'Une note de calcul se relit : hypothèses, formule, valeurs, unité, conclusion.'], acc: 'Une note de calcul parfaitement juste mais sans hypothèses écrites a-t-elle de la valeur devant un client ?', plus: `<h3>La trame d'une note de calcul</h3><ol><li><b>Objet :</b> quel élément, pour quelle affaire, quel indice de plan.</li><li><b>Normes et matériaux :</b> Eurocode retenu, nuance, épaisseur.</li><li><b>Charges :</b> permanentes, exploitation, climatiques, avec leurs origines.</li><li><b>Modèle :</b> schéma, appuis, portées.</li><li><b>Sollicitations :</b> combinaisons et efforts.</li><li><b>Vérifications :</b> résistance, stabilité, déformation.</li><li><b>Conclusion :</b> taux de travail, élément retenu, réserves.</li></ol><h3>Les ordres de grandeur à connaître</h3><table class="t"><tbody><tr><td>Acier</td><td>7 850 kg/m³, E = 210 000 MPa</td></tr><tr><td>Plancher d'atelier léger</td><td>souvent 2,5 à 5 kN/m²</td></tr><tr><td>Flèche courante d'une poutre</td><td>L/200 à L/300 selon l'usage</td></tr><tr><td>Résistance S235</td><td>235 MPa environ</td></tr></tbody></table><p>Si un résultat s'écarte fortement de ces repères, on cherche d'abord l'erreur d'unité.</p>`, ex: ['Tirant Ø 20 mm en S235 sous 40 kN', ['Section : π × 20² / 4 ≈ 314 mm².', 'Contrainte : 40 000 / 314 ≈ 127 MPa.', 'Résistance : 235 MPa avec γM0 = 1.', 'Taux de travail : 127 / 235 ≈ 0,54.'], 'Le tirant convient, à 54 % de sa résistance.'], td: [['Plat 60 × 10 en S355 tendu par 150 kN. Taux de travail ?', 'A = 600 mm², σ = 250 MPa, taux = 250 / 355 ≈ 0,70.'], ['G = 10 kN, Q = 6 kN. Combinaison ELU ?', '1,35 × 10 + 1,5 × 6 = 22,5 kN.'], ['G = 10 kN, Q = 6 kN. Combinaison ELS caractéristique ?', '10 + 6 = 16 kN.'], ['Une flèche de 18 mm sur 6 m respecte-t-elle L/300 ?', 'L/300 = 20 mm : oui, 18 < 20.']], at: 'Reprendre une note de calcul d\'une affaire réelle ou fictive : repérer ce qui manque et ce qui permettrait à un tiers de la vérifier.', cas: 'Votre calcul donne un taux de 1,02. Le client insiste pour garder le profil. Que faites-vous, et comment l\'écrivez-vous ?' },
maths: { ess: ['Une unité fausse suffit à fausser tout le calcul.', 'Pythagore et la trigonométrie résolvent la plupart des tracés.', 'Inertie et module dépendent surtout de la hauteur.', 'On vérifie toujours un résultat par un ordre de grandeur.'], acc: 'Vous lisez 25 sur la calculatrice : 25 quoi ? Comment savoir si c\'est plausible ?', plus: `<h3>La méthode pour ne pas se tromper d'unité</h3><p>Écrivez les unités dans le calcul comme des nombres. Elles se simplifient et le résultat indique si la formule est juste : une contrainte doit finir en N/mm². Pour rester simple, travaillez toujours en <b>N et mm</b> puis convertissez à la fin : 1 kN = 1 000 N, 1 kN·m = 10⁶ N·mm, 1 cm⁴ = 10⁴ mm⁴, 1 cm³ = 10³ mm³.</p><h3>Trigonométrie d'atelier</h3><table class="t"><thead><tr><th>Je connais</th><th>Je cherche</th><th>Formule</th></tr></thead><tbody><tr><td>Deux côtés de l'angle droit</td><td>La diagonale</td><td>√(a² + b²)</td></tr><tr><td>Hypoténuse et angle</td><td>Côté adjacent</td><td>L × cos α</td></tr><tr><td>Hypoténuse et angle</td><td>Côté opposé</td><td>L × sin α</td></tr><tr><td>Côté adjacent et angle</td><td>Côté opposé</td><td>a × tan α</td></tr></tbody></table><h3>Pourquoi la hauteur compte tant</h3><p>Le moment quadratique d'un rectangle varie en h³. Une tôle posée à plat fléchit énormément ; la même tôle sur chant fléchit très peu. C'est tout l'intérêt d'un IPE : la matière est loin de la fibre neutre.</p>`, ex: ['Contreventement de 3 m × 4 m, effort horizontal de 12 kN', ['Longueur de la diagonale : √(3² + 4²) = 5 m.', 'Angle avec l\'horizontale : cos α = 4 / 5 = 0,8.', 'Effort dans la diagonale : 12 / 0,8 = 15 kN.', 'Contrôle : la diagonale reprend plus que l\'effort horizontal, c\'est logique.'], 'L = 5 m, effort 15 kN'], td: [['Convertir 18 kN·m en N·mm.', '18 × 10⁶ N·mm.'], ['Rectangle 50 × 100 : comparer I à plat et sur chant.', 'À plat : 100 × 50³ / 12 ≈ 1,04 × 10⁶ mm⁴. Sur chant : 50 × 100³ / 12 ≈ 4,17 × 10⁶ mm⁴, 4 fois plus.'], ['Rampe de 6 m à 15° : quelle hauteur ?', '6 × sin 15° ≈ 1,55 m.'], ['Calculer Wel d\'un rectangle 40 × 120.', '40 × 120² / 6 = 96 000 mm³ = 96 cm³.']], at: 'Mesurer un cadre de l\'atelier, calculer sa diagonale théorique, puis la mesurer : le cadre est-il d\'équerre ?', cas: 'Comparez deux cornières de même masse mais de sections différentes : laquelle choisir pour une traverse ?' },
metaux: { ess: ['L\'acier est du fer avec moins de 2 % de carbone.', 'La désignation donne la résistance et la résilience.', 'Plus il y a de carbone, plus l\'acier est difficile à souder.', 'Inox et aluminium demandent des précautions propres.'], acc: 'Pourquoi peut-on plier une tôle S235 mais pas une pièce en fonte ?', plus: `<h3>Lire une désignation sans se tromper</h3><table class="t"><thead><tr><th>Désignation</th><th>Ce qu'elle dit</th></tr></thead><tbody><tr><td>S355J2+N</td><td>Acier de construction, 355 MPa, 27 J à −20 °C, état normalisé</td></tr><tr><td>P265GH</td><td>Acier pour appareils à pression, 265 MPa, tenue à chaud</td></tr><tr><td>1.4307 (304L)</td><td>Inox austénitique bas carbone</td></tr><tr><td>1.4404 (316L)</td><td>Inox avec molybdène, meilleur en milieu chloré</td></tr><tr><td>EN AW-5083</td><td>Aluminium au magnésium, soudable</td></tr></tbody></table><h3>Les essais qui donnent ces valeurs</h3><ul><li><b>Traction :</b> limite Re, résistance Rm, allongement A %.</li><li><b>Résilience Charpy :</b> énergie absorbée par une éprouvette entaillée, à une température donnée.</li><li><b>Dureté :</b> résistance à la pénétration, utile en ZAT.</li></ul><h3>Le certificat matière</h3><p>Le certificat EN 10204 relie la tôle à sa coulée. Le type 2.2 s'appuie sur des contrôles non spécifiques ; le type 3.1 sur des essais du lot, validés par un responsable indépendant de la production. Il se demande à la commande, jamais après.</p>`, ex: ['Choisir un acier pour un garde-corps extérieur à −15 °C', ['Sollicitation modérée : S235 ou S275 suffisent en résistance.', 'Température basse : on demande une résilience garantie à −20 °C, donc la qualité J2.', 'Corrosion : on prévoit galvanisation ou peinture.', 'Soudabilité : faible carbone, sans précaution particulière en faible épaisseur.'], 'S235J2 galvanisé, par exemple'], td: [['Décodez S275J0.', '275 MPa, 27 J à 0 °C.'], ['Vous lisez 304L et 304 : quelle différence pour le soudage ?', 'Le L limite le carbone et donc la formation de carbures de chrome.'], ['Quelle masse pour 1 m² d\'alu 5 mm ?', '0,005 m³ × 2 700 ≈ 13,5 kg.'], ['CE d\'un acier C 0,18 %, Mn 1,4 % (le certificat ne donne que C et Mn) ?', '0,18 + 1,4 / 6 ≈ 0,41 % ; comme seuls C et Mn sont donnés, l\'EN 1011-2 (annexe C, C.2.1) ajoute 0,03 : CE ≈ 0,44 % à retenir.']], at: 'Trier des chutes de l\'atelier : aimant, aspect, étincelle à la meuleuse, et comparer avec les repères. Rappeler que seul le certificat fait foi.', cas: 'Une tôle livrée n\'a pas de certificat, alors que le contrat l\'exige. Quelles sont vos options ?' },
plans: { ess: ['Le plan est un contrat : on lit, on ne mesure pas à la règle.', 'Chaque trait a un sens.', 'Les symboles de soudure disent quoi, où et comment.', 'L\'indice dit si le plan est le bon.'], acc: 'Un plan et une pièce ne sont pas d\'accord : qui a raison, et comment le savoir ?', plus: `<h3>Lire un plan en cinq temps</h3><ol><li><b>Cartouche :</b> titre, indice, échelle, matière, tolérances générales.</li><li><b>Nomenclature :</b> repères et quantités.</li><li><b>Vue générale :</b> se représenter la forme.</li><li><b>Coupes et détails :</b> comprendre l'intérieur et les assemblages.</li><li><b>Cotes et notes :</b> ce qu'il faut réellement réaliser et contrôler.</li></ol><h3>Passer de la vue à la pièce</h3><p>Une seule vue ne décrit jamais complètement une pièce. Pour la comprendre, on associe chaque arête d'une vue à son correspondant dans l'autre, à l'aide de lignes de rappel imaginaires. Un trait interrompu annonce une forme cachée.</p><h3>Lire un symbole de soudure complet</h3><p>Ligne de référence, flèche, symbole du joint, cote de gorge, longueur, procédé en queue. <b>a5 ∆ 100 (135)</b> signifie : cordon d'angle, gorge 5 mm, 100 mm de long, procédé MAG. Un drapeau indique le chantier, un cercle une soudure sur tout le contour.</p>`, ex: ['Lire : 2 × 40, Ø 14, e = 8, S235', ['2 × 40 : deux intervalles de 40 mm, soit 80 mm.', 'Ø 14 : perçage de 14 mm.', 'e = 8 : épaisseur de 8 mm.', 'S235 : nuance à commander et à vérifier.'], 'Une tôle de 8 mm, percée Ø 14, avec un entraxe total de 80 mm'], td: [['Échelle 1:5, 60 mm lus au plan à la règle : que vaut la pièce ?', '300 mm, mais il faut lire la cote si elle est indiquée.'], ['Plan indice C, atelier en B : que faites-vous ?', 'Arrêter, récupérer l\'indice C et vérifier ce qui change.'], ['Que signifie ∆ sur le trait interrompu ?', 'Cordon d\'angle côté opposé à la flèche.'], ['Combien de vues minimum pour une plaque percée simple ?', 'Souvent une vue et l\'épaisseur en note.']], at: 'Prendre une pièce de l\'atelier et en dessiner les vues à main levée, puis les échanger entre binômes pour les vérifier.', cas: 'Un sous-traitant vous renvoie une pièce conforme à un plan périmé. Qui paie et comment l\'éviter ?' },
cotation: { ess: ['On cote selon la fonction, pas selon la facilité.', 'Chaque cote une seule fois.', 'En chaîne, les écarts s\'additionnent.', 'Une cote de fermeture encaisse les écarts.'], acc: 'Une pièce a toutes ses cotes dans les tolérances, mais ne se monte pas. Comment est-ce possible ?', plus: `<h3>Construire une chaîne de cotes</h3><p>On part d'une condition à respecter, par exemple un jeu de montage, puis on remonte les cotes qui l'influencent. La condition vaut la somme des cotes positives moins la somme des négatives. Ses limites se calculent au pire cas : on additionne toutes les tolérances.</p><h3>Choisir la bonne tolérance</h3><table class="t"><thead><tr><th>Procédé</th><th>Précision courante</th></tr></thead><tbody><tr><td>Oxycoupage manuel</td><td>souvent ±1 à ±2 mm</td></tr><tr><td>Plasma automatique</td><td>souvent ±0,5 à ±1 mm</td></tr><tr><td>Laser</td><td>souvent ±0,1 à ±0,3 mm</td></tr><tr><td>Pliage CN, cote réglée à la butée</td><td>souvent ±0,2 à ±0,5 mm</td></tr><tr><td>Ensemble soudé</td><td>selon ISO 13920, souvent ±1 à ±4 mm</td></tr></tbody></table><p>Ces valeurs dépendent des machines : mesurez les vôtres. Demander une tolérance plus serrée que ce que le procédé permet impose un usinage, donc un coût.</p>`, ex: ['Jeu de montage entre deux pattes', ['Logement 100 ±0,3, pièce 98 ±0,2.', 'Jeu nominal : 100 − 98 = 2 mm.', 'Tolérance au pire cas : 0,3 + 0,2 = 0,5 mm.', 'Jeu mini 1,5 mm, jeu maxi 2,5 mm.'], 'Le jeu reste positif : le montage passe toujours'], td: [['4 cotes à ±0,5 en chaîne. Écart maxi ?', '±2 mm.'], ['Comment réduire ce cumul sans changer de procédé ?', 'Coter depuis une référence commune.'], ['Quelle tolérance ISO 2768-m pour 250 mm ?', '±0,5 mm.'], ['Quelle tolérance ISO 13920 B pour 1 500 mm ?', '±4 mm.']], at: 'Mesurer cinq pièces identiques d\'un lot et comparer les écarts réels à la tolérance demandée au plan.', cas: 'Un client exige ±0,1 mm sur une pièce soudée de 2 m. Comment répondez-vous ?' },
aerer: { ess: ['Un plan encombré provoque des erreurs.', 'Les cotes vont hors de la vue quand c\'est possible.', 'Les petites cotes près de la pièce, les grandes plus loin.', 'Un détail agrandi vaut mieux qu\'une zone illisible.'], acc: 'Combien de temps faut-il à un collègue pour trouver une cote sur votre dernier plan ?', plus: `<h3>Préparer sa mise en page avant de coter</h3><p>Choisissez d'abord le format et l'orientation. Placez la vue principale, laissez une marge pour les cotes de chaque côté, puis seulement les vues secondaires. Il vaut mieux trois vues lisibles qu'une feuille pleine : ajoutez une feuille si nécessaire.</p><h3>Sur un logiciel de CAO</h3><ul><li>Créez un style unique de cotes pour tout le dossier.</li><li>Évitez la cotation automatique sans relecture : elle entasse les cotes.</li><li>Masquez les arêtes tangentes si elles gênent la lecture.</li><li>Vérifiez l'épaisseur des traits à l'impression, pas à l'écran.</li></ul><h3>Une grille de relecture</h3><table class="t"><tbody><tr><td>Toutes les cotes utiles sont présentes, une seule fois</td><td>☐</td></tr><tr><td>Aucun croisement évitable</td><td>☐</td></tr><tr><td>Vues alignées et bien espacées</td><td>☐</td></tr><tr><td>Cartouche et indice à jour</td><td>☐</td></tr><tr><td>Lisible au format d'impression</td><td>☐</td></tr></tbody></table>`, ex: ['Réorganiser un plan de platine percée de 12 trous', ['Regrouper en un motif : « 12 × Ø 18 ».', 'Coter les entraxes depuis une référence, hors de la vue.', 'Placer l\'épaisseur et la matière en note.', 'Passer du A4 chargé au A3 aéré si nécessaire.'], 'Moitié moins d\'indications, autant d\'informations'], td: [['Une série de 5 pas de 80 : quelle notation ?', '5 × 80 (= 400).'], ['Quelle échelle pour un détail de 20 mm rendu à 100 mm ?', '5:1.'], ['Où mettre « Ébavurer toutes les arêtes » ?', 'Dans les notes générales, près du cartouche.'], ['Une vue a 8 traits interrompus. Que proposer ?', 'Une coupe.']], at: 'Refaire à la main le plan le plus chargé de l\'atelier, puis demander à un apprenti d\'une autre année de le lire.', cas: 'Comparez deux plans du même objet : lequel enverriez-vous à un sous-traitant, et pourquoi ?' },
decoupe: { ess: ['Le procédé dépend de la matière, de l\'épaisseur et de la précision.', 'L\'oxycoupage ne convient qu\'aux aciers au carbone.', 'La saignée se compense dans le programme.', 'Une coupe thermique modifie le bord.'], acc: 'Vous avez 200 pièces en inox 3 mm à découper : quel procédé, et pourquoi pas les autres ?', plus: `<h3>Comparer les procédés</h3><table class="t"><thead><tr><th>Procédé</th><th>Matières</th><th>Épaisseur courante</th><th>Atout</th><th>Limite</th></tr></thead><tbody><tr><td>Cisaille</td><td>Tôles</td><td>Selon capacité</td><td>Rapide, sans saignée</td><td>Coupes droites</td></tr><tr><td>Oxycoupage</td><td>Acier carbone</td><td>Forte</td><td>Peu coûteux en grande épaisseur</td><td>Précision, ZAT</td></tr><tr><td>Plasma</td><td>Métaux conducteurs</td><td>Fine à moyenne</td><td>Rapide, polyvalent</td><td>Biais de coupe</td></tr><tr><td>Laser</td><td>Métaux</td><td>Fine à moyenne</td><td>Très précis</td><td>Investissement</td></tr><tr><td>Jet d'eau</td><td>Tout</td><td>Large</td><td>Pas d'effet thermique</td><td>Lent, coût</td></tr></tbody></table><h3>Préparer un programme de découpe</h3><ol><li>Vérifier le DXF : échelle, contours fermés, doublons.</li><li>Choisir l'amorçage hors de la pièce.</li><li>Découper les formes intérieures avant le contour.</li><li>Imbriquer et laisser un pont entre pièces.</li><li>Compenser la saignée côté matière à enlever.</li></ol><h3>Qualité de coupe</h3><p>La norme ISO 9013 classe les coupes thermiques selon la perpendicularité et la rugosité. Un bord prévu pour être soudé doit être propre et sans oxyde épais. Sur un bord fortement durci, on meule avant pliage pour éviter l'amorce de fissure.</p>`, ex: ['Trou de Ø 100 au plasma, saignée de 2 mm', ['Sans compensation, le trou sortirait de Ø 100 + 2 = 102 mm si l\'axe suivait le contour.', 'Pour un trou, la trajectoire se décale vers l\'intérieur de la moitié de la saignée.', 'Trajectoire : Ø 100 − 2 = Ø 98 mm.', 'La machine fait ce calcul si la compensation est activée.'], 'Trajectoire Ø 98 pour un trou réel Ø 100'], td: [['Pièce de 200 mm, saignée 3 mm. Largeur de trajectoire pour un contour extérieur ?', '203 mm.'], ['Combien de pièces de 500 × 300 dans une tôle de 3 000 × 1 500, sans perte ?', '6 × 5 = 30.'], ['Quel procédé pour 80 mm d\'acier S235 ?', 'L\'oxycoupage.'], ['Quel procédé pour une pièce traitée sensible à la chaleur ?', 'Le jet d\'eau.']], at: 'À la table plasma : découper un carré et un trou, mesurer, comparer à la cote demandée et régler la compensation.', cas: 'Le plasma donne un biais gênant sur 15 mm. Quelles options proposez-vous, avec quels coûts ?' },
poutre: { ess: ['Une poutre reprend un moment et un effort tranchant.', 'La flèche varie comme L⁴ : la portée est décisive.', 'On vérifie résistance, stabilité et déformation.', 'Le déversement guette la semelle comprimée.'], acc: 'Pourquoi passer de 4 à 8 m de portée ne double-t-il pas seulement la flèche ?', plus: `<h3>La démarche complète de vérification</h3><ol><li><b>Charges :</b> poids propre et exploitation, en kN/m.</li><li><b>Combinaison ELU :</b> 1,35 G + 1,5 Q.</li><li><b>Moment et tranchant :</b> qL²/8 et qL/2 pour une poutre simple.</li><li><b>Résistance :</b> M ≤ Wpl × fy / γM0.</li><li><b>Déversement :</b> si la semelle comprimée n'est pas maintenue.</li><li><b>ELS :</b> flèche avec G + Q, sans coefficients.</li></ol><h3>Pourquoi la flèche décide souvent</h3><p>Sur une longue portée, un profil suffisant en résistance peut rester trop souple. Le choix se fait alors sur l'inertie I. Une flèche excessive n'effondre rien, mais provoque fissures de cloisons, vibrations et perte de confiance du client.</p><h3>Améliorer une poutre</h3><table class="t"><thead><tr><th>Levier</th><th>Effet sur la flèche</th></tr></thead><tbody><tr><td>Réduire la portée de 20 %</td><td>Environ −59 %</td></tr><tr><td>Doubler I</td><td>−50 %</td></tr><tr><td>Passer en S355</td><td>Aucun</td></tr><tr><td>Encastrer les extrémités</td><td>Fort, mais assemblages coûteux</td></tr></tbody></table>`, ex: ['IPE 200 en S235, portée 5 m, q = 8 kN/m à l\'ELU', ['M = 8 × 5² / 8 = 25 kN·m.', 'Mpl,Rd = 221 × 10³ × 235 / 10⁶ ≈ 52 kN·m.', 'Taux = 25 / 52 ≈ 0,48.', 'V = 8 × 5 / 2 = 20 kN, très inférieur à la capacité de l\'âme.'], 'Résistance vérifiée, flèche et déversement restent à contrôler'], td: [['q = 12 kN/m, L = 6 m : moment maxi ?', '12 × 36 / 8 = 54 kN·m.'], ['Même poutre : tranchant maxi ?', '12 × 6 / 2 = 36 kN.'], ['P = 20 kN centré sur 4 m : moment ?', '20 × 4 / 4 = 20 kN·m.'], ['Flèche limite L/250 sur 7 m ?', '28 mm.']], at: 'Charger une petite poutre d\'essai avec des masses connues, mesurer la flèche au comparateur et comparer au calcul.', cas: 'La poutre de passerelle convient en résistance mais vibre. Quelles solutions proposez-vous au client ?' },
poteau: { ess: ['Un poteau comprimé cède souvent par flambement.', 'La longueur de flambement dépend des appuis.', 'Il flambe autour de son axe faible.', 'Un maintien intermédiaire est très efficace.'], acc: 'Pourquoi une règle fine se courbe-t-elle d\'un coup, alors qu\'on l\'a à peine chargée ?', plus: `<h3>Le chemin de vérification</h3><ol><li>Déterminer Lcr pour chaque axe selon les appuis et les maintiens.</li><li>Calculer l'élancement λ = Lcr / i.</li><li>Calculer l'élancement réduit λ̄ = λ / (93,9 × ε), avec ε = √(235 / fy).</li><li>Choisir la courbe de flambement selon le profil, puis lire χ.</li><li>Vérifier : N ≤ χ × A × fy / γM1.</li></ol><h3>Choisir un bon poteau</h3><table class="t"><thead><tr><th>Section</th><th>Comportement</th></tr></thead><tbody><tr><td>HEA, HEB</td><td>Bon compromis, axe faible à surveiller</td></tr><tr><td>Tube carré ou rond</td><td>Même inertie dans toutes les directions</td></tr><tr><td>IPE</td><td>Axe faible très défavorable</td></tr></tbody></table><h3>Le poteau n'est jamais seul</h3><p>Un poteau de portique reçoit aussi un moment. La vérification combine alors compression et flexion. Un défaut d'aplomb de 1/200 sur un poteau crée un moment supplémentaire : la pose et le calage comptent autant que le calcul.</p>`, ex: ['HEA 160 de 3 m, bi-articulé, en S235', ['A = 38,8 cm², iz = 3,98 cm environ.', 'Lcr = 3 m, λ = 3 000 / 39,8 ≈ 75.', 'λ̄ = 75 / 93,9 ≈ 0,80.', 'Courbe c pour l\'axe faible : χ ≈ 0,66.', 'Nb,Rd ≈ 0,66 × 3 880 × 235 / 1 000 ≈ 602 kN.'], 'Environ 600 kN, contre 912 kN sans flambement'], td: [['Poteau de 4 m encastré-libre : Lcr ?', '8 m.'], ['Même poteau avec un maintien en tête : que devient Lcr (encastré-articulé) ?', 'Environ 2,8 m.'], ['Lcr multiplié par 3 : effet sur Ncr ?', 'Divisée par 9.'], ['S355 : valeur de ε ?', '√(235/355) ≈ 0,81.']], at: 'Comprimer des tiges fines de longueurs différentes à la main ou sur une petite presse : observer le mode de flambement et l\'effet d\'un maintien.', cas: 'Un poteau existant doit reprendre 30 % de charge en plus. Listez trois renforts et leurs contraintes de chantier.' }
};

/* SEANCE_PLUS (index.html V191, ligne 5373) */
D192.SEANCE_PLUS = {
decoupe: `<h3>Choisir en situation : trois cas à discuter</h3><p><b>Cas 1 : 40 goussets de 12 mm en S235.</b> Le plasma automatique convient : il est rapide et la précision suffit pour une pièce soudée. On meule les bords s'ils doivent recevoir une soudure exigeante. Le laser ne se justifie que si les trous sont précis et nombreux.</p><p><b>Cas 2 : une tôle inox de 2 mm, très visible.</b> Le laser donne un bord propre et une faible déformation. Avec le plasma, le bord s'oxyde davantage et la finition coûte plus cher. On compare donc le prix de la coupe au prix total, finition comprise.</p><p><b>Cas 3 : des bandes droites de 3 m.</b> La cisaille est imbattable, sans saignée et sans chaleur. Il faut seulement vérifier sa capacité sur la nuance réelle : un S355 ou un inox demande plus de force qu'un acier doux, donc l'épaisseur maximale baisse.</p><h3>Sécurité à la découpe</h3><p>Les découpes thermiques produisent fumées, rayonnement et projections. On vérifie l'aspiration de la table, les lunettes adaptées et l'absence de matières combustibles. Une cisaille se règle machine à l'arrêt, avec les protections en place : on ne passe jamais la main derrière les lames.</p>`,
cnd: `<h3>Comprendre le principe de chaque méthode</h3><p><b>Ressuage :</b> un liquide très fluide entre dans les fissures débouchantes. Après rinçage de la surface, un révélateur fait ressortir le liquide resté piégé : une trace colorée apparaît. Le temps de pénétration est imposé par le mode opératoire.</p><p><b>Magnétoscopie :</b> on aimante la pièce. Un défaut perturbe le champ magnétique et attire de fines particules, qui dessinent sa forme. La méthode est rapide, mais il faut magnétiser dans deux directions pour ne pas manquer un défaut parallèle au champ.</p><p><b>Ultrasons :</b> une onde traverse le métal et revient quand elle rencontre un obstacle. On lit la position du défaut sur un écran. Le résultat dépend beaucoup du contrôleur et de l'état de surface.</p><p><b>Radiographie :</b> les rayons traversent la pièce et impressionnent un film ou un capteur. Un manque de matière apparaît plus sombre. Le film sert de preuve durable, mais le site doit être balisé pendant le tir.</p><h3>Lire un rapport de contrôle</h3><p>Un rapport utile indique la pièce, le repère de soudure, la méthode, la norme, le niveau d'acceptation, le résultat, le nom et la certification du contrôleur. Si l'un de ces éléments manque, le rapport perd une grande partie de sa valeur devant un client ou un organisme.</p>`,
implantation: "<h3>Les pièges</h3><ul><li>Oublier le bord et l'écart du plasma : la feuille de calcul promet des flancs que la table ne placera pas.</li><li>Arrondir le nombre de tôles à l'entier inférieur : la série n'est pas complète.</li><li>Chiffrer le flanc seul, sans la chute : le devis est trop bas.</li><li>Tourner un flanc pour gagner une pièce et plier dans le sens du laminage.</li><li>Calculer avec les cotes finies au lieu du flanc capable (longueur développée).</li><li>Garder toutes les chutes sans marquage : elles encombrent le rack et ne servent plus.</li></ul>",
qualite: `<h3>Les preuves à garder pour chaque soudure sensible</h3><table class="t"><thead><tr><th>Question du client</th><th>Preuve à fournir</th></tr></thead><tbody><tr><td>Quelle matière ?</td><td>Certificat et numéro de coulée</td></tr><tr><td>Comment a-t-on soudé ?</td><td>DMOS et QMOS</td></tr><tr><td>Qui a soudé ?</td><td>Qualification et poinçon</td></tr><tr><td>Est-ce conforme ?</td><td>Relevés et rapports de contrôle</td></tr></tbody></table><h3>Mettre en place un contrôle de première pièce</h3><p>Le principe est simple : aucune série ne démarre tant que la première pièce n'a pas été mesurée et validée. Ce contrôle prend quelques minutes et évite de produire cent pièces fausses. On note la valeur mesurée, la date et le nom de la personne.</p><h3>Choisir de bons indicateurs</h3><p>Trois indicateurs suffisent souvent à l'atelier : le taux de reprise, le respect des délais et le nombre de non-conformités par cause. Un diagramme de Pareto montre alors les quelques causes qui expliquent la majorité des problèmes. On agit sur celles-là, on vérifie le résultat, et on recommence le mois suivant.</p>`,
eco: `<h3>Mener une petite analyse en classe</h3><ol><li><b>Choisir le périmètre :</b> par exemple, de la production de l'acier à la livraison.</li><li><b>Lister les quantités :</b> masses, distances, énergie, peinture ou galvanisation.</li><li><b>Trouver les facteurs :</b> FDES du fournisseur, base de données reconnue, avec leur date.</li><li><b>Calculer et classer :</b> quel poste pèse le plus ?</li><li><b>Agir :</b> proposer une amélioration sur le premier poste, pas sur le plus facile.</li></ol><h3>Parler vrai à un client</h3><p>Une affirmation environnementale doit pouvoir se prouver. Dire que l'acier est recyclable est exact. Dire qu'une structure est « neutre en carbone » sans méthode ni preuve ne l'est pas. Donnez plutôt une comparaison chiffrée, avec le périmètre et la source. Si une donnée est incertaine, dites-le : la confiance y gagne.</p><h3>L'atelier compte aussi</h3><p>Réparer une fuite d'air comprimé, couper les postes inutilisés, trier les chutes et réduire les déplacements sont des gestes modestes, mais visibles et utiles pour les apprentis. Ils installent de bonnes habitudes, en plus du calcul.</p>`,
risques: `<h3>Préparer une intervention chez un client</h3><p>Avant l'arrivée de l'équipe, on visite les lieux avec l'entreprise utilisatrice. On identifie les risques liés à la présence simultanée de plusieurs activités, puis on écrit les mesures quand la réglementation l'impose : durée des travaux ou nature dangereuse. Les consignes sont expliquées à chaque intervenant, pas seulement au chef d'équipe.</p><h3>Réagir en cas d'accident</h3><ol><li>Protéger : couper la machine ou l'énergie sans s'exposer.</li><li>Examiner la victime, puis faire alerter : secouriste du site et secours, avec un message clair.</li><li>Secourir selon sa formation.</li><li>Rendre compte : même un presque-accident mérite d'être signalé, pour éviter le suivant.</li></ol><h3>Le rôle du formateur et de l'apprenti</h3><p>Un apprenti a le droit de poser une question et d'alerter. Une consigne qu'on ne comprend pas se redemande avant de commencer.</p>`,
plans: `<h3>Comprendre une coupe</h3><p>Une coupe répond à la question : que verrait-on si on tranchait la pièce ? Le plan de coupe est indiqué par un trait mixte avec deux lettres, par exemple A-A, et des flèches qui donnent le sens du regard. Les parties tranchées sont hachurées ; ce qui se trouve derrière reste dessiné sans hachures. Sur une pièce épaisse, c'est souvent la vue la plus utile.</p><h3>Du plan à la commande</h3><p>La nomenclature sert à préparer l'achat. Pour chaque repère, on relève la quantité, la matière, les dimensions et la masse. On y ajoute les chutes et on vérifie les longueurs de barre disponibles. Une ligne oubliée peut bloquer l'atelier plusieurs jours.</p>`,
tracage: `<h3>Préparer un gabarit de contrôle</h3><p>Un gabarit en tôle mince ou en carton permet de vérifier la forme avant soudage. Sur un piquage, on l'enroule sur le tube pour tracer la coupe. Sur une virole, un gabarit de rayon montre les plats. Il coûte peu de temps et évite de découvrir l'erreur après assemblage.</p><h3>Les vérifications avant découpe</h3><ul><li>La somme des longueurs correspond-elle à la circonférence moyenne ?</li><li>Les génératrices ont-elles la même longueur de chaque côté du joint ?</li><li>La tôle disponible contient-elle le développé, avec son sens de laminage ?</li><li>Le joint de fermeture est-il placé à l'endroit le plus accessible et le moins sollicité ?</li></ul>`,
joints: `<h3>Contrôler la préparation avant de souder</h3><p>Un calibre de soudeur mesure l'angle, le talon, le jeu et le dénivelé entre tôles. Ce contrôle prend moins d'une minute. Un dénivelé trop important crée un manque de fusion ou un raccordement brutal : on corrige avant de pointer, car reprendre après soudage coûte bien plus cher.</p><h3>Assembler des épaisseurs différentes</h3><p>Quand deux tôles d'épaisseurs différentes se rejoignent, un changement brutal concentre les contraintes. On réalise souvent une transition en biseau sur la plus épaisse, selon la pente demandée par la norme ou le code. Le plan doit le préciser.</p><h3>Le gougeage en sécurité</h3><p>Le gougeage arc-air est très bruyant et projette du métal fondu. On protège l'environnement, on oriente les projections vers une zone sûre, et on meule ensuite la surface avant de ressouder.</p>`,
electrodes: `<h3>Comparer l'électrode aux autres procédés</h3><p>L'électrode enrobée se distingue par son équipement simple et léger. Elle ne demande pas de bouteille, supporte mieux le vent et atteint des endroits où une torche passe mal. En revanche, il faut changer d'électrode souvent, retirer le laitier, et le taux de dépôt reste plus faible. En atelier, le MAG est souvent plus productif ; sur chantier, l'électrode garde tout son intérêt.</p><h3>Bien préparer son poste</h3><ul><li>Vérifier la polarité indiquée sur la boîte, pince porte-électrode au bon pôle.</li><li>Placer la pince de masse près de la soudure, sur du métal propre.</li><li>Garder un marteau à piquer et une brosse, et porter des lunettes pour piquer.</li><li>Déposer les chutes d'électrodes dans un seau métallique : elles restent chaudes.</li></ul>`,
prepa: `<h3>Lire un chemin critique, sur un exemple</h3><p>Une affaire compte quatre tâches : études 5 jours, approvisionnement 10 jours, fabrication 8 jours, montage 3 jours. La fabrication commence quand les études et l'approvisionnement sont terminés. Si études et approvisionnement démarrent ensemble, le chemin critique passe par l'approvisionnement : 10 + 8 + 3 = 21 jours. Les études ont 5 jours de marge. Accélérer les études ne raccourcit donc pas l'affaire.</p><h3>Mettre à jour le planning</h3><p>Un planning qui n'est jamais relu perd vite sa valeur. Faites un point court chaque semaine : ce qui est fait, ce qui glisse, les décisions à prendre. Prévenir un client tôt d'un retard est toujours mieux que de le lui annoncer le jour de la livraison.</p>`,
soudure: `<h3>Soudure ou boulons ?</h3><p>La soudure donne un assemblage continu et compact, souvent plus simple en atelier. Le boulonnage se pose vite sur chantier et se démonte. En pratique, on soude à l'atelier ce qui sera transporté en une pièce, et on boulonne les raccords de montage. La décision dépend de l'accès, de la météo, du contrôle et du coût.</p><h3>Quand le calcul ne suffit pas</h3><p>En cas de charges répétées, comme un chemin de roulement, la résistance statique ne dit rien de la tenue à la fatigue. La forme du joint et sa qualité deviennent décisives. Ce domaine dépasse ce module : demandez un avis spécialisé.</p>`,
defauts: `<h3>Comparer deux soudeurs sans les juger</h3><p>Quand un défaut apparaît chez un seul soudeur, on regarde d'abord son poste et ses réglages avant de conclure. S'il apparaît chez tous, la cause est sans doute la matière, la préparation ou le mode opératoire. La discussion doit rester factuelle : l'objectif est de résoudre le problème.</p>`,
poutre: `<h3>Lire un tableau de profils</h3><p>Pour choisir un profil, on relève sa masse, son inertie Iy, ses modules Wel et Wpl. Le bon choix n'est pas le plus résistant, mais celui qui satisfait tous les critères avec la masse la plus faible. Un IPE un peu plus haut peut être plus léger qu'un HEA équivalent en flexion, mais moins stable au déversement et moins compact.</p>`,
metallo: `<h3>Choisir entre plusieurs actions</h3><p>Pour réduire un risque de fissuration, plusieurs actions sont possibles : préchauffer, utiliser un apport basique sec, augmenter l'énergie ou réduire le bridage. Elles n'ont pas le même coût. Le préchauffage demande du temps, du gaz et de la surveillance : on le justifie donc par le calcul, et on le trace quand le contrat le demande.</p>`,
concept: `<h3>Écouter le client</h3><p>Une demande exprime souvent une solution déjà imaginée. Reformulez à voix haute et posez des questions ouvertes : qu'est-ce qui pose problème aujourd'hui ? Qui utilisera l'ouvrage ? Que se passe-t-il s'il est indisponible une journée ? Les réponses changent parfois tout le projet.</p>`,
aerer: `<h3>Un plan, plusieurs lecteurs</h3><p>Le soudeur cherche les cordons, le contrôleur les tolérances, l'acheteur la nomenclature. Une bonne organisation permet à chacun de trouver sa réponse sans lire tout le plan.</p>`,
metaux: `<h3>Attention aux nuances voisines</h3><p>Deux tôles identiques à l'œil peuvent avoir des résistances très différentes. Marquez et rangez les chutes : une erreur de nuance ne se voit pas à la soudure, mais peut être grave en service.</p>`,
deform: `<h3>Mesurer pour progresser</h3><p>Notez la déformation réelle de chaque première pièce. Ces mesures remplacent peu à peu les estimations et deviennent une vraie base pour vos prochaines affaires.</p>`
};

/* APV36 (index.html V191, ligne 8573) */
D192.APV36 = {
  b11: ['Bride à collerette (type 11)', 'Bride forgée avec un long cou conique soudé bout à bout sur le tube. Le cou répartit les efforts : c\'est la bride des hautes pressions, des températures élevées et des lignes qui vibrent.'],
  b01: ['Bride plate à souder (type 01)', 'Disque percé enfilé sur le tube, tenu par deux soudures d\'angle (dedans et dehors). Simple et bon marché, pour l\'eau, l\'air et les basses pressions.'],
  b02: ['Bride tournante sur collet (types 02 et 32)', 'Le collet, soudé au tube, porte le joint ; la bride libre tourne autour pour aligner les trous. Économise l\'inox : seul le collet est dans la nuance du tube.'],
  b13: ['Bride filetée (type 13)', 'Vissée sur un tube fileté, sans soudure : petits diamètres, zones où l\'on ne peut pas souder (atmosphère explosive).'],
  b05: ['Bride pleine (type 05)', 'Disque plein boulonné sur une contre-bride : ferme une extrémité de ligne tout en restant démontable (nettoyage, extension future).'],
  van: ['Vanne d\'isolement', 'Ouvre ou ferme le passage (robinet-vanne, robinet à boisseau sphérique). On la manœuvre au volant ou au levier ; elle ne sert pas à régler le débit.'],
  pap: ['Vanne papillon', 'Un disque tourne d\'un quart de tour dans le passage. Très courte, serrée entre deux brides : idéale sur les gros diamètres d\'eau et d\'air.'],
  cla: ['Clapet anti-retour', 'Laisse passer le fluide dans un seul sens et se ferme seul si le flux s\'inverse. Sur l\'isométrique, la partie noire indique le sens interdit ; respecter la flèche au montage.'],
  fil: ['Filtre en Y', 'Un tamis retient les particules avant une pompe ou un appareil fragile. Le panier se démonte par le bouchon : laisser la place de le sortir.'],
  red: ['Réduction concentrique', 'Cône soudé qui passe d\'un diamètre à un autre en gardant le même axe. La réduction excentrée garde une génératrice droite (purge, aspiration de pompe).'],
  te: ['Té ou piquage', 'Départ d\'une branche sur la ligne : té forgé soudé bout à bout, ou piquage direct (tube découpé à la forme du collecteur et soudé dessus).'],
  ins: ['Instrument sur piquage', 'Manomètre, thermomètre ou capteur monté sur un petit piquage avec une vanne d\'isolement. Lettres normalisées dans le cercle : PI pression, TI température, LI niveau.'],
  ina: ['Instrument en ligne', 'Appareil traversé par tout le débit (débitmètre, compteur), monté entre deux brides. Sa position se cote depuis l\'axe d\'un nœud, souvent avec une longueur droite imposée avant et après.'],
  sup: ['Support', 'Reprend le poids de la ligne et guide sa dilatation : appui, guide, point fixe, suspente. Le symbole dit où il est, la nomenclature dit lequel.'],
  sch: ['Soudure chantier', 'Soudure faite au montage, sur site. Elle découpe la ligne en éléments préfabriqués à l\'atelier, transportables et ajustables.'],
  jt: ['Joint de bride', 'Rondelle serrée entre deux brides pour l\'étanchéité. Choisi selon le fluide, la température et la pression : fibre, graphite, PTFE, élastomère, spiralé métal-graphite.']
};

/* CONS39 (index.html V191, ligne 8814) */
D192.CONS39 = [
  ['e7018', 'e', 'ac', 'Basique E7018', 'E 42 4 B 42 H5', 'ISO 2560-A', 'E7018', 'AWS A5.1', 'e_basique', 'basique', '', "Structures sollicitées, fortes épaisseurs, pièces bridées. Faible hydrogène : étuvage et carquois.", 'Oerlikon Supercito 7018S ; ESAB OK 48.00 ; Lincoln Baso 100'],
  ['e70181', 'e', 'ac', 'Basique E7018-1 (résilience à basse température)', 'E 42 5 B 32 H5', 'ISO 2560-A', 'E7018-1', 'AWS A5.1', 'e_basique', 'basique', '', "Comme la E7018, avec une résilience garantie plus bas en température (appareils à pression, offshore).", 'Oerlikon Tenacito 38R ; ESAB OK 55.00 ; Lincoln Conarc 49C ; Böhler FOX EV 50'],
  ['e7016', 'e', 'ac', 'Basique E7016 (passes de racine)', 'E 38 2 B 12 H10', 'ISO 2560-A', 'E7016', 'AWS A5.1', 'e_basique', 'basique', '', "Passes de racine et soudage en position, tuyauterie. Accepte souvent le courant alternatif.", 'Oerlikon Spezial ; ESAB OK 53.70'],
  ['e6013', 'e', 'ac', 'Rutile E6013', 'E 38 0 RC 11', 'ISO 2560-A', 'E6013', 'AWS A5.1', 'e_rutile', 'rutile', '', "Serrurerie et travaux courants : amorçage facile, toutes positions, laitier qui se détache bien.", 'Oerlikon Overcord ; ESAB OK 46.00 ; Lincoln Omnia 46 ; Böhler FOX OHV'],
  ['e6013rr', 'e', 'ac', 'Rutile épais E6013 (bel aspect)', 'E 42 0 RR 12', 'ISO 2560-A', 'E6013', 'AWS A5.1', 'e_rutile', 'rutile', '', "Cordons d’angle lisses, à plat et en angle à plat. Peu adaptée à la verticale.", 'Oerlikon Fincord ; ESAB OK 43.32'],
  ['e7024', 'e', 'ac', 'Rutile à haut rendement E7024', 'E 42 0 RR 73', 'ISO 2560-A', 'E7024', 'AWS A5.1', 'e_hr', 'hr', '', "Poudre de fer dans l’enrobage : dépôt élevé, à plat et en angle à plat seulement. Intensité forte.", 'ESAB OK Femax 33.80 ; Lincoln Ferrod 165A'],
  ['e6010', 'e', 'ac', 'Cellulosique E6010', 'E 38 3 C 21', 'ISO 2560-A', 'E6010', 'AWS A5.1', 'e_cell', 'cell', '', "Pipelines, verticale descendante, forte pénétration. Ne pas étuver.", 'Lincoln Fleetweld 5P+ ; Böhler FOX CEL ; ESAB Pipeweld 6010 Plus ; Oerlikon Flexal 60'],
  ['e308l', 'e', 'ix', 'Inox 304L (type 308L)', 'E 19 9 L R 1 2', 'ISO 3581-A', 'E308L-17', 'AWS A5.4', 'e_inox', 'inox', '', "Inox austénitiques 304 et 304L.", 'Oerlikon Supranox 308L ; ESAB OK 61.30 ; Lincoln Limarosta 304L ; Böhler FOX EAS 2-A'],
  ['e316l', 'e', 'ix', 'Inox 316L', 'E 19 12 3 L R 1 2', 'ISO 3581-A', 'E316L-17', 'AWS A5.4', 'e_inox', 'inox', '', "Inox au molybdène 316 et 316L (tenue à la corrosion par piqûres).", 'Oerlikon Supranox 316L ; ESAB OK 63.30 ; Lincoln Limarosta 316L ; Böhler FOX EAS 4 M-A'],
  ['e309l', 'e', 'ht', 'Inox 309L (acier + inox, sous-couche)', 'E 23 12 L R 1 2', 'ISO 3581-A', 'E309L-17', 'AWS A5.4', 'e_inox', 'inox', '', "Assemblage acier non allié sur inox, sous-couche de placage. Limiter la dilution.", 'Oerlikon Supranox 309L ; ESAB OK 67.60 ; Lincoln Limarosta 309S ; Böhler FOX CN 23/12-A'],
  ['e2209', 'e', 'ix', 'Inox duplex 2209', 'E 22 9 3 N L R 1 2', 'ISO 3581-A', 'E2209-17', 'AWS A5.4', 'e_inox', 'inox', '', "Aciers duplex (type 1.4462). Énergie de soudage encadrée par le DMOS.", 'ESAB OK 67.50 ; Lincoln Arosta 4462'],
  ['enici', 'e', 'au', 'Fonte : électrode au nickel', 'E C Ni-CI 3', 'ISO 1071', 'ENi-CI', 'AWS A5.15', 'e_au', '', '', "Réparation de fonte à froid : cordons courts, martelage, pièce tiède à la main.", 'ESAB OK Ni-CI (OK 92.18) ; UTP 8'],
  ['w2si', 't', 'ac', 'Baguette acier W2Si', 'W 42 5 W2Si', 'ISO 636-A', 'ER70S-3', 'AWS A5.18', 't', '', 'I1 (argon)', "Aciers non alliés, tôles propres.", 'ESAB OK Tigrod 12.60 ; Böhler EML 5'],
  ['w3si1', 't', 'ac', 'Baguette acier W3Si1', 'W 42 5 W3Si1', 'ISO 636-A', 'ER70S-6', 'AWS A5.18', 't', '', 'I1 (argon)', "Aciers non alliés : la baguette TIG la plus courante en atelier (S235 à S355).", 'Oerlikon Carborod 1 ; Lincoln LNT 26 ; ESAB OK Tigrod 12.64'],
  ['w308l', 't', 'ix', 'Baguette inox 308LSi', 'W 19 9 L Si', 'ISO 14343-A', 'ER308LSi', 'AWS A5.9', 't', '', 'I1 (argon), protection envers', "Inox 304 et 304L.", 'ESAB OK Tigrod 308LSi ; Lincoln LNT 304LSi ; Oerlikon Inertrod 308LSi ; Böhler EAS 2-IG (Si)'],
  ['w316l', 't', 'ix', 'Baguette inox 316LSi', 'W 19 12 3 L Si', 'ISO 14343-A', 'ER316LSi', 'AWS A5.9', 't', '', 'I1 (argon), protection envers', "Inox 316 et 316L.", 'ESAB OK Tigrod 316LSi ; Lincoln LNT 316LSi ; Oerlikon Inertrod 316LSi ; Böhler EAS 4 M-IG (Si)'],
  ['w309l', 't', 'ht', 'Baguette inox 309LSi (acier + inox)', 'W 23 12 L Si', 'ISO 14343-A', 'ER309LSi', 'AWS A5.9', 't', '', 'I1 (argon), protection envers', "Assemblage acier non allié sur inox.", 'ESAB OK Tigrod 309LSi ; Lincoln LNT 309LSi'],
  ['w2209', 't', 'ix', 'Baguette inox duplex 2209', 'W 22 9 3 N L', 'ISO 14343-A', 'ER2209', 'AWS A5.9', 't', '', 'I1 (argon), protection envers', "Aciers duplex.", 'ESAB OK Tigrod 2209'],
  ['wal4043', 't', 'al', 'Baguette aluminium 4043 (AlSi5)', 'S Al 4043 (AlSi5)', 'ISO 18273', 'ER4043', 'AWS A5.10', 't_al', '', 'I1 (argon)', "Alliages d’aluminium de la série 6000. Coule bien, peu sensible à la fissuration ; teinte grise après anodisation.", 'ESAB OK Tigrod 4043'],
  ['wal5356', 't', 'al', 'Baguette aluminium 5356 (AlMg5)', 'S Al 5356 (AlMg5Cr(A))', 'ISO 18273', 'ER5356', 'AWS A5.10', 't_al', '', 'I1 (argon)', "Alliages d’aluminium des séries 5000 et 6000. Plus résistante que la 4043.", 'ESAB OK Tigrod 5356'],
  ['wni82', 't', 'au', 'Baguette base nickel (type 82)', 'S Ni 6082 (NiCr20Mn3Nb)', 'ISO 18274', 'ERNiCr-3', 'AWS A5.14', 't', '', 'I1 (argon), protection envers', "Alliages de nickel, assemblages hétérogènes en température.", 'ESAB OK Tigrod 19.85 ; UTP A 068 HH'],
  ['g3si1', 'f', 'ac', 'Fil acier G3Si1 (SG2)', 'G 42 4 M21 3Si1', 'ISO 14341-A', 'ER70S-6', 'AWS A5.18', 'f', '', 'M21 (Ar + 18 % CO₂) ou C1 (CO₂)', "Le fil MAG courant de l’atelier, S235 à S355.", 'Oerlikon Carbofil 1 ; ESAB OK Autrod 12.51 ; Lincoln Ultramag ; Böhler EMK 6 ; SAF-FRO Nertalic 70S'],
  ['g4si1', 'f', 'ac', 'Fil acier G4Si1 (SG3)', 'G 46 4 M21 4Si1', 'ISO 14341-A', 'ER70S-6', 'AWS A5.18', 'f', '', 'M21 (Ar + 18 % CO₂) ou C1 (CO₂)', "Plus de silicium et de manganèse : fortes intensités, tôles calaminées, S355 et au-delà.", 'Oerlikon Carbofil 1A ; ESAB OK Autrod 12.64 ; Lincoln Supramig ; Böhler EMK 8'],
  ['g308lsi', 'f', 'ix', 'Fil inox 308LSi', 'G 19 9 L Si', 'ISO 14343-A', 'ER308LSi', 'AWS A5.9', 'f_ix', '', 'M12 (Ar + 2 % CO₂)', "Inox 304 et 304L.", 'ESAB OK Autrod 308LSi ; Lincoln LNM 304LSi ; Oerlikon Inertfil 308LSi'],
  ['g316lsi', 'f', 'ix', 'Fil inox 316LSi', 'G 19 12 3 L Si', 'ISO 14343-A', 'ER316LSi', 'AWS A5.9', 'f_ix', '', 'M12 (Ar + 2 % CO₂)', "Inox 316 et 316L.", 'ESAB OK Autrod 316LSi ; Lincoln LNM 316LSi ; Oerlikon Inertfil 316LSi'],
  ['g309lsi', 'f', 'ht', 'Fil inox 309LSi (acier + inox)', 'G 23 12 L Si', 'ISO 14343-A', 'ER309LSi', 'AWS A5.9', 'f_ix', '', 'M12 (Ar + 2 % CO₂)', "Assemblage acier non allié sur inox.", 'ESAB OK Autrod 309LSi ; Lincoln LNM 309LSi'],
  ['g2209', 'f', 'ix', 'Fil inox duplex 2209', 'G 22 9 3 N L', 'ISO 14343-A', 'ER2209', 'AWS A5.9', 'f_ix', '', 'M12 (Ar + 2 % CO₂)', "Aciers duplex.", 'ESAB OK Autrod 2209'],
  ['al5356', 'f', 'al', 'Fil aluminium 5356 (AlMg5)', 'S Al 5356 (AlMg5Cr(A))', 'ISO 18273', 'ER5356', 'AWS A5.10', 'f_al', '', 'I1 (argon)', "MIG aluminium, séries 5000 et 6000. Galets en U et gaine téflon.", 'ESAB OK Autrod 5356'],
  ['al4043', 'f', 'al', 'Fil aluminium 4043 (AlSi5)', 'S Al 4043 (AlSi5)', 'ISO 18273', 'ER4043', 'AWS A5.10', 'f_al', '', 'I1 (argon)', "MIG aluminium, série 6000. Fil mou : torche courte ou torche à moteur.", 'ESAB OK Autrod 4043'],
  ['al5183', 'f', 'al', 'Fil aluminium 5183 (AlMg4,5Mn)', 'S Al 5183 (AlMg4,5Mn0,7(A))', 'ISO 18273', 'ER5183', 'AWS A5.10', 'f_al', '', 'I1 (argon)', "Aluminium de construction navale et de réservoirs (5083).", 'ESAB OK Autrod 5183'],
  ['cusi3', 'f', 'au', 'Fil cuivre-silicium CuSi3 (soudo-brasage MIG)', 'S Cu 6560 (CuSi3Mn1)', 'ISO 24373', 'ERCuSi-A', 'AWS A5.7', 'f_cu', '', 'I1 (argon)', "Soudo-brasage des tôles galvanisées : on ne fond pas la tôle, le zinc est préservé.", 'ESAB OK Autrod 19.30'],
  ['tp', 'ff', 'ac', 'Fil fourré rutile toutes positions', 'T 46 4 P M21 1 H5', 'ISO 17632-A', 'E71T-1M', 'AWS A5.20', 'ff', '', 'M21 (Ar + 18 % CO₂), ou C1 selon le fil', "Procédé 136 : fort dépôt en position, laitier à enlever entre les passes.", 'Oerlikon Fluxofil 14HD ; ESAB OK Tubrod 15.14 ; Lincoln Outershield 71E-H ; Böhler Ti 52-FD'],
  ['tb', 'ff', 'ac', 'Fil fourré basique', 'T 42 4 B M21 3 H5', 'ISO 17632-A', 'E70T-5M', 'AWS A5.20', 'ff', '', 'M21 (Ar + 18 % CO₂)', "Procédé 136 : très bonnes résiliences, fortes épaisseurs, plutôt à plat.", 'Oerlikon Fluxofil 31 ; ESAB OK Tubrod 15.00'],
  ['tm', 'ff', 'ac', 'Fil fourré à poudre métallique', 'T 46 4 M M21 1 H5', 'ISO 17632-A', 'E70C-6M', 'AWS A5.18', 'ff', '', 'M21 (Ar + 18 % CO₂)', "Procédé 138 : pas de laitier, fort dépôt, robot et grandes longueurs.", 'Oerlikon Fluxofil M10 ; ESAB OK Tubrod 14.12 ; Lincoln Outershield MC710-H'],
  ['tauto', 'ff', 'ac', 'Fil fourré sans gaz (auto-protecteur)', '', '', 'E71T-11', 'AWS A5.20', 'ff_auto', '', 'Aucun gaz', "Procédé 114 : chantier et extérieur. Polarité souvent CC − : lire la fiche du fil.", 'Lincoln Innershield NR-211-MP'],
  ['t308l', 'ff', 'ix', 'Fil fourré inox 308L', 'T 19 9 L P M21 1', 'ISO 17633-A', 'E308LT1-4', 'AWS A5.22', 'ff_ix', '', 'M21 (Ar + 18 % CO₂)', "Inox 304 et 304L, en position.", 'Böhler EAS 2 PW-FD ; Lincoln Cor-A-Rosta P304L ; ESAB Shield-Bright 308L X-tra'],
  ['t316l', 'ff', 'ix', 'Fil fourré inox 316L', 'T 19 12 3 L P M21 1', 'ISO 17633-A', 'E316LT1-4', 'AWS A5.22', 'ff_ix', '', 'M21 (Ar + 18 % CO₂)', "Inox 316 et 316L, en position.", 'Böhler EAS 4 PW-FD ; Lincoln Cor-A-Rosta P316L ; ESAB Shield-Bright 316L X-tra'],
  ['t309l', 'ff', 'ht', 'Fil fourré inox 309L (acier + inox)', 'T 23 12 L P M21 1', 'ISO 17633-A', 'E309LT1-4', 'AWS A5.22', 'ff_ix', '', 'M21 (Ar + 18 % CO₂)', "Assemblage acier non allié sur inox, sous-couche.", 'Böhler CN 23/12 PW-FD ; Lincoln Cor-A-Rosta P309L']
];

/* QB67 (index.html V191, ligne 11383) */
D192.QB67 = [
  ['metallo', 'Le temps t8/5 mesure :', ['la durée de passage de la ZAT de 800 à 500 °C', 'la durée totale de la passe de racine', 'le temps d\'attente imposé avant le contrôle'], 0, 'C\'est dans cet intervalle que l\'austénite se transforme : plus il est court, plus la ZAT est dure.'],
  ['metallo', 'À réglage identique, quel procédé transmet le plus d\'énergie à la pièce ?', ['le TIG (k = 0,6)', 'le MAG (k = 0,85)', 'l\'arc submergé (k = 1,0)'], 2, 'L\'arc est noyé sous le flux : presque rien ne se perd en rayonnement.'],
  ['metallo', 'Au-dessus de l\'épaisseur de transition, t8/5 :', ['diminue comme 1/d²', 'ne dépend plus de l\'épaisseur', 'augmente avec l\'épaisseur'], 1, 'La chaleur part dans trois directions : le régime est dit 3D.'],
  ['metallo', 'Pour une même énergie, une soudure d\'angle refroidit :', ['plus vite qu\'un bout à bout', 'moins vite qu\'un bout à bout', 'à la même vitesse'], 0, 'La chaleur a trois voies d\'évacuation au lieu de deux.'],
  ['metallo', 'Dans la méthode du CET, passer d\'électrodes H10 à H5 :', ['augmente le préchauffage', 'n\'a aucun effet', 'diminue le préchauffage'], 2, 'Moins d\'hydrogène diffusible, moins de risque de fissuration à froid.'],
  ['metallo', 'Une fissure au cœur du cordon, apparue pendant la solidification, est :', ['une fissure à chaud', 'une fissure à froid', 'un arrachement lamellaire'], 0, 'Elle naît dans la zone fondue, avant la fin de la solidification.'],
  ['metallo', 'L\'arrachement lamellaire se prévient surtout par :', ['un préchauffage plus élevé que d\'habitude', 'une tôle à propriétés garanties dans l\'épaisseur', 'un apport plus riche en carbone et en manganèse'], 1, 'Classes Z de la NF EN 10164, et détails qui évitent la traction dans l\'épaisseur.'],
  ['metallo', 'Une QMOS réussie suffit-elle à écarter la fissuration à froid en fabrication ?', ['oui, si le soudeur qui l\'a faite est qualifié', 'oui, si la fabrication garde le même procédé', 'non : l\'éprouvette est peu bridée'], 2, 'On s\'appuie sur le calcul du préchauffage ou sur des essais de fissuration.'],
  ['metaux', 'Quel métal conduit le mieux la chaleur ?', ['l\'acier inoxydable', 'le cuivre', 'le titane'], 1, 'Environ 400 W/m·K, presque dix fois l\'acier : il faut préchauffer.'],
  ['metaux', 'Un inox austénitique se déforme plus qu\'un acier au soudage surtout parce que :', ['il conduit mal la chaleur et se dilate plus', 'il fond à une température plus élevée', 'il contient plus de carbone que l\'acier'], 0, 'La chaleur reste près du cordon et la dilatation y est plus forte.'],
  ['metaux', 'Pour un acier à 0,08 % de carbone, l\'indice de trempabilité le plus adapté est :', ['le CEV de l\'IIW', 'aucun, le carbone est trop bas', 'le Pcm ou le CEN'], 2, 'Le CEV a été établi pour des aciers plus chargés en carbone.'],
  ['metaux', 'Comparer le CEV d\'une coulée au Pcm d\'une autre :', ['n\'a pas de sens', 'donne la plus soudable', 'est la méthode de la norme'], 0, 'On compare toujours deux coulées avec la même formule.'],
  ['metaux', 'Le nickel équivalent de Schaeffler regroupe les éléments qui favorisent :', ['la ferrite', 'l\'austénite', 'la martensite'], 1, 'Ni, C (× 30) et Mn (× 0,5) stabilisent l\'austénite.'],
  ['metaux', 'La dilution d\'une soudure est :', ['la part de métal d\'apport dans la zone fondue', 'la part de métal de base fondu dans la zone fondue', 'la perte de chrome par oxydation'], 1, 'Elle dépend du procédé, de la passe et de la préparation.'],
  ['metaux', 'Pour souder un S235 sur un 304L, l\'apport usuel est :', ['un 308L', 'un fil acier G3Si1', 'un 309L'], 2, 'Sur-allié, il compense l\'acier dilué et garde une zone fondue austénitique.'],
  ['metaux', 'Dans le chrome équivalent de Schaeffler, le silicium compte :', ['0,5 fois', '1,5 fois', '30 fois'], 1, 'Cr éq = Cr + Mo + 1,5 Si + 0,5 Nb.']];

/* Q98 (index.html V191, ligne 14689) */
D192.Q98 = {
  b2_metier: [['Le premier principe de prévention est de :', ['supprimer ou réduire le danger', 'porter des EPI', 'afficher une consigne'], 0, 'L\'EPI ne vient qu\'en quatrième.'], ['Au-delà de 85 dB(A) sur une journée, les protections auditives :', ['sont facultatives', 'doivent être portées', 'sont interdites'], 1, 'C\'est le second seuil d\'action.'], ['Un panneau rond bleu indique :', ['un danger', 'une interdiction', 'une obligation'], 2, 'Rouge interdit, bleu obligatoire, jaune danger, vert secours.'], ['Le numéro d\'urgence européen est le :', ['112', '118', '3630'], 0, 'Il marche depuis n\'importe quel téléphone.'], ['Le carter d\'une meuleuse est :', ['un EPI', 'une protection collective', 'une consigne'], 1, 'Il protège tout le monde, sans rien demander.'], ['Si le bruit augmente de 3 dB, la durée d\'exposition admise :', ['double', 'ne change pas', 'est divisée par deux'], 2, '+3 dB, c\'est deux fois plus d\'énergie.'], ['Face à un accident, on commence par :', ['protéger', 'secourir', 'déplacer la victime'], 0, 'Pour éviter une deuxième victime.'], ['Au poste de soudage, la veste en cuir protège surtout :', ['du bruit', 'des projections et du rayonnement', 'des fumées'], 1, 'Les fumées se traitent par l\'aspiration.'], ['Un triangle jaune bordé de noir signale :', ['une obligation', 'un chemin de secours', 'un danger'], 2, 'Il prévient : attention.']],
  b2_cordon: [['En MAG, la tension règle surtout :', ['la longueur d\'arc et la largeur du cordon', 'le débit de gaz', 'la propreté de la masse'], 0, 'Plus de tension, arc plus long, cordon plus large.'], ['Le dépassement du fil en MAG se règle :', ['au hasard : il ne change rien au cordon', 'd\'après le DMOS ou le fabricant du poste', 'au plus long possible, pour mieux voir le bain'], 1, 'Longueur de fil entre tube contact et pièce : sa valeur fait partie du DMOS.'], ['La position PB correspond à :', ['une soudure au plafond', 'une verticale montante', 'une soudure d\'angle à plat'], 2, 'PA à plat, PB angle à plat.'], ['Pendant le soudage, on regarde :', ['le bain de fusion', 'le bout du fil', 'la bouteille'], 0, 'C\'est le bain qui renseigne.'], ['Un débit de gaz courant en MAG est de :', ['1 à 2 L/min', '12 à 15 L/min', '60 à 80 L/min'], 1, 'À ajuster selon la buse et les courants d\'air.'], ['Cordon étroit et bombé, arc qui tape : la tension est :', ['trop haute', 'bien réglée', 'trop basse'], 2, 'On la monte un peu.'], ['Le caniveau se voit :', ['en surface, au bord du cordon', 'seulement en coupe', 'seulement à la radio'], 0, 'C\'est un sillon le long du cordon.'], ['La position PF est :', ['à plat', 'verticale montante', 'au plafond'], 1, 'On monte le long du joint.'], ['Avant d\'amorcer, on vérifie :', ['la couleur du fil', 'la marque du poste', 'le gaz, la masse, l\'aspiration et les écrans'], 2, 'Les quatre vérifications du poste.']],
  b2_cn: [['L\'origine d\'un programme est :', ['le point (0 ; 0) des coordonnées', 'le bouton d\'arrêt', 'le premier trou découpé'], 0, 'Les coordonnées se mesurent depuis elle.'], ['Sur la platine, le trou à X 175 et Y 25 est :', ['en haut à gauche', 'en bas à droite', 'au centre'], 1, 'X grand : à droite ; Y petit : en bas.'], ['Sur une platine percée, on découpe les trous :', ['après le contour', 'dans n\'importe quel ordre', 'avant le contour'], 2, 'La pièce ne doit pas bouger avant la fin.'], ['Sur une presse plieuse, l\'axe R règle :', ['la hauteur de la butée', 'la descente du tablier', 'la vitesse du moteur'], 0, 'X avance la butée, R la monte ou la descend.'], ['Le tour d\'un trou Ø 14 mesure environ :', ['14 mm', '44 mm', '154 mm'], 1, 'π × 14 = 44 mm.'], ['Pendant un cycle, l\'opérateur :', ['ajuste la tôle à la main', 'franchit la barrière pour vérifier', 'surveille depuis le pupitre, hors de la zone'], 2, 'La machine peut bouger sans prévenir.'], ['La simulation sert à :', ['voir le déroulement sans produire', 'remplacer le contrôle de la première pièce', 'régler le débit de gaz'], 0, 'Elle ne voit pas la matière réelle.'], ['Pour refaire la même pièce en série, une machine CN est :', ['moins régulière qu\'à la main', 'très régulière si le réglage est bon', 'incapable de répéter'], 1, 'Elle répète aussi les erreurs : d\'où le contrôle.'], ['Avant le départ, un programme se vérifie par :', ['sa couleur à l\'écran', 'sa taille en kilo-octets', 'son nom et son indice'], 2, 'Pour ne pas couper une ancienne version.']] };

/* CAL99 (index.html V191, ligne 14727) */
D192.CAL99 = `26090113001445|ACC|M-003 - Info 1|M. D.
26090115001645|ACC|M-003 - Info 1|M. D.
26090208151000|MA|M-105|Mme O.
26090210151200|AN|M-105, M-106 - Info|Mme Z.
26090213001445|EG|M-105|M. S.
26090215001645|HG|M-105|M. D.
26090308151000|SP|M-105|Mme R.
26090310151200|FR|M-105|M. D.
26090313001445|PF|M-104, M-105|M. M.
26090315001645|PF|M-104, M-105|M. M.
26090408151000|JI|Salle en extérieur|équipe
26090410151200|JI|Salle en extérieur|équipe
26090413001445|JI|Salle en extérieur|équipe
26090415001645|JI|Salle en extérieur|équipe
26092108151000|PF|M-003 - Info 1|M. M.
26092110151200|FR|M-105|M. D.
26092113001445|MA|M-105|Mme O.
26092115001645|HG|M-105|M. D.
26092208151000|PC|M-005 - Atelier Chaudronnerie|M. S.
26092208151000|PS|M-003 - Info 1, M-004 - Cabines soudure FL|M. P.
26092210151200|PC|M-005 - Atelier Chaudronnerie|M. S.
26092210151200|PS|M-003 - Info 1, M-004 - Cabines soudure FL|M. P.
26092213001445|AN|M-108, M-109|Mme Z.
26092215151700|EPS|M-105, M-Gymnase Kléber|M. C.
26092308151000|PS|M-003 - Info 1, M-004 - Cabines soudure FL|M. P.
26092308151000|PC|M-005 - Atelier Chaudronnerie|M. S.
26092310151200|PS|M-003 - Info 1, M-004 - Cabines soudure FL|M. P.
26092310151200|PC|M-005 - Atelier Chaudronnerie|M. S.
26092313001445|PSE|M-105|M. P.
26092408151000|SP|M-105|Mme R.
26092410151200|MA|M-105|Mme O.
26092413001445|EG|M-105|M. S.
26092415001645|AN|M-104, M-105|Mme Z.
26092508151000|PF|M-003 - Info 1|M. M.
26092510151200|PF|M-003 - Info 1|M. M.
26092513001445|FR|M-105, M-107|M. D.
26092808151000|FR|M-108|M. D.
26092810151200|SP|M-104|Mme R.
26092813001445|MA|M-105|Mme O.
26092815001645|TS|M-105|M. P.
26092908151000|AN|M-105, M-106 - Info|Mme Z.
26092910151200|FR|M-105, M-106 - Info|M. D.
26092913001445|MA|M-105|Mme O.
26092915151700|EPS|M-105, M-Gymnase Kléber|M. C.
26093008151000|PC|M-005 - Atelier Chaudronnerie|M. S.
26093008151000|TM|M-105|M. P.
26093010151200|PC|M-005 - Atelier Chaudronnerie|M. S.
26093010151200|TS|M-105|M. P.
26093013001445|PC|M-005 - Atelier Chaudronnerie|M. S.
26093013001445|DI|M-105|M. W.
26093015001645|PC|M-005 - Atelier Chaudronnerie|M. S.
26093015001645|DI|M-105|M. W.
26100108151000|TM|M-004 - Cabines soudure FL, M-105, M-004 - Cabines soudure FC|M. M.
26100108151000|PC|M-005 - Atelier Chaudronnerie|M. S.
26100110151200|TS|M-004 - Cabines soudure FL, M-105, M-004 - Cabines soudure FC|M. M.
26100110151200|PC|M-005 - Atelier Chaudronnerie|M. S.
26100113001445|DI|M-105|M. W.
26100113001445|PC|M-005 - Atelier Chaudronnerie|M. S.
26100115001645|DI|M-105|M. W.
26100115001645|PC|M-005 - Atelier Chaudronnerie|M. S.
26100208151000|PF|M-003 - Info 1|M. M.
26100210151200|PF|M-003 - Info 1|M. M.
26102608151000|TM|M-105|M. P.
26102610151200|MA|M-105|Mme O.
26102613001445|HG|M-105|M. D.
26102615001645|EG|M-105|M. S.
26102708151000|FR|M-106 - Info|M. D.
26102710151200|SP|M-105|Mme R.
26102713001445|PSE|M-105|M. P.
26102715001645|AN|M-104, M-105, M-106 - Info|Mme Z.
26102808151000|MA|M-105, M-108|Mme O.
26102810151200|FR|M-108|M. D.
26102813001445|HG|M-105|M. D.
26102908151000|PC|M-005 - Atelier Chaudronnerie|M. S.
26102908151000|DI|M-105|M. W.
26102910151200|PC|M-005 - Atelier Chaudronnerie|M. S.
26102910151200|DI|M-105|M. W.
26102913001445|PC|M-005 - Atelier Chaudronnerie|M. S.
26102913001445|TM|M-004 - Cabines soudure FL|M. P.
26102915001645|PC|M-005 - Atelier Chaudronnerie|M. S.
26102915001645|TS|M-004 - Cabines soudure FL|M. P.
26103008151000|DI|M-003 - Info 1|M. W.
26103008151000|PC|M-005 - Atelier Chaudronnerie|M. H.
26103010151200|DI|M-003 - Info 1|M. W.
26103010151200|PC|M-005 - Atelier Chaudronnerie|M. H.
26103013001445|TM|M-004 - Cabines soudure FL|M. P.
26103013001445|PC|M-005 - Atelier Chaudronnerie|M. H.
26103015001645|TS|M-004 - Cabines soudure FL|M. P.
26103015001645|PC|M-005 - Atelier Chaudronnerie|M. H.
26110208151000|PF|M-003 - Info 1|M. M.
26110210151200|PF|M-003 - Info 1|M. M.
26110213001445|FR|M-105|M. D.
26110308151000|FR|M-106 - Info|M. D.
26110310151200|MA|M-105|Mme O.
26110313001445|PF|M-003 - Info 1|M. M.
26110315151700|EPS|M-105, M-Gymnase Kléber|M. C.
26110408151000|MA|M-105|Mme O.
26110410151200|SP|M-104|Mme R.
26110413001445|TM|M-105|M. P.
26110508151000|PC|M-005 - Atelier Chaudronnerie|M. S.
26110508151000|DI|M-105|M. W.
26110510151200|PC|M-005 - Atelier Chaudronnerie|M. S.
26110510151200|DI|M-105|M. W.
26110513001445|PC|M-005 - Atelier Chaudronnerie|M. S.
26110513001445|PS|M-105|M. P.
26110515001645|PC|M-005 - Atelier Chaudronnerie|M. S.
26110515001645|PS|M-105|M. P.
26110608151000|DI|M-105|M. W.
26110608151000|PC|M-005 - Atelier Chaudronnerie|M. S.
26110610151200|DI|M-105|M. W.
26110610151200|PC|M-005 - Atelier Chaudronnerie|M. S.
26110613001445|PS|M-004 - Cabines soudure FL|M. P.
26110613001445|PC|M-005 - Atelier Chaudronnerie|M. S.
26110615001645|PS|M-004 - Cabines soudure FL|M. P.
26110615001645|PC|M-005 - Atelier Chaudronnerie|M. S.
26112308151000|SP|M-105|Mme R.
26112310151200|MA|M-105|Mme O.
26112313001445|FR|M-106 - Info|M. D.
26112315001645|EG|M-105|M. S.
26112408151000|FR|M-108|M. D.
26112410151200|MA|M-105|Mme O.
26112413001445|AN|M-104, M-105|Mme Z.
26112415001645|HG|M-108|M. D.
26112508151000|PF|M-106 - Info|M. M.
26112510151200|PF|M-106 - Info|M. M.
26112513001445|MA|M-105|Mme O.
26112515001645|PF|M-003 - Info 1|M. M.
26112608151000|PC|M-005 - Atelier Chaudronnerie|M. H.
26112608151000|DI|M-105|M. W.
26112610151200|PC|M-005 - Atelier Chaudronnerie|M. H.
26112610151200|DI|M-105|M. W.
26112613001445|PC|M-005 - Atelier Chaudronnerie|M. H.
26112613001445|TM|M-004 - Cabines soudure FL|M. P.
26112615001645|PC|M-005 - Atelier Chaudronnerie|M. H.
26112615001645|TS|M-004 - Cabines soudure FL|M. P.
26112708151000|DI|M-105|M. W.
26112708151000|PC|M-005 - Atelier Chaudronnerie|M. H.
26112710151200|DI|M-105|M. W.
26112710151200|PC|M-005 - Atelier Chaudronnerie|M. H.
26112713001445|TM|M-105|M. P.
26112713001445|PC|M-005 - Atelier Chaudronnerie|M. H.
26112715001645|TS|M-105|M. P.
26112715001645|PC|M-005 - Atelier Chaudronnerie|M. H.
26113008151000|AN|M-105, M-107|Mme Z.
26113010151200|SP|M-105|Mme R.
26113013001445|MA|M-109|Mme O.
26113015001645|HG|M-109|M. D.
26120108151000|TS|M-105|M. P.
26120110151200|FR|M-108|M. D.
26120113001445|PSE|M-105|M. P.
26120115151700|EPS|M-105, M-Gymnase Kléber|M. C.
26120208151000|MA|M-105|Mme O.
26120210151200|AN|M-105, M-106 - Info|Mme Z.
26120213001445|FR|M-104|M. D.
26120308151000|DI|M-003 - Info 1|M. W.
26120310151200|DI|M-003 - Info 1|M. W.
26120313001445|DI|M-003 - Info 1|M. W.
26120315001645|DI|M-003 - Info 1|M. W.
26120408151000|DI|M-105|M. W.
26120408151000|PC|M-005 - Atelier Chaudronnerie|M. S.
26120410151200|DI|M-105|M. W.
26120410151200|PC|M-005 - Atelier Chaudronnerie|M. S.
26120413001445|PS|M-004 - Cabines soudure FL|M. P.
26120413001445|PC|M-005 - Atelier Chaudronnerie|M. S.
26120415001645|PS|M-004 - Cabines soudure FL|M. P.
26120415001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27010408151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27010408151000|TM|M-105|M. P.
27010410151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27010410151200|TS|M-105|M. P.
27010413001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27010413001445|DI|M-105|M. W.
27010415001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27010415001645|DI|M-105|M. W.
27010508151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27010508151000|PS|M-004 - Cabines soudure FL|M. P.
27010510151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27010510151200|PS|M-004 - Cabines soudure FL|M. P.
27010513001445|DI|M-105|M. W.
27010513001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27010515001645|DI|M-105|M. W.
27010515001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27010608151000|TM|M-105|M. P.
27010608151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27010610151200|TS|M-105|M. P.
27010610151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27010613001445|PS|M-004 - Cabines soudure FL|M. P.
27010613001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27010615001645|PS|M-004 - Cabines soudure FL|M. P.
27010615001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27010708151000|FR|M-105|M. D.
27010710151200|MA|M-105|Mme O.
27010713001445|AN|M-105|Mme Z.
27010715001645|HG|M-105|M. D.
27010808151000|MA|M-105|Mme O.
27010810151200|SP|M-105|Mme R.
27010813001445|FR|M-105|M. D.
27011108151000|FR|M-105|M. D.
27011110151200|SP|M-105|Mme R.
27011113001445|MA|M-105|Mme O.
27011115001645|AN|M-105|Mme Z.
27011208151000|PF|M-106 - Info|M. M.
27011210151200|MA|M-105|Mme O.
27011213001445|HG|M-105|M. D.
27011215151700|EPS|M-105, M-Gymnase Kléber|M. C.
27011310151200|FR|M-105|M. D.
27011313001445|PF|M-108|M. M.
27011315001645|PF|M-108|M. M.
27011408151000|SK|M-105|M. D.
27011410151200|SK|M-105|M. D.
27011413001445|MA|M-108|Mme O.
27011415001645|HG|M-108|M. D.
27011508151000|FR|M-105|M. D.
27011510151200|MA|M-105|Mme O.
27011513001445|AN|M-105|Mme Z.
27020108151000|SP|M-105|Mme R.
27020110151200|FR|M-105|M. D.
27020113001445|PF|M-003 - Info 1|M. M.
27020115001645|PF|M-003 - Info 1|M. M.
27020208151000|AN|M-105|Mme Z.
27020210151200|PF|M-003 - Info 1|M. M.
27020213001445|FR|M-105|M. D.
27020215151700|EPS|M-105, M-Gymnase Kléber|M. C.
27020308151000|MA|M-105|Mme O.
27020310151200|AN|M-105|Mme Z.
27020313001445|SP|M-105|Mme R.
27020408151000|SP|M-105|Mme R.
27020410151200|MA|M-105|Mme O.
27020413001445|HG|M-105|M. D.
27020508151000|FR|M-105|M. D.
27020510151200|MA|M-105|Mme O.
27020513001445|HG|M-105|M. D.
27020808151000|FR|M-105|M. D.
27020810151200|SP|M-105|Mme R.
27020813001445|PF|M-003 - Info 1|M. M.
27020815001645|PF|M-003 - Info 1|M. M.
27020908151000|AN|M-105|Mme Z.
27020910151200|MA|M-105|Mme O.
27020913001445|TS|M-105|M. P.
27020915151700|EPS|M-105, M-Gymnase Kléber|M. C.
27021008151000|MA|M-105|Mme O.
27021010151200|PF|M-106 - Info|M. M.
27021013001445|HG|M-105|M. D.
27021108151000|PSE|M-105|M. P.
27021110151200|FR|M-105|M. D.
27021113001445|TM|M-105|M. P.
27021208151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27021208151000|DI|M-105|M. W.
27021210151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27021210151200|DI|M-105|M. W.
27021213001445|DI|M-105|M. W.
27021213001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27021215001645|DI|M-105|M. W.
27021215001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27030808151000|TM|M-105|M. P.
27030810151200|FR|M-105|M. D.
27030813001445|MA|M-105|Mme O.
27030815001645|EG|M-105|M. S.
27030908151000|FR|M-105|M. D.
27030910151200|AN|M-105|Mme Z.
27030913001445|HG|M-105|M. D.
27030915151700|EPS|M-105, M-Gymnase Kléber|M. C.
27031008151000|FR|M-105|M. D.
27031010151200|MA|M-105|Mme O.
27031013001445|PSE|M-105|M. P.
27031108151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27031108151000|DI|M-105|M. W.
27031110151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27031110151200|DI|M-105|M. W.
27031113001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27031113001445|TM|M-105|M. P.
27031115001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27031115001645|TS|M-105|M. P.
27031208151000|TM|M-004 - Cabines soudure FL|M. P.
27031208151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27031210151200|TS|M-105|M. P.
27031210151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27031213001445|DI|M-105|M. W.
27031213001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27031215001645|DI|M-105|M. W.
27031215001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27031508151000|FR|M-105|M. D.
27031510151200|TS|M-105|M. P.
27031513001445|PF|M-003 - Info 1|M. M.
27031515001645|PF|M-003 - Info 1|M. M.
27031608151000|FR|M-105|M. D.
27031610151200|MA|M-105|Mme O.
27031613001445|PF|M-003 - Info 1|M. M.
27031615001645|PF|M-003 - Info 1|M. M.
27031708151000|MA|M-105|Mme O.
27031710151200|SP|M-105|Mme R.
27031713001445|HG|M-105|M. D.
27031808151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27031808151000|DI|M-105|M. W.
27031810151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27031810151200|DI|M-105|M. W.
27031813001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27031813001445|TM|M-105|M. P.
27031815001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27031815001645|TS|M-105|M. P.
27031908151000|TM|M-105|M. P.
27031908151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27031910151200|TS|M-105|M. P.
27031910151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27031913001445|DI|M-105|M. W.
27031913001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27031915001645|DI|M-105|M. W.
27031915001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27032208151000|FR|M-105|M. D.
27032210151200|MA|M-105|Mme O.
27032213001445|PF|M-003 - Info 1|M. M.
27032215001645|PF|M-003 - Info 1|M. M.
27032308151000|FR|M-105|M. D.
27032310151200|MA|M-105|Mme O.
27032313001445|AN|M-105|Mme Z.
27032315151700|EPS|M-105, M-Gymnase Kléber|M. C.
27032408151000|EG|M-105|M. S.
27032410151200|PF|M-003 - Info 1|M. M.
27032413001445|HG|M-105|M. D.
27032415001645|SP|M-105|Mme R.
27032508151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27032508151000|PS|M-004 - Cabines soudure FL|M. P.
27032510151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27032510151200|PS|M-004 - Cabines soudure FL|M. P.
27032513001445|PS|M-004 - Cabines soudure FL|M. P.
27032513001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27032515001645|PS|M-004 - Cabines soudure FL|M. P.
27032515001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27041208151000|SP|M-105|Mme R.
27041210151200|FR|M-105|M. D.
27041213001445|EG|M-105|M. S.
27041308151000|FR|M-105|M. D.
27041310151200|MA|M-105|Mme O.
27041313001445|HG|M-105|M. D.
27041315151700|EPS|M-105, M-Gymnase Kléber|M. C.
27041408151000|MA|M-105|Mme O.
27041410151200|PSE|M-105|M. P.
27041413001445|PSE|M-105|M. P.
27041415001645|AN|M-105|Mme Z.
27041508151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27041508151000|DI|M-105|M. W.
27041510151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27041510151200|DI|M-105|M. W.
27041513001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27041513001445|PS|M-004 - Cabines soudure FL|M. P.
27041515001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27041515001645|PS|M-004 - Cabines soudure FL|M. P.
27041608151000|DI|M-003 - Info 1|M. W.
27041608151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27041610151200|DI|M-003 - Info 1|M. W.
27041610151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27041613001445|PS|M-004 - Cabines soudure FL|M. P.
27041613001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27041615001645|PS|M-004 - Cabines soudure FL|M. P.
27041615001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27051008151000|MA|M-105|Mme O.
27051010151200|FR|M-105|M. D.
27051013001445|EG|M-105|M. S.
27051015001645|AN|M-105|Mme Z.
27051108151000|SP|M-105|Mme R.
27051110151200|FR|M-105|M. D.
27051113001445|PF|M-003 - Info 1|M. M.
27051115001645|PF|M-003 - Info 1|M. M.
27051208151000|PF|M-106 - Info|M. M.
27051210151200|HG|M-105|M. D.
27051213001445|MA|M-105|Mme O.
27051308151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27051308151000|TM|M-105|M. M.
27051310151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27051310151200|TS|M-105|M. M.
27051313001445|TM|M-105|M. M.
27051313001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27051315001645|TS|M-105|M. M.
27051315001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27051408151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27051408151000|PS|M-004 - Cabines soudure FL|M. M.
27051410151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27051410151200|PS|M-004 - Cabines soudure FL|M. M.
27051413001445|PS|M-004 - Cabines soudure FL|M. M.
27051413001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27051415001645|PS|M-004 - Cabines soudure FL|M. M.
27051415001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27053108151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27053108151000|TM|M-105|M. P.
27053110151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27053110151200|TS|M-105|M. P.
27053113001445|TS|M-105|M. P.
27053113001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27053115001645|TM|M-105|M. P.
27053115001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27060108151000|MA|M-105|Mme O.
27060110151200|FR|M-105|M. D.
27060113001445|SP|M-105|Mme R.
27060115001645|AN|M-105|Mme Z.
27060208151000|FR|M-105|M. D.
27060210151200|PSE|M-105|M. P.
27060213001445|HG|M-105|M. D.
27060308151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27060308151000|TM|M-105|M. P.
27060310151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27060310151200|TS|M-105|M. P.
27060313001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27060313001445|PS|M-004 - Cabines soudure FL|M. P.
27060315001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27060315001645|PS|M-004 - Cabines soudure FL|M. P.
27060408151000|TM|M-105|M. P.
27060408151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27060410151200|TS|M-105|M. P.
27060410151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27060413001445|PS|M-004 - Cabines soudure FL|M. P.
27060413001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27060415001645|PS|M-004 - Cabines soudure FL|M. P.
27060415001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27061408151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27061408151000|PS|M-004 - Cabines soudure FL|M. P.
27061410151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27061410151200|PS|M-004 - Cabines soudure FL|M. P.
27061413001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27061413001445|PS|M-004 - Cabines soudure FL|M. P.
27061415001645|PC|M-005 - Atelier Chaudronnerie|M. S.
27061415001645|PS|M-004 - Cabines soudure FL|M. P.
27061508151000|PS|M-004 - Cabines soudure FL|M. P.
27061508151000|PC|M-005 - Atelier Chaudronnerie|M. S.
27061510151200|PS|M-004 - Cabines soudure FL|M. P.
27061510151200|PC|M-005 - Atelier Chaudronnerie|M. S.
27061513001445|PS|M-004 - Cabines soudure FL|M. P.
27061513001445|PC|M-005 - Atelier Chaudronnerie|M. S.
27061515001645|PS|M-004 - Cabines soudure FL|M. P.
27061515001645|PC|M-005 - Atelier Chaudronnerie|M. S.`;

/* Q113 (index.html V191, ligne 15542) */
D192.Q113 = {
  b2_mesure: [['Pour une cote 40 ± 0,5, l\'intervalle de tolérance vaut :', ['1 mm', '0,5 mm', '0,25 mm'], 0, 'IT = 40,5 − 39,5 = 1 mm.'], ['Pour une cote 25 ± 0,2, la cote maxi acceptée est :', ['25,4 mm', '25,2 mm', '24,8 mm'], 1, '25 + 0,2 = 25,2 mm ; la cote mini est 24,8 mm.'], ['Au 1/50, le zéro est après 8 et le trait 13 s\'aligne. La mesure est :', ['8,13 mm', '8,65 mm', '8,26 mm'], 2, '8 + 13 × 0,02 = 8,26 mm.'], ['Pour tracer une parallèle à un bord, on prend :', ['le trusquin', 'le compas à pointes', 'la fausse équerre'], 0, 'Il se règle à la cote et glisse le long du bord.'], ['Les cotes d\'un traçage partent :', ['du trait tracé juste avant', 'des bords de référence', 'du centre de la tôle'], 1, 'Sinon les erreurs s\'additionnent.'], ['Une pièce mesurée hors tolérance est :', ['retouchée sans rien dire', 'remise avec les bonnes', 'isolée et signalée'], 2, 'On la note sur la fiche et on prévient.'], ['Une barre d\'acier de 2 m chauffée de 20 à 100 °C s\'allonge d\'environ :', ['1,9 mm', '0,19 mm', '19 mm'], 0, '0,000 012 × 2 000 × 80 = 1,92 mm, soit environ 1,9 mm.'], ['La jauge de profondeur du pied à coulisse se trouve :', ['sur les becs', 'au bout de la règle', 'sur le vernier'], 1, 'Elle sort de l\'extrémité quand on ouvre le pied.'], ['Avant une série de mesures au pied à coulisse, on vérifie :', ['la pile seulement', 'la couleur des becs', 'le zéro becs fermés'], 2, 'Un zéro décalé fausse toutes les mesures.']],
  b2_matiere: [['Le L de 304L signifie :', ['bas carbone', 'laminé', 'léger'], 0, 'Moins de carbone : meilleure soudabilité.'], ['Dans S355J2, J2 garantit une résilience de 27 J à :', ['+20 °C', '−20 °C', '0 °C'], 1, 'JR à 20 °C, J0 à 0 °C, J2 à −20 °C.'], ['EN AW-5083 désigne :', ['un inox', 'un acier de construction', 'un alliage d\'aluminium'], 2, 'EN AW : aluminium corroyé ; série 5000 : au magnésium.'], ['Une tôle de 2 000 × 1 000 × 5 en acier pèse :', ['78,5 kg', '39,3 kg', '157 kg'], 0, '20 × 10 × 0,05 = 10 dm³ × 7,85.'], ['Le numéro de coulée sert à :', ['donner l\'épaisseur', 'relier la tôle à son certificat', 'indiquer le prix'], 1, 'C\'est la base de la traçabilité.'], ['L\'inox résiste à la corrosion grâce :', ['au carbone', 'au nickel seul', 'au chrome'], 2, 'Au moins 10,5 % de chrome.'], ['La même tôle en aluminium pèse, par rapport à l\'acier :', ['presque trois fois moins', 'deux fois plus', 'autant'], 0, '2,7 contre 7,85 kg/dm³.'], ['Un certificat de type 3.1 est défini par la norme :', ['NF EN 10025-2', 'NF EN 10204', 'NF EN 573-1'], 1, 'NF EN 10204 : documents de contrôle des produits métalliques.'], ['La masse d\'un IPE 200 se trouve :', ['en le pesant à l\'atelier', 'en mesurant ses ailes', 'dans le catalogue, en kg/m'], 2, 'On multiplie ensuite par la longueur.']],
  b2_debit: [['La butée arrière de la cisaille règle :', ['la largeur de la bande', 'l\'épaisseur coupée', 'la vitesse de la lame'], 0, 'La tôle est poussée contre elle.'], ['Au coupe-tubes de l\'atelier, pendant la coupe :', ['les gants sont obligatoires', 'les gants sont interdits', 'les gants sont conseillés'], 1, 'Fiche FSP n° 13 : « Gants interdits pendant la coupe (machine en marche) ». Explication du cours : un gant peut être happé.'], ['Pendant que la table plasma coupe, on reste à :', ['10 cm, pour surveiller', 'côté de la torche', '1 m de la machine'], 2, 'FSP n° 21.'], ['Le plasma ne coupe que les matériaux :', ['conducteurs d\'électricité', 'non ferreux', 'de moins de 5 mm'], 0, 'L\'arc doit passer dans la pièce.'], ['Sans compensation, un carré de 100 coupé au plasma avec 2 mm de saignée mesure :', ['100 mm', '98 mm', '102 mm'], 1, 'La torche mange 1 mm de chaque côté.'], ['À la meuleuse d\'angle, pour couper, on monte :', ['le disque à lamelles', 'le disque à ébarber', 'le disque à tronçonner'], 2, 'Un disque par tâche (fiche de la meuleuse).'], ['Couper sur la cisaille enlève une saignée de :', ['0 mm', '2 mm', 'l\'épaisseur de la tôle'], 0, 'Le métal glisse entre les lames : rien n\'est enlevé.'], ['Pendant une coupe à la cisaille, la zone arrière doit être :', ['occupée par l\'aide', 'vide de toute personne', 'éclairée seulement'], 1, 'FSP n° 20 : les chutes tombent à l\'arrière.'], ['Affranchir une tôle, c\'est :', ['la peser', 'la marquer', 'couper une rive pour un bord droit'], 2, 'Toutes les coupes suivantes partent de ce bord.']] };

/* Q115 (index.html V191, ligne 15716) */
D192.Q115 = {
  b2_outils: [['La vitesse maximale marquée sur un disque doit être, par rapport à celle de la meuleuse :', ['supérieure ou égale', 'inférieure', 'sans rapport'], 0, 'Sinon le disque peut éclater.'], ['Un disque Ø 230 tourne à 6 600 tr/min. La vitesse de son bord vaut environ :', ['132 m/s', '79 m/s', '6,6 m/s'], 1, 'π × 230 × 6 600 ÷ 60 000 = 79,5 m/s.'], ['Pour couper un plat de 3 mm à la scie à métaux, on prend une lame de :', ['18 dents par pouce', '24 dents par pouce', '32 dents par pouce'], 2, 'Elle seule garde 3 dents dans la matière.'], ['À l\'atelier, meuler sans gants anti-coupures est :', ['interdit par la fiche du poste', 'conseillé', 'permis pour une petite pièce'], 0, 'SSE-FSP002-03.'], ['Le carter de la meuleuse d\'angle se place :', ['côté opposé à l\'opérateur', 'vers l\'opérateur', 'nulle part : on l\'enlève'], 1, 'Fiche de la meuleuse : carter vers soi.'], ['Le tas est l\'outil :', ['qui frappe la tôle', 'qui coupe la tôle', 'qui sert d\'appui à la tôle'], 2, 'Le marteau est actif, le tas passif.'], ['Pour rabattre et rentrer les bords d\'une tôle, on prend :', ['le marteau à rentrer', 'le marteau à piquer', 'la massette'], 0, 'Une tête effilée, une tête plate.'], ['La perceuse magnétique de l\'atelier s\'utilise :', ['à deux, l\'un tient la pièce', 'seul, perceuse bien aimantée', 'avec des gants épais'], 1, 'FSP n° 011.'], ['Une tête de burin en forme de champignon :', ['frappe mieux', 'se graisse', 'se meule avant usage'], 2, 'Sinon des éclats peuvent partir vers le visage.']],
  b2_usinage: [['Ø 10 dans de l\'acier doux, Vc = 25 m/min : N vaut environ :', ['800 tr/min', '2 500 tr/min', '80 tr/min'], 0, '25 000 ÷ 31,4 ≈ 796.'], ['À diamètre égal, l\'inox se perce :', ['plus vite que l\'acier doux', 'plus lentement que l\'acier doux', 'à la même vitesse'], 1, 'Vc d\'environ 10 m/min contre 25.'], ['Quand le diamètre du foret double, la vitesse de rotation :', ['double', 'ne change pas', 'est divisée par deux'], 2, 'D est au dénominateur.'], ['À la perceuse à colonne de l\'atelier, la pièce est maintenue :', ['au serre-joint', 'à la main gantée', 'par un camarade'], 0, 'FSP n° 001.'], ['La saignée de la scie :', ['ne compte pas', 'compte dans la longueur de la barre', 'se rattrape au meulage'], 1, 'Elle s\'ajoute à chaque pièce.'], ['À la scie à ruban de l\'atelier, on travaille :', ['à deux pour aller plus vite', 'avec un camarade qui tient la barre', 'seul au poste'], 2, 'FSP n° 016.'], ['On commence un gros trou par :', ['un pointage puis un avant-trou', 'le gros foret directement', 'la meuleuse'], 0, 'L\'avant-trou guide et réduit l\'effort.'], ['Mettre de l\'huile sur la perceuse à colonne encore chaude est :', ['conseillé', 'interdit par la fiche du poste', 'sans effet'], 1, 'FSP n° 001.'], ['Une bavure laissée sur une pièce :', ['améliore l\'assemblage', 'protège le bord', 'fausse la mesure et coupe les mains'], 2, 'On ébavure avant la suite.']],
  b2_manut: [['Avec deux brins verticaux, chaque brin porte :', ['la moitié de la charge', 'toute la charge', 'le double de la charge'], 0, 'cos 0° = 1.'], ['À 120° d\'angle au sommet, chaque brin d\'une élingue à deux brins porte :', ['la moitié de la charge', 'la charge entière', 'presque rien'], 1, 'cos 60° = 0,5 : T = P.'], ['Plus la charge est loin du corps :', ['moins le dos travaille', 'rien ne change', 'plus le dos travaille'], 2, 'Moment = poids × distance.'], ['Un jeune de moins de 18 ans pesant 60 kg porte une charge de plus de 12 kg :', ['après avis d\'aptitude du médecin du travail', 'jamais, quoi qu\'il arrive', 's\'il porte des gants'], 0, '20 % de 60 kg, article R4153-52.'], ['Une tôle 2 000 × 1 000 × 3 en acier pèse environ :', ['4,7 kg', '47 kg', '470 kg'], 1, '6 dm³ × 7,85.'], ['L\'angle au sommet entre deux brins doit rester :', ['au-dessus de 150°', 'égal à 180°', 'sous 120°'], 2, 'À 120°, un brin porte déjà toute la charge.'], ['Avant de lever, on prépare d\'abord :', ['l\'endroit de pose et le chemin', 'le balancement de la charge', 'la vitesse du pont'], 0, 'Pour ne pas rester avec une charge suspendue.'], ['Une charge de 10 kg tenue à 30 cm du dos donne un moment d\'environ :', ['3 N·m', '29 N·m', '300 N·m'], 1, '10 × 9,81 × 0,3 = 29,4 N·m.'], ['Une élingue vrillée ou nouée :', ['garde toute sa capacité', 'serre mieux la charge', 'perd une grande partie de sa capacité'], 2, 'On ne l\'utilise pas.']] };

/* Q118 (index.html V191, ligne 16034) */
D192.Q118 = {
  b2_dev: [['Virole Ø intérieur 400, épaisseur 6 : Dn vaut :', ['406 mm', '400 mm', '394 mm'], 0, 'Dn = Dint + e.'], ['Calculer une virole sur son Ø extérieur donne un flanc trop long d\'environ :', ['e', 'π × e', '2 × e'], 1, 'π × Dext − π × Dn = π × e.'], ['La longueur développée d\'une pièce pliée, par la méthode du ΔL, vaut :', ['la somme des cotes intérieures', 'la somme des cotes extérieures, sans correction', 'la somme des cotes extérieures + un ΔL par pli'], 2, 'L = Σ cotes extérieures + Σ ΔL.'], ['Le ΔL d\'un pli à 90° est :', ['négatif : il retire de la longueur', 'positif : il en ajoute', 'nul'], 0, 'Négatif : la somme des cotes extérieures dépasse la longueur réelle de la tôle, on retire ΔL à chaque pli.'], ['Le flanc capable est :', ['la tôle entière', 'le rectangle qui contient le développé', 'la chute'], 1, 'On le range ensuite dans le format de tôle.'], ['Les formats de tôle courants sont :', ['1 000 × 500 et 1 500 × 750', '3 000 × 3 000 seulement', '2 000 × 1 000, 2 500 × 1 250, 3 000 × 1 500'], 2, 'En mm.'], ['Une arête avance de 600 mm et monte de 250 mm. Sa vraie grandeur :', ['650 mm', '850 mm', '350 mm'], 0, '√(600² + 250²) = 650.'], ['Un flanc de 1 000 × 750 a des diagonales de :', ['1 750 mm', '1 250 mm', '875 mm'], 1, '√(1 000² + 750²) = 1 250.'], ['U de cotes extérieures 60 × 100 × 40, deux plis à ΔL = −5,7 mm : le flanc mesure :', ['211,4 mm', '200 mm', '188,6 mm'], 2, '200 + 2 × (−5,7).']],
  b2_former: [['Vé conseillé pour une tôle de 5 mm :', ['40 mm', '10 mm', '80 mm'], 0, '8 × e = 8 × 5 = 40 mm. À l\'atelier, le plus grand vé fait 35 mm : ce pli se prévoit sur une autre machine.'], ['En pliage en l\'air, le rayon intérieur obtenu vaut environ :', ['V × 6', 'V ÷ 6', 'e ÷ 6'], 1, 'C\'est l\'ouverture du vé qui fixe le rayon ; à l\'atelier, la valeur se lit au calculateur THIBIER.'], ['À vé égal, si l\'épaisseur double, la force de pliage :', ['double', 'ne change pas', 'est multipliée par 4'], 2, 'F varie comme e².'], ['À la presse plieuse de l\'atelier (FSP 003), on travaille :', ['seul au poste', 'à deux, l\'un tient la tôle', 'à trois pour les grandes tôles'], 0, 'Le travail à deux est interdit.'], ['À la presse plieuse, la fiche du poste demande des gants :', ['jamais', 'anti-coupures, pour les tôles non ébavurées', 'en cuir épais seulement'], 1, 'FSP 003.'], ['À la rouleuse, pendant le roulage :', ['gants anti-coupures obligatoires', 'gants en cuir conseillés', 'gants interdits'], 2, 'Un gant happé entraîne la main (FSP006 et FSP022).'], ['La rouleuse manuelle de l\'atelier se travaille :', ['à deux intervenants', 'seul', 'sans précaution particulière'], 0, 'FSP022v00.'], ['Rouler une pièce de 120 mm à l\'atelier est :', ['conseillé', 'interdit : moins de 150 mm', 'permis avec des gants'], 1, 'Fiches FSP006 et FSP022 : « INTERDICTION de rouler des pièces < 150mm ». Explication du cours : les mains passeraient trop près des rouleaux.'], ['Tube cintré à 90° sur un rayon de 200 mm (axe) : longueur de l\'arc :', ['628 mm', '200 mm', '314 mm'], 2, 'π × 200 × 90 ÷ 180 = 314,2.']],
  b2_souder: [['Le Powertec, marqué 320 A à 40 %, soude à 320 A au plus :', ['4 min sur 10', '40 min sans arrêt', '10 min sur 10'], 0, '40 % du cycle de 10 min.'], ['L\'aspiration des fumées se place, d\'après les fiches des postes :', ['à 1 m de la pièce', 'à 20 cm de la pièce', 'au plafond'], 1, 'SSE-FSP038-01 et 037-01.'], ['Une pièce qui vient d\'être soudée se reprend :', ['à la main gantée', 'à la main nue si elle est grise', 'avec une pince'], 2, 'Jamais à la main, même gantée.'], ['Intensité de départ d\'une électrode Ø 3,2 avec I ≈ 40 × Ø :', ['environ 130 A', 'environ 32 A', 'environ 320 A'], 0, '40 × 3,2 = 128 A.'], ['Avant de souder en TIG, la fiche du poste fait vérifier :', ['le sens de laminage', 'la vitre du masque (fissures, impacts)', 'la gamme de vés'], 1, 'SSE-FSP037-01.'], ['Pendant la soudure, on peut quitter son poste :', ['si l\'arc est court', 'si un camarade regarde', 'jamais : la fiche le demande'], 2, 'Ne pas quitter le poste pendant la soudure.'], ['La valeur du dépassement du fil à régler en MAG se lit :', ['dans le DMOS ou chez le fabricant du poste', 'sur la bouteille de gaz, près du débitmètre', 'sur la plaque du poste, près du facteur de marche'], 0, 'Le dépassement du fil fait partie des réglages de la fiche de soudage.'], ['Le facteur de marche se compte sur un cycle de :', ['1 minute', '10 minutes', '1 heure'], 1, 'Il donne la part de ce cycle où l\'on peut souder.'], ['Au poste MIG-MAG, la fiche fait aussi vérifier :', ['la vitesse de la rouleuse', 'le vé de la presse', 'le dévidoir, le gaz et le liquide de refroidissement'], 2, 'SSE-FSP038-01.']],
  b2_assemb: [['Rectangle 1 200 × 500 : sa diagonale vaut :', ['1 300 mm', '1 700 mm', '1 100 mm'], 0, '√(1 200² + 500²).'], ['Classe 8.8 : résistance à la rupture Rm :', ['88 MPa', '800 MPa', '8 MPa'], 1, '8 × 100.'], ['Classe 8.8 : limite d\'élasticité Re :', ['880 MPa', '80 MPa', '640 MPa'], 2, '800 × 8 ÷ 10.'], ['Un triangle de côtés 300, 400 et 500 mm :', ['a un angle droit', 'a un angle de 45°', 'ne peut pas se tracer'], 0, '300² + 400² = 500².'], ['Diagonales de 1 302 et 1 298 mm sur un cadre 1 200 × 500 :', ['le cadre est d\'équerre', 'écart de 4 mm : on corrige avant de pointer', 'on soude, le retrait corrigera'], 1, 'Elles doivent être égales.'], ['Une vis de classe 4.6 comparée à une 8.8 est :', ['plus résistante', 'aussi résistante', 'moins résistante'], 2, 'Re 240 MPa contre 640.'], ['Avant de souder, les fiches des postes demandent que les pièces soient :', ['positionnées et maintenues', 'tenues par un camarade', 'posées en équilibre'], 0, 'SSE-FSP038-01 et 037-01.'], ['La surface d\'un marbre de montage doit être :', ['rugueuse', 'très plane', 'inclinée'], 1, 'Elle sert de référence.'], ['Un cadre soudé de travers se rattrape :', ['en desserrant un serre-joint', 'en le retournant', 'en coupant ou en redressant'], 2, 'D\'où le contrôle avant soudage.']] };

/* PROF133 (index.html V191, ligne 16768) */
D192.PROF133 = {'p1027': [[6.0, 66.5], [6.0, 60.8], [1.5, 50.9], [-0.8, 40.2], [-0.8, 29.3], [1.5, 18.7], [6.0, 8.7], [6.0, 8.4], [1.7, 1.0], [1.5, 0.6], [1.1, 0.3], [0.7, 0.1], [0.2, 0.0], [-0.2, 0.0], [-0.7, 0.1], [-1.1, 0.3], [-1.5, 0.6], [-1.7, 1.0], [-6.0, 8.4], [-5.9, 9.8], [-6.1, 11.2], [-6.7, 12.6], [-15.0, 27.0], [-15.0, 54.5], [-15.1, 55.7], [-15.5, 56.8], [-16.0, 57.8], [-16.8, 58.7], [-20.0, 62.0], [-20.0, 71.3], [-19.7, 71.6], [-17.0, 71.6], [-17.0, 80.0], [-19.7, 80.0], [-20.0, 80.3], [-20.0, 95.0], [-18.0, 97.0], [-9.0, 97.0], [-7.0, 95.0], [-7.0, 67.0], [5.5, 67.0]], 'p1062': [[6.5, 118.5], [6.0, 119.0], [-7.0, 119.0], [-7.0, 147.0], [-9.0, 149.0], [-18.0, 149.0], [-20.0, 147.0], [-20.0, 132.3], [-19.7, 132.0], [-17.0, 132.0], [-17.0, 123.6], [-19.7, 123.6], [-20.0, 123.3], [-20.0, 119.0], [-39.5, 119.0], [-49.5, 109.0], [-49.5, 51.1], [-8.0, 8.1], [-7.3, 7.3], [-6.8, 6.4], [-6.5, 5.4], [-2.2, 0.9], [-1.6, 0.5], [-1.0, 0.1], [-0.3, 0.0], [0.3, 0.0], [1.0, 0.1], [1.6, 0.5], [2.2, 0.9], [6.5, 5.4], [6.5, 5.5], [-24.4, 53.0], [-26.1, 56.4], [-27.2, 60.1], [-27.6, 63.9], [-27.6, 79.8], [-27.2, 84.0], [-25.9, 87.9], [-23.8, 91.6], [-21.0, 94.7], [-17.6, 97.1], [6.5, 111.0]], 'p1084': [[-19.7, 99.0], [-17.0, 99.0], [-17.0, 107.4], [-19.7, 107.4], [-20.0, 107.7], [-20.0, 122.4], [-18.0, 124.4], [-9.0, 124.4], [-7.0, 122.4], [-7.0, 94.4], [6.0, 94.4], [7.0, 93.4], [7.0, 69.4], [5.7, 68.7], [4.6, 67.8], [3.7, 66.6], [3.2, 65.2], [3.0, 63.7], [3.0, 2.8], [0.4, 0.2], [0.3, 0.1], [0.2, 0.0], [0.1, 0.0], [-0.1, 0.0], [-0.2, 0.0], [-0.3, 0.1], [-0.4, 0.2], [-3.0, 2.8], [-3.0, 63.4], [-3.1, 64.7], [-3.6, 66.0], [-4.3, 67.1], [-5.3, 68.1], [-6.4, 68.8], [-7.7, 69.2], [-9.0, 69.4], [-15.0, 69.4], [-20.0, 78.1], [-20.0, 98.7]], '3022': [[6.5, 0.0], [8.5, 0.0], [9.0, -0.5], [9.0, -60.8], [9.0, -61.1], [9.1, -61.3], [9.3, -61.5], [9.5, -61.7], [9.7, -61.9], [9.9, -62.0], [10.2, -62.0], [29.0, -62.0], [30.0, -63.0], [30.0, -79.0], [29.0, -80.0], [-29.0, -80.0], [-30.0, -79.0], [-30.0, -63.0], [-29.0, -62.0], [-10.2, -62.0], [-9.9, -62.0], [-9.7, -61.9], [-9.4, -61.7], [-9.3, -61.5], [-9.1, -61.3], [-9.0, -61.1], [-9.0, -60.8], [-9.0, -20.9], [-8.8, -20.7], [-8.6, -20.5], [-8.5, -20.3], [-8.5, -20.1], [-8.5, -19.9], [-8.5, -19.7], [-8.6, -19.5], [-8.8, -19.3], [-9.0, -19.1], [-9.0, -0.5], [-8.5, 0.0], [-6.5, 0.0], [-6.3, 0.0], [-6.1, -0.1], [-6.0, -0.1], [-5.9, -0.3], [-5.8, -0.4], [-0.4, -9.6], [-0.4, -9.7], [-0.3, -9.8], [-0.2, -9.9], [-0.1, -9.9], [0.1, -9.9], [0.3, -9.8], [0.4, -9.7], [5.8, -0.4], [5.9, -0.3], [6.0, -0.1], [6.1, -0.1], [6.3, 0.0]], '3023': [[11.5, 0.0], [12.0, -0.5], [12.0, -60.8], [12.0, -61.1], [12.1, -61.3], [12.3, -61.5], [12.5, -61.7], [12.7, -61.9], [12.9, -62.0], [13.2, -62.0], [29.0, -62.0], [30.0, -63.0], [30.0, -79.0], [29.0, -80.0], [-29.0, -80.0], [-30.0, -79.0], [-30.0, -63.0], [-29.0, -62.0], [-13.2, -62.0], [-12.9, -62.0], [-12.7, -61.9], [-12.5, -61.7], [-12.3, -61.5], [-12.1, -61.3], [-12.0, -61.1], [-12.0, -60.8], [-12.0, -20.9], [-11.7, -20.5], [-11.6, -20.3], [-11.5, -20.1], [-11.5, -19.9], [-11.6, -19.7], [-11.7, -19.5], [-12.0, -19.1], [-12.0, -0.5], [-11.5, 0.0], [-9.7, 0.0], [-9.1, -0.1], [-8.5, -0.3], [-8.0, -0.6], [-7.5, -1.0], [-7.1, -1.5], [-0.6, -12.8], [-0.5, -12.9], [-0.4, -13.0], [-0.2, -13.1], [-0.1, -13.2], [0.1, -13.2], [0.2, -13.1], [0.4, -13.0], [0.5, -12.9], [0.6, -12.8], [7.1, -1.5], [7.5, -1.0], [8.0, -0.6], [8.5, -0.3], [9.1, -0.1], [9.7, 0.0]], '3025': [[-0.9, -20.1], [-0.7, -20.3], [-0.6, -20.5], [-0.4, -20.6], [-0.1, -20.6], [0.1, -20.6], [0.3, -20.6], [0.5, -20.5], [0.7, -20.3], [0.9, -20.1], [11.6, -1.5], [12.0, -1.0], [12.5, -0.6], [13.0, -0.3], [13.6, -0.1], [14.2, 0.0], [17.0, 0.0], [17.5, -0.5], [17.5, -60.8], [17.5, -61.1], [17.6, -61.3], [17.8, -61.5], [17.9, -61.7], [18.2, -61.9], [18.4, -62.0], [18.7, -62.0], [29.0, -62.0], [30.0, -63.0], [30.0, -79.0], [29.0, -80.0], [-29.0, -80.0], [-30.0, -79.0], [-30.0, -63.0], [-29.0, -62.0], [-18.7, -62.0], [-18.4, -62.0], [-18.2, -61.9], [-18.0, -61.7], [-17.8, -61.5], [-17.6, -61.3], [-17.5, -61.1], [-17.5, -60.8], [-17.5, -20.9], [-17.3, -20.7], [-17.2, -20.5], [-17.1, -20.3], [-17.0, -20.1], [-17.0, -19.9], [-17.1, -19.7], [-17.2, -19.5], [-17.3, -19.3], [-17.5, -19.1], [-17.5, -0.5], [-17.0, 0.0], [-14.2, 0.0], [-13.6, -0.1], [-13.0, -0.3], [-12.5, -0.6], [-12.0, -1.0], [-11.6, -1.5]], '2034': [[30.0, 29.0], [29.0, 30.0], [19.2, 30.0], [18.6, 29.9], [18.0, 29.7], [17.5, 29.4], [17.0, 29.0], [16.6, 28.5], [3.5, 5.7], [2.9, 4.9], [2.2, 4.3], [1.4, 3.9], [0.5, 3.7], [-0.5, 3.7], [-1.4, 3.9], [-2.2, 4.3], [-2.9, 4.9], [-3.5, 5.7], [-16.6, 28.5], [-17.0, 29.0], [-17.5, 29.4], [-18.0, 29.7], [-18.6, 29.9], [-19.2, 30.0], [-29.0, 30.0], [-30.0, 29.0], [-30.0, 9.1], [-30.0, 8.7], [-29.8, 8.3], [-29.6, 8.0], [-29.3, 7.7], [-29.0, 7.4], [-17.6, 0.9], [-17.5, 0.7], [-17.3, 0.5], [-17.2, 0.3], [-17.1, 0.1], [-17.1, -0.1], [-17.2, -0.3], [-17.3, -0.6], [-17.5, -0.7], [-17.6, -0.9], [-29.0, -7.4], [-29.3, -7.7], [-29.6, -8.0], [-29.8, -8.3], [-30.0, -8.7], [-30.0, -9.2], [-30.0, -29.0], [-29.0, -30.0], [-12.4, -30.0], [-11.9, -30.0], [-11.4, -29.8], [-11.0, -29.5], [-10.6, -29.2], [-10.3, -28.8], [-1.7, -14.0], [-1.5, -13.6], [-1.1, -13.3], [-0.7, -13.1], [-0.2, -13.0], [0.2, -13.0], [0.7, -13.1], [1.1, -13.3], [1.5, -13.6], [1.7, -14.0], [10.3, -28.8], [10.6, -29.2], [11.0, -29.5], [11.4, -29.8], [11.9, -30.0], [12.4, -30.0], [29.0, -30.0], [30.0, -29.0], [30.0, -5.9], [30.0, -5.6], [29.9, -5.3], [29.7, -5.0], [29.5, -4.8], [29.2, -4.6], [22.8, -0.9], [22.7, -0.7], [22.5, -0.6], [22.4, -0.3], [22.3, -0.1], [22.3, 0.1], [22.4, 0.3], [22.5, 0.5], [22.7, 0.7], [22.8, 0.9], [29.2, 4.6], [29.5, 4.8], [29.7, 5.0], [29.9, 5.3], [30.0, 5.5], [30.0, 5.9]]};

/* QR149 (index.html V191, ligne 17550) */
D192.QR149 = {
  '020': ['https://forms.office.com/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWArebMzzzFh-HRFqucT2scK8SlUNU9VVkw1V0tTVzNXNzUzMUVTTVExM1pMRSQlQCN0PWcu&origin=QRCode', 53, 'fe36ab5b73a3fc137b1d7aaf906e96fb9aaff4bb745213a2dc55dba3346fe8262ec1479c441e1107faaaaaaaaaafe002f4916d420096c50ffe4dc501c6420000002559acc96de305b578b7ee7e972a612a183d9bfe7c403c288196012948f29e38ec077b1ab9c34a37e16fbda414dc73d7ced9fdee16413bfb5c87dea9072b99a4867f71b1a377b3b6b28fb8aec4a021c0fecac9278a9f98ca292744e20897aff63ff98def8ec450cc4d2ec68eb8d9eae6fea65190871ad1711af909dfe6f4f9fcd55adaabe3bc3a4568cd575b689856cba10beaab04ef036e8827066bd064c8f2fed4d79df2b63532143702554c4e20806bb9fafa145430d8ce4c1638e7b4b09c9aee31bcf81780d243a71737ba73f402d1a62072b87793e88127bb86c245f9d1296d1129066fb23cfe806227c64cd44ff84882b754abd05f85311c2116ba045bfcbf9fcdd7c05e49a8666e8de19b9c34310441932491902feca8598af3d30'],
  '021': ['https://forms.office.com/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWArebMzzzFh-HRFqucT2scK8SlUOUxYTTc2QlU1NjU4QTVQMlNJNVcxNFoxRyQlQCN0PWcu&origin=QRCode', 53, 'fe5545639023fc12bc410b69906eaa8e5db384bb7569d02ce4d5dbaf5d2ff45e2ec1508445d95107faaaaaaaaaafe011ebf1a85e00be1448fa3c03e7eea58e3823ab45c4af7196c4a92b4593894b4baea0a08793c69fc6305b468a70ee094d8248ab1b13387bfba9b9f95a7ab8651b6fa2a2893af26787b4c3b701e6cae831e8e39a0eba82646a4471ae9b5ae0c843aff81fc9d5164d82611038e35893ef8b9f94b9fd6e6fb34593547cedc6c6acea2bfaeea1f1aa4514d9919dfe701ffb85fe8cd206ab60ffcfdd9d482ed96391326aba6e159bb773281f5f473f2ec84e582bfcf2a71881a37128710087c5413d856e9c8937e219f048611fd23dd6792128c15b86d79236c0f40ae82e601b467d2f422ea1213c037777ab0f171f4868c2341e0d5aab013e021ff520ff006c9747c2ec6ff950d2b04aea105e43316de71abab6d5fc5c1ff5d54742386f4a2eb1704c80457704c770aba973afecb99e9682140'],
  '016': ['https://forms.office.com/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWArebMzzzFh-HRFqucT2scK8SlUN05EWEFFQTNTN1VPWFJFUDkyQUhPN043UyQlQCN0PWcu&origin=QRCode', 49, 'fe866432d0bfc116816445d06e9c14d34c6bb75d260c68a5dba873bfed02ec15de71415107faaaaaaaaafe01808c4274008bd933f49f7cbcd3ce1163bddee5d1cfdb91028caab65bbc43757b9f6fb8f98941019899593e5224f62be8811bf4632b562ecdabd0bb9c2618d21f0db6b5b2c88b85fd8916de4e773f56e001fcd3cbe16ba14b7e9b0afe39bff94ff891c74447ed17faec92a7b9aa244cb7170d451bf25efb02bf1fb3839e9b1059f605bb39848def85dd0614428890517cb509f37962e5c455ab8c9e949a5570d99d5b25ee1bbcee54cb519989e1d359cd69a34d4f7dab79eac25d9e1b491b41c75f5e68e128a9325464e350b3f6aafb0047371be5c6bfbc21aaf0ab1049bcc5df917bac6b7f0effb5d1cf50f2bd2ee9230d015fc904a529aaf306fef25eb09a3b8'],
  '013': ['https://forms.office.com/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWArebMzzzFh-HRFqucT2scK8SlURFJGTjUwR0paMk9GMzBDWTlURlQ2RDczMCQlQCN0PWcu&origin=QRCode', 53, 'fe5545639023fc12bc410b69906eaa8c5db3e4bb756ad02ce4d5dbaf452ff45e2ec1400847d99107faaaaaaaaaafe019faf1a85e00be14c8fa3c13e7eea98e3863ab45d42f7196c0a83b379f998b6baaa100d613c69fe61259c68a70ed39548248ab1b0a3ab7fba9f9d9de7e9865196fa6e28b3af2678bb5c3a701e74af030e8239a0ef6836c6e4271ac9b4a20d043aff81f8fd5764d83e91608e05853cf8b9f95b1f96e6fb2c59f147ce1c6caa4ea2afa8ea191286514d9919dfee81ffb85fe8c1a06ab60ffcddc93502eb9438108baba6e159b7777281f7f473f2df85a5c2bbcf2a08885937129710844c5413d892efe89b7c219b649611fd03dde792028c15b87971232c0f40ee20e6073467d2ef3cea2e13c037f77ab0f0f1f4068c2341e4d58a801261a9f9520ff006c1f47c2ac6ff8d492a84aea105e70316fe71abad6d5fc5c1ff5d40742382f7a2eb4b0548245f7041770a86973afea799e9082540'],
  '009': ['https://forms.office.com/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWArebMzzzFh-HRFqucT2scK8SlUNFVCS0dKMlQ1MTg4RE9PTFQ5SFE5Uks1RyQlQCN0PWcu&origin=QRCode', 53, 'fe5525639023fc12bc010b69906eaa8c5db3c4bb7569c02ce4d5dbaf44aff44e2ec150c845d99107faaaaaaaaaafe015f9f1aa5e00be0dc8fa3c13e7ede58e38a3ab45c4aeb190c0a9abc993998b4ba2a7e09713c69f80055b06aa70ee29748248ab1b03b8b3fba9b9f9967cb8651b6fa4c29a38f26787b6c3bf19e64af030e8e31a0efa827c684671aafd5a20e843aff81fcdd5764d82f11408e05893cf8b8f9521f96e6fb2459b547ce1c6ceace82afa8ea1f1e85514c9919df9601ffb85fe8c2686ab6cffccd9d1482ef96381170aba6a159b7775289f1f4f3d2e6842582b3ce2a298a5a375287138c4c5493d812eba89b7c219b24b4113d03de65921a8c15b8656123ec0f40ee812607b467d0f32aea2213c037777ab0f071f5848c2341e0d59ab013e0a9f9530ff006cdf47c22c6ff85092b84cea105270316fe71abad755fc5c1ff5d6034238ef4a2eb7704c864477044d70aba97bafef599e9682340'],
  '003': ['https://forms.office.com/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWArebMzzzFh-HRFqucT2scK8SlUN0kzNE9QUldYRlpOSDBHTFRITUVXVlczRyQlQCN0PWcu&origin=QRCode', 53, 'fe556d639023fc12bc410b69906eaa885db384bb7568c02ce4d5dbaf54aff4562ec1608445d91107faaaaaaaaaafe01de9f1a85e00be7448fa3c13e7efa18eb863ab55dfae7194c0a9bbf993b98b5baea2809f93c69f86015b468a70ed295c0248ab1b0a3afbfba9b9f9967cd8651d6fa482883bf2678836c3a709e74ac833e8e39a0efa816c6cc071aabbcae0c443aff81fcbd5764d82f11208e05893cf8bbf9539f96e6fb2459fd45ce1c6ceacca2b7aeea1f1eb7514c9919dfbf81ffb85fe8c4646ab60ffcddf57482ef9438137baba6e159bb705281f7f473f2d9872582bbcd2a30883a37128f124c5c5493d856e9a98b7a219904a711fd23df2792028c1538617123ec0f40eea3a600b467d0ee32ea3213c037f77ab09171f5828c2343e855aa901260b1fb520ff006c1b47c2ec6ff8d2d2a04cea105a40316fe71abae655fc5c1ff5d6c740386f4a2eaa905c80457704f870aba973afecb99e9682540'],
  '015': ['https://forms.office.com/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWArebMzzzFh-HRFqucT2scK8SlUNkpSSzQ5SkZITldMR0xSNDZJUDE3VEdVRiQlQCN0PWcu&origin=QRCode', 53, 'fe36f35b73a3fc137b9d7aaf906e96f99aafb4bb745133a2dc55dba334efe8362ec167d8441e1107faaaaaaaaaafe00af5916f4200969d8ffe4dc501c5c20000002579ad086de701b5e039e65e173a69eb587c9bfe7c02062a0196012a58f31e39ec077a18b1c34a37c1abb98414de73d18ee9ffee16493afb4497dea94f2a9964867f7d92b375b7b6b48a30eec0a021c2fec8c9478a9e98ce292544e208978ff6b7f98def8e44544c4d2ac686b8dbeb669ea65112b71ae1711afe99dfe7f4f9fc0ddadaa7e3bc3b1560cd775b70ae960ba509eaeb02ef030e8021071bc060c8b2eed7579dd2b235320cf402554c46a0a26ab9fafa545720dccc4c3e18e6b4b09c9a6f31b8f81780d37ba72f37ba32cce2d0662072b87793ea8127bba6c245f95d2b6c1131176f923cfe8062e3c44cd44ff94e82b752abd05ba7311e2116ba6d5bfcbf9fcdd6045e4968766e97e1939e34b10427932791902fedc8598af3f30'],
  '006': ['https://forms.office.com/e/GGRNwrdwtX?origin=QRCode', 33, 'fe63b9bfc100d3106eb2a7ebb75d26c5dba838baec17239507faaaaafe01d13a00be7a533e4c7afa9b56a3f31ac3329dcdd7e2387dc4a6cb1b3c18df29ad132e1ddca61943dcbeadde9bd58a6a26c51bd2b7f6bf426cd485eee9b64b40095518b91a7fb79862fc006a3ec5ff8d726ad0587cf1dbaad92fddd45bea7eeaaf2cc9043e385cfedf53d70'],
  '022': ['https://forms.office.com/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWArebMzzzFh-HRFqucT2scK8SlUMFZFS0c2MTFKUlBBUExXQ00yTUhEMzZYVCQlQCN0PWcu&origin=QRCode', 53, 'fed54d639023fc14676cbdb3906e91e3eb68e4bb7569d02ce4d5dba2fb7f99e22ec116d3446fd107faaaaaaaaaafe0128751703300b779fef951a25fed6d8e3823ab68fdb5dc261bc51108fe0f103612e1e08617c69f9a7eee9de7c6364c8359259dc07ab9f7fba9b9f96aa195d3c6021409d68e290a34f5c3a719e6cab1595e3877b8a9fdf2b4abc775f64aa0cc43afd81d1eb88096eec7cf155683fe7950af95a1ff6e6fb7c7407c4a3ac776bf81aa2182b7d12a4514e99196f9cecf9633fde0645dc6da24a2d82f402ed9639f8d270cb5782d2e7c9ec472f1e52e086e5c2b3cff965be835ae4543c72a739e50396efc89b78219ac25e7c4bf8b212c96f3acf55d769236c0f406eb96bb5ef0a64335c5cf17e76cc9b7ab0f071f5008c382c560ef726120c17fa3fbfa806c5747c2ac6ffab906a3216ad05be5f1005111ba4755fc5c1ff5d7902f8e3427aeb17dfa5d29c104ff70a82973afeeaf45fb34ef0'],
  '017': ['https://forms.office.com/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWArebMzzzFh-HRFqucT2scK8SlUM0xOV1FFWTNHSllQRVNCMTlURDdKRjJSUyQlQCN0PWcu&origin=QRCode', 53, 'fe36eb5b73a3fc137b5d7aaf906e96ff9aafb4bb745213a2dc55dba3246fe82e2ec1775c441e9107faaaaaaaaaafe00ee6916e420096dc0ffe4dc501c7020000c02549afe96de101b56092e65ed73a612f786519fe7c042a2901960129489b1e39ec076a99fdc34a37c123bfc414de73d38ec8fdee164b38fb4c87de2937299924067f7db2b37437b6b28a286ec8a021c0fe0ec9478a9f90cc392444e20897aff6b7ff8def8fc4544c6d26c682b0fbea66fea61112a71af1711afa11dfe7f4f9fce51adaa7e3bf3fcb78cd377b789a46cbad09eaab58ef834e802105ebec60c872ced14fb9d2b235b21cf702554c4ae0c06ab9bafa765400d8ce4c3e18e6b4b0849a6fb1b8f81780d357a70f37ba33dc82d1662072b87793e88927a3a6c245c999296d113917eff23cfe80622bc44c944ff9cac2b756abd05bb5311e2116ba3cdbfcbf9fcdd5c45e4968566e9b01839c34310427932511902fef28598cf3930'],
  '001': ['https://forms.office.com/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWAreVDWb-iqiqpDjuBDiBJOW91UOUlQQ01QNVRFNkNSWDFBMUU1UTMyMU5WNC4u&origin=QRCode', 49, 'fefb4332e0bfc16c9970b5d06eb420a28b6bb747139bb3a5dbaabafe3142ec1275b16cb107faaaaaaaaafe0098747d8b009f9a97ec7dcb881c0ff5f1fdc696eda5710ba886aaf45a8b5f64dbeea8a4c8640a31ba994a18b073e2d476e23ceb7cd88d2b045ce1cecd0e529bad7adbd79058bf60f3a13e87bfb9c4803a331bc5f718411bdb7f3f93bfa61fd7e7f211332c637f1c0af0b6bbc8ac9c4aa7170d4727f902fac5bef1047aa08c69ebb8c3b66a9b7ac93c1659a1286f2826ea1aaa72e0b32097d86a5a47ae39daa6e3dcff992f47e1815b5b7f34b76f1223e8f22a42b9aab70ea9035e96db4d191e00650faee3e3f2dfe2bde2c367e3fffe804a1b1d3ec43fa1bfaa132ab05d0f4664718bab5b3ee2cf95d4f182b9b5bee9549f2ae1e504c5b8a1d94ffe835bdccafa8'],
  '011': ['https://forms.office.com/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWArebMzzzFh-HRFqucT2scK8SlUNkpRTUJWRllKWE1PNDUyWlcxQ1pOOFZZTSQlQCN0PWcu&origin=QRCode', 53, 'fe557d639023fc12bc410b69906eaa8c5db3a4bb756bd02ce6d5dbaf442ff4462ec1408c45d99107faaaaaaaaaafe019dbf1ab5e00be1dc8fa3c13e7eced8e3823ab75c24f7196c4a833d29fb9cb5ba264a09717c69f84335bc68a70ee095c82482b1b1b38bbfba939d9567c98651d6fa4c2b93af2678636c3af01e7cab833e8239a0ef6926c6ec471acf9daa0fc43aff81f09d5164d82711228e15893cf8bbf9429f96e6fb2459f547ce9c6c2bcee2a7aeea1f1e95514d9919dfdf01ffb85fe8c1606ab68ffced9db482ed9638931baba6e179bf76b281f7f4f3d2e08725c2b7cc2a218a1837128710c07c5413d816eda99378219b24b611bd23dea5921a8c1438716123ec0f40ae22e6043467d2feb0ea3e13c037f77ab0f171f4068c2340e8159a901261a9fd520ff006c9b47c26c6ff954d2b04cea105262316de71abac6d5fc5c1ff5d4cb4238af4a2eb9304484457704f070aa2973afee999e9482140'],
  '007': ['https://forms.office.com/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWArebMzzzFh-HRFqucT2scK8SlUN1E0UFRHWk5VMEw5QkpMTk00MlFGR1FVMiQlQCN0PWcu&origin=QRCode', 53, 'fe36a35b73a3fc137b9d7aaf906e96f99aaf94bb745103a2dc55dba32c6fe8362ec1471c441e5107faaaaaaaaaafe002c7916e420096a48ffe4dd501c7c20000002549be096de303b4e02fe66e170a652a186c99fe7c62302ac196012b78ea1e39ec076a1a31c34a77c1efbba414de73d3cec9fdee1648b8fb4c9fdea97f2a9924867f3da3bb76b1b6b6e9a8aec4a021c0fecec9678a9e08c8192444e228978ff627f98def8fc45c0c6d2ec68ab0bfea66bea63112a71ad1711afd09dfe6f4f9fce99adaa7e3bd3b2160cd377b609b960ba509ea2b4ceb830e802706dbdc60c8b2eed34fbfc2b634323cf622554c4aa0c06bb99afa165410d4ce4c2618e6b4b0849b6fb1b0f8178cd05fa74f37ba5314c2d2662070b07793e89927b3c6c245e959286c11211eefb22cfe8062ebc44c944ff8ccc2af50abd057a5311e2116ba2d5bfcbf9fcdd5805e4968666e9e41939a35310452932751902feea8598cf3f30'],
  '002': ['https://forms.office.com/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWAreVDWb-iqiqpDjuBDiBJOW91UMFhSME1VUTc3RloyRkEwMTUyTUtaU1lKSC4u&origin=QRCode', 49, 'fefb4332e0bfc16c9970b5d06eb420a2cb6bb744239bb3a5dbaa2afe3942ec1095b16cb107faaaaaaaaafe004fb47d8b009fa77fec7ccb8af70df5f1fdc7e318a57109a8984cc45a9b5f60bfbec8a4c96d2839ba99685cb073e2d467023cebfcdc8d5b045c81cecd56529bad70db0b905aaf6673b5be86bfb9c4b8fa231bc5f71a61dfdbff3f93bec71f97e7f211d92c637f1c0a99f6bbc8ac9c7367170d4727f33afac5fef00e82200c69eb6081966a937ae31e1659a3ab5d2826ea1eaa60e0b320bfd80b5a4e2e39dafe23dcff9b2f73e1857b5c7f2ca76f1123e8c62a52baaab714a98f5d96db4d19d400050faee32bb2dfe2bde2cd27e3fffe8053eb1d3ec43fac1faa132ab05c5b4664718bad3d3ec2cf95d6e282b9b9bee9548f3ae1f504c5b4a1ff4ffe8353dccefa8'],
  '008': ['https://forms.office.com/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWArebMzzzFh-HRFqucT2scK8SlUNExZSU4ySE5UNTcwRjY5T0RXQ0w3QUg1QyQlQCN0PWcu&origin=QRCode', 53, 'fe36fb5b73a3fc137b9d7aaf906e96f99aafd4bb745223a2de55dba3356fe8362ec17790441e9107faaaaaaaaaafe00ac4916f420096a58ffe4dd501c44a0000002579b4486de703b4e8e9e67e171a61adb87c1dfe7c043c2bc1b6012868b39e396c07631871c34ab7c127bdc414de73d5eeeaffee164cb9fb5497df29672b9924867f3d93b37735b6b68da82ee4a021e0fe0cc9278a9f08cc192444e208978ff6aff98def8ec4548c4d2ec68eb8ddebe69ea67190a71ac1711afa91dfe7f4f9fc751adaabe3bc3b9d78cd375b60bca64bad0aea6b2ceb036e8827074bd460c8b2ded3c7bdd2b23532183502554c4220c46ab9dafa105410d8cc4c2628e7b4b09c9a6fb1b0f81788d05fa73737ba335522d2e62072b87793e89927bbc6c245f991296e113916efb23cfe8062e3c44cd44ff84ca2b750abd05bb6311e2116ba3cdbfcbf9fcdd5045c4968666e94419b9e34310405932591902fe8c8598cf3d30'],
  '038': ['https://forms.office.com/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWArebMzzzFh-HRFqucT2scK8SlUOVhYSlNVTU5aUVBKMFowME9MMjA0MUhCUyQlQCN0PWcu&origin=QRCode', 53, 'fe36d35b73a3fc137b5d7aaf906e96ff9aaf94bb745203a2dc55dba33d6fe8362ec14754441e5107faaaaaaaaaafe006d4916f420096ac0ffe4dc501c6820000002569bca96de701b4f8b6ea4ed71a692958641bfe7c243d290196012978eb9e38ec077a1ab5c34af7e1e7bba414dc73d18edaffee164d3afb5c97dea91f2a9924867f7193ab7433b6b2ecb06edca021c0fe0ec9478a9e80ce092444e228979ff637fd8def8e44548c4d26c68ab89feae6dea61152971ac1711aff01dfe7f4f9fc011adaabe3bc390778cd575b789cc64bad0beaeb66eb034e882506fbdc60c872ded347bdd2b235b22cb7025d4c4ea0847ab9fafa345730d8cc4c2a08e7b4b09c9aef31b4f81780d06ba74737ba72f5e2d3662070b87793ec9127b386c245d9112b6e113906efd23cfe806263c44c144ff8cea2a752abd05fb7311c2116ba2c5bfcbf9fcdd48c5e49a8566e9f41839e343104fc932511902febe8598cf3b30'],
  '037': ['https://forms.office.com/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWArebMzzzFh-HRFqucT2scK8SlUOUFFRUVDN1JNSUQ0RDFYTUo4T0dJTjQ1QSQlQCN0PWcu&origin=QRCode', 49, 'fe866432d0bfc116816445d06e9c14d74c6bb75f360f68a5dba8fbbeed02ec15a171815107faaaaaaaaafe01e44c4274008bf373f49f7cbc27fc1163b9def401cfdba302bdbee65bbc417379cf0fb8f88c4109889969ba5226fe2bf8e11bf42323561ecdb3f0bb9c2618d22f0db681b2cc83857dc396df4e773f522189fcd3cbf76b214b7e9b0affd4bff94ff891150447ed17faec12a7b9aa2476b7170d451be11efb02bf1e381f1edb105b3401db198f8d4095dd061160ac90517cb419487966e5c0ed6b8c8e1498573099959b25ee3fbce814cb5189b9e1f059cd61a35d4efdab7dea4e5d5e1b491a0f465f5e68e1e969325464e32453f6aafb005cd71be5c6bfbcd9aaf0ab104eccc5df917baa0d7f0effb5d2fe50e2b90ee92315095bd904a521aaf206fef248b09abb8'],
  '042': ['https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWArebMzzzFh-HRFqucT2scK8SlUM0xIN0ZNNEJJRFhGRVYzUjQ2Rk5KM05aTCQlQCN0PWcu&origin=QRCode', 53, 'fe2b389acd23fc10790e23d3906ea4baa0bf84bb75f992aa14d5dbafabefe9da2ec148d04535f107faaaaaaaaaafe01c10d1c03f00be6f05ff9d03e448355a342ba846dfd7a07be0a97a7ed327ef54af627e8ae3c3bb8ad6fe212ef8febd683398a258d81a1cb094b398526ab9a57d178223c0ce7da783bdeef29114d588a1024fbc4beeb3ff36b817c4f9c004a27b0c78eb6c4ba225e3e2918ec32b3117083f9ec0fd567fabc5f75c5e23c626b4cb6b0cfaa1b1326b16b3919cf8ab0fe3e4fe9400112782fdeeefe409983943120d1cf4b277d9ce7cb46819676c688c18a823fe68f4493ef70129ab1ea9c7a51d98f4ca84d0a0254a0224ab663bf13bf2d1a0130090a3bd0a96f75a7631b4cb1a0896c2c5c8b4b78ff7b9303ffc5878c2b5e5817c6fa130730fb080ff8054afc78efc6ff96c8abb28ea505831d1c22719ba8c82fbc81ff5d53d2c76ef642eb6203aebe5ff04544504d3e2afe9163d73a4de0'],
  '044': ['https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWArebMzzzFh-HRFqucT2scK8SlUOUxQUE9RRzdGWUhRM1BEMVFLU0tWR1FJSiQlQCN0PWcu&origin=QRCode', 53, 'fe2b709acd23fc10798e23d3906ea4baa0bfc4bb75f9a2aa14d5dbafa2efe9c22ec1789045353107faaaaaaaaaafe01c22d1c23f00be2605f98d13e44a755a34eba856cd1760ffe0a9ea87d324af54a7e0de8af5c3bb8ce7fc218ef8ff9d203398a258d9199cb094f3989a68f9a57d178203d1ce7da7843deefa911555e8a1028fbc4b6280e7363817c0bdc084867b0c78ebaa4b8225e2e2938ec22b3127081f9f58fd567faac5f79c5e2fc62ebc8f6b0cdaa1d1b37b12b3919cf9ab0f83e4fe9430d12786fdefe8f6019859431a355c34b277d9ce66b060596f68697c28e4237e58f4c11e870128ab0268c7a91d98f4ca84d0a0250e0024ab663bc53bf2d1a00300d023bd0a96fb587e31c4cb1a6866c2c4c8b4b58ff7b9323ffc5018c2b5f5c17e6ca1287b8fb080ff8054abc78e3c6ff8eeeabb2cea505832d1412719ba8c82fdd81ff5d4b12e762f442eb680326fe4ff04dd450613e2afe8963d73a49e0'],
  '040': ['https://forms.office.com/Pages/ResponsePage.aspx?id=NdB6lS5W-EuF0xmNFWArebMzzzFh-HRFqucT2scK8SlUQzFFQ0xLQ01PSzlaNFdSQTFJUDIwNU0yVCQlQCN0PWcu&origin=QRCode', 53, 'fe557d639023fc12bcc10b69906eaa8e5db3c4bb7568e02ce4d5dbaf44aff4462ec140c447d91107faaaaaaaaaafe015f8f1aa5e00be6dc8fa2c13e7eca18e38e3ab65db8f7196c6a93b0393b98b4baae140ce15c69fa43d59868a70ec39350248ab1b03b8bbfba9b9d9de78d865196fa2e2bb38f2678c34c3bf11e64ab832e8a31a0e76a27c694671aeff5a60ec43aff81fc9d5564d83f11628e35853cf8b8f9531ff6e6fb2c59f147cedc6cabcee2b7aeea1d1aa6514f9919df9f01ffb85fe8cc646ab60ffcedb5b502ed96381169aba6e159b374d2c9f1f473d2fb8525c2b7cd2a390a5837129f11485c5453d81eebe99b7c219d64b4113d23dd2792128c15b86979232c0f40ee8226033467d2e322ea2a13c037f77ab09071f4828c2342e015aaa01261a9f9520ff006c5b47c2ec6ff856f2a848ea105e73316de71abaa755fc5c1ff5d6874238af4a2ebe505c8645f7045e70a82973afec399e9682740']};
