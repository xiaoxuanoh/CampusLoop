import { xecCampusLocations, xecDormitories } from '../../data/xec/campusLocations'
import {
  campusFootbridges, campusRoads, canalOutline, canalSideBuildings, collegeWingWidth,
  fromAerial, livingQuartersBridge, livingQuartersLane, ringBandWidth, ringCentre,
  ringOuterRadius, sportsCourts, sportsGround,
} from '../../data/xec/campusSitePlan'
import type { CampusLocation } from '../../types/campus'

const locations = [...xecCampusLocations, ...xecDormitories]
const degrees = (radians: number) => radians * 180 / Math.PI
const aerialPoints = (points: readonly Parameters<typeof fromAerial>[0][]) =>
  points.map((point) => fromAerial(point).join(',')).join(' ')

function Footprint({ location }: { location: CampusLocation }) {
  const [x, , z] = location.position
  const [width, , depth] = location.size
  const transform = `translate(${x} ${z}) rotate(${degrees(-(location.rotation ?? 0))})`

  if (location.form === 'u') {
    const radius = (width - collegeWingWidth) / 2
    return (
      <path
        d={`M ${-radius} ${depth} V 0 A ${radius} ${radius} 0 0 1 ${radius} 0 V ${depth}`}
        transform={transform}
        fill="none"
        stroke={location.colour}
        strokeWidth={collegeWingWidth}
      />
    )
  }

  return location.form === 'cylinder'
    ? <ellipse cx={x} cy={z} rx={width / 2} ry={depth / 2} fill={location.colour} />
    : <rect x={-width / 2} y={-depth / 2} width={width} height={depth} rx={0.12} transform={transform} fill={location.colour} />
}

export function CampusOverview({ selectedId }: { selectedId?: string | null }) {
  const [fieldX, fieldZ] = fromAerial(sportsGround.centre)
  const { outerRadius, innerRadius, straight } = sportsGround

  return (
    <svg className="campus-overview" viewBox="-43 -25 72 49" role="img" aria-label="North-up XEC campus overview">
      <polygon points={aerialPoints(canalOutline)} fill="#8eb9bf" />
      {campusRoads.map(({ from, to, width }) => (
        <polyline key={from[0]} points={aerialPoints([from, to])} fill="none" stroke="#9ca9a3" strokeWidth={width} />
      ))}
      <polyline className="campus-overview__lane" points={aerialPoints(livingQuartersLane)} fill="none" stroke="#798680" strokeWidth={0.55} />
      <polyline points={aerialPoints(livingQuartersBridge)} fill="none" stroke="#f9fbf7" strokeWidth={0.52} />
      {campusFootbridges.map(({ from, to }) => (
        <polyline key={from[0]} points={aerialPoints([from, to])} fill="none" stroke="#f9fbf7" strokeWidth={0.46} />
      ))}

      <g transform={`translate(${fieldX} ${fieldZ}) rotate(${degrees(-sportsGround.rotation)})`}>
        <rect x={-outerRadius} y={-straight - outerRadius} width={2 * outerRadius} height={2 * (straight + outerRadius)} rx={outerRadius} fill="#b66d53" />
        <rect x={-innerRadius} y={-straight - innerRadius} width={2 * innerRadius} height={2 * (straight + innerRadius)} rx={innerRadius} fill="#719466" />
      </g>
      {sportsCourts.map(({ from, to, width }) => (
        <polyline key={from[0]} points={aerialPoints([from, to])} fill="none" stroke="#758db3" strokeWidth={width} />
      ))}

      {canalSideBuildings.map(({ footprint }) => (
        <polygon key={footprint[0][0]} points={aerialPoints(footprint)} fill="#a5afa9" />
      ))}
      {locations.map((location) => <Footprint key={location.id} location={location} />)}
      <circle cx={ringCentre[0]} cy={ringCentre[1]} r={ringOuterRadius - ringBandWidth / 2} fill="none" stroke="#f9fbf7" strokeWidth={ringBandWidth} />

      {locations.map(({ id, position: [x, , z], shortLabel }) => (
        <text
          key={id}
          x={x}
          y={z}
          className={id === selectedId ? 'campus-overview__selected' : undefined}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {shortLabel}
        </text>
      ))}
    </svg>
  )
}
