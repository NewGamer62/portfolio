import { ref } from 'vue'
import { AGENT_PRESETS, buildAgentReply, WELCOME_MESSAGE } from '@/data/agent'
import type { AgentMessage } from '@/types/ide'

export function useAgentPanel() {
  const messages = ref<AgentMessage[]>([WELCOME_MESSAGE])
  let nextId = 1

  function ask(promptText: string): void {
    const trimmed = promptText.trim()
    if (!trimmed) return

    messages.value.push({
      id: `user-${nextId++}`,
      role: 'user',
      content: trimmed,
    })

    const reply = buildAgentReply(trimmed)
    messages.value.push({
      id: `assistant-${nextId++}`,
      role: 'assistant',
      ...reply,
    })
  }

  function clear(): void {
    messages.value = [WELCOME_MESSAGE]
  }

  return {
    presets: AGENT_PRESETS,
    messages,
    ask,
    clear,
  }
}
