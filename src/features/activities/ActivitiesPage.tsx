import { useEffect, useState } from 'react'
import type { ActivityCategory, ActivityStatus } from '../../types/activity'
import { ActivityCard } from './ActivityCard'
import { activityCategoryLabels } from './activityFormat'
import { useActivities } from './activityStore'

function requestedActivityId() {
  const parameters = new URLSearchParams(window.location.hash.split('?')[1] ?? '')
  return parameters.get('activity')
}

export function ActivitiesPage() {
  const { activities, toggleRegistration, toggleReminder } = useActivities()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<'all' | ActivityCategory>('all')
  const [status, setStatus] = useState<'all' | ActivityStatus>('all')
  const [notice, setNotice] = useState('')
  const [focusedActivityId, setFocusedActivityId] = useState(requestedActivityId)
  const query = search.trim().toLowerCase()
  const results = [...activities]
    .sort((first, second) => first.startsAt.localeCompare(second.startsAt))
    .filter((activity) => {
      const matchesQuery = `${activity.title} ${activity.description} ${activity.locationText} ${activity.organiserName} ${activityCategoryLabels[activity.category]}`
        .toLowerCase()
        .includes(query)
      return matchesQuery
        && (category === 'all' || activity.category === category)
        && (status === 'all' || activity.status === status)
    })

  useEffect(() => {
    const handleHashChange = () => setFocusedActivityId(requestedActivityId())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (!focusedActivityId) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(focusedActivityId)?.focus()
    })
    return () => cancelAnimationFrame(frame)
  }, [focusedActivityId])

  const resetFilters = () => {
    setSearch('')
    setCategory('all')
    setStatus('all')
  }

  return (
    <div className="activities-page">
      <header className="market-heading">
        <div>
          <p className="eyebrow">Campus life · Local examples</p>
          <h1>Discover campus activities</h1>
          <p>
            Browse fictional XEC activities, try local registration and reminders,
            or open an example location on Campus.
          </p>
        </div>
        <a className="back-button" href="#home">Back to Home</a>
      </header>

      <p className="activity-prototype-note">
        All activities, organisers, times, and availability are examples. Registration
        and reminders affect only this preview and reset on refresh. No Outlook or
        official event feed is connected.
      </p>

      <section className="activity-filters" aria-label="Activity search and filters">
        <div>
          <label htmlFor="activity-search">Search activities</label>
          <input
            id="activity-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Try first-aid, sports, or Building A"
          />
        </div>
        <div>
          <label htmlFor="activity-category">Activity type</label>
          <select
            id="activity-category"
            value={category}
            onChange={(event) => setCategory(event.target.value as 'all' | ActivityCategory)}
          >
            <option value="all">All activity types</option>
            {(Object.keys(activityCategoryLabels) as ActivityCategory[]).map((value) => (
              <option key={value} value={value}>{activityCategoryLabels[value]}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="activity-status">Availability</label>
          <select
            id="activity-status"
            value={status}
            onChange={(event) => setStatus(event.target.value as 'all' | ActivityStatus)}
          >
            <option value="all">All availability states</option>
            <option value="upcoming">Upcoming and bookable</option>
            <option value="full">Full</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </section>

      <div className="activity-results-heading">
        <p role="status">{results.length} of {activities.length} example activities</p>
        <button className="text-button" type="button" onClick={resetFilters}>Reset filters</button>
      </div>
      <p className="activity-action-status" role="status">{notice}</p>

      {results.length > 0 ? (
        <div className="activity-grid">
          {results.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              focused={focusedActivityId === activity.id}
              onRegister={() => {
                toggleRegistration(activity.id)
                setNotice(activity.isRegistered
                  ? `Prototype registration cancelled for ${activity.title}. No external registration changed.`
                  : `Prototype registration added for ${activity.title}. No real place was booked.`)
              }}
              onReminder={() => {
                toggleReminder(activity.id)
                setNotice(activity.hasReminder
                  ? `Prototype reminder removed for ${activity.title}.`
                  : `Prototype reminder set for ${activity.title}. No notification or Outlook event was created.`)
              }}
            />
          ))}
        </div>
      ) : (
        <div className="campus-no-results">
          <p>No activities match these filters.</p>
          <button className="text-button" type="button" onClick={resetFilters}>Reset filters</button>
        </div>
      )}
    </div>
  )
}
