import { useFrame } from '@react-three/fiber'
import type { ThreeEvent } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { Color, DoubleSide, ExtrudeGeometry, MathUtils, Shape } from 'three'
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

function useArcGeometry(location: CampusLocation, height: number, lowQuality: boolean) {
  return useMemo(() => {
    const arc = location.arc
    if (!arc) return null
    const [cx, cz] = arc.centre
    const [px, , pz] = location.position
    const midAngle = Math.atan2(px - cx, pz - cz)
    const half = arc.span / 2
    const segments = lowQuality ? 14 : 28
    const sector = (innerRadius: number, outerRadius: number, depth: number) => {
      const shape = new Shape()
      shape.absarc(0, 0, outerRadius, -half, half, false)
      shape.absarc(0, 0, innerRadius, half, -half, true)
      const geometry = new ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: segments })
      geometry.rotateX(-Math.PI / 2) // stands on y 0..depth
      geometry.rotateY(midAngle - Math.PI / 2) // sector centred on the building's own bearing
      return geometry
    }
    const body = sector(arc.innerRadius, arc.outerRadius, height)
    const roof = sector(arc.innerRadius - 0.08, arc.outerRadius + 0.16, 0.2)
    roof.translate(0, height, 0)
    return { body, roof, midAngle, half, offset: [cx - px, cz - pz] as [number, number] }
  }, [location, height, lowQuality])
}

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
  const arc = useArcGeometry(location, height, lowQuality)

  return (
    <group
      position={location.position}
      rotation={form === 'cylinder' ? undefined : [0, location.rotation ?? 0, 0]}
      {...hoverHandlers}
    >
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

      {form === 'arc' && arc && location.arc && (
        <group position={[arc.offset[0], 0, arc.offset[1]]}>
          <mesh geometry={arc.body} castShadow={!lowQuality} receiveShadow={!lowQuality}>
            {bodyMaterial}
          </mesh>
          <mesh geometry={arc.roof} castShadow={!lowQuality}>
            <meshStandardMaterial color="#71817d" metalness={0.35} roughness={0.5} transparent={dimmed} opacity={trimColour} />
          </mesh>
          <mesh position={[0, height * 0.45, 0]}>
            <cylinderGeometry
              args={[
                location.arc.outerRadius + 0.03,
                location.arc.outerRadius + 0.03,
                glassHeight,
                Math.max(8, Math.round(location.arc.span * (lowQuality ? 12 : 24))),
                1,
                true,
                arc.midAngle - arc.half + 0.05,
                location.arc.span - 0.1,
              ]}
            />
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
          <mesh
            position={[
              Math.sin(arc.midAngle) * (location.arc.outerRadius + 0.6),
              0.07,
              Math.cos(arc.midAngle) * (location.arc.outerRadius + 0.6),
            ]}
            rotation={[0, arc.midAngle, 0]}
          >
            <boxGeometry args={[1.7, 0.14, 1]} />
            <meshStandardMaterial color="#e5e8e3" roughness={0.85} transparent={dimmed} opacity={dimmed ? 0.45 : 1} />
          </mesh>
        </group>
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
