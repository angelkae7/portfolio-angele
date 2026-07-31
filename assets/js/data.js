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

      image: "assets/images/opt-nc-couverture.png",

      title: "Refonte du site institutionnel de l’OPT-NC",

      category: "Site institutionnel",

      client: "OPT-NC",

      description:
        "Refonte complète du site institutionnel de l’OPT-NC afin d'améliorer l'expérience utilisateur, moderniser l'interface et simplifier la gestion des contenus grâce à Drupal.",

      tags: ["UX/UI", "Drupal", "Figma", "Design System", "Accessibilité"],

      context:
        "Le site institutionnel de l’OPT-NC ne répondait plus pleinement aux besoins d’information, d’orientation et de valorisation de l’établissement. Dans le cadre de sa transformation numérique, l’OPT-NC souhaitait moderniser son portail afin d’en faire une vitrine institutionnelle claire et un point d’entrée efficace vers ses différents services métiers. Le projet devait améliorer la lisibilité des contenus, simplifier les parcours et répondre aux attentes de publics variés, tout en respectant les exigences d’accessibilité et les contraintes de l’environnement Drupal existant.",

      demarche:
        "Le projet a débuté par un audit UX et fonctionnel de l'existant afin d'identifier les points de friction et les axes d'amélioration. Des ateliers avec les parties prenantes ont permis de définir les parcours utilisateurs prioritaires et de repenser l'architecture de l'information. Des wireframes puis des maquettes haute fidélité ont été réalisés sous Figma avant d'être validés au travers de revues fonctionnelles. L'intégration et le développement ont ensuite été réalisés sous Drupal, avec la création d'un thème personnalisé et la mise en place de composants réutilisables, d'un système de gestion de contenus flexible et d'une attention particulière portée à l'accessibilité, aux performances et au responsive design.",

      media: [
        {
          type: "image",
          src: "assets/images/opt-nc-maquette-1.png",
          alt: "Figma du projet de refonte du site institutionnel de l’OPT-NC",
        },
        {
          type: "video",
          youtubeId: "UcaXFZm1Fek",
        },
      ],

      resultats:
        "Le nouveau site propose une navigation plus intuitive, une identité visuelle modernisée et une expérience homogène sur tous les supports. Les équipes de l'OPT-NC disposent désormais d'une administration simplifiée leur permettant de publier et mettre à jour les contenus de manière autonome. Cette refonte a également permis d'améliorer la lisibilité des informations, les performances du site et sa maintenabilité.",

      link: "https://www.opt.nc",

      accent: "orange",
      featured: true,
    },
    {
      slug: "matchareanc",
      image: "assets/images/matchareanc-couverture.png",

      title: "MatchAreaNC",

      category: "Application web",

      client: "Projet personnel",

      description:
        "Jeu web éducatif permettant d'associer les communes de Nouvelle-Calédonie à leur province. Développé pour sensibiliser les utilisateurs à la géographie du territoire à travers une expérience interactive et ludique.",

      tags: ["React", "JavaScript", "UX/UI", "Open Data", "Netlify"],

      context:
        "MatchAreaNC est né de l'envie de proposer un outil simple et ludique pour découvrir la géographie de la Nouvelle-Calédonie. En utilisant les données officielles de l'Open Data Nouvelle-Calédonie, le projet transforme un jeu de données public en une expérience pédagogique accessible à tous. L'objectif est de rendre l'apprentissage des communes et de leurs provinces plus interactif, tout en valorisant la réutilisation des données ouvertes.",

      demarche:
        "J'ai conçu l'ensemble du projet, de la réflexion UX au développement. Après avoir identifié les données géographiques disponibles sur la plateforme Open Data Nouvelle-Calédonie, j'ai conçu les parcours utilisateurs, réalisé les maquettes de l'interface puis développé l'application web. Une attention particulière a été portée à la simplicité des interactions, au responsive design et au retour visuel afin de proposer une expérience fluide et engageante. L'application est déployée sur Netlify et exploite directement les données officielles des communes de Nouvelle-Calédonie.",

      media: [
        {
          type: "image",
          src: "assets/images/matchareanc-figma.png",
          alt: "Figma du projet MatchAreaNC",
        },
        {
          type: "image",
          src: "assets/images/matchareanc-home.png",
          alt: "Écran d'accueil de MatchAreaNC",
        },
        {
          type: "image",
          src: "assets/images/matchareanc-game.png",
          alt: "Interface du jeu MatchAreaNC",
        },
        {
          type: "image",
          src: "assets/images/matchareanc-loose-screen-mobile.png",
          alt: "Interface du jeu MatchAreaNC",
        },
        {
          type: "image",
          src: "assets/images/matchareanc-win-screen-mobile.png",
          alt: "Interface du jeu MatchAreaNC",
        },
      ],

      resultats:
        "Publié en mai 2026, MatchAreaNC démontre qu'il est possible de valoriser les données publiques à travers une application moderne et accessible. Le projet constitue une démonstration de mes compétences en UX/UI, développement front-end, intégration de données Open Data et déploiement d'applications web. Il met également en avant ma capacité à concevoir un produit complet, de l'idée jusqu'à sa mise en ligne.",

      link: "https://kagu-matchareanc.netlify.app/",

      accent: "purple",
      featured: true,
    },
    {
      slug: "relier-les-vies",
      image: "assets/images/relier-les-vies-couverture.png",
      title: "Relier les vies",
      category: "Application interactive",
      client: "OPT-NC",
      description:
        "Une expérience interactive sur totem retraçant l'histoire des télécommunications en Nouvelle-Calédonie à travers une frise chronologique, des archives, des quiz et une cartographie du réseau.",

      tags: [
        "HTML/CSS/JavaScript",
        "WordPress API",
        "Leaflet",
        "Accessibilité",
        "IA et génération de contenu",
        "UX/UI",
        "Figma",
      ],

      context:
        "Dans le cadre d'un projet de valorisation du patrimoine de l'OPT-NC, l'objectif était de concevoir une application tactile destinée à être présentée sur un totem interactif lors d'événements et d'expositions. L'application devait permettre aux visiteurs de découvrir l'évolution des télécommunications en Nouvelle-Calédonie de manière ludique et immersive.",

      demarche:
        "J'ai participé à la conception de l'expérience utilisateur en imaginant un parcours adapté à une utilisation tactile sur grand écran. J'ai réalisé les maquettes sur Figma avant de développer l'application en JavaScript. Le projet s'appuie sur l'API WordPress pour récupérer les contenus de manière dynamique et sur Leaflet pour représenter les infrastructures du réseau sur une carte interactive. Une attention particulière a été portée à l'accessibilité, à la fluidité des animations et à la lisibilité de l'interface sur un écran de 680 × 1200 mm.",

      media: [
        {
          type: "image",
          src: "assets/images/relier-les-vies-couverture.png",
          alt: "Totem interactif Relier les vies",
        },
        {
          type: "image",
          src: "assets/images/opt-musee-figma.png",
          alt: "Maquettes Figma du projet",
        },
        {
          type: "image",
          src: "assets/images/relier-les-vies-accueil.png",
          alt: "Écran d'accueil",
        },
        {
          type: "image",
          src: "assets/images/relier-les-vies-frise.png",
          alt: "Frise chronologique interactive",
        },
        {
          type: "image",
          src: "assets/images/relier-les-vies-carte.png",
          alt: "Carte interactive du réseau",
        },
      ],

      resultats:
        "Une application fluide et immersive proposant une navigation intuitive sur écran tactile. Les contenus sont administrables via WordPress, permettant leur mise à jour sans intervention sur le code. Le projet offre une nouvelle manière de découvrir le patrimoine de l'OPT-NC grâce à des interactions variées mêlant narration, exploration cartographique et mini-jeux.",

      link: "",

      accent: "blue",
      featured: true,
    },
    {
      slug: "visualcom-nc-audit",
      image: "assets/images/home-page-visualcom.png",
      title: "Audit et refonte de VisualCom NC",
      category: "Audit UX/UI · Projet personnel",
      client: "Projet auto-initié",
      description:
        "Audit UX/UI complet et proposition de refonte pour VisualCom NC, agence de communication calédonienne — réalisé en démarche personnelle pour développer ma pratique de l'audit.",
      tags: ["Audit UX", "Wireframes", "Design system", "WordPress", "Figma"],

      context:
        "VisualCom NC est une agence de communication basée en Nouvelle-Calédonie. En observant leur site existant, j'ai identifié des opportunités d'amélioration en termes de cohérence visuelle, de hiérarchie de l'information et de parcours utilisateur. J'ai lancé ce projet en autonomie pour m'exercer à la démarche d'audit UX/UI et produire une proposition concrète de refonte.",

      demarche:
        "J'ai conduit un audit complet du site existant en analysant l'expérience utilisateur, l'identité visuelle et l'architecture de l'information. J'ai formulé 29 recommandations classées par priorité. J'ai ensuite conçu un brandboard redéfini ainsi qu'une proposition de refonte sous WordPress avec le thème Astra, en appliquant un design system cohérent avec les valeurs de l'agence.",

      media: [
        {
          type: "pdf",
          src: "assets/documents/audit_ux_visualcom.pdf",
          alt: "Dossier d'audit de VisualCom NC",
        },
        {
          type: "pdf",
          src: "assets/documents/Charte_Graphique_VisualCom.pdf",
          alt: "Charte graphique de VisualCom NC",
        },
        {
          type: "image",
          src: "assets/images/brandboard-visualcom.png",
          alt: "Brandboard restructuré pour VisualCom NC",
        },
        {
          type: "image",
          src: "assets/images/home-page-visualcom.png",
          alt: "Page d'accueil de VisualCom NC",
        },
        {
          type: "image",
          src: "assets/images/contact-page-visualcom.png",
          alt: "Page de contact de VisualCom NC",
        },
        {
          type: "image",
          src: "assets/images/ref-page-visualcom.png",
          alt: "Page de projets références de VisualCom NC",
        },
        {
          type: "image",
          src: "assets/images/solution-page-visualcom.png",
          alt: "Page de solutions de VisualCom NC",
        },
      ],
      resultats:
        "Un dossier d'audit complet de 29 recommandations, un brandboard restructuré et une proposition de site WordPress fonctionnel. Ce projet m'a permis de développer une méthodologie d'audit rigoureuse et de produire des livrables professionnels en totale autonomie.",

      link: "",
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
