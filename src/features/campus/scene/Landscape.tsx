import { Instance, Instances } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { BufferGeometry, CatmullRomCurve3, ExtrudeGeometry, Float32BufferAttribute, Path, Shape, Vector3 } from 'three'
import type { Mesh } from 'three'
import { ringCentre } from '../../../data/xec/campusLocations'
import { sceneQualityPresets } from '../sceneQuality'
import type { SceneQuality } from '../sceneQuality'

const treePositions = [
  [-12.4, -9.5], [-12, 6.8], [15, 3], [15.8, -6.5], [9.5, 14], [-0.5, 14.2], [-8.8, 12], [-7.5, -14.5],
  [1, -14.2], [10, -14.5], [-18, 13.5], [-22.5, 9.5], [-27.5, 1.5], [-21.5, -13], [-27.5, -4.5], [16.5, 9.5],
] as const

const studentPositions = [[4.5, 2.5], [1.2, 0.8], [5.2, -3.2], [0.8, -2.8]] as const

/**
 * The river as seen on the satellite map: one continuous bend wrapping the
 * campus on the west (between the living quarters and the teaching area),
 * along the north edge past the stadium and hall, and out down the east side.
 */
const riverPath: [number, number][] = [
  [-18.5, 17],
  [-16, 11],
  [-14.6, 5],
  [-14.2, -1],
  [-14.8, -7],
  [-15.5, -13],
  [-10, -14.6],
  [-3, -15.2],
  [4, -15.2],
  [10, -14.6],
  [15, -13],
  [18.5, -9],
  [19.5, -3],
  [19.5, 3],
  [18, 9],
  [15.5, 14.5],
]

function useRiverGeometry(halfWidth: number, samples: number) {
  return useMemo(() => {
    const curve = new CatmullRomCurve3(
      riverPath.map(([x, z]) => new Vector3(x, 0, z)),
      false,
      'catmullrom',
      0.4,
    )
    const points = curve.getPoints(samples)
    const positions: number[] = []
    const normals: number[] = []
    for (const [index, point] of points.entries()) {
      const next = points[Math.min(index + 1, points.length - 1)]
      const previous = points[Math.max(index - 1, 0)]
      const tangent = new Vector3().subVectors(next, previous).normalize()
      const normal = new Vector3(-tangent.z, 0, tangent.x)
      positions.push(
        point.x + normal.x * halfWidth, 0, point.z + normal.z * halfWidth,
        point.x - normal.x * halfWidth, 0, point.z - normal.z * halfWidth,
      )
      normals.push(0, 1, 0, 0, 1, 0)
    }
    const indices: number[] = []
    for (let index = 0; index < points.length - 1; index += 1) {
      const a = index * 2
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3)
    }
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
    geometry.setAttribute('normal', new Float32BufferAttribute(normals, 3))
    geometry.setIndex(indices)
    return geometry
  }, [halfWidth, samples])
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

export function Landscape({ reducedMotion, quality }: { reducedMotion: boolean; quality: SceneQuality }) {
  const water = useRef<Mesh>(null)
  const preset = sceneQualityPresets[quality]
  const lowQuality = quality === 'low'
  const ringGeometry = useRingGeometry(17, 1.5, lowQuality)
  const riverBed = useRiverGeometry(1.85, 160)
  const riverWater = useRiverGeometry(1.6, 160)

  useFrame((state) => {
    if (!reducedMotion && !lowQuality && water.current) {
      water.current.position.y = 0.03 + Math.sin(state.clock.elapsedTime * 0.45) * 0.025
    }
  })

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow={preset.shadows}>
        <planeGeometry args={[78, 56]} />
        <meshStandardMaterial color="#b8cbb0" roughness={0.95} />
      </mesh>
      <mesh position={[-23, 0.01, -1]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[15, 26]} />
        <meshStandardMaterial color="#b3c4ac" roughness={0.95} />
      </mesh>

      <mesh geometry={riverBed} position={[0, 0.008, 0]}>
        <meshStandardMaterial color="#6d8b90" roughness={0.9} />
      </mesh>
      <mesh ref={water} geometry={riverWater} position={[0, 0.03, 0]}>
        <meshStandardMaterial
          color="#72aebd"
          roughness={lowQuality ? 0.8 : 0.2}
          metalness={lowQuality ? 0 : 0.15}
          transparent={!lowQuality}
          opacity={lowQuality ? 1 : 0.88}
        />
      </mesh>

      <mesh position={[-14.2, 0.12, 1]} rotation={[0, 0.1, 0]}>
        <boxGeometry args={[5.4, 0.16, 1.9]} />
        <meshStandardMaterial color="#c7c1b2" roughness={0.85} />
      </mesh>
      <mesh position={[-11.6, 0.05, 1]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.3, 24]} />
        <meshStandardMaterial color="#d9d5c6" roughness={0.95} />
      </mesh>
      <mesh position={[-16.9, 0.05, 1]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.3, 24]} />
        <meshStandardMaterial color="#d9d5c6" roughness={0.95} />
      </mesh>
      <mesh position={[-8.2, 0.05, 0.9]} rotation={[-Math.PI / 2, 0, -0.05]}>
        <planeGeometry args={[7.5, 1.5]} />
        <meshStandardMaterial color="#d9d5c6" roughness={0.95} />
      </mesh>

      <mesh geometry={ringGeometry} position={[ringCentre[0], 0, ringCentre[1]]} castShadow={preset.shadows} receiveShadow={preset.shadows}>
        <meshStandardMaterial color="#c2cdc9" roughness={0.72} />
      </mesh>

      <mesh position={[ringCentre[0], 0.045, ringCentre[1]]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.8, 4.8, lowQuality ? 24 : 48]} />
        <meshStandardMaterial color="#e5e2d5" roughness={0.95} />
      </mesh>
      <mesh position={[ringCentre[0], 0.055, ringCentre[1]]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.6, 24]} />
        <meshStandardMaterial color="#72aebd" roughness={lowQuality ? 0.8 : 0.25} transparent={!lowQuality} opacity={lowQuality ? 1 : 0.9} />
      </mesh>

      <Instances limit={preset.treeCount} castShadow={preset.shadows}>
        <cylinderGeometry args={[0.09, 0.12, 0.8, 6]} />
        <meshStandardMaterial color="#78604b" />
        {treePositions.slice(0, preset.treeCount).map(([x, z]) => <Instance key={`${x}-${z}`} position={[x, 0.4, z]} />)}
      </Instances>
      <Instances limit={preset.treeCount} castShadow={preset.shadows}>
        <icosahedronGeometry args={[0.65, lowQuality ? 0 : 1]} />
        <meshStandardMaterial color="#5b865d" roughness={0.9} />
        {treePositions.slice(0, preset.treeCount).map(([x, z]) => <Instance key={`${x}-${z}`} position={[x, 1.25, z]} />)}
      </Instances>
      {preset.studentCount > 0 && (
        <Instances limit={preset.studentCount} castShadow={preset.shadows}>
          <capsuleGeometry args={[0.1, 0.28, 4, 8]} />
          <meshStandardMaterial color="#425f70" />
          {studentPositions.slice(0, preset.studentCount).map(([x, z]) => <Instance key={`${x}-${z}`} position={[x, 0.35, z]} />)}
        </Instances>
      )}
    </group>
  )
}

export function SportsFacilities() {
  return (
    <group>
      <mesh position={[-11.3, 0.12, -2.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.4, 4.6]} />
        <meshStandardMaterial color="#6f8f6f" roughness={0.95} />
      </mesh>
      <mesh position={[-10.6, 0.13, 3.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.4, 4.6]} />
        <meshStandardMaterial color="#78977d" roughness={0.9} />
      </mesh>
      <mesh position={[-5, 0.14, 13.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.8, 2.4, 32]} />
        <meshStandardMaterial color="#b57c65" roughness={0.9} />
      </mesh>
      <mesh position={[-5, 0.16, 13.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.7, 32]} />
        <meshStandardMaterial color="#759a6b" roughness={0.95} />
      </mesh>
    </group>
  )
}
