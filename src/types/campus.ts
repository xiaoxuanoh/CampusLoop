export type CampusLocation = {
  id: string
  organisationId: 'xec'
  name: string
  shortLabel: string
  kind: 'academic' | 'shared' | 'residential' | 'sports' | 'landscape'
  confirmationStatus: 'confirmed' | 'unconfirmed' | 'illustrative'
  source?: string
  units?: string
  hours?: string
  statusNote?: string
  form?: 'box' | 'u' | 'cylinder' | 'ring' | 'stadium'
  rotation?: number
  position: [number, number, number]
  size: [number, number, number]
  colour: string
}
