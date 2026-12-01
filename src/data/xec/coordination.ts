import type { PickupPoint } from '../../types/messaging'

function candidate(
  id: string,
  buildingId: string,
  name: string,
  publicLandmark: string,
  position: [number, number, number],
): PickupPoint {
  return {
    id,
    organisationId: 'xec',
    buildingId,
    name,
    publicLandmark,
    position,
    approvalStatus: 'illustrativeCandidate',
  }
}

export const xecPickupPointCandidates: PickupPoint[] = [
  candidate('xec-pickup-a-main-entrance', 'xec-building-a', 'Building A · Main entrance', 'Illustrative candidate at the south main entrance', [3, 0.65, 12.4]),
  candidate('xec-pickup-b-main-entrance', 'xec-building-b', 'Building B · Main entrance', 'Illustrative candidate at the south-east entrance', [12.6, 0.65, 7.8]),
  candidate('xec-pickup-c-main-entrance', 'xec-building-c', 'Building C · Main entrance', 'Illustrative candidate at the east entrance', [15.1, 0.65, -2.8]),
  candidate('xec-pickup-d-reception', 'xec-building-d', 'Building D · Reception', 'Illustrative public landmark at the north reception area', [8.4, 0.65, -11.2]),
  candidate('xec-pickup-e-main-entrance', 'xec-building-e', 'Building E · Main entrance', 'Illustrative candidate at the north entrance', [-2.4, 0.65, -11.2]),
  candidate('xec-pickup-f-main-entrance', 'xec-building-f', 'Building F · Main entrance', 'Illustrative candidate only; uses beyond the confirmed cafe require confirmation', [-9.1, 0.65, -2.8]),
  candidate('xec-pickup-g-main-entrance', 'xec-building-g', 'Building G · Main entrance', 'Illustrative candidate at the visible entrance', [-6.6, 0.65, 7.8]),
  candidate('xec-pickup-h-main-entrance', 'xec-building-h', 'Building H · Main entrance', 'Illustrative candidate at the north entrance', [6, 0.65, -2.9]),
  candidate('xec-pickup-dorm-1-entrance', 'xec-dormitory-1', 'Living Quarters Building 1 · Public entrance', 'Illustrative public entrance only; no residential details', [-19.7, 0.65, 4]),
  candidate('xec-pickup-dorm-2-entrance', 'xec-dormitory-2', 'Living Quarters Building 2 · Public entrance', 'Illustrative public entrance only; no residential details', [-18.2, 0.65, -3]),
  candidate('xec-pickup-dorm-3-entrance', 'xec-dormitory-3', 'Living Quarters Building 3 · Public entrance', 'Illustrative public entrance only; no residential details', [-19.2, 0.65, -10]),
  candidate('xec-pickup-dorm-4-entrance', 'xec-dormitory-4', 'Living Quarters Building 4 · Public entrance', 'Illustrative public entrance only; no residential details', [-23.7, 0.65, -8.5]),
  candidate('xec-pickup-dorm-5-entrance', 'xec-dormitory-5', 'Living Quarters Building 5 · Public entrance', 'Illustrative public entrance only; no residential details', [-23.7, 0.65, 6]),
  candidate('xec-pickup-dorm-6-entrance', 'xec-dormitory-6', 'Living Quarters Building 6 · Public entrance', 'Illustrative public entrance only; no residential details', [-22.2, 0.65, -1]),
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
