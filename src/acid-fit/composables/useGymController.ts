import { computed, ref } from 'vue'
import {
  GYM_CORRIDOR_BOUNDS,
  GYM_EYE_HEIGHT,
  GYM_OBSTACLES,
  gymStations,
} from '@/acid-fit/data/gymStations'
import type {
  CameraState,
  CorridorBounds,
  GymStation,
  GymStationId,
  NavigationMode,
  ObstacleBox,
  Vec3,
} from '@/acid-fit/types/gym'

export interface MovementKeys {
  forward: boolean
  backward: boolean
  left: boolean
  right: boolean
  turnLeft: boolean
  turnRight: boolean
}

interface DashTransition {
  startX: number
  startZ: number
  startYaw: number
  startPitch: number
  targetX: number
  targetZ: number
  targetYaw: number
  targetPitch: number
  elapsed: number
  duration: number
  targetStationId: GymStationId
}

const WALK_SPEED = 4.6
const KEY_TURN_SPEED = 1.65
export const MIN_PITCH = -1.32
export const MAX_PITCH = 1.05
export const RECEPTION_PC_POSITION: Vec3 = { x: -5.08, y: 1.43, z: 6.82 }
const RECEPTION_PC_MAX_DISTANCE = 4.4
const RECEPTION_PC_MIN_DOT = 0.86
const PROXIMITY_RADIUS = 2.8
const DASH_DURATION = 0.65

export function isLookingAtReceptionPc(camera: CameraState): boolean {
  const dx = RECEPTION_PC_POSITION.x - camera.x
  const dy = RECEPTION_PC_POSITION.y - camera.y
  const dz = RECEPTION_PC_POSITION.z - camera.z
  const dist = Math.hypot(dx, dy, dz)
  if (dist > RECEPTION_PC_MAX_DISTANCE || dist < 0.001) return false

  // Camera forward unit vector for Euler order YXZ
  const cosPitch = Math.cos(camera.pitch)
  const fx = -Math.sin(camera.yaw) * cosPitch
  const fy = Math.sin(camera.pitch)
  const fz = -Math.cos(camera.yaw) * cosPitch

  const dot = (dx * fx + dy * fy + dz * fz) / dist
  return dot >= RECEPTION_PC_MIN_DOT
}

export function clampToCorridor(
  x: number,
  z: number,
  bounds: CorridorBounds = GYM_CORRIDOR_BOUNDS,
): { x: number; z: number } {
  return {
    x: Math.min(bounds.maxX, Math.max(bounds.minX, x)),
    z: Math.min(bounds.maxZ, Math.max(bounds.minZ, z)),
  }
}

export function isInsideObstacle(
  x: number,
  z: number,
  obstacles: ObstacleBox[] = GYM_OBSTACLES,
): boolean {
  return obstacles.some((box) => x >= box.minX && x <= box.maxX && z >= box.minZ && z <= box.maxZ)
}

export function resolveGymPosition(
  prevX: number,
  prevZ: number,
  nextX: number,
  nextZ: number,
  bounds: CorridorBounds = GYM_CORRIDOR_BOUNDS,
  obstacles: ObstacleBox[] = GYM_OBSTACLES,
): { x: number; z: number } {
  const clamped = clampToCorridor(nextX, nextZ, bounds)

  if (!isInsideObstacle(clamped.x, clamped.z, obstacles)) {
    return clamped
  }

  // Slide along X axis if Z is blocked
  const slideX = clampToCorridor(nextX, prevZ, bounds)
  if (!isInsideObstacle(slideX.x, slideX.z, obstacles)) {
    return slideX
  }

  // Slide along Z axis if X is blocked
  const slideZ = clampToCorridor(prevX, nextZ, bounds)
  if (!isInsideObstacle(slideZ.x, slideZ.z, obstacles)) {
    return slideZ
  }

  return { x: prevX, z: prevZ }
}

export function computeLookAngles(from: Vec3, target: Vec3): { yaw: number; pitch: number } {
  const dx = target.x - from.x
  const dy = target.y - from.y
  const dz = target.z - from.z
  const horizontalDist = Math.hypot(dx, dz) || 0.0001
  // Three.js default camera looks down -Z, yaw = 0 faces -Z
  const yaw = Math.atan2(-dx, -dz)
  const pitch = Math.max(MIN_PITCH, Math.min(MAX_PITCH, Math.atan2(dy, horizontalDist)))
  return { yaw, pitch }
}

function shortestAngleDelta(from: number, to: number): number {
  let diff = (to - from) % (Math.PI * 2)
  if (diff > Math.PI) diff -= Math.PI * 2
  if (diff < -Math.PI) diff += Math.PI * 2
  return diff
}

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3
}

export function findNearestStation(
  x: number,
  z: number,
  stations: GymStation[] = gymStations,
  maxDistance: number = PROXIMITY_RADIUS,
): GymStation | null {
  let closest: GymStation | null = null
  let bestDist = maxDistance

  for (const station of stations) {
    const dist = Math.hypot(station.standPosition.x - x, station.standPosition.z - z)
    if (dist <= bestDist) {
      bestDist = dist
      closest = station
    }
  }

  return closest
}

export function mapKeyToAction(key: string): keyof MovementKeys | null {
  const normalized = key.toLowerCase()
  if (normalized === 'z' || normalized === 'w' || normalized === 'arrowup') return 'forward'
  if (normalized === 's' || normalized === 'arrowdown') return 'backward'
  if (normalized === 'q' || normalized === 'a') return 'left'
  if (normalized === 'd') return 'right'
  if (normalized === 'arrowleft') return 'turnLeft'
  if (normalized === 'arrowright') return 'turnRight'
  return null
}

export function useGymController(initialMode: NavigationMode = 'desktop') {
  const initialStation = gymStations[0]!
  const initialAngles = computeLookAngles(initialStation.standPosition, initialStation.lookAt)

  const camera = ref<CameraState>({
    x: initialStation.standPosition.x,
    y: GYM_EYE_HEIGHT,
    z: initialStation.standPosition.z,
    yaw: initialAngles.yaw,
    pitch: initialAngles.pitch,
  })

  const activeStationId = ref<GymStationId>(initialStation.id)
  const hasMoved = ref(false)
  const navigationMode = ref<NavigationMode>(initialMode)
  const isDashing = ref(false)
  const isWalking = ref(false)
  const hudVisible = ref(true)

  const keys: MovementKeys = {
    forward: false,
    backward: false,
    left: false,
    right: false,
    turnLeft: false,
    turnRight: false,
  }

  let activeDash: DashTransition | null = null

  const activeStation = computed<GymStation>(() => {
    return gymStations.find((s) => s.id === activeStationId.value) ?? initialStation
  })

  const lookingAtPc = computed<boolean>(() => isLookingAtReceptionPc(camera.value))

  function markMoved(): void {
    if (!hasMoved.value) {
      hasMoved.value = true
    }
  }

  function setKeyState(key: string, pressed: boolean): boolean {
    const action = mapKeyToAction(key)
    if (!action) return false
    keys[action] = pressed
    if (pressed) {
      activeDash = null
      isDashing.value = false
      markMoved()
    }
    return true
  }

  function resetKeys(): void {
    keys.forward = false
    keys.backward = false
    keys.left = false
    keys.right = false
    keys.turnLeft = false
    keys.turnRight = false
    isWalking.value = false
  }

  function rotateBy(deltaYaw: number, deltaPitch: number): void {
    if (activeDash) {
      activeDash = null
      isDashing.value = false
    }
    camera.value.yaw += deltaYaw
    camera.value.pitch = Math.max(MIN_PITCH, Math.min(MAX_PITCH, camera.value.pitch + deltaPitch))
    if (Math.abs(deltaYaw) > 0.002 || Math.abs(deltaPitch) > 0.002) {
      markMoved()
    }
  }

  function dashToStation(stationId: GymStationId): void {
    const target = gymStations.find((s) => s.id === stationId)
    if (!target) return

    const clamped = clampToCorridor(target.standPosition.x, target.standPosition.z)
    const targetAngles = computeLookAngles(
      { x: clamped.x, y: GYM_EYE_HEIGHT, z: clamped.z },
      target.lookAt,
    )

    activeDash = {
      startX: camera.value.x,
      startZ: camera.value.z,
      startYaw: camera.value.yaw,
      startPitch: camera.value.pitch,
      targetX: clamped.x,
      targetZ: clamped.z,
      targetYaw: targetAngles.yaw,
      targetPitch: targetAngles.pitch,
      elapsed: 0,
      duration: DASH_DURATION,
      targetStationId: target.id,
    }
    isDashing.value = true
    isWalking.value = true
    activeStationId.value = target.id
    if (navigationMode.value === 'desktop') {
      hudVisible.value = true
    }
    markMoved()
  }

  function step(deltaSeconds: number): void {
    const dt = Math.min(Math.max(deltaSeconds, 0), 0.1)

    if (activeDash) {
      activeDash.elapsed += dt
      const progress = Math.min(activeDash.elapsed / activeDash.duration, 1)
      const eased = easeOutCubic(progress)

      camera.value.x = activeDash.startX + (activeDash.targetX - activeDash.startX) * eased
      camera.value.z = activeDash.startZ + (activeDash.targetZ - activeDash.startZ) * eased
      camera.value.yaw =
        activeDash.startYaw + shortestAngleDelta(activeDash.startYaw, activeDash.targetYaw) * eased
      camera.value.pitch =
        activeDash.startPitch + (activeDash.targetPitch - activeDash.startPitch) * eased

      if (progress >= 1) {
        activeStationId.value = activeDash.targetStationId
        activeDash = null
        isDashing.value = false
        isWalking.value = false
      }
      return
    }

    if (keys.turnLeft) {
      camera.value.yaw += KEY_TURN_SPEED * dt
    }
    if (keys.turnRight) {
      camera.value.yaw -= KEY_TURN_SPEED * dt
    }

    const forwardInput = (keys.forward ? 1 : 0) - (keys.backward ? 1 : 0)
    const strafeInput = (keys.right ? 1 : 0) - (keys.left ? 1 : 0)

    if (forwardInput !== 0 || strafeInput !== 0) {
      const length = Math.hypot(forwardInput, strafeInput)
      const normForward = forwardInput / length
      const normStrafe = strafeInput / length

      const sinYaw = Math.sin(camera.value.yaw)
      const cosYaw = Math.cos(camera.value.yaw)

      const dx = (-sinYaw * normForward + cosYaw * normStrafe) * WALK_SPEED * dt
      const dz = (-cosYaw * normForward - sinYaw * normStrafe) * WALK_SPEED * dt

      const resolved = resolveGymPosition(
        camera.value.x,
        camera.value.z,
        camera.value.x + dx,
        camera.value.z + dz,
      )
      const moved = Math.hypot(resolved.x - camera.value.x, resolved.z - camera.value.z) > 0.0005
      isWalking.value = moved
      camera.value.x = resolved.x
      camera.value.z = resolved.z

      const nearest = findNearestStation(resolved.x, resolved.z)
      if (nearest && nearest.id !== activeStationId.value) {
        activeStationId.value = nearest.id
        if (navigationMode.value === 'desktop') {
          hudVisible.value = true
        }
      }
    } else {
      isWalking.value = false
    }
  }

  function setNavigationMode(mode: NavigationMode): void {
    navigationMode.value = mode
  }

  return {
    camera,
    activeStationId,
    activeStation,
    lookingAtPc,
    hasMoved,
    navigationMode,
    isDashing,
    isWalking,
    hudVisible,
    setKeyState,
    resetKeys,
    rotateBy,
    dashToStation,
    step,
    setNavigationMode,
  }
}
