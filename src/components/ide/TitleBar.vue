<script setup lang="ts">
import { Menu, MessageSquare, Search, Terminal } from 'lucide-vue-next'

interface Props {
  workspaceName: string
  agentPanelOpen: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  openCommandPalette: []
  toggleAgentPanel: []
  toggleMobileSidebar: []
}>()
</script>

<template>
  <header
    class="flex h-12 shrink-0 items-center justify-between border-b border-[#eef0f5]/[0.08] bg-[#090b10] px-3"
  >
    <div class="flex items-center gap-2">
      <button
        type="button"
        aria-label="Ouvrir l'explorateur de fichiers"
        class="unslop-ease inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#a3a9b8] transition-colors hover:bg-[#1c2130] hover:text-[#eef0f5] focus-visible:outline-2 focus-visible:outline-[#5b9bff] md:hidden"
        @click="emit('toggleMobileSidebar')"
      >
        <Menu class="h-4 w-4" :stroke-width="1.5" />
      </button>

      <div class="flex items-center gap-2 px-1">
        <Terminal class="h-4 w-4 text-[#767e92]" :stroke-width="1.5" />
        <span class="font-mono text-sm font-medium text-[#eef0f5]">{{ workspaceName }}</span>
      </div>
    </div>

    <button
      type="button"
      aria-label="Ouvrir la palette de commandes (Ctrl+K)"
      class="unslop-ease hidden h-8 items-center gap-6 rounded-lg border border-[#eef0f5]/[0.08] bg-[#141822] px-3 text-xs text-[#767e92] transition-colors hover:border-[#eef0f5]/[0.16] hover:bg-[#1c2130] hover:text-[#a3a9b8] focus-visible:outline-2 focus-visible:outline-[#5b9bff] sm:flex"
      @click="emit('openCommandPalette')"
    >
      <span class="flex items-center gap-2">
        <Search class="h-4 w-4" :stroke-width="1.5" />
        <span>Rechercher</span>
      </span>
      <kbd
        class="rounded border border-[#eef0f5]/[0.08] bg-[#090b10] px-1.5 py-0.5 font-mono text-[11px] text-[#767e92]"
      >
        Ctrl+K
      </kbd>
    </button>

    <div class="flex items-center gap-1.5">
      <button
        type="button"
        aria-label="Rechercher"
        class="unslop-ease inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#a3a9b8] transition-colors hover:bg-[#1c2130] hover:text-[#eef0f5] focus-visible:outline-2 focus-visible:outline-[#5b9bff] sm:hidden"
        @click="emit('openCommandPalette')"
      >
        <Search class="h-4 w-4" :stroke-width="1.5" />
      </button>

      <button
        type="button"
        :aria-pressed="agentPanelOpen"
        aria-label="Basculer le panneau AI Assistant"
        class="unslop-ease inline-flex h-8 items-center gap-2 rounded-lg border px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
        :class="
          agentPanelOpen
            ? 'border-[#eef0f5]/[0.14] bg-[#1c2130] text-[#eef0f5]'
            : 'border-[#eef0f5]/[0.08] bg-[#141822] text-[#a3a9b8] hover:border-[#eef0f5]/[0.16] hover:text-[#eef0f5]'
        "
        @click="emit('toggleAgentPanel')"
      >
        <MessageSquare class="h-4 w-4" :stroke-width="1.5" />
        <span class="hidden sm:inline">Assistant</span>
      </button>
    </div>
  </header>
</template>
