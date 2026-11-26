import type { PickupPoint } from '../../types/messaging'
import { xecCampusLocations, xecDormitories } from './campusLocations'

const sceneLocations = [...xecCampusLocations, ...xecDormitories]

function positionFor(buildingId: string): [number, number, number] {
  const location = sceneLocations.find((item) => item.id === buildingId)
  if (!location) throw new Error(`No illustrative scene location for ${buildingId}`)
  const [x, , z] = location.position
  return [x, 0.65, z + 2]
}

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
    position: positionFor(buildingId),
    approvalStatus: 'illustrativeCandidate',
  }
}

export const xecPickupPointCandidates: PickupPoint[] = [
  candidate('xec-pickup-a-main-entrance', 'xec-building-a', 'Building A · Main entrance', 'Illustrative public landmark beside the main entrance'),
  candidate('xec-pickup-b-main-entrance', 'xec-building-b', 'Building B · Main entrance', 'Illustrative candidate at the visible main entrance'),
  candidate('xec-pickup-c-main-entrance', 'xec-building-c', 'Building C · Main entrance', 'Illustrative candidate at the visible main entrance'),
  candidate('xec-pickup-d-reception', 'xec-building-d', 'Building D · Reception', 'Illustrative public landmark at the reception area'),
  candidate('xec-pickup-e-main-entrance', 'xec-building-e', 'Building E · Main entrance', 'Illustrative candidate at the visible main entrance'),
  candidate('xec-pickup-f-main-entrance', 'xec-building-f', 'Building F · Main entrance', 'Illustrative candidate only; building use and exact entrance require confirmation'),
  candidate('xec-pickup-g-main-entrance', 'xec-building-g', 'Building G · Main entrance', 'Illustrative candidate at the visible main entrance'),
  candidate('xec-pickup-dorm-1-entrance', 'xec-dormitory-1', 'Dormitory 1 · Public entrance', 'Illustrative public entrance only; no residential details'),
  candidate('xec-pickup-dorm-2-entrance', 'xec-dormitory-2', 'Dormitory 2 · Public entrance', 'Illustrative public entrance only; no residential details'),
  candidate('xec-pickup-dorm-3-entrance', 'xec-dormitory-3', 'Dormitory 3 · Public entrance', 'Illustrative public entrance only; no residential details'),
  candidate('xec-pickup-dorm-4-entrance', 'xec-dormitory-4', 'Dormitory 4 · Public entrance', 'Illustrative public entrance only; no residential details'),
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
