import type { CampusActivity } from '../../types/activity'

type ActivityInput = Omit<
  CampusActivity,
  'organisationId' | 'createdAt' | 'updatedAt' | 'isPrototypeExample'
>

function atLocalDay(base: Date, daysAhead: number, hour: number, minute: number) {
  const date = new Date(base)
  date.setDate(date.getDate() + daysAhead)
  date.setHours(hour, minute, 0, 0)
  return date.toISOString()
}

export function createXecCampusActivities(now = new Date()): CampusActivity[] {
  const activities: ActivityInput[] = [
    {
      id: 'xec-activity-first-aid',
      title: 'First-aid skills workshop',
      description: 'A guided example session covering basic first-aid awareness and when to seek qualified help.',
      category: 'firstAid',
      startsAt: atLocalDay(now, 1, 18, 30),
      endsAt: atLocalDay(now, 1, 19, 30),
      buildingId: 'xec-building-a',
      locationText: 'Building A · Example location',
      language: 'English and Chinese',
      organiserName: 'Example student society',
      capacity: 24,
      registeredCount: 12,
      status: 'upcoming',
    },
    {
      id: 'xec-activity-welcome',
      title: 'XEC community welcome briefing',
      description: 'An example orientation conversation about student community life and finding campus support.',
      category: 'university',
      startsAt: atLocalDay(now, 1, 10, 0),
      endsAt: atLocalDay(now, 1, 11, 0),
      buildingId: 'xec-building-h',
      locationText: 'Building H · Example location',
      language: 'English and Chinese',
      organiserName: 'Example university event team',
      capacity: 40,
      registeredCount: 26,
      status: 'upcoming',
    },
    {
      id: 'xec-activity-portfolio',
      title: 'Prototype portfolio critique',
      description: 'Bring an example project for peer feedback on structure, storytelling, and presentation.',
      category: 'workshop',
      startsAt: atLocalDay(now, 2, 14, 0),
      endsAt: atLocalDay(now, 2, 15, 30),
      buildingId: 'xec-building-d',
      locationText: 'Building D · Example location',
      language: 'English',
      organiserName: 'Example design workshop group',
      capacity: 16,
      registeredCount: 9,
      status: 'upcoming',
    },
    {
      id: 'xec-activity-photography',
      title: 'Student photography walk',
      description: 'A full example society meet-up for practising outdoor composition around public campus spaces.',
      category: 'society',
      startsAt: atLocalDay(now, 3, 16, 0),
      endsAt: atLocalDay(now, 3, 17, 30),
      buildingId: 'xec-building-j',
      locationText: 'Building J · Example meeting point',
      language: 'Chinese and English',
      organiserName: 'Example photography society',
      capacity: 18,
      registeredCount: 18,
      status: 'full',
    },
    {
      id: 'xec-activity-badminton',
      title: 'Friendly badminton session',
      description: 'An informal example sports session for mixed experience levels; equipment details are not confirmed.',
      category: 'sports',
      startsAt: atLocalDay(now, 4, 19, 0),
      endsAt: atLocalDay(now, 4, 20, 30),
      buildingId: 'xec-building-g',
      locationText: 'Building G · Example activity location',
      language: 'Chinese and English',
      organiserName: 'Example student sports group',
      capacity: 20,
      registeredCount: 11,
      status: 'upcoming',
    },
    {
      id: 'xec-activity-pitch',
      title: 'Campus innovation pitch night',
      description: 'Watch example student teams present early ideas and answer friendly audience questions.',
      category: 'competition',
      startsAt: atLocalDay(now, 5, 17, 0),
      endsAt: atLocalDay(now, 5, 19, 0),
      buildingId: 'xec-building-m',
      locationText: 'Building M · Example location',
      language: 'English',
      organiserName: 'Example innovation competition team',
      capacity: 60,
      registeredCount: 31,
      status: 'upcoming',
    },
    {
      id: 'xec-activity-board-games',
      title: 'Board-game and snack social',
      description: 'A relaxed student-organised example evening; bring only food that follows community rules.',
      category: 'informalStudent',
      startsAt: atLocalDay(now, 6, 18, 0),
      endsAt: atLocalDay(now, 6, 20, 0),
      buildingId: 'xec-building-b',
      locationText: 'Building B · Example student meet-up',
      language: 'Chinese and English',
      organiserName: 'Example student organisers',
      capacity: 18,
      registeredCount: 6,
      status: 'upcoming',
    },
    {
      id: 'xec-activity-yoga',
      title: 'Outdoor yoga · Cancelled example',
      description: 'This fictional activity demonstrates how a cancelled event and unavailable actions appear.',
      category: 'sports',
      startsAt: atLocalDay(now, 2, 8, 0),
      endsAt: atLocalDay(now, 2, 8, 45),
      buildingId: 'xec-building-c',
      locationText: 'Building C · Example location',
      language: 'Chinese and English',
      organiserName: 'Example student wellbeing group',
      capacity: 15,
      registeredCount: 4,
      status: 'cancelled',
    },
  ]
  const timestamp = now.toISOString()
  return activities.map((activity) => ({
    ...activity,
    organisationId: 'xec',
    createdAt: timestamp,
    updatedAt: timestamp,
    isPrototypeExample: true,
  }))
}

export const xecCampusActivities = createXecCampusActivities()
