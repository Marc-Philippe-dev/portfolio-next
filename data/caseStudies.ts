export type CaseText = {
  title: string;
  kicker: string;
  intro: string;
  facts: { val: string; lbl: string }[];
  sections: { title: string; items: string[] }[];
  captions: string[];
  note?: string;
};

export type CaseStudy = {
  slug: string;
  tags: string[];
  images: { src: string; w: number; h: number }[];
  repo?: string;
  fr: CaseText;
  en: CaseText;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "dvf",
    tags: ["Python", "Airflow", "MinIO", "PostgreSQL", "dbt", "Docker", "Power BI"],
    images: [
      { src: "dvf-market", w: 1920, h: 1080 },
      { src: "dvf-budget", w: 1920, h: 1080 },
      { src: "dvf-places", w: 1920, h: 1080 },
      { src: "dvf-prices", w: 1920, h: 1080 },
      { src: "dvf-quality", w: 1920, h: 1080 },
    ],
    repo: "https://github.com/pena-daniel/dvf-analysis",
    fr: {
      title: "DVF Analytics : le marché immobilier français",
      kicker: "Pipeline de données et rapport Power BI",
      intro:
        "L'État publie toutes les ventes immobilières, mais le fichier brut est difficile à exploiter : une même vente peut occuper plusieurs lignes. Ce projet le transforme en rapport lisible, du téléchargement jusqu'à la question « que puis-je acheter avec mon budget ? ».",
      facts: [
        { val: "3,7 M", lbl: "lignes brutes traitées" },
        { val: "1,3 M", lbl: "de ventes modélisées" },
        { val: "97", lbl: "départements couverts" },
        { val: "× 12", lbl: "entre Paris et la Creuse, au m²" },
      ],
      sections: [
        {
          title: "La chaîne de données",
          items: [
            "Airflow orchestre l'extraction, le chargement et les transformations.",
            "Les fichiers bruts passent par MinIO, puis PostgreSQL ; tout tourne dans Docker.",
            "dbt nettoie, teste et construit deux tables de faits et leurs dimensions.",
          ],
        },
        {
          title: "Ce que les données montrent (2025)",
          items: [
            "Un appartement se vend 3 300 €/m², une maison 2 152 €/m² (médianes).",
            "200 000 € achètent 21 m² à Paris et 255 m² dans la Creuse.",
            "Juillet est le mois le plus actif, avec 10,7 % des ventes de l'année.",
          ],
        },
        {
          title: "Ce qui rend les chiffres fiables",
          items: [
            "Les prix reposent sur les ventes d'un seul logement, soit 59 % du total.",
            "La médiane évite que quelques ventes de luxe faussent le résultat.",
            "Une page du rapport explique les règles et les limites.",
          ],
        },
      ],
      captions: [
        "Vue d'ensemble du marché en 2025",
        "Surface accessible selon le budget choisi",
        "Prix médian au m² par département",
        "Prix par type de bien, par mois et par surface",
        "Ventes retenues, ventes écartées et règles de calcul",
      ],
      note: "Projet réalisé à deux, avec Josué Tsopte. Source : DVF, DGFiP (data.gouv.fr), année 2025, hors Alsace-Moselle et Mayotte.",
    },
    en: {
      title: "DVF Analytics: the French property market",
      kicker: "Data pipeline and Power BI report",
      intro:
        "France publishes every property sale, but the raw file is hard to use: a single sale can span several rows. This project turns it into a readable report, from download to the question “what can I buy with my budget?”.",
      facts: [
        { val: "3.7M", lbl: "raw rows processed" },
        { val: "1.3M", lbl: "sales modelled" },
        { val: "97", lbl: "departments covered" },
        { val: "× 12", lbl: "price gap per sqm, Paris vs Creuse" },
      ],
      sections: [
        {
          title: "The data pipeline",
          items: [
            "Airflow orchestrates extraction, loading and transformations.",
            "Raw files go through MinIO, then PostgreSQL; everything runs in Docker.",
            "dbt cleans, tests and builds two fact tables and their dimensions.",
          ],
        },
        {
          title: "What the data shows (2025)",
          items: [
            "Flats sell for €3,300 per sqm and houses for €2,152 (medians).",
            "€200,000 buys 21 sqm in Paris and 255 sqm in Creuse.",
            "July is the busiest month, with 10.7% of the year's sales.",
          ],
        },
        {
          title: "What makes the figures reliable",
          items: [
            "Prices rely on single-home sales, 59% of the total.",
            "Medians keep a few luxury sales from skewing the result.",
            "One report page explains the rules and the limits.",
          ],
        },
      ],
      captions: [
        "Market overview, 2025",
        "Affordable area for a chosen budget",
        "Median price per sqm by department",
        "Prices by property type, month and size",
        "Sales kept, sales excluded and calculation rules",
      ],
      note: "Built by two people, with Josué Tsopte. Source: DVF, DGFiP (data.gouv.fr), 2025, excluding Alsace-Moselle and Mayotte. The report is in French.",
    },
  },
  {
    slug: "claims",
    tags: ["Databricks", "PySpark", "Delta Lake", "Unity Catalog", "pytest", "GitHub Actions"],
    images: [
      { src: "claims-dashboard", w: 1920, h: 946 },
    ],
    repo: "https://github.com/Marc-Philippe-dev/claims-medallion-databricks",
    fr: {
      title: "Claims Medallion : fiabiliser les sinistres auto d'un assureur",
      kicker: "Pipeline Databricks déployé automatiquement",
      intro: "Une équipe sinistres veut savoir combien elle paie, si la pluie joue un rôle et quelles données elle doit écarter. Ce pipeline croise sinistres, contrats et météo, contrôle chaque ligne et alimente un tableau de bord.",
      facts: [
        { val: "3", lbl: "sources croisées" },
        { val: "8", lbl: "règles de qualité" },
        { val: "10", lbl: "tests unitaires avant déploiement" },
        { val: "5", lbl: "étapes orchestrées" },
      ],
      sections: [
        { title: "L'architecture", items: [
          "Bronze garde les fichiers tels qu'ils arrivent, grâce à Auto Loader.",
          "Silver type, dédoublonne et contrôle chaque ligne.",
          "Gold contient une table par question métier.",
        ] },
        { title: "La qualité des données", items: [
          "Les lignes invalides partent en quarantaine, avec le motif du rejet.",
          "699 lignes reçues : 3 doublons supprimés, 5 lignes isolées, 691 validées.",
          "Rien n'est effacé en silence : l'équipe peut voir et corriger.",
        ] },
        { title: "La mise en production", items: [
          "Un test en échec bloque le déploiement.",
          "Développement et production utilisent le même code, avec des données séparées.",
          "Le job et le tableau de bord sont décrits dans le code.",
        ] },
      ],
      captions: [
        "Tableau de bord Databricks : sinistres par mois et effet de la pluie",
      ],
      note: "Projet personnel. Les sinistres et les contrats sont simulés, avec des erreurs ajoutées volontairement ; la météo est réelle (Open-Meteo).",
    },
    en: {
      title: "Claims Medallion: reliable car-claims data for an insurer",
      kicker: "Databricks pipeline with automated deployment",
      intro: "A claims team wants to know what it pays, whether rain matters and which records to reject. This pipeline joins claims, policies and weather, checks every row and feeds a dashboard.",
      facts: [
        { val: "3", lbl: "sources joined" },
        { val: "8", lbl: "quality rules" },
        { val: "10", lbl: "unit tests before deployment" },
        { val: "5", lbl: "orchestrated steps" },
      ],
      sections: [
        { title: "The architecture", items: [
          "Bronze keeps files as received, using Auto Loader.",
          "Silver types, deduplicates and checks every row.",
          "Gold holds one table per business question.",
        ] },
        { title: "Data quality", items: [
          "Invalid rows go to quarantine with the reason for rejection.",
          "699 rows received: 3 duplicates removed, 5 rows isolated, 691 validated.",
          "Nothing is silently deleted: the team can see it and fix it.",
        ] },
        { title: "Going to production", items: [
          "A failing test blocks the deployment.",
          "Development and production share the same code, with separate data.",
          "The job and the dashboard are defined in code.",
        ] },
      ],
      captions: [
        "Databricks dashboard: claims per month and effect of rain",
      ],
      note: "Personal project. Claims and policies are simulated, with errors added on purpose; weather data is real (Open-Meteo).",
    },
  },
  {
    slug: "data-warehouse",
    tags: ["SQL Server", "T-SQL", "ETL", "Star schema"],
    images: [
      { src: "dwh-architecture", w: 1029, h: 651 },
      { src: "dwh-model", w: 958, h: 615 },
      { src: "dwh-flow", w: 991, h: 510 },
      { src: "dwh-integration", w: 1071, h: 645 },
    ],
    repo: "https://github.com/Marc-Philippe-dev/Sql-data-warehouse-project",
    fr: {
      title: "Data warehouse des ventes sur SQL Server",
      kicker: "Entrepôt de données CRM et ERP",
      intro: "Les ventes sont dans le CRM, une partie des informations clients et produits dans l'ERP. Cet entrepôt réunit les deux dans un modèle simple, prêt pour l'analyse.",
      facts: [
        { val: "2", lbl: "systèmes sources, CRM et ERP" },
        { val: "6", lbl: "fichiers intégrés" },
        { val: "60 398", lbl: "lignes de ventes" },
        { val: "3", lbl: "couches, de la donnée brute au modèle" },
      ],
      sections: [
        { title: "Le chargement", items: [
          "Des procédures T-SQL chargent les fichiers dans la couche Bronze.",
          "La couche Silver nettoie et harmonise les données.",
        ] },
        { title: "Le modèle", items: [
          "Une table de faits des ventes, reliée aux clients et aux produits.",
          "Les informations du CRM et de l'ERP y sont réunies.",
        ] },
        { title: "Les contrôles", items: [
          "Des scripts SQL vérifient la qualité des couches Silver et Gold.",
          "Un catalogue décrit les tables du modèle final.",
        ] },
      ],
      captions: [
        "Architecture de l'entrepôt",
        "Modèle en étoile de la couche Gold",
        "Chemin des données, des sources au modèle",
        "Liens entre les tables du CRM et de l'ERP",
      ],
      note: "Projet d'apprentissage, réalisé en suivant la méthode et le cours de Data With Baraa.",
    },
    en: {
      title: "Sales data warehouse on SQL Server",
      kicker: "CRM and ERP data warehouse",
      intro: "Sales live in the CRM, while part of the customer and product information sits in the ERP. This warehouse brings both into one simple model, ready for analysis.",
      facts: [
        { val: "2", lbl: "source systems, CRM and ERP" },
        { val: "6", lbl: "files integrated" },
        { val: "60,398", lbl: "sales rows" },
        { val: "3", lbl: "layers, from raw data to model" },
      ],
      sections: [
        { title: "Loading", items: [
          "T-SQL procedures load the files into the Bronze layer.",
          "The Silver layer cleans and standardises the data.",
        ] },
        { title: "The model", items: [
          "One sales fact table, linked to customers and products.",
          "It combines information from the CRM and the ERP.",
        ] },
        { title: "The checks", items: [
          "SQL scripts check the quality of the Silver and Gold layers.",
          "A catalogue describes the tables of the final model.",
        ] },
      ],
      captions: [
        "Warehouse architecture",
        "Star schema of the Gold layer",
        "Data path from sources to model",
        "How CRM and ERP tables relate",
      ],
      note: "Learning project, built following the method and course by Data With Baraa.",
    },
  },
  {
    slug: "ilvea",
    tags: ["Power BI", "DAX", "Power Query", "Python"],
    images: [
      { src: "ilvea-accueil", w: 1920, h: 1080 },
      { src: "ilvea-actions", w: 1920, h: 1080 },
      { src: "ilvea-produits", w: 1920, h: 1080 },
      { src: "ilvea-clients", w: 1920, h: 1080 },
      { src: "ilvea-stocks", w: 1920, h: 1080 },
    ],
    fr: {
      title: "ILVEA : piloter les ventes et les marges d'un distributeur",
      kicker: "Démo Power BI",
      intro:
        "Un distributeur voit son chiffre d'affaires monter, mais sa marge baisse. Cette démo part de l'export de sa gestion commerciale, le nettoie, puis montre où part l'argent et quoi faire en premier.",
      facts: [
        { val: "59 802", lbl: "lignes de ventes nettoyées" },
        { val: "134", lbl: "mesures DAX" },
        { val: "5", lbl: "pages, de l'alerte à l'action" },
        { val: "≈ 75 k€", lbl: "de marge récupérable par an (démo)" },
      ],
      sections: [
        {
          title: "Le point de départ",
          items: [
            "Un export Excel avec 238 doublons et deux formats de dates.",
            "Des prix enregistrés en texte et des commerciaux écrits de trois façons.",
            "Un nettoyage automatique dans Power Query, rejoué à chaque actualisation.",
          ],
        },
        {
          title: "Ce que le rapport révèle",
          items: [
            "Le chiffre d'affaires gagne 5,5 %, mais le taux de marge perd 1,1 point.",
            "6 produits se vendent sous leur coût depuis une hausse fournisseur.",
            "56 clients sur 300 font 70 % de la marge.",
          ],
        },
        {
          title: "Du constat à l'action",
          items: [
            "Quatre actions classées, chacune avec un enjeu estimé en euros.",
            "Des hypothèses visibles et modifiables dans les mesures.",
            "Des textes qui se recalculent avec les données.",
          ],
        },
      ],
      captions: [
        "Vue d'ensemble et constats automatiques",
        "Plan d'action chiffré",
        "Produits vendus sous leur coût",
        "Concentration de la marge par client",
        "Stock dormant",
      ],
      note: "Démo construite sur un distributeur type, avec des données simulées. Ce n'est pas un client réel.",
    },
    en: {
      title: "ILVEA: steering a distributor's sales and margins",
      kicker: "Power BI demo",
      intro:
        "A distributor's revenue is growing while its margin shrinks. This demo starts from its sales software export, cleans it, then shows where the money goes and what to do first.",
      facts: [
        { val: "59,802", lbl: "sales rows cleaned" },
        { val: "134", lbl: "DAX measures" },
        { val: "5", lbl: "pages, from alert to action" },
        { val: "≈ €75k", lbl: "recoverable margin per year (demo)" },
      ],
      sections: [
        {
          title: "The starting point",
          items: [
            "An Excel export with 238 duplicates and two date formats.",
            "Prices stored as text and sales reps spelled three ways.",
            "Automatic cleaning in Power Query, replayed at each refresh.",
          ],
        },
        {
          title: "What the report reveals",
          items: [
            "Revenue is up 5.5%, but the margin rate is down 1.1 points.",
            "6 products have sold below cost since a supplier price rise.",
            "56 customers out of 300 bring in 70% of the margin.",
          ],
        },
        {
          title: "From finding to action",
          items: [
            "Four ranked actions, each with an estimated value in euros.",
            "Visible assumptions that can be changed in the measures.",
            "Written findings that recalculate with the data.",
          ],
        },
      ],
      captions: [
        "Overview and automatic findings",
        "Costed action plan",
        "Products sold below cost",
        "Margin concentration by customer",
        "Dormant stock",
      ],
      note: "Demo built on a typical distributor with simulated data. This is not a real client. The report is in French.",
    },
  },
];

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
