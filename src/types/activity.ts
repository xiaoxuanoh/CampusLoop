export type ActivityCategory =
  | 'university'
  | 'workshop'
  | 'firstAid'
  | 'society'
  | 'sports'
  | 'competition'
  | 'informalStudent'

export type ActivityStatus = 'upcoming' | 'full' | 'cancelled'

export type CampusActivity = {
  id: string
  organisationId: 'xec'
  createdAt: string
  updatedAt: string
  title: string
  description: string
  category: ActivityCategory
  startsAt: string
  endsAt: string
  buildingId: string
  locationText: string
  language: string
  organiserName: string
  capacity: number
  registeredCount: number
  status: ActivityStatus
  isPrototypeExample: true
}

export type ActivityView = CampusActivity & {
  isRegistered: boolean
  hasReminder: boolean
  placesLeft: number
}
