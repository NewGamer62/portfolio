import * as THREE from 'three'

export interface GuideAvatarHandle {
  group: THREE.Group
  update: (elapsed: number, targetPosition: THREE.Vector3) => void
}

function flatMat(color: number, roughness = 0.78, metalness = 0.08): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    flatShading: true,
  })
}

/**
 * Crisp 16x16 Minecraft-inspired pixel-art face texture:
 * dark ginger fringe, expressive blue eyes, thin round glasses frame hint, friendly smile.
 */
function createMinecraftFaceTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 16
  canvas.height = 16
  const ctx = canvas.getContext('2d')
  if (ctx) {
    // Base fair skin
    ctx.fillStyle = '#e7c1a8'
    ctx.fillRect(0, 0, 16, 16)

    // Subtle cheek blush
    ctx.fillStyle = '#dfa993'
    ctx.fillRect(2, 10, 2, 1)
    ctx.fillRect(12, 10, 2, 1)

    // Dark ginger hair fringe along top (inspired by Noa's MC skin + curly auburn hair)
    ctx.fillStyle = '#8c3f19'
    ctx.fillRect(0, 0, 16, 4)
    ctx.fillRect(0, 4, 2, 2)
    ctx.fillRect(14, 4, 2, 2)
    ctx.fillStyle = '#a34b1e'
    ctx.fillRect(2, 1, 3, 2)
    ctx.fillRect(7, 0, 4, 3)
    ctx.fillRect(12, 2, 3, 2)
    ctx.fillRect(4, 3, 4, 2)
    ctx.fillRect(10, 4, 3, 1)

    // Eyebrows (dark ginger)
    ctx.fillStyle = '#7a3514'
    ctx.fillRect(3, 6, 3, 1)
    ctx.fillRect(10, 6, 3, 1)

    // Expressive Minecraft-style blue eyes (white + blue iris)
    ctx.fillStyle = '#f4f6fa'
    ctx.fillRect(3, 8, 3, 2)
    ctx.fillRect(10, 8, 3, 2)
    ctx.fillStyle = '#2f72d4'
    ctx.fillRect(4, 8, 2, 2)
    ctx.fillRect(10, 8, 2, 2)
    ctx.fillStyle = '#183f80'
    ctx.fillRect(5, 8, 1, 1)
    ctx.fillRect(10, 8, 1, 1)

    // Friendly smile
    ctx.fillStyle = '#9e5c4c'
    ctx.fillRect(6, 12, 4, 1)
    ctx.fillStyle = '#c97a68'
    ctx.fillRect(7, 13, 2, 1)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.magFilter = THREE.NearestFilter
  texture.minFilter = THREE.NearestFilter
  return texture
}

/**
 * Builds a properly rigged Minecraft-inspired athletic arm:
 * shoulderPivot -> upperArm + deltoid -> elbowPivot -> forearm -> hand.
 * Because forearm is a direct child of elbowPivot, joints can never detach or misalign.
 */
function buildAthleticArm(
  side: -1 | 1,
  topMat: THREE.MeshStandardMaterial,
  skinMat: THREE.MeshStandardMaterial,
): { shoulderPivot: THREE.Group; elbowPivot: THREE.Group } {
  const shoulderPivot = new THREE.Group()

  // Rounded/sculpted deltoid cap for athletic shoulder volume
  const deltoid = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.14, 0.145), topMat)
  deltoid.position.set(side * 0.01, -0.04, 0)
  shoulderPivot.add(deltoid)

  // Upper arm (bicep/tricep block with slight athletic thickness)
  const upperArm = new THREE.Mesh(new THREE.BoxGeometry(0.132, 0.28, 0.132), topMat)
  upperArm.position.set(side * 0.01, -0.19, 0)
  shoulderPivot.add(upperArm)

  // Elbow pivot positioned exactly at the bottom center of the upper arm
  const elbowPivot = new THREE.Group()
  elbowPivot.position.set(side * 0.01, -0.32, 0)
  shoulderPivot.add(elbowPivot)

  // Elbow joint cap so bending never leaves a gap
  const elbowJoint = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.12), topMat)
  elbowJoint.position.set(0, 0, 0)
  elbowPivot.add(elbowJoint)

  // Forearm (long-sleeve black compression)
  const forearm = new THREE.Mesh(new THREE.BoxGeometry(0.114, 0.26, 0.114), topMat)
  forearm.position.set(0, -0.14, 0)
  elbowPivot.add(forearm)

  // Blocky Minecraft-style hand
  const hand = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.105, 0.105), skinMat)
  hand.position.set(0, -0.31, 0)
  elbowPivot.add(hand)

  return { shoulderPivot, elbowPivot }
}

export function buildGuideAvatar(): GuideAvatarHandle {
  const root = new THREE.Group()
  root.name = 'guide-avatar'

  const skinMat = flatMat(0xe7c1a8, 0.76, 0.02)
  const hairDarkMat = flatMat(0x8c3f19, 0.85, 0.04)
  const hairWarmMat = flatMat(0xa34b1e, 0.82, 0.04)
  const glassesMat = flatMat(0x16181e, 0.38, 0.55)
  const topMat = flatMat(0x1b1e25, 0.7, 0.1)
  const topDetailMat = flatMat(0x252a34, 0.72, 0.1)
  const joggersMat = flatMat(0xa5abb4, 0.88, 0.02)
  const shoeMat = flatMat(0x1b1f26, 0.65, 0.1)
  const soleMat = flatMat(0xe8eaef, 0.7, 0.05)

  // Sneakers (black upper + crisp white sole)
  for (const side of [-1, 1]) {
    const x = side * 0.135
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.042, 0.27), soleMat)
    sole.position.set(x, 0.021, 0.025)
    root.add(sole)

    const upper = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.08, 0.245), shoeMat)
    upper.position.set(x, 0.08, 0.015)
    root.add(upper)
  }

  // Loose light heather-gray sweatpants (athletic Minecraft-proportioned legs)
  for (const side of [-1, 1]) {
    const x = side * 0.135
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.185, 0.82, 0.2), joggersMat)
    leg.position.set(x, 0.53, 0)
    root.add(leg)
  }

  const waistband = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.14, 0.23), joggersMat)
  waistband.position.set(0, 0.99, 0)
  root.add(waistband)

  // Upper body pivot for subtle breathing
  const upperBody = new THREE.Group()
  upperBody.position.set(0, 1.06, 0)
  root.add(upperBody)

  // Athletic V-taper torso (black long-sleeve compression top)
  const lowerTorso = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.22), topMat)
  lowerTorso.position.set(0, 0.13, 0)
  upperBody.add(lowerTorso)

  // Broader upper chest / lats + sculpted chest plate for muscular volume
  const upperTorso = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.34, 0.25), topMat)
  upperTorso.position.set(0, 0.42, 0)
  upperBody.add(upperTorso)

  const chestVolume = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.19, 0.06), topDetailMat)
  chestVolume.position.set(0, 0.44, 0.135)
  upperBody.add(chestVolume)

  // Left arm (natural relaxed athletic stance, slight bend at elbow)
  const leftArm = buildAthleticArm(-1, topMat, skinMat)
  leftArm.shoulderPivot.position.set(-0.33, 0.54, 0)
  leftArm.shoulderPivot.rotation.z = -0.09
  leftArm.elbowPivot.rotation.x = -0.18
  upperBody.add(leftArm.shoulderPivot)

  // Right arm (friendly welcoming wave/gesture with cleanly hinged elbow)
  const rightArm = buildAthleticArm(1, topMat, skinMat)
  rightArm.shoulderPivot.position.set(0.33, 0.54, 0)
  rightArm.shoulderPivot.rotation.z = 0.18
  rightArm.shoulderPivot.rotation.x = -0.22
  rightArm.elbowPivot.rotation.x = -0.78
  rightArm.elbowPivot.rotation.z = -0.12
  upperBody.add(rightArm.shoulderPivot)

  // Head group (Minecraft-inspired cube with pixel face + 3D voxel auburn hair + thin glasses)
  const headGroup = new THREE.Group()
  headGroup.position.set(0, 0.61, 0)
  upperBody.add(headGroup)

  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.14), skinMat)
  neck.position.set(0, 0.03, 0)
  headGroup.add(neck)

  const faceTex = createMinecraftFaceTexture()
  const faceMat = new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.72, metalness: 0.02 })
  // BoxGeometry material order: +x, -x, +y, -y, +z (front), -z (back)
  const headMaterials = [skinMat, skinMat, hairDarkMat, skinMat, faceMat, hairDarkMat]
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.32), headMaterials)
  head.position.set(0, 0.22, 0)
  headGroup.add(head)

  // Thin round black eyeglasses sitting cleanly in front of pixel eyes
  for (const side of [-1, 1]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.006, 6, 14), glassesMat)
    rim.position.set(side * 0.068, 0.215, 0.168)
    headGroup.add(rim)

    const temple = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.008, 0.19), glassesMat)
    temple.position.set(side * 0.162, 0.22, 0.075)
    headGroup.add(temple)
  }
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.007, 0.007), glassesMat)
  bridge.position.set(0, 0.22, 0.168)
  headGroup.add(bridge)

  // Layered voxel dark-ginger hair volume on top, sides & back
  const hairTop = new THREE.Mesh(new THREE.BoxGeometry(0.345, 0.075, 0.345), hairDarkMat)
  hairTop.position.set(0, 0.395, 0)
  headGroup.add(hairTop)

  const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.04), hairDarkMat)
  hairBack.position.set(0, 0.27, -0.165)
  headGroup.add(hairBack)

  const voxelCurls: Array<[number, number, number, number, number, number, boolean]> = [
    [-0.1, 0.44, 0.08, 0.11, 0.065, 0.11, true],
    [0.02, 0.45, 0.09, 0.12, 0.07, 0.12, false],
    [0.12, 0.435, 0.06, 0.1, 0.06, 0.11, true],
    [-0.08, 0.445, -0.06, 0.12, 0.06, 0.12, false],
    [0.08, 0.44, -0.07, 0.11, 0.06, 0.11, true],
    [-0.06, 0.37, 0.165, 0.1, 0.045, 0.035, true],
    [0.07, 0.365, 0.165, 0.09, 0.04, 0.035, false],
  ]

  for (const [cx, cy, cz, w, h, d, warm] of voxelCurls) {
    const block = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), warm ? hairWarmMat : hairDarkMat)
    block.position.set(cx, cy, cz)
    headGroup.add(block)
  }

  function update(elapsed: number, targetPosition: THREE.Vector3): void {
    upperBody.position.y = 1.06 + Math.sin(elapsed * 2.1) * 0.009
    rightArm.elbowPivot.rotation.x = -0.78 + Math.sin(elapsed * 1.8) * 0.06

    const dx = targetPosition.x - root.position.x
    const dz = targetPosition.z - root.position.z
    const desiredYaw = Math.atan2(dx, dz) - root.rotation.y
    const clampedYaw = Math.max(-0.55, Math.min(0.55, desiredYaw))
    headGroup.rotation.y += (clampedYaw - headGroup.rotation.y) * 0.08
  }

  return { group: root, update }
}
