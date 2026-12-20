const portfolioData = {
  experiences: [
    {
      company: "Relier les Vies, OPT-NC",
      role: {
        fr: "Designer UX/UI et développeuse front-end",
        en: "UX/UI Designer and Front-end Developer",
      },
      period: { fr: "Freelance, 2026", en: "Freelance, 2026" },
      logo: "assets/images/logo-opt-nc.png",
      description: {
        fr: "Expérience interactive sur totem tactile qui retrace l’histoire des télécommunications en Nouvelle-Calédonie : frise chronologique, archives, quiz et cartographie du réseau.",
        en: "Interactive touchscreen kiosk experience tracing the history of telecommunications in New Caledonia: timeline, archives, quizzes and a network map.",
      },
      tags: {
        fr: ["UX/UI", "JavaScript", "WordPress API", "Leaflet", "IA", "Figma"],
        en: ["UX/UI", "JavaScript", "WordPress API", "Leaflet", "AI", "Figma"],
      },
    },
    {
      company: "OPT-NC",
      role: {
        fr: "Designer UX/UI et développeuse web",
        en: "UX/UI Designer and Web Developer",
      },
      period: { fr: "Alternance de 13 mois, 2025 à 2026", en: "13-month apprenticeship, 2025 to 2026" },
      logo: "assets/images/logo-opt-nc.png",
      description: {
        fr: "Audit, conception et refonte du site institutionnel de l’OPT-NC. Maquettes sur Figma, configuration et développement backend sous Drupal, intégration des composants Twig. Rédaction du document technique de passation.",
        en: "Audit, design and redesign of OPT-NC’s institutional website. Figma mockups, backend configuration and development in Drupal, integration of Twig components. Wrote the technical handover document.",
      },
      tags: {
        fr: ["Audit UX", "Figma", "Drupal", "Twig", "Accessibilité", "Docker"],
        en: ["UX Audit", "Figma", "Drupal", "Twig", "Accessibility", "Docker"],
      },
    },
    {
      company: "ISEA, Institut des Sciences Exactes et Appliquées",
      role: {
        fr: "Designer graphique et web",
        en: "Graphic and Web Designer",
      },
      period: { fr: "Stage de 2 mois, 2024", en: "2-month internship, 2024" },
      logo: "assets/images/logo-isea-nc.png",
      description: {
        fr: "Identité visuelle et site web du projet de recherche ANR SITI. Logo, charte graphique, zoning, maquettes et intégration WordPress. Travail en méthode agile avec l’équipe de recherche.",
        en: "Visual identity and website for the ANR SITI research project. Logo, brand guidelines, zoning, mockups and WordPress integration. Agile work with the research team.",
      },
      tags: {
        fr: ["Figma", "Illustrator", "WordPress", "Identité visuelle", "Agile"],
        en: ["Figma", "Illustrator", "WordPress", "Visual identity", "Agile"],
      },
    },
    {
      company: "Canal+ Calédonie",
      role: {
        fr: "Graphiste et motion designer",
        en: "Graphic Designer and Motion Designer",
      },
      period: { fr: "Stage d’un mois, 2023", en: "1-month internship, 2023" },
      logo: "assets/images/logo-canalplus-nc.png",
      description: {
        fr: "Production de supports visuels et vidéo pour la communication interne et externe : invitations événementielles, refonte de logos, vidéo promotionnelle animée.",
        en: "Produced visual and video materials for internal and external communication: event invitations, logo redesigns, an animated promotional video.",
      },
      tags: {
        fr: ["Motion design", "After Effects", "Premiere Pro", "InDesign"],
        en: ["Motion design", "After Effects", "Premiere Pro", "InDesign"],
      },
    },
  ],
  projects: [
    {
      slug: "opt-nc-refonte",
      card: "assets/images/opt-nc-couverture.png",

      image: "assets/images/opt-nc-couverture.png",

      title: {
        fr: "Refonte du site institutionnel de l’OPT-NC",
        en: "OPT-NC Institutional Website Redesign",
      },

      category: { fr: "Site institutionnel", en: "Institutional website" },

      client: { fr: "OPT-NC", en: "OPT-NC" },

      description: {
        fr: "Refonte complète du site institutionnel de l’OPT-NC afin d’améliorer l’expérience utilisateur, moderniser l’interface et simplifier la gestion des contenus grâce à Drupal.",
        en: "Complete redesign of OPT-NC’s institutional website to improve the user experience, modernize the interface and simplify content management with Drupal.",
      },

      tags: {
        fr: ["UX/UI", "Drupal", "Figma", "Design System", "Accessibilité"],
        en: ["UX/UI", "Drupal", "Figma", "Design System", "Accessibility"],
      },

      context: {
        fr: "Le site institutionnel de l’OPT-NC ne répondait plus pleinement aux besoins d’information, d’orientation et de valorisation de l’établissement. Dans le cadre de sa transformation numérique, l’OPT-NC souhaitait moderniser son portail afin d’en faire une vitrine institutionnelle claire et un point d’entrée efficace vers ses différents services métiers. Le projet devait améliorer la lisibilité des contenus, simplifier les parcours et répondre aux attentes de publics variés, tout en respectant les exigences d’accessibilité et les contraintes de l’environnement Drupal existant.",
        en: "OPT-NC’s institutional website no longer fully met the organization’s needs for information, orientation and visibility. As part of its digital transformation, OPT-NC wanted to modernize its portal into a clear institutional showcase and an effective entry point to its various business services. The project needed to improve content readability, simplify user journeys and meet the expectations of diverse audiences, all while respecting accessibility requirements and the constraints of the existing Drupal environment.",
      },

      demarche: {
        fr: "Le projet a débuté par un audit UX et fonctionnel de l’existant afin d’identifier les points de friction et les axes d’amélioration. Des ateliers avec les parties prenantes ont permis de définir les parcours utilisateurs prioritaires et de repenser l’architecture de l’information. Des wireframes puis des maquettes haute fidélité ont été réalisés sous Figma avant d’être validés au travers de revues fonctionnelles. L’intégration et le développement ont ensuite été réalisés sous Drupal, avec la création d’un thème personnalisé et la mise en place de composants réutilisables, d’un système de gestion de contenus flexible et d’une attention particulière portée à l’accessibilité, aux performances et au responsive design.",
        en: "The project began with a UX and functional audit of the existing site to identify friction points and areas for improvement. Workshops with stakeholders helped define priority user journeys and rethink the information architecture. Wireframes and then high-fidelity mockups were produced in Figma before being validated through functional reviews. Integration and development were then carried out in Drupal, with a custom theme, reusable components, a flexible content management system, and particular attention paid to accessibility, performance and responsive design.",
      },

      media: [
        {
          type: "image",
          src: "assets/images/opt-nc-maquette-1.png",
          alt: {
            fr: "Figma du projet de refonte du site institutionnel de l’OPT-NC",
            en: "Figma file for the OPT-NC institutional website redesign",
          },
        },
        {
          type: "video",
          youtubeId: "UcaXFZm1Fek",
        },
      ],

      resultats: {
        fr: "Le nouveau site propose une navigation plus intuitive, une identité visuelle modernisée et une expérience homogène sur tous les supports. Les équipes de l’OPT-NC disposent désormais d’une administration simplifiée leur permettant de publier et mettre à jour les contenus de manière autonome. Cette refonte a également permis d’améliorer la lisibilité des informations, les performances du site et sa maintenabilité.",
        en: "The new site offers more intuitive navigation, a modernized visual identity and a consistent experience across all devices. OPT-NC’s teams now have a simplified back office that lets them publish and update content independently. This redesign also improved information readability, site performance and maintainability.",
      },

      link: "",

      accent: "orange",
      featured: true,
    },
    {
      slug: "matchareanc",
      card: "assets/images/matchareanc-home.png",
      image: "assets/images/matchareanc-couverture.png",

      title: { fr: "MatchAreaNC", en: "MatchAreaNC" },

      category: { fr: "Application web", en: "Web application" },

      client: { fr: "Projet personnel", en: "Personal project" },

      description: {
        fr: "Jeu web éducatif permettant d’associer les communes de Nouvelle-Calédonie à leur province. Développé pour sensibiliser les utilisateurs à la géographie du territoire à travers une expérience interactive et ludique.",
        en: "Educational web game where players match New Caledonia’s municipalities to their province. Built to raise awareness of the territory’s geography through an interactive, playful experience.",
      },

      tags: {
        fr: ["React", "JavaScript", "UX/UI", "Open Data", "Netlify"],
        en: ["React", "JavaScript", "UX/UI", "Open Data", "Netlify"],
      },

      context: {
        fr: "MatchAreaNC est né de l’envie de proposer un outil simple et ludique pour découvrir la géographie de la Nouvelle-Calédonie. En utilisant les données officielles de l’Open Data Nouvelle-Calédonie, le projet transforme un jeu de données public en une expérience pédagogique accessible à tous. L’objectif est de rendre l’apprentissage des communes et de leurs provinces plus interactif, tout en valorisant la réutilisation des données ouvertes. MatchAreaNC est aujourd’hui le jeu de géographie de Kagu App, une plateforme éducative pour les enfants de 3 à 11 ans, avec P’tit Kagu comme mascotte et le slogan « J’apprends en jouant, ici chez nous ».",
        en: "MatchAreaNC grew out of a wish to offer a simple, playful way to discover New Caledonia’s geography. Using official data from New Caledonia’s Open Data platform, the project turns a public dataset into a learning experience accessible to everyone. The goal is to make learning about municipalities and their provinces more interactive, while highlighting the value of reusing open data. MatchAreaNC is now the geography game of Kagu App, an educational platform for children aged 3 to 11, with P’tit Kagu as its mascot.",
      },

      demarche: {
        fr: "J’ai conçu l’ensemble du projet, de la réflexion UX au développement. Après avoir identifié les données géographiques disponibles sur la plateforme Open Data Nouvelle-Calédonie, j’ai conçu les parcours utilisateurs, réalisé les maquettes de l’interface puis développé l’application web. Une attention particulière a été portée à la simplicité des interactions, au responsive design et au retour visuel afin de proposer une expérience fluide et engageante. L’application est déployée sur Netlify et exploite directement les données officielles des communes de Nouvelle-Calédonie. Pour Kagu App, j’ai ensuite créé l’identité de marque, le personnage de P’tit Kagu et ses expressions, un design system dans Figma, puis les écrans de la plateforme, des wireframes basse fidélité jusqu’aux maquettes mobiles et tablettes.",
        en: "I designed the entire project, from UX thinking to development. After identifying the geographic data available on New Caledonia’s Open Data platform, I designed the user flows, built the interface mockups and then developed the web app. Particular attention was paid to keeping interactions simple, to responsive design and to visual feedback, in order to deliver a smooth, engaging experience. The app is deployed on Netlify and directly uses official data on New Caledonia’s municipalities. For Kagu App, I then created the brand identity, the P’tit Kagu character and its expressions, a design system in Figma, and the platform screens, from low-fidelity wireframes to mobile and tablet mockups.",
      },

      media: [
        {
          type: "image",
          src: "assets/images/kagu-wireframe-maquette.png",
          alt: {
            fr: "Du wireframe basse fidélité à la maquette finale du jeu de géographie",
            en: "From low-fidelity wireframe to final mockup of the geography game",
          },
        },
        {
          type: "image",
          src: "assets/images/kagu-tablette-geographie.png",
          alt: {
            fr: "Maquette tablette du jeu de géographie Kagu App",
            en: "Tablet mockup of the Kagu App geography game",
          },
        },
        {
          type: "image",
          src: "assets/images/kagu-ecrans-mobile.png",
          alt: {
            fr: "Écrans mobiles : jeu de géographie et retour de bonne réponse",
            en: "Mobile screens: geography game and correct-answer feedback",
          },
        },
        {
          type: "image",
          src: "assets/images/kagu-ptit-kagu.png",
          alt: {
            fr: "P’tit Kagu, la mascotte, et ses expressions",
            en: "P’tit Kagu, the mascot, and its expressions",
          },
        },
        {
          type: "image",
          src: "assets/images/kagu-design-system-couleurs.png",
          alt: {
            fr: "Design system Kagu App : couleurs et leurs rôles",
            en: "Kagu App design system: colors and their roles",
          },
        },
        {
          type: "image",
          src: "assets/images/matchareanc-figma.png",
          alt: {
            fr: "Figma du projet MatchAreaNC",
            en: "Figma file for the MatchAreaNC project",
          },
        },
        {
          type: "image",
          src: "assets/images/matchareanc-home.png",
          alt: {
            fr: "Écran d’accueil de MatchAreaNC",
            en: "MatchAreaNC home screen",
          },
        },
        {
          type: "image",
          src: "assets/images/matchareanc-game.png",
          alt: {
            fr: "Interface du jeu MatchAreaNC",
            en: "MatchAreaNC game interface",
          },
        },
        {
          type: "image",
          src: "assets/images/matchareanc-loose-screen-mobile.png",
          alt: {
            fr: "Interface du jeu MatchAreaNC",
            en: "MatchAreaNC game interface",
          },
        },
        {
          type: "image",
          src: "assets/images/matchareanc-win-screen-mobile.png",
          alt: {
            fr: "Interface du jeu MatchAreaNC",
            en: "MatchAreaNC game interface",
          },
        },
      ],

      resultats: {
        fr: "Publié en mai 2026, MatchAreaNC démontre qu’il est possible de valoriser les données publiques à travers une application moderne et accessible. Le projet constitue une démonstration de mes compétences en UX/UI, développement front-end, intégration de données Open Data et déploiement d’applications web. Il met également en avant ma capacité à concevoir un produit complet, de l’idée jusqu’à sa mise en ligne.",
        en: "Published in May 2026, MatchAreaNC shows that public data can be showcased through a modern, accessible application. The project demonstrates my skills in UX/UI, front-end development, Open Data integration and web app deployment. It also highlights my ability to design a complete product, from idea to launch.",
      },

      link: "https://kagu-matchareanc.netlify.app/",

      accent: "purple",
      featured: true,
    },
    {
      slug: "relier-les-vies",
      card: "assets/images/relier-les-vies-accueil.png",
      image: "assets/images/relier-les-vies-couverture.png",
      title: { fr: "Relier les vies", en: "Relier les vies" },
      category: {
        fr: "Application interactive",
        en: "Interactive application",
      },
      client: { fr: "OPT-NC", en: "OPT-NC" },
      description: {
        fr: "Une expérience interactive sur totem retraçant l’histoire des télécommunications en Nouvelle-Calédonie à travers une frise chronologique, des archives, des quiz et une cartographie du réseau.",
        en: "An interactive touch-totem experience tracing the history of telecommunications in New Caledonia through a timeline, archives, quizzes and a network map.",
      },

      tags: {
        fr: [
          "HTML/CSS/JavaScript",
          "WordPress API",
          "Leaflet",
          "Accessibilité",
          "IA et génération de contenu",
          "UX/UI",
          "Figma",
        ],
        en: [
          "HTML/CSS/JavaScript",
          "WordPress API",
          "Leaflet",
          "Accessibility",
          "AI and content generation",
          "UX/UI",
          "Figma",
        ],
      },

      context: {
        fr: "Dans le cadre d’un projet de valorisation du patrimoine de l’OPT-NC, l’objectif était de concevoir une application tactile destinée à être présentée sur un totem interactif lors d’événements et d’expositions. L’application devait permettre aux visiteurs de découvrir l’évolution des télécommunications en Nouvelle-Calédonie de manière ludique et immersive.",
        en: "As part of a project to showcase OPT-NC’s heritage, the goal was to design a touch application to be shown on an interactive totem at events and exhibitions. The application needed to let visitors discover the evolution of telecommunications in New Caledonia in a playful, immersive way.",
      },

      demarche: {
        fr: "J’ai participé à la conception de l’expérience utilisateur en imaginant un parcours adapté à une utilisation tactile sur grand écran. J’ai réalisé les maquettes sur Figma avant de développer l’application en JavaScript. Le projet s’appuie sur l’API WordPress pour récupérer les contenus de manière dynamique et sur Leaflet pour représenter les infrastructures du réseau sur une carte interactive. Une attention particulière a été portée à l’accessibilité, à la fluidité des animations et à la lisibilité de l’interface sur un écran de 680 × 1200 mm.",
        en: "I took part in designing the user experience, shaping a journey suited to touch use on a large screen. I built the mockups in Figma before developing the application in JavaScript. The project relies on the WordPress API to fetch content dynamically and on Leaflet to display network infrastructure on an interactive map. Particular attention was paid to accessibility, smooth animations and interface readability on a 680 × 1200 mm screen.",
      },

      media: [
        {
          type: "image",
          src: "assets/images/relier-les-vies-couverture.png",
          alt: {
            fr: "Totem interactif Relier les vies",
            en: "Relier les vies interactive totem",
          },
        },
        {
          type: "image",
          src: "assets/images/opt-musee-figma.png",
          alt: {
            fr: "Maquettes Figma du projet",
            en: "Figma mockups for the project",
          },
        },
        {
          type: "image",
          src: "assets/images/relier-les-vies-accueil.png",
          alt: { fr: "Écran d’accueil", en: "Home screen" },
        },
        {
          type: "image",
          src: "assets/images/relier-les-vies-frise.png",
          alt: {
            fr: "Frise chronologique interactive",
            en: "Interactive timeline",
          },
        },
        {
          type: "image",
          src: "assets/images/relier-les-vies-carte.png",
          alt: {
            fr: "Carte interactive du réseau",
            en: "Interactive network map",
          },
        },
      ],

      resultats: {
        fr: "Une application fluide et immersive proposant une navigation intuitive sur écran tactile. Les contenus sont administrables via WordPress, permettant leur mise à jour sans intervention sur le code. Le projet offre une nouvelle manière de découvrir le patrimoine de l’OPT-NC grâce à des interactions variées mêlant narration, exploration cartographique et mini-jeux.",
        en: "A smooth, immersive application offering intuitive navigation on a touchscreen. Content is managed through WordPress, allowing updates without touching the code. The project offers a new way to discover OPT-NC’s heritage through varied interactions blending storytelling, map exploration and mini-games.",
      },

      link: "",

      accent: "blue",
      featured: true,
    },
    {
      slug: "visualcom-nc-audit",
      card: "assets/images/home-page-visualcom.png",
      image: "assets/images/visualcom-identite-couverture.png",
      title: {
        fr: "Audit et refonte de VisualCom NC",
        en: "VisualCom NC UX/UI Audit and Redesign",
      },
      category: {
        fr: "Audit UX/UI",
        en: "UX/UI audit",
      },
      client: { fr: "Projet auto-initié", en: "Self-initiated project" },
      description: {
        fr: "Audit UX/UI complet et proposition de refonte pour VisualCom NC, agence de communication calédonienne. Projet réalisé en démarche personnelle pour développer ma pratique de l’audit.",
        en: "Complete UX/UI audit and redesign proposal for VisualCom NC, a New Caledonian communication agency. Carried out as a personal initiative to develop my audit practice.",
      },
      tags: {
        fr: ["Audit UX", "Wireframes", "Design system", "WordPress", "Figma"],
        en: ["UX Audit", "Wireframes", "Design system", "WordPress", "Figma"],
      },

      context: {
        fr: "VisualCom NC est une agence de communication basée en Nouvelle-Calédonie. En observant leur site existant, j’ai identifié des opportunités d’amélioration en termes de cohérence visuelle, de hiérarchie de l’information et de parcours utilisateur. J’ai lancé ce projet en autonomie pour m’exercer à la démarche d’audit UX/UI et produire une proposition concrète de refonte.",
        en: "VisualCom NC is a communication agency based in New Caledonia. Looking at their existing site, I identified opportunities for improvement in visual consistency, information hierarchy and user journeys. I launched this project independently to practice the UX/UI audit process and produce a concrete redesign proposal.",
      },

      demarche: {
        fr: "J’ai conduit un audit complet du site existant en analysant l’expérience utilisateur, l’identité visuelle et l’architecture de l’information. J’ai formulé 29 recommandations classées par priorité. J’ai ensuite conçu un brandboard redéfini ainsi qu’une proposition de refonte sous WordPress avec le thème Astra, en appliquant un design system cohérent avec les valeurs de l’agence.",
        en: "I carried out a complete audit of the existing site, analyzing the user experience, visual identity and information architecture. I formulated 29 recommendations ranked by priority. I then designed a redefined brandboard along with a redesign proposal built in WordPress with the Astra theme, applying a design system consistent with the agency’s values.",
      },

      media: [
        {
          type: "pdf",
          src: "assets/documents/audit_ux_visualcom.pdf",
          alt: {
            fr: "Dossier d’audit de VisualCom NC",
            en: "VisualCom NC audit report",
          },
        },
        {
          type: "pdf",
          src: "assets/documents/Charte_Graphique_VisualCom.pdf",
          alt: {
            fr: "Charte graphique de VisualCom NC",
            en: "VisualCom NC brand guidelines",
          },
        },
        {
          type: "image",
          src: "assets/images/brandboard-visualcom.png",
          alt: {
            fr: "Brandboard restructuré pour VisualCom NC",
            en: "Restructured brandboard for VisualCom NC",
          },
        },
        {
          type: "image",
          src: "assets/images/home-page-visualcom.png",
          alt: {
            fr: "Page d’accueil de VisualCom NC",
            en: "VisualCom NC home page",
          },
        },
        {
          type: "image",
          src: "assets/images/contact-page-visualcom.png",
          alt: {
            fr: "Page de contact de VisualCom NC",
            en: "VisualCom NC contact page",
          },
        },
        {
          type: "image",
          src: "assets/images/ref-page-visualcom.png",
          alt: {
            fr: "Page de projets références de VisualCom NC",
            en: "VisualCom NC reference projects page",
          },
        },
        {
          type: "image",
          src: "assets/images/solution-page-visualcom.png",
          alt: {
            fr: "Page de solutions de VisualCom NC",
            en: "VisualCom NC solutions page",
          },
        },
      ],
      resultats: {
        fr: "Un dossier d’audit complet de 29 recommandations, un brandboard restructuré et une proposition de site WordPress fonctionnel. Ce projet m’a permis de développer une méthodologie d’audit rigoureuse et de produire des livrables professionnels en totale autonomie.",
        en: "A complete audit report with 29 recommendations, a restructured brandboard and a functional WordPress site proposal. This project let me develop a rigorous audit methodology and produce professional deliverables in complete autonomy.",
      },

      link: "",
      accent: "grey",
      featured: true,
    },
    {
      slug: "portfolio-immersif",
      card: "assets/images/portfolio-immersif-home.png",
      image: "assets/images/portfolio-immersif-home.png",
      title: {
        fr: "Mon portfolio IMMERSIF",
        en: "My IMMERSIVE Portfolio",
      },
      category: { fr: "Projet expérimental", en: "Experimental project" },
      client: { fr: "Projet personnel", en: "Personal project" },

      description: {
        fr: "Une expérience immersive qui transforme un portfolio en univers interactif. À travers cinq îles thématiques, le visiteur découvre progressivement mon parcours, mes compétences et mes projets grâce à une navigation pensée comme une exploration.",
        en: "An immersive experience that turns a portfolio into an interactive universe. Across five themed islands, visitors progressively discover my background, skills and projects through navigation designed as an exploration.",
      },

      tags: {
        fr: [
          "Three.js",
          "JavaScript",
          "UX Design",
          "UI Design",
          "Responsive",
          "Web Audio",
          "Expérimentation",
        ],
        en: [
          "Three.js",
          "JavaScript",
          "UX Design",
          "UI Design",
          "Responsive",
          "Web Audio",
          "Experimentation",
        ],
      },

      context: {
        fr: "Je voulais remettre en question le format traditionnel du portfolio. Plutôt que de présenter une succession de pages statiques, j’ai imaginé une expérience où le visiteur devient acteur de sa découverte. Ce projet est né de mon envie d’explorer l’immersion comme outil de narration et d’étudier la manière dont une interface peut guider un utilisateur tout en lui laissant une liberté d’exploration.",
        en: "I wanted to challenge the traditional portfolio format. Rather than presenting a succession of static pages, I imagined an experience where visitors become active participants in their own discovery. This project grew from my wish to explore immersion as a storytelling tool and to study how an interface can guide a user while still leaving them free to explore.",
      },

      demarche: {
        fr: "J’ai conçu un univers composé de cinq îles représentant les différentes facettes de mon profil. Chaque espace possède sa propre identité visuelle et son contenu. J’ai travaillé la hiérarchisation des informations afin de révéler progressivement les éléments importants sans surcharger l’utilisateur. Une attention particulière a été portée aux transitions, aux animations, au design sonore et aux indications de navigation pour permettre une exploration intuitive malgré un environnement inhabituel. Le projet a également été pensé pour être responsive afin d’offrir une expérience cohérente sur ordinateur comme sur mobile.",
        en: "I designed a universe made up of five islands representing the different facets of my profile. Each space has its own visual identity and content. I worked on information hierarchy to progressively reveal important elements without overwhelming the user. Particular attention was paid to transitions, animations, sound design and navigation cues to allow intuitive exploration despite an unfamiliar environment. The project was also designed to be responsive, offering a consistent experience on both desktop and mobile.",
      },

      media: [
        {
          type: "image",
          src: "assets/images/portfolio-immersif-home.png",
          alt: {
            fr: "Écran d’accueil du portfolio immersif",
            en: "Immersive portfolio home screen",
          },
        },
        {
          type: "image",
          src: "assets/images/portfolio-immersif-home-mobile.png",
          alt: {
            fr: "Écran d’accueil du portfolio immersif sur mobile",
            en: "Immersive portfolio home screen on mobile",
          },
        },
      ],

      resultats: {
        fr: "Ce projet m’a permis d’expérimenter une nouvelle manière de présenter un portfolio en mettant l’accent sur l’expérience utilisateur. Il m’a amenée à réfléchir à la narration interactive, au guidage dans un environnement 3D, à la hiérarchisation des contenus, au design sonore et à l’équilibre entre liberté d’exploration et compréhension de l’information. Il constitue aujourd’hui un véritable terrain d’expérimentation autour de l’UX immersive.",
        en: "This project let me experiment with a new way of presenting a portfolio by focusing on user experience. It led me to think about interactive storytelling, guidance within a 3D environment, content hierarchy, sound design, and the balance between freedom to explore and clarity of information. It now stands as a genuine testing ground for immersive UX.",
      },

      link: "https://angele-kaloi-portfolio.netlify.app/",

      accent: "orange",
      featured: false,
    },
    // {
    //   slug: "ariti-projet-scientifique",
    //   title: "Projet scientifique ARITI",
    //   category: "Site scientifique",
    //   client: "Projet ARITI",
    //   description:
    //     "Conception d’une interface claire pour présenter des données, des contenus pédagogiques et des travaux scientifiques.",
    //   tags: ["UI", "Contenu", "Responsive"],
    //   accent: "brown",
    //   featured: true,
    // },
    // {
    //   slug: "memory-multijoueur",
    //   title: "Memory multijoueur",
    //   category: "Jeu web",
    //   client: "Expérimentation",
    //   description:
    //     "Jeu de cartes en temps réel avec synchronisation multijoueur via Socket.IO.",
    //   tags: ["Phaser", "Socket.IO", "Vite"],
    //   accent: "blue",
    //   featured: false,
    // },
    // {
    //   slug: "couple-a-distance-pwa",
    //   title: "Application pour couple à distance",
    //   category: "PWA",
    //   client: "Projet personnel",
    //   description:
    //     "Prototype mignon et collaboratif avec messages, humeurs, photos et dessin partagé en temps réel.",
    //   tags: ["PWA", "Temps réel", "UX"],
    //   accent: "brown",
    //   featured: false,
    // },
  ],
};
