import { createContext, useContext } from 'react'
import type { CourseworkDeadline, NewDeadlineInput } from '../../types/planner'

export type PlannerContextValue = {
  deadlines: CourseworkDeadline[]
  addDeadline: (input: NewDeadlineInput) => CourseworkDeadline
  toggleCompleted: (deadlineId: string) => void
}

export const PlannerContext = createContext<PlannerContextValue | null>(null)

export function usePlanner() {
  const context = useContext(PlannerContext)
  if (!context) throw new Error('usePlanner must be used inside PlannerProvider')
  return context
}
