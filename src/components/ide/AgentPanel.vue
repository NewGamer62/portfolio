<script setup lang="ts">
import { ArrowUpRight, RotateCcw, Send, Sparkles, X } from 'lucide-vue-next'
import { nextTick, ref, watch } from 'vue'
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
    class="flex h-full w-80 shrink-0 flex-col border-l border-zinc-800 bg-zinc-950"
  >
    <div class="flex h-9 shrink-0 items-center justify-between border-b border-zinc-800 px-3">
      <div class="flex items-center gap-2">
        <Sparkles class="h-3.5 w-3.5 text-cyan-400" />
        <span class="font-mono text-[11px] font-semibold tracking-wider text-zinc-200 uppercase">
          AI Assistant · Local
        </span>
      </div>

      <div class="flex items-center gap-1">
        <button
          type="button"
          aria-label="Réinitialiser la conversation"
          class="rounded p-1 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-cyan-400"
          @click="emit('clear')"
        >
          <RotateCcw class="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          aria-label="Fermer le panneau AI Assistant"
          class="rounded p-1 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-cyan-400"
          @click="emit('close')"
        >
          <X class="h-3.5 w-3.5" />
        </button>
      </div>
    </div>

    <div class="border-b border-zinc-800/80 p-3">
      <p class="mb-2 font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
        Prompts rapides
      </p>
      <div class="flex flex-wrap gap-1.5">
        <button
          v-for="preset in presets"
          :key="preset.id"
          type="button"
          class="rounded border border-zinc-800 bg-zinc-900 px-2 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-cyan-500/40 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400"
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
        class="rounded-lg border p-3 text-xs leading-relaxed"
        :class="
          msg.role === 'user'
            ? 'ml-6 border-cyan-500/30 bg-cyan-500/10 text-zinc-100'
            : 'border-zinc-800 bg-zinc-900/70 text-zinc-300'
        "
      >
        <p>{{ msg.content }}</p>

        <ul v-if="msg.highlights && msg.highlights.length > 0" class="mt-2 space-y-1 text-zinc-400">
          <li v-for="item in msg.highlights" :key="item" class="flex items-start gap-1.5">
            <span
              class="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400"
              aria-hidden="true"
            ></span>
            <span>{{ item }}</span>
          </li>
        </ul>

        <div v-if="msg.actions && msg.actions.length > 0" class="mt-2.5 flex flex-wrap gap-1.5">
          <template v-for="action in msg.actions" :key="action.label">
            <button
              v-if="action.fileId"
              type="button"
              class="inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-950 px-2 py-1 font-mono text-[11px] text-cyan-300 hover:border-cyan-500/50 hover:bg-zinc-900"
              @click="emit('openFile', action.fileId)"
            >
              <span>{{ action.label }}</span>
            </button>
            <a
              v-else-if="action.externalUrl"
              :href="action.externalUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-950 px-2 py-1 font-mono text-[11px] text-emerald-300 hover:border-emerald-500/50 hover:bg-zinc-900"
            >
              <span>{{ action.label }}</span>
              <ArrowUpRight class="h-3 w-3" />
            </a>
          </template>
        </div>
      </div>
    </div>

    <form class="border-t border-zinc-800 p-3" @submit.prevent="submitPrompt">
      <div
        class="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 focus-within:border-cyan-500/50"
      >
        <input
          v-model="promptInput"
          type="text"
          placeholder="Ex: Ollama, Go, Stage 2027..."
          aria-label="Poser une question à l'assistant local"
          class="w-full bg-transparent text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Envoyer la question"
          class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded bg-cyan-500 text-zinc-950 transition-colors hover:bg-cyan-400 disabled:opacity-40"
          :disabled="!promptInput.trim()"
        >
          <Send class="h-3.5 w-3.5" />
        </button>
      </div>
    </form>
  </aside>
</template>
