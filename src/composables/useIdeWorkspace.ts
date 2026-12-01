import { computed, ref } from 'vue'
import { projects } from '@/data/projects'
import type { IdeFileId, IdeFileNode, IdeTab } from '@/types/ide'

export const FILE_TREE: IdeFileNode[] = [
  {
    id: 'overview',
    label: 'README.md',
    path: 'portfolio/README.md',
    icon: 'markdown',
  },
  {
    id: 'projects',
    label: 'projects',
    path: 'portfolio/projects',
    icon: 'folder',
    children: [
      {
        id: 'projects',
        label: 'index.md',
        path: 'portfolio/projects/index.md',
        icon: 'markdown',
      },
      ...projects.map<IdeFileNode>((project) => ({
        id: `project:${project.slug}`,
        label: `${project.slug}.md`,
        path: `portfolio/projects/${project.slug}.md`,
        icon: 'file',
      })),
    ],
  },
  {
    id: 'stack',
    label: 'stack.config.ts',
    path: 'portfolio/stack.config.ts',
    icon: 'typescript',
  },
  {
    id: 'timeline',
    label: 'parcours.log',
    path: 'portfolio/parcours.log',
    icon: 'log',
  },
  {
    id: 'contact',
    label: 'contact.json',
    path: 'portfolio/contact.json',
    icon: 'json',
  },
]

const STATIC_TABS: Record<'overview' | 'projects' | 'stack' | 'timeline' | 'contact', IdeTab> = {
  overview: {
    id: 'overview',
    label: 'README.md',
    path: 'portfolio/README.md',
    closable: false,
  },
  projects: {
    id: 'projects',
    label: 'projects/index.md',
    path: 'portfolio/projects/index.md',
    closable: true,
  },
  stack: {
    id: 'stack',
    label: 'stack.config.ts',
    path: 'portfolio/stack.config.ts',
    closable: true,
  },
  timeline: {
    id: 'timeline',
    label: 'parcours.log',
    path: 'portfolio/parcours.log',
    closable: true,
  },
  contact: {
    id: 'contact',
    label: 'contact.json',
    path: 'portfolio/contact.json',
    closable: true,
  },
}

/**
 * Resolves any IdeFileId to tab metadata. Falls back to overview if unknown.
 */
export function resolveTab(fileId: IdeFileId): IdeTab {
  if (fileId.startsWith('project:')) {
    const slug = fileId.slice('project:'.length)
    const found = projects.find((project) => project.slug === slug)
    if (found) {
      return {
        id: fileId,
        label: `${found.slug}.md`,
        path: `portfolio/projects/${found.slug}.md`,
        closable: true,
      }
    }
    return STATIC_TABS.overview
  }

  return STATIC_TABS[fileId as keyof typeof STATIC_TABS] ?? STATIC_TABS.overview
}

export function useIdeWorkspace() {
  const openTabs = ref<IdeTab[]>([STATIC_TABS.overview])
  const activeTabId = ref<IdeFileId>('overview')
  const projectsFolderExpanded = ref(true)
  const selectedTechFilter = ref<string | null>(null)

  const activeTab = computed(
    () => openTabs.value.find((tab) => tab.id === activeTabId.value) ?? STATIC_TABS.overview,
  )

  function openFile(fileId: IdeFileId): void {
    const tab = resolveTab(fileId)
    if (!openTabs.value.some((existing) => existing.id === tab.id)) {
      openTabs.value.push(tab)
    }
    if (tab.id.startsWith('project:')) {
      projectsFolderExpanded.value = true
    }
    activeTabId.value = tab.id
  }

  function closeTab(fileId: IdeFileId): void {
    const index = openTabs.value.findIndex((tab) => tab.id === fileId)
    if (index === -1) return

    const target = openTabs.value[index]
    if (!target || !target.closable) return

    openTabs.value.splice(index, 1)

    if (openTabs.value.length === 0) {
      openTabs.value.push(STATIC_TABS.overview)
      activeTabId.value = 'overview'
      return
    }

    if (activeTabId.value === fileId) {
      const nextTab = openTabs.value[index] ?? openTabs.value[index - 1] ?? STATIC_TABS.overview
      activeTabId.value = nextTab.id
    }
  }

  function openProjectsWithFilter(tech: string | null): void {
    selectedTechFilter.value = tech
    openFile('projects')
  }

  return {
    fileTree: FILE_TREE,
    openTabs,
    activeTabId,
    activeTab,
    projectsFolderExpanded,
    selectedTechFilter,
    openFile,
    closeTab,
    openProjectsWithFilter,
  }
}
