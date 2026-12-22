<script setup lang="ts">
import { ChevronDown, ChevronUp, FolderKanban, Mail } from 'lucide-vue-next'
import { ref } from 'vue'
import { gymStations } from '@/acid-fit/data/gymStations'
import type { GymStation, GymStationId } from '@/acid-fit/types/gym'

interface Props {
  activeStation: GymStation
}

defineProps<Props>()

const emit = defineEmits<{
  selectStation: [stationId: GymStationId]
  openPrWall: []
  openContact: []
}>()

const dialogueOpen = ref(true)
</script>

<template>
  <div class="mx-auto flex w-full max-w-4xl flex-col gap-2">
    <!-- Character dialogue box (Noa) -->
    <section
      aria-label="Dialogue de Noa"
      class="pointer-events-auto rounded-lg border border-[#eef0f5]/12 border-l-[3px] border-l-[#ff6b00] bg-[#14161b]/95 shadow-xl backdrop-blur-sm"
    >
      <div class="flex items-start gap-3.5 px-4 py-3">
        <!-- Stylized low-poly portrait badge of Noa -->
        <div
          aria-hidden="true"
          class="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#ff6b00]/80 bg-[#1e232e]"
        >
          <svg viewBox="0 0 48 48" class="h-11 w-11">
            <!-- Black compression shoulders -->
            <path d="M8 48 C10 37 16 34 24 34 C32 34 38 37 40 48 Z" fill="#1b1e25" />
            <!-- Neck & face -->
            <rect x="20" y="29" width="8" height="7" fill="#e5bea5" />
            <rect x="15" y="14" width="18" height="17" rx="4" fill="#e5bea5" />
            <!-- Curly dark ginger hair -->
            <path
              d="M13 17 C13 9 20 7 24 8 C29 7 35 10 35 17 C33 13 29 12 24 13 C19 12 15 13 13 17 Z"
              fill="#8c3f19"
            />
            <circle cx="18" cy="11" r="3.2" fill="#a34b1e" />
            <circle cx="24" cy="9.8" r="3.5" fill="#8c3f19" />
            <circle cx="30" cy="11.2" r="3" fill="#a34b1e" />
            <!-- Blue eyes & thin round black glasses -->
            <circle cx="20" cy="21" r="1.4" fill="#3a7bd5" />
            <circle cx="28" cy="21" r="1.4" fill="#3a7bd5" />
            <circle cx="20" cy="21" r="3.4" fill="none" stroke="#181a1f" stroke-width="1.3" />
            <circle cx="28" cy="21" r="3.4" fill="none" stroke="#181a1f" stroke-width="1.3" />
            <line x1="23.4" y1="21" x2="24.6" y2="21" stroke="#181a1f" stroke-width="1.3" />
            <!-- Friendly smile -->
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
            <div class="flex items-center gap-2">
              <span class="text-xs font-semibold tracking-wide text-[#ff8533]">Noa</span>
              <span class="font-mono text-[10px] uppercase tracking-wider text-[#8d96a8]">
                Guide · {{ activeStation.machineName }}
              </span>
            </div>
            <button
              type="button"
              :aria-label="dialogueOpen ? 'Réduire le dialogue' : 'Afficher le dialogue'"
              class="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] text-[#9ca4b4] transition-colors hover:bg-[#eef0f5]/10 hover:text-[#f4f5f7]"
              @click="dialogueOpen = !dialogueOpen"
            >
              <span>{{ dialogueOpen ? 'Réduire' : 'Ouvrir' }}</span>
              <ChevronDown v-if="dialogueOpen" class="h-3.5 w-3.5" />
              <ChevronUp v-else class="h-3.5 w-3.5" />
            </button>
          </div>

          <p v-if="dialogueOpen" class="mt-1 text-sm leading-relaxed text-[#eef0f5] sm:text-[15px]">
            « {{ activeStation.guidePrompt }} »
          </p>
        </div>
      </div>
    </section>

    <!-- Compact station navigation dock -->
    <nav
      aria-label="Navigation des stations Acid-Fit"
      class="pointer-events-auto flex items-center justify-between gap-2 rounded-lg border border-[#eef0f5]/10 bg-[#14161b]/92 px-3 py-2 shadow-lg backdrop-blur-sm"
    >
      <div class="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
        <button
          v-for="station in gymStations"
          :key="station.id"
          type="button"
          :aria-current="station.id === activeStation.id ? 'location' : undefined"
          class="shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors"
          :class="
            station.id === activeStation.id
              ? 'bg-[#ff6b00] text-[#111318]'
              : 'bg-[#1c2029] text-[#b4bccb] hover:bg-[#252a36] hover:text-[#f4f5f7]'
          "
          @click="emit('selectStation', station.id)"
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
          <span class="hidden sm:inline">Projets</span>
        </button>
        <button
          type="button"
          class="inline-flex items-center gap-1 rounded-md border border-[#eef0f5]/12 px-2 py-1.5 text-[11px] font-medium text-[#e4e7ee] transition-colors hover:border-[#eef0f5]/25 hover:bg-[#eef0f5]/5"
          @click="emit('openContact')"
        >
          <Mail class="h-3.5 w-3.5 text-[#ff6b00]" />
          <span class="hidden sm:inline">CV & Contact</span>
        </button>
      </div>
    </nav>
  </div>
</template>
