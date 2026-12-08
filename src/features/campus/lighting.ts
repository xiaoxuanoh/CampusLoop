export type LightingPhase = 'dawn' | 'day' | 'sunset' | 'night'
export type LightingTimeMode = 'local' | LightingPhase

export type SceneLighting = {
  phase: LightingPhase
  label: string
  range: string
  sky: string
  fogNear: number
  fogFar: number
  ambientIntensity: number
  hemisphereSky: string
  hemisphereGround: string
  hemisphereIntensity: number
  sunPosition: [number, number, number]
  sunColour: string
  sunIntensity: number
  shadowIntensity: number
  windowColour: string
  windowIntensity: number
}

export const lightingPresets: Record<LightingPhase, SceneLighting> = {
  dawn: {
    phase: 'dawn',
    label: 'Dawn',
    range: '05:00–06:59',
    sky: '#b9b8c8',
    fogNear: 73,
    fogFar: 133,
    ambientIntensity: 0.48,
    hemisphereSky: '#d8d5e5',
    hemisphereGround: '#68735f',
    hemisphereIntensity: 0.85,
    sunPosition: [-20, 8, 12],
    sunColour: '#ffd0a0',
    sunIntensity: 1.15,
    shadowIntensity: 0.38,
    windowColour: '#78919a',
    windowIntensity: 0,
  },
  day: {
    phase: 'day',
    label: 'Daytime',
    range: '07:00–16:59',
    sky: '#dbe8e5',
    fogNear: 77,
    fogFar: 140,
    ambientIntensity: 0.65,
    hemisphereSky: '#eaf4f2',
    hemisphereGround: '#6f8066',
    hemisphereIntensity: 1.1,
    sunPosition: [14, 24, 10],
    sunColour: '#fff8e8',
    sunIntensity: 2,
    shadowIntensity: 0.72,
    windowColour: '#72919a',
    windowIntensity: 0,
  },
  sunset: {
    phase: 'sunset',
    label: 'Golden hour',
    range: '17:00–18:59',
    sky: '#d9aa91',
    fogNear: 71,
    fogFar: 129,
    ambientIntensity: 0.42,
    hemisphereSky: '#f2c5a4',
    hemisphereGround: '#6c6858',
    hemisphereIntensity: 0.78,
    sunPosition: [22, 7, -12],
    sunColour: '#ffad66',
    sunIntensity: 1.55,
    shadowIntensity: 0.5,
    windowColour: '#8d8376',
    windowIntensity: 0,
  },
  night: {
    phase: 'night',
    label: 'Night',
    range: '19:00–04:59',
    sky: '#17263b',
    fogNear: 67,
    fogFar: 123,
    ambientIntensity: 0.2,
    hemisphereSky: '#334c70',
    hemisphereGround: '#26372f',
    hemisphereIntensity: 0.42,
    sunPosition: [-12, 18, -16],
    sunColour: '#a9c5ef',
    sunIntensity: 0.38,
    shadowIntensity: 0.16,
    windowColour: '#b49a68',
    windowIntensity: 1.25,
  },
}

export function getLightingPhase(date: Date): LightingPhase {
  const hour = date.getHours()
  if (hour >= 5 && hour < 7) return 'dawn'
  if (hour >= 7 && hour < 17) return 'day'
  if (hour >= 17 && hour < 19) return 'sunset'
  return 'night'
}
