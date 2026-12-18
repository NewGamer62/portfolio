import { describe, expect, it } from 'vitest'
import {
  clampToCorridor,
  mapKeyToAction,
  useGymController,
} from '@/acid-fit/composables/useGymController'
import { GYM_CORRIDOR_BOUNDS, gymStations } from '@/acid-fit/data/gymStations'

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

  it('clamps coordinates inside the guided corridor', () => {
    const clamped = clampToCorridor(99, -99)
    expect(clamped.x).toBe(GYM_CORRIDOR_BOUNDS.maxX)
    expect(clamped.z).toBe(GYM_CORRIDOR_BOUNDS.minZ)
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

  it('walks forward inside the corridor and keeps coordinates clamped', () => {
    const ctrl = useGymController('desktop')
    ctrl.camera.value.yaw = 0
    ctrl.setKeyState('z', true)

    for (let i = 0; i < 100; i++) {
      ctrl.step(0.1)
    }

    expect(ctrl.camera.value.z).toBe(GYM_CORRIDOR_BOUNDS.minZ)
    expect(ctrl.activeStationId.value).toBe('pr-wall')
  })
})
