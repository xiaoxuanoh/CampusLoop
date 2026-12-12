import { Fragment, useState } from 'react'
import type { ReactNode } from 'react'
import { xecHomeData } from '../../data/xec/home'
import { formatActivityAvailability } from '../activities/activityFormat'
import { useActivities } from '../activities/activityStore'
import { CampusOverview } from '../campus/CampusOverview'
import { usePlanner } from '../planner/plannerStore'
import { usePolls } from '../polls/pollStore'
import { HomeLayoutEditor } from './HomeLayoutEditor'
import { defaultHomeLayout, readHomeLayout, storeHomeLayout } from './homeLayout'
import type { HomeCardId, HomeCardSetting } from './homeLayout'

const dateTimeFormatter = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

const quickLinks = [
  {
    id: 'market',
    title: 'Browse Market',
    description: 'Explore example items, requests, and learning offers.',
  },
  {
    id: 'campus',
    title: 'Explore the map',
    description: 'Explore campus buildings, facilities, and pickup candidates.',
  },
  {
    id: 'messages',
    title: 'Check Messages',
    description: 'Return to buyer, seller, and tutor conversations.',
  },
] as const

export function HomePage() {
  const [layout, setLayout] = useState(readHomeLayout)
  const [draft, setDraft] = useState<HomeCardSetting[] | null>(null)
  const [layoutNotice, setLayoutNotice] = useState('')
  const visibleLayout = draft ?? layout
  const customized = visibleLayout.some(({ id, visible }, index) => !visible || id !== defaultHomeLayout[index].id)
  const closeEditor = () => {
    setDraft(null)
    document.getElementById('home-layout-toggle')?.focus()
  }
  const saveLayout = () => {
    if (!draft) return
    setLayout(draft)
    try {
      storeHomeLayout(draft)
      setLayoutNotice('Home layout saved.')
    } catch {
      setLayoutNotice('Layout applied. This browser could not save it for next time.')
    }
    closeEditor()
  }

  const data = xecHomeData
  const { activities } = useActivities()
  const activity = activities.find((item) => item.id === 'xec-activity-first-aid') ?? activities[0]
  const { deadlines } = usePlanner()
  const now = new Date().toISOString()
  const upcomingDeadlines = deadlines
    .filter((item) => !item.completedAt && item.dueAt >= now)
    .sort((first, second) => first.dueAt.localeCompare(second.dueAt))
    .slice(0, 3)
  const { polls } = usePolls()
  const poll = polls.find((item) => item.id === 'xec-poll-wireless-keyboard' && item.moderationStatus !== 'removed')
    ?? polls.find((item) => item.moderationStatus !== 'removed')
    ?? polls[0]
  const totalVotes = poll.totalVotes
  const yesPercentage = poll.yesPercentage
  const noPercentage = poll.noPercentage

  const cards: Record<HomeCardId, ReactNode> = {
    map: (
      <section className="dashboard-card map-card" aria-labelledby="map-preview-title">
        <div className="card-header">
          <div>
            <p className="card-kicker">Campus preview</p>
            <h2 id="map-preview-title">Find your place at XEC</h2>
          </div>
          <a href="#campus">Explore the map</a>
        </div>
        <CampusOverview />
        <div className="map-card__footer">
          <span>Stylised from the official campus layout · Details require confirmation</span>
          <span>Public pickup landmarks require confirmation</span>
        </div>
      </section>
    ),
    notice: (
      <section className="dashboard-card announcement-card" aria-labelledby="announcement-title">
        <p className="card-kicker">Example community notice</p>
        <h2 id="announcement-title">{data.announcement.title}</h2>
        <p>{data.announcement.body}</p>
      </section>
    ),
    activity: (
      <section className="dashboard-card activity-card" aria-labelledby="activity-title">
        <p className="card-kicker">Upcoming activity</p>
        <h2 id="activity-title">{activity.title}</h2>
        <dl className="detail-list">
          <div>
            <dt>When</dt>
            <dd>{dateTimeFormatter.format(new Date(activity.startsAt))}</dd>
          </div>
          <div>
            <dt>Where</dt>
            <dd>{activity.locationText}</dd>
          </div>
          <div>
            <dt>Language</dt>
            <dd>{activity.language}</dd>
          </div>
        </dl>
        <p className="card-note">
          {activity.organiserName} · {formatActivityAvailability(activity)}
          {activity.hasReminder ? ' · Prototype reminder set' : ''}
          {activity.isRegistered ? ' · Registered in this preview' : ''}
        </p>
        <div className="activity-card__links">
          {activity.status === 'upcoming' && (
            <a className="primary-action" href={`#activities?activity=${activity.id}`}>
              {activity.isRegistered ? 'Manage registration' : 'Register (prototype)'}
            </a>
          )}
          <a href={`#campus?location=${activity.buildingId}`}>View location on map</a>
          <a href="#activities">Browse all activities</a>
        </div>
      </section>
    ),
    coursework: (
      <section className="dashboard-card deadline-card" aria-labelledby="deadline-title">
        <h2 id="deadline-title">Upcoming coursework</h2>
        <p className="card-note">Manual planner entries</p>
        {upcomingDeadlines.length > 0 ? (
          <ol className="deadline-card__list" role="list">
            {upcomingDeadlines.map((deadline) => (
              <li key={deadline.id}>
                <strong>{deadline.title}</strong>
                <span>{deadline.moduleText}</span>
                <time dateTime={deadline.dueAt}>
                  Due {dateTimeFormatter.format(new Date(deadline.dueAt))}
                </time>
              </li>
            ))}
          </ol>
        ) : (
          <p className="card-note">No upcoming deadlines. Add one in your planner.</p>
        )}
        <div className="deadline-card__links">
          <a href="#planner">View all in planner</a>
          <a
            href="https://core.xjtlu.edu.cn/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Learning Mall Core (opens in a new tab)"
          >
            Open Learning Mall Core <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    ),
    poll: (
      <section className="dashboard-card poll-card" aria-labelledby="poll-title">
        <p className="card-kicker">Should I?</p>
        <h2 id="poll-title">{poll.itemTitle}</h2>
        <p>{poll.explanation}</p>
        {poll.price !== undefined && <p className="poll-card__price">¥{poll.price}</p>}
        <div className="poll-result" aria-hidden="true">
          <span style={{ width: `${yesPercentage}%` }} />
          <span style={{ width: `${noPercentage}%` }} />
        </div>
        <div className="poll-card__totals">
          <span>Yes {poll.yesVotes} · {yesPercentage}%</span>
          <span>No {poll.noVotes} · {noPercentage}%</span>
        </div>
        <p className="card-note">{totalVotes} local example votes</p>
        <a href={`#market?poll=${poll.id}`}>Vote or read comments</a>
      </section>
    ),
    market: (
      <section className="dashboard-card market-card" aria-labelledby="market-title">
        <div className="card-header">
          <div>
            <p className="card-kicker">Recommended in Market</p>
            <h2 id="market-title">Student finds near campus</h2>
          </div>
          <a href="#market">Browse Market</a>
        </div>
        <ul className="listing-list">
          {data.listings.map((listing) => (
            <li key={listing.id}>
              <a href="#market" aria-label={`${listing.title} in Market`}>
                <span>
                  <strong>{listing.title}</strong>
                  <small>{listing.category} · {listing.condition}</small>
                </span>
                <span className="listing-list__price">
                  {listing.price === undefined ? 'See details' : `¥${listing.price}`}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    ),
    shortcuts: (
      <section className="dashboard-card quick-links-card" aria-labelledby="quick-links-title">
        <p className="card-kicker">Quick links</p>
        <h2 id="quick-links-title">Jump back in</h2>
        <nav aria-label="Home quick links">
          <ul className="quick-link-list">
            {quickLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>
                  <strong>{link.title}</strong>
                  <span>{link.description}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>
    ),
  }

  return (
    <div className="home-page">
      <header className="home-heading">
        <div>
          <p className="eyebrow">My XEC day</p>
          <h1>Welcome back, Alex.</h1>
          <p>Here is your personalised view of the example campus community.</p>
        </div>
        <div className="home-heading__actions">
          <span className="stage-badge">Local example data</span>
          <button
            id="home-layout-toggle"
            className="secondary-action home-layout-toggle"
            type="button"
            aria-expanded={draft !== null}
            aria-controls={draft ? 'home-layout-editor' : undefined}
            onClick={() => {
              if (draft) closeEditor()
              else {
                setLayoutNotice('')
                setDraft(layout)
                requestAnimationFrame(() => document.getElementById('home-layout-title')?.focus())
              }
            }}
          >{draft ? 'Close editor' : 'Edit Home'}</button>
        </div>
      </header>

      {draft && <HomeLayoutEditor draft={draft} onChange={setDraft} onCancel={closeEditor} onSave={saveLayout} />}
      <p className="home-layout-status" role="status">{layoutNotice}</p>
      <div className={`dashboard-grid${customized ? ' dashboard-grid--custom' : ''}`}>
        {visibleLayout.filter(({ visible }) => visible).map(({ id }) => <Fragment key={id}>{cards[id]}</Fragment>)}
      </div>
    </div>
  )
}
