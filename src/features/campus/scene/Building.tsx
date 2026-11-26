import { useFrame } from '@react-three/fiber'
import type { ThreeEvent } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { Color, MathUtils } from 'three'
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
  const glassMaterial = useRef<MeshStandardMaterial>(null)
  const materialInitialised = useRef(false)
  const targetWindowColour = useMemo(() => new Color(windowColour), [windowColour])
  const [width, height, depth] = location.size
  const glassHeight = Math.max(0.5, height * 0.45)
  const highlighted = hovered || selected

  useFrame((_, delta) => {
    const material = glassMaterial.current
    if (!material) return
    const immediate = reducedMotion || lowQuality || !materialInitialised.current
    if (immediate) material.color.copy(targetWindowColour)
    else material.color.lerp(targetWindowColour, 1 - Math.exp(-delta * 3))
    material.emissiveIntensity = immediate
      ? windowIntensity
      : MathUtils.damp(material.emissiveIntensity, windowIntensity, 3, delta)
    materialInitialised.current = true
  })

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    if (dimmed) return
    event.stopPropagation()
    onSelect(location.id)
  }

  return (
    <group
      position={location.position}
      onClick={handleClick}
      onPointerOver={(event) => {
        if (dimmed || event.pointerType === 'touch') return
        event.stopPropagation()
        onHover(location.id)
      }}
      onPointerOut={(event) => {
        if (dimmed || event.pointerType === 'touch') return
        event.stopPropagation()
        onHover(null)
      }}
    >
      <mesh castShadow={!lowQuality} receiveShadow={!lowQuality}>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial
          color={location.colour}
          roughness={0.72}
          emissive="#2b7553"
          emissiveIntensity={highlighted ? 0.38 : 0}
          transparent={dimmed}
          opacity={dimmed ? 0.38 : 1}
        />
      </mesh>
      <mesh position={[0, height / 2 + 0.12, 0]} castShadow={!lowQuality}>
        <boxGeometry args={[width * 0.82, 0.24, depth * 0.82]} />
        <meshStandardMaterial color="#71817d" metalness={0.35} roughness={0.5} transparent={dimmed} opacity={dimmed ? 0.45 : 1} />
      </mesh>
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
      {highlighted && (
        <mesh position={[0, -height / 2 + 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[Math.max(width, depth) * 0.58, Math.max(width, depth) * 0.68, lowQuality ? 16 : 32]} />
          <meshBasicMaterial color={selected ? '#174330' : '#4b8f6b'} />
        </mesh>
      )}
    </group>
  )
}
