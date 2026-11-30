import { Instance, Instances } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Mesh } from 'three'
import { sceneQualityPresets } from '../sceneQuality'
import type { SceneQuality } from '../sceneQuality'

const treePositions = [
  [-14.5, -13.5], [-9, -14.5], [4, -14], [8.5, 8], [12.5, -8.5], [13.5, 1.5], [5.5, 13.5],
  [-6.5, 12.5], [-25.8, -10.5], [-25.8, 1.5], [-25.8, 10.5], [-19.2, -11.5], [-19.2, 12.5],
] as const

const studentPositions = [[1.5, 8.5], [-2, 3], [3.5, 2], [0, -4]] as const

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
        <planeGeometry args={[60, 44]} />
        <meshStandardMaterial color="#b8cbb0" roughness={0.95} />
      </mesh>
      <mesh position={[-22.6, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7.8, 30]} />
        <meshStandardMaterial color="#b3c4ac" roughness={0.95} />
      </mesh>

      <mesh position={[-17, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.4, 44]} />
        <meshStandardMaterial color="#6d8b90" roughness={0.9} />
      </mesh>
      <mesh ref={water} position={[-17, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.2, 44]} />
        <meshStandardMaterial
          color="#72aebd"
          roughness={lowQuality ? 0.8 : 0.2}
          metalness={lowQuality ? 0 : 0.15}
          transparent={!lowQuality}
          opacity={lowQuality ? 1 : 0.88}
        />
      </mesh>

      <mesh position={[-17, 0.1, 2.5]}>
        <boxGeometry args={[4.8, 0.16, 1.8]} />
        <meshStandardMaterial color="#c7c1b2" roughness={0.85} />
      </mesh>
      <mesh position={[-14.6, 0.05, 2.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.7, 24]} />
        <meshStandardMaterial color="#d9d5c6" roughness={0.95} />
      </mesh>

      <mesh position={[-0.5, 0.045, -14.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[32, 2.4]} />
        <meshStandardMaterial color="#77827e" roughness={0.9} />
      </mesh>

      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.5, 4.4, lowQuality ? 24 : 48]} />
        <meshStandardMaterial color="#e5e2d5" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.055, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.3, 24]} />
        <meshStandardMaterial color="#72aebd" roughness={lowQuality ? 0.8 : 0.25} transparent={!lowQuality} opacity={lowQuality ? 1 : 0.9} />
      </mesh>

      <mesh position={[1, 0.05, 13.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.6, 3.6]} />
        <meshStandardMaterial color="#e5e2d5" roughness={0.95} />
      </mesh>
      <mesh position={[-10.5, 0.05, -8.5]} rotation={[-Math.PI / 2, 0, 0.6]}>
        <planeGeometry args={[7, 0.8]} />
        <meshStandardMaterial color="#e5e2d5" roughness={0.95} />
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
      <mesh position={[-13.6, 0.12, -4.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.4, 4.6]} />
        <meshStandardMaterial color="#6f8f6f" roughness={0.95} />
      </mesh>
      <mesh position={[-13.6, 0.13, 0.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.4, 4.6]} />
        <meshStandardMaterial color="#78977d" roughness={0.9} />
      </mesh>
      <mesh position={[-13.4, 0.14, 7]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.6, 3.3, 32]} />
        <meshStandardMaterial color="#b57c65" roughness={0.9} />
      </mesh>
      <mesh position={[-13.4, 0.16, 7]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.5, 32]} />
        <meshStandardMaterial color="#759a6b" roughness={0.95} />
      </mesh>
    </group>
  )
}
