export const DATA = {
  personal: {
    firstName: "Marc Philipe",
    lastName: "GNANCADJA",
    title: "Data Engineer\n& Analyste.",
    photo: "/assets/profile.png",
    marquee: [
      "DATA ENGINEERING", "✦", "ETL PIPELINES", "✦", "DATA ANALYTICS", "✦", "CLOUD SOLUTIONS", "✦",
      "DATA ENGINEERING", "✦", "ETL PIPELINES", "✦", "DATA ANALYTICS", "✦", "CLOUD SOLUTIONS", "✦",
    ],
    stats: [
      { val: "100", lbl: "Client Satisfait", avatars: ["/assets/avatar1.png", "/assets/avatar2.png", "/assets/avatar3.png"] },
      { val: "100%", lbl: "Confidentialité", icon: "lock" },
      { val: "98%", lbl: "Notes Positives", icon: "star" },
      { val: "100+", lbl: "Projets effectués", icon: "rocket" },
    ],
  },

  about: [
    `Je suis Data Engineer spécialisé dans la conception et le déploiement de pipelines de données scalables, l'orchestration de workflows complexes et la transformation de données brutes en insights actionnables.`,
    `Mon expertise couvre l'ensemble de la chaîne de valeur data : ingestion, transformation (ELT/ETL), stockage en data warehouse, et visualisation — sur des environnements cloud AWS et Azure.`,
    `Actuellement en poste en France, j'interviens sur des architectures data modernes (Airflow, Spark, dbt, Kafka) avec un focus constant sur la qualité, la fiabilité et la performance des systèmes.`,
  ],

  skillsCategories: [
    {
      label: "Data engineering & analytics",
      icon: "database",
      skills: [
        { name: "Python", lbl: "Programmation" },
        { name: "SQL", lbl: "Base de données" },
        { name: "Apache Airflow", lbl: "Orchestration" },
        { name: "Apache Spark", lbl: "Big Data" },
        { name: "dbt", lbl: "Transformation" },
        { name: "Apache Kafka", lbl: "Streaming" },
        { name: "PostgreSQL", lbl: "Base de données" },
        { name: "Snowflake", lbl: "Data Warehouse" },
        { name: "BigQuery", lbl: "Data Warehouse" },
        { name: "Pandas", lbl: "Data Processing" },
        { name: "Power BI", lbl: "Visualisation" },
        { name: "Great Expectations", lbl: "Data Quality" },
      ],
    },
    {
      label: "Development tools",
      icon: "tools",
      skills: [
        { name: "Docker", lbl: "DevOps" },
        { name: "Kubernetes", lbl: "DevOps" },
        { name: "AWS", lbl: "Cloud" },
        { name: "Azure", lbl: "Cloud" },
        { name: "Terraform", lbl: "Infrastructure" },
        { name: "Git", lbl: "Versioning" },
        { name: "GitHub Actions", lbl: "CI/CD" },
        { name: "FastAPI", lbl: "Backend" },
        { name: "React", lbl: "Frontend" },
        { name: "TypeScript", lbl: "Programmation" },
        { name: "Node.js", lbl: "Backend" },
        { name: "Jupyter", lbl: "Notebooks" },
      ],
    },
  ],

  services: [
    {
      tag: "Data Pipelines & ETL",
      title: "Pipeline de données",
      desc: "Conception et déploiement de pipelines ELT/ETL robustes avec Airflow, Spark ou dbt — pour ingérer, transformer et livrer vos données à grande échelle.",
      icon: "pipeline",
    },
    {
      tag: "Data Analysis & Insights",
      title: "Analytics & dashboarding",
      desc: "Modélisation dimensionnelle, métriques fiables et visualisation via Power BI ou Tableau pour transformer vos données en décisions stratégiques.",
      icon: "analytics",
    },
    {
      tag: "Data Architecture",
      title: "Architecture data",
      desc: "Conception d'architectures data modernes (lakehouse, data warehouse, streaming) adaptées à vos volumes et cas d'usage, sur AWS ou Azure.",
      icon: "architecture",
    },
    {
      tag: "Cloud & DevOps Data",
      title: "Cloud data solutions",
      desc: "Architecture et déploiement de solutions data cloud-native sur AWS ou Azure, optimisées pour la performance, la sécurité et les coûts.",
      icon: "cloud",
    },
  ],

  formations: [
    {
      date: "Sept 2024 – Sept 2026",
      name: "Master of Computer Applications (MCA) — DataScale\nGestion de données et extraction de connaissances à large échelle\nUniversité Paris-Saclay",
    },
    {
      date: "Sept 2022 – 2024",
      name: "Master's degree, Embedded Systems and Internet of Things\nHigher Institute of Computer Science and Multimedia of Gabes (ISIMG)",
    },
    {
      date: "Sept 2019 – Juil 2022",
      name: "Bachelor's degree, Computer Science\nFaculty of Sciences, University of Gabes\nMention : Good",
    },
  ],

  formationsTitle: "Mes\nFormations",
  expTitle: "Expériences <span class=\"gt\">professionnelles</span>",
  testTitle: "Mots aimables de <span class=\"gt-ul\">clients satisfaits</span>",

  experiences: [
    {
      role: "Data Engineer",
      company: "Orange",
      date: "Mars 2026 - en cours · Stage\nCesson-Sévigné · On-site",
      desc: "Conception et développement d'un pipeline de collecte de données d'usage Microsoft 365 sur Microsoft Fabric, dans le cadre de la transformation data de l'entreprise.",
      techs: ["Microsoft Fabric", "Python", "SQL", "M365"],
      logo: "orange",
    },
    {
      role: "Co-fondateur & Concepteur de bases de données",
      company: "UxDev Fusion · Self-employed",
      date: "Déc 2024 - en cours\nCotonou, Bénin · Remote",
      desc: "Co-création d'une startup spécialisée dans le design et développement web & mobile.\nConception et modélisation des bases de données pour les produits de la startup.",
      techs: ["PostgreSQL", "MongoDB", "Docker", "Node"],
      logo: "zap",
    },
    {
      role: "Développeur Web",
      company: "Freelance",
      date: "Oct 2022 - Juin 2024 · 1 an 9 mois\nGabès, Tunisie · Remote",
      desc: "Conception et développement d'applications web adaptées aux besoins de clients variés.\nDéploiement et maintenance d'infrastructures front-end et back-end.",
      techs: ["React", "TypeScript", "Node", "SQL"],
      logo: "briefcase",
    },
    {
      role: "Formateur Web – Club IoT de l'ISIMG",
      company: "Club IoT de l'ISIMG",
      date: "Déc 2022 - Mai 2024 · 1 an 6 mois\nGabès, Tunisie · On-site",
      desc: "Animation de sessions de formation en développement web (HTML, CSS, JavaScript, frameworks modernes).\nEncadrement d'étudiants sur des projets IoT et web.",
      techs: ["HTML", "CSS", "JavaScript", "React"],
      logo: "grad",
    },
  ],

  testimonials: [
    {
      quote: "Son professionnalisme, sa rapidité et son dévouement à fournir des résultats exceptionnels ont été évidents tout au long de notre projet. Son enthousiasme pour chaque facette du développement est remarquable.",
      name: "Michael Johnson",
      role: "Directeur d'AlphaStream Technologies",
      avatar: "/assets/avatar1.png",
    },
    {
      quote: "Son professionnalisme, sa rapidité et son dévouement à fournir des résultats exceptionnels ont été évidents tout au long de notre projet. Je le recommande vivement pour tout projet ambitieux.",
      name: "Michael Johnson",
      role: "Directeur d'AlphaStream Technologies",
      avatar: "/assets/avatar2.png",
    },
    {
      quote: "Collaborer avec Marc a été un plaisir absolu. Son professionnalisme, sa rapidité et son dévouement à fournir des résultats exceptionnels ont été évidents tout au long de notre collaboration.",
      name: "Michael Johnson",
      role: "Director of AlphaStream Technologies",
      avatar: "/assets/avatar3.png",
    },
  ],

  projects: {
    engineering: [
      { title: "Pipeline ELT multi-sources", desc: "Pipeline ELT automatisé ingérant des données depuis des APIs REST, PostgreSQL et fichiers S3 vers un data warehouse Snowflake, orchestré avec Airflow.", tags: ["Python", "Airflow", "Snowflake", "S3"], thumb: "/assets/proj2.png", link: "#" },
      { title: "Plateforme de streaming temps réel", desc: "Architecture Kafka + Spark Streaming pour traiter des événements en temps réel à 50k msg/s avec alerting et monitoring intégrés.", tags: ["Kafka", "Spark", "Python", "Docker"], thumb: "/assets/proj4.png", link: "#" },
      { title: "Data lakehouse sur AWS", desc: "Conception d'un lakehouse (S3 + Glue + Athena) avec gestion des accès, partitionnement optimisé et catalogue de données automatisé.", tags: ["AWS", "Glue", "Athena", "Terraform"], thumb: "/assets/proj3.png", link: "#" },
      { title: "Modélisation dbt & Data Quality", desc: "Modèles dbt avec tests de qualité via Great Expectations, documentation automatique et CI/CD sur GitHub Actions.", tags: ["dbt", "SQL", "Great Expectations", "GitHub CI"], thumb: "/assets/proj5.png", link: "#" },
    ],
    analytics: [
      { title: "Dashboard KPIs temps réel", desc: "Dashboard Power BI connecté en DirectQuery sur un data warehouse Azure Synapse, avec rafraîchissement toutes les 5 minutes et alertes automatiques.", tags: ["Power BI", "Azure Synapse", "SQL"], thumb: null, icon: "chart", link: "#" },
      { title: "Analyse prédictive des ventes", desc: "Pipeline ML avec scikit-learn pour la prévision des ventes, intégré dans un workflow Airflow et exposé via une API FastAPI.", tags: ["Python", "scikit-learn", "Airflow", "FastAPI"], thumb: null, icon: "ai", link: "#" },
      { title: "Rapport automatisé multi-sources", desc: "Système d'agrégation de données multi-sources (CRM, ERP, Analytics) produisant des rapports hebdomadaires automatiques en PDF et Excel.", tags: ["Python", "Pandas", "SQL", "Tableau"], thumb: null, icon: "trend", link: "#" },
      { title: "Monitoring qualité des données", desc: "Outil de data observability mesurant la fraîcheur, complétude et cohérence des données avec alertes Slack et tableau de bord de santé.", tags: ["Python", "Great Expectations", "Grafana"], thumb: null, icon: "monitor", link: "#" },
    ],
  },

  ctaText: "Vos données ont de la valeur — donnons-leur une architecture à la hauteur.",
  ctaSub: "Prenez RDV aujourd'hui et discutons de la façon dont je peux transformer vos données brutes en actifs stratégiques.",
  ctaBtn: "Prendre un RDV",

  contact: {
    phone: "+33 6 XX XX XX XX",
    email: "marcgnancadja@gmail.com",
    address: "France (Remote disponible)",
  },

  socials: [
    { icon: "twitter", href: "#" },
    { icon: "linkedin", href: "#" },
    { icon: "github", href: "#" },
    { icon: "youtube", href: "#" },
  ],
  copyright: "Copyright ©2025",
};
