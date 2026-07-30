const portfolioData = {
  experiences: [
    {
      company: "OPT-NC",
      role: "Designer UX/UI & développeuse web",
      period: "Alternance · 2025",
      logo: "assets/images/logo-opt-nc.png",
      description:
        "Audit, conception et refonte du site institutionnel de l’OPT-NC. Création des maquettes Figma, structuration Drupal, intégration des composants et préparation de la documentation de passation.",
      tags: ["Audit UX", "Figma", "Drupal", "Accessibilité"],
    },
    {
      company: "Institut des Sciences Exactes et Appliquées",
      role: "Designer web & intégratrice",
      period: "Projet universitaire",
      logo: "assets/images/logo-isea-nc.png",
      description:
        "Conception d’une interface scientifique claire et accessible, organisation des contenus et réalisation d’une identité visuelle cohérente pour valoriser les travaux de recherche.",
      tags: ["WordPress", "Figma", "UI design", "Responsive"],
    },
    {
      company: "Canal+ Calédonie",
      role: "Stagiaire communication numérique",
      period: "Stage · 2023",
      logo: "assets/images/logo-canalplus-nc.png",
      description:
        "Création de supports graphiques et participation à la production de contenus numériques pour accompagner les actions de communication de Canal+ Calédonie.",
      tags: ["Illustrator", "Communication", "Création visuelle"],
    },
  ],
  projects: [
    {
      slug: "opt-nc-refonte",
      title: "Refonte du site institutionnel de l’OPT-NC",
      category: "Site institutionnel",
      client: "OPT-NC",
      description:
        "Audit UX, architecture de l’information, maquettes et développement d’une nouvelle expérience institutionnelle administrable.",
      tags: ["UX/UI", "Drupal", "Figma"],
      context: "Explique la situation de départ, le besoin, le client.",
      demarche:
        "Décris les étapes : audit, ateliers, wireframes, tests utilisateurs...",
      media: [
        {
          type: "image",
          src: "assets/images/opt-nc-maquette-1.png",
          alt: "Maquette de la page d’accueil",
        },
        { type: "video", youtubeId: "Rx5AjqFWR78" }, // juste l’ID après ?v= dans l’URL YouTube
      ],
      resultats:
        "Ce que le projet a apporté concrètement (chiffres, retours, etc.).",
      link: "https://www.opt.nc",
      accent: "orange",
      featured: true,
    },
    {
      slug: "relier-les-vies",
      title: "Relier les vies",
      category: "Application interactive",
      client: "OPT-NC",
      description:
        "Une expérience tactile sur totem mêlant frise historique, mémoire collective, quiz et visualisation du réseau.",
      tags: ["WordPress API", "JavaScript", "Leaflet"],
      accent: "blue",
      featured: true,
    },
    {
      slug: "visualcom-nc-audit",
      title: "Audit et refonte de VisualCom NC",
      category: "Audit UX/UI",
      client: "VisualCom NC",
      description:
        "Analyse de l’expérience utilisateur et proposition d’une interface plus cohérente, crédible et orientée conversion.",
      tags: ["Audit", "Wireframes", "Design system"],
      accent: "grey",
      featured: true,
    },
    {
      slug: "ariti-projet-scientifique",
      title: "Projet scientifique ARITI",
      category: "Site scientifique",
      client: "Projet ARITI",
      description:
        "Conception d’une interface claire pour présenter des données, des contenus pédagogiques et des travaux scientifiques.",
      tags: ["UI", "Contenu", "Responsive"],
      accent: "brown",
      featured: true,
    },
    {
      slug: "paeco-vr",
      title: "PAËCO — expérience VR",
      category: "Réalité virtuelle",
      client: "Projet étudiant",
      description:
        "Prototype immersif en cinq espaces, conçu sous Unity pour le WebGL et les casques Meta Quest.",
      tags: ["Unity", "UX immersive", "3D"],
      accent: "orange",
      featured: false,
    },
    {
      slug: "memory-multijoueur",
      title: "Memory multijoueur",
      category: "Jeu web",
      client: "Expérimentation",
      description:
        "Jeu de cartes en temps réel avec synchronisation multijoueur via Socket.IO.",
      tags: ["Phaser", "Socket.IO", "Vite"],
      accent: "blue",
      featured: false,
    },
    {
      slug: "couple-a-distance-pwa",
      title: "Application pour couple à distance",
      category: "PWA",
      client: "Projet personnel",
      description:
        "Prototype mignon et collaboratif avec messages, humeurs, photos et dessin partagé en temps réel.",
      tags: ["PWA", "Temps réel", "UX"],
      accent: "brown",
      featured: false,
    },
  ],
};
