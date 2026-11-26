import type { CourseworkDeadline } from '../../types/planner'

function atLocalDay(base: Date, daysAhead: number, hour: number, minute: number) {
  const date = new Date(base)
  date.setDate(date.getDate() + daysAhead)
  date.setHours(hour, minute, 0, 0)
  return date.toISOString()
}

export function createXecDeadlines(now = new Date()): CourseworkDeadline[] {
  const timestamp = now.toISOString()
  const shared = {
    organisationId: 'xec' as const,
    ownerId: 'xec-member-alex',
    createdAt: timestamp,
    updatedAt: timestamp,
    source: 'manual' as const,
  }
  return [
    {
      ...shared,
      id: 'xec-deadline-design-thinking',
      title: 'Design reflection draft',
      moduleText: 'Example module · Design Thinking',
      dueAt: atLocalDay(now, 2, 23, 59),
      reminder: { offsetMinutes: 1440, enabled: true },
    },
    {
      ...shared,
      id: 'xec-deadline-presentation',
      title: 'Group presentation rehearsal notes',
      moduleText: 'Example module · Project Studio',
      dueAt: atLocalDay(now, 4, 16, 0),
      reminder: { offsetMinutes: 60, enabled: true },
    },
    {
      ...shared,
      id: 'xec-deadline-completed-example',
      title: 'Completed example · Research summary',
      moduleText: 'Example module · Research Methods',
      dueAt: atLocalDay(now, -1, 17, 0),
      completedAt: timestamp,
    },
  ]
}

export const xecDeadlines = createXecDeadlines()
