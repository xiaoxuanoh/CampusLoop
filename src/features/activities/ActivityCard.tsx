import type { ActivityView } from '../../types/activity'
import {
  activityCategoryLabels,
  formatActivityAvailability,
  formatActivityDateTime,
} from './activityFormat'

type ActivityCardProps = {
  activity: ActivityView
  focused: boolean
  onRegister: () => void
  onReminder: () => void
}

export function ActivityCard({ activity, focused, onRegister, onReminder }: ActivityCardProps) {
  const unavailable = activity.status !== 'upcoming'
  const memberStates = [
    activity.isRegistered ? 'Registered in this local preview' : '',
    activity.hasReminder ? 'Prototype reminder set' : '',
  ].filter(Boolean)

  return (
    <article
      id={activity.id}
      className={`activity-card-item activity-card-item--${activity.status} ${focused ? 'activity-card-item--focused' : ''}`}
      aria-labelledby={`${activity.id}-title`}
      data-activity-id={activity.id}
      data-activity-category={activity.category}
      data-activity-status={activity.status}
      tabIndex={-1}
    >
      <div className="activity-card-item__topline">
        <span className="card-kicker">{activityCategoryLabels[activity.category]}</span>
        <span className={`activity-status activity-status--${activity.status}`}>
          {activity.status === 'upcoming' ? 'Upcoming' : activity.status === 'full' ? 'Full' : 'Cancelled'}
        </span>
      </div>
      <h2 id={`${activity.id}-title`}>{activity.title}</h2>
      <p className="activity-description">{activity.description}</p>
      <dl className="activity-facts">
        <div>
          <dt>When</dt>
          <dd>{formatActivityDateTime(activity.startsAt, activity.endsAt)}</dd>
        </div>
        <div>
          <dt>Where</dt>
          <dd>{activity.locationText}</dd>
        </div>
        <div>
          <dt>Language</dt>
          <dd>{activity.language}</dd>
        </div>
        <div>
          <dt>Organiser</dt>
          <dd>{activity.organiserName}</dd>
        </div>
        <div>
          <dt>Availability</dt>
          <dd>{formatActivityAvailability(activity)}</dd>
        </div>
      </dl>
      {memberStates.length > 0 && <p className="activity-member-state">{memberStates.join(' · ')}</p>}
      <div className="activity-actions">
        <button className="primary-action" type="button" disabled={unavailable} onClick={onRegister}>
          {activity.status === 'cancelled'
            ? 'Registration unavailable'
            : activity.status === 'full'
              ? 'Activity full'
              : activity.isRegistered
                ? 'Cancel prototype registration'
                : 'Register (prototype)'}
        </button>
        <button
          className="secondary-action"
          type="button"
          aria-pressed={activity.hasReminder}
          disabled={activity.status === 'cancelled'}
          onClick={onReminder}
        >
          {activity.hasReminder ? 'Remove reminder' : 'Set prototype reminder'}
        </button>
      </div>
      <a className="activity-map-link" href={`#campus?location=${activity.buildingId}`}>
        View location on Campus
      </a>
    </article>
  )
}
