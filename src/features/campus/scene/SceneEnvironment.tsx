import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { Color, MathUtils, Vector3 } from 'three'
import type { AmbientLight, DirectionalLight, Fog, HemisphereLight } from 'three'
import type { SceneLighting } from '../lighting'
import { sceneQualityPresets } from '../sceneQuality'
import type { SceneQuality } from '../sceneQuality'

type SceneEnvironmentProps = {
  lighting: SceneLighting
  reducedMotion: boolean
  quality: SceneQuality
}

export function SceneEnvironment({ lighting, reducedMotion, quality }: SceneEnvironmentProps) {
  const background = useRef<Color>(null)
  const fog = useRef<Fog>(null)
  const ambient = useRef<AmbientLight>(null)
  const hemisphere = useRef<HemisphereLight>(null)
  const sun = useRef<DirectionalLight>(null)
  const renderedPhase = useRef<SceneLighting['phase'] | null>(null)
  const sky = useMemo(() => new Color(lighting.sky), [lighting.sky])
  const hemisphereSky = useMemo(() => new Color(lighting.hemisphereSky), [lighting.hemisphereSky])
  const hemisphereGround = useMemo(() => new Color(lighting.hemisphereGround), [lighting.hemisphereGround])
  const sunColour = useMemo(() => new Color(lighting.sunColour), [lighting.sunColour])
  const sunPosition = useMemo(() => new Vector3(...lighting.sunPosition), [lighting.sunPosition])
  const lowQuality = quality === 'low'
  const shadowMapSize = sceneQualityPresets[quality].shadowMapSize

  useFrame((_, delta) => {
    const immediate = reducedMotion || lowQuality || renderedPhase.current === null
    const blend = immediate ? 1 : 1 - Math.exp(-delta * 3)
    const number = (current: number, target: number) => immediate
      ? target
      : MathUtils.damp(current, target, 3, delta)

    if (background.current) {
      if (immediate) background.current.copy(sky)
      else background.current.lerp(sky, blend)
    }
    if (fog.current) {
      if (immediate) fog.current.color.copy(sky)
      else fog.current.color.lerp(sky, blend)
      fog.current.near = number(fog.current.near, lighting.fogNear)
      fog.current.far = number(fog.current.far, lighting.fogFar)
    }
    if (ambient.current) {
      ambient.current.intensity = number(ambient.current.intensity, lighting.ambientIntensity)
    }
    if (hemisphere.current) {
      if (immediate) {
        hemisphere.current.color.copy(hemisphereSky)
        hemisphere.current.groundColor.copy(hemisphereGround)
      } else {
        hemisphere.current.color.lerp(hemisphereSky, blend)
        hemisphere.current.groundColor.lerp(hemisphereGround, blend)
      }
      hemisphere.current.intensity = number(hemisphere.current.intensity, lighting.hemisphereIntensity)
    }
    if (sun.current) {
      if (immediate) {
        sun.current.color.copy(sunColour)
        sun.current.position.copy(sunPosition)
      } else {
        sun.current.color.lerp(sunColour, blend)
        sun.current.position.lerp(sunPosition, blend)
      }
      sun.current.intensity = number(sun.current.intensity, lighting.sunIntensity)
      sun.current.shadow.intensity = number(sun.current.shadow.intensity, lighting.shadowIntensity)
    }
    renderedPhase.current = lighting.phase
  })

  return (
    <>
      <color ref={background} attach="background" args={['#dbe8e5']} />
      <fog ref={fog} attach="fog" args={['#dbe8e5', 42, 85]} />
      <ambientLight ref={ambient} intensity={0.65} />
      <hemisphereLight ref={hemisphere} args={['#eaf4f2', '#6f8066', 1.1]} />
      <directionalLight
        ref={sun}
        castShadow={sceneQualityPresets[quality].shadows}
        position={[14, 24, 10]}
        intensity={2}
        shadow-mapSize-width={shadowMapSize}
        shadow-mapSize-height={shadowMapSize}
        shadow-camera-left={-24}
        shadow-camera-right={24}
        shadow-camera-top={24}
        shadow-camera-bottom={-24}
      />
    </>
  )
}
