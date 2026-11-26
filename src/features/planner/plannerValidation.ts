import type { NewDeadlineInput } from '../../types/planner'

export type DeadlineField = 'title' | 'moduleText' | 'dueAt'
export type DeadlineErrors = Partial<Record<DeadlineField, string>>

export function validateDeadline(input: NewDeadlineInput, now = new Date()): DeadlineErrors {
  const errors: DeadlineErrors = {}
  if (!input.title.trim()) errors.title = 'Enter a coursework title.'
  if (!input.moduleText.trim()) errors.moduleText = 'Enter a module name. Use manual example text, not official module data.'
  if (!input.dueAt) {
    errors.dueAt = 'Choose a due date and time.'
  } else {
    const dueDate = new Date(input.dueAt)
    if (Number.isNaN(dueDate.getTime())) errors.dueAt = 'Enter a valid due date and time.'
    else if (dueDate <= now) errors.dueAt = 'Choose a due date and time in the future.'
  }
  return errors
}
