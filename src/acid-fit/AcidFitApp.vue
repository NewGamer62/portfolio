<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import ControlsTutorialOverlay from '@/acid-fit/components/ControlsTutorialOverlay.vue'
import ExitContactDrawer from '@/acid-fit/components/ExitContactDrawer.vue'
import GuideDialogBar from '@/acid-fit/components/GuideDialogBar.vue'
import GymCanvas from '@/acid-fit/components/GymCanvas.vue'
import PrWallModal from '@/acid-fit/components/PrWallModal.vue'
import StationHudPanel from '@/acid-fit/components/StationHudPanel.vue'
import { useGymController } from '@/acid-fit/composables/useGymController'

const {
  camera,
  activeStationId,
  activeStation,
  hasMoved,
  navigationMode,
  isWalking,
  hudVisible,
  setKeyState,
  resetKeys,
  rotateBy,
  dashToStation,
  step,
  setNavigationMode,
} = useGymController('desktop')

const prWallOpen = ref(false)
const prWallProjectSlug = ref<string | null>(null)
const contactOpen = ref(false)

function openProject(slug: string): void {
  prWallProjectSlug.value = slug
  prWallOpen.value = true
}

function openPrWall(): void {
  prWallProjectSlug.value = null
  prWallOpen.value = true
}

function handleGlobalKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    prWallOpen.value = false
    contactOpen.value = false
  }
}

onMounted(() => {
  const isTouchDevice =
    window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0
  setNavigationMode(isTouchDevice ? 'touch' : 'desktop')
  if (isTouchDevice || window.innerWidth < 768) {
    hudVisible.value = false
  }
  window.addEventListener('keydown', handleGlobalKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleGlobalKeydown)
})
</script>

<template>
  <div class="relative h-screen w-screen overflow-hidden bg-[#14161b] text-[#f4f5f7]">
    <GymCanvas
      :camera-state="camera"
      :active-station-id="activeStationId"
      :navigation-mode="navigationMode"
      :is-walking="isWalking"
      :step-frame="step"
      @dash-station="dashToStation"
      @rotate="rotateBy"
      @key-change="setKeyState"
      @reset-keys="resetKeys"
    />

    <header
      class="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-start justify-between gap-4 p-4"
    >
      <div
        class="pointer-events-auto rounded-lg border border-[#eef0f5]/10 bg-[#14161b]/90 px-3.5 py-2 backdrop-blur-sm"
      >
        <p class="font-sans text-sm font-bold tracking-tight">
          <span class="text-[#ff6b00]">ACID</span><span class="text-[#f4f5f7]">-FIT</span>
          <span class="ml-2 font-mono text-[11px] font-normal text-[#9ca4b4]">
            Calais Nation · Noa Gaillard
          </span>
        </p>
      </div>

      <StationHudPanel
        :station="activeStation"
        :expanded="hudVisible"
        @toggle-expanded="hudVisible = !hudVisible"
        @open-project="openProject"
        @open-pr-wall="openPrWall"
        @open-contact="contactOpen = true"
      />
    </header>

    <ControlsTutorialOverlay :visible="!hasMoved" :mode="navigationMode" />

    <footer class="pointer-events-none fixed inset-x-0 bottom-0 z-30 p-3 sm:p-4">
      <GuideDialogBar
        :active-station="activeStation"
        @select-station="dashToStation"
        @open-pr-wall="openPrWall"
        @open-contact="contactOpen = true"
      />
    </footer>

    <PrWallModal
      :is-open="prWallOpen"
      :initial-project-slug="prWallProjectSlug"
      @close="prWallOpen = false"
    />

    <ExitContactDrawer :is-open="contactOpen" @close="contactOpen = false" />
  </div>
</template>
