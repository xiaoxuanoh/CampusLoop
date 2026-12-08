import type { PickupPoint } from '../../types/messaging'
import { xecCampusLocations, xecDormitories } from './campusLocations'
import { fromAerial } from './campusSitePlan'

const buildings = [...xecCampusLocations, ...xecDormitories]

function candidate(
  id: string,
  buildingId: string,
  name: string,
  publicLandmark: string,
): PickupPoint {
  return {
    id,
    organisationId: 'xec',
    buildingId,
    name,
    publicLandmark,
    position: entrancePosition(buildingId),
    approvalStatus: 'illustrativeCandidate',
  }
}

function entrancePosition(buildingId: string): PickupPoint['position'] {
  const building = buildings.find((location) => location.id === buildingId)
  if (!building) throw new Error(`Unknown pickup building: ${buildingId}`)

  if (building.id === 'xec-building-h') {
    const [x, z] = fromAerial([834, 383])
    return [x, 0.65, z]
  }

  const [x, , z] = building.position
  const [width, , depth] = building.size
  const angle = building.rotation ?? 0
  const side = building.form === 'u' ? width / 2 - 0.43 : 0
  const front = ((building.form === 'u' ? depth : depth / 2) + 0.32) * (building.entranceSide ?? 1)
  return [
    x + side * Math.cos(angle) + front * Math.sin(angle),
    0.65,
    z - side * Math.sin(angle) + front * Math.cos(angle),
  ]
}

export const xecPickupPointCandidates: PickupPoint[] = [
  candidate('xec-pickup-a-main-entrance', 'xec-building-a', 'Building A · Main entrance', 'Illustrative candidate at the south main entrance'),
  candidate('xec-pickup-b-main-entrance', 'xec-building-b', 'Building B · Main entrance', 'Illustrative candidate at the south-east entrance'),
  candidate('xec-pickup-c-main-entrance', 'xec-building-c', 'Building C · Main entrance', 'Illustrative candidate at the east entrance'),
  candidate('xec-pickup-d-reception', 'xec-building-d', 'Building D · Reception', 'Illustrative public landmark at the north reception area'),
  candidate('xec-pickup-e-main-entrance', 'xec-building-e', 'Building E · Main entrance', 'Illustrative candidate at the north entrance'),
  candidate('xec-pickup-f-main-entrance', 'xec-building-f', 'Building F · Main entrance', 'Illustrative candidate only; uses beyond the confirmed cafe require confirmation'),
  candidate('xec-pickup-g-main-entrance', 'xec-building-g', 'Building G · Main entrance', 'Illustrative candidate at the visible entrance'),
  candidate('xec-pickup-h-main-entrance', 'xec-building-h', 'Building H · Main entrance', 'Illustrative candidate at the north entrance'),
  candidate('xec-pickup-dorm-1-entrance', 'xec-dormitory-1', 'Living Quarters Building 1 · Public entrance', 'Illustrative public entrance only; no residential details'),
  candidate('xec-pickup-dorm-2-entrance', 'xec-dormitory-2', 'Living Quarters Building 2 · Public entrance', 'Illustrative public entrance only; no residential details'),
  candidate('xec-pickup-dorm-3-entrance', 'xec-dormitory-3', 'Living Quarters Building 3 · Public entrance', 'Illustrative public entrance only; no residential details'),
  candidate('xec-pickup-dorm-4-entrance', 'xec-dormitory-4', 'Living Quarters Building 4 · Public entrance', 'Illustrative public entrance only; no residential details'),
  candidate('xec-pickup-dorm-5-entrance', 'xec-dormitory-5', 'Living Quarters Building 5 · Public entrance', 'Illustrative public entrance only; no residential details'),
  candidate('xec-pickup-dorm-6-entrance', 'xec-dormitory-6', 'Living Quarters Building 6 · Public entrance', 'Illustrative public entrance only; no residential details'),
]

export function createMeetingSlots(now = new Date()) {
  return [1, 2].map((daysAhead) => {
    const date = new Date(now)
    date.setDate(date.getDate() + daysAhead)
    date.setHours(17, 30, 0, 0)
    return {
      value: date.toISOString(),
      label: new Intl.DateTimeFormat('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }).format(date),
    }
  })
}

export const xecMeetingSlots = createMeetingSlots()
