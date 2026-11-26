import { useState } from 'react'
import type { ReactNode } from 'react'
import { xecCampusActivities } from '../../data/xec/activities'
import { ActivitiesContext } from './activityStore'

export function ActivitiesProvider({ children }: { children: ReactNode }) {
  const [registeredIds, setRegisteredIds] = useState<Set<string>>(() => new Set())
  const [reminderIds, setReminderIds] = useState<Set<string>>(() => new Set())

  const toggleRegistration = (activityId: string) => {
    const activity = xecCampusActivities.find((item) => item.id === activityId)
    if (!activity || activity.status !== 'upcoming') return
    setRegisteredIds((current) => {
      const next = new Set(current)
      if (next.has(activityId)) next.delete(activityId)
      else next.add(activityId)
      return next
    })
  }

  const toggleReminder = (activityId: string) => {
    const activity = xecCampusActivities.find((item) => item.id === activityId)
    if (!activity || activity.status === 'cancelled') return
    setReminderIds((current) => {
      const next = new Set(current)
      if (next.has(activityId)) next.delete(activityId)
      else next.add(activityId)
      return next
    })
  }

  const activities = xecCampusActivities.map((activity) => {
    const isRegistered = registeredIds.has(activity.id)
    return {
      ...activity,
      isRegistered,
      hasReminder: reminderIds.has(activity.id),
      placesLeft: Math.max(0, activity.capacity - activity.registeredCount - (isRegistered ? 1 : 0)),
    }
  })

  return (
    <ActivitiesContext.Provider value={{ activities, toggleRegistration, toggleReminder }}>
      {children}
    </ActivitiesContext.Provider>
  )
}
