<script setup lang="ts">
import { Menu, Search, Sparkles, Terminal } from 'lucide-vue-next'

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
    class="flex h-11 shrink-0 items-center justify-between border-b border-zinc-800 bg-zinc-950 px-3"
  >
    <div class="flex items-center gap-2.5">
      <button
        type="button"
        aria-label="Ouvrir l'explorateur de fichiers"
        class="inline-flex h-11 w-11 items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-cyan-400 md:hidden"
        @click="emit('toggleMobileSidebar')"
      >
        <Menu class="h-4 w-4" />
      </button>

      <div class="flex items-center gap-2">
        <span
          class="inline-flex h-6 w-6 items-center justify-center rounded bg-cyan-500/15 text-cyan-400"
        >
          <Terminal class="h-3.5 w-3.5" />
        </span>
        <span class="font-mono text-xs font-medium text-zinc-200">{{ workspaceName }}</span>
      </div>
    </div>

    <button
      type="button"
      aria-label="Ouvrir la palette de commandes (Ctrl+K)"
      class="hidden items-center gap-3 rounded-md border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 text-xs text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-200 focus-visible:outline-2 focus-visible:outline-cyan-400 sm:flex"
      @click="emit('openCommandPalette')"
    >
      <Search class="h-3.5 w-3.5 text-zinc-500" />
      <span>Rechercher un fichier, projet ou techno...</span>
      <kbd
        class="rounded border border-zinc-700 bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400"
      >
        Ctrl+K
      </kbd>
    </button>

    <div class="flex items-center gap-1.5">
      <button
        type="button"
        aria-label="Rechercher"
        class="inline-flex h-11 w-11 items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-cyan-400 sm:hidden"
        @click="emit('openCommandPalette')"
      >
        <Search class="h-4 w-4" />
      </button>

      <button
        type="button"
        :aria-pressed="agentPanelOpen"
        aria-label="Basculer le panneau AI Assistant"
        class="inline-flex min-h-9 items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
        :class="
          agentPanelOpen
            ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300'
            : 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-zinc-100'
        "
        @click="emit('toggleAgentPanel')"
      >
        <Sparkles class="h-3.5 w-3.5" />
        <span class="hidden sm:inline">AI Assistant</span>
      </button>
    </div>
  </header>
</template>
