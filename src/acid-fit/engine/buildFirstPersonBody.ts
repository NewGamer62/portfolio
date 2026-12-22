import * as THREE from 'three'

export interface FirstPersonBodyHandle {
  group: THREE.Group
  update: (x: number, z: number, yaw: number, elapsed: number, isWalking: boolean) => void
}

function flatMat(color: number, roughness = 0.82, metalness = 0.05): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    flatShading: true,
  })
}

/**
 * Neutral, inclusive low-poly first-person body visible when the visitor looks down.
 * Intentionally contains zero visible skin (covered neutral athletic top, dark joggers, neutral sneakers).
 */
export function buildFirstPersonBody(): FirstPersonBodyHandle {
  const root = new THREE.Group()
  root.name = 'first-person-body'

  const topMat = flatMat(0x242934, 0.8)
  const pantsMat = flatMat(0x181b22, 0.86)
  const shoeUpperMat = flatMat(0x4b5563, 0.72)
  const soleMat = flatMat(0xe5e7eb, 0.75)

  // Slight backward offset (+Z in local camera space) so torso never clips near plane when looking straight
  const bodyOffset = new THREE.Group()
  bodyOffset.position.set(0, 0, 0.14)
  root.add(bodyOffset)

  // Lower torso / sweatshirt hem (stops well below eye level at y=1.32)
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.17, 0.44, 6), topMat)
  torso.scale.set(1.12, 1, 0.68)
  torso.position.set(0, 1.08, 0)
  bodyOffset.add(torso)

  // Left & Right legs + neutral sneakers
  const leftLegPivot = new THREE.Group()
  leftLegPivot.position.set(-0.12, 0.86, 0)
  const rightLegPivot = new THREE.Group()
  rightLegPivot.position.set(0.12, 0.86, 0)

  for (const pivot of [leftLegPivot, rightLegPivot]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.072, 0.76, 6), pantsMat)
    leg.position.set(0, -0.38, 0)
    pivot.add(leg)

    const shoeUpper = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.075, 0.25), shoeUpperMat)
    shoeUpper.position.set(0, -0.78, -0.04)
    pivot.add(shoeUpper)

    const shoeSole = new THREE.Mesh(new THREE.BoxGeometry(0.126, 0.032, 0.265), soleMat)
    shoeSole.position.set(0, -0.835, -0.04)
    pivot.add(shoeSole)

    bodyOffset.add(pivot)
  }

  let stridePhase = 0

  function update(x: number, z: number, yaw: number, elapsed: number, isWalking: boolean): void {
    root.position.set(x, 0, z)
    root.rotation.y = yaw

    if (isWalking) {
      stridePhase = elapsed * 8.5
      const swing = Math.sin(stridePhase) * 0.28
      leftLegPivot.rotation.x = swing
      rightLegPivot.rotation.x = -swing
    } else {
      leftLegPivot.rotation.x *= 0.82
      rightLegPivot.rotation.x *= 0.82
    }
  }

  return { group: root, update }
}
