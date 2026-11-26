import type { CampusLocation } from '../../types/campus'

function illustrativeLocation(
  location: Omit<CampusLocation, 'organisationId' | 'confirmationStatus'>,
): CampusLocation {
  return { ...location, organisationId: 'xec', confirmationStatus: 'illustrative' }
}

export const xecCampusLocations: CampusLocation[] = [
  ['A', -10, -5, 3.8, 2.8, '#c9d4d0'],
  ['B', -5, -7, 3.2, 3.4, '#b7c8c4'],
  ['C', 0, -6, 3.5, 2.5, '#d4d9d2'],
  ['D', 6, -5, 4.2, 3.2, '#b8cdd2'],
  ['E', 10, 0, 3.4, 2.7, '#ccd3c4'],
  ['F', 5, 5, 3.8, 2.4, '#c8c2b8'],
  ['G', -1, 5, 3.4, 3.1, '#bfcbd3'],
  ['H', -8, 3, 3.1, 2.2, '#d0c8bf'],
  ['J', -12, 3, 2.5, 2.1, '#c4cec7'],
  ['M', 11, 6, 2.8, 2.2, '#c9d5ce'],
].map(([label, x, z, width, height, colour], index) =>
  illustrativeLocation({
    id: `xec-building-${String(label).toLowerCase()}`,
    name: `Building ${label}`,
    shortLabel: String(label),
    kind: index < 7 ? 'academic' : 'shared',
    position: [Number(x), Number(height) / 2, Number(z)],
    size: [Number(width), Number(height), 2.8],
    colour: String(colour),
  }),
)

export const xecDormitories: CampusLocation[] = [1, 2, 3, 4].map((number) =>
  illustrativeLocation({
    id: `xec-dormitory-${number}`,
    name: `Dormitory ${number} · Official name requires confirmation`,
    shortLabel: `D${number}`,
    kind: 'residential',
    position: [-12 + (number - 1) * 3.2, 1.65, 9],
    size: [2.5, 3.3, 2.5],
    colour: '#d7cbbd',
  }),
)

export const campusListLocations = [
  ...xecCampusLocations,
  ...xecDormitories,
  { id: 'xec-gym', name: 'Gym · Details require confirmation', kind: 'sports' },
  { id: 'xec-stadium', name: 'Stadium · Details require confirmation', kind: 'sports' },
  { id: 'xec-outdoor-sports', name: 'Outdoor sports areas', kind: 'sports' },
  { id: 'xec-river', name: 'River and bridge · Illustrative landscape', kind: 'landscape' },
  { id: 'xec-paths', name: 'Roads, paths, gardens, and open spaces', kind: 'landscape' },
] as const
