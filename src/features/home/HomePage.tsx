import { xecHomeData } from '../../data/xec/home'
import { formatActivityAvailability } from '../activities/activityFormat'
import { useActivities } from '../activities/activityStore'
import { formatReminder } from '../planner/plannerFormat'
import { usePlanner } from '../planner/plannerStore'
import { usePolls } from '../polls/pollStore'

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
    title: 'Open Campus',
    description: 'Preview the future home of the interactive XEC map.',
  },
  {
    id: 'messages',
    title: 'Check Messages',
    description: 'Return to buyer, seller, and tutor conversations.',
  },
] as const

export function HomePage() {
  const data = xecHomeData
  const { activities } = useActivities()
  const activity = activities.find((item) => item.id === 'xec-activity-first-aid') ?? activities[0]
  const { deadlines } = usePlanner()
  const deadline = deadlines
    .filter((item) => !item.completedAt)
    .sort((first, second) => first.dueAt.localeCompare(second.dueAt))[0]
  const { polls } = usePolls()
  const poll = polls.find((item) => item.id === 'xec-poll-wireless-keyboard' && item.moderationStatus !== 'removed')
    ?? polls.find((item) => item.moderationStatus !== 'removed')
    ?? polls[0]
  const totalVotes = poll.totalVotes
  const buyPercentage = poll.buyPercentage
  const skipPercentage = poll.skipPercentage

  return (
    <div className="home-page">
      <header className="home-heading">
        <div>
          <p className="eyebrow">My XEC day</p>
          <h1>Welcome back, Alex.</h1>
          <p>Here is your personalised view of the example campus community.</p>
        </div>
        <span className="stage-badge">Local example data</span>
      </header>

      <div className="dashboard-grid">
        <section className="dashboard-card map-card" aria-labelledby="map-preview-title">
          <div className="card-header">
            <div>
              <p className="card-kicker">Campus preview</p>
              <h2 id="map-preview-title">Find your place at XEC</h2>
            </div>
            <a href="#campus">Open Campus</a>
          </div>
          <div className="map-illustration" aria-hidden="true">
            <span className="map-river" />
            <span className="map-bridge" />
            <span className="map-ring" />
            <span className="map-dot map-dot--e">E</span>
            <span className="map-dot map-dot--d">D</span>
            <span className="map-dot map-dot--c">C</span>
            <span className="map-dot map-dot--b">B</span>
            <span className="map-dot map-dot--a">A</span>
            <span className="map-dot map-dot--g">G</span>
            <span className="map-dot map-dot--f">F</span>
            <span className="map-dot map-dot--h">H</span>
            <span className="map-dot map-dot--j">J</span>
            <span className="map-dot map-dot--m">M</span>
            <span className="map-dot map-dot--s">S</span>
            <span className="map-dorm map-dorm--1">D1</span>
            <span className="map-dorm map-dorm--2">D2</span>
            <span className="map-dorm map-dorm--3">D3</span>
            <span className="map-dorm map-dorm--4">D4</span>
            <span className="map-dorm map-dorm--5">D5</span>
            <span className="map-dorm map-dorm--6">D6</span>
            <span className="map-path map-path--one" />
          </div>
          <div className="map-card__footer">
            <span>Stylised from the official campus layout · Details require confirmation</span>
            <span>Public pickup landmarks require confirmation</span>
          </div>
        </section>

        <section className="dashboard-card announcement-card" aria-labelledby="announcement-title">
          <p className="card-kicker">Example community notice</p>
          <h2 id="announcement-title">{data.announcement.title}</h2>
          <p>{data.announcement.body}</p>
        </section>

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
          </p>
          <div className="activity-card__links">
            <a href={`#campus?location=${activity.buildingId}`}>View location on Campus</a>
            <a href={`#activities?activity=${activity.id}`}>Browse all activities</a>
          </div>
        </section>

        <section className="dashboard-card deadline-card" aria-labelledby="deadline-title">
          <p className="card-kicker">Coursework reminder</p>
          {deadline ? (
            <>
              <h2 id="deadline-title">{deadline.title}</h2>
              <p className="deadline-card__module">{deadline.moduleText}</p>
              <p className="deadline-card__due">
                Due {dateTimeFormatter.format(new Date(deadline.dueAt))}
              </p>
              <p className="card-note">Manual local entry · {formatReminder(deadline.reminder)}</p>
            </>
          ) : (
            <>
              <h2 id="deadline-title">No upcoming deadlines</h2>
              <p className="card-note">Add a manual deadline in your local planner.</p>
            </>
          )}
          <a href="#planner">Open coursework planner</a>
        </section>

        <section className="dashboard-card poll-card" aria-labelledby="poll-title">
          <p className="card-kicker">Buy or Skip?</p>
          <h2 id="poll-title">{poll.itemTitle}</h2>
          <p>{poll.explanation}</p>
          <p className="poll-card__price">¥{poll.price}</p>
          <div className="poll-result" aria-hidden="true">
            <span style={{ width: `${buyPercentage}%` }} />
            <span style={{ width: `${skipPercentage}%` }} />
          </div>
          <div className="poll-card__totals">
            <span>Buy {poll.buyVotes} · {buyPercentage}%</span>
            <span>Skip {poll.skipVotes} · {skipPercentage}%</span>
          </div>
          <p className="card-note">{totalVotes} local example votes</p>
          <a href={`#polls?poll=${poll.id}`}>Vote or read comments</a>
        </section>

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
      </div>
    </div>
  )
}
