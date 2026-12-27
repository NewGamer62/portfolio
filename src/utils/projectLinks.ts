export type TextSegment =
  { type: 'text'; value: string } | { type: 'project'; label: string; slug: string }

interface ProjectAlias {
  label: string
  slug: string
}

const PROJECT_ALIASES: ProjectAlias[] = [
  { label: 'AstroPhoto FITS Processor', slug: 'astrophoto' },
  { label: 'Éditeur de Magasin', slug: 'supermarket-pathfinding' },
  { label: 'devctl-mcp', slug: 'devctl-mcp' },
  { label: 'Project206 SaaS', slug: 'project206-saas' },
  { label: 'Sabre Olympique', slug: 'sabre-olympique' },
  { label: 'Alto Messenger', slug: 'alto-messenger' },
  { label: 'CPP-ERP-System', slug: 'cpp-erp-system' },
  { label: 'Repo-Doctor', slug: 'repo-doctor' },
  { label: 'HeatTrainer', slug: 'heat-trainer' },
  { label: 'AstroPhoto', slug: 'astrophoto' },
  { label: 'NaturSQL', slug: 'natursql' },
  { label: 'PixelHub', slug: 'pixelhub' },
  { label: 'FootNow', slug: 'footnow' },
]

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const ALIAS_BY_LOWER = new Map<string, string>(
  PROJECT_ALIASES.map((entry) => [entry.label.toLowerCase(), entry.slug]),
)

const PROJECT_MENTION_REGEX = new RegExp(
  `(?<![\\p{L}\\p{N}_])(${PROJECT_ALIASES.map((a) => escapeRegex(a.label)).join('|')})(?![\\p{L}\\p{N}_])`,
  'gu',
)

/**
 * Splits text into plain text and clickable project-reference segments.
 */
export function tokenizeProjectMentions(text: string, excludeSlug?: string): TextSegment[] {
  if (!text) return []

  const segments: TextSegment[] = []
  let lastIndex = 0

  for (const match of text.matchAll(PROJECT_MENTION_REGEX)) {
    const label = match[0]
    const index = match.index ?? 0
    const slug = ALIAS_BY_LOWER.get(label.toLowerCase())

    if (!slug || slug === excludeSlug) {
      continue
    }

    if (index > lastIndex) {
      segments.push({ type: 'text', value: text.slice(lastIndex, index) })
    }

    segments.push({ type: 'project', label, slug })
    lastIndex = index + label.length
  }

  if (lastIndex < text.length) {
    segments.push({ type: 'text', value: text.slice(lastIndex) })
  }

  return segments
}
