import type { ThreeEvent } from '@react-three/fiber'
import type { PickupPoint } from '../../../types/messaging'

type PickupMarkerProps = {
  point: PickupPoint
  hovered: boolean
  selected: boolean
  onHover: (pointId: string | null) => void
  onSelect: (pointId: string) => void
}

export function PickupMarker({ point, hovered, selected, onHover, onSelect }: PickupMarkerProps) {
  const highlighted = hovered || selected

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    onSelect(point.id)
  }

  return (
    <group
      position={point.position}
      scale={highlighted ? 1.2 : 1}
      onClick={handleClick}
      onPointerOver={(event) => {
        event.stopPropagation()
        onHover(point.id)
      }}
      onPointerOut={(event) => {
        event.stopPropagation()
        onHover(null)
      }}
    >
      <mesh position={[0, 0.35, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.28, 0.7, 12]} />
        <meshStandardMaterial color="#b96d19" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.85, 0]} castShadow>
        <sphereGeometry args={[0.36, 16, 16]} />
        <meshStandardMaterial
          color={selected ? '#174330' : '#d48a2f'}
          emissive="#a9580c"
          emissiveIntensity={highlighted ? 0.45 : 0.15}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.45, 0.55, 24]} />
        <meshBasicMaterial color={selected ? '#174330' : '#f3c066'} />
      </mesh>
    </group>
  )
}
