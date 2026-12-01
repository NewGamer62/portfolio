import type { TimelineEntry } from '@/types/portfolio'

export const timelineEntries: TimelineEntry[] = [
  {
    id: 'stage-2027-search',
    period: 'Mars 2027 (Objectif)',
    title: 'Recherche de Stage de fin d’études (14 à 16 semaines)',
    organization: 'Fullstack, Backend / Architecture & Intégration IA',
    location: 'Hauts-de-France / Mobilité France',
    type: 'experience',
    summary:
      'Disponible à partir de mars 2027 pour un stage conventionné de fin de BUT 3 avec possibilité de poursuite en alternance ou CDI.',
    highlights: [
      'Capacité à concevoir une API typée de bout en bout, conteneuriser la stack et mettre en place les tests CI.',
      'Expérience concrète sur l’intégration de LLMs (Ollama, Mistral), serveurs MCP et architectures multi-bases.',
    ],
    stack: ['TypeScript', 'Vue 3', 'Node.js', 'Python', '.NET 10', 'Docker'],
  },
  {
    id: 'but-3-calais',
    period: '2024 - 2027',
    title: 'BUT Informatique (3ème année en cours, Grade Bac+2 validé)',
    organization: "IUT du Littoral Côte d'Opale - Site de Calais",
    location: 'Calais, France',
    type: 'formation',
    summary:
      "Parcours Réalisation d'Applications (Conception, Développement, Validation) axé sur l'ingénierie logicielle, les bases de données avancées et les architectures distribuées.",
    highlights: [
      'SAE majeures : NaturSQL (Text-to-SQL souverain sous Ollama + 203 tests), FootNow (microservices > 90% couverture), PixelHub (persistance polyglotte 4 moteurs).',
      'Méthodologie agile, revue de code, sécurité applicative et conformité RGPD.',
    ],
    stack: ['PostgreSQL', 'MongoDB', 'Redis', 'Neo4j', 'Docker', 'Kubernetes'],
  },
  {
    id: 'stage-but2-project206',
    period: 'Avril - Juin 2026',
    title: 'Développeur Fullstack SaaS (Stage BUT 2)',
    organization: 'Project206 SaaS',
    location: 'Calais / Distanciel',
    type: 'experience',
    summary:
      "Conception et livraison complète d'une plateforme SaaS de montage vidéo vertical automatisé par IA et workers FFmpeg.",
    highlights: [
      'Architecture monorepo Next.js 14 + worker Node.js/FFmpeg réduisant de 80% le temps de montage manuel.',
      'Intégration Whisper, Mistral AI, ElevenLabs, Google OAuth et paiements récurrents Stripe.',
    ],
    stack: ['Next.js 14', 'TypeScript', 'Node.js', 'FFmpeg', 'PostgreSQL', 'Stripe'],
  },
  {
    id: 'open-source-tooling-2026',
    period: '2026',
    title: 'Création d’outils développeurs & écosystème IA',
    organization: 'Projets Open-Source (NewGamer62)',
    location: 'GitHub',
    type: 'projet',
    summary:
      'Développement d’outils dédiés à la qualité de code, à l’automatisation et aux workflows d’agents IA.',
    highlights: [
      'Noa Cockpit MCP : serveur MCP modulaire TypeScript/Zod avec 11 outils et garde-fou anti-fuite PII.',
      'Repo-Doctor : auditeur CLI Git en Go pur (< 50 ms) avec modes CI/CD et export JSON.',
      'CV-as-Code : pipeline YAML -> Python -> Typst -> GitHub Actions générant des CV bilingues optimisés ATS.',
    ],
    stack: ['Go', 'TypeScript', 'MCP', 'Typst', 'Python', 'GitHub Actions'],
  },
]
