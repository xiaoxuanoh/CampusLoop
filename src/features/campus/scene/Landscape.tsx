import { Instance, Instances } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { ExtrudeGeometry, Path, Shape } from 'three'
import type { Mesh } from 'three'
import { canalOutline, canalSideBuildings, fromAerial, fudaCrossing, livingQuartersBridge, livingQuartersLane, ringCentre, ringOuterRadius } from '../../../data/xec/campusSitePlan'
import { sceneQualityPresets } from '../sceneQuality'
import type { SceneQuality } from '../sceneQuality'

type AerialPoint = Parameters<typeof fromAerial>[0]

const treePositions = [
  [493, 479], [640, 552], [1037, 594], [1033, 359],
  [714, 694], [765, 273], [570, 813], [88, 683],
] as const

const studentPositions = [[603, 476], [660, 401], [1021, 485], [985, 682]] as const

function aerialShape(outline: readonly AerialPoint[]) {
  const shape = new Shape()
  for (const [index, point] of outline.entries()) {
    const [x, z] = fromAerial(point)
    if (index === 0) shape.moveTo(x, -z)
    else shape.lineTo(x, -z)
  }
  return shape.closePath()
}

function useRingGeometry(lowQuality: boolean) {
  return useMemo(() => {
    const segments = lowQuality ? 28 : 48
    const outer = new Shape().absarc(0, 0, ringOuterRadius, 0, Math.PI * 2, false)
    const inner = new Path().absarc(0, 0, ringOuterRadius - 1.15, 0, Math.PI * 2, true)
    outer.holes.push(inner)
    const geometry = new ExtrudeGeometry(outer, { depth: 0.6, bevelEnabled: false, curveSegments: segments })
    return geometry.rotateX(-Math.PI / 2).translate(0, 2.65, 0)
  }, [lowQuality])
}

function Strip({ from, to, width, colour, height = 0.04 }: {
  from: AerialPoint
  to: AerialPoint
  width: number
  colour: string
  height?: number
}) {
  const [x1, z1] = fromAerial(from)
  const [x2, z2] = fromAerial(to)
  return (
    <mesh position={[(x1 + x2) / 2, height, (z1 + z2) / 2]} rotation={[-Math.PI / 2, 0, Math.atan2(z1 - z2, x2 - x1)]}>
      <planeGeometry args={[Math.hypot(x2 - x1, z2 - z1), width]} />
      <meshStandardMaterial color={colour} roughness={0.92} />
    </mesh>
  )
}

export function Landscape({ reducedMotion, quality }: { reducedMotion: boolean; quality: SceneQuality }) {
  const water = useRef<Mesh>(null)
  const preset = sceneQualityPresets[quality]
  const lowQuality = quality === 'low'
  const ring = useRingGeometry(lowQuality)
  const shore = useMemo(() => aerialShape(canalOutline), [])
  const canalBuildings = useMemo(() => canalSideBuildings.map(({ footprint, height }) => ({
    shape: aerialShape(footprint),
    height,
  })), [])

  useFrame((state) => {
    if (!reducedMotion && !lowQuality && water.current) {
      water.current.position.y = 0.023 + Math.sin(state.clock.elapsedTime * 0.45) * 0.009
    }
  })

  return (
    <group>
      <mesh position={[-7, 0, 1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow={preset.shadows}>
        <planeGeometry args={[91, 60]} />
        <meshStandardMaterial color="#aebf9b" roughness={0.95} />
      </mesh>

      <mesh ref={water} position={[0, 0.023, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow={preset.shadows}>
        <shapeGeometry args={[shore]} />
        <meshStandardMaterial color="#608f94" roughness={lowQuality ? 0.8 : 0.38} metalness={lowQuality ? 0 : 0.13} />
      </mesh>

      {canalBuildings.map(({ shape, height }) => (
        <mesh key={height} rotation={[-Math.PI / 2, 0, 0]} castShadow={preset.shadows} receiveShadow={preset.shadows}>
          <extrudeGeometry args={[shape, { depth: height, bevelEnabled: false }]} />
          <meshStandardMaterial attach="material-0" color="#919c98" roughness={0.86} />
          <meshStandardMaterial attach="material-1" color="#c5beb2" roughness={0.9} />
        </mesh>
      ))}

      <Strip from={[25, 544]} to={[1002, 13]} width={2.2} colour="#8c9793" />
      <Strip from={[343, 333]} to={fudaCrossing} width={2.05} colour="#879491" height={0.09} />
      <Strip from={fudaCrossing} to={[608, 866]} width={2.05} colour="#879491" height={0.09} />
      <Strip from={[343, 333]} to={[608, 866]} width={0.1} colour="#c9ccc0" height={0.1} />
      <Strip from={[510, 881]} to={[1245, 553]} width={2.05} colour="#879491" height={0.08} />
      <Strip from={[869, 27]} to={[1180, 603]} width={1.65} colour="#879491" height={0.08} />
      <Strip from={livingQuartersLane[0]} to={livingQuartersLane[1]} width={0.55} colour="#818985" />
      <Strip from={livingQuartersLane[1]} to={livingQuartersLane[2]} width={0.55} colour="#818985" />
      <Strip from={livingQuartersBridge[0]} to={livingQuartersBridge[1]} width={0.52} colour="#d8d6c6" height={0.15} />
      <Strip from={livingQuartersBridge[1]} to={livingQuartersBridge[2]} width={0.52} colour="#d8d6c6" height={0.15} />

      <Strip from={[742, 476]} to={[774, 529]} width={0.46} colour="#c7d8d2" height={0.12} />
      <Strip from={[879, 388]} to={[925, 422]} width={0.46} colour="#cbb27f" height={0.12} />
      <Strip from={[841, 556]} to={[900, 523]} width={0.46} colour="#c5a79b" height={0.12} />

      <mesh geometry={ring} position={[ringCentre[0], 0, ringCentre[1]]} castShadow={preset.shadows} receiveShadow={preset.shadows}>
        <meshStandardMaterial color="#e0e2d8" roughness={0.68} />
      </mesh>

      <Instances limit={preset.treeCount} castShadow={preset.shadows}>
        <cylinderGeometry args={[0.09, 0.12, 0.8, 6]} />
        <meshStandardMaterial color="#78604b" />
        {treePositions.slice(0, preset.treeCount).map((point) => {
          const [x, z] = fromAerial(point)
          return <Instance key={point[0]} position={[x, 0.4, z]} />
        })}
      </Instances>
      <Instances limit={preset.treeCount} castShadow={preset.shadows}>
        <icosahedronGeometry args={[0.65, lowQuality ? 0 : 1]} />
        <meshStandardMaterial color="#5b865d" roughness={0.9} />
        {treePositions.slice(0, preset.treeCount).map((point) => {
          const [x, z] = fromAerial(point)
          return <Instance key={point[0]} position={[x, 1.25, z]} />
        })}
      </Instances>
      {preset.studentCount > 0 && (
        <Instances limit={preset.studentCount} castShadow={preset.shadows}>
          <capsuleGeometry args={[0.1, 0.28, 4, 8]} />
          <meshStandardMaterial color="#425f70" />
          {studentPositions.slice(0, preset.studentCount).map((point) => {
            const [x, z] = fromAerial(point)
            return <Instance key={point[0]} position={[x, 0.35, z]} />
          })}
        </Instances>
      )}
    </group>
  )
}

function trackShape(radius: number) {
  const straight = 2.25
  return new Shape()
    .moveTo(radius, -straight)
    .lineTo(radius, straight)
    .absarc(0, straight, radius, 0, Math.PI, false)
    .lineTo(-radius, -straight)
    .absarc(0, -straight, radius, Math.PI, Math.PI * 2, false)
    .closePath()
}

export function SportsFacilities() {
  const [fieldX, fieldZ] = fromAerial([646, 716])
  const track = useMemo(() => trackShape(3.05), [])
  const infield = useMemo(() => trackShape(2.4), [])

  return (
    <group>
      <group position={[fieldX, 0.05, fieldZ]} rotation={[0, 0.42, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <shapeGeometry args={[track, 24]} />
          <meshStandardMaterial color="#bc694f" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <shapeGeometry args={[infield, 24]} />
          <meshStandardMaterial color="#7e9d66" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.75, 6.65]} />
          <meshStandardMaterial color="#527b55" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.47, 0.51, 24]} />
          <meshBasicMaterial color="#dce5cb" />
        </mesh>
      </group>
      <Strip from={[526, 600]} to={[605, 567]} width={3.35} colour="#6d86b5" />
      <Strip from={[725, 752]} to={[776, 730]} width={3.0} colour="#6d86b5" />
      <Strip from={[528, 600]} to={[603, 567]} width={0.04} colour="#d4def0" height={0.05} />
      <Strip from={[727, 752]} to={[774, 730]} width={0.04} colour="#d4def0" height={0.05} />
    </group>
  )
}
