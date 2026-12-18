import * as THREE from 'three'
import type { GymStationId } from '@/acid-fit/types/gym'

function flatMat(
  color: number,
  roughness = 0.72,
  metalness = 0.2,
  emissive = 0x000000,
  emissiveIntensity = 0,
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    flatShading: true,
    emissive,
    emissiveIntensity,
  })
}

function tagStation(group: THREE.Group, stationId: GymStationId): THREE.Group {
  group.userData.stationId = stationId
  group.traverse((child) => {
    child.userData.stationId = stationId
  })
  return group
}

export function buildReceptionDesk(): THREE.Group {
  const group = new THREE.Group()
  const bodyMat = flatMat(0x1c2028, 0.78, 0.1)
  const topMat = flatMat(0x2a303b, 0.65, 0.15)
  const orangeMat = flatMat(0xff6b00, 0.45, 0.15, 0xff6b00, 0.2)
  const screenMat = flatMat(0x12151c, 0.3, 0.2, 0xff6b00, 0.25)

  const base = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.05, 0.75), bodyMat)
  base.position.set(0, 0.525, 0)
  group.add(base)

  const counterTop = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 0.85), topMat)
  counterTop.position.set(0, 1.08, 0)
  group.add(counterTop)

  const strip = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.08, 0.04), orangeMat)
  strip.position.set(0, 0.88, 0.38)
  group.add(strip)

  const monitor = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.34, 0.04), screenMat)
  monitor.position.set(0.35, 1.35, -0.05)
  monitor.rotation.y = -0.25
  group.add(monitor)

  const stand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.08), topMat)
  stand.position.set(0.35, 1.16, -0.05)
  group.add(stand)

  return tagStation(group, 'welcome')
}

export function buildSquatRack(): THREE.Group {
  const group = new THREE.Group()
  const orangeMat = flatMat(0xff6b00, 0.45, 0.25)
  const steelMat = flatMat(0x242933, 0.55, 0.5)
  const chromeMat = flatMat(0x9aa3b2, 0.3, 0.85)
  const plateMat = flatMat(0x161920, 0.8, 0.15)

  // Base rails
  for (const z of [-0.62, 0.62]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.09, 0.1), steelMat)
    rail.position.set(0, 0.045, z)
    group.add(rail)
  }

  // 4 orange uprights
  for (const x of [-0.65, 0.65]) {
    for (const z of [-0.6, 0.6]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.25, 0.1), orangeMat)
      post.position.set(x, 1.15, z)
      group.add(post)
    }
  }

  // Top crossbars
  for (const z of [-0.6, 0.6]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.09, 0.09), steelMat)
    bar.position.set(0, 2.26, z)
    group.add(bar)
  }
  for (const x of [-0.65, 0.65]) {
    const sideBar = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 1.25), steelMat)
    sideBar.position.set(x, 2.26, 0)
    group.add(sideBar)
  }

  // Safety spotter arms
  for (const z of [-0.6, 0.6]) {
    const spotter = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.06, 0.07), steelMat)
    spotter.position.set(0, 0.85, z)
    group.add(spotter)
  }

  // Barbell + loaded low-poly plates (oriented along Z so facing corridor)
  const barbell = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 2.35, 8), chromeMat)
  barbell.rotation.x = Math.PI / 2
  barbell.position.set(0.32, 1.48, 0)
  group.add(barbell)

  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const radius = 0.24 - i * 0.025
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 0.05, 10), plateMat)
      plate.rotation.x = Math.PI / 2
      plate.position.set(0.32, 1.48, side * (0.82 + i * 0.065))
      group.add(plate)
    }
  }

  return tagStation(group, 'backend')
}

export function buildLegPress(): THREE.Group {
  const group = new THREE.Group()
  const orangeMat = flatMat(0xff6b00, 0.48, 0.22)
  const steelMat = flatMat(0x232832, 0.55, 0.45)
  const padMat = flatMat(0x161920, 0.88, 0.05)
  const plateMat = flatMat(0x181c24, 0.8, 0.15)

  // Base platform
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.1, 1.2), steelMat)
  base.position.set(0, 0.05, 0)
  group.add(base)

  // Angled twin guide rails (facing corridor -X)
  for (const z of [-0.36, 0.36]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.08, 0.08), orangeMat)
    rail.position.set(-0.05, 0.92, z)
    rail.rotation.z = -0.62
    group.add(rail)
  }

  // Back support posts
  for (const z of [-0.36, 0.36]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.55, 0.09), steelMat)
    post.position.set(-0.78, 0.8, z)
    group.add(post)
  }

  // Seat & backrest pads
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.12, 0.62), padMat)
  seat.position.set(0.52, 0.46, 0)
  seat.rotation.z = 0.2
  group.add(seat)

  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.12, 0.62), padMat)
  backrest.position.set(0.86, 0.78, 0)
  backrest.rotation.z = 1.02
  group.add(backrest)

  // Sled footplate
  const footplate = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.72, 0.88), steelMat)
  footplate.position.set(-0.34, 1.12, 0)
  footplate.rotation.z = -0.62
  group.add(footplate)

  // Loaded weight plates on sled
  for (const side of [-1, 1]) {
    for (let i = 0; i < 2; i++) {
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 10), plateMat)
      plate.rotation.x = Math.PI / 2
      plate.position.set(-0.42, 1.18, side * (0.52 + i * 0.065))
      group.add(plate)
    }
  }

  return tagStation(group, 'databases')
}

export function buildCableCrossover(): THREE.Group {
  const group = new THREE.Group()
  const orangeMat = flatMat(0xff6b00, 0.45, 0.25)
  const steelMat = flatMat(0x242933, 0.55, 0.5)
  const stackMat = flatMat(0x161920, 0.75, 0.2)
  const cableMat = flatMat(0x9ca4b3, 0.35, 0.8)

  // Two side towers along Z
  for (const z of [-1.25, 1.25]) {
    const towerFrame = new THREE.Mesh(new THREE.BoxGeometry(0.55, 2.35, 0.45), steelMat)
    towerFrame.position.set(0, 1.175, z)
    group.add(towerFrame)

    const accent = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.35, 0.1), orangeMat)
    accent.position.set(0.25, 1.175, z)
    group.add(accent)

    // Weight stack plates
    for (let i = 0; i < 7; i++) {
      const brick = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.09, 0.26), stackMat)
      brick.position.set(0, 0.25 + i * 0.12, z)
      group.add(brick)
    }

    // Pulley cable & handle
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.9, 5), cableMat)
    cable.position.set(0.35, 1.75, z * 0.78)
    cable.rotation.x = z > 0 ? 0.25 : -0.25
    group.add(cable)

    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.06), orangeMat)
    handle.position.set(0.35, 1.28, z * 0.7)
    group.add(handle)
  }

  // Top bridge beam
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 2.75), orangeMat)
  bridge.position.set(0, 2.32, 0)
  group.add(bridge)

  return tagStation(group, 'frontend')
}

export function buildBenchAndFocusStation(): THREE.Group {
  const group = new THREE.Group()
  const orangeMat = flatMat(0xff6b00, 0.48, 0.2)
  const steelMat = flatMat(0x232832, 0.55, 0.45)
  const padMat = flatMat(0x161920, 0.88, 0.05)
  const chromeMat = flatMat(0xa3acb9, 0.3, 0.8)

  // Flat bench frame + pad
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.09, 0.32), orangeMat)
  frame.position.set(-0.2, 0.34, 0)
  group.add(frame)

  for (const x of [-0.72, 0.32]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.34, 0.42), steelMat)
    leg.position.set(x, 0.17, 0)
    group.add(leg)
  }

  const pad = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.11, 0.38), padMat)
  pad.position.set(-0.2, 0.44, 0)
  group.add(pad)

  // Dumbbell rack behind bench
  const rack = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.78, 1.7), steelMat)
  rack.position.set(0.65, 0.39, 0)
  group.add(rack)

  const rackAccent = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.06, 1.72), orangeMat)
  rackAccent.position.set(0.65, 0.76, 0)
  group.add(rackAccent)

  for (let i = 0; i < 4; i++) {
    const z = -0.58 + i * 0.39
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.32, 6), chromeMat)
    bar.rotation.z = Math.PI / 2
    bar.position.set(0.62, 0.88, z)
    group.add(bar)

    for (const side of [-1, 1]) {
      const weight = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.07, 6), padMat)
      weight.rotation.z = Math.PI / 2
      weight.position.set(0.62 + side * 0.13, 0.88, z)
      group.add(weight)
    }
  }

  return tagStation(group, 'ai')
}

export function buildCardioZone(): THREE.Group {
  const group = new THREE.Group()
  const orangeMat = flatMat(0xff6b00, 0.45, 0.2)
  const steelMat = flatMat(0x232832, 0.55, 0.45)
  const beltMat = flatMat(0x14171d, 0.9, 0.05)
  const screenMat = flatMat(0x161a22, 0.3, 0.2, 0xff6b00, 0.35)

  for (const z of [-0.62, 0.62]) {
    const treadmill = new THREE.Group()
    treadmill.position.set(0, 0, z)

    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.14, 0.78), steelMat)
    deck.position.set(0, 0.07, 0)
    treadmill.add(deck)

    const belt = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.02, 0.58), beltMat)
    belt.position.set(0.1, 0.15, 0)
    treadmill.add(belt)

    for (const side of [-0.36, 0.36]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.18, 0.08), orangeMat)
      rail.position.set(-0.76, 0.68, side)
      rail.rotation.z = -0.14
      treadmill.add(rail)
    }

    const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.36, 0.76), steelMat)
    consoleBox.position.set(-0.72, 1.24, 0)
    consoleBox.rotation.z = -0.35
    treadmill.add(consoleBox)

    const display = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.52), screenMat)
    display.position.set(-0.6, 1.27, 0)
    display.rotation.z = -0.35
    treadmill.add(display)

    group.add(treadmill)
  }

  return tagStation(group, 'devops')
}

export function buildPrWall(): THREE.Group {
  const group = new THREE.Group()
  const boardMat = flatMat(0x181c24, 0.75, 0.15)
  const frameMat = flatMat(0xff6b00, 0.45, 0.2, 0xff6b00, 0.25)
  const deskMat = flatMat(0x20252f, 0.7, 0.2)

  // Three sleek record panels mounted at the back
  for (const x of [-2.05, 0, 2.05]) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.25, 0.08), boardMat)
    panel.position.set(x, 1.55, 0)
    group.add(panel)

    const topBar = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.06, 0.1), frameMat)
    topBar.position.set(x, 2.18, 0.01)
    group.add(topBar)
  }

  // Exit / CV counter below
  const counter = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.92, 0.65), deskMat)
  counter.position.set(0, 0.46, 0.85)
  group.add(counter)

  const counterAccent = new THREE.Mesh(new THREE.BoxGeometry(2.62, 0.05, 0.67), frameMat)
  counterAccent.position.set(0, 0.93, 0.85)
  group.add(counterAccent)

  return tagStation(group, 'pr-wall')
}
