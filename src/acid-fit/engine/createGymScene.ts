import * as THREE from 'three'
import { gymStations } from '@/acid-fit/data/gymStations'
import {
  buildFirstPersonBody,
  type FirstPersonBodyHandle,
} from '@/acid-fit/engine/buildFirstPersonBody'
import { buildGuideAvatar, type GuideAvatarHandle } from '@/acid-fit/engine/buildGuideAvatar'
import {
  buildBenchAndFocusStation,
  buildCableCrossover,
  buildCardioZone,
  buildLegPress,
  buildPrWall,
  buildReceptionDesk,
  buildSquatRack,
} from '@/acid-fit/engine/buildMachines'
import type { GymStationId } from '@/acid-fit/types/gym'
import type { Locale } from '@/composables/useLocale'

export interface GymSceneHandle {
  scene: THREE.Scene
  interactiveObjects: THREE.Object3D[]
  avatar: GuideAvatarHandle
  firstPersonBody: FirstPersonBodyHandle
  setLocale: (locale: Locale) => void
  update: (
    elapsed: number,
    activeStationId: GymStationId,
    hoveredStationId: GymStationId | null,
    cameraPos: THREE.Vector3,
    cameraYaw: number,
    isWalking: boolean,
    showFloorMarkers: boolean,
  ) => void
  dispose: () => void
}

function createFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#252a34'
    ctx.fillRect(0, 0, 256, 256)
    ctx.strokeStyle = '#313846'
    ctx.lineWidth = 4
    ctx.strokeRect(2, 2, 252, 252)
    ctx.strokeStyle = '#1e222b'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(128, 0)
    ctx.lineTo(128, 256)
    ctx.moveTo(0, 128)
    ctx.lineTo(256, 128)
    ctx.stroke()
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(18, 22)
  return texture
}

function createAcidFitSignTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#161921'
    ctx.fillRect(0, 0, 1024, 256)
    ctx.font = '700 132px "IBM Plex Sans", sans-serif'
    ctx.textBaseline = 'middle'
    ctx.textAlign = 'right'
    ctx.fillStyle = '#ff6b00'
    ctx.fillText('ACID', 515, 134)
    ctx.textAlign = 'left'
    ctx.fillStyle = '#f4f5f7'
    ctx.fillText('-FIT', 515, 134)
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function createLightMirrorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 320
  const ctx = canvas.getContext('2d')
  if (ctx) {
    // Bright silver-blue mirror glass gradient (reads as mirror, never as a dark off-screen TV)
    const grad = ctx.createLinearGradient(0, 0, 512, 320)
    grad.addColorStop(0, '#c7d4e4')
    grad.addColorStop(0.5, '#dde6f0')
    grad.addColorStop(1, '#b5c4d6')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 512, 320)

    // Subtle diagonal glass sheen streaks
    ctx.fillStyle = 'rgba(255, 255, 255, 0.34)'
    ctx.beginPath()
    ctx.moveTo(85, 0)
    ctx.lineTo(155, 0)
    ctx.lineTo(40, 320)
    ctx.lineTo(-30, 320)
    ctx.closePath()
    ctx.fill()

    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)'
    ctx.beginPath()
    ctx.moveTo(260, 0)
    ctx.lineTo(298, 0)
    ctx.lineTo(185, 320)
    ctx.lineTo(147, 320)
    ctx.closePath()
    ctx.fill()
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function addZoneMat(
  scene: THREE.Scene,
  x: number,
  z: number,
  width: number,
  depth: number,
  color: number,
): void {
  const mat = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0.04 }),
  )
  mat.rotation.x = -Math.PI / 2
  mat.position.set(x, 0.006, z)
  scene.add(mat)

  // Thin orange perimeter accent
  const edgeMat = new THREE.MeshBasicMaterial({ color: 0xff6b00 })
  const topEdge = new THREE.Mesh(new THREE.PlaneGeometry(width, 0.04), edgeMat)
  topEdge.rotation.x = -Math.PI / 2
  topEdge.position.set(x, 0.009, z - depth / 2)
  scene.add(topEdge)

  const bottomEdge = new THREE.Mesh(new THREE.PlaneGeometry(width, 0.04), edgeMat)
  bottomEdge.rotation.x = -Math.PI / 2
  bottomEdge.position.set(x, 0.009, z + depth / 2)
  scene.add(bottomEdge)
}

export function createGymScene(initialLocale: Locale = 'fr'): GymSceneHandle {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x14161b)
  scene.fog = new THREE.Fog(0x14161b, 22, 42)

  // Richer zoned gym lighting so flat-shaded low-poly facets read sharply
  const hemiLight = new THREE.HemisphereLight(0xf5f7fb, 0x1c202a, 1.05)
  scene.add(hemiLight)

  const dirLight = new THREE.DirectionalLight(0xfff6ed, 1.2)
  dirLight.position.set(5, 11, 7)
  scene.add(dirLight)

  const entranceLight = new THREE.PointLight(0xfff1e0, 18, 16, 1.8)
  entranceLight.position.set(-1.5, 4.3, 6.8)
  scene.add(entranceLight)

  const centerLight = new THREE.PointLight(0xffffff, 18, 18, 1.8)
  centerLight.position.set(0, 4.4, -1.5)
  scene.add(centerLight)

  const prWallLight = new THREE.PointLight(0xff9c55, 20, 15, 1.7)
  prWallLight.position.set(0, 4.1, -8.5)
  scene.add(prWallLight)

  // Main floor (18m x 22m)
  const floorTex = createFloorTexture()
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 22),
    new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.86,
      metalness: 0.06,
    }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.position.set(0, 0, 0)
  scene.add(floor)

  // Natural gym floor zones
  addZoneMat(scene, -6.1, -2.1, 5.1, 10.2, 0x1b1f27) // Free weights zone (left)
  addZoneMat(scene, 5.9, -2.4, 5.1, 9.6, 0x1b1f27) // Guided machines zone (right)
  addZoneMat(scene, 6.3, 5.4, 4.4, 4.8, 0x1e222c) // Cardio zone (front right)

  // Open central circulation aisle
  const aisle = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 18.2),
    new THREE.MeshStandardMaterial({ color: 0x2c323e, roughness: 0.82, metalness: 0.05 }),
  )
  aisle.rotation.x = -Math.PI / 2
  aisle.position.set(0, 0.005, 0.2)
  scene.add(aisle)

  // Walls, columns, stylized gym mirrors & ceiling
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0x181c24,
    roughness: 0.84,
    metalness: 0.08,
    flatShading: true,
  })
  const pillarMat = new THREE.MeshStandardMaterial({
    color: 0x232834,
    roughness: 0.72,
    metalness: 0.16,
    flatShading: true,
  })
  const mirrorTex = createLightMirrorTexture()
  const mirrorMat = new THREE.MeshStandardMaterial({
    map: mirrorTex,
    roughness: 0.14,
    metalness: 0.35,
  })
  const mirrorFrameMat = new THREE.MeshStandardMaterial({
    color: 0x9aa4b5,
    roughness: 0.4,
    metalness: 0.55,
  })
  const ledWhiteMat = new THREE.MeshBasicMaterial({ color: 0xf4f5f7 })
  const ledOrangeMat = new THREE.MeshBasicMaterial({ color: 0xff6b00 })

  for (const side of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 5.0, 22), wallMat)
    wall.position.set(side * 9, 2.5, 0)
    scene.add(wall)

    // Upper orange architectural stripe
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 21.6), ledOrangeMat)
    band.position.set(side * 8.83, 3.85, 0)
    scene.add(band)

    // Structural pillars
    for (let z = 8; z >= -8; z -= 5.4) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.46, 5.0, 0.48), pillarMat)
      pillar.position.set(side * 8.75, 2.5, z)
      scene.add(pillar)
    }
  }

  // Single bright stylized gym mirror placed specifically behind the dumbbell rack (left wall, z = 0.8)
  const mirrorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.05, 3.2), mirrorFrameMat)
  mirrorFrame.position.set(-8.82, 1.85, 0.8)
  scene.add(mirrorFrame)

  const mirrorGlass = new THREE.Mesh(new THREE.PlaneGeometry(3.08, 1.93), mirrorMat)
  mirrorGlass.rotation.y = Math.PI / 2
  mirrorGlass.position.set(-8.785, 1.85, 0.8)
  scene.add(mirrorGlass)

  // Back wall (z = -11) & Entrance wall (z = +11)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(18.2, 5.0, 0.3), wallMat)
  backWall.position.set(0, 2.5, -11)
  scene.add(backWall)

  const entranceWall = new THREE.Mesh(new THREE.BoxGeometry(18.2, 5.0, 0.3), wallMat)
  entranceWall.position.set(0, 2.5, 11)
  scene.add(entranceWall)

  // Ceiling + industrial beams + LED bars
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(18, 22), wallMat)
  ceiling.rotation.x = Math.PI / 2
  ceiling.position.set(0, 5.0, 0)
  scene.add(ceiling)

  for (let z = 7.5; z >= -7.5; z -= 5) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(17.6, 0.22, 0.24), pillarMat)
    beam.position.set(0, 4.88, z)
    scene.add(beam)

    for (const x of [-4.6, 0, 4.6]) {
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 3.0), ledWhiteMat)
      led.position.set(x, 4.94, z - 1.2)
      scene.add(led)
    }
  }

  // ACID-FIT wall sign above the PR Wall
  const signTex = createAcidFitSignTexture()
  const signMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(6.4, 1.6),
    new THREE.MeshBasicMaterial({ map: signTex }),
  )
  signMesh.position.set(0, 3.72, -10.82)
  scene.add(signMesh)

  // Avatar guide (Noa) near entrance facing visitor
  const avatar = buildGuideAvatar()
  avatar.group.position.set(-1.4, 0, 6.2)
  avatar.group.rotation.y = 0.45
  avatar.group.traverse((child) => {
    child.userData.stationId = 'welcome'
  })
  scene.add(avatar.group)

  // Neutral inclusive first-person body when visitor looks down
  const firstPersonBody = buildFirstPersonBody()
  scene.add(firstPersonBody.group)

  // Reception desk (left of entrance, oriented toward visitor)
  const reception = buildReceptionDesk(initialLocale)
  reception.group.position.set(-5.4, 0, 6.8)
  scene.add(reception.group)

  // Zone Cardio (front right)
  const cardioZone = buildCardioZone()
  cardioZone.group.position.set(6.4, 0, 5.4)
  scene.add(cardioZone.group)

  // Zone Poids Libres (left)
  const benchStation = buildBenchAndFocusStation()
  benchStation.position.set(-6.2, 0, 0.8)
  scene.add(benchStation)

  const squatRack = buildSquatRack()
  squatRack.position.set(-6.2, 0, -4.6)
  scene.add(squatRack)

  // Zone Machines Guidées (right)
  const legPress = buildLegPress()
  legPress.position.set(6.0, 0, 0.2)
  scene.add(legPress)

  const cableCrossover = buildCableCrossover()
  cableCrossover.group.position.set(5.6, 0, -4.8)
  scene.add(cableCrossover.group)

  // Back wall: PR Wall + Exit Counter
  const prWall = buildPrWall(initialLocale)
  prWall.group.position.set(0, 0, -10.5)
  scene.add(prWall.group)

  const interactiveObjects: THREE.Object3D[] = [
    avatar.group,
    reception.group,
    squatRack,
    legPress,
    cableCrossover.group,
    benchStation,
    cardioZone.group,
    prWall.group,
  ]

  // Floor dash rings (shown only in touch/mobile mode; hidden on desktop)
  const markerMeshes = new Map<
    GymStationId,
    { ring: THREE.Mesh; disc: THREE.Mesh; material: THREE.MeshBasicMaterial }
  >()

  for (const station of gymStations) {
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff6b00,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
    })

    const ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.56, 28), ringMat)
    ring.rotation.x = -Math.PI / 2
    ring.position.set(station.standPosition.x, 0.02, station.standPosition.z)
    ring.visible = false
    ring.userData.stationId = station.id
    ring.userData.isFloorMarker = true
    scene.add(ring)

    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(0.62, 20),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, side: THREE.DoubleSide }),
    )
    disc.rotation.x = -Math.PI / 2
    disc.position.set(station.standPosition.x, 0.022, station.standPosition.z)
    disc.visible = false
    disc.userData.stationId = station.id
    disc.userData.isFloorMarker = true
    scene.add(disc)

    interactiveObjects.push(ring, disc)
    markerMeshes.set(station.id, { ring, disc, material: ringMat })
  }

  function update(
    elapsed: number,
    activeStationId: GymStationId,
    hoveredStationId: GymStationId | null,
    cameraPos: THREE.Vector3,
    cameraYaw: number,
    isWalking: boolean,
    showFloorMarkers: boolean,
  ): void {
    avatar.update(elapsed, cameraPos)
    firstPersonBody.update(cameraPos.x, cameraPos.z, cameraYaw, elapsed, isWalking)
    cardioZone.update(elapsed)
    cableCrossover.update(elapsed)

    const pulse = 1 + Math.sin(elapsed * 3.0) * 0.045
    for (const [id, marker] of markerMeshes.entries()) {
      marker.ring.visible = showFloorMarkers
      marker.disc.visible = showFloorMarkers
      if (!showFloorMarkers) continue

      const isActive = id === activeStationId
      const isHovered = id === hoveredStationId
      marker.ring.scale.setScalar(isHovered ? 1.14 : isActive ? pulse : 1.0)
      marker.material.opacity = isHovered ? 1 : isActive ? 0.95 : 0.55
      marker.material.color.setHex(isHovered ? 0xff9240 : 0xff6b00)
    }
  }

  function dispose(): void {
    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose()
        const materials = Array.isArray(obj.material) ? obj.material : [obj.material]
        for (const mat of materials) {
          if ('map' in mat && mat.map instanceof THREE.Texture) {
            mat.map.dispose()
          }
          mat.dispose()
        }
      }
    })
  }

  function setLocale(loc: Locale): void {
    reception.setLocale(loc)
    prWall.setLocale(loc)
  }

  return {
    scene,
    interactiveObjects,
    avatar,
    firstPersonBody,
    setLocale,
    update,
    dispose,
  }
}
