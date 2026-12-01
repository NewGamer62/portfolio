import type { StackCategory } from '@/types/portfolio'

export const stackCategories: StackCategory[] = [
  {
    id: 'backend',
    title: 'Backend & Langages',
    description: 'APIs typées, outillage système bas niveau et scripts d’automatisation.',
    items: [
      {
        name: 'TypeScript / Node.js 24',
        level: 'Quotidien',
        usage: 'APIs Express/Fastify, serveurs MCP, workers',
      },
      {
        name: 'Python 3.12',
        level: 'Quotidien',
        usage: 'IA locale, traitement d’images, CLI & scripts',
      },
      {
        name: 'C# / .NET 10',
        level: 'Avancé',
        usage: 'Minimal APIs, EF Core, architectures multi-bases',
      },
      {
        name: 'Go (Golang)',
        level: 'Avancé',
        usage: 'Outillage CLI autonome, audit Git haute performance',
      },
      {
        name: 'Dart / C / C++',
        level: 'Intermédiaire',
        usage: 'Mobile Flutter, algorithmique système bas niveau',
      },
    ],
  },
  {
    id: 'databases',
    title: 'Persistance & Données',
    description: 'Modélisation relationnelle stricte et architectures NoSQL polyglottes.',
    items: [
      { name: 'PostgreSQL', level: 'Quotidien', usage: 'Transactions ACID, Prisma ORM, EF Core' },
      {
        name: 'MariaDB / MySQL',
        level: 'Avancé',
        usage: 'Isolation lecture seule, schémas pédagogiques',
      },
      {
        name: 'MongoDB',
        level: 'Avancé',
        usage: 'Catalogues polymorphes, pipelines d’agrégation, $jsonSchema',
      },
      {
        name: 'Redis',
        level: 'Avancé',
        usage: 'Cache-Aside, Sorted Sets (leaderboards), présence',
      },
      {
        name: 'Neo4j',
        level: 'Intermédiaire',
        usage: 'Graphes sociaux et moteurs de recommandation Cypher',
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & Mobile',
    description: 'Interfaces réactives, accessibles et applications cross-platform.',
    items: [
      {
        name: 'Vue 3 (Composition API)',
        level: 'Quotidien',
        usage: 'SPA TypeScript, gestion d’état réactive, Vite',
      },
      {
        name: 'Tailwind CSS v4',
        level: 'Quotidien',
        usage: 'Design systems sombres, layouts responsives',
      },
      {
        name: 'Next.js 14 / React',
        level: 'Avancé',
        usage: 'Applications SaaS App Router, dashboards',
      },
      {
        name: 'React Native (Expo)',
        level: 'Avancé',
        usage: 'Apps mobiles avec graphiques SVG dynamiques',
      },
      {
        name: 'Flutter',
        level: 'Avancé',
        usage: 'Clients multiplateformes Windows/Android, Riverpod',
      },
    ],
  },
  {
    id: 'ai',
    title: 'IA & Traitement de Données',
    description: 'Intégration de modèles souverains locaux, agents MCP et vision scientifique.',
    items: [
      {
        name: 'Ollama (LLMs locaux)',
        level: 'Avancé',
        usage: 'Inférence locale souveraine et Text-to-SQL sécurisé',
      },
      {
        name: 'Model Context Protocol (MCP)',
        level: 'Avancé',
        usage: 'Serveurs stdio typés Zod pour agents IA',
      },
      {
        name: 'OpenCV / Astropy',
        level: 'Avancé',
        usage: 'Morphologie mathématique et imagerie FITS float64',
      },
      {
        name: 'Whisper / Mistral API / FFmpeg',
        level: 'Avancé',
        usage: 'Pipeline vidéo automatisé et transcription',
      },
      { name: 'Gradio', level: 'Intermédiaire', usage: 'Prototypage rapide d’interfaces IA' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps, Qualité & Tooling',
    description: 'Conteneurisation, pipelines automatisés, tests et documentation vivante.',
    items: [
      {
        name: 'Docker & Docker Compose',
        level: 'Quotidien',
        usage: 'Stacks multi-services isolées et reproductibles',
      },
      {
        name: 'Git & GitHub Actions',
        level: 'Quotidien',
        usage: 'CI/CD, GitHub Pages, releases automatisées',
      },
      {
        name: 'Vitest & Pytest',
        level: 'Quotidien',
        usage: 'Tests unitaires, intégration et adversariaux',
      },
      {
        name: 'Kubernetes (Minikube)',
        level: 'Intermédiaire',
        usage: 'Déploiement multi-tiers Nginx/App/BDD',
      },
      {
        name: 'Typst & MkDocs Material',
        level: 'Avancé',
        usage: 'CV-as-Code ATS-compliant et docs versionnées',
      },
    ],
  },
]
