import { Line } from '@react-three/drei'
import type { CampusLocation } from '../../../types/campus'

export function SimulatedRoute({ location }: { location: CampusLocation }) {
  const [x, , z] = location.position
  return (
    <group>
      <Line
        points={[[1, 0.18, 14.2], [x, 0.18, z]]}
        color="#174330"
        lineWidth={3}
        dashed
        dashSize={0.35}
        gapSize={0.18}
      />
      <mesh position={[1, 0.2, 14.2]}>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshBasicMaterial color="#174330" />
      </mesh>
    </group>
  )
}
