import type { CourseworkDeadline } from '../../types/planner'
import { formatReminder } from './plannerFormat'

const dateTimeFormatter = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

type DeadlineCardProps = {
  deadline: CourseworkDeadline
  onToggle: () => void
}

export function DeadlineCard({ deadline, onToggle }: DeadlineCardProps) {
  const completed = Boolean(deadline.completedAt)
  return (
    <article
      className={`deadline-item ${completed ? 'deadline-item--completed' : ''}`}
      data-deadline-id={deadline.id}
      data-deadline-status={completed ? 'completed' : 'upcoming'}
    >
      <div className="deadline-item__topline">
        <span className="stage-badge">{completed ? 'Completed' : 'Upcoming'}</span>
        <span className="card-kicker">Manual entry</span>
      </div>
      <h3>{deadline.title}</h3>
      <p className="deadline-item__module">{deadline.moduleText}</p>
      <dl className="deadline-item__facts">
        <div>
          <dt>Due</dt>
          <dd><time dateTime={deadline.dueAt}>{dateTimeFormatter.format(new Date(deadline.dueAt))}</time></dd>
        </div>
        <div>
          <dt>Reminder</dt>
          <dd>{formatReminder(deadline.reminder)}</dd>
        </div>
        {deadline.completedAt && (
          <div>
            <dt>Completed</dt>
            <dd>{dateTimeFormatter.format(new Date(deadline.completedAt))}</dd>
          </div>
        )}
      </dl>
      <button className="secondary-action" type="button" onClick={onToggle}>
        {completed ? 'Reopen deadline' : 'Mark as completed'}
      </button>
    </article>
  )
}
