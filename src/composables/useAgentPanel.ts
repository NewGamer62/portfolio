import { computed, ref, watch } from 'vue'
import { useLocale } from '@/composables/useLocale'
import { buildAgentReply, getAgentPresets, getWelcomeMessage } from '@/data/agent'
import type { AgentMessage } from '@/types/ide'

export function useAgentPanel() {
  const { locale } = useLocale()
  const presets = computed(() => getAgentPresets(locale.value))
  const messages = ref<AgentMessage[]>([getWelcomeMessage(locale.value)])
  let nextId = 1

  watch(locale, (nextLocale) => {
    if (messages.value.length === 1 && messages.value[0]?.id === 'welcome') {
      messages.value = [getWelcomeMessage(nextLocale)]
    }
  })

  function ask(promptText: string): void {
    const trimmed = promptText.trim()
    if (!trimmed) return

    messages.value.push({
      id: `user-${nextId++}`,
      role: 'user',
      content: trimmed,
    })

    const reply = buildAgentReply(trimmed, locale.value)
    messages.value.push({
      id: `assistant-${nextId++}`,
      role: 'assistant',
      ...reply,
    })
  }

  function clear(): void {
    messages.value = [getWelcomeMessage(locale.value)]
  }

  return {
    presets,
    messages,
    ask,
    clear,
  }
}
