<script setup lang="ts">
import * as THREE from 'three'
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { gymStations } from '@/acid-fit/data/gymStations'
import { createGymScene, type GymSceneHandle } from '@/acid-fit/engine/createGymScene'
import type { CameraState, GymStationId, NavigationMode } from '@/acid-fit/types/gym'
import type { Locale } from '@/composables/useLocale'

interface Props {
  cameraState: CameraState
  activeStationId: GymStationId
  navigationMode: NavigationMode
  isWalking: boolean
  locale: Locale
  stepFrame: (dt: number) => void
}

const props = defineProps<Props>()

const emit = defineEmits<{
  dashStation: [stationId: GymStationId]
  rotate: [deltaYaw: number, deltaPitch: number]
  keyChange: [key: string, pressed: boolean]
  resetKeys: []
}>()

const containerRef = ref<HTMLDivElement | null>(null)
const webglUnavailable = ref(false)
const hoveredStationId = ref<GymStationId | null>(null)

let renderer: THREE.WebGLRenderer | null = null
let camera: THREE.PerspectiveCamera | null = null
let gymScene: GymSceneHandle | null = null
let rafId: number | null = null
let lastTime = 0
let elapsed = 0

const raycaster = new THREE.Raycaster()
const pointerNdc = new THREE.Vector2()
const cameraVec = new THREE.Vector3()

let isDragging = false
let pointerDownX = 0
let pointerDownY = 0
let lastPointerX = 0
let lastPointerY = 0
let dragDistance = 0

function pickStationAt(clientX: number, clientY: number): GymStationId | null {
  if (!renderer || !camera || !gymScene) return null
  const rect = renderer.domElement.getBoundingClientRect()
  if (rect.width === 0 || rect.height === 0) return null

  pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1
  pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1

  raycaster.setFromCamera(pointerNdc, camera)
  const hits = raycaster.intersectObjects(gymScene.interactiveObjects, true)
  for (const hit of hits) {
    if (!hit.object.visible) continue
    const stationId = hit.object.userData.stationId as GymStationId | undefined
    if (stationId) return stationId
  }
  return null
}

function handlePointerDown(event: PointerEvent): void {
  if (event.button !== 0 && event.pointerType === 'mouse') return
  isDragging = true
  pointerDownX = event.clientX
  pointerDownY = event.clientY
  lastPointerX = event.clientX
  lastPointerY = event.clientY
  dragDistance = 0
}

function handlePointerMove(event: PointerEvent): void {
  if (isDragging) {
    const dx = event.clientX - lastPointerX
    const dy = event.clientY - lastPointerY
    dragDistance += Math.hypot(event.clientX - pointerDownX, event.clientY - pointerDownY)
    lastPointerX = event.clientX
    lastPointerY = event.clientY
    emit('rotate', dx * 0.0042, dy * 0.0038)
    return
  }

  if (event.pointerType === 'mouse') {
    hoveredStationId.value = pickStationAt(event.clientX, event.clientY)
  }
}

function handlePointerUp(event: PointerEvent): void {
  if (!isDragging) return
  isDragging = false

  if (dragDistance < 8) {
    const picked = pickStationAt(event.clientX, event.clientY)
    if (picked) {
      emit('dashStation', picked)
    }
  }
}

function handleKeyDown(event: KeyboardEvent): void {
  const target = event.target as HTMLElement | null
  if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return
  emit('keyChange', event.key, true)
}

function handleKeyUp(event: KeyboardEvent): void {
  emit('keyChange', event.key, false)
}

function handleWindowBlur(): void {
  isDragging = false
  emit('resetKeys')
}

function computeResponsiveFov(width: number, height: number): number {
  const aspect = width / Math.max(height, 1)
  if (aspect < 0.75) return 82
  if (aspect < 1) return 74
  return 64
}

function handleResize(): void {
  if (!containerRef.value || !renderer || !camera) return
  const width = containerRef.value.clientWidth
  const height = containerRef.value.clientHeight
  if (width === 0 || height === 0) return
  camera.fov = computeResponsiveFov(width, height)
  camera.aspect = width / height
  camera.updateProjectionMatrix()
  renderer.setSize(width, height)
}

function animate(now: number): void {
  rafId = window.requestAnimationFrame(animate)
  if (!renderer || !camera || !gymScene) return

  const dt = lastTime === 0 ? 0.016 : (now - lastTime) / 1000
  lastTime = now
  elapsed += Math.min(dt, 0.1)

  props.stepFrame(dt)

  camera.position.set(props.cameraState.x, props.cameraState.y, props.cameraState.z)
  camera.rotation.order = 'YXZ'
  camera.rotation.y = props.cameraState.yaw
  camera.rotation.x = props.cameraState.pitch

  cameraVec.copy(camera.position)
  gymScene.update(
    elapsed,
    props.activeStationId,
    hoveredStationId.value,
    cameraVec,
    props.cameraState.yaw,
    props.isWalking,
    props.navigationMode === 'touch',
  )
  renderer.render(gymScene.scene, camera)
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
  window.addEventListener('keyup', handleKeyUp)
  window.addEventListener('blur', handleWindowBlur)
  window.addEventListener('resize', handleResize)

  const container = containerRef.value
  if (!container) return

  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(
      container.clientWidth || window.innerWidth,
      container.clientHeight || window.innerHeight,
    )
    renderer.outputColorSpace = THREE.SRGBColorSpace
    container.appendChild(renderer.domElement)

    const initWidth = container.clientWidth || window.innerWidth
    const initHeight = container.clientHeight || window.innerHeight
    camera = new THREE.PerspectiveCamera(
      computeResponsiveFov(initWidth, initHeight),
      initWidth / Math.max(initHeight, 1),
      0.08,
      65,
    )
    gymScene = createGymScene(props.locale)
    rafId = window.requestAnimationFrame(animate)
  } catch {
    webglUnavailable.value = true
  }
})

watch(
  () => props.locale,
  (nextLocale) => {
    gymScene?.setLocale(nextLocale)
  },
)

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
  window.removeEventListener('keyup', handleKeyUp)
  window.removeEventListener('blur', handleWindowBlur)
  window.removeEventListener('resize', handleResize)

  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
  }
  gymScene?.dispose()
  if (renderer) {
    renderer.dispose()
    renderer.domElement.remove()
  }
})
</script>

<template>
  <div
    ref="containerRef"
    class="relative h-full w-full touch-none select-none overflow-hidden bg-[#14161b]"
    :class="hoveredStationId ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'"
    @pointerdown="handlePointerDown"
    @pointermove="handlePointerMove"
    @pointerup="handlePointerUp"
    @pointercancel="isDragging = false"
  >
    <div
      v-if="webglUnavailable"
      class="flex h-full w-full flex-col items-center justify-center px-6 py-12 text-center"
    >
      <div class="w-full max-w-2xl rounded-lg border border-[#eef0f5]/10 bg-[#1a1d25] p-6">
        <p class="font-mono text-xs uppercase tracking-wider text-[#ff6b00]">
          Plan 2D de secours · Acid-Fit
        </p>
        <h2 class="mt-2 text-lg font-semibold text-[#f4f5f7]">
          Rendu WebGL indisponible sur ce navigateur
        </h2>
        <p class="mt-1 text-sm text-[#a1a8b8]">
          Sélectionne directement une station de la salle pour consulter le parcours complet.
        </p>
        <div class="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            v-for="station in gymStations"
            :key="station.id"
            type="button"
            class="rounded-md border px-3.5 py-2.5 text-left transition-colors"
            :class="
              station.id === activeStationId
                ? 'border-[#ff6b00] bg-[#ff6b00]/15 text-[#f4f5f7]'
                : 'border-[#eef0f5]/10 bg-[#14161b] text-[#c7cdd9] hover:border-[#eef0f5]/25'
            "
            @click="emit('dashStation', station.id)"
          >
            <span class="block text-sm font-medium">{{ station.machineName }}</span>
            <span class="block text-xs text-[#8f97a8]">{{ station.skillTitle }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
