<script setup lang="ts">
import { CornerDownLeft, ExternalLink, FileText, FolderGit2, Search, X } from 'lucide-vue-next'
import { nextTick, ref, watch } from 'vue'
import type { CommandItem, IdeFileId } from '@/types/ide'

interface Props {
  isOpen: boolean
  query: string
  selectedIndex: number
  items: CommandItem[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  'update:query': [value: string]
  moveSelection: [delta: number]
  selectItem: [item: CommandItem]
  openFile: [fileId: IdeFileId]
}>()

const inputRef = ref<HTMLInputElement | null>(null)

watch(
  () => props.isOpen,
  async (open) => {
    if (open) {
      await nextTick()
      inputRef.value?.focus()
    }
  },
)

function handleEnter(): void {
  const item = props.items[props.selectedIndex]
  if (item) {
    emit('selectItem', item)
  }
}

function iconFor(category: CommandItem['category']) {
  switch (category) {
    case 'Projet':
      return FolderGit2
    case 'Action':
      return ExternalLink
    default:
      return FileText
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      role="dialog"
      aria-modal="true"
      aria-label="Palette de commandes"
      class="fixed inset-0 z-50 flex items-start justify-center bg-backdrop px-4 pt-16 backdrop-blur-xs"
      @click.self="emit('close')"
    >
      <div
        class="w-full max-w-xl overflow-hidden rounded-2xl border border-strong bg-card shadow-2xl"
      >
        <div class="flex items-center gap-3 border-b border-hairline px-4 py-3">
          <Search class="h-4 w-4 shrink-0 text-ink-muted" :stroke-width="1.5" />
          <input
            ref="inputRef"
            :value="query"
            type="text"
            placeholder="Rechercher"
            aria-label="Rechercher dans le portfolio"
            class="w-full bg-transparent text-sm text-ink placeholder-ink-muted focus:outline-none"
            @input="emit('update:query', ($event.target as HTMLInputElement).value)"
            @keydown.down.prevent="emit('moveSelection', 1)"
            @keydown.up.prevent="emit('moveSelection', -1)"
            @keydown.enter.prevent="handleEnter"
            @keydown.escape.prevent="emit('close')"
          />
          <button
            type="button"
            aria-label="Fermer la palette de commandes"
            class="unslop-ease rounded-md p-1 text-ink-muted transition-colors hover:bg-raised hover:text-ink"
            @click="emit('close')"
          >
            <X class="h-4 w-4" :stroke-width="1.5" />
          </button>
        </div>

        <ul
          v-if="items.length > 0"
          role="listbox"
          aria-label="Résultats de recherche"
          class="max-h-80 overflow-y-auto p-2"
        >
          <li v-for="(item, index) in items" :key="item.id">
            <button
              type="button"
              role="option"
              :aria-selected="index === selectedIndex"
              class="unslop-ease flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors"
              :class="
                index === selectedIndex
                  ? 'bg-raised text-ink'
                  : 'text-ink-secondary hover:bg-raised/60 hover:text-ink'
              "
              @click="emit('selectItem', item)"
            >
              <div class="flex min-w-0 items-center gap-3">
                <component
                  :is="iconFor(item.category)"
                  class="h-4 w-4 shrink-0"
                  :class="index === selectedIndex ? 'text-accent' : 'text-ink-muted'"
                  :stroke-width="1.5"
                />
                <div class="min-w-0">
                  <div class="truncate font-mono text-[13px] font-medium">{{ item.label }}</div>
                  <div class="truncate text-xs text-ink-muted">{{ item.description }}</div>
                </div>
              </div>

              <div class="flex shrink-0 items-center gap-2">
                <span
                  class="rounded border border-hairline bg-chrome px-1.5 py-0.5 font-mono text-[11px] text-ink-muted"
                >
                  {{ item.category }}
                </span>
                <CornerDownLeft
                  v-if="index === selectedIndex"
                  class="h-4 w-4 text-accent"
                  :stroke-width="1.5"
                />
              </div>
            </button>
          </li>
        </ul>

        <div v-else class="px-4 py-8 text-center text-sm text-ink-muted">
          Aucun résultat pour « {{ query }} »
        </div>

        <div
          class="flex items-center justify-between border-t border-hairline bg-chrome px-4 py-2 font-mono text-xs text-ink-muted"
        >
          <span>↑↓ naviguer · Entrée ouvrir</span>
          <span>Échap fermer</span>
        </div>
      </div>
    </div>
  </Teleport>
</template>
