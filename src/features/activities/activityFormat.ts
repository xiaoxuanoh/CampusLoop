import type { ActivityCategory, CampusActivity } from '../../types/activity'

const dateTimeFormatter = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

const timeFormatter = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

export const activityCategoryLabels: Record<ActivityCategory, string> = {
  university: 'University activity',
  workshop: 'Workshop',
  firstAid: 'First-aid training',
  society: 'Student-society event',
  sports: 'Sports activity',
  competition: 'Competition',
  informalStudent: 'Student-organised social',
}

export function formatActivityDateTime(startsAt: string, endsAt?: string) {
  const start = dateTimeFormatter.format(new Date(startsAt))
  return endsAt ? `${start}–${timeFormatter.format(new Date(endsAt))}` : start
}

export function formatActivityAvailability(
  activity: CampusActivity & { isRegistered?: boolean; placesLeft?: number },
) {
  if (activity.status === 'cancelled') return 'Cancelled · Example only'
  if (activity.status === 'full') return `Full · ${activity.capacity} of ${activity.capacity} example places`
  const placesLeft = activity.placesLeft ?? Math.max(
    0,
    activity.capacity - activity.registeredCount - (activity.isRegistered ? 1 : 0),
  )
  return `${placesLeft} of ${activity.capacity} example places available`
}
