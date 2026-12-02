<script setup lang="ts">
import { ArrowUpRight, MessageSquare, RotateCcw, Send, X } from 'lucide-vue-next'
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
    class="flex h-full w-80 shrink-0 flex-col border-l border-[#eef0f5]/[0.08] bg-[#090b10]"
  >
    <div
      class="flex h-9 shrink-0 items-center justify-between border-b border-[#eef0f5]/[0.06] px-3"
    >
      <div class="flex items-center gap-2">
        <MessageSquare class="h-4 w-4 text-[#767e92]" :stroke-width="1.5" />
        <span class="text-xs font-medium text-[#eef0f5]">Assistant local</span>
      </div>

      <div class="flex items-center gap-1">
        <button
          type="button"
          aria-label="Réinitialiser la conversation"
          class="unslop-ease rounded-md p-1 text-[#767e92] transition-colors hover:bg-[#1c2130] hover:text-[#eef0f5] focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
          @click="emit('clear')"
        >
          <RotateCcw class="h-4 w-4" :stroke-width="1.5" />
        </button>
        <button
          type="button"
          aria-label="Fermer le panneau AI Assistant"
          class="unslop-ease rounded-md p-1 text-[#767e92] transition-colors hover:bg-[#1c2130] hover:text-[#eef0f5] focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
          @click="emit('close')"
        >
          <X class="h-4 w-4" :stroke-width="1.5" />
        </button>
      </div>
    </div>

    <div class="border-b border-[#eef0f5]/[0.06] p-3">
      <p class="mb-2 text-xs text-[#767e92]">Questions rapides</p>
      <div class="flex flex-wrap gap-1.5">
        <button
          v-for="preset in presets"
          :key="preset.id"
          type="button"
          class="unslop-ease rounded-md border border-[#eef0f5]/[0.08] bg-[#141822] px-2.5 py-1 text-xs text-[#a3a9b8] transition-colors hover:border-[#eef0f5]/[0.16] hover:bg-[#1c2130] hover:text-[#eef0f5] focus-visible:outline-2 focus-visible:outline-[#5b9bff]"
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
        class="rounded-xl border p-3.5 text-[13px] leading-relaxed"
        :class="
          msg.role === 'user'
            ? 'ml-6 border-[#eef0f5]/[0.12] bg-[#1c2130] text-[#eef0f5]'
            : 'border-[#eef0f5]/[0.08] bg-[#141822] text-[#a3a9b8]'
        "
      >
        <p>{{ msg.content }}</p>

        <ul
          v-if="msg.highlights && msg.highlights.length > 0"
          class="mt-2.5 space-y-1.5 text-xs text-[#a3a9b8]"
        >
          <li v-for="item in msg.highlights" :key="item" class="flex items-start gap-2">
            <span
              class="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#767e92]"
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
              class="unslop-ease inline-flex items-center gap-1 rounded-md border border-[#eef0f5]/[0.10] bg-[#1c2130] px-2.5 py-1 font-mono text-xs text-[#eef0f5] transition-colors hover:border-[#5b9bff]/50 hover:text-[#5b9bff]"
              @click="emit('openFile', action.fileId)"
            >
              <span>{{ action.label }}</span>
            </button>
            <a
              v-else-if="action.externalUrl"
              :href="action.externalUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="unslop-ease inline-flex items-center gap-1 rounded-md border border-[#eef0f5]/[0.10] bg-[#1c2130] px-2.5 py-1 font-mono text-xs text-[#a3a9b8] transition-colors hover:border-[#eef0f5]/[0.20] hover:text-[#eef0f5]"
            >
              <span>{{ action.label }}</span>
              <ArrowUpRight class="h-3.5 w-3.5" :stroke-width="1.5" />
            </a>
          </template>
        </div>
      </div>
    </div>

    <form class="border-t border-[#eef0f5]/[0.08] p-3" @submit.prevent="submitPrompt">
      <div
        class="flex items-center gap-2 rounded-lg border border-[#eef0f5]/[0.08] bg-[#141822] px-2.5 py-1.5 focus-within:border-[#5b9bff]/60"
      >
        <input
          v-model="promptInput"
          type="text"
          placeholder="Poser une question"
          aria-label="Poser une question à l'assistant local"
          class="w-full bg-transparent text-xs text-[#eef0f5] placeholder-[#767e92] focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Envoyer la question"
          class="btn-primary-highlight unslop-ease inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#eef0f5] text-[#090b10] transition-colors hover:bg-white disabled:opacity-40"
          :disabled="!promptInput.trim()"
        >
          <Send class="h-3.5 w-3.5" :stroke-width="1.5" />
        </button>
      </div>
    </form>
  </aside>
</template>
