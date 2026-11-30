import { Instance, Instances } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { ExtrudeGeometry, Path, Shape } from 'three'
import type { Mesh } from 'three'
import { sceneQualityPresets } from '../sceneQuality'
import type { SceneQuality } from '../sceneQuality'

const treePositions = [
  [-9, -16.5], [7, -13], [8.5, 8], [12.5, -8.5], [13.5, 1.5], [5.5, 13.5], [-6.8, 12.8],
  [-15.5, -12.5], [-20, 12], [-16, 10.5], [-22, -2], [-15.8, -5.5], [-18.5, -10],
] as const

const studentPositions = [[1.5, 8.5], [-2, 3], [3.5, 2], [0, -4]] as const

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
  const waterA = useRef<Mesh>(null)
  const waterB = useRef<Mesh>(null)
  const waterC = useRef<Mesh>(null)
  const preset = sceneQualityPresets[quality]
  const lowQuality = quality === 'low'
  const ringGeometry = useRingGeometry(17, 1.5, lowQuality)

  useFrame((state) => {
    if (!reducedMotion && !lowQuality) {
      const offset = Math.sin(state.clock.elapsedTime * 0.45) * 0.025
      if (waterA.current) waterA.current.position.y = 0.03 + offset
      if (waterB.current) waterB.current.position.y = 0.03 - offset
      if (waterC.current) waterC.current.position.y = 0.03 + offset * 0.6
    }
  })

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow={preset.shadows}>
        <planeGeometry args={[60, 44]} />
        <meshStandardMaterial color="#b8cbb0" roughness={0.95} />
      </mesh>
      <mesh position={[-19, 0.01, -0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[11, 24]} />
        <meshStandardMaterial color="#b3c4ac" roughness={0.95} />
      </mesh>

      <mesh position={[-12.75, -6, 0.015]} rotation={[-Math.PI / 2, 0, 0.089]}>
        <planeGeometry args={[3.4, 29]} />
        <meshStandardMaterial color="#6d8b90" roughness={0.9} />
      </mesh>
      <mesh ref={waterA} position={[-12.75, 0.03, -6]} rotation={[-Math.PI / 2, 0, 0.089]}>
        <planeGeometry args={[3.1, 28.5]} />
        <meshStandardMaterial
          color="#72aebd"
          roughness={lowQuality ? 0.8 : 0.2}
          metalness={lowQuality ? 0 : 0.15}
          transparent={!lowQuality}
          opacity={lowQuality ? 1 : 0.88}
        />
      </mesh>

      <mesh position={[-11.5, 8, 0.016]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.5, 24]} />
        <meshStandardMaterial color="#6d8b90" roughness={0.9} />
      </mesh>
      <mesh position={[-11.5, 0.032, 8]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.2, 24]} />
        <meshStandardMaterial
          color="#72aebd"
          roughness={lowQuality ? 0.8 : 0.2}
          metalness={lowQuality ? 0 : 0.15}
          transparent={!lowQuality}
          opacity={lowQuality ? 1 : 0.88}
        />
      </mesh>
      <mesh position={[-12.9, -6, 0.016]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.1, 24]} />
        <meshStandardMaterial color="#6d8b90" roughness={0.9} />
      </mesh>
      <mesh position={[-12.9, 0.032, -6]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.8, 24]} />
        <meshStandardMaterial
          color="#72aebd"
          roughness={lowQuality ? 0.8 : 0.2}
          metalness={lowQuality ? 0 : 0.15}
          transparent={!lowQuality}
          opacity={lowQuality ? 1 : 0.88}
        />
      </mesh>

      <mesh position={[-4.75, 15, 0.015]} rotation={[-Math.PI / 2, 0, 0.766]}>
        <planeGeometry args={[3.4, 20.5]} />
        <meshStandardMaterial color="#6d8b90" roughness={0.9} />
      </mesh>
      <mesh ref={waterB} position={[-4.75, 0.03, 15]} rotation={[-Math.PI / 2, 0, 0.766]}>
        <planeGeometry args={[3.1, 20]} />
        <meshStandardMaterial
          color="#72aebd"
          roughness={lowQuality ? 0.8 : 0.2}
          metalness={lowQuality ? 0 : 0.15}
          transparent={!lowQuality}
          opacity={lowQuality ? 1 : 0.88}
        />
      </mesh>

      <mesh position={[3.55, -14, 0.015]} rotation={[-Math.PI / 2, 0, 2.02]}>
        <planeGeometry args={[3.4, 37.5]} />
        <meshStandardMaterial color="#6d8b90" roughness={0.9} />
      </mesh>
      <mesh ref={waterC} position={[3.55, 0.03, -14]} rotation={[-Math.PI / 2, 0, 2.02]}>
        <planeGeometry args={[3.1, 37]} />
        <meshStandardMaterial
          color="#72aebd"
          roughness={lowQuality ? 0.8 : 0.2}
          metalness={lowQuality ? 0 : 0.15}
          transparent={!lowQuality}
          opacity={lowQuality ? 1 : 0.88}
        />
      </mesh>

      <mesh position={[-12.3, 0.1, 0]} rotation={[0, 0.089, 0]}>
        <boxGeometry args={[5.2, 0.16, 1.8]} />
        <meshStandardMaterial color="#c7c1b2" roughness={0.85} />
      </mesh>
      <mesh position={[-10, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.4, 24]} />
        <meshStandardMaterial color="#d9d5c6" roughness={0.95} />
      </mesh>
      <mesh position={[-14.7, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.4, 24]} />
        <meshStandardMaterial color="#d9d5c6" roughness={0.95} />
      </mesh>
      <mesh position={[4, 0.1, -14.2]} rotation={[0, 2.02, 0]}>
        <boxGeometry args={[3.6, 0.14, 1.8]} />
        <meshStandardMaterial color="#c7c1b2" roughness={0.85} />
      </mesh>

      <mesh geometry={ringGeometry} position={[0, 0, 0]} castShadow={preset.shadows} receiveShadow={preset.shadows}>
        <meshStandardMaterial color="#c2cdc9" roughness={0.72} />
      </mesh>

      <mesh position={[-0.5, 0.045, -14.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[32, 2.4]} />
        <meshStandardMaterial color="#77827e" roughness={0.9} />
      </mesh>

      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.8, 4.8, lowQuality ? 24 : 48]} />
        <meshStandardMaterial color="#e5e2d5" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.055, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.6, 24]} />
        <meshStandardMaterial color="#72aebd" roughness={lowQuality ? 0.8 : 0.25} transparent={!lowQuality} opacity={lowQuality ? 1 : 0.9} />
      </mesh>

      <mesh position={[1.6, 0.05, 12.9]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.6, 2.4]} />
        <meshStandardMaterial color="#e5e2d5" roughness={0.95} />
      </mesh>
      <mesh position={[-8.5, 0.05, -7.5]} rotation={[-Math.PI / 2, 0, 0.6]}>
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
      <mesh position={[-8.8, 0.12, -6]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.4, 4.6]} />
        <meshStandardMaterial color="#6f8f6f" roughness={0.95} />
      </mesh>
      <mesh position={[-5, 0.13, -7]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.4, 4.6]} />
        <meshStandardMaterial color="#78977d" roughness={0.9} />
      </mesh>
      <mesh position={[-4.5, 0.14, 11.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.8, 2.4, 32]} />
        <meshStandardMaterial color="#b57c65" roughness={0.9} />
      </mesh>
      <mesh position={[-4.5, 0.16, 11.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.7, 32]} />
        <meshStandardMaterial color="#759a6b" roughness={0.95} />
      </mesh>
    </group>
  )
}
