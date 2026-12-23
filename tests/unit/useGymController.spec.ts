import { describe, expect, it } from 'vitest'
import {
  clampToCorridor,
  computeLookAngles,
  isInsideObstacle,
  isLookingAtReceptionPc,
  mapKeyToAction,
  MAX_PITCH,
  MIN_PITCH,
  RECEPTION_PC_POSITION,
  resolveGymPosition,
  useGymController,
} from '@/acid-fit/composables/useGymController'
import { GYM_CORRIDOR_BOUNDS, GYM_OBSTACLES, gymStations } from '@/acid-fit/data/gymStations'

describe('useGymController', () => {
  it('maps ZQSD, WASD and arrow keys consistently', () => {
    expect(mapKeyToAction('z')).toBe('forward')
    expect(mapKeyToAction('W')).toBe('forward')
    expect(mapKeyToAction('ArrowUp')).toBe('forward')
    expect(mapKeyToAction('s')).toBe('backward')
    expect(mapKeyToAction('q')).toBe('left')
    expect(mapKeyToAction('a')).toBe('left')
    expect(mapKeyToAction('d')).toBe('right')
    expect(mapKeyToAction('ArrowLeft')).toBe('turnLeft')
    expect(mapKeyToAction('ArrowRight')).toBe('turnRight')
    expect(mapKeyToAction('x')).toBeNull()
  })

  it('clamps coordinates inside the walkable gym bounds', () => {
    const clamped = clampToCorridor(99, -99)
    expect(clamped.x).toBe(GYM_CORRIDOR_BOUNDS.maxX)
    expect(clamped.z).toBe(GYM_CORRIDOR_BOUNDS.minZ)
  })

  it('prevents walking through the reception desk and slides smoothly along its edge', () => {
    const desk = GYM_OBSTACLES.find((o) => o.id === 'reception')!
    const outsideZ = desk.maxZ + 0.5
    const insideZ = (desk.minZ + desk.maxZ) / 2
    const centerX = (desk.minX + desk.maxX) / 2

    // Attempting diagonal move into the desk should slide along X while staying outside Z
    const resolved = resolveGymPosition(centerX, outsideZ, centerX + 0.4, insideZ)
    expect(isInsideObstacle(resolved.x, resolved.z)).toBe(false)
    expect(resolved.z).toBe(outsideZ)
    expect(resolved.x).toBeCloseTo(centerX + 0.4, 3)
  })

  it('allows freer vertical pitch down to see first-person body and up toward ceiling', () => {
    const ctrl = useGymController('desktop')
    ctrl.rotateBy(0, -5)
    expect(ctrl.camera.value.pitch).toBe(MIN_PITCH)
    expect(ctrl.camera.value.pitch).toBeLessThan(-1.0)

    ctrl.rotateBy(0, 5)
    expect(ctrl.camera.value.pitch).toBe(MAX_PITCH)
    expect(ctrl.camera.value.pitch).toBeGreaterThan(0.9)
  })

  it('starts with hasMoved=false and hides tutorial as soon as movement starts', () => {
    const ctrl = useGymController('desktop')
    expect(ctrl.hasMoved.value).toBe(false)
    expect(ctrl.activeStationId.value).toBe('welcome')

    ctrl.setKeyState('z', true)
    expect(ctrl.hasMoved.value).toBe(true)
  })

  it('dashes smoothly to a target station and arrives at its standPosition', () => {
    const ctrl = useGymController('desktop')
    const backendStation = gymStations.find((s) => s.id === 'backend')!

    ctrl.dashToStation('backend')
    expect(ctrl.isDashing.value).toBe(true)
    expect(ctrl.hasMoved.value).toBe(true)

    for (let i = 0; i < 12; i++) {
      ctrl.step(0.08)
    }

    expect(ctrl.isDashing.value).toBe(false)
    expect(ctrl.activeStationId.value).toBe('backend')
    expect(ctrl.camera.value.x).toBeCloseTo(backendStation.standPosition.x, 3)
    expect(ctrl.camera.value.z).toBeCloseTo(backendStation.standPosition.z, 3)
  })

  it('walks forward down the central aisle and stops cleanly before the PR counter obstacle', () => {
    const ctrl = useGymController('desktop')
    ctrl.camera.value.yaw = 0
    ctrl.setKeyState('z', true)

    for (let i = 0; i < 100; i++) {
      ctrl.step(0.1)
    }

    expect(isInsideObstacle(ctrl.camera.value.x, ctrl.camera.value.z)).toBe(false)
    expect(ctrl.activeStationId.value).toBe('pr-wall')
  })

  it('detects when the visitor is close and looking at the reception PC for the [E] redirect', () => {
    const closePos = { x: -4.4, y: 1.68, z: 8.6 }
    const towardPc = computeLookAngles(closePos, RECEPTION_PC_POSITION)
    expect(
      isLookingAtReceptionPc({
        ...closePos,
        yaw: towardPc.yaw,
        pitch: towardPc.pitch,
      }),
    ).toBe(true)

    // Looking opposite direction should not trigger prompt
    expect(
      isLookingAtReceptionPc({
        ...closePos,
        yaw: towardPc.yaw + Math.PI,
        pitch: 0,
      }),
    ).toBe(false)

    // Standing far away at the PR wall should not trigger prompt
    const farPos = { x: 0, y: 1.68, z: -6.8 }
    const farTowardPc = computeLookAngles(farPos, RECEPTION_PC_POSITION)
    expect(
      isLookingAtReceptionPc({
        ...farPos,
        yaw: farTowardPc.yaw,
        pitch: farTowardPc.pitch,
      }),
    ).toBe(false)
  })

  it('keeps HUD collapsed when dashing between stations in touch mode', () => {
    const touchCtrl = useGymController('touch')
    touchCtrl.hudVisible.value = false

    touchCtrl.dashToStation('backend')
    expect(touchCtrl.hudVisible.value).toBe(false)

    const desktopCtrl = useGymController('desktop')
    desktopCtrl.hudVisible.value = false
    desktopCtrl.dashToStation('backend')
    expect(desktopCtrl.hudVisible.value).toBe(true)
  })
})
