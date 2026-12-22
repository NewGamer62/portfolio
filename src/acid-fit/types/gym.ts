export type GymStationId =
  'welcome' | 'backend' | 'databases' | 'frontend' | 'ai' | 'devops' | 'pr-wall'

export type NavigationMode = 'desktop' | 'touch'

export interface Vec3 {
  x: number
  y: number
  z: number
}

export interface CorridorBounds {
  minX: number
  maxX: number
  minZ: number
  maxZ: number
}

export interface ObstacleBox {
  id: string
  minX: number
  maxX: number
  minZ: number
  maxZ: number
}

export interface GymStation {
  id: GymStationId
  order: number
  shortLabel: string
  machineName: string
  skillTitle: string
  parallelHeadline: string
  parallelBody: string
  guidePrompt: string
  stackCategoryId?: string
  projectSlugs: string[]
  machinePosition: Vec3
  standPosition: Vec3
  lookAt: Vec3
}

export interface CameraState {
  x: number
  y: number
  z: number
  yaw: number
  pitch: number
}
