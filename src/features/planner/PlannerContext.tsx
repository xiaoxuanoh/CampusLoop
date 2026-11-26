import { useState } from 'react'
import type { ReactNode } from 'react'
import { xecDeadlines } from '../../data/xec/planner'
import type { CourseworkDeadline, NewDeadlineInput } from '../../types/planner'
import { PlannerContext } from './plannerStore'
import { validateDeadline } from './plannerValidation'

export function PlannerProvider({ children }: { children: ReactNode }) {
  const [deadlines, setDeadlines] = useState(xecDeadlines)

  const addDeadline = (input: NewDeadlineInput) => {
    if (Object.keys(validateDeadline(input)).length > 0) {
      throw new Error('Cannot add an invalid coursework deadline')
    }
    const timestamp = new Date().toISOString()
    const deadline: CourseworkDeadline = {
      id: `xec-deadline-${crypto.randomUUID()}`,
      organisationId: 'xec',
      ownerId: 'xec-member-alex',
      createdAt: timestamp,
      updatedAt: timestamp,
      title: input.title.trim(),
      moduleText: input.moduleText.trim(),
      dueAt: new Date(input.dueAt).toISOString(),
      reminder: input.reminderMinutes === null
        ? undefined
        : { offsetMinutes: input.reminderMinutes, enabled: true },
      source: 'manual',
    }
    setDeadlines((current) => [...current, deadline])
    return deadline
  }

  const toggleCompleted = (deadlineId: string) => {
    setDeadlines((current) => current.map((deadline) => {
      if (deadline.id !== deadlineId) return deadline
      return {
        ...deadline,
        completedAt: deadline.completedAt ? undefined : new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    }))
  }

  return (
    <PlannerContext.Provider value={{ deadlines, addDeadline, toggleCompleted }}>
      {children}
    </PlannerContext.Provider>
  )
}
