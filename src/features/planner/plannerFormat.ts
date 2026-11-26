import type { DeadlineReminder } from '../../types/planner'

export const reminderOptions = [
  { value: 60, label: '1 hour before' },
  { value: 1440, label: '1 day before' },
  { value: 10080, label: '1 week before' },
] as const

export function formatReminder(reminder?: DeadlineReminder) {
  if (!reminder?.enabled) return 'No prototype reminder'
  const option = reminderOptions.find((item) => item.value === reminder.offsetMinutes)
  return `Prototype reminder · ${option?.label ?? `${reminder.offsetMinutes} minutes before`}`
}
