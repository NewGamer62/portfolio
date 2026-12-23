<script setup lang="ts">
import type { NavigationMode } from '@/acid-fit/types/gym'
import { useLocale } from '@/composables/useLocale'

interface Props {
  visible: boolean
  mode: NavigationMode
}

defineProps<Props>()

const { isEn, t } = useLocale()
</script>

<template>
  <Transition
    enter-active-class="transition-opacity duration-300"
    leave-active-class="transition-opacity duration-500"
    enter-from-class="opacity-0"
    leave-to-class="opacity-0"
  >
    <div
      v-if="visible"
      aria-hidden="true"
      class="pointer-events-none fixed inset-0 z-20 flex items-center justify-center"
    >
      <div v-if="mode === 'desktop'" class="zqsd-breathe flex flex-col items-center gap-2">
        <div class="grid grid-cols-3 gap-2">
          <span />
          <kbd
            class="flex h-12 w-12 items-center justify-center rounded-lg border border-white/45 bg-white/10 font-mono text-base font-medium text-white backdrop-blur-[2px]"
          >
            {{ isEn ? 'W' : 'Z' }}
          </kbd>
          <span />
          <kbd
            class="flex h-12 w-12 items-center justify-center rounded-lg border border-white/45 bg-white/10 font-mono text-base font-medium text-white backdrop-blur-[2px]"
          >
            {{ isEn ? 'A' : 'Q' }}
          </kbd>
          <kbd
            class="flex h-12 w-12 items-center justify-center rounded-lg border border-white/45 bg-white/10 font-mono text-base font-medium text-white backdrop-blur-[2px]"
          >
            S
          </kbd>
          <kbd
            class="flex h-12 w-12 items-center justify-center rounded-lg border border-white/45 bg-white/10 font-mono text-base font-medium text-white backdrop-blur-[2px]"
          >
            D
          </kbd>
        </div>
        <p class="font-mono text-xs tracking-wide text-white/80">
          {{
            t(
              'Déplacement · Glisser pour regarder · Clic sur une machine',
              'Move · Drag to look around · Click any machine',
            )
          }}
        </p>
      </div>

      <div
        v-else
        class="zqsd-breathe rounded-lg border border-white/30 bg-[#14161b]/55 px-4 py-2.5 text-center backdrop-blur-[2px]"
      >
        <p class="text-xs font-medium text-white/90">
          {{
            t(
              'Touchez un repère orange au sol ou une station ci-dessous',
              'Tap an orange floor ring or pick a station below',
            )
          }}
        </p>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
@keyframes zqsd-pulse {
  0%,
  100% {
    opacity: 0.38;
  }
  50% {
    opacity: 0.84;
  }
}

.zqsd-breathe {
  animation: zqsd-pulse 2.4s ease-in-out infinite;
}
</style>
