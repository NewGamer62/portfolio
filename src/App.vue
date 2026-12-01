<script setup lang="ts">
import { computed, ref } from 'vue'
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
import { useIdeWorkspace } from '@/composables/useIdeWorkspace'
import { projects } from '@/data/projects'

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

const agentPanelOpen = ref(false)
const mobileSidebarOpen = ref(false)

const activeProject = computed(() => {
  if (!activeTabId.value.startsWith('project:')) return null
  const slug = activeTabId.value.slice('project:'.length)
  return projects.find((project) => project.slug === slug) ?? null
})
</script>

<template>
  <div class="flex h-screen flex-col overflow-hidden bg-zinc-950 text-zinc-100">
    <TitleBar
      workspace-name="noa-gaillard.portfolio"
      :agent-panel-open="agentPanelOpen"
      @toggle-agent-panel="agentPanelOpen = !agentPanelOpen"
      @toggle-mobile-sidebar="mobileSidebarOpen = !mobileSidebarOpen"
    />

    <div class="flex min-h-0 flex-1 overflow-hidden">
      <div class="hidden md:flex">
        <SidebarExplorer
          :nodes="fileTree"
          :active-tab-id="activeTabId"
          :projects-expanded="projectsFolderExpanded"
          @open-file="openFile"
          @toggle-projects-folder="projectsFolderExpanded = !projectsFolderExpanded"
        />
      </div>

      <div class="flex min-w-0 flex-1 flex-col overflow-hidden bg-zinc-900">
        <EditorTabs
          :tabs="openTabs"
          :active-tab-id="activeTabId"
          @select="openFile"
          @close="closeTab"
        />

        <div
          class="flex h-7 shrink-0 items-center border-b border-zinc-800/70 bg-zinc-900/90 px-4 font-mono text-[11px] text-zinc-400"
        >
          <span>{{ activeTab.path }}</span>
        </div>

        <main class="min-h-0 flex-1 overflow-y-auto">
          <OverviewView v-if="activeTabId === 'overview'" @open-file="openFile" />

          <ProjectsView
            v-else-if="activeTabId === 'projects'"
            :active-tech-filter="selectedTechFilter"
            @open-project="(slug) => openFile(`project:${slug}`)"
            @clear-tech-filter="selectedTechFilter = null"
          />

          <ProjectDetailView
            v-else-if="activeProject"
            :project="activeProject"
            @back-to-projects="openFile('projects')"
            @select-tech="openProjectsWithFilter"
          />

          <StackView v-else-if="activeTabId === 'stack'" @select-tech="openProjectsWithFilter" />

          <TimelineView v-else-if="activeTabId === 'timeline'" />

          <ContactView v-else-if="activeTabId === 'contact'" />
        </main>
      </div>
    </div>

    <StatusBar />
  </div>
</template>
