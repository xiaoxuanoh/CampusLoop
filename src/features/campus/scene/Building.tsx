import { useFrame } from '@react-three/fiber'
import type { ThreeEvent } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { Color, DoubleSide, ExtrudeGeometry, MathUtils, Path, Shape } from 'three'
import type { MeshStandardMaterial } from 'three'
import type { CampusLocation } from '../../../types/campus'

type BuildingProps = {
  location: CampusLocation
  dimmed: boolean
  hovered: boolean
  selected: boolean
  reducedMotion: boolean
  lowQuality: boolean
  windowColour: string
  windowIntensity: number
  onHover: (locationId: string | null) => void
  onSelect: (locationId: string) => void
}

const wingThickness = 1.3

function useWindowMaterial(
  windowColour: string,
  windowIntensity: number,
  reducedMotion: boolean,
  lowQuality: boolean,
) {
  const material = useRef<MeshStandardMaterial>(null)
  const materialInitialised = useRef(false)
  const targetWindowColour = useMemo(() => new Color(windowColour), [windowColour])

  useFrame((_, delta) => {
    const current = material.current
    if (!current) return
    const immediate = reducedMotion || lowQuality || !materialInitialised.current
    if (immediate) current.color.copy(targetWindowColour)
    else current.color.lerp(targetWindowColour, 1 - Math.exp(-delta * 3))
    current.emissiveIntensity = immediate
      ? windowIntensity
      : MathUtils.damp(current.emissiveIntensity, windowIntensity, 3, delta)
    materialInitialised.current = true
  })

  return material
}

function useRingGeometry(outerDiameter: number, height: number, lowQuality: boolean) {
  return useMemo(() => {
    const outer = new Shape().absarc(0, 0, outerDiameter / 2, 0, Math.PI * 2, false)
    const inner = new Shape().absarc(0, 0, outerDiameter / 2 - 2.2, 0, Math.PI * 2, true)
    outer.holes.push(new Path(inner.getPoints(lowQuality ? 24 : 48)))
    const geometry = new ExtrudeGeometry(outer, { depth: height, bevelEnabled: false, curveSegments: lowQuality ? 24 : 48 })
    geometry.rotateX(-Math.PI / 2)
    geometry.translate(0, height / 2, 0)
    return geometry
  }, [outerDiameter, height, lowQuality])
}

export function Building({
  location,
  dimmed,
  hovered,
  selected,
  reducedMotion,
  lowQuality,
  windowColour,
  windowIntensity,
  onHover,
  onSelect,
}: BuildingProps) {
  const glassMaterial = useWindowMaterial(windowColour, windowIntensity, reducedMotion, lowQuality)
  const [width, height, depth] = location.size
  const glassHeight = Math.max(0.5, height * 0.45)
  const highlighted = hovered || selected
  const form = location.form ?? 'box'
  const ringGeometry = useRingGeometry(width, height, lowQuality)

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    if (dimmed) return
    event.stopPropagation()
    onSelect(location.id)
  }

  const hoverHandlers = {
    onClick: handleClick,
    onPointerOver: (event: ThreeEvent<PointerEvent>) => {
      if (dimmed || event.pointerType === 'touch') return
      event.stopPropagation()
      onHover(location.id)
    },
    onPointerOut: (event: ThreeEvent<PointerEvent>) => {
      if (dimmed || event.pointerType === 'touch') return
      event.stopPropagation()
      onHover(null)
    },
  }

  const bodyMaterial = (
    <meshStandardMaterial
      color={location.colour}
      roughness={0.72}
      emissive="#2b7553"
      emissiveIntensity={highlighted ? 0.38 : 0}
      transparent={dimmed}
      opacity={dimmed ? 0.38 : 1}
    />
  )

  const trimColour = dimmed ? 0.45 : 1

  const uWing = (key: string, barWidth: number, barDepth: number, x: number, z: number, withGlass: boolean) => (
    <group key={key} position={[x, 0, z]}>
      <mesh castShadow={!lowQuality} receiveShadow={!lowQuality}>
        <boxGeometry args={[barWidth, height, barDepth]} />
        {bodyMaterial}
      </mesh>
      <mesh position={[0, height / 2 + 0.1, 0]} castShadow={!lowQuality}>
        <boxGeometry args={[barWidth * 0.86, 0.2, barDepth * 0.86]} />
        <meshStandardMaterial color="#71817d" metalness={0.35} roughness={0.5} transparent={dimmed} opacity={trimColour} />
      </mesh>
      {withGlass && (
        <mesh position={[0, -height * 0.05, barDepth / 2 + 0.015]}>
          <boxGeometry args={[barWidth * 0.72, glassHeight, 0.04]} />
          <meshStandardMaterial
            ref={glassMaterial}
            color="#72919a"
            metalness={0.35}
            roughness={0.25}
            emissive="#ffd58a"
            emissiveIntensity={0}
            transparent={dimmed}
            opacity={dimmed ? 0.4 : 1}
          />
        </mesh>
      )}
    </group>
  )

  return (
    <group
      position={location.position}
      rotation={form === 'ring' || form === 'cylinder' ? undefined : [0, location.rotation ?? 0, 0]}
      {...hoverHandlers}
    >
      {form === 'ring' && (
        <mesh geometry={ringGeometry} castShadow={!lowQuality} receiveShadow={!lowQuality}>
          {bodyMaterial}
        </mesh>
      )}

      {form === 'cylinder' && (
        <>
          <mesh castShadow={!lowQuality} receiveShadow={!lowQuality}>
            <cylinderGeometry args={[width / 2, width / 2, height, lowQuality ? 20 : 32]} />
            {bodyMaterial}
          </mesh>
          <mesh position={[0, height / 2 + 0.1, 0]} castShadow={!lowQuality}>
            <cylinderGeometry args={[width * 0.42, width * 0.42, 0.2, lowQuality ? 20 : 32]} />
            <meshStandardMaterial color="#71817d" metalness={0.35} roughness={0.5} transparent={dimmed} opacity={trimColour} />
          </mesh>
          <mesh position={[0, -height * 0.05, 0]}>
            <cylinderGeometry args={[width / 2 + 0.02, width / 2 + 0.02, glassHeight, lowQuality ? 20 : 32, 1, true]} />
            <meshStandardMaterial
              ref={glassMaterial}
              color="#72919a"
              metalness={0.35}
              roughness={0.25}
              emissive="#ffd58a"
              emissiveIntensity={0}
              transparent={dimmed}
              opacity={dimmed ? 0.4 : 1}
              side={DoubleSide}
            />
          </mesh>
        </>
      )}

      {(form === 'box' || form === 'stadium') && (
        <>
          <mesh castShadow={!lowQuality} receiveShadow={!lowQuality}>
            <boxGeometry args={[width, height, depth]} />
            {bodyMaterial}
          </mesh>
          <mesh position={[0, height / 2 + 0.12, 0]} castShadow={!lowQuality}>
            <boxGeometry args={[width * 0.82, 0.24, depth * 0.82]} />
            <meshStandardMaterial color="#71817d" metalness={0.35} roughness={0.5} transparent={dimmed} opacity={trimColour} />
          </mesh>
          {form === 'stadium' && (
            <mesh position={[0, height + 0.35, 0]} rotation={[0, 0, Math.PI / 2]} castShadow={!lowQuality}>
              <cylinderGeometry args={[depth * 0.52, depth * 0.52, width * 0.9, lowQuality ? 16 : 28, 1, false, 0, Math.PI]} />
              <meshStandardMaterial color="#9aa8a4" metalness={0.25} roughness={0.55} transparent={dimmed} opacity={dimmed ? 0.45 : 1} />
            </mesh>
          )}
          <mesh position={[0, -height * 0.05, depth / 2 + 0.015]}>
            <boxGeometry args={[width * 0.72, glassHeight, 0.04]} />
            <meshStandardMaterial
              ref={glassMaterial}
              color="#72919a"
              metalness={0.35}
              roughness={0.25}
              emissive="#ffd58a"
              emissiveIntensity={0}
              transparent={dimmed}
              opacity={dimmed ? 0.4 : 1}
            />
          </mesh>
          <mesh position={[0, -height / 2 + 0.08, depth / 2 + 0.12]}>
            <boxGeometry args={[width * 0.9, 0.16, 0.35]} />
            <meshStandardMaterial color="#e5e8e3" roughness={0.85} transparent={dimmed} opacity={dimmed ? 0.45 : 1} />
          </mesh>
        </>
      )}

      {form === 'u' && (
        <>
          {uWing('back', width, wingThickness, 0, -depth / 2 + wingThickness / 2, true)}
          {uWing('wing-left', wingThickness, depth, -width / 2 + wingThickness / 2, 0, false)}
          {uWing('wing-right', wingThickness, depth, width / 2 - wingThickness / 2, 0, false)}
          <mesh position={[0, -height / 2 + 0.08, depth / 2 - 0.1]}>
            <boxGeometry args={[width * 0.5, 0.16, 0.35]} />
            <meshStandardMaterial color="#e5e8e3" roughness={0.85} transparent={dimmed} opacity={dimmed ? 0.45 : 1} />
          </mesh>
        </>
      )}

      {highlighted && (
        <mesh position={[0, -height / 2 + 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[Math.max(width, depth) * 0.58, Math.max(width, depth) * 0.68, lowQuality ? 16 : 32]} />
          <meshBasicMaterial color={selected ? '#174330' : '#4b8f6b'} />
        </mesh>
      )}
    </group>
  )
}
