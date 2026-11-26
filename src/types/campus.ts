export type CampusLocation = {
  id: string
  organisationId: 'xec'
  name: string
  shortLabel: string
  kind: 'academic' | 'shared' | 'residential' | 'sports' | 'landscape'
  confirmationStatus: 'illustrative'
  position: [number, number, number]
  size: [number, number, number]
  colour: string
}
