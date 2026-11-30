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
  candidate('xec-pickup-a-main-entrance', 'xec-building-a', 'Building A · Main entrance', 'Illustrative candidate at the south main entrance by the river', [1, 0.65, 13.5]),
  candidate('xec-pickup-b-main-entrance', 'xec-building-b', 'Building B · Main entrance', 'Illustrative candidate at the south entrance', [10, 0.65, 6.3]),
  candidate('xec-pickup-c-main-entrance', 'xec-building-c', 'Building C · Main entrance', 'Illustrative candidate at the northeast entrance', [12.4, 0.65, -5.6]),
  candidate('xec-pickup-d-reception', 'xec-building-d', 'Building D · Reception', 'Illustrative public landmark at the north reception area', [6.5, 0.65, -12]),
  candidate('xec-pickup-e-main-entrance', 'xec-building-e', 'Building E · Main entrance', 'Illustrative candidate at the north entrance', [-1, 0.65, -13.4]),
  candidate('xec-pickup-f-main-entrance', 'xec-building-f', 'Building F · Main entrance', 'Illustrative candidate only; uses beyond the confirmed cafe require confirmation', [-8.4, 0.65, -1.6]),
  candidate('xec-pickup-g-main-entrance', 'xec-building-g', 'Building G · Main entrance', 'Illustrative candidate at the visible entrance', [-7, 0.65, 4.6]),
  candidate('xec-pickup-h-main-entrance', 'xec-building-h', 'Building H · Main entrance', 'Illustrative candidate at the north entrance', [3, 0.65, -2.9]),
  candidate('xec-pickup-dorm-1-entrance', 'xec-dormitory-1', 'Living Quarters Building 1 · Public entrance', 'Illustrative public entrance only; no residential details', [-15.5, 0.65, 6.5]),
  candidate('xec-pickup-dorm-2-entrance', 'xec-dormitory-2', 'Living Quarters Building 2 · Public entrance', 'Illustrative public entrance only; no residential details', [-14.9, 0.65, 0.5]),
  candidate('xec-pickup-dorm-3-entrance', 'xec-dormitory-3', 'Living Quarters Building 3 · Public entrance', 'Illustrative public entrance only; no residential details', [-16, 0.65, -4]),
  candidate('xec-pickup-dorm-4-entrance', 'xec-dormitory-4', 'Living Quarters Building 4 · Public entrance', 'Illustrative public entrance only; no residential details', [-18.5, 0.65, -7]),
  candidate('xec-pickup-dorm-5-entrance', 'xec-dormitory-5', 'Living Quarters Building 5 · Public entrance', 'Illustrative public entrance only; no residential details', [-19.2, 0.65, 8.5]),
  candidate('xec-pickup-dorm-6-entrance', 'xec-dormitory-6', 'Living Quarters Building 6 · Public entrance', 'Illustrative public entrance only; no residential details', [-17.9, 0.65, 2.5]),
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
