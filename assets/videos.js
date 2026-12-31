/* =========================================================
   LES VIDÉOS DU JOUR — c'est le seul fichier à modifier
   pour ajouter une vidéo.

   Pour ajouter une vidéo, copiez un bloc { ... }, collez-le
   dans la liste et changez :
     date   : le jour où elle apparaît, au format "AAAA-MM-JJ"
     titre  : le titre affiché aux élèves
     source : qui l'a produite (Lumni, CLEMI, ADEME…)
     duree  : par exemple "8 min" (ou laissez "")
     url    : le lien de la vidéo (YouTube ou page du site)
   N'oubliez pas la virgule entre deux blocs.

   Le thème est choisi automatiquement selon le jour :
   lundi Médias, mardi Écologie, mercredi Numérique,
   jeudi Société, vendredi Esprit critique.
   ========================================================= */

window.THEMES = {
  1: { nom: 'Médias et information', court: 'Médias' },
  2: { nom: 'Écologie', court: 'Écologie' },
  3: { nom: 'Numérique', court: 'Numérique' },
  4: { nom: 'Société', court: 'Société' },
  5: { nom: 'Esprit critique', court: 'Esprit critique' }
};

window.VIDEOS = [
  {
    date: "2026-11-26",
    titre: "Changer nos comportements pour un mode de vie plus durable",
    source: "ADEME",
    duree: "3 min",
    url: "https://agirpourlatransition.ademe.fr/acteurs-education/enseigner/catalogue/sensibilisez-etudiants-changements-comportements-mode-vie-plus-durable"
  },
  {
    date: "2026-11-27",
    titre: "S.P.A.M. : les journalistes sont-ils là pour nous influencer ?",
    source: "Lumni Enseignement (INA, CLEMI)",
    duree: "",
    url: "https://enseignants.lumni.fr/fiche-media/00000005747"
  },
  {
    date: "2026-11-30",
    titre: "Les clés des médias",
    source: "Lumni",
    duree: "2 min par épisode",
    url: "https://www.lumni.fr/programme/les-cles-des-medias"
  },
  {
    date: "2026-12-01",
    titre: "Comprendre le changement climatique",
    source: "ADEME",
    duree: "4 min",
    url: "https://agirpourlatransition.ademe.fr/acteurs-education/enseigner/video-courte-comprendre-changement-climatique"
  },
  {
    date: "2026-12-02",
    titre: "La sobriété numérique expliquée par des scientifiques",
    source: "UVED, avec l’ADEME",
    duree: "5 à 10 min par vidéo",
    url: "https://agirpourlatransition.ademe.fr/acteurs-education/se-former/catalogue/parcours-formation-sobriete-numerique"
  },
  {
    date: "2026-12-03",
    titre: "S’engager pour l’environnement dès 16 ans : bénévolat, service civique, volontariat",
    source: "ADEME (ConsoMag)",
    duree: "",
    url: "https://agirpourlatransition.ademe.fr/acteurs-education/enseigner/video-comment-les-etudiants-peuvent-sengager-ecologiquement"
  },
  {
    date: "2026-12-04",
    titre: "Le paradoxe de Simpson : quand les statistiques trompent",
    source: "Universcience (Le Blob), avec Arte – Voyages au pays des maths",
    duree: "9 min",
    url: "https://leblob.fr/videos/le-paradoxe-de-simpson-ou-les-statistiques-vues-de-biais"
  },
  {
    date: "2026-12-07",
    titre: "Infox sur la Lune et la Terre plate : quand le cerveau nous joue des tours",
    source: "Universcience (Le Blob) – série Infox ? Ripostes !",
    duree: "8 min",
    url: "https://leblob.fr/videos/astronomie-quand-le-cerveau-nous-joue-des-tours"
  },
  {
    date: "2026-12-08",
    titre: "Énergies renouvelables et voitures électriques : comment équilibrer le réseau électrique ?",
    source: "Universcience (Le Blob) – reportage au laboratoire G2Elab de Grenoble",
    duree: "6 min",
    url: "https://leblob.fr/videos/comment-optimiser-le-reseau-electrique-de-demain"
  },
  {
    date: "2026-12-09",
    titre: "Qu’est-ce (vraiment) que l’intelligence artificielle ?",
    source: "Universcience (Le Blob) – série Guillaume et les algorithmes",
    duree: "8 min",
    url: "https://leblob.fr/videos/qu-est-ce-vraiment-que-ia"
  },
  {
    date: "2026-12-10",
    titre: "Comprendre l’évolution de la population mondiale",
    source: "Universcience (Le Blob), réalisation Ined",
    duree: "10 min",
    url: "https://leblob.fr/videos/comprendre-evolution-de-la-population-mondiale"
  },
  {
    date: "2026-12-11",
    titre: "Canular et trottinettes : comment repérer les fausses revues scientifiques",
    source: "Universcience (Le Blob) – série Infox ? Ripostes !",
    duree: "8 min",
    url: "https://leblob.fr/videos/canular-et-trottinettes-contre-les-revues-predatrices"
  },
  {
    date: "2026-12-14",
    titre: "Des extraterrestres ont-ils construit les pyramides ? Démonter une infox des réseaux sociaux",
    source: "Universcience (Le Blob) – série Infox ? Ripostes !",
    duree: "9 min",
    url: "https://leblob.fr/videos/rigueur-et-dialogue-pour-demystifier-la-pseudo-archeologie"
  },
  {
    date: "2026-12-15",
    titre: "Sonder les océans : des robots pour comprendre le rôle de l’océan dans le climat",
    source: "Universcience (Le Blob) – série Dans les coulisses du climat",
    duree: "7 min",
    url: "https://leblob.fr/videos/sonder-les-oceans"
  },
  {
    date: "2026-12-16",
    titre: "Le machine learning : comment une IA apprend grâce aux données",
    source: "Universcience (Le Blob) – série Guillaume et les algorithmes",
    duree: "10 min",
    url: "https://leblob.fr/videos/du-machine-learning-et-des-donnees"
  },
  {
    date: "2026-12-17",
    titre: "Le secret de la pyramide des âges : comprendre la démographie",
    source: "Universcience (Le Blob) – Cité des sciences, Vidéolexique « Oser le savoir »",
    duree: "4 min",
    url: "https://leblob.fr/societe/le-secret-de-la-pyramide-des-ages"
  },
  {
    date: "2026-12-18",
    titre: "La pollution de l’air à Paris a-t-elle vraiment baissé ? Vérifier un chiffre",
    source: "Universcience (Le Blob) – série Explication",
    duree: "5 min",
    url: "https://leblob.fr/videos/la-pollution-de-air-paris-t-elle-vraiment-baisse"
  },
  {
    date: "2026-12-21",
    titre: "Photos retouchées, vidéos truquées : apprendre à se méfier des images",
    source: "Universcience (Le Blob) – série Interviews sur le zinc",
    duree: "5 min",
    url: "https://leblob.fr/videos/recettes-simples-pour-truquer-une-video"
  },
  {
    date: "2026-12-22",
    titre: "Nature et biodiversité : comprendre ce qu’est la biodiversité",
    source: "Universcience (Le Blob) – série « Au tableau Gilles Boeuf ! »",
    duree: "6 min",
    url: "https://leblob.fr/videos/nature-et-biodiversite"
  },
  {
    date: "2026-12-23",
    titre: "Internet : que deviennent nos données personnelles sur les réseaux sociaux ?",
    source: "Universcience (Le Blob) – série « Les Haut-Parleurs » (TV5 Monde)",
    duree: "7 min",
    url: "https://leblob.fr/videos/internet-touche-pas-mes-donnees"
  },
  {
    date: "2026-12-24",
    titre: "La Sécurité sociale, comment ça marche ?",
    source: "Vie publique (DILA) – série Décryptage",
    duree: "",
    url: "https://www.vie-publique.fr/video/291484-decryptage-la-securite-sociale-comment-ca-marche"
  },
  {
    date: "2026-12-25",
    titre: "Images ambiguës : pourquoi on ne voit pas tous la même chose",
    source: "Universcience (Le Blob)",
    duree: "5 min",
    url: "https://leblob.fr/videos/images-ambigues-un-casse-tete-pour-le-cerveau"
  },
  {
    date: "2026-12-28",
    titre: "Vitamine C contre les effets des chimios : comment démonter une fausse information",
    source: "Universcience (Le Blob) – série « Infox ? Ripostes ! »",
    duree: "8 min",
    url: "https://leblob.fr/videos/effets-secondaires-des-chimios-la-vitamine-c-une-solution"
  },
  {
    date: "2026-12-29",
    titre: "Le cycle de l'eau : évaporation, orages et sécheresses",
    source: "Universcience (Le Blob) – série « Le cycle de l'eau » (CNRS Images)",
    duree: "4 min",
    url: "https://leblob.fr/videos/insoutenable-legerete-de-eau"
  },
  {
    date: "2026-12-30",
    titre: "Cyberespionnage, phishing : nos smartphones menacés",
    source: "Universcience (Le Blob) – série Reportages",
    duree: "5 min",
    url: "https://leblob.fr/videos/cyberespionnage-phishing-nos-smartphones-menaces"
  },
  {
    date: "2026-12-31",
    titre: "Demain, tous urbains : comment les villes grandissent",
    source: "Universcience (Le Blob) – série Interviews",
    duree: "9 min",
    url: "https://leblob.fr/videos/demain-tous-urbains"
  },
  {
    date: "2027-01-01",
    titre: "Faut-il totalement arrêter le sucre ? Démêler le vrai du faux",
    source: "Universcience (Le Blob) – série Explication",
    duree: "10 min",
    url: "https://leblob.fr/videos/faut-il-totalement-arreter-le-sucre"
  }
];
