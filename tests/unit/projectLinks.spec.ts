import { describe, expect, it } from 'vitest'
import { tokenizeProjectMentions } from '@/utils/projectLinks'

describe('tokenizeProjectMentions', () => {
  it('splits text with a single project mention into text and project segments', () => {
    const segments = tokenizeProjectMentions(
      'Validé à 100/100 par mon auditeur Git maison Repo-Doctor.',
    )

    expect(segments).toEqual([
      { type: 'text', value: 'Validé à 100/100 par mon auditeur Git maison ' },
      { type: 'project', label: 'Repo-Doctor', slug: 'repo-doctor' },
      { type: 'text', value: '.' },
    ])
  })

  it('handles multiple project mentions including accented names', () => {
    const segments = tokenizeProjectMentions(
      'SAE majeures : NaturSQL, FootNow, PixelHub et Éditeur de Magasin.',
    )

    expect(segments.filter((s) => s.type === 'project')).toEqual([
      { type: 'project', label: 'NaturSQL', slug: 'natursql' },
      { type: 'project', label: 'FootNow', slug: 'footnow' },
      { type: 'project', label: 'PixelHub', slug: 'pixelhub' },
      { type: 'project', label: 'Éditeur de Magasin', slug: 'supermarket-pathfinding' },
    ])
  })

  it('skips self-references matching excludeSlug', () => {
    const segments = tokenizeProjectMentions(
      'Repo-Doctor audite le code et coopère avec Noa Cockpit MCP.',
      'repo-doctor',
    )

    expect(segments.filter((s) => s.type === 'project')).toEqual([
      { type: 'project', label: 'Noa Cockpit MCP', slug: 'noa-cockpit-mcp' },
    ])
  })

  it('returns single plain text segment when no project is matched', () => {
    expect(tokenizeProjectMentions('Aucun projet cité ici.')).toEqual([
      { type: 'text', value: 'Aucun projet cité ici.' },
    ])
  })
})
