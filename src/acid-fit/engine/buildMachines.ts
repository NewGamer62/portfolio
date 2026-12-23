import * as THREE from 'three'
import type { GymStationId } from '@/acid-fit/types/gym'
import type { Locale } from '@/composables/useLocale'

export interface LocalizableMachineHandle {
  group: THREE.Group
  setLocale: (locale: Locale) => void
}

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

function createScreenTexture(title: string, lines: string[]): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 320
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#11141c'
    ctx.fillRect(0, 0, 512, 320)

    // Header bar
    ctx.fillStyle = '#ff6b00'
    ctx.fillRect(0, 0, 512, 48)
    ctx.fillStyle = '#111318'
    ctx.font = '700 22px "IBM Plex Sans", sans-serif'
    ctx.textBaseline = 'middle'
    ctx.fillText(title, 20, 25)

    // Status indicator dot
    ctx.fillStyle = '#22c55e'
    ctx.beginPath()
    ctx.arc(482, 24, 7, 0, Math.PI * 2)
    ctx.fill()

    // Body lines
    ctx.fillStyle = '#f4f5f7'
    ctx.font = '600 24px "IBM Plex Sans", sans-serif'
    lines.forEach((line, idx) => {
      ctx.fillStyle = idx === 0 ? '#f4f5f7' : '#a6aebf'
      ctx.font =
        idx === 0 ? '600 24px "IBM Plex Sans", sans-serif' : '400 19px "IBM Plex Mono", monospace'
      ctx.fillText(line, 24, 96 + idx * 42)
    })

    // Subtle bottom bar
    ctx.fillStyle = '#232836'
    ctx.fillRect(24, 268, 464, 16)
    ctx.fillStyle = '#ff6b00'
    ctx.fillRect(24, 268, 310, 16)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createPrBoardTexture(
  category: string,
  entries: Array<{ label: string; metric: string }>,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 384
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#151922'
    ctx.fillRect(0, 0, 512, 384)

    // Top orange accent header
    ctx.fillStyle = '#ff6b00'
    ctx.fillRect(0, 0, 512, 10)

    ctx.fillStyle = '#ff8533'
    ctx.font = '600 18px "IBM Plex Mono", monospace'
    ctx.fillText(category, 28, 52)

    ctx.strokeStyle = '#2a3140'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(28, 72)
    ctx.lineTo(484, 72)
    ctx.stroke()

    entries.forEach((entry, idx) => {
      const y = 118 + idx * 64
      ctx.fillStyle = '#1d222e'
      ctx.fillRect(28, y - 24, 456, 48)
      ctx.fillStyle = '#ff6b00'
      ctx.fillRect(28, y - 24, 5, 48)

      ctx.fillStyle = '#f4f5f7'
      ctx.font = '600 21px "IBM Plex Sans", sans-serif'
      ctx.textAlign = 'left'
      ctx.fillText(entry.label, 46, y + 7)

      ctx.fillStyle = '#ff8533'
      ctx.font = '500 18px "IBM Plex Mono", monospace'
      ctx.textAlign = 'right'
      ctx.fillText(entry.metric, 468, y + 6)
    })
    ctx.textAlign = 'left'
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createRackPostTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#ff6b00'
    ctx.fillRect(0, 0, 64, 512)
    ctx.fillStyle = '#1b1f27'
    for (let y = 28; y < 488; y += 26) {
      ctx.beginPath()
      ctx.arc(32, y, 6, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

export function buildReceptionDesk(initialLocale: Locale = 'fr'): LocalizableMachineHandle {
  const group = new THREE.Group()
  const bodyMat = flatMat(0x1f242e, 0.78, 0.12)
  const topMat = flatMat(0x303746, 0.62, 0.18)
  const orangeMat = flatMat(0xff6b00, 0.45, 0.18, 0xff6b00, 0.18)
  const chassisMat = flatMat(0x171a22, 0.65, 0.3)

  // Main counter + recessed toe kick
  const toeKick = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.12, 0.62), chassisMat)
  toeKick.position.set(0, 0.06, 0)
  group.add(toeKick)

  const base = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.94, 0.76), bodyMat)
  base.position.set(0, 0.59, 0)
  group.add(base)

  const counterTop = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.08, 0.86), topMat)
  counterTop.position.set(0, 1.09, 0)
  group.add(counterTop)

  const strip = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.08, 0.04), orangeMat)
  strip.position.set(0, 0.9, 0.39)
  group.add(strip)

  // Oriented check-in monitor facing the visitor (+Z, slightly angled)
  const pcGroup = new THREE.Group()
  pcGroup.position.set(0.32, 1.13, 0.02)
  pcGroup.rotation.y = 0.28

  const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.025, 0.2), chassisMat)
  standBase.position.set(0, 0.012, -0.02)
  pcGroup.add(standBase)

  const standNeck = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, 0.05), chassisMat)
  standNeck.position.set(0, 0.1, -0.04)
  standNeck.rotation.x = -0.15
  pcGroup.add(standNeck)

  // Rear dark shell (distinct back side)
  const monitorBack = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.38, 0.04), chassisMat)
  monitorBack.position.set(0, 0.3, 0)
  pcGroup.add(monitorBack)

  function buildReceptionTex(loc: Locale): THREE.CanvasTexture {
    return createScreenTexture(
      'ACID-FIT CHECK-IN',
      loc === 'en'
        ? [
            'AI IDE Portfolio available',
            'Press [E] to switch',
            'Noa Gaillard · CS Year 3',
            'Target: March 2027 Internship',
          ]
        : [
            'Portfolio IDE IA disponible',
            'Appuyer sur [E] pour y accéder',
            'Noa Gaillard · BUT 3 Info',
            'Objectif : Stage Mars 2027',
          ],
    )
  }

  const screenMat = new THREE.MeshBasicMaterial({ map: buildReceptionTex(initialLocale) })
  const screenFace = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.33), screenMat)
  screenFace.position.set(0, 0.3, 0.022)
  pcGroup.add(screenFace)

  // Keyboard & mouse in front of monitor (+Z side)
  const keyboard = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.02, 0.14), topMat)
  keyboard.position.set(-0.04, 0.012, 0.2)
  pcGroup.add(keyboard)

  const mouse = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.09), orangeMat)
  mouse.position.set(0.24, 0.012, 0.2)
  pcGroup.add(mouse)

  group.add(pcGroup)

  function setLocale(loc: Locale): void {
    const oldMap = screenMat.map
    screenMat.map = buildReceptionTex(loc)
    screenMat.needsUpdate = true
    oldMap?.dispose()
  }

  return { group: tagStation(group, 'welcome'), setLocale }
}

export function buildSquatRack(): THREE.Group {
  const group = new THREE.Group()
  const postTex = createRackPostTexture()
  const postMat = new THREE.MeshStandardMaterial({
    map: postTex,
    roughness: 0.45,
    metalness: 0.22,
  })
  const orangeMat = flatMat(0xff6b00, 0.45, 0.25)
  const steelMat = flatMat(0x2e3542, 0.52, 0.48)
  const darkSteelMat = flatMat(0x1a1e26, 0.65, 0.35)
  const chromeMat = flatMat(0xb2bac8, 0.26, 0.88)
  const plateMat = flatMat(0x181c24, 0.78, 0.18)

  // Base floor frame
  for (const z of [-0.62, 0.62]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.09, 0.1), steelMat)
    rail.position.set(0, 0.045, z)
    group.add(rail)
  }
  const rearFloorBar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.09, 1.34), steelMat)
  rearFloorBar.position.set(-0.76, 0.045, 0)
  group.add(rearFloorBar)

  // 4 perforated orange uprights
  for (const x of [-0.65, 0.65]) {
    for (const z of [-0.6, 0.6]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.28, 0.1), postMat)
      post.position.set(x, 1.16, z)
      group.add(post)
    }
  }

  // Top frame + angled pull-up bar
  for (const z of [-0.6, 0.6]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.09, 0.09), steelMat)
    bar.position.set(0, 2.28, z)
    group.add(bar)
  }
  for (const x of [-0.65, 0.65]) {
    const sideBar = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 1.25), steelMat)
    sideBar.position.set(x, 2.28, 0)
    group.add(sideBar)
  }

  // Safety spotter bars
  for (const z of [-0.6, 0.6]) {
    const spotter = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.06, 0.07), darkSteelMat)
    spotter.position.set(0, 0.84, z)
    group.add(spotter)
  }

  // J-cups solidly attached to front uprights (x = 0.65) holding the barbell at x = 0.73, y = 1.46
  for (const z of [-0.6, 0.6]) {
    const jBack = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, 0.12), darkSteelMat)
    jBack.position.set(0.69, 1.45, z)
    group.add(jBack)

    const jShelf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.12), darkSteelMat)
    jShelf.position.set(0.75, 1.42, z)
    group.add(jShelf)

    const jLip = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.09, 0.12), orangeMat)
    jLip.position.set(0.81, 1.46, z)
    group.add(jLip)
  }

  // Barbell seated directly in the J-cup cradles (no floating!)
  const barbell = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 2.38, 10), chromeMat)
  barbell.rotation.x = Math.PI / 2
  barbell.position.set(0.74, 1.465, 0)
  group.add(barbell)

  // Loaded weight plates + orange locking collars on the barbell
  for (const side of [-1, 1]) {
    const sleeveStop = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 8), chromeMat)
    sleeveStop.rotation.x = Math.PI / 2
    sleeveStop.position.set(0.74, 1.465, side * 0.75)
    group.add(sleeveStop)

    for (let i = 0; i < 3; i++) {
      const radius = 0.24 - i * 0.024
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 0.048, 10), plateMat)
      plate.rotation.x = Math.PI / 2
      plate.position.set(0.74, 1.465, side * (0.81 + i * 0.058))
      group.add(plate)
    }

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 8), orangeMat)
    collar.rotation.x = Math.PI / 2
    collar.position.set(0.74, 1.465, side * 0.99)
    group.add(collar)
  }

  // Rear plate storage pegs with spare plates
  for (const side of [-1, 1]) {
    for (const pegY of [0.45, 0.98]) {
      const peg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.26, 8), chromeMat)
      peg.rotation.x = Math.PI / 2
      peg.position.set(-0.65, pegY, side * 0.74)
      group.add(peg)

      const sparePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.05, 10), plateMat)
      sparePlate.rotation.x = Math.PI / 2
      sparePlate.position.set(-0.65, pegY, side * 0.72)
      group.add(sparePlate)
    }
  }

  return tagStation(group, 'backend')
}

export function buildLegPress(): THREE.Group {
  const group = new THREE.Group()
  const orangeMat = flatMat(0xff6b00, 0.46, 0.22)
  const steelMat = flatMat(0x313846, 0.52, 0.45)
  const padMat = flatMat(0x181c24, 0.88, 0.06)
  const plateMat = flatMat(0x1a1e26, 0.78, 0.18)
  const chromeMat = flatMat(0xb0b8c6, 0.28, 0.85)

  const base = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.1, 1.24), steelMat)
  base.position.set(0, 0.05, 0)
  group.add(base)

  // Angled twin chrome guide rails + orange structural side beams
  for (const z of [-0.38, 0.38]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.09, 0.08), orangeMat)
    beam.position.set(-0.08, 0.9, z)
    beam.rotation.z = -0.62
    group.add(beam)

    const guideRod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.75, 8), chromeMat)
    guideRod.position.set(-0.08, 1.01, z * 0.75)
    guideRod.rotation.z = Math.PI / 2 - 0.62
    group.add(guideRod)

    const post = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.56, 0.09), steelMat)
    post.position.set(-0.82, 0.8, z)
    group.add(post)
  }

  // Seat & backrest pads
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.62), padMat)
  seat.position.set(0.54, 0.46, 0)
  seat.rotation.z = 0.2
  group.add(seat)

  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.12, 0.62), padMat)
  backrest.position.set(0.88, 0.79, 0)
  backrest.rotation.z = 1.02
  group.add(backrest)

  // Sled footplate with orange border
  const footplate = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.74, 0.92), steelMat)
  footplate.position.set(-0.34, 1.12, 0)
  footplate.rotation.z = -0.62
  group.add(footplate)

  // Loaded weight horns + plates on sled
  for (const side of [-1, 1]) {
    const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.34, 8), chromeMat)
    horn.rotation.x = Math.PI / 2
    horn.position.set(-0.44, 1.18, side * 0.58)
    group.add(horn)

    for (let i = 0; i < 2; i++) {
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 10), plateMat)
      plate.rotation.x = Math.PI / 2
      plate.position.set(-0.44, 1.18, side * (0.52 + i * 0.068))
      group.add(plate)
    }
  }

  return tagStation(group, 'databases')
}

export interface AnimatedMachineHandle {
  group: THREE.Group
  update: (elapsed: number) => void
}

function createBeltTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#14171d'
    ctx.fillRect(0, 0, 128, 128)
    ctx.fillStyle = '#1f242f'
    for (let x = 0; x < 128; x += 32) {
      ctx.fillRect(x, 0, 8, 128)
    }
    ctx.fillStyle = '#ff6b00'
    ctx.fillRect(16, 58, 14, 12)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3, 1)
  return tex
}

export function buildCableCrossover(): AnimatedMachineHandle {
  const group = new THREE.Group()
  const orangeMat = flatMat(0xff6b00, 0.45, 0.25)
  const steelMat = flatMat(0x313846, 0.52, 0.48)
  const stackMat = flatMat(0x161a22, 0.78, 0.2)
  const chromeMat = flatMat(0xb6becb, 0.25, 0.88)
  const cableMat = flatMat(0xd0d6e0, 0.35, 0.75)

  const animatedTowers: Array<{
    weightStack: THREE.Group
    handleGroup: THREE.Group
    pulleys: THREE.Mesh[]
    phase: number
  }> = []

  // Two open cable towers at z = -1.35 and z = +1.35 (facing -X toward center of gym)
  for (const side of [-1, 1]) {
    const z = side * 1.35

    // Base foot plate
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.08, 0.62), steelMat)
    foot.position.set(0, 0.04, z)
    group.add(foot)

    // 4 open frame uprights per tower (no solid box hiding the weights!)
    for (const px of [-0.34, 0.34]) {
      for (const pz of [-0.24, 0.24]) {
        const post = new THREE.Mesh(
          new THREE.BoxGeometry(0.075, 2.36, 0.075),
          px < 0 ? orangeMat : steelMat,
        )
        post.position.set(px, 1.22, z + pz)
        group.add(post)
      }
    }

    // Top cap frame of tower
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.09, 0.56), steelMat)
    cap.position.set(0, 2.38, z)
    group.add(cap)

    // 2 vertical chrome guide rods inside open tower
    for (const rz of [-0.11, 0.11]) {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 2.22, 6), chromeMat)
      rod.position.set(0.06, 1.2, z + rz)
      group.add(rod)
    }

    // Visible weight stack bricks + orange selector pin (top 5 bricks move smoothly with the cable)
    for (let i = 0; i < 3; i++) {
      const staticBrick = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.09, 0.34), stackMat)
      staticBrick.position.set(0.06, 0.22 + i * 0.125, z)
      group.add(staticBrick)
    }

    const movingStack = new THREE.Group()
    for (let i = 3; i < 8; i++) {
      const brick = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.09, 0.34), stackMat)
      brick.position.set(0.06, 0.22 + i * 0.125, z)
      movingStack.add(brick)
    }
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.12, 6), orangeMat)
    pin.rotation.z = Math.PI / 2
    pin.position.set(-0.12, 0.72, z)
    movingStack.add(pin)
    group.add(movingStack)

    // Adjustable pulley carriage on inner front column (facing -X)
    const carriage = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.2, 0.14), orangeMat)
    carriage.position.set(-0.36, 1.56, z - side * 0.22)
    group.add(carriage)

    // Circular pulley wheels (top & carriage) with YXZ order so rotation.y spins cleanly on axle
    const topPulley = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.04, 12), orangeMat)
    topPulley.rotation.order = 'YXZ'
    topPulley.rotation.x = Math.PI / 2
    topPulley.position.set(-0.32, 2.26, z - side * 0.16)
    group.add(topPulley)

    const midPulley = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.04, 12), steelMat)
    midPulley.rotation.order = 'YXZ'
    midPulley.rotation.x = Math.PI / 2
    midPulley.position.set(-0.44, 1.56, z - side * 0.22)
    group.add(midPulley)

    // Continuous cable: weight stack -> top pulley -> carriage
    const verticalCable = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.008, 1.08, 6),
      cableMat,
    )
    verticalCable.position.set(0.06, 1.72, z)
    group.add(verticalCable)

    const dropCable = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.7, 6), cableMat)
    dropCable.position.set(-0.38, 1.91, z - side * 0.19)
    group.add(dropCable)

    // Connected cord + D-ring grip pivoted right at the mid-pulley so nothing ever detaches
    const handleGroup = new THREE.Group()
    handleGroup.position.set(-0.44, 1.56, z - side * 0.22)

    const handleCord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.36, 6), cableMat)
    handleCord.position.set(-0.12, -0.14, -side * 0.06)
    handleCord.rotation.z = -0.58
    handleGroup.add(handleCord)

    const handleGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.15, 6), orangeMat)
    handleGrip.rotation.x = Math.PI / 2
    handleGrip.position.set(-0.24, -0.26, -side * 0.1)
    handleGroup.add(handleGrip)
    group.add(handleGroup)

    animatedTowers.push({
      weightStack: movingStack,
      handleGroup,
      pulleys: [topPulley, midPulley],
      phase: side > 0 ? 0 : Math.PI,
    })
  }

  // Open top arch bridge connecting both towers + central pull-up bar
  for (const bx of [-0.22, 0.22]) {
    const bridgeRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.11, 2.86), orangeMat)
    bridgeRail.position.set(bx, 2.38, 0)
    group.add(bridgeRail)
  }
  const pullupBar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.2, 8), chromeMat)
  pullupBar.rotation.x = Math.PI / 2
  pullupBar.position.set(-0.38, 2.32, 0)
  group.add(pullupBar)

  function update(elapsed: number): void {
    for (const tower of animatedTowers) {
      // Smooth pull cycle [0..1]: weight stack lifts while connected handle gently swings down
      const pull = (Math.sin(elapsed * 1.3 + tower.phase) + 1) * 0.5
      tower.weightStack.position.y = pull * 0.075
      tower.handleGroup.rotation.z = -pull * 0.18
      for (const pulley of tower.pulleys) {
        pulley.rotation.y = pull * 0.9
      }
    }
  }

  return { group: tagStation(group, 'frontend'), update }
}

export function buildBenchAndFocusStation(): THREE.Group {
  const group = new THREE.Group()
  const orangeMat = flatMat(0xff6b00, 0.46, 0.22)
  const steelMat = flatMat(0x313846, 0.52, 0.48)
  const padMat = flatMat(0x181c24, 0.88, 0.06)
  const chromeMat = flatMat(0xb6becb, 0.26, 0.88)

  // Weight bench in front (x = +0.75, facing corridor +X)
  const benchGroup = new THREE.Group()
  benchGroup.position.set(0.72, 0, 0)

  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.08, 0.24), orangeMat)
  frame.position.set(0, 0.34, 0)
  benchGroup.add(frame)

  for (const x of [-0.52, 0.52]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.34, 0.46), steelMat)
    leg.position.set(x, 0.17, 0)
    benchGroup.add(leg)
  }

  const seatPad = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.1, 0.34), padMat)
  seatPad.position.set(0.36, 0.43, 0)
  benchGroup.add(seatPad)

  const backPad = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.1, 0.36), padMat)
  backPad.position.set(-0.26, 0.58, 0)
  backPad.rotation.z = -0.35
  benchGroup.add(backPad)

  group.add(benchGroup)

  // Open 2-tier angled A-frame dumbbell rack behind bench (x = -0.78)
  const rackGroup = new THREE.Group()
  rackGroup.position.set(-0.78, 0, 0)

  // Left & Right A-frame side legs
  for (const z of [-1.05, 1.05]) {
    const baseFoot = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.07, 0.08), steelMat)
    baseFoot.position.set(0, 0.035, z)
    rackGroup.add(baseFoot)

    const frontLeg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.94, 0.08), steelMat)
    frontLeg.position.set(0.2, 0.48, z)
    frontLeg.rotation.z = 0.22
    rackGroup.add(frontLeg)

    const backLeg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.98, 0.08), steelMat)
    backLeg.position.set(-0.22, 0.5, z)
    backLeg.rotation.z = -0.14
    rackGroup.add(backLeg)
  }

  // 2 angled dumbbell trays with orange front lip guards
  const tiers: Array<{ y: number; x: number; headRadius: number }> = [
    { y: 0.46, x: 0.08, headRadius: 0.085 },
    { y: 0.88, x: -0.02, headRadius: 0.068 },
  ]

  for (const tier of tiers) {
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.04, 2.16), steelMat)
    tray.position.set(tier.x, tier.y, 0)
    tray.rotation.z = -0.18
    rackGroup.add(tray)

    const lip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.07, 2.16), orangeMat)
    lip.position.set(tier.x + 0.16, tier.y - 0.01, 0)
    rackGroup.add(lip)

    // 5 progressive hexagonal dumbbells resting properly along the tray (handle aligned along X)
    for (let i = 0; i < 5; i++) {
      const dz = -0.82 + i * 0.41
      const r = tier.headRadius + i * 0.005
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.28, 6), chromeMat)
      handle.rotation.z = Math.PI / 2
      handle.position.set(tier.x, tier.y + r + 0.015, dz)
      rackGroup.add(handle)

      for (const side of [-1, 1]) {
        const hexHead = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.065, 6), padMat)
        hexHead.rotation.z = Math.PI / 2
        hexHead.position.set(tier.x + side * 0.12, tier.y + r + 0.015, dz)
        rackGroup.add(hexHead)
      }
    }
  }

  group.add(rackGroup)
  return tagStation(group, 'ai')
}

export function buildCardioZone(): AnimatedMachineHandle {
  const group = new THREE.Group()
  const orangeMat = flatMat(0xff6b00, 0.46, 0.2)
  const steelMat = flatMat(0x2d3442, 0.52, 0.45)
  const beltTex = createBeltTexture()
  const beltMat = new THREE.MeshStandardMaterial({ map: beltTex, roughness: 0.9, metalness: 0.05 })

  const displayTex = createScreenTexture('CARDIO · CI/CD', [
    'PACE : 99.9% UPTIME',
    'DOCKER · VITEST',
    'GITHUB ACTIONS',
  ])
  const screenMat = new THREE.MeshBasicMaterial({ map: displayTex })

  for (const z of [-1.05, 0, 1.05]) {
    const treadmill = new THREE.Group()
    treadmill.position.set(0, 0, z)

    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.14, 0.78), steelMat)
    deck.position.set(0, 0.07, 0)
    treadmill.add(deck)

    const belt = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.02, 0.56), beltMat)
    belt.position.set(0.12, 0.15, 0)
    treadmill.add(belt)

    for (const side of [-0.36, 0.36]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.075, 1.2, 0.075), orangeMat)
      rail.position.set(-0.76, 0.68, side)
      rail.rotation.z = -0.14
      treadmill.add(rail)
    }

    const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.36, 0.74), steelMat)
    consoleBox.position.set(-0.72, 1.25, 0)
    consoleBox.rotation.z = -0.35
    treadmill.add(consoleBox)

    const display = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.26), screenMat)
    display.rotation.y = Math.PI / 2
    display.rotation.x = 0
    display.position.set(-0.59, 1.28, 0)
    treadmill.add(display)

    group.add(treadmill)
  }

  function update(elapsed: number): void {
    beltTex.offset.x = -(elapsed * 0.45) % 1
  }

  return { group: tagStation(group, 'devops'), update }
}

export function buildPrWall(initialLocale: Locale = 'fr'): LocalizableMachineHandle {
  const group = new THREE.Group()
  const frameMat = flatMat(0x282f3c, 0.6, 0.25)
  const orangeMat = flatMat(0xff6b00, 0.45, 0.2, 0xff6b00, 0.22)
  const deskMat = flatMat(0x222732, 0.72, 0.18)

  function buildBoardsData(loc: Locale): Array<{ x: number; tex: THREE.CanvasTexture }> {
    if (loc === 'en') {
      return [
        {
          x: -2.45,
          tex: createPrBoardTexture('PROJECTS · AI & DATA', [
            { label: 'NaturSQL', metric: 'Local AI Text-to-SQL' },
            { label: 'PixelHub', metric: '.NET API · 4 DBs' },
            { label: 'Noa Cockpit MCP', metric: 'AI Agent Server' },
            { label: 'AstroPhoto', metric: 'FITS Processing' },
          ]),
        },
        {
          x: 0,
          tex: createPrBoardTexture('PROFILE & TARGET', [
            { label: 'Noa Gaillard', metric: 'CS Year 3' },
            { label: 'IUT de Calais', metric: 'Fullstack & AI' },
            { label: 'Internship', metric: 'March 2027' },
            { label: 'Duration', metric: '14 to 16 wks' },
          ]),
        },
        {
          x: 2.45,
          tex: createPrBoardTexture('PROJECTS · FULLSTACK & CLI', [
            { label: 'Project206 SaaS', metric: 'AI Video Editing' },
            { label: 'FootNow', metric: 'Microservices API' },
            { label: 'HeatTrainer', metric: 'Workout Mobile App' },
            { label: 'Repo-Doctor', metric: 'Go Git Auditor CLI' },
          ]),
        },
      ]
    }
    return [
      {
        x: -2.45,
        tex: createPrBoardTexture('PROJETS · IA & DONNÉES', [
          { label: 'NaturSQL', metric: 'Text-to-SQL IA locale' },
          { label: 'PixelHub', metric: 'API .NET · 4 BDD' },
          { label: 'Noa Cockpit MCP', metric: 'Serveur agents IA' },
          { label: 'AstroPhoto', metric: 'Traitement FITS' },
        ]),
      },
      {
        x: 0,
        tex: createPrBoardTexture('PROFIL & OBJECTIF', [
          { label: 'Noa Gaillard', metric: 'BUT 3 Info' },
          { label: 'IUT de Calais', metric: 'Fullstack & IA' },
          { label: 'Stage fin études', metric: 'Mars 2027' },
          { label: 'Durée visée', metric: '14 à 16 sem.' },
        ]),
      },
      {
        x: 2.45,
        tex: createPrBoardTexture('PROJETS · FULLSTACK & CLI', [
          { label: 'Project206 SaaS', metric: 'Montage vidéo IA' },
          { label: 'FootNow', metric: 'Microservices API' },
          { label: 'HeatTrainer', metric: 'App mobile muscu' },
          { label: 'Repo-Doctor', metric: 'CLI Audit Git Go' },
        ]),
      },
    ]
  }

  const faceMaterials: THREE.MeshBasicMaterial[] = []
  const initialBoards = buildBoardsData(initialLocale)

  for (const board of initialBoards) {
    const backing = new THREE.Mesh(new THREE.BoxGeometry(2.15, 1.56, 0.08), frameMat)
    backing.position.set(board.x, 1.72, 0)
    group.add(backing)

    const mat = new THREE.MeshBasicMaterial({ map: board.tex })
    faceMaterials.push(mat)
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2.04, 1.46), mat)
    face.position.set(board.x, 1.72, 0.045)
    group.add(face)
  }

  // Exit / CV counter below
  const counter = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.94, 0.72), deskMat)
  counter.position.set(0, 0.47, 1.0)
  group.add(counter)

  const counterTop = new THREE.Mesh(new THREE.BoxGeometry(2.78, 0.06, 0.78), frameMat)
  counterTop.position.set(0, 0.96, 1.0)
  group.add(counterTop)

  const counterAccent = new THREE.Mesh(new THREE.BoxGeometry(2.72, 0.06, 0.04), orangeMat)
  counterAccent.position.set(0, 0.82, 1.37)
  group.add(counterAccent)

  function setLocale(loc: Locale): void {
    const nextBoards = buildBoardsData(loc)
    faceMaterials.forEach((mat, idx) => {
      const next = nextBoards[idx]
      if (!next) return
      const oldMap = mat.map
      mat.map = next.tex
      mat.needsUpdate = true
      oldMap?.dispose()
    })
  }

  return { group: tagStation(group, 'pr-wall'), setLocale }
}
