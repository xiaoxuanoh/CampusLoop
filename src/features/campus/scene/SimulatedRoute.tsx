import { Line } from '@react-three/drei'
import type { CampusLocation } from '../../../types/campus'

export function SimulatedRoute({ location }: { location: CampusLocation }) {
  const [x, , z] = location.position
  return (
    <group>
      <Line
        points={[[0, 0.18, -10], [x, 0.18, z]]}
        color="#174330"
        lineWidth={3}
        dashed
        dashSize={0.35}
        gapSize={0.18}
      />
      <mesh position={[0, 0.2, -10]}>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshBasicMaterial color="#174330" />
      </mesh>
    </group>
  )
}
