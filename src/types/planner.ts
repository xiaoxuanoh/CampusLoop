export type DeadlineReminder = {
  offsetMinutes: number
  enabled: boolean
}

export type CourseworkDeadline = {
  id: string
  organisationId: 'xec'
  ownerId: string
  createdAt: string
  updatedAt: string
  title: string
  moduleText: string
  dueAt: string
  reminder?: DeadlineReminder
  completedAt?: string
  source: 'manual'
}

export type NewDeadlineInput = {
  title: string
  moduleText: string
  dueAt: string
  reminderMinutes: number | null
}
