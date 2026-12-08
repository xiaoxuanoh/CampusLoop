import { Line } from '@react-three/drei'
import { Line3, Vector3 } from 'three'
import { xecPickupPointCandidates } from '../../../data/xec/coordination'
import { fromAerial, livingQuartersBridge, livingQuartersLane, ringCentre, ringOuterRadius, westPathStart } from '../../../data/xec/campusSitePlan'
import type { CampusLocation } from '../../../types/campus'

type RoutePoint = [number, number, number]

const [startX, startZ] = fromAerial(westPathStart)
const start: RoutePoint = [startX, 0.2, startZ]

function dormRoute(entrance: RoutePoint): RoutePoint[] {
  const approach = (point: Parameters<typeof fromAerial>[0]): RoutePoint => {
    const [x, z] = fromAerial(point)
    return [x, 0.22, z]
  }
  const lane = livingQuartersLane.map(approach)
  const target = new Vector3(entrance[0], 0.22, entrance[2])
  const projected = new Vector3()
  let nearest = new Vector3(...lane[0])
  let nearestSegment = 0

  for (let index = 0; index < lane.length - 1; index += 1) {
    const segment = new Line3(new Vector3(...lane[index]), new Vector3(...lane[index + 1]))
    segment.closestPointToPoint(target, true, projected)
    if (target.distanceToSquared(projected) < target.distanceToSquared(nearest)) {
      nearest = projected.clone()
      nearestSegment = index
    }
  }

  return [
    start,
    approach(livingQuartersBridge[1]),
    ...lane.slice(0, nearestSegment + 1),
    nearest.toArray(),
    target.toArray(),
  ]
}

function routePoints(location: CampusLocation): RoutePoint[] {
  const [x, y, z] = location.position

  if (location.form === 'u') {
    const angleFromWest = (location.rotation ?? 0) + Math.PI / 2
    const sweep = Math.atan2(Math.sin(angleFromWest), Math.cos(angleFromWest))
    const segmentCount = Math.max(1, Math.ceil(Math.abs(sweep) / 0.16))
    const radius = ringOuterRadius - 0.58
    const ringPoints = Array.from({ length: segmentCount + 1 }, (_, index): RoutePoint => {
      const angle = -Math.PI / 2 + sweep * index / segmentCount
      return [ringCentre[0] + radius * Math.sin(angle), 3.4, ringCentre[1] + radius * Math.cos(angle)]
    })
    return [start, ...ringPoints]
  }

  if (location.kind === 'residential') {
    const entrance = xecPickupPointCandidates.find((point) => point.buildingId === location.id)
    if (entrance) return dormRoute(entrance.position)
  }

  return [start, [x, y + location.size[1] / 2 + 0.25, z]]
}

export function SimulatedRoute({ location }: { location: CampusLocation }) {
  return (
    <group>
      <Line
        points={routePoints(location)}
        color="#174330"
        lineWidth={3}
        dashed
        dashSize={0.35}
        gapSize={0.18}
      />
      <mesh position={start}>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshBasicMaterial color="#174330" />
      </mesh>
    </group>
  )
}
