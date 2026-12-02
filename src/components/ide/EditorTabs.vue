<script setup lang="ts">
import { X } from 'lucide-vue-next'
import { nextTick, ref, watch } from 'vue'
import type { IdeFileId, IdeTab } from '@/types/ide'

interface Props {
  tabs: IdeTab[]
  activeTabId: IdeFileId
}

const props = defineProps<Props>()

const emit = defineEmits<{
  select: [tabId: IdeFileId]
  close: [tabId: IdeFileId]
}>()

const tabElements = ref<Record<string, HTMLElement>>({})

function setTabRef(id: IdeFileId, el: unknown): void {
  if (el instanceof HTMLElement) {
    tabElements.value[id] = el
  }
}

watch(
  () => props.activeTabId,
  async (id) => {
    await nextTick()
    tabElements.value[id]?.scrollIntoView?.({ inline: 'nearest', block: 'nearest' })
  },
)
</script>

<template>
  <nav
    aria-label="Onglets ouverts"
    class="no-scrollbar flex h-9 shrink-0 items-center overflow-x-auto border-b border-[#eef0f5]/[0.08] bg-[#090b10]"
  >
    <div
      v-for="tab in tabs"
      :key="tab.id"
      :ref="(el) => setTabRef(tab.id, el)"
      class="unslop-ease flex h-full shrink-0 items-center border-r border-[#eef0f5]/[0.06] transition-colors"
      :class="
        tab.id === activeTabId
          ? 'border-t-2 border-t-[#5b9bff] bg-[#0e1118] text-[#eef0f5]'
          : 'border-t-2 border-t-transparent text-[#767e92] hover:bg-[#141822] hover:text-[#a3a9b8]'
      "
    >
      <button
        type="button"
        :aria-current="tab.id === activeTabId ? 'page' : undefined"
        class="h-full px-3 font-mono text-xs whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
        @click="emit('select', tab.id)"
      >
        {{ tab.label }}
      </button>
      <button
        v-if="tab.closable"
        type="button"
        :aria-label="`Fermer ${tab.label}`"
        class="unslop-ease mr-1.5 rounded p-0.5 text-[#767e92] transition-colors hover:bg-[#1c2130] hover:text-[#eef0f5] focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
        @click="emit('close', tab.id)"
      >
        <X class="h-3.5 w-3.5" :stroke-width="1.5" />
      </button>
    </div>
  </nav>
</template>
