import { Canvas } from '@react-three/fiber'
import { xecCampusLocations, xecDormitories } from '../../../data/xec/campusLocations'
import { xecPickupPointCandidates } from '../../../data/xec/coordination'
import { sceneQualityPresets } from '../sceneQuality'
import type { SceneQuality } from '../sceneQuality'
import { Building } from './Building'
import { CameraRig } from './CameraRig'
import { LabelProjection } from './LabelProjection'
import { Landscape, SportsFacilities } from './Landscape'
import { PickupMarker } from './PickupMarker'
import { SceneEnvironment } from './SceneEnvironment'
import { SimulatedRoute } from './SimulatedRoute'
import type { SceneLighting } from '../lighting'

type CampusSceneProps = {
  resetKey: number
  reducedMotion: boolean
  quality: SceneQuality
  lighting: SceneLighting
  pickupMode: boolean
  hoveredId: string | null
  selectedId: string | null
  selectedPickupId: string | null
  navigationLocationId: string | null
  onHover: (locationId: string | null) => void
  onSelect: (locationId: string) => void
  onPickupSelect: (pointId: string) => void
}

export default function CampusScene({
  resetKey,
  reducedMotion,
  quality,
  lighting,
  pickupMode,
  hoveredId,
  selectedId,
  selectedPickupId,
  navigationLocationId,
  onHover,
  onSelect,
  onPickupSelect,
}: CampusSceneProps) {
  const locations = [...xecCampusLocations, ...xecDormitories]
  const navigationLocation = locations.find((location) => location.id === navigationLocationId)
  const preset = sceneQualityPresets[quality]
  const lowPower = quality === 'low'
  const portrait = window.innerWidth < window.innerHeight

  return (
    <Canvas
      shadows={preset.shadows}
      dpr={preset.dpr}
      frameloop={reducedMotion || lowPower ? 'demand' : 'always'}
      camera={{ position: portrait ? [-3, 52, 47] : [-3, 32, 34], fov: portrait ? 75 : 42 }}
      gl={{ antialias: preset.antialias, powerPreference: lowPower ? 'low-power' : 'high-performance' }}
      data-lighting-phase={lighting.phase}
      data-window-lighting={lighting.windowIntensity > 0 ? 'on' : 'off'}
      data-scene-quality={quality}
      data-frameloop={reducedMotion || lowPower ? 'demand' : 'always'}
      data-shadows={preset.shadows ? 'on' : 'off'}
      role="img"
      aria-label={pickupMode
        ? `Stylised XEC campus scene in ${lighting.label.toLowerCase()} lighting, simplified from the official campus layout. Select markers or use the text pickup list.`
        : `Stylised XEC campus scene in ${lighting.label.toLowerCase()} lighting, simplified from the official campus layout. Select buildings or use the location list.`}
    >
      <SceneEnvironment lighting={lighting} reducedMotion={reducedMotion} quality={quality} />
      <Landscape reducedMotion={reducedMotion} quality={quality} />
      <SportsFacilities />
      {locations.map((location) => (
        <Building
          key={location.id}
          location={location}
          dimmed={pickupMode}
          hovered={!pickupMode && hoveredId === location.id}
          selected={!pickupMode && selectedId === location.id}
          reducedMotion={reducedMotion}
          lowQuality={lowPower}
          windowColour={lighting.windowColour}
          windowIntensity={lighting.windowIntensity}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}
      {pickupMode && xecPickupPointCandidates.map((point) => (
        <PickupMarker
          key={point.id}
          point={point}
          hovered={hoveredId === point.id}
          selected={selectedPickupId === point.id}
          onHover={onHover}
          onSelect={onPickupSelect}
        />
      ))}
      {!pickupMode && navigationLocation && <SimulatedRoute location={navigationLocation} />}
      <LabelProjection
        locations={locations}
        pickupPoints={pickupMode ? xecPickupPointCandidates : []}
        quality={quality}
        selectedId={selectedId}
        selectedPickupId={selectedPickupId}
      />
      <CameraRig resetKey={resetKey} reducedMotion={reducedMotion} quality={quality} />
    </Canvas>
  )
}
