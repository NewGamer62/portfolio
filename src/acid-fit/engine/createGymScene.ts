import * as THREE from 'three'
import { gymStations } from '@/acid-fit/data/gymStations'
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

export interface GymSceneHandle {
  scene: THREE.Scene
  interactiveObjects: THREE.Object3D[]
  avatar: GuideAvatarHandle
  update: (
    elapsed: number,
    activeStationId: GymStationId,
    hoveredStationId: GymStationId | null,
    cameraPos: THREE.Vector3,
  ) => void
  dispose: () => void
}

function createFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#20242c'
    ctx.fillRect(0, 0, 256, 256)
    ctx.strokeStyle = '#2c323e'
    ctx.lineWidth = 4
    ctx.strokeRect(2, 2, 252, 252)
    ctx.strokeStyle = '#191c23'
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
  texture.repeat.set(14, 32)
  return texture
}

function createAcidFitSignTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#14161b'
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

function createChevronGeometry(): THREE.ShapeGeometry {
  const shape = new THREE.Shape()
  shape.moveTo(0, 0.35)
  shape.lineTo(0.45, -0.1)
  shape.lineTo(0.45, -0.28)
  shape.lineTo(0, 0.17)
  shape.lineTo(-0.45, -0.28)
  shape.lineTo(-0.45, -0.1)
  shape.closePath()
  return new THREE.ShapeGeometry(shape)
}

export function createGymScene(): GymSceneHandle {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x14161b)
  scene.fog = new THREE.Fog(0x14161b, 20, 40)

  // Balanced clean gym lighting
  const hemiLight = new THREE.HemisphereLight(0xf2f4f8, 0x1a1e26, 0.95)
  scene.add(hemiLight)

  const dirLight = new THREE.DirectionalLight(0xfff5eb, 1.15)
  dirLight.position.set(4, 10, 6)
  scene.add(dirLight)

  const backFill = new THREE.DirectionalLight(0xff8c42, 0.45)
  backFill.position.set(-5, 6, -14)
  scene.add(backFill)

  // Floor (14m x 32m)
  const floorTex = createFloorTexture()
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 32),
    new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.88,
      metalness: 0.05,
    }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.position.set(0, 0, -2)
  scene.add(floor)

  // Central guided walkway strip
  const walkway = new THREE.Mesh(
    new THREE.PlaneGeometry(3.8, 28),
    new THREE.MeshStandardMaterial({
      color: 0x292e38,
      roughness: 0.82,
      metalness: 0.06,
    }),
  )
  walkway.rotation.x = -Math.PI / 2
  walkway.position.set(0, 0.008, -1.5)
  scene.add(walkway)

  // Subtle orange side borders & chevrons along the central walkway
  const orangeGlowMat = new THREE.MeshStandardMaterial({
    color: 0xff6b00,
    emissive: 0xff6b00,
    emissiveIntensity: 0.45,
    roughness: 0.4,
  })

  for (const x of [-1.86, 1.86]) {
    const border = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 26), orangeGlowMat)
    border.rotation.x = -Math.PI / 2
    border.position.set(x, 0.012, -1.5)
    scene.add(border)
  }

  const chevronGeo = createChevronGeometry()
  for (let z = 8.5; z >= -10.5; z -= 3.2) {
    const chevron = new THREE.Mesh(chevronGeo, orangeGlowMat)
    chevron.rotation.x = -Math.PI / 2
    chevron.position.set(0, 0.013, z)
    scene.add(chevron)
  }

  // Walls & Ceiling
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0x171a21,
    roughness: 0.86,
    metalness: 0.06,
    flatShading: true,
  })
  const pillarMat = new THREE.MeshStandardMaterial({
    color: 0x1e222b,
    roughness: 0.78,
    metalness: 0.12,
    flatShading: true,
  })
  const ledWhiteMat = new THREE.MeshBasicMaterial({ color: 0xf4f5f7 })
  const ledOrangeMat = new THREE.MeshBasicMaterial({ color: 0xff6b00 })

  // Left & Right walls
  for (const side of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4.8, 32), wallMat)
    wall.position.set(side * 7, 2.4, -2)
    scene.add(wall)

    // Orange horizontal architectural band
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 31.6), ledOrangeMat)
    band.position.set(side * 6.84, 3.65, -2)
    scene.add(band)

    // Wall pillars every 6m
    for (let z = 11; z >= -15; z -= 6.5) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 4.8, 0.5), pillarMat)
      pillar.position.set(side * 6.75, 2.4, z)
      scene.add(pillar)
    }
  }

  // Back wall (z = -18) & Entrance wall (z = +14)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(14.2, 4.8, 0.3), wallMat)
  backWall.position.set(0, 2.4, -18)
  scene.add(backWall)

  const entranceWall = new THREE.Mesh(new THREE.BoxGeometry(14.2, 4.8, 0.3), wallMat)
  entranceWall.position.set(0, 2.4, 14)
  scene.add(entranceWall)

  // Ceiling + LED strips
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(14, 32), wallMat)
  ceiling.rotation.x = Math.PI / 2
  ceiling.position.set(0, 4.8, -2)
  scene.add(ceiling)

  for (let z = 10; z >= -14; z -= 6) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.22, 0.22), pillarMat)
    beam.position.set(0, 4.68, z)
    scene.add(beam)

    for (const x of [-3.2, 3.2]) {
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 3.2), ledWhiteMat)
      led.position.set(x, 4.74, z - 1.5)
      scene.add(led)
    }
  }

  // ACID-FIT wall sign on back wall
  const signTex = createAcidFitSignTexture()
  const signMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(6.2, 1.55),
    new THREE.MeshBasicMaterial({ map: signTex }),
  )
  signMesh.position.set(0, 3.55, -17.78)
  scene.add(signMesh)

  // Avatar guide (Noa) at welcome station
  const avatar = buildGuideAvatar()
  avatar.group.position.set(0.95, 0, 6.9)
  avatar.group.rotation.y = -0.25
  avatar.group.traverse((child) => {
    child.userData.stationId = 'welcome'
  })
  scene.add(avatar.group)

  // Reception desk on left of welcome
  const reception = buildReceptionDesk()
  reception.position.set(-2.9, 0, 7.3)
  reception.rotation.y = 0.25
  scene.add(reception)

  // Machines along the guided walkway
  const squatRack = buildSquatRack()
  squatRack.position.set(-4.6, 0, 3.5)
  scene.add(squatRack)

  const legPress = buildLegPress()
  legPress.position.set(4.6, 0, 0.5)
  scene.add(legPress)

  const cableCrossover = buildCableCrossover()
  cableCrossover.position.set(-4.6, 0, -3.0)
  scene.add(cableCrossover)

  const benchStation = buildBenchAndFocusStation()
  benchStation.position.set(4.6, 0, -6.0)
  scene.add(benchStation)

  const cardioZone = buildCardioZone()
  cardioZone.position.set(-4.6, 0, -9.5)
  scene.add(cardioZone)

  const prWall = buildPrWall()
  prWall.position.set(0, 0, -16.8)
  scene.add(prWall)

  // Interactive orange floor dash markers (Street View style)
  const interactiveObjects: THREE.Object3D[] = [
    avatar.group,
    reception,
    squatRack,
    legPress,
    cableCrossover,
    benchStation,
    cardioZone,
    prWall,
  ]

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
    ring.userData.stationId = station.id
    ring.userData.isFloorMarker = true
    scene.add(ring)

    // Invisible click target covering the center of the ring for easy clicking/tapping
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(0.62, 20),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, side: THREE.DoubleSide }),
    )
    disc.rotation.x = -Math.PI / 2
    disc.position.set(station.standPosition.x, 0.022, station.standPosition.z)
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
  ): void {
    avatar.update(elapsed, cameraPos)

    const pulse = 1 + Math.sin(elapsed * 3.0) * 0.045
    for (const [id, marker] of markerMeshes.entries()) {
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

  return {
    scene,
    interactiveObjects,
    avatar,
    update,
    dispose,
  }
}
