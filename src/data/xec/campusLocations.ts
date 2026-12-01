import type { CampusLocation } from '../../types/campus'

const guidebook = 'Official XEC campus guidebook (xjtlu.edu.cn, 2023)'

/** Centre of the Learning Mall ring; the seven colleges arc around it. */
export const ringCentre: [number, number] = [3, 0]

const collegeInnerRadius = 7.5
const collegeOuterRadius = 11.1

function location(
  status: CampusLocation['confirmationStatus'],
  data: Omit<CampusLocation, 'organisationId' | 'confirmationStatus'>,
): CampusLocation {
  return { ...data, organisationId: 'xec', confirmationStatus: status }
}

function confirmed(
  data: Omit<CampusLocation, 'organisationId' | 'confirmationStatus' | 'source'>,
): CampusLocation {
  return location('confirmed', { ...data, source: guidebook })
}

function facingCentre(x: number, z: number) {
  return Math.atan2(ringCentre[0] - x, ringCentre[1] - z)
}

/**
 * Curved college slab on the outer rim of the ring, opening outward.
 * angleDeg is measured from due south towards due east, matching the
 * guidebook arrangement (A south, then B–G counterclockwise).
 */
function college(
  data: Omit<CampusLocation, 'organisationId' | 'confirmationStatus' | 'source' | 'form' | 'position' | 'rotation' | 'arc' | 'size'>,
  angleDeg: number,
  chordWidth: number,
  height: number,
): CampusLocation {
  const angle = (angleDeg * Math.PI) / 180
  const rMid = (collegeInnerRadius + collegeOuterRadius) / 2
  const span = 2 * Math.asin(chordWidth / 2 / rMid)
  return confirmed({
    ...data,
    form: 'arc',
    position: [ringCentre[0] + rMid * Math.sin(angle), 0, ringCentre[1] + rMid * Math.cos(angle)],
    size: [chordWidth, height, collegeOuterRadius - collegeInnerRadius],
    arc: {
      centre: ringCentre,
      span,
      innerRadius: collegeInnerRadius,
      outerRadius: collegeOuterRadius,
    },
  })
}

export const xecCampusLocations: CampusLocation[] = [
  college({
    id: 'xec-building-a',
    name: 'Building A',
    shortLabel: 'A',
    kind: 'academic',
    units: 'School of Intelligent Manufacturing Ecosystem · School of Robotics · School of CHIPS · School of Languages · Canteen (Life of Hope, A-0001)',
    colour: '#c9d4d0',
  }, 0, 5.6, 2.7),
  college({
    id: 'xec-building-b',
    name: 'Building B',
    shortLabel: 'B',
    kind: 'academic',
    units: 'Scholars Space · Canteen (1F, 4–5F)',
    colour: '#b7c8c4',
  }, 51, 5.4, 2.5),
  college({
    id: 'xec-building-c',
    name: 'Building C',
    shortLabel: 'C',
    kind: 'academic',
    units: 'Entrepreneurship and Enterprise Hub · Career Centre · Counselling Centre · Shared Workspace (1F)',
    colour: '#d4d9d2',
  }, 103, 5, 2.1),
  college({
    id: 'xec-building-d',
    name: 'Building D',
    shortLabel: 'D',
    kind: 'academic',
    units: 'School of AI and Advanced Computing · School of Internet of Things · Library',
    colour: '#b8cdd2',
  }, 154, 5.8, 2.9),
  college({
    id: 'xec-building-e',
    name: 'Building E',
    shortLabel: 'E',
    kind: 'academic',
    units: 'School of Intelligent Finance and Business · EEH staff offices · Meaning Mart convenience store (E-1008) · Express station (E-1012)',
    colour: '#ccd3c4',
  }, 206, 5.6, 2.7),
  location('unconfirmed', {
    id: 'xec-building-f',
    name: 'Building F',
    shortLabel: 'F',
    kind: 'academic',
    source: guidebook,
    units: 'Zemo Cafe (F-1005) · Other uses not listed in the guidebook',
    hours: 'Zemo Cafe 8:00–20:00 (Mon–Sat)',
    statusNote: 'Zemo Cafe confirmed from the official guidebook; other building uses require confirmation',
    form: 'arc',
    position: [ringCentre[0] + 9.3 * Math.sin((257 * Math.PI) / 180), 0, ringCentre[1] + 9.3 * Math.cos((257 * Math.PI) / 180)],
    size: [5.2, 2.4, collegeOuterRadius - collegeInnerRadius],
    colour: '#c8c2b8',
    arc: {
      centre: ringCentre,
      span: 2 * Math.asin(5.2 / 2 / 9.3),
      innerRadius: collegeInnerRadius,
      outerRadius: collegeOuterRadius,
    },
  }),
  college({
    id: 'xec-building-g',
    name: 'Building G',
    shortLabel: 'G',
    kind: 'academic',
    units: 'School of Cultural Technology',
    colour: '#bfcbd3',
  }, 309, 5.2, 2.3),
  confirmed({
    id: 'xec-building-h',
    name: 'Building H',
    shortLabel: 'H',
    kind: 'shared',
    units: 'Administrative Services Centre',
    form: 'cylinder',
    position: [6, 1.2, -0.5],
    size: [3.8, 2.4, 3.8],
    colour: '#d0c8bf',
  }),
  confirmed({
    id: 'xec-building-j',
    name: 'Building J',
    shortLabel: 'J',
    kind: 'shared',
    units: 'Students Centre',
    rotation: facingCentre(-1.6, -1.5),
    position: [-1.6, 0.8, -1.5],
    size: [3.4, 1.6, 2.6],
    colour: '#c4cec7',
  }),
  confirmed({
    id: 'xec-building-m',
    name: 'Building M',
    shortLabel: 'M',
    kind: 'shared',
    units: 'Multifunctional Hall',
    position: [5.5, 1.1, -12.4],
    size: [4.2, 2.2, 3.2],
    colour: '#c9d5ce',
  }),
  confirmed({
    id: 'xec-building-s',
    name: 'Stadium (S)',
    shortLabel: 'S',
    kind: 'sports',
    units: 'Indoor stadium',
    form: 'stadium',
    rotation: 0.15,
    position: [-5, 1.2, -12],
    size: [5, 2.4, 4],
    colour: '#b9c4c1',
  }),
]

// Living quarters sit west of the river, arranged in two rough columns
// (north: D3/D4, middle: D2/D6, south: D1/D5) per the annotated campus map.
const dormPositions: [number, number, number][] = [
  [-21.5, 1.5, 4],
  [-20, 1.5, -3],
  [-21, 1.5, -10],
  [-25.5, 1.5, -8.5],
  [-25.5, 1.5, 6],
  [-24, 1.5, -1],
]

const dormRotations = [0.1, 0.2, 0.12, -0.1, -0.15, -0.2]

export const xecDormitories: CampusLocation[] = [1, 2, 3, 4, 5, 6].map((number) =>
  location('unconfirmed', {
    id: `xec-dormitory-${number}`,
    name: `Living Quarters Building ${number}`,
    shortLabel: `D${number}`,
    kind: 'residential',
    units: 'Student living quarters · Official building names unconfirmed',
    statusNote: 'Numbering is common student usage; official names require confirmation',
    position: dormPositions[number - 1],
    rotation: dormRotations[number - 1],
    size: [3.4, 3, 2.4],
    colour: '#d7cbbd',
  }),
)

export const campusListLocations = [
  ...xecCampusLocations,
  ...xecDormitories,
  { id: 'xec-gym', name: 'Fitness and gym facilities · Details require confirmation', kind: 'sports' },
  { id: 'xec-outdoor-sports', name: 'Outdoor courts and sports ground', kind: 'sports' },
  { id: 'xec-river', name: 'River, bridge, and riverside paths · Simplified landscape', kind: 'landscape' },
  { id: 'xec-paths', name: 'Roads, gardens, and open spaces', kind: 'landscape' },
] as const
