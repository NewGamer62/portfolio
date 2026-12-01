import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { stackCategories } from '@/data/stack'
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

export function buildAgentReply(query: string): Omit<AgentMessage, 'id' | 'role'> {
  const q = normalizeText(query)

  const matchedProject = projects.find((project) => {
    const titleNorm = normalizeText(project.title)
    const slugNorm = normalizeText(project.slug)
    return (
      q.includes(slugNorm) ||
      q.includes(titleNorm) ||
      (slugNorm === 'project206-saas' && q.includes('project206')) ||
      (slugNorm === 'noa-cockpit-mcp' && q.includes('cockpit')) ||
      (slugNorm === 'supermarket-pathfinding' && q.includes('magasin'))
    )
  })

  if (matchedProject) {
    return {
      content: `${matchedProject.title} (${matchedProject.year}) : ${matchedProject.summary}`,
      highlights: matchedProject.highlights.slice(0, 2),
      actions: [
        { label: `Ouvrir ${matchedProject.slug}.md`, fileId: `project:${matchedProject.slug}` },
        ...(matchedProject.repoUrl
          ? [{ label: 'Voir sur GitHub', externalUrl: matchedProject.repoUrl }]
          : []),
      ],
    }
  }

  if (includesAny(q, ['stage', '2027', 'dispo', 'contact', 'mail', 'email', 'cv', 'recruter'])) {
    return {
      content: `${profile.name} recherche un ${profile.availability.toLowerCase()}. Basé à ${profile.location}, il est joignable directement par email (${profile.email}).`,
      highlights: [
        profile.education,
        'Expérience concrète livrée : stage BUT 2 sur Project206 SaaS (Next.js 14, worker FFmpeg, Stripe).',
      ],
      actions: [
        { label: 'Ouvrir contact.json', fileId: 'contact' },
        { label: 'Voir parcours.log', fileId: 'timeline' },
        { label: 'Télécharger le CV (PDF)', externalUrl: profile.cvPdfUrl },
      ],
    }
  }

  if (includesAny(q, ['ia', 'ollama', 'llm', 'mcp', 'sql', 'rag', 'agent'])) {
    return {
      content:
        'Côté IA et outillage agents, trois réalisations ressortent : NaturSQL (Text-to-SQL local souverain Ollama + MariaDB, 203 tests), Noa Cockpit MCP (serveur MCP 11 outils typés Zod) et Project206 SaaS (pipeline Whisper/Mistral/ElevenLabs).',
      actions: [
        { label: 'NaturSQL', fileId: 'project:natursql' },
        { label: 'Noa Cockpit MCP', fileId: 'project:noa-cockpit-mcp' },
        { label: 'Project206 SaaS', fileId: 'project:project206-saas' },
      ],
    }
  }

  if (includesAny(q, ['go', 'golang', 'cli', 'git', 'audit', 'doctor'])) {
    return {
      content:
        "Repo-Doctor est un auditeur CLI d'hygiène et de sécurité Git écrit en Go pur (0 dépendance externe), qui évalue un dépôt en moins de 50 ms sur 5 piliers pondérés avec modes --ci et --json.",
      actions: [{ label: 'Ouvrir repo-doctor.md', fileId: 'project:repo-doctor' }],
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
      content:
        'Sur le backend et la persistance, les projets phares sont PixelHub (.NET 10 Minimal API orchestrant PostgreSQL, MongoDB, Redis et Neo4j) et FootNow (API TypeScript/Express, Prisma, Docker Compose, > 90% couverture Vitest).',
      actions: [
        { label: 'PixelHub', fileId: 'project:pixelhub' },
        { label: 'FootNow', fileId: 'project:footnow' },
        { label: 'Voir stack.config.ts', fileId: 'stack' },
      ],
    }
  }

  if (includesAny(q, ['mobile', 'react native', 'expo', 'flutter', 'heatmap', 'muscu'])) {
    return {
      content:
        'En mobile, HeatTrainer (React Native / Expo, Node.js, PostgreSQL/Prisma) génère une heatmap anatomique SVG interactive de la fatigue musculaire en temps réel.',
      actions: [
        { label: 'Ouvrir heat-trainer.md', fileId: 'project:heat-trainer' },
        { label: 'Tous les projets', fileId: 'projects' },
      ],
    }
  }

  if (includesAny(q, ['stack', 'techno', 'competence', 'vue', 'typescript', 'python'])) {
    const summary = stackCategories.map((cat) => cat.title).join(', ')
    return {
      content: `La stack technique couvre 5 pôles : ${summary}. Coeur quotidien : TypeScript, Node.js 24, Python 3.12, Vue 3, Tailwind CSS, PostgreSQL et Docker.`,
      actions: [
        { label: 'Ouvrir stack.config.ts', fileId: 'stack' },
        { label: 'Explorer les projets', fileId: 'projects' },
      ],
    }
  }

  return {
    content: `${profile.name} (${profile.role}) est étudiant en BUT 3 Informatique à Calais. Il conçoit des APIs typées, des architectures multi-bases et des outils IA souverains, et vise un stage de fin d'études dès mars 2027.`,
    highlights: [
      '8 études de cas phares (IA Ollama, MCP, Go CLI, .NET 10 polyglotte, SaaS vidéo, mobile).',
      'Qualité et livraison : tests automatisés (Vitest / Pytest), Docker Compose et GitHub Actions.',
    ],
    actions: [
      { label: 'Voir README.md', fileId: 'overview' },
      { label: 'Explorer les 8 projets phares', fileId: 'projects' },
      { label: 'Contacter Noa', fileId: 'contact' },
    ],
  }
}
