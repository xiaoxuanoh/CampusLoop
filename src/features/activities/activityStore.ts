import { createContext, useContext } from 'react'
import type { ActivityView } from '../../types/activity'

export type ActivitiesContextValue = {
  activities: ActivityView[]
  toggleRegistration: (activityId: string) => void
  toggleReminder: (activityId: string) => void
}

export const ActivitiesContext = createContext<ActivitiesContextValue | null>(null)

export function useActivities() {
  const context = useContext(ActivitiesContext)
  if (!context) throw new Error('useActivities must be used inside ActivitiesProvider')
  return context
}
