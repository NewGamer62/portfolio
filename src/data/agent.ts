import type { Locale } from '@/composables/useLocale'
import { getProfile, getProjects, getStackCategories } from '@/data/localized'
import type { AgentMessage, AgentPromptPreset } from '@/types/ide'

export const AGENT_PRESETS: AgentPromptPreset[] = [
  {
    id: 'profile-30s',
    label: 'Profil en 30s',
    prompt: 'Résume le profil de Noa en 30 secondes',
  },
  {
    id: 'ai-backend',
    label: 'Projets IA & Backend',
    prompt: 'Quels sont ses projets IA, MCP et Backend ?',
  },
  {
    id: 'stack',
    label: 'Stack technique',
    prompt: 'Quelle est sa stack technique principale ?',
  },
  {
    id: 'stage-2027',
    label: 'Stage Mars 2027',
    prompt: 'Quelles sont ses disponibilités pour un stage en 2027 ?',
  },
]

const AGENT_PRESETS_EN: AgentPromptPreset[] = [
  {
    id: 'profile-30s',
    label: '30s Overview',
    prompt: "Summarize Noa's profile in 30 seconds",
  },
  {
    id: 'ai-backend',
    label: 'AI & Backend',
    prompt: 'What are his flagship AI, MCP and Backend projects?',
  },
  {
    id: 'stack',
    label: 'Tech Stack',
    prompt: 'What is his core technical stack?',
  },
  {
    id: 'stage-2027',
    label: 'March 2027 Internship',
    prompt: 'What is his availability for a 2027 internship?',
  },
]

export const WELCOME_MESSAGE: AgentMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Assistant local prêt (100% déterministe, sans appel API externe). Pose une question ou utilise un raccourci ci-dessous pour explorer le profil, la stack ou les études de cas.',
  actions: [
    { label: 'Ouvrir les projets', fileId: 'projects' },
    { label: 'Voir le contact', fileId: 'contact' },
  ],
}

const WELCOME_MESSAGE_EN: AgentMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Local assistant ready (100% deterministic, zero external API calls). Ask a question or pick a shortcut below to explore the profile, stack or case studies.',
  actions: [
    { label: 'Open projects', fileId: 'projects' },
    { label: 'View contact', fileId: 'contact' },
  ],
}

export function getAgentPresets(locale: Locale): AgentPromptPreset[] {
  return locale === 'en' ? AGENT_PRESETS_EN : AGENT_PRESETS
}

export function getWelcomeMessage(locale: Locale): AgentMessage {
  return locale === 'en' ? WELCOME_MESSAGE_EN : WELCOME_MESSAGE
}

export function normalizeText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

function includesAny(haystack: string, needles: string[]): boolean {
  return needles.some((needle) => haystack.includes(needle))
}

export function buildAgentReply(
  query: string,
  locale: Locale = 'fr',
): Omit<AgentMessage, 'id' | 'role'> {
  const isEn = locale === 'en'
  const profile = getProfile(locale)
  const projects = getProjects(locale)
  const stackCategories = getStackCategories(locale)
  const q = normalizeText(query)

  const matchedProject = projects.find((project) => {
    const titleNorm = normalizeText(project.title)
    const slugNorm = normalizeText(project.slug)
    return (
      q.includes(slugNorm) ||
      q.includes(titleNorm) ||
      (slugNorm === 'project206-saas' && q.includes('project206')) ||
      (slugNorm === 'noa-cockpit-mcp' && q.includes('cockpit')) ||
      (slugNorm === 'supermarket-pathfinding' && (q.includes('magasin') || q.includes('store')))
    )
  })

  if (matchedProject) {
    return {
      content: `${matchedProject.title} (${matchedProject.year}): ${matchedProject.summary}`,
      highlights: matchedProject.highlights.slice(0, 2),
      actions: [
        {
          label: isEn ? `Open ${matchedProject.slug}.md` : `Ouvrir ${matchedProject.slug}.md`,
          fileId: `project:${matchedProject.slug}`,
        },
        ...(matchedProject.repoUrl
          ? [
              {
                label: isEn ? 'View on GitHub' : 'Voir sur GitHub',
                externalUrl: matchedProject.repoUrl,
              },
            ]
          : []),
      ],
    }
  }

  if (
    includesAny(q, [
      'stage',
      'internship',
      '2027',
      'dispo',
      'availability',
      'contact',
      'mail',
      'email',
      'cv',
      'resume',
      'recruter',
      'hire',
    ])
  ) {
    return {
      content: isEn
        ? `${profile.name} is looking for a ${profile.availability.toLowerCase()}. Based in ${profile.location}, reachable directly at ${profile.email}.`
        : `${profile.name} recherche un ${profile.availability.toLowerCase()}. Basé à ${profile.location}, il est joignable directement par email (${profile.email}).`,
      highlights: [
        profile.education,
        isEn
          ? 'Proven delivery: Year 2 internship on Project206 SaaS (Next.js 14, FFmpeg worker, Stripe).'
          : 'Expérience concrète livrée : stage BUT 2 sur Project206 SaaS (Next.js 14, worker FFmpeg, Stripe).',
      ],
      actions: [
        { label: isEn ? 'Open contact.json' : 'Ouvrir contact.json', fileId: 'contact' },
        { label: isEn ? 'View parcours.log' : 'Voir parcours.log', fileId: 'timeline' },
        {
          label: isEn ? 'Download Resume (PDF)' : 'Télécharger le CV (PDF)',
          externalUrl: profile.cvPdfUrl,
        },
      ],
    }
  }

  if (/\b(ia|ai)\b/.test(q) || includesAny(q, ['ollama', 'llm', 'mcp', 'sql', 'rag', 'agent'])) {
    return {
      content: isEn
        ? 'For AI and agent tooling, three projects stand out: NaturSQL (sovereign local Ollama Text-to-SQL + MariaDB, 203 tests), Noa Cockpit MCP (11 Zod-typed MCP tools) and Project206 SaaS (Whisper/Mistral/ElevenLabs pipeline).'
        : 'Côté IA et outillage agents, trois réalisations ressortent : NaturSQL (Text-to-SQL local souverain Ollama + MariaDB, 203 tests), Noa Cockpit MCP (serveur MCP 11 outils typés Zod) et Project206 SaaS (pipeline Whisper/Mistral/ElevenLabs).',
      actions: [
        { label: 'NaturSQL', fileId: 'project:natursql' },
        { label: 'Noa Cockpit MCP', fileId: 'project:noa-cockpit-mcp' },
        { label: 'Project206 SaaS', fileId: 'project:project206-saas' },
      ],
    }
  }

  if (includesAny(q, ['go', 'golang', 'cli', 'git', 'audit', 'doctor'])) {
    return {
      content: isEn
        ? 'Repo-Doctor is a pure-Go Git hygiene and security CLI auditor (zero external dependencies) that scores any local repo in under 50 ms across 5 weighted pillars with --ci and --json modes.'
        : "Repo-Doctor est un auditeur CLI d'hygiène et de sécurité Git écrit en Go pur (0 dépendance externe), qui évalue un dépôt en moins de 50 ms sur 5 piliers pondérés avec modes --ci et --json.",
      actions: [
        {
          label: isEn ? 'Open repo-doctor.md' : 'Ouvrir repo-doctor.md',
          fileId: 'project:repo-doctor',
        },
      ],
    }
  }

  if (
    includesAny(q, [
      'backend',
      '.net',
      'dotnet',
      'c#',
      'csharp',
      'docker',
      'postgres',
      'mongo',
      'redis',
      'neo4j',
      'microservices',
    ])
  ) {
    return {
      content: isEn
        ? 'On backend and persistence, flagship projects are PixelHub (.NET 10 Minimal API orchestrating PostgreSQL, MongoDB, Redis and Neo4j) and FootNow (TypeScript/Express API, Prisma, Docker Compose, > 90% Vitest coverage).'
        : 'Sur le backend et la persistance, les projets phares sont PixelHub (.NET 10 Minimal API orchestrant PostgreSQL, MongoDB, Redis et Neo4j) et FootNow (API TypeScript/Express, Prisma, Docker Compose, > 90% couverture Vitest).',
      actions: [
        { label: 'PixelHub', fileId: 'project:pixelhub' },
        { label: 'FootNow', fileId: 'project:footnow' },
        { label: isEn ? 'View stack.config.ts' : 'Voir stack.config.ts', fileId: 'stack' },
      ],
    }
  }

  if (
    includesAny(q, ['mobile', 'react native', 'expo', 'flutter', 'heatmap', 'muscu', 'workout'])
  ) {
    return {
      content: isEn
        ? 'On mobile, HeatTrainer (React Native / Expo, Node.js, PostgreSQL/Prisma) generates a real-time interactive anatomical SVG muscle fatigue heatmap.'
        : 'En mobile, HeatTrainer (React Native / Expo, Node.js, PostgreSQL/Prisma) génère une heatmap anatomique SVG interactive de la fatigue musculaire en temps réel.',
      actions: [
        {
          label: isEn ? 'Open heat-trainer.md' : 'Ouvrir heat-trainer.md',
          fileId: 'project:heat-trainer',
        },
        { label: isEn ? 'All projects' : 'Tous les projets', fileId: 'projects' },
      ],
    }
  }

  if (includesAny(q, ['stack', 'techno', 'competence', 'skill', 'vue', 'typescript', 'python'])) {
    const summary = stackCategories.map((cat) => cat.title).join(', ')
    return {
      content: isEn
        ? `The tech stack spans 5 areas: ${summary}. Daily core: TypeScript, Node.js 24, Python 3.12, Vue 3, Tailwind CSS, PostgreSQL and Docker.`
        : `La stack technique couvre 5 pôles : ${summary}. Coeur quotidien : TypeScript, Node.js 24, Python 3.12, Vue 3, Tailwind CSS, PostgreSQL et Docker.`,
      actions: [
        { label: isEn ? 'Open stack.config.ts' : 'Ouvrir stack.config.ts', fileId: 'stack' },
        { label: isEn ? 'Explore projects' : 'Explorer les projets', fileId: 'projects' },
      ],
    }
  }

  return {
    content: isEn
      ? `${profile.name} (${profile.role}) is a Year 3 Computer Science student in Calais, France. He builds typed APIs, polyglot architectures and sovereign AI tools, targeting a final-year internship starting March 2027.`
      : `${profile.name} (${profile.role}) est étudiant en BUT 3 Informatique à Calais. Il conçoit des APIs typées, des architectures multi-bases et des outils IA souverains, et vise un stage de fin d'études dès mars 2027.`,
    highlights: isEn
      ? [
          '8 flagship case studies (Ollama AI, MCP, Go CLI, .NET 10 polyglot, video SaaS, mobile).',
          'Quality & delivery: automated tests (Vitest / Pytest), Docker Compose and GitHub Actions.',
        ]
      : [
          '8 études de cas phares (IA Ollama, MCP, Go CLI, .NET 10 polyglotte, SaaS vidéo, mobile).',
          'Qualité et livraison : tests automatisés (Vitest / Pytest), Docker Compose et GitHub Actions.',
        ],
    actions: [
      { label: isEn ? 'View README.md' : 'Voir README.md', fileId: 'overview' },
      {
        label: isEn ? 'Explore 8 flagship projects' : 'Explorer les 8 projets phares',
        fileId: 'projects',
      },
      { label: isEn ? 'Contact Noa' : 'Contacter Noa', fileId: 'contact' },
    ],
  }
}
