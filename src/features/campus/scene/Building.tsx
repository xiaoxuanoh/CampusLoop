import { useFrame } from '@react-three/fiber'
import type { ThreeEvent } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { Color, DoubleSide, ExtrudeGeometry, MathUtils, Shape } from 'three'
import type { MeshStandardMaterial } from 'three'
import { collegeWingWidth } from '../../../data/xec/campusSitePlan'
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

function useCollegeGeometry(location: CampusLocation, lowQuality: boolean) {
  const geometries = useMemo(() => {
    if (location.form !== 'u') return null
    const [width, height, reach] = location.size
    const footprint = (overhang: number, depth: number, y: number) => {
      const outerRadius = width / 2 + overhang
      const innerRadius = width / 2 - collegeWingWidth - overhang
      const end = reach + overhang
      const shape = new Shape()
        .moveTo(-outerRadius, -end)
        .lineTo(-outerRadius, 0)
        .absarc(0, 0, outerRadius, Math.PI, 0, true)
        .lineTo(outerRadius, -end)
        .lineTo(innerRadius, -end)
        .lineTo(innerRadius, 0)
        .absarc(0, 0, innerRadius, 0, Math.PI, false)
        .lineTo(-innerRadius, -end)
        .closePath()
      const geometry = new ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: false,
        curveSegments: lowQuality ? 10 : 18,
      })
      return geometry.rotateX(-Math.PI / 2).translate(0, y - height / 2, 0)
    }

    return {
      body: footprint(0, height, 0),
      glass: footprint(0.024, height * 0.54, height * 0.24),
      roof: footprint(0.1, 0.14, height),
    }
  }, [location, lowQuality])

  useEffect(() => () => {
    if (geometries) Object.values(geometries).forEach((geometry) => geometry.dispose())
  }, [geometries])

  return geometries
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
  const college = useCollegeGeometry(location, lowQuality)
  const glass = (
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
  )

  return (
    <group
      position={location.position}
      rotation={[0, location.rotation ?? 0, 0]}
      {...hoverHandlers}
    >
      {form === 'cylinder' && (
        <group scale={[1, 1, depth / width]}>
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
            {glass}
          </mesh>
        </group>
      )}

      {form === 'box' && (
        <>
          <mesh castShadow={!lowQuality} receiveShadow={!lowQuality}>
            <boxGeometry args={[width, height, depth]} />
            {bodyMaterial}
          </mesh>
          <mesh position={[0, height / 2 + 0.12, 0]} castShadow={!lowQuality}>
            <boxGeometry args={[width * 0.82, 0.24, depth * 0.82]} />
            <meshStandardMaterial color="#71817d" metalness={0.35} roughness={0.5} transparent={dimmed} opacity={trimColour} />
          </mesh>
          <mesh position={[0, -height * 0.05, depth / 2 + 0.015]}>
            <boxGeometry args={[width * 0.72, glassHeight, 0.04]} />
            {glass}
          </mesh>
          <mesh position={[0, -height / 2 + 0.08, (depth / 2 + 0.12) * (location.entranceSide ?? 1)]}>
            <boxGeometry args={[width * 0.9, 0.16, 0.35]} />
            <meshStandardMaterial color="#e5e8e3" roughness={0.85} transparent={dimmed} opacity={dimmed ? 0.45 : 1} />
          </mesh>
        </>
      )}

      {college && (
        <>
          <mesh geometry={college.body} castShadow={!lowQuality} receiveShadow={!lowQuality}>
            {bodyMaterial}
          </mesh>
          <mesh geometry={college.glass}>
            {glass}
          </mesh>
          <mesh geometry={college.roof} castShadow={!lowQuality}>
            <meshStandardMaterial color="#e1ded4" roughness={0.68} transparent={dimmed} opacity={trimColour} />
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
