import type { CampusLocation } from '../../types/campus'
import { fromAerial, ringCentre } from './campusSitePlan'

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

function atGround(point: readonly [number, number], height: number): CampusLocation['position'] {
  const [x, z] = fromAerial(point)
  return [x, height / 2, z]
}

// A–G encircle the site. The open sides and the two wings project beyond the ring.
function college(
  data: Omit<CampusLocation, 'organisationId' | 'confirmationStatus' | 'source' | 'form' | 'position' | 'rotation' | 'size'>,
  angleDeg: number,
  width: number,
  height: number,
): CampusLocation {
  const angle = (angleDeg * Math.PI) / 180
  const radius = 6.85
  return location(data.statusNote ? 'unconfirmed' : 'confirmed', {
    ...data,
    source: guidebook,
    form: 'u',
    rotation: angle,
    position: [
      ringCentre[0] + radius * Math.sin(angle),
      height / 2,
      ringCentre[1] + radius * Math.cos(angle),
    ],
    size: [width, height, 3.55],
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
  }, 3, 4.4, 2.7),
  college({
    id: 'xec-building-b',
    name: 'Building B',
    shortLabel: 'B',
    kind: 'academic',
    units: 'Scholars Space · Canteen (1F, 4–5F)',
    colour: '#b7c8c4',
  }, 60, 4.2, 2.5),
  college({
    id: 'xec-building-c',
    name: 'Building C',
    shortLabel: 'C',
    kind: 'academic',
    units: 'Entrepreneurship and Enterprise Hub · Career Centre · Counselling Centre · Shared Workspace (1F)',
    colour: '#d4d9d2',
  }, 111, 3.8, 2.1),
  college({
    id: 'xec-building-d',
    name: 'Building D',
    shortLabel: 'D',
    kind: 'academic',
    units: 'School of AI and Advanced Computing · School of Internet of Things · Library',
    colour: '#b8cdd2',
  }, 168, 4.4, 2.9),
  college({
    id: 'xec-building-e',
    name: 'Building E',
    shortLabel: 'E',
    kind: 'academic',
    units: 'School of Intelligent Finance and Business · EEH staff offices · Meaning Mart convenience store (E-1008) · Express station (E-1012)',
    colour: '#ccd3c4',
  }, 212, 4.1, 2.7),
  college({
    id: 'xec-building-f',
    name: 'Building F',
    shortLabel: 'F',
    kind: 'academic',
    units: 'Zemo Cafe (F-1005) · Other uses not listed in the guidebook',
    hours: 'Zemo Cafe 8:00–20:00 (Mon–Sat)',
    statusNote: 'Zemo Cafe confirmed from the official guidebook; other building uses require confirmation',
    colour: '#c8c2b8',
  }, 251, 4.1, 2.4),
  college({
    id: 'xec-building-g',
    name: 'Building G',
    shortLabel: 'G',
    kind: 'academic',
    units: 'School of Cultural Technology',
    colour: '#bfcbd3',
  }, 321, 4.1, 2.3),
  confirmed({
    id: 'xec-building-h',
    name: 'Building H',
    shortLabel: 'H',
    kind: 'shared',
    units: 'Administrative Services Centre',
    form: 'cylinder',
    position: atGround([834, 420], 2.0),
    size: [2.9, 2.0, 3.5],
    colour: '#d0c8bf',
  }),
  confirmed({
    id: 'xec-building-j',
    name: 'Building J',
    shortLabel: 'J',
    kind: 'shared',
    units: 'Students Centre',
    form: 'cylinder',
    position: atGround([805, 523], 1.55),
    size: [2.4, 1.55, 2.6],
    colour: '#c4cec7',
  }),
  confirmed({
    id: 'xec-building-m',
    name: 'Building M',
    shortLabel: 'M',
    kind: 'shared',
    units: 'Multifunctional Hall',
    rotation: 0.48,
    position: atGround([606, 313], 2.2),
    size: [5.2, 2.2, 3.7],
    colour: '#c9d5ce',
  }),
  confirmed({
    id: 'xec-building-s',
    name: 'Stadium (S)',
    shortLabel: 'S',
    kind: 'sports',
    units: 'Indoor stadium',
    rotation: -0.43,
    position: atGround([542, 402], 2.6),
    size: [5.4, 2.6, 7.0],
    colour: '#b9c4c1',
  }),
]

// The owner annotation identifies 1–4 along the northern edge of the parcel,
// with 5 and 6 on its canal side. The long façades follow the diagonal site.
const dormFootprints = [
  { centre: [99, 613], width: 5.4, depth: 2.2, rotation: 0.56 },
  { centre: [179, 565], width: 4.2, depth: 2.2, rotation: 0.48 },
  { centre: [255, 522], width: 4.7, depth: 2.3, rotation: 0.53 },
  { centre: [325, 481], width: 4.3, depth: 2.3, rotation: 0.45 },
  { centre: [143, 653], width: 5.0, depth: 2.2, rotation: 0.52 },
  { centre: [219, 610], width: 4.3, depth: 2.2, rotation: 0.51 },
] as const

export const xecDormitories: CampusLocation[] = dormFootprints.map(({ centre, width, depth, rotation }, index) => {
  const number = index + 1
  return location('unconfirmed', {
    id: `xec-dormitory-${number}`,
    name: `Living Quarters Building ${number}`,
    shortLabel: `D${number}`,
    kind: 'residential',
    units: 'Student living quarters · Official building names unconfirmed',
    statusNote: 'Numbering is common student usage; official names require confirmation',
    position: atGround(centre, 3),
    rotation,
    entranceSide: index < 4 ? 1 : -1,
    size: [width, 3, depth],
    colour: '#d7cbbd',
  })
})

export const campusListLocations = [
  ...xecCampusLocations,
  ...xecDormitories,
  { id: 'xec-gym', name: 'Fitness and gym facilities · Details require confirmation', kind: 'sports' },
  { id: 'xec-outdoor-sports', name: 'Outdoor courts and sports ground', kind: 'sports' },
  { id: 'xec-river', name: 'Canal, bridges, and riverside paths · Simplified landscape', kind: 'landscape' },
  { id: 'xec-paths', name: 'Roads, gardens, and open spaces', kind: 'landscape' },
] as const
