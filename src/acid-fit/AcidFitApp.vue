<script setup lang="ts">
import { Monitor } from 'lucide-vue-next'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import ControlsTutorialOverlay from '@/acid-fit/components/ControlsTutorialOverlay.vue'
import ExitContactDrawer from '@/acid-fit/components/ExitContactDrawer.vue'
import GuideDialogBar from '@/acid-fit/components/GuideDialogBar.vue'
import GymCanvas from '@/acid-fit/components/GymCanvas.vue'
import PrWallModal from '@/acid-fit/components/PrWallModal.vue'
import StationHudPanel from '@/acid-fit/components/StationHudPanel.vue'
import { useGymController } from '@/acid-fit/composables/useGymController'
import { useLocale } from '@/composables/useLocale'
import { getGymStations } from '@/data/localized'

const { locale, toggleLocale, t } = useLocale()

const {
  camera,
  activeStationId,
  activeStation,
  lookingAtPc,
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

const localizedActiveStation = computed(() => {
  const list = getGymStations(locale.value)
  return list.find((s) => s.id === activeStationId.value) ?? activeStation.value
})

const prWallOpen = ref(false)
const prWallProjectSlug = ref<string | null>(null)
const contactOpen = ref(false)
const mobileSheetOpen = ref(false)

function openProject(slug: string): void {
  mobileSheetOpen.value = false
  prWallProjectSlug.value = slug
  prWallOpen.value = true
}

function openPrWall(): void {
  mobileSheetOpen.value = false
  prWallProjectSlug.value = null
  prWallOpen.value = true
}

function openContact(): void {
  mobileSheetOpen.value = false
  contactOpen.value = true
}

function redirectToIdePortfolio(): void {
  window.location.assign(import.meta.env.BASE_URL)
}

function handleGlobalKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    prWallOpen.value = false
    contactOpen.value = false
    mobileSheetOpen.value = false
    return
  }

  const target = event.target as HTMLElement | null
  if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return

  if (
    event.key.toLowerCase() === 'e' &&
    lookingAtPc.value &&
    !prWallOpen.value &&
    !contactOpen.value
  ) {
    event.preventDefault()
    redirectToIdePortfolio()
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
      :locale="locale"
      :step-frame="step"
      @dash-station="dashToStation"
      @rotate="rotateBy"
      @key-change="setKeyState"
      @reset-keys="resetKeys"
    />

    <header
      class="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-start justify-between gap-2 p-2.5 sm:gap-4 sm:p-4"
    >
      <div class="pointer-events-auto flex shrink-0 items-center gap-2">
        <div
          class="rounded-lg border border-[#eef0f5]/10 bg-[#14161b]/90 px-3 py-1.5 backdrop-blur-sm sm:px-3.5 sm:py-2"
        >
          <p class="font-sans text-xs font-bold tracking-tight sm:text-sm">
            <span class="text-[#ff6b00]">ACID</span><span class="text-[#f4f5f7]">-FIT</span>
            <span
              class="ml-1.5 font-mono text-[10px] font-normal text-[#9ca4b4] sm:ml-2 sm:text-[11px]"
            >
              Noa Gaillard
            </span>
          </p>
        </div>

        <button
          type="button"
          :aria-label="t('Passer en anglais', 'Switch to French')"
          :title="t('Switch to English', 'Passer en français')"
          class="rounded-lg border border-[#eef0f5]/12 bg-[#14161b]/90 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#e4e7ee] backdrop-blur-sm transition-colors hover:border-[#ff6b00]/60 hover:text-[#ff8533] sm:py-2"
          @click="toggleLocale"
        >
          {{ locale === 'fr' ? 'EN' : 'FR' }}
        </button>
      </div>

      <!-- Desktop floating station card -->
      <div class="hidden md:block">
        <StationHudPanel
          :station="localizedActiveStation"
          :expanded="hudVisible"
          @toggle-expanded="hudVisible = !hudVisible"
          @open-project="openProject"
          @open-pr-wall="openPrWall"
          @open-contact="openContact"
        />
      </div>
    </header>

    <!-- Mobile bottom sheet for station details with smooth backdrop fade + slide-up -->
    <Transition name="sheet">
      <div
        v-if="mobileSheetOpen"
        role="dialog"
        aria-modal="true"
        :aria-label="t('Détails de la station', 'Station details')"
        class="fixed inset-0 z-40 flex items-end bg-[#0b0d12]/70 backdrop-blur-xs md:hidden"
        @click.self="mobileSheetOpen = false"
      >
        <StationHudPanel
          :station="localizedActiveStation"
          :expanded="true"
          :mobile-sheet="true"
          @toggle-expanded="mobileSheetOpen = false"
          @open-project="openProject"
          @open-pr-wall="openPrWall"
          @open-contact="openContact"
        />
      </div>
    </Transition>

    <ControlsTutorialOverlay :visible="!hasMoved" :mode="navigationMode" />

    <Transition
      enter-active-class="transition-all duration-200"
      leave-active-class="transition-all duration-150"
      enter-from-class="opacity-0 translate-y-2"
      leave-to-class="opacity-0 translate-y-2"
    >
      <div
        v-if="lookingAtPc && !prWallOpen && !contactOpen && !mobileSheetOpen"
        class="pointer-events-none fixed inset-x-0 bottom-32 z-30 flex justify-center px-4 sm:bottom-44"
      >
        <button
          type="button"
          class="pointer-events-auto flex items-center gap-3 rounded-lg border border-[#ff6b00]/70 bg-[#14161b]/95 px-4 py-2.5 text-left shadow-xl backdrop-blur-sm transition-colors hover:bg-[#1b1f28]"
          @click="redirectToIdePortfolio"
        >
          <kbd
            class="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[#ff6b00] bg-[#ff6b00]/15 font-mono text-xs font-bold text-[#ff8533]"
          >
            E
          </kbd>
          <span>
            <span class="flex items-center gap-1.5 text-xs font-semibold text-[#f4f5f7]">
              <Monitor class="h-3.5 w-3.5 text-[#ff6b00]" />
              {{ t('Ouvrir le portfolio IDE IA', 'Open AI IDE portfolio') }}
            </span>
            <span class="block text-[11px] text-[#9ca4b4]">
              {{ t('Redirection vers la version classique', 'Redirects to the classic version') }}
            </span>
          </span>
        </button>
      </div>
    </Transition>

    <footer class="pointer-events-none fixed inset-x-0 bottom-0 z-30 p-2 sm:p-4">
      <GuideDialogBar
        :active-station="localizedActiveStation"
        @select-station="dashToStation"
        @open-station-details="mobileSheetOpen = true"
        @open-pr-wall="openPrWall"
        @open-contact="openContact"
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

<style scoped>
.sheet-enter-active,
.sheet-leave-active {
  transition: opacity 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

.sheet-enter-active :deep(.sheet-panel),
.sheet-leave-active :deep(.sheet-panel) {
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.sheet-leave-active :deep(.sheet-panel) {
  transition-duration: 200ms;
}

.sheet-enter-from,
.sheet-leave-to {
  opacity: 0;
}

.sheet-enter-from :deep(.sheet-panel),
.sheet-leave-to :deep(.sheet-panel) {
  transform: translateY(100%);
}
</style>
