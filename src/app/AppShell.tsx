import { SkipLink } from '../components/SkipLink'
import { ActivitiesPage } from '../features/activities/ActivitiesPage'
import { CampusPage } from '../features/campus/CampusPage'
import { HomePage } from '../features/home/HomePage'
import { MarketplacePage } from '../features/marketplace/MarketplacePage'
import { MessagesPage } from '../features/messaging/MessagesPage'
import { PlannerPage } from '../features/planner/PlannerPage'
import { PollsPage } from '../features/polls/PollsPage'
import { ModerationPage } from '../features/profile/ModerationPage'
import { ProfilePage } from '../features/profile/ProfilePage'
import type { MemberType } from '../types/member'
import { navigationItems } from './navigation'
import type { PageId } from './navigation'

type AppShellProps = {
  activePage: PageId | 'activities' | 'planner' | 'polls' | 'moderation'
  memberType: MemberType
  onExit: () => void
}

export function AppShell({ activePage, memberType, onExit }: AppShellProps) {
  return (
    <div className="app-shell">
      <SkipLink />
      <header className="app-header">
        <div className="app-header__inner">
          <a className="brand" href="#home" aria-label="CampusLoop Home">
            <span className="brand__mark" aria-hidden="true">
              CL
            </span>
            <span>CampusLoop</span>
          </a>
          <div className="app-header__context">
            <span className="prototype-badge">
              XEC pilot · {memberType === 'student' ? 'Student' : 'Staff'} preview
            </span>
            <a className="exit-link" href="#welcome" onClick={onExit}>
              Exit preview
            </a>
          </div>
        </div>
      </header>

      <nav className="primary-nav" aria-label="Primary navigation">
        <ul>
          {navigationItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={item.id === activePage ? 'page' : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main className={`page-content ${activePage === 'campus' ? 'page-content--campus' : ''}`} id="main-content" tabIndex={-1}>
        {activePage === 'home' && <HomePage />}
        {activePage === 'market' && <MarketplacePage />}
        {activePage === 'messages' && <MessagesPage />}
        {activePage === 'campus' && <CampusPage />}
        {activePage === 'activities' && <ActivitiesPage />}
        {activePage === 'planner' && <PlannerPage />}
        {activePage === 'polls' && <PollsPage />}
        {activePage === 'profile' && <ProfilePage memberType={memberType} />}
        {activePage === 'moderation' && <ModerationPage />}
      </main>
    </div>
  )
}
