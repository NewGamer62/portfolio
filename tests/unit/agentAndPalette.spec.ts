import { describe, expect, it } from 'vitest'
import { useAgentPanel } from '@/composables/useAgentPanel'
import { useCommandPalette } from '@/composables/useCommandPalette'
import { buildAgentReply, normalizeText } from '@/data/agent'

describe('normalizeText', () => {
  it('strips accents and lowercases query strings', () => {
    expect(normalizeText('Éditeur Présentation IA')).toBe('editeur presentation ia')
  })
})

describe('useCommandPalette', () => {
  it('filters files and projects case- and accent-insensitively', () => {
    const { filteredItems, setQuery } = useCommandPalette()

    expect(filteredItems.value.length).toBeGreaterThan(10)

    setQuery('éDITEUR')
    expect(filteredItems.value.some((item) => item.id === 'project:supermarket-pathfinding')).toBe(
      true,
    )

    setQuery('ollama')
    expect(filteredItems.value.some((item) => item.id === 'project:natursql')).toBe(true)
  })

  it('wraps selection cleanly when moving up or down', () => {
    const { selectedIndex, filteredItems, moveSelection } = useCommandPalette()
    const total = filteredItems.value.length

    moveSelection(-1)
    expect(selectedIndex.value).toBe(total - 1)

    moveSelection(1)
    expect(selectedIndex.value).toBe(0)
  })
})

describe('useAgentPanel & buildAgentReply', () => {
  it('answers deterministically for stage 2027, ollama, go and specific projects', () => {
    const stageReply = buildAgentReply('Disponibilité stage mars 2027 ?')
    expect(stageReply.content).toContain('mars 2027')
    expect(stageReply.actions?.some((a) => a.fileId === 'contact')).toBe(true)

    const ollamaReply = buildAgentReply('Projets Ollama ?')
    expect(ollamaReply.actions?.some((a) => a.fileId === 'project:natursql')).toBe(true)

    const goReply = buildAgentReply('Tu fais du Go ?')
    expect(goReply.actions?.some((a) => a.fileId === 'project:repo-doctor')).toBe(true)

    const mongoReply = buildAgentReply('Projets MongoDB ?')
    expect(mongoReply.actions?.some((a) => a.fileId === 'project:pixelhub')).toBe(true)
    expect(mongoReply.actions?.some((a) => a.fileId === 'project:repo-doctor')).toBe(false)

    const pixelHubReply = buildAgentReply('Parle moi de PixelHub')
    expect(pixelHubReply.content).toContain('PixelHub')
    expect(pixelHubReply.actions?.some((a) => a.fileId === 'project:pixelhub')).toBe(true)
  })

  it('appends user and assistant messages and resets on clear', () => {
    const { messages, ask, clear } = useAgentPanel()

    expect(messages.value).toHaveLength(1)
    ask('Quelle est sa stack ?')
    expect(messages.value).toHaveLength(3)
    expect(messages.value[1]?.role).toBe('user')
    expect(messages.value[2]?.role).toBe('assistant')

    clear()
    expect(messages.value).toHaveLength(1)
  })
})
