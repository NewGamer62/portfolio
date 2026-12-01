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

function iconColorClass(icon: IdeFileIcon): string {
  switch (icon) {
    case 'markdown':
      return 'text-cyan-400'
    case 'typescript':
      return 'text-sky-400'
    case 'log':
      return 'text-amber-400'
    case 'json':
      return 'text-emerald-400'
    default:
      return 'text-zinc-400'
  }
}
</script>

<template>
  <aside
    aria-label="Explorateur de fichiers"
    class="flex h-full w-64 shrink-0 flex-col border-r border-zinc-800 bg-zinc-950 select-none"
  >
    <div class="flex h-9 items-center justify-between border-b border-zinc-800/80 px-3">
      <span class="font-mono text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
        Explorateur
      </span>
      <span class="font-mono text-[10px] text-zinc-500">portfolio/</span>
    </div>

    <nav aria-label="Arborescence du portfolio" class="flex-1 overflow-y-auto px-2 py-2">
      <ul class="space-y-0.5">
        <li v-for="node in nodes" :key="node.label">
          <template v-if="node.children">
            <button
              type="button"
              :aria-expanded="projectsExpanded"
              class="flex w-full items-center gap-1.5 rounded px-2 py-1.5 text-left font-mono text-xs text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-cyan-400"
              @click="emit('toggleProjectsFolder')"
            >
              <ChevronDown v-if="projectsExpanded" class="h-3.5 w-3.5 shrink-0 text-zinc-500" />
              <ChevronRight v-else class="h-3.5 w-3.5 shrink-0 text-zinc-500" />
              <FolderOpen v-if="projectsExpanded" class="h-3.5 w-3.5 shrink-0 text-cyan-400" />
              <Folder v-else class="h-3.5 w-3.5 shrink-0 text-cyan-400" />
              <span class="truncate">{{ node.label }}</span>
            </button>

            <ul
              v-show="projectsExpanded"
              class="mt-0.5 space-y-0.5 border-l border-zinc-800/80 pl-3 ml-3.5"
            >
              <li v-for="child in node.children" :key="child.path">
                <button
                  type="button"
                  :aria-current="activeTabId === child.id ? 'page' : undefined"
                  class="flex w-full items-center gap-2 rounded px-2 py-1 text-left font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
                  :class="
                    activeTabId === child.id
                      ? 'bg-zinc-800/90 text-cyan-300'
                      : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
                  "
                  @click="emit('openFile', child.id)"
                >
                  <component
                    :is="iconFor(child.icon)"
                    class="h-3.5 w-3.5 shrink-0"
                    :class="iconColorClass(child.icon)"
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
            class="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
            :class="
              activeTabId === node.id
                ? 'bg-zinc-800/90 text-cyan-300'
                : 'text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100'
            "
            @click="emit('openFile', node.id)"
          >
            <component
              :is="iconFor(node.icon)"
              class="h-3.5 w-3.5 shrink-0"
              :class="iconColorClass(node.icon)"
            />
            <span class="truncate">{{ node.label }}</span>
          </button>
        </li>
      </ul>
    </nav>
  </aside>
</template>
