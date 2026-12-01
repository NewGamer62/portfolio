<script setup lang="ts">
import { X } from 'lucide-vue-next'
import type { IdeFileId, IdeTab } from '@/types/ide'

interface Props {
  tabs: IdeTab[]
  activeTabId: IdeFileId
}

defineProps<Props>()

const emit = defineEmits<{
  select: [tabId: IdeFileId]
  close: [tabId: IdeFileId]
}>()
</script>

<template>
  <nav
    aria-label="Onglets ouverts"
    class="flex shrink-0 items-center overflow-x-auto border-b border-zinc-800 bg-zinc-950"
  >
    <div
      v-for="tab in tabs"
      :key="tab.id"
      class="flex shrink-0 items-center border-r border-zinc-800 transition-colors"
      :class="
        tab.id === activeTabId
          ? 'border-t-2 border-t-cyan-400 bg-zinc-900 text-zinc-100'
          : 'border-t-2 border-t-transparent text-zinc-400 hover:bg-zinc-900/50 hover:text-zinc-200'
      "
    >
      <button
        type="button"
        :aria-current="tab.id === activeTabId ? 'page' : undefined"
        class="px-3 py-2 font-mono text-xs whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cyan-400"
        @click="emit('select', tab.id)"
      >
        {{ tab.label }}
      </button>
      <button
        v-if="tab.closable"
        type="button"
        :aria-label="`Fermer ${tab.label}`"
        class="mr-1.5 rounded p-0.5 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200 focus-visible:outline-2 focus-visible:outline-cyan-400"
        @click="emit('close', tab.id)"
      >
        <X class="h-3.5 w-3.5" />
      </button>
    </div>
  </nav>
</template>
