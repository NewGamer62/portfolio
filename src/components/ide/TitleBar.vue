<script setup lang="ts">
import { Menu, MessageSquare, Moon, Search, Sun, Terminal } from 'lucide-vue-next'
import { useLocale } from '@/composables/useLocale'
import type { ThemeMode } from '@/composables/useTheme'

interface Props {
  workspaceName: string
  agentPanelOpen: boolean
  theme: ThemeMode
}

defineProps<Props>()

const emit = defineEmits<{
  openCommandPalette: []
  toggleAgentPanel: []
  toggleMobileSidebar: []
  toggleTheme: []
}>()

const { locale, toggleLocale, t } = useLocale()
</script>

<template>
  <header
    class="flex h-12 shrink-0 items-center justify-between border-b border-hairline bg-chrome px-3"
  >
    <div class="flex items-center gap-2">
      <button
        type="button"
        aria-label="Ouvrir l'explorateur de fichiers"
        class="unslop-ease inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-secondary transition-colors hover:bg-raised hover:text-ink focus-visible:outline-2 focus-visible:outline-accent md:hidden"
        @click="emit('toggleMobileSidebar')"
      >
        <Menu class="h-4 w-4" :stroke-width="1.5" />
      </button>

      <div class="flex min-w-0 items-center gap-2 px-1">
        <Terminal class="h-4 w-4 shrink-0 text-ink-muted" :stroke-width="1.5" />
        <span class="truncate font-mono text-xs font-medium whitespace-nowrap text-ink sm:text-sm">
          {{ workspaceName }}
        </span>
      </div>
    </div>

    <button
      type="button"
      :aria-label="t('Ouvrir la palette de commandes (Ctrl+K)', 'Open command palette (Ctrl+K)')"
      class="unslop-ease hidden h-8 items-center gap-6 rounded-lg border border-hairline bg-card px-3 text-xs text-ink-muted transition-colors hover:border-strong hover:bg-raised hover:text-ink-secondary focus-visible:outline-2 focus-visible:outline-accent sm:flex"
      @click="emit('openCommandPalette')"
    >
      <span class="flex items-center gap-2">
        <Search class="h-4 w-4" :stroke-width="1.5" />
        <span>{{ t('Rechercher', 'Search') }}</span>
      </span>
      <kbd
        class="rounded border border-hairline bg-chrome px-1.5 py-0.5 font-mono text-[11px] text-ink-muted"
      >
        Ctrl+K
      </kbd>
    </button>

    <div class="flex items-center gap-1.5">
      <button
        type="button"
        :aria-label="t('Rechercher', 'Search')"
        class="unslop-ease inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-secondary transition-colors hover:bg-raised hover:text-ink focus-visible:outline-2 focus-visible:outline-accent sm:hidden"
        @click="emit('openCommandPalette')"
      >
        <Search class="h-4 w-4" :stroke-width="1.5" />
      </button>

      <button
        type="button"
        :aria-label="t('Passer en anglais', 'Switch to French')"
        :title="t('Switch to English', 'Passer en français')"
        class="unslop-ease inline-flex h-8 items-center justify-center rounded-lg border border-hairline bg-card px-2 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:border-strong hover:bg-raised hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
        @click="toggleLocale"
      >
        {{ locale === 'fr' ? 'EN' : 'FR' }}
      </button>

      <button
        type="button"
        :aria-label="
          theme === 'dark'
            ? t('Passer en mode clair', 'Switch to light mode')
            : t('Passer en mode sombre', 'Switch to dark mode')
        "
        :title="
          theme === 'dark'
            ? t('Passer en mode clair', 'Switch to light mode')
            : t('Passer en mode sombre', 'Switch to dark mode')
        "
        class="unslop-ease inline-flex h-8 w-8 items-center justify-center rounded-lg border border-hairline bg-card text-ink-secondary transition-colors hover:border-strong hover:bg-raised hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
        @click="emit('toggleTheme')"
      >
        <Sun v-if="theme === 'dark'" class="h-4 w-4" :stroke-width="1.5" />
        <Moon v-else class="h-4 w-4" :stroke-width="1.5" />
      </button>

      <button
        type="button"
        :aria-pressed="agentPanelOpen"
        aria-label="Basculer le panneau AI Assistant"
        class="unslop-ease inline-flex h-8 items-center gap-2 rounded-lg border px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-accent"
        :class="
          agentPanelOpen
            ? 'border-strong bg-raised text-ink'
            : 'border-hairline bg-card text-ink-secondary hover:border-strong hover:text-ink'
        "
        @click="emit('toggleAgentPanel')"
      >
        <MessageSquare class="h-4 w-4" :stroke-width="1.5" />
        <span class="hidden sm:inline">Assistant</span>
      </button>
    </div>
  </header>
</template>
