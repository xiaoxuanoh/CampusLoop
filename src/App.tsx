import { useEffect, useRef, useState } from 'react'
import { AppShell } from './app/AppShell'
import { isPageId, navigationItems } from './app/navigation'
import type { PageId } from './app/navigation'
import { PublicWelcome } from './app/PublicWelcome'
import { ActivitiesProvider } from './features/activities/ActivitiesContext'
import { MarketplaceProvider } from './features/marketplace/MarketplaceContext'
import { MessagingProvider } from './features/messaging/MessagingContext'
import { PlannerProvider } from './features/planner/PlannerContext'
import { PollsProvider } from './features/polls/PollsContext'
import { TrustProvider } from './features/profile/TrustContext'
import type { MemberType } from './types/member'

type Route = 'welcome' | PageId | 'activities' | 'planner' | 'polls' | 'moderation'

type PreviewSession = {
  memberType: MemberType
}

function readRoute(): Route {
  const hash = window.location.hash.slice(1)
  const [page] = hash.split('?')
  if (page === 'activities' || page === 'planner' || page === 'polls' || page === 'moderation') return page
  return isPageId(page) ? page : 'welcome'
}

function App() {
  const [route, setRoute] = useState<Route>(readRoute)
  const [session, setSession] = useState<PreviewSession | null>(null)
  const previousRoute = useRef(route)

  useEffect(() => {
    const handleHashChange = () => setRoute(readRoute())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    const page = navigationItems.find((item) => item.id === route)
    const featureTitle = route === 'activities'
      ? 'Activities'
      : route === 'planner'
        ? 'Planner'
        : route === 'polls'
          ? 'Buy or Skip?'
          : route === 'moderation'
            ? 'Moderation example'
            : null
    document.title = session && featureTitle
      ? `${featureTitle} | CampusLoop`
      : session && page
        ? `${page.label} | CampusLoop`
        : 'CampusLoop'
    if (previousRoute.current !== route) {
      document
        .querySelector<HTMLElement>('main')
        ?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
      previousRoute.current = route
    }
  }, [route, session])

  const handleVerified = (memberType: MemberType) => {
    setSession({ memberType })
    window.location.hash = 'home'
    setRoute('home')
  }

  const handleExit = () => setSession(null)

  if (route === 'welcome' || !session) {
    return <PublicWelcome onVerified={handleVerified} />
  }

  return (
    <PollsProvider>
      <ActivitiesProvider>
        <PlannerProvider>
          <MarketplaceProvider>
            <TrustProvider>
              <MessagingProvider>
                <AppShell
                  activePage={route}
                  memberType={session.memberType}
                  onExit={handleExit}
                />
              </MessagingProvider>
            </TrustProvider>
          </MarketplaceProvider>
        </PlannerProvider>
      </ActivitiesProvider>
    </PollsProvider>
  )
}

export default App
