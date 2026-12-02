<script setup lang="ts">
import {
  Braces,
  ChevronDown,
  ChevronRight,
  FileCode2,
  FileText,
  Folder,
  FolderOpen,
  ScrollText,
} from 'lucide-vue-next'
import type { IdeFileIcon, IdeFileId, IdeFileNode } from '@/types/ide'

interface Props {
  nodes: IdeFileNode[]
  activeTabId: IdeFileId
  projectsExpanded: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  openFile: [fileId: IdeFileId]
  toggleProjectsFolder: []
}>()

function iconFor(icon: IdeFileIcon) {
  switch (icon) {
    case 'markdown':
      return FileText
    case 'typescript':
      return FileCode2
    case 'log':
      return ScrollText
    case 'json':
      return Braces
    default:
      return FileText
  }
}
</script>

<template>
  <aside
    aria-label="Explorateur de fichiers"
    class="flex h-full w-64 shrink-0 flex-col border-r border-[#eef0f5]/[0.08] bg-[#090b10] select-none"
  >
    <div class="flex h-9 items-center justify-between border-b border-[#eef0f5]/[0.06] px-3">
      <span class="text-xs font-medium text-[#a3a9b8]">Explorateur</span>
      <span class="font-mono text-xs text-[#767e92]">portfolio/</span>
    </div>

    <nav aria-label="Arborescence du portfolio" class="flex-1 overflow-y-auto px-2 py-2">
      <ul class="space-y-0.5">
        <li v-for="node in nodes" :key="node.label">
          <template v-if="node.children">
            <button
              type="button"
              :aria-expanded="projectsExpanded"
              class="unslop-ease flex h-8 w-full items-center gap-2 rounded-md px-2 text-left font-mono text-[13px] text-[#a3a9b8] transition-colors hover:bg-[#141822] hover:text-[#eef0f5] focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
              @click="emit('toggleProjectsFolder')"
            >
              <ChevronDown
                v-if="projectsExpanded"
                class="h-4 w-4 shrink-0 text-[#767e92]"
                :stroke-width="1.5"
              />
              <ChevronRight v-else class="h-4 w-4 shrink-0 text-[#767e92]" :stroke-width="1.5" />
              <FolderOpen
                v-if="projectsExpanded"
                class="h-4 w-4 shrink-0 text-[#767e92]"
                :stroke-width="1.5"
              />
              <Folder v-else class="h-4 w-4 shrink-0 text-[#767e92]" :stroke-width="1.5" />
              <span class="truncate">{{ node.label }}</span>
            </button>

            <ul
              v-show="projectsExpanded"
              class="mt-0.5 ml-4 space-y-0.5 border-l border-[#eef0f5]/[0.08] pl-2.5"
            >
              <li v-for="child in node.children" :key="child.path">
                <button
                  type="button"
                  :aria-current="activeTabId === child.id ? 'page' : undefined"
                  class="unslop-ease relative flex h-8 w-full items-center gap-2 rounded-md px-2 text-left font-mono text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
                  :class="
                    activeTabId === child.id
                      ? 'bg-[#1c2130] text-[#eef0f5]'
                      : 'text-[#767e92] hover:bg-[#141822] hover:text-[#a3a9b8]'
                  "
                  @click="emit('openFile', child.id)"
                >
                  <span
                    v-if="activeTabId === child.id"
                    class="absolute top-1.5 bottom-1.5 left-0 w-0.5 rounded-full bg-[#5b9bff]"
                    aria-hidden="true"
                  ></span>
                  <component
                    :is="iconFor(child.icon)"
                    class="h-4 w-4 shrink-0"
                    :class="activeTabId === child.id ? 'text-[#a3a9b8]' : 'text-[#767e92]'"
                    :stroke-width="1.5"
                  />
                  <span class="truncate">{{ child.label }}</span>
                </button>
              </li>
            </ul>
          </template>

          <button
            v-else
            type="button"
            :aria-current="activeTabId === node.id ? 'page' : undefined"
            class="unslop-ease relative flex h-8 w-full items-center gap-2 rounded-md px-2 text-left font-mono text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
            :class="
              activeTabId === node.id
                ? 'bg-[#1c2130] text-[#eef0f5]'
                : 'text-[#a3a9b8] hover:bg-[#141822] hover:text-[#eef0f5]'
            "
            @click="emit('openFile', node.id)"
          >
            <span
              v-if="activeTabId === node.id"
              class="absolute top-1.5 bottom-1.5 left-0 w-0.5 rounded-full bg-[#5b9bff]"
              aria-hidden="true"
            ></span>
            <component
              :is="iconFor(node.icon)"
              class="h-4 w-4 shrink-0"
              :class="activeTabId === node.id ? 'text-[#a3a9b8]' : 'text-[#767e92]'"
              :stroke-width="1.5"
            />
            <span class="truncate">{{ node.label }}</span>
          </button>
        </li>
      </ul>
    </nav>
  </aside>
</template>
