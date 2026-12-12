import type { KeyboardEvent } from 'react'
import type { CourseworkDeadline } from '../../types/planner'
import { DeadlineCard } from './DeadlineCard'

const monthLabel = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' })
const dayLabel = new Intl.DateTimeFormat('en-GB', { dateStyle: 'full' })
const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const dayOffsets: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }

function dayKey(date: Date) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
}

type PlannerCalendarProps = {
  deadlines: CourseworkDeadline[]
  selectedDay: Date
  onSelect: (date: Date) => void
  onToggle: (deadline: CourseworkDeadline) => void
}

export function PlannerCalendar({ deadlines, selectedDay, onSelect, onToggle }: PlannerCalendarProps) {
  const year = selectedDay.getFullYear()
  const month = selectedDay.getMonth()
  const leadingDays = (new Date(year, month, 1).getDay() + 6) % 7
  const days = new Date(year, month + 1, 0).getDate()
  const weekCount = Math.ceil((leadingDays + days) / 7)
  const today = dayKey(new Date())
  const selected = dayKey(selectedDay)
  const byDay = new Map<string, CourseworkDeadline[]>()
  for (const deadline of deadlines) {
    const key = dayKey(new Date(deadline.dueAt))
    const entries = byDay.get(key)
    if (entries) entries.push(deadline)
    else byDay.set(key, [deadline])
  }
  const selectedDeadlines = byDay.get(selected) ?? []

  const moveDay = (event: KeyboardEvent<HTMLButtonElement>, date: Date) => {
    const offset = dayOffsets[event.key]
    if (offset === undefined) return
    event.preventDefault()
    const next = new Date(year, month, date.getDate() + offset)
    onSelect(next)
    requestAnimationFrame(() => document.getElementById(`planner-day-${dayKey(next)}`)?.focus())
  }

  return (
    <div className="planner-calendar">
      <div className="planner-calendar__toolbar">
        <h3 id="planner-month" aria-live="polite">{monthLabel.format(selectedDay)}</h3>
        <div className="planner-calendar__controls">
          <button className="secondary-action" type="button" aria-label="Previous month" onClick={() => onSelect(new Date(year, month - 1, 1))}>‹</button>
          <button className="secondary-action" type="button" onClick={() => onSelect(new Date())}>Today</button>
          <button className="secondary-action" type="button" aria-label="Next month" onClick={() => onSelect(new Date(year, month + 1, 1))}>›</button>
        </div>
      </div>
      <table className="planner-calendar__month" aria-labelledby="planner-month">
        <thead>
          <tr>{weekdays.map((day) => <th key={day} scope="col">{day}</th>)}</tr>
        </thead>
        <tbody>
          {Array.from({ length: weekCount }, (_, week) => (
            <tr key={week}>
              {weekdays.map((weekday, index) => {
                const date = new Date(year, month, week * 7 + index - leadingDays + 1)
                const key = dayKey(date)
                const entries = byDay.get(key) ?? []
                const count = entries.length
                if (date.getMonth() !== month) {
                  return <td key={weekday} className="planner-calendar__outside"><span aria-hidden="true">{date.getDate()}</span></td>
                }
                return (
                  <td key={weekday}>
                    <button
                      className="planner-calendar__day"
                      id={`planner-day-${key}`}
                      type="button"
                      aria-label={`${dayLabel.format(date)}, ${count} ${count === 1 ? 'deadline' : 'deadlines'}`}
                      aria-current={key === today ? 'date' : undefined}
                      aria-pressed={key === selected}
                      data-deadline-count={count}
                      tabIndex={key === selected ? 0 : -1}
                      onClick={() => onSelect(date)}
                      onKeyDown={(event) => moveDay(event, date)}
                    >
                      <span className="planner-calendar__day-number">{date.getDate()}</span>
                      <span className="planner-calendar__titles" aria-hidden="true">
                        {entries.slice(0, 2).map((entry) => (
                          <span key={entry.id} className="planner-calendar__entry" data-completed={Boolean(entry.completedAt)}>{entry.title}</span>
                        ))}
                        {count > 2 && <span className="planner-calendar__more">+{count - 2} more</span>}
                      </span>
                      {count > 0 && <span className="planner-calendar__marker" aria-hidden="true">{count > 1 ? count : ''}</span>}
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <section className="planner-calendar__agenda" aria-labelledby="planner-agenda-title">
        <h3 id="planner-agenda-title" aria-live="polite">{dayLabel.format(selectedDay)}</h3>
        {selectedDeadlines.length > 0 ? (
          <div className="deadline-list">
            {selectedDeadlines.map((deadline) => (
              <DeadlineCard key={deadline.id} deadline={deadline} onToggle={() => onToggle(deadline)} />
            ))}
          </div>
        ) : <p>No deadlines for this day.</p>}
      </section>
    </div>
  )
}
