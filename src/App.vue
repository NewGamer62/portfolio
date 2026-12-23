<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import AgentPanel from '@/components/ide/AgentPanel.vue'
import CommandPalette from '@/components/ide/CommandPalette.vue'
import EditorTabs from '@/components/ide/EditorTabs.vue'
import SidebarExplorer from '@/components/ide/SidebarExplorer.vue'
import StatusBar from '@/components/ide/StatusBar.vue'
import TitleBar from '@/components/ide/TitleBar.vue'
import ContactView from '@/components/views/ContactView.vue'
import OverviewView from '@/components/views/OverviewView.vue'
import ProjectDetailView from '@/components/views/ProjectDetailView.vue'
import ProjectsView from '@/components/views/ProjectsView.vue'
import StackView from '@/components/views/StackView.vue'
import TimelineView from '@/components/views/TimelineView.vue'
import { useAgentPanel } from '@/composables/useAgentPanel'
import { useCommandPalette } from '@/composables/useCommandPalette'
import { useIdeWorkspace } from '@/composables/useIdeWorkspace'
import { useLocale } from '@/composables/useLocale'
import { useTheme } from '@/composables/useTheme'
import { getProjects } from '@/data/localized'
import type { CommandItem, IdeFileId } from '@/types/ide'

const {
  fileTree,
  openTabs,
  activeTabId,
  activeTab,
  projectsFolderExpanded,
  selectedTechFilter,
  openFile,
  closeTab,
  openProjectsWithFilter,
} = useIdeWorkspace()

const {
  isOpen: paletteOpen,
  query: paletteQuery,
  selectedIndex: paletteSelectedIndex,
  filteredItems: paletteItems,
  open: openPalette,
  close: closePalette,
  toggle: togglePalette,
  setQuery: setPaletteQuery,
  moveSelection: movePaletteSelection,
} = useCommandPalette()

const {
  presets: agentPresets,
  messages: agentMessages,
  ask: askAgent,
  clear: clearAgent,
} = useAgentPanel()

const { theme, toggleTheme } = useTheme()
const { locale } = useLocale()

const agentPanelOpen = ref(true)
const mobileSidebarOpen = ref(false)
const mobileAgentOpen = ref(false)
const isDesktopXl = ref(typeof window !== 'undefined' ? window.innerWidth >= 1280 : true)

const isAgentToggleActive = computed(() =>
  isDesktopXl.value ? agentPanelOpen.value : mobileAgentOpen.value,
)

const activeProject = computed(() => {
  if (!activeTabId.value.startsWith('project:')) return null
  const slug = activeTabId.value.slice('project:'.length)
  return getProjects(locale.value).find((project) => project.slug === slug) ?? null
})

function handleResize(): void {
  isDesktopXl.value = window.innerWidth >= 1280
}

function handleOpenFile(fileId: IdeFileId): void {
  openFile(fileId)
  mobileSidebarOpen.value = false
  mobileAgentOpen.value = false
}

function handleToggleAgent(): void {
  if (window.innerWidth < 1280) {
    mobileAgentOpen.value = !mobileAgentOpen.value
  } else {
    agentPanelOpen.value = !agentPanelOpen.value
  }
}

function handleCommandSelect(item: CommandItem): void {
  if (item.actionId === 'toggle-theme') {
    toggleTheme()
  } else if (item.targetFileId) {
    handleOpenFile(item.targetFileId)
  } else if (item.externalUrl) {
    window.open(item.externalUrl, '_blank', 'noopener,noreferrer')
  }
  closePalette()
}

function handleGlobalKeydown(event: KeyboardEvent): void {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    togglePalette()
    return
  }

  if (event.key === 'Escape') {
    if (paletteOpen.value) {
      closePalette()
    } else if (mobileSidebarOpen.value) {
      mobileSidebarOpen.value = false
    } else if (mobileAgentOpen.value) {
      mobileAgentOpen.value = false
    }
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleGlobalKeydown)
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleGlobalKeydown)
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <div class="flex h-screen flex-col overflow-hidden bg-chrome text-ink">
    <TitleBar
      workspace-name="noa-gaillard.portfolio"
      :agent-panel-open="isAgentToggleActive"
      :theme="theme"
      @open-command-palette="openPalette"
      @toggle-agent-panel="handleToggleAgent"
      @toggle-mobile-sidebar="mobileSidebarOpen = !mobileSidebarOpen"
      @toggle-theme="toggleTheme"
    />

    <div class="relative flex min-h-0 flex-1 overflow-hidden">
      <div class="hidden md:flex">
        <SidebarExplorer
          :nodes="fileTree"
          :active-tab-id="activeTabId"
          :projects-expanded="projectsFolderExpanded"
          @open-file="handleOpenFile"
          @toggle-projects-folder="projectsFolderExpanded = !projectsFolderExpanded"
        />
      </div>

      <div class="flex min-w-0 flex-1 flex-col overflow-hidden bg-canvas">
        <EditorTabs
          :tabs="openTabs"
          :active-tab-id="activeTabId"
          @select="handleOpenFile"
          @close="closeTab"
        />

        <div
          class="flex h-7 shrink-0 items-center border-b border-subtle bg-canvas px-4 font-mono text-xs text-ink-muted"
        >
          <span>{{ activeTab.path }}</span>
        </div>

        <main class="min-h-0 flex-1 overflow-y-auto">
          <OverviewView v-if="activeTabId === 'overview'" @open-file="handleOpenFile" />

          <ProjectsView
            v-else-if="activeTabId === 'projects'"
            :active-tech-filter="selectedTechFilter"
            @open-project="(slug) => handleOpenFile(`project:${slug}`)"
            @clear-tech-filter="selectedTechFilter = null"
          />

          <ProjectDetailView
            v-else-if="activeProject"
            :project="activeProject"
            @back-to-projects="handleOpenFile('projects')"
            @select-tech="openProjectsWithFilter"
            @open-project="(slug) => handleOpenFile(`project:${slug}`)"
          />

          <StackView v-else-if="activeTabId === 'stack'" @select-tech="openProjectsWithFilter" />

          <TimelineView
            v-else-if="activeTabId === 'timeline'"
            @open-project="(slug) => handleOpenFile(`project:${slug}`)"
          />

          <ContactView v-else-if="activeTabId === 'contact'" />
        </main>
      </div>

      <div v-if="agentPanelOpen" class="hidden xl:flex">
        <AgentPanel
          :messages="agentMessages"
          :presets="agentPresets"
          @ask="askAgent"
          @clear="clearAgent"
          @close="agentPanelOpen = false"
          @open-file="handleOpenFile"
        />
      </div>

      <div
        v-if="mobileSidebarOpen"
        role="dialog"
        aria-modal="true"
        aria-label="Explorateur mobile"
        class="fixed inset-0 z-40 flex bg-backdrop backdrop-blur-xs md:hidden"
        @click.self="mobileSidebarOpen = false"
      >
        <div class="flex h-full shadow-2xl">
          <SidebarExplorer
            :nodes="fileTree"
            :active-tab-id="activeTabId"
            :projects-expanded="projectsFolderExpanded"
            @open-file="handleOpenFile"
            @toggle-projects-folder="projectsFolderExpanded = !projectsFolderExpanded"
          />
        </div>
      </div>

      <div
        v-if="mobileAgentOpen"
        role="dialog"
        aria-modal="true"
        aria-label="Assistant IA mobile"
        class="fixed inset-0 z-40 flex justify-end bg-backdrop backdrop-blur-xs xl:hidden"
        @click.self="mobileAgentOpen = false"
      >
        <div class="flex h-full shadow-2xl">
          <AgentPanel
            :messages="agentMessages"
            :presets="agentPresets"
            @ask="askAgent"
            @clear="clearAgent"
            @close="mobileAgentOpen = false"
            @open-file="handleOpenFile"
          />
        </div>
      </div>
    </div>

    <StatusBar />

    <CommandPalette
      :is-open="paletteOpen"
      :query="paletteQuery"
      :selected-index="paletteSelectedIndex"
      :items="paletteItems"
      @close="closePalette"
      @update:query="setPaletteQuery"
      @move-selection="movePaletteSelection"
      @select-item="handleCommandSelect"
      @open-file="handleOpenFile"
    />
  </div>
</template>
