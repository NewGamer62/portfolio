<script setup lang="ts">
import { ArrowUpRight, MessageSquare, RotateCcw, Send, X } from 'lucide-vue-next'
import { nextTick, ref, watch } from 'vue'
import { useLocale } from '@/composables/useLocale'
import type { AgentMessage, AgentPromptPreset, IdeFileId } from '@/types/ide'

interface Props {
  messages: AgentMessage[]
  presets: AgentPromptPreset[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  ask: [prompt: string]
  clear: []
  close: []
  openFile: [fileId: IdeFileId]
}>()

const { t } = useLocale()
const promptInput = ref('')
const threadRef = ref<HTMLDivElement | null>(null)

watch(
  () => props.messages.length,
  async () => {
    await nextTick()
    if (threadRef.value) {
      threadRef.value.scrollTop = threadRef.value.scrollHeight
    }
  },
)

function submitPrompt(): void {
  const value = promptInput.value.trim()
  if (!value) return
  emit('ask', value)
  promptInput.value = ''
}
</script>

<template>
  <aside
    aria-label="Panneau AI Assistant"
    class="flex h-full w-80 shrink-0 flex-col border-l border-hairline bg-chrome"
  >
    <div class="flex h-9 shrink-0 items-center justify-between border-b border-subtle px-3">
      <div class="flex items-center gap-2">
        <MessageSquare class="h-4 w-4 text-ink-muted" :stroke-width="1.5" />
        <span class="text-xs font-medium text-ink">{{
          t('Assistant local', 'Local Assistant')
        }}</span>
      </div>

      <div class="flex items-center gap-1">
        <button
          type="button"
          aria-label="Réinitialiser la conversation"
          class="unslop-ease rounded-md p-1 text-ink-muted transition-colors hover:bg-raised hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
          @click="emit('clear')"
        >
          <RotateCcw class="h-4 w-4" :stroke-width="1.5" />
        </button>
        <button
          type="button"
          aria-label="Fermer le panneau AI Assistant"
          class="unslop-ease rounded-md p-1 text-ink-muted transition-colors hover:bg-raised hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
          @click="emit('close')"
        >
          <X class="h-4 w-4" :stroke-width="1.5" />
        </button>
      </div>
    </div>

    <div class="border-b border-subtle p-3">
      <p class="mb-2 text-xs text-ink-muted">{{ t('Questions rapides', 'Quick prompts') }}</p>
      <div class="flex flex-wrap gap-1.5">
        <button
          v-for="preset in presets"
          :key="preset.id"
          type="button"
          class="unslop-ease rounded-md border border-hairline bg-card px-2.5 py-1 text-xs text-ink-secondary transition-colors hover:border-strong hover:bg-raised hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
          @click="emit('ask', preset.prompt)"
        >
          {{ preset.label }}
        </button>
      </div>
    </div>

    <div ref="threadRef" class="flex-1 space-y-3 overflow-y-auto p-3">
      <div
        v-for="msg in messages"
        :key="msg.id"
        class="surface-card rounded-xl border p-3.5 text-[13px] leading-relaxed"
        :class="
          msg.role === 'user'
            ? 'ml-6 border-strong bg-raised text-ink'
            : 'border-hairline bg-card text-ink-secondary'
        "
      >
        <p>{{ msg.content }}</p>

        <ul
          v-if="msg.highlights && msg.highlights.length > 0"
          class="mt-2.5 space-y-1.5 text-xs text-ink-secondary"
        >
          <li v-for="item in msg.highlights" :key="item" class="flex items-start gap-2">
            <span
              class="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink-muted"
              aria-hidden="true"
            ></span>
            <span>{{ item }}</span>
          </li>
        </ul>

        <div v-if="msg.actions && msg.actions.length > 0" class="mt-3 flex flex-wrap gap-1.5">
          <template v-for="action in msg.actions" :key="action.label">
            <button
              v-if="action.fileId"
              type="button"
              class="unslop-ease inline-flex items-center gap-1 rounded-md border border-hairline bg-raised px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:border-accent/50 hover:text-accent"
              @click="emit('openFile', action.fileId)"
            >
              <span>{{ action.label }}</span>
            </button>
            <a
              v-else-if="action.externalUrl"
              :href="action.externalUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="unslop-ease inline-flex items-center gap-1 rounded-md border border-hairline bg-raised px-2.5 py-1 font-mono text-xs text-ink-secondary transition-colors hover:border-border-hover hover:text-ink"
            >
              <span>{{ action.label }}</span>
              <ArrowUpRight class="h-3.5 w-3.5" :stroke-width="1.5" />
            </a>
          </template>
        </div>
      </div>
    </div>

    <form class="border-t border-hairline p-3" @submit.prevent="submitPrompt">
      <div
        class="flex items-center gap-2 rounded-lg border border-hairline bg-card px-2.5 py-1.5 focus-within:border-accent/60"
      >
        <input
          v-model="promptInput"
          type="text"
          :placeholder="t('Poser une question', 'Ask a question')"
          :aria-label="t('Poser une question à l\'assistant local', 'Ask the local assistant')"
          class="w-full bg-transparent text-xs text-ink placeholder-ink-muted focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Envoyer la question"
          class="btn-primary-highlight unslop-ease inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-btn-primary text-btn-primary-ink transition-colors hover:bg-btn-primary-hover disabled:opacity-40"
          :disabled="!promptInput.trim()"
        >
          <Send class="h-3.5 w-3.5" :stroke-width="1.5" />
        </button>
      </div>
    </form>
  </aside>
</template>
