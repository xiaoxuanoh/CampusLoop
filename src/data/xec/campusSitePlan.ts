type AerialPoint = readonly [number, number]

export const ringCentre = [3, 0] as const
export const ringOuterRadius = 8.5

// North-up aerial reference frame. Proportions are approximate; these are scene units.
export function fromAerial([east, south]: AerialPoint): [number, number] {
  return [ringCentre[0] + (east - 837) * 0.055, ringCentre[1] + (south - 492) * 0.055]
}

export const canalOutline: AerialPoint[] = [
  [39, 735], [181, 649], [344, 583], [419, 531], [479, 498],
  [535, 485], [599, 488], [674, 498], [731, 479], [778, 468],
  [817, 441], [856, 461], [875, 449], [876, 408], [895, 364],
  [925, 331], [955, 280], [992, 236], [1068, 196],
  [1248, 118], [1267, 145], [1085, 231], [1014, 267], [977, 301],
  [948, 356], [920, 387], [910, 427], [913, 475], [900, 513],
  [891, 552], [911, 605], [936, 652], [940, 691], [944, 727],
  [969, 766], [1034, 864], [1004, 885], [941, 788], [912, 747],
  [901, 706], [906, 662], [877, 614], [849, 566], [825, 547],
  [803, 518], [784, 506], [753, 518], [718, 536], [671, 537],
  [597, 526], [535, 528], [470, 555], [375, 621], [214, 689], [60, 777],
]

// Two separate low roof footprints opposite D3 and D4, east of D6.
export const canalSideBuildings = [
  {
    footprint: [[248, 570], [286, 551], [307, 551], [316, 570], [286, 587], [260, 597]],
    height: 1.05,
  },
  {
    footprint: [[313, 535], [349, 515], [373, 514], [384, 535], [360, 552], [333, 562]],
    height: 0.85,
  },
] as const

export const fudaCrossing = [447, 516] as const
export const westPathStart = [605, 476] as const

// Coordinates run from the parcel's east landing towards the southwest.
export const livingQuartersLane = [[377, 490], [220, 574], [71, 664]] as const
export const livingQuartersBridge = [livingQuartersLane[0], [491, 472], [640, 479]] as const

export const campusRoads = [
  { from: [25, 544], to: [1002, 13], width: 2.2, height: 0.04 },
  { from: [343, 333], to: fudaCrossing, width: 2.05, height: 0.09 },
  { from: fudaCrossing, to: [608, 866], width: 2.05, height: 0.09 },
  { from: [510, 881], to: [1245, 553], width: 2.05, height: 0.08 },
  { from: [869, 27], to: [1180, 603], width: 1.65, height: 0.08 },
] as const

export const campusFootbridges = [
  { from: [742, 476], to: [774, 529], colour: '#c7d8d2' },
  { from: [879, 388], to: [925, 422], colour: '#cbb27f' },
  { from: [841, 556], to: [900, 523], colour: '#c5a79b' },
] as const

export const sportsGround = {
  centre: [646, 716], rotation: 0.42, straight: 2.25, outerRadius: 3.05, innerRadius: 2.4,
} as const

export const sportsCourts = [
  { from: [526, 600], to: [605, 567], width: 3.35 },
  { from: [725, 752], to: [776, 730], width: 3 },
] as const

export const collegeWingWidth = 0.86
export const ringBandWidth = 1.15
