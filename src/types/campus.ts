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
  form?: 'box' | 'u' | 'cylinder' | 'stadium' | 'arc'
  rotation?: number
  arc?: {
    centre: [number, number]
    span: number
    innerRadius: number
    outerRadius: number
  }
  position: [number, number, number]
  size: [number, number, number]
  colour: string
}
