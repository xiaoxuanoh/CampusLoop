import { useEffect, useRef } from 'react'
import { xecCampusActivities } from '../../data/xec/activities'
import { xecPickupPointCandidates } from '../../data/xec/coordination'
import type { CampusLocation } from '../../types/campus'
import { formatActivityAvailability, formatActivityDateTime } from '../activities/activityFormat'

type LocationPanelProps = {
  location: CampusLocation
  navigating: boolean
  onToggleNavigate: () => void
  onClose: () => void
}

export function LocationPanel({
  location,
  navigating,
  onToggleNavigate,
  onClose,
}: LocationPanelProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const activities = xecCampusActivities.filter((activity) => activity.buildingId === location.id)
  const pickupPoint = xecPickupPointCandidates.find((point) => point.buildingId === location.id)
  const statusText = location.statusNote
    ?? (location.confirmationStatus === 'confirmed'
      ? 'Building identity and documented uses from the official XEC campus guidebook'
      : 'Illustrative location · Details require confirmation')

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [onClose])

  return (
    <aside className="location-panel" aria-labelledby="location-panel-title">
      <div className="location-panel__topline">
        <span className="stage-badge">{location.shortLabel}</span>
        <button className="text-button" type="button" onClick={onClose}>Close details</button>
      </div>
      <h2 id="location-panel-title" ref={headingRef} tabIndex={-1}>{location.name}</h2>
      <p className="location-panel__status">{statusText}</p>
      <div className="location-photo" role="img" aria-label={`Illustration placeholder for ${location.name}`}>
        Illustration placeholder · No official photograph
      </div>

      <dl className="location-facts">
        <div><dt>Building letter</dt><dd>{location.shortLabel}</dd></div>
        <div><dt>Departments and facilities</dt><dd>{location.units ?? 'Requires confirmation'}</dd></div>
        <div><dt>Opening hours</dt><dd>{location.hours ?? 'Requires confirmation'}</dd></div>
        <div>
          <dt>Public pickup</dt>
          <dd>{pickupPoint ? `${pickupPoint.name} · Candidate, not approved` : 'No illustrative candidate assigned'}</dd>
        </div>
      </dl>

      <section className="location-activity" aria-labelledby="location-activity-title">
        <h3 id="location-activity-title">Current example activities</h3>
        {activities.length > 0 ? (
          <ul>
            {activities.map((activity) => (
              <li key={activity.id}>
                <a href={`#activities?activity=${activity.id}`}><strong>{activity.title}</strong></a>
                <p>{formatActivityDateTime(activity.startsAt, activity.endsAt)} · {activity.language}</p>
                <p>{activity.organiserName} · {formatActivityAvailability(activity)}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>No example activity is attached to this location.</p>
        )}
      </section>

      <button className="primary-action" type="button" aria-pressed={navigating} onClick={onToggleNavigate}>
        {navigating ? 'Hide simulated route' : 'Navigate here'}
      </button>
      {navigating && (
        <p className="navigation-simulation" role="status">
          Illustrative route to {location.shortLabel}. No live position,
          exact indoor navigation, or official wayfinding is used.
        </p>
      )}

      <details className="location-more-details">
        <summary>More detail</summary>
        <p>Organisation: XEC · Location ID: {location.id}</p>
        {location.source && <p>Source: {location.source}</p>}
        <p>Exact interior layout, images, and pickup approval are not included in the prototype.</p>
      </details>
    </aside>
  )
}
