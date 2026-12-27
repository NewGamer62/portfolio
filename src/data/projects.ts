import type { ProjectItem } from '@/types/portfolio'

export const projects: ProjectItem[] = [
  {
    id: 'natursql',
    slug: 'natursql',
    title: 'NaturSQL',
    subtitle: 'Assistant IA souverain de traduction langage naturel vers SQL',
    category: 'ia',
    featured: true,
    year: '2026',
    context: 'SAE IA & Base de Données - BUT 3 Informatique (équipe de 4)',
    summary:
      "Application web permettant à des utilisateurs non-techniciens d'interroger des bases MariaDB en français naturel via un LLM local (Ollama), sans aucune fuite de données vers des API cloud tierces.",
    architecture:
      'Interface SPA Gradio connectée à un pipeline Python, un générateur de prompts injectant le schéma relationnel vers Ollama, un garde-fou SQL strict en lecture seule et MariaDB conteneurisée.',
    stack: ['Python 3.12', 'Ollama', 'MariaDB', 'Gradio', 'Docker', 'Pytest', 'MkDocs'],
    highlights: [
      'Compte MariaDB lecture seule (GRANT SELECT) avec blocage syntaxique des requêtes destructrices, LIMIT 50 automatique et timeout de 3 secondes.',
      'Conformité RGPD complète : consentement tracé, export JSON portabilité (Art. 20), suppression de compte et registre des traitements (Art. 30).',
      '203 tests unitaires et adversariaux validés sous pytest et documentation technique publiée sur GitHub Pages.',
    ],
    docsUrl: 'https://chtiaxel.github.io/appli_intelligente/',
  },
  {
    id: 'pixelhub',
    slug: 'pixelhub',
    title: 'PixelHub',
    subtitle: 'Plateforme gaming multi-paradigmes à persistance polyglotte',
    category: 'backend',
    featured: true,
    year: '2026',
    context: 'Module R5.A.10 Nouveaux paradigmes de bases de données - BUT 3',
    summary:
      'API .NET 10 orchestrant quatre moteurs de bases de données spécialisés (PostgreSQL, MongoDB, Redis, Neo4j) selon la nature de chaque donnée plutôt que de tout forcer dans un SGBD unique.',
    architecture:
      'Minimal API C# 13 avec inversion de dépendances (DIP), pattern Decorator (CachedGameCatalog) et Cache-Aside TTL 60s sur Redis devant MongoDB, orchestrée via Docker Compose.',
    stack: ['C# / .NET 10', 'PostgreSQL', 'MongoDB', 'Redis', 'Neo4j', 'EF Core', 'Docker Compose'],
    highlights: [
      'PostgreSQL (ACID) pour les comptes et transactions, MongoDB pour le catalogue polymorphe, Redis (Sorted Sets) pour les leaderboards et la présence, Neo4j pour le graphe social et les recommandations.',
      'Orchestration transactionnelle multi-moteurs dans ShopService avec dégradation gracieuse et endpoint de réconciliation /admin/resync.',
      'Optimisation MongoDB validée via explain (passage de COLLSCAN à IXSCAN) et validation stricte $jsonSchema.',
    ],
    repoUrl: 'https://github.com/NewGamer62/pixelhub-multi-database',
  },
  {
    id: 'devctl-mcp',
    slug: 'devctl-mcp',
    title: 'devctl-mcp',
    subtitle: 'Serveur Model Context Protocol modulaire pour agents IA',
    category: 'tooling',
    featured: true,
    year: '2026',
    context: 'Projet personnel - Outillage IA & Productivité développeur',
    summary:
      'Serveur local implémentant le standard ouvert MCP (JSON-RPC 2.0 via stdio) pour connecter des agents IA (Antigravity, Cursor, Claude Code) au système Windows, aux dépôts Git et à Obsidian.',
    architecture:
      'Serveur ESM Node.js 24 / TypeScript 5.7 basé sur @modelcontextprotocol/sdk avec 11 outils typés Zod répartis en 3 modules (Obsidian Brain, Système/Ports, Workflow & Privacy).',
    stack: ['TypeScript', 'Node.js 24', 'MCP SDK', 'Zod', 'Gray-matter', 'Git'],
    highlights: [
      'Bac à sable anti-traversal strict pour les lectures/écritures Obsidian et protection refusant de stopper les processus critiques Windows.',
      'Scanner anti-leak PII intégré (détection de chemins locaux, téléphones et secrets avant commit/push).',
      '27/27 tests unitaires natifs node:test passants en ~1,4s et validé à 100/100 par mon auditeur Git maison Repo-Doctor.',
    ],
    repoUrl: 'https://github.com/NewGamer62/devctl-mcp',
  },
  {
    id: 'repo-doctor',
    slug: 'repo-doctor',
    title: 'Repo-Doctor',
    subtitle: 'Auditeur CLI haute performance de santé et sécurité Git en Go',
    category: 'tooling',
    featured: true,
    year: '2026',
    context: 'Projet personnel - DevOps & Qualité logicielle',
    summary:
      "Utilitaire CLI compilé en binaire natif autonome (zéro dépendance externe) capable d'auditer l'hygiène, la sécurité et les conventions d'un dépôt Git local en moins de 50 ms.",
    architecture:
      'Architecture modulaire en Go 1.27+ (inspector Git mockable, 5 moteurs de règles pondérés, scorer 0-100 / grade A+ à F, reporters terminal ANSI et JSON).',
    stack: ['Go (Golang)', 'CLI', 'Git', 'CI/CD', 'Tests unitaires'],
    highlights: [
      'Audit sur 5 piliers : sécurité/secrets (30%), hygiène arbre/stashes (20%), Conventional Commits (20%), bloat (15%) et branches (15%).',
      'Respect natif du .gitignore via git ls-files pour éviter les faux positifs sur les environnements locaux.',
      'Modes --ci (--min-score) pour bloquer les pipelines non conformes et --json pour intégration par scripts ou agents IA.',
    ],
    repoUrl: 'https://github.com/NewGamer62/repo-doctor',
  },
  {
    id: 'project206-saas',
    slug: 'project206-saas',
    title: 'Project206 SaaS',
    subtitle: "Plateforme SaaS d'automatisation de montage vidéo vertical par IA",
    category: 'fullstack',
    featured: true,
    year: '2026',
    context: 'Stage de BUT 2 Informatique (Avril - Juin 2026) - Dépôt privé livré',
    summary:
      'Application SaaS commerciale transformant des flux bruts (facecam + gameplay) en vidéos 9:16 montées, sous-titrées et rythmées par IA, réduisant de 80% le temps de montage manuel.',
    architecture:
      'Monorepo découplé : frontend Next.js 14 (App Router, Tailwind CSS) et worker asynchrone Node.js + FFmpeg sur VPS, appuyés sur PostgreSQL, Google OAuth et Stripe.',
    stack: ['Next.js 14', 'TypeScript', 'Node.js', 'FFmpeg', 'PostgreSQL', 'Stripe', 'Docker'],
    highlights: [
      'Algorithme AutoCut fréquentiel pour supprimer automatiquement les silences selon un seuil dB configurable.',
      'Pipeline IA combinant Whisper (sous-titres), Mistral AI (traduction/scripts) et ElevenLabs / Edge-TTS (doublage).',
      'Gestion des abonnements récurrents et packs de crédits via Stripe, rétention médias RGPD à 30 jours.',
    ],
  },
  {
    id: 'footnow',
    slug: 'footnow',
    title: 'FootNow - Coupe du Monde 2026',
    subtitle: "Plateforme microservices conteneurisée d'analytics et pronostics",
    category: 'fullstack',
    featured: true,
    year: '2026',
    context: 'SAE Architecture distribuée - BUT Informatique',
    summary:
      'Plateforme fullstack conteneurisée dédiée à l’analyse des matchs et aux pronostics de la Coupe du Monde 2026, exposant une API REST typée et documentée.',
    architecture:
      'Architecture distribuée sous Docker Compose associant une API REST TypeScript/Express documentée en OpenAPI 3.0, PostgreSQL via Prisma ORM et une interface web dédiée.',
    stack: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Docker Compose', 'Vitest'],
    highlights: [
      'Documentation API interactive Swagger / OpenAPI 3.0 et migrations/seeds Prisma automatisés.',
      'Couverture de tests unitaires et d’intégration supérieure à 90% sous Vitest.',
      'Déploiement conteneurisé reproductible avec séparation stricte API, base de données et frontend.',
    ],
    repoUrl: 'https://github.com/NewGamer62/footnow-worldcup-predictor',
    liveUrl: 'https://sae-footnow-grp8.jrcan.dev',
  },
  {
    id: 'heat-trainer',
    slug: 'heat-trainer',
    title: 'HeatTrainer',
    subtitle: 'Application mobile de suivi musculaire et heatmap anatomique temps réel',
    category: 'mobile',
    featured: true,
    year: '2026',
    context: 'Projet personnel - Mobile & Biomécanique',
    summary:
      'Application mobile iOS/Android calculant la charge et la récupération musculaire pour générer une carte de chaleur corporelle interactive en temps réel.',
    architecture:
      'Client mobile React Native (Expo) avec rendu vectoriel SVG interactif connecté à une API Node.js sécurisée par JWT et une base PostgreSQL gérée avec Prisma ORM.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'SVG'],
    highlights: [
      'Modèle de calcul de fatigue et de surcompensation par groupe musculaire.',
      'Composant anatomique SVG interactif réagissant dynamiquement aux séances enregistrées.',
      'Persistance relationnelle sous PostgreSQL/Prisma et authentification JWT.',
    ],
    repoUrl: 'https://github.com/NewGamer62/HeatTrainer',
  },
  {
    id: 'astrophoto',
    slug: 'astrophoto',
    title: 'AstroPhoto FITS Processor',
    subtitle: "Traitement d'images astronomiques du ciel profond au format FITS",
    category: 'ia',
    featured: true,
    year: '2025',
    context: 'Projet académique - Traitement d’image scientifique',
    summary:
      'Logiciel Python dédié aux astrophotographes pour réduire le diamètre des étoiles sur des clichés FITS haute dynamique sans dégrader les nébuleuses environnantes.',
    architecture:
      'Pipeline matriciel float64 sous Python combinant Astropy (lecture FITS et DAOStarFinder), OpenCV (morphologie mathématique) et une interface Tkinter/Matplotlib.',
    stack: ['Python 3.12', 'Astropy', 'OpenCV', 'Photutils', 'NumPy', 'Tkinter', 'Matplotlib'],
    highlights: [
      'Détection stellaire gaussienne précise via DAOStarFinder et masques morphologiques sélectifs.',
      'Comparateur visuel direct (blink comparator) et affichage différentiel avant/après en temps réel.',
      'Pipeline CI GitHub Actions et validation rigoureuse sur données scientifiques FITS.',
    ],
    repoUrl: 'https://github.com/NewGamer62/astrophoto-fits-processor',
  },
  {
    id: 'supermarket-pathfinding',
    slug: 'supermarket-pathfinding',
    title: 'Éditeur de Magasin - Optimisation de trajet',
    subtitle: 'Modélisation spatiale 2D et calcul du plus court chemin en graphe pondéré',
    category: 'tooling',
    featured: false,
    year: '2025',
    context: 'SAE BUT Informatique S2 - Algorithmique & IHM Python',
    summary:
      "Suite logicielle MVC en PyQt5 permettant de dessiner le plan matriciel d'un magasin et de calculer l'itinéraire optimal de collecte d'une liste de courses.",
    architecture:
      'Architecture MVC stricte séparant l’éditeur 2D matriciel, la modélisation en graphe pondéré et les algorithmes de plus court chemin.',
    stack: ['Python', 'PyQt5', 'Architecture MVC', 'Théorie des graphes'],
    highlights: [
      'Édition interactive de rayons, caisses, obstacles et inventaire produit.',
      'Calcul automatique du chemin minimal entre points de collecte.',
    ],
    repoUrl: 'https://github.com/NewGamer62/supermarket-pathfinding-optimizer',
  },
  {
    id: 'sabre-olympique',
    slug: 'sabre-olympique',
    title: 'Sabre Olympique - Paris 2024',
    subtitle: "Site vitrine responsive sur l'escrime française aux JO 2024",
    category: 'frontend',
    featured: false,
    year: '2024',
    context: 'SAE Web BUT 1 - Agence web WSM',
    summary:
      'Site vitrine responsive consacré au sabre français pour les Jeux Olympiques de Paris 2024, conçu en méthode agile avec une attention particulière au CSS natif.',
    architecture:
      'HTML5 sémantique et CSS3 pur (Flexbox, CSS Grid, animations légères) déployé en production sans dépendance externe.',
    stack: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid', 'Responsive Design'],
    highlights: [
      'Mise en page adaptative desktop et mobile avec animations CSS légères.',
      'Travail collaboratif en méthodologie agile livré en production.',
    ],
    repoUrl: 'https://github.com/NewGamer62/sabre-olympique-paris2024',
    liveUrl: 'https://projets.jrcan.dev/sabre-olympique/',
  },
  {
    id: 'alto-messenger',
    slug: 'alto-messenger',
    title: 'Alto Messenger',
    subtitle: 'Messagerie mobile chiffrée de bout en bout (RSA) avec appairage QR code',
    category: 'mobile',
    featured: false,
    year: '2025',
    context: 'BUT Informatique S4 - Mobilité Android',
    summary:
      'Application mobile Flutter / Dart axée sur la confidentialité : chaque message est chiffré localement par clé asymétrique RSA-OAEP sans stockage de clé privée côté serveur.',
    architecture:
      'Architecture en couches (crypto, services, screens) utilisant PointyCastle pour RSA-OAEP, mobile_scanner pour l’appairage hors-bande par QR code et un relais HTTP avec mode simulation offline.',
    stack: ['Dart', 'Flutter', 'Chiffrement RSA', 'QR Code'],
    highlights: [
      'Appairage hors-bande par QR code empêchant les attaques Man-in-the-Middle passives.',
      'Mode démonstration offline avec écho cryptographique automatisé pour tester sans serveur externe.',
    ],
    repoUrl: 'https://github.com/NewGamer62/alto-messenger',
  },
  {
    id: 'cpp-erp-system',
    slug: 'cpp-erp-system',
    title: 'CPP-ERP-System',
    subtitle: 'Client multiplateforme connecté aux webservices CGI d’un ERP Wavesoft',
    category: 'fullstack',
    featured: false,
    year: '2025',
    context: 'Ressource R4-091 ERP - BUT Informatique S4',
    summary:
      'Passerelle et boutique interactive reliant une application multiplateforme (Windows, Web, Android) aux webservices CGI C++ d’un progiciel ERP Wavesoft / Polyèdre.',
    architecture:
      'Backend CGI Wavesoft (C++) exposant les flux JSON fournisseurs/articles consommés par un client Flutter/Dart structuré avec Provider (ChangeNotifier).',
    stack: ['C++', 'Flutter', 'Dart', 'Provider', 'REST API'],
    highlights: [
      'Sélection dynamique des fournisseurs et chargement temps réel du catalogue articles.',
      'Panier réactif géré via Provider avec calcul automatique du total TTC et zéro avertissement flutter analyze.',
    ],
    repoUrl: 'https://github.com/NewGamer62/cpp-erp-system',
  },
]
