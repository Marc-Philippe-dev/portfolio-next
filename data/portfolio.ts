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

  skillsCategories: [
    {
      icon: "database",
      skills: [
        { name: "Microsoft Fabric",   lbl: "Lakehouse" },
        { name: "Databricks",         lbl: "Lakehouse" },
        { name: "Python",             lbl: "Programmation" },
        { name: "SQL",                lbl: "Base de données" },
        { name: "Apache Airflow",     lbl: "Orchestration" },
        { name: "Apache Spark",       lbl: "Big Data" },
        { name: "dbt",                lbl: "Transformation" },
        { name: "Apache Kafka",       lbl: "Streaming" },
        { name: "PostgreSQL",         lbl: "Base de données" },
        { name: "Snowflake",          lbl: "Data Warehouse" },
        { name: "BigQuery",           lbl: "Data Warehouse" },
        { name: "Pandas",             lbl: "Data Processing" },
        { name: "Power BI",           lbl: "Visualisation" },
        { name: "Great Expectations", lbl: "Data Quality" },
      ],
    },
    {
      icon: "tools",
      skills: [
        { name: "Docker",         lbl: "DevOps" },
        { name: "Kubernetes",     lbl: "DevOps" },
        { name: "AWS",            lbl: "Cloud" },
        { name: "Azure",          lbl: "Cloud" },
        { name: "Terraform",      lbl: "Infrastructure" },
        { name: "Git",            lbl: "Versioning" },
        { name: "GitHub Actions", lbl: "CI/CD" },
        { name: "FastAPI",        lbl: "Backend" },
        { name: "React",          lbl: "Frontend" },
        { name: "TypeScript",     lbl: "Programmation" },
        { name: "Node.js",        lbl: "Backend" },
        { name: "Jupyter",        lbl: "Notebooks" },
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

  projects: {
    engineering: [
      { tags: ["Airflow", "dbt", "PostgreSQL", "Power BI"], thumb: "/assets/projects/dvf-market.webp", link: "/projects/dvf" },
      { tags: ["Databricks", "PySpark", "Delta Lake"], thumb: "/assets/projects/claims-dashboard.webp", link: "/projects/claims" },
      { tags: ["SQL", "T-SQL", "SQL Server"],            thumb: "/assets/Data_warehouse_data_architecture.png", link: "/projects/data-warehouse" },
      { tags: ["Python", "Neo4j", "Sqlite", "SQL"],              thumb: "/assets/neo4j-RDBMS.png", link: "#" },
      { tags: ["AWS", "Glue", "Athena", "Terraform"],              thumb: "/assets/AWS.jpeg", link: "#" },
      { tags: ["dbt", "SQL", "Great Expectations", "GitHub CI"],   thumb: "/assets/proj5.png", link: "#" },
    ],
    analytics: [
      { tags: ["Power BI", "DAX", "Power Query"], thumb: "/assets/projects/ilvea-accueil.webp", link: "/projects/ilvea" },
      { tags: ["Power BI", "SQL"],                thumb: null, icon: "chart",   link: "#" }
    ],
  },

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
