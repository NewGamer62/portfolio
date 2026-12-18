<script setup lang="ts">
import { FolderKanban, Mail } from 'lucide-vue-next'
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
</script>

<template>
  <nav
    aria-label="Navigation des stations Acid-Fit"
    class="pointer-events-auto mx-auto w-full max-w-4xl rounded-lg border border-[#eef0f5]/10 bg-[#14161b]/94 px-3 py-2.5 shadow-xl backdrop-blur-sm"
  >
    <div class="mb-2 flex items-center justify-between gap-3">
      <p class="truncate text-xs text-[#c7cdd9]">
        <span class="font-semibold text-[#ff6b00]">Noa :</span>
        {{ activeStation.guidePrompt }}
      </p>
      <div class="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          class="inline-flex items-center gap-1 rounded-md border border-[#eef0f5]/12 px-2 py-1 text-[11px] font-medium text-[#e4e7ee] transition-colors hover:border-[#eef0f5]/25 hover:bg-[#eef0f5]/5"
          @click="emit('openPrWall')"
        >
          <FolderKanban class="h-3.5 w-3.5 text-[#ff6b00]" />
          <span class="hidden sm:inline">Projets & Parcours</span>
        </button>
        <button
          type="button"
          class="inline-flex items-center gap-1 rounded-md border border-[#eef0f5]/12 px-2 py-1 text-[11px] font-medium text-[#e4e7ee] transition-colors hover:border-[#eef0f5]/25 hover:bg-[#eef0f5]/5"
          @click="emit('openContact')"
        >
          <Mail class="h-3.5 w-3.5 text-[#ff6b00]" />
          <span class="hidden sm:inline">CV & Contact</span>
        </button>
      </div>
    </div>

    <div class="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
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
  </nav>
</template>
