export const DATA = {
  personal: {
    firstName: "Marc Philippe",
    lastName: "GNANCADJA",
    photo: "/assets/profile.png",
    marquee: [
      "DATA ENGINEERING", "✦", "ETL PIPELINES", "✦", "DATA ANALYTICS", "✦", "CLOUD SOLUTIONS", "✦",
      "DATA ENGINEERING", "✦", "ETL PIPELINES", "✦", "DATA ANALYTICS", "✦", "CLOUD SOLUTIONS", "✦",
    ],
    stats: [
      { val: "100", avatars: ["/assets/avatar1.png", "/assets/avatar2.png", "/assets/avatar3.png"] },
      { val: "100%", icon: "lock" },
      { val: "98%",  icon: "star" },
      { val: "100+", icon: "rocket" },
    ],
  },

  // Same skills as the CV
  skillsCategories: [
    {
      icon: "database",
      skills: [
        { name: "Microsoft Fabric",      lbl: { fr: "Lakehouse", en: "Lakehouse" } },
        { name: "Databricks",            lbl: { fr: "Lakehouse", en: "Lakehouse" } },
        { name: "Azure",                 lbl: { fr: "Cloud", en: "Cloud" } },
        { name: "PySpark",               lbl: { fr: "Big Data", en: "Big data" } },
        { name: "dbt",                   lbl: { fr: "Transformation", en: "Transformation" } },
        { name: "SQL",                   lbl: { fr: "Requêtes et modélisation", en: "Queries and modelling" } },
        { name: "Apache Airflow",        lbl: { fr: "Orchestration", en: "Orchestration" } },
        { name: "Fabric Data Factory",   lbl: { fr: "Orchestration", en: "Orchestration" } },
        { name: "PostgreSQL",            lbl: { fr: "Base de données", en: "Database" } },
        { name: "SQL Server",            lbl: { fr: "Base de données", en: "Database" } },
        { name: "Power BI",              lbl: { fr: "Visualisation", en: "Visualization" } },
        { name: "DAX",                   lbl: { fr: "Indicateurs Power BI", en: "Power BI metrics" } },
      ],
    },
    {
      icon: "tools",
      skills: [
        { name: "Python",                lbl: { fr: "Programmation", en: "Programming" } },
        { name: "Pandas",                lbl: { fr: "Traitement de données", en: "Data processing" } },
        { name: "TypeScript",            lbl: { fr: "Programmation", en: "Programming" } },
        { name: "Bash",                  lbl: { fr: "Scripts", en: "Scripting" } },
        { name: "NestJS",                lbl: { fr: "Back-end et API", en: "Back end and APIs" } },
        { name: "MongoDB",               lbl: { fr: "Base de données", en: "Database" } },
        { name: "Docker",                lbl: { fr: "Conteneurs", en: "Containers" } },
        { name: "Git",                   lbl: { fr: "Versions", en: "Version control" } },
        { name: "GitHub Actions",        lbl: { fr: "CI/CD", en: "CI/CD" } },
        { name: "Linux",                 lbl: { fr: "Système", en: "Operating system" } },
        { name: "pytest",                lbl: { fr: "Tests", en: "Testing" } },
        { name: "IoT",                   lbl: { fr: "Capteurs, temps réel", en: "Sensors, real time" } },
      ],
    },
  ],

  services: [
    { icon: "pipeline" },
    { icon: "analytics" },
    { icon: "architecture" },
    { icon: "cloud" },
  ],

  formations: [
    { date: "Sept 2024 – Sept 2026" },
    { date: "Sept 2022 – 2024" },
    { date: "Sept 2019 – Juil 2022" },
  ],

  experiences: [
    { company: "Orange Innovation",                       date: "Mars 2026 - Sept 2026\nCesson-Sévigné · On-site",      techs: ["Microsoft Fabric", "PySpark", "Data Factory", "Power BI"],          logo: "orange" },
    { company: "UxDev Fusion · Self-employed", date: "Déc 2024 - Juin 2026\nCotonou, Bénin · Remote",                techs: ["PostgreSQL", "MongoDB", "Docker", "Node"],             logo: "zap" },
    { company: "Free Green Energy",            date: "Févr 2024 - Juil 2024\nSfax, Tunisie · On-site",                 techs: ["Python", "MongoDB", "IoT"],                           logo: "leaf" },
    { company: "Freelance",                    date: "Oct 2022 - Juin 2024 · 1 an 9 mois\nGabès, Tunisie · Remote", techs: ["React", "TypeScript", "Node", "SQL"],                  logo: "briefcase" },
    { company: "Club IoT de l'ISIMG",          date: "Déc 2022 - Mai 2024 · 1 an 6 mois\nGabès, Tunisie · On-site", techs: ["HTML", "CSS", "JavaScript", "React"],                 logo: "grad" },
  ],

  testimonials: [
    { avatar: "/assets/avatar1.png" },
    { avatar: "/assets/avatar2.png" },
    { avatar: "/assets/avatar3.png" },
  ],

  // Same order as "projects.items" in the dictionaries. Each slug has a case study in data/caseStudies.ts.
  projects: [
    { slug: "dvf",            tags: ["Airflow", "dbt", "PostgreSQL", "Power BI"], thumb: "/assets/projects/dvf-market.webp",       w: 1920, h: 1080, tint: "#0E4F4A" },
    { slug: "claims",         tags: ["Databricks", "PySpark", "Delta Lake"],      thumb: "/assets/projects/claims-dashboard.webp", w: 1920, h: 946,  tint: "#1D3F66" },
    { slug: "ilvea",          tags: ["Power BI", "DAX", "Power Query"],           thumb: "/assets/projects/ilvea-accueil.webp",    w: 1920, h: 1080, tint: "#6B4418" },
    { slug: "data-warehouse", tags: ["SQL Server", "T-SQL", "ETL"],               thumb: "/assets/projects/dwh-architecture.webp", w: 1029, h: 651,  tint: "#3B3A78" },
  ],

  contact: {
    phone: "+33 773907920",
    email: "marcgnancadja4@gmail.com",
    address: "Île-de-France",
  },

  socials: [
    { icon: "linkedin", href: "https://www.linkedin.com/in/marc-philippe-gnancadja" },
    { icon: "github",   href: "https://github.com/Marc-Philippe-dev" },
  ],

  copyright: `Copyright ©${new Date().getFullYear()}`,
};
