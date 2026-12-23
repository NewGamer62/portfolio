<script setup lang="ts">
import { ArrowRight, ArrowUpRight, FolderKanban, Mail, RotateCcw } from 'lucide-vue-next'
import { computed } from 'vue'
import type { GymStation, GymStationId } from '@/acid-fit/types/gym'
import { useLocale } from '@/composables/useLocale'
import { getGymStations } from '@/data/localized'

interface Props {
  activeStation: GymStation
}

const props = defineProps<Props>()

const emit = defineEmits<{
  selectStation: [stationId: GymStationId]
  openStationDetails: []
  openPrWall: []
  openContact: []
}>()

const { locale, t } = useLocale()
const localizedStations = computed(() => getGymStations(locale.value))

const nextStation = computed<GymStation>(() => {
  const list = localizedStations.value
  const currentIndex = list.findIndex((s) => s.id === props.activeStation.id)
  const nextIndex = currentIndex >= 0 ? (currentIndex + 1) % list.length : 0
  return list[nextIndex]!
})

const isLastStation = computed<boolean>(() => {
  const list = localizedStations.value
  const last = list[list.length - 1]
  return last ? props.activeStation.id === last.id : false
})

function handleStationClick(stationId: GymStationId): void {
  if (stationId === props.activeStation.id) {
    emit('openStationDetails')
    return
  }
  emit('selectStation', stationId)
}
</script>

<template>
  <div class="mx-auto flex w-full max-w-4xl flex-col gap-1.5 sm:gap-2">
    <!-- Character dialogue box (Noa) -->
    <section
      aria-label="Dialogue de Noa"
      class="pointer-events-auto rounded-lg border border-[#eef0f5]/12 border-l-[3px] border-l-[#ff6b00] bg-[#14161b]/94 shadow-xl backdrop-blur-sm"
    >
      <div class="flex items-start gap-2.5 px-3 py-2 sm:gap-3.5 sm:px-4 sm:py-3">
        <!-- Stylized low-poly portrait badge of Noa -->
        <div
          aria-hidden="true"
          class="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#ff6b00]/80 bg-[#1e232e] sm:h-11 sm:w-11"
        >
          <svg viewBox="0 0 48 48" class="h-8 w-8 sm:h-11 sm:w-11">
            <path d="M8 48 C10 37 16 34 24 34 C32 34 38 37 40 48 Z" fill="#1b1e25" />
            <rect x="20" y="29" width="8" height="7" fill="#e5bea5" />
            <rect x="15" y="14" width="18" height="17" rx="4" fill="#e5bea5" />
            <path
              d="M13 17 C13 9 20 7 24 8 C29 7 35 10 35 17 C33 13 29 12 24 13 C19 12 15 13 13 17 Z"
              fill="#8c3f19"
            />
            <circle cx="18" cy="11" r="3.2" fill="#a34b1e" />
            <circle cx="24" cy="9.8" r="3.5" fill="#8c3f19" />
            <circle cx="30" cy="11.2" r="3" fill="#a34b1e" />
            <circle cx="20" cy="21" r="1.4" fill="#3a7bd5" />
            <circle cx="28" cy="21" r="1.4" fill="#3a7bd5" />
            <circle cx="20" cy="21" r="3.4" fill="none" stroke="#181a1f" stroke-width="1.3" />
            <circle cx="28" cy="21" r="3.4" fill="none" stroke="#181a1f" stroke-width="1.3" />
            <line x1="23.4" y1="21" x2="24.6" y2="21" stroke="#181a1f" stroke-width="1.3" />
            <path
              d="M21 26.5 Q24 28.5 27 26.5"
              fill="none"
              stroke="#b07563"
              stroke-width="1.4"
              stroke-linecap="round"
            />
          </svg>
        </div>

        <div class="min-w-0 flex-1">
          <div class="flex items-center justify-between gap-2">
            <div class="flex min-w-0 items-center gap-1.5 sm:gap-2">
              <span class="text-[11px] font-semibold tracking-wide text-[#ff8533] sm:text-xs">
                Noa
              </span>
              <span
                class="truncate font-mono text-[9px] uppercase tracking-wider text-[#8d96a8] sm:text-[10px]"
              >
                Guide · {{ activeStation.machineName }}
              </span>
            </div>

            <button
              type="button"
              class="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#ff6b00]/45 bg-[#ff6b00]/12 px-2 py-0.5 text-[11px] font-medium text-[#ff9347] transition-colors hover:bg-[#ff6b00]/22 hover:text-[#ffb077]"
              @click="emit('selectStation', nextStation.id)"
            >
              <RotateCcw v-if="isLastStation" class="h-3 w-3" />
              <span>{{
                isLastStation
                  ? t('Recommencer', 'Restart tour')
                  : `${t('Suivant', 'Next')} · ${nextStation.shortLabel}`
              }}</span>
              <ArrowRight v-if="!isLastStation" class="h-3 w-3" />
            </button>
          </div>

          <p
            class="mt-0.5 text-xs leading-snug text-[#eef0f5] sm:mt-1 sm:text-[15px] sm:leading-relaxed"
          >
            « {{ activeStation.guidePrompt }} »
          </p>

          <button
            type="button"
            class="mt-2 inline-flex w-full items-center justify-between gap-2 rounded-md bg-[#ff6b00] px-3 py-1.5 text-xs font-semibold text-[#111318] transition-colors hover:bg-[#ff8533] active:bg-[#e55f00] md:hidden"
            @click="emit('openStationDetails')"
          >
            <span class="truncate">
              {{ t('Ouvrir la fiche', 'Open details') }} · {{ activeStation.machineName }}
            </span>
            <ArrowUpRight class="h-3.5 w-3.5 shrink-0" />
          </button>
        </div>
      </div>
    </section>

    <!-- Compact station navigation dock -->
    <nav
      aria-label="Navigation des stations Acid-Fit"
      class="pointer-events-auto flex items-center justify-between gap-1.5 rounded-lg border border-[#eef0f5]/10 bg-[#14161b]/92 px-2 py-1.5 shadow-lg backdrop-blur-sm sm:gap-2 sm:px-3 sm:py-2"
    >
      <div class="no-scrollbar flex items-center gap-1 overflow-x-auto sm:gap-1.5">
        <button
          v-for="station in localizedStations"
          :key="station.id"
          type="button"
          :aria-current="station.id === activeStation.id ? 'location' : undefined"
          class="shrink-0 rounded-md px-2 py-1 text-[11px] font-medium transition-colors sm:px-2.5 sm:py-1.5 sm:text-xs"
          :class="
            station.id === activeStation.id
              ? 'bg-[#ff6b00] text-[#111318]'
              : 'bg-[#1c2029] text-[#b4bccb] hover:bg-[#252a36] hover:text-[#f4f5f7]'
          "
          @click="handleStationClick(station.id)"
        >
          {{ station.shortLabel }}
        </button>
      </div>

      <div class="flex shrink-0 items-center gap-1.5 border-l border-[#eef0f5]/10 pl-2">
        <button
          type="button"
          class="inline-flex items-center gap-1 rounded-md border border-[#eef0f5]/12 px-2 py-1.5 text-[11px] font-medium text-[#e4e7ee] transition-colors hover:border-[#eef0f5]/25 hover:bg-[#eef0f5]/5"
          @click="emit('openPrWall')"
        >
          <FolderKanban class="h-3.5 w-3.5 text-[#ff6b00]" />
          <span class="hidden sm:inline">{{ t('Projets', 'Projects') }}</span>
        </button>
        <button
          type="button"
          class="inline-flex items-center gap-1 rounded-md border border-[#eef0f5]/12 px-2 py-1.5 text-[11px] font-medium text-[#e4e7ee] transition-colors hover:border-[#eef0f5]/25 hover:bg-[#eef0f5]/5"
          @click="emit('openContact')"
        >
          <Mail class="h-3.5 w-3.5 text-[#ff6b00]" />
          <span class="hidden sm:inline">{{ t('CV & Contact', 'Resume & Contact') }}</span>
        </button>
      </div>
    </nav>
  </div>
</template>
