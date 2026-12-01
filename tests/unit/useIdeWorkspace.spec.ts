import { describe, expect, it } from 'vitest'
import { resolveTab, useIdeWorkspace } from '@/composables/useIdeWorkspace'

describe('useIdeWorkspace', () => {
  it('opens overview README.md by default as non-closable tab', () => {
    const { openTabs, activeTabId } = useIdeWorkspace()

    expect(activeTabId.value).toBe('overview')
    expect(openTabs.value).toHaveLength(1)
    expect(openTabs.value[0]?.closable).toBe(false)
  })

  it('opens files without duplicating tabs and activates existing ones', () => {
    const { openTabs, activeTabId, openFile } = useIdeWorkspace()

    openFile('stack')
    openFile('project:natursql')
    openFile('stack')

    expect(openTabs.value.map((t) => t.id)).toEqual(['overview', 'stack', 'project:natursql'])
    expect(activeTabId.value).toBe('stack')
  })

  it('closes active tab and falls back to adjacent tab or overview', () => {
    const { openTabs, activeTabId, openFile, closeTab } = useIdeWorkspace()

    openFile('stack')
    openFile('contact')
    expect(activeTabId.value).toBe('contact')

    closeTab('contact')
    expect(activeTabId.value).toBe('stack')

    closeTab('stack')
    expect(activeTabId.value).toBe('overview')
    expect(openTabs.value).toHaveLength(1)

    closeTab('overview')
    expect(openTabs.value).toHaveLength(1)
  })

  it('sets tech filter when opening projects with filter', () => {
    const { activeTabId, selectedTechFilter, openProjectsWithFilter } = useIdeWorkspace()

    openProjectsWithFilter('Docker')
    expect(activeTabId.value).toBe('projects')
    expect(selectedTechFilter.value).toBe('Docker')
  })

  it('falls back to overview for unknown project slug', () => {
    const tab = resolveTab('project:does-not-exist')
    expect(tab.id).toBe('overview')
  })
})
