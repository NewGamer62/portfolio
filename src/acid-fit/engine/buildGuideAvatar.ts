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

export function buildGuideAvatar(): GuideAvatarHandle {
  const root = new THREE.Group()
  root.name = 'guide-avatar'

  const skinMat = flatMat(0xe5bea5, 0.75, 0.02)
  const hairDarkMat = flatMat(0x8c3f19, 0.85, 0.04)
  const hairWarmMat = flatMat(0xa34b1e, 0.82, 0.04)
  const glassesMat = flatMat(0x181a1f, 0.4, 0.5)
  const eyeBlueMat = flatMat(0x3a7bd5, 0.3, 0.1)
  const eyeWhiteMat = flatMat(0xf4f5f7, 0.3, 0.0)
  const topMat = flatMat(0x1b1e25, 0.72, 0.08)
  const joggersMat = flatMat(0xa4aab3, 0.88, 0.02)
  const shoeMat = flatMat(0x1c1f26, 0.65, 0.1)
  const soleMat = flatMat(0xe8eaef, 0.7, 0.05)

  // Shoes (black upper + white sole)
  for (const side of [-1, 1]) {
    const x = side * 0.13
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.04, 0.27), soleMat)
    sole.position.set(x, 0.02, 0.03)
    root.add(sole)

    const upper = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.075, 0.24), shoeMat)
    upper.position.set(x, 0.075, 0.015)
    root.add(upper)
  }

  // Loose light heather-gray sweatpants (joggers)
  for (const side of [-1, 1]) {
    const x = side * 0.13
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.085, 0.86, 6), joggersMat)
    leg.position.set(x, 0.54, 0)
    root.add(leg)
  }

  const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.39, 0.18, 0.22), joggersMat)
  pelvis.position.set(0, 0.99, 0)
  root.add(pelvis)

  // Upper body pivot for gentle breathing animation
  const upperBody = new THREE.Group()
  upperBody.position.set(0, 1.08, 0)
  root.add(upperBody)

  // Fitted black long-sleeve compression top (tall athletic taper)
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.54, 6), topMat)
  torso.scale.set(1.05, 1, 0.68)
  torso.position.set(0, 0.27, 0)
  upperBody.add(torso)

  // Left arm (relaxed at side)
  const leftArm = new THREE.Group()
  leftArm.position.set(-0.27, 0.48, 0)
  const leftSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.052, 0.56, 6), topMat)
  leftSleeve.position.set(0, -0.26, 0)
  leftArm.add(leftSleeve)
  const leftHand = new THREE.Mesh(new THREE.DodecahedronGeometry(0.055, 0), skinMat)
  leftHand.position.set(0, -0.57, 0.01)
  leftArm.add(leftHand)
  leftArm.rotation.z = -0.1
  upperBody.add(leftArm)

  // Right arm (subtle welcoming gesture toward the gym)
  const rightArm = new THREE.Group()
  rightArm.position.set(0.27, 0.48, 0)
  const rightUpperSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.058, 0.3, 6), topMat)
  rightUpperSleeve.position.set(0.04, -0.13, 0.03)
  rightUpperSleeve.rotation.z = 0.28
  rightUpperSleeve.rotation.x = -0.25
  rightArm.add(rightUpperSleeve)

  const rightForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 0.28, 6), topMat)
  rightForearm.position.set(0.14, -0.26, 0.16)
  rightForearm.rotation.x = -1.05
  rightForearm.rotation.z = 0.25
  rightArm.add(rightForearm)

  const rightHand = new THREE.Mesh(new THREE.DodecahedronGeometry(0.056, 0), skinMat)
  rightHand.position.set(0.2, -0.26, 0.29)
  rightArm.add(rightHand)
  upperBody.add(rightArm)

  // Neck & Head group (turns softly toward visitor)
  const headGroup = new THREE.Group()
  headGroup.position.set(0, 0.58, 0)
  upperBody.add(headGroup)

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.11, 6), skinMat)
  neck.position.set(0, 0.03, 0)
  headGroup.add(neck)

  // Clean low-poly head
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.27, 0.23), skinMat)
  head.position.set(0, 0.19, 0)
  headGroup.add(head)

  // Eyes (blue)
  for (const side of [-1, 1]) {
    const x = side * 0.052
    const white = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.026, 0.01), eyeWhiteMat)
    white.position.set(x, 0.21, 0.116)
    headGroup.add(white)

    const iris = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.024, 0.012), eyeBlueMat)
    iris.position.set(x, 0.21, 0.118)
    headGroup.add(iris)

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.012, 0.012), hairDarkMat)
    brow.position.set(x, 0.245, 0.118)
    headGroup.add(brow)
  }

  // Thin round black eyeglasses
  for (const side of [-1, 1]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.0055, 6, 12), glassesMat)
    rim.position.set(side * 0.055, 0.21, 0.125)
    headGroup.add(rim)

    const temple = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.008, 0.14), glassesMat)
    temple.position.set(side * 0.115, 0.215, 0.055)
    headGroup.add(temple)
  }
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.007, 0.007), glassesMat)
  bridge.position.set(0, 0.215, 0.126)
  headGroup.add(bridge)

  // Subtle smile
  const smile = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.012, 0.01), flatMat(0xb07563))
  smile.position.set(0, 0.12, 0.117)
  headGroup.add(smile)

  // Short curly/wavy dark ginger hair (layered low-poly clusters)
  const hairCap = new THREE.Mesh(new THREE.BoxGeometry(0.255, 0.095, 0.255), hairDarkMat)
  hairCap.position.set(0, 0.33, -0.005)
  headGroup.add(hairCap)

  const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.245, 0.17, 0.07), hairDarkMat)
  hairBack.position.set(0, 0.23, -0.105)
  headGroup.add(hairBack)

  const curlPositions: Array<[number, number, number, number, boolean]> = [
    [-0.08, 0.37, 0.08, 0.065, true],
    [0.0, 0.385, 0.09, 0.072, false],
    [0.085, 0.365, 0.075, 0.062, true],
    [-0.095, 0.36, -0.02, 0.062, false],
    [0.095, 0.355, -0.03, 0.06, true],
    [0.01, 0.39, -0.04, 0.07, true],
    [-0.05, 0.34, 0.115, 0.048, true],
    [0.045, 0.335, 0.11, 0.046, false],
  ]

  for (const [cx, cy, cz, radius, warm] of curlPositions) {
    const tuft = new THREE.Mesh(
      new THREE.DodecahedronGeometry(radius, 0),
      warm ? hairWarmMat : hairDarkMat,
    )
    tuft.position.set(cx, cy, cz)
    headGroup.add(tuft)
  }

  function update(elapsed: number, targetPosition: THREE.Vector3): void {
    // Gentle breathing
    upperBody.position.y = 1.08 + Math.sin(elapsed * 2.1) * 0.01
    rightArm.rotation.z = Math.sin(elapsed * 1.5) * 0.035

    // Subtle head tracking toward the visitor
    const dx = targetPosition.x - root.position.x
    const dz = targetPosition.z - root.position.z
    const desiredYaw = Math.atan2(dx, dz) - root.rotation.y
    const clampedYaw = Math.max(-0.55, Math.min(0.55, desiredYaw))
    headGroup.rotation.y += (clampedYaw - headGroup.rotation.y) * 0.08
  }

  return { group: root, update }
}
