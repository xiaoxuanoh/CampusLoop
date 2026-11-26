import { Instance, Instances } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Mesh } from 'three'
import { sceneQualityPresets } from '../sceneQuality'
import type { SceneQuality } from '../sceneQuality'

const treePositions = [
  [-15, -5], [-12, -9], [-7, 7], [-3, -10], [2, 9], [8, 9], [13, -6], [15, 3],
] as const

const studentPositions = [[-4, -2], [1, 1], [7, 3], [-10, 6]] as const

export function Landscape({ reducedMotion, quality }: { reducedMotion: boolean; quality: SceneQuality }) {
  const water = useRef<Mesh>(null)
  const preset = sceneQualityPresets[quality]
  const lowQuality = quality === 'low'

  useFrame((state) => {
    if (!reducedMotion && !lowQuality && water.current) {
      water.current.position.y = 0.03 + Math.sin(state.clock.elapsedTime * 0.45) * 0.025
    }
  })

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow={preset.shadows}>
        <planeGeometry args={[42, 34]} />
        <meshStandardMaterial color="#b8cbb0" roughness={0.95} />
      </mesh>
      <mesh ref={water} position={[0, 0.03, 2]} rotation={[-Math.PI / 2, 0, -0.14]}>
        <planeGeometry args={[44, 4.5]} />
        <meshStandardMaterial
          color="#72aebd"
          roughness={lowQuality ? 0.8 : 0.2}
          metalness={lowQuality ? 0 : 0.15}
          transparent={!lowQuality}
          opacity={lowQuality ? 1 : 0.88}
        />
      </mesh>
      <mesh position={[0, 0.045, -10]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[38, 2]} />
        <meshStandardMaterial color="#77827e" roughness={0.9} />
      </mesh>
      <mesh position={[-2, 0.055, -1]} rotation={[-Math.PI / 2, 0, 0.25]}>
        <planeGeometry args={[33, 0.7]} />
        <meshStandardMaterial color="#e5e2d5" roughness={0.95} />
      </mesh>
      <mesh position={[5, 0.08, 1.5]} rotation={[0, -0.14, 0]} receiveShadow={preset.shadows}>
        <boxGeometry args={[2, 0.16, 7]} />
        <meshStandardMaterial color="#c7c1b2" roughness={0.85} />
      </mesh>
      <mesh position={[-11, 0.05, -1]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.2, 24]} />
        <meshStandardMaterial color="#8eae87" roughness={0.95} />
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

export function SportsFacilities({ quality }: { quality: SceneQuality }) {
  const shadows = sceneQualityPresets[quality].shadows
  return (
    <group>
      <mesh position={[13, 1, -10]} castShadow={shadows}>
        <boxGeometry args={[4, 2, 3]} />
        <meshStandardMaterial color="#b9c4c1" roughness={0.7} />
      </mesh>
      <mesh position={[10, 0.12, -12]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.2, 32]} />
        <meshStandardMaterial color="#b57c65" roughness={0.9} />
      </mesh>
      <mesh position={[10, 0.14, -12]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.5, 32]} />
        <meshStandardMaterial color="#759a6b" roughness={0.95} />
      </mesh>
      <mesh position={[-15, 0.06, -12]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5, 3]} />
        <meshStandardMaterial color="#78977d" roughness={0.9} />
      </mesh>
    </group>
  )
}
