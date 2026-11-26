export type SceneQuality = 'balanced' | 'low'

type SceneQualityPreset = {
  dpr: [number, number]
  shadows: boolean
  shadowMapSize: number
  treeCount: number
  studentCount: number
  compactLabels: boolean
  antialias: boolean
}

export const sceneQualityPresets: Record<SceneQuality, SceneQualityPreset> = {
  balanced: {
    dpr: [1, 1.5],
    shadows: true,
    shadowMapSize: 1024,
    treeCount: 8,
    studentCount: 4,
    compactLabels: false,
    antialias: true,
  },
  low: {
    dpr: [0.75, 1],
    shadows: false,
    shadowMapSize: 512,
    treeCount: 5,
    studentCount: 0,
    compactLabels: true,
    antialias: false,
  },
}
