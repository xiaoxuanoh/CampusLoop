import type { CampusLocation } from '../../types/campus'

const guidebook = 'Official XEC campus guidebook (xjtlu.edu.cn, 2023)'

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
  return Math.atan2(-x, -z)
}

export const xecCampusLocations: CampusLocation[] = [
  confirmed({
    id: 'xec-learning-mall',
    name: 'Learning Mall',
    shortLabel: 'LM',
    kind: 'shared',
    units: '360° shared teaching ring · Classrooms, discussion spaces, and learning commons',
    form: 'ring',
    position: [0, 0.75, 0],
    size: [13, 1.5, 13],
    colour: '#c2cdc9',
  }),
  confirmed({
    id: 'xec-building-a',
    name: 'Building A',
    shortLabel: 'A',
    kind: 'academic',
    units: 'School of Intelligent Manufacturing Ecosystem · School of Robotics · School of CHIPS · School of Languages · Canteen (Life of Hope, A-0001)',
    form: 'u',
    rotation: facingCentre(1, 11.5),
    position: [1, 1.35, 11.5],
    size: [5.6, 2.7, 4.6],
    colour: '#c9d4d0',
  }),
  confirmed({
    id: 'xec-building-b',
    name: 'Building B',
    shortLabel: 'B',
    kind: 'academic',
    units: 'Scholars Space · Canteen (1F, 4–5F)',
    form: 'u',
    rotation: facingCentre(10, 3.5),
    position: [10, 1.25, 3.5],
    size: [5.4, 2.5, 4.4],
    colour: '#b7c8c4',
  }),
  confirmed({
    id: 'xec-building-c',
    name: 'Building C',
    shortLabel: 'C',
    kind: 'academic',
    units: 'Entrepreneurship and Enterprise Hub · Career Centre · Counselling Centre · Shared Workspace (1F)',
    form: 'u',
    rotation: facingCentre(11, -4),
    position: [11, 1.05, -4],
    size: [5, 2.1, 4.2],
    colour: '#d4d9d2',
  }),
  confirmed({
    id: 'xec-building-d',
    name: 'Building D',
    shortLabel: 'D',
    kind: 'academic',
    units: 'School of AI and Advanced Computing · School of Internet of Things · Library',
    form: 'u',
    rotation: facingCentre(6.5, -9.5),
    position: [6.5, 1.45, -9.5],
    size: [5.8, 2.9, 4.8],
    colour: '#b8cdd2',
  }),
  confirmed({
    id: 'xec-building-e',
    name: 'Building E',
    shortLabel: 'E',
    kind: 'academic',
    units: 'School of Intelligent Finance and Business · EEH staff offices · Meaning Mart convenience store (E-1008) · Express station (E-1012)',
    form: 'u',
    rotation: facingCentre(-1, -10.8),
    position: [-1, 1.35, -10.8],
    size: [5.6, 2.7, 4.6],
    colour: '#ccd3c4',
  }),
  location('unconfirmed', {
    id: 'xec-building-f',
    name: 'Building F',
    shortLabel: 'F',
    kind: 'academic',
    source: guidebook,
    units: 'Zemo Cafe (F-1005) · Other uses not listed in the guidebook',
    hours: 'Zemo Cafe 8:00–20:00 (Mon–Sat)',
    statusNote: 'Zemo Cafe confirmed from the official guidebook; other building uses require confirmation',
    form: 'u',
    rotation: facingCentre(-11.5, -1),
    position: [-11.5, 1.2, -1],
    size: [5.2, 2.4, 4.4],
    colour: '#c8c2b8',
  }),
  confirmed({
    id: 'xec-building-g',
    name: 'Building G',
    shortLabel: 'G',
    kind: 'academic',
    units: 'School of Cultural Technology',
    form: 'u',
    rotation: facingCentre(-8, 7.5),
    position: [-8, 1.15, 7.5],
    size: [5.2, 2.3, 4.4],
    colour: '#bfcbd3',
  }),
  confirmed({
    id: 'xec-building-h',
    name: 'Building H',
    shortLabel: 'H',
    kind: 'shared',
    units: 'Administrative Services Centre',
    form: 'cylinder',
    position: [3, 1.2, -0.5],
    size: [3.8, 2.4, 3.8],
    colour: '#d0c8bf',
  }),
  confirmed({
    id: 'xec-building-j',
    name: 'Building J',
    shortLabel: 'J',
    kind: 'shared',
    units: 'Students Centre',
    rotation: facingCentre(-3.5, 0.8),
    position: [-3.5, 0.8, 0.8],
    size: [3.4, 1.6, 2.6],
    colour: '#c4cec7',
  }),
  confirmed({
    id: 'xec-building-m',
    name: 'Building M',
    shortLabel: 'M',
    kind: 'shared',
    units: 'Multifunctional Hall',
    position: [-4.5, 1.1, -12.8],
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
    position: [-13.5, 1.2, -10],
    size: [5, 2.4, 4],
    colour: '#b9c4c1',
  }),
]

const dormPositions: [number, number, number][] = [
  [-24.4, 1.5, 7.2],
  [-21.2, 1.5, 2.2],
  [-24.4, 1.5, -3.2],
  [-21.2, 1.5, -8.2],
  [-24.4, 1.5, 11],
  [-21.2, 1.5, 7.6],
]

export const xecDormitories: CampusLocation[] = [1, 2, 3, 4, 5, 6].map((number) =>
  location('unconfirmed', {
    id: `xec-dormitory-${number}`,
    name: `Living Quarters Building ${number}`,
    shortLabel: `D${number}`,
    kind: 'residential',
    units: 'Student living quarters · Official building names unconfirmed',
    statusNote: 'Numbering is common student usage; official names require confirmation',
    position: dormPositions[number - 1],
    size: [3.4, 3, 2.4],
    colour: '#d7cbbd',
  }),
)

export const campusListLocations = [
  ...xecCampusLocations,
  ...xecDormitories,
  { id: 'xec-gym', name: 'Fitness and gym facilities · Details require confirmation', kind: 'sports' },
  { id: 'xec-outdoor-sports', name: 'Outdoor courts and sports ground', kind: 'sports' },
  { id: 'xec-canal', name: 'Canal, bridge, and riverside paths · Simplified landscape', kind: 'landscape' },
  { id: 'xec-paths', name: 'Roads, gardens, and open spaces', kind: 'landscape' },
] as const
