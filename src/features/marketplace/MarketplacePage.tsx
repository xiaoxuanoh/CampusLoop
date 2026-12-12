import { useEffect, useState } from 'react'
import type { MarketplaceListing } from '../../types/marketplace'
import { marketplaceCategories } from '../../types/marketplace'
import { PollWindow } from '../polls/PollWindow'
import { ListingCard } from './ListingCard'
import { ListingDetail } from './ListingDetail'
import { ListingForm } from './ListingForm'
import { useMarketplace } from './marketplaceStore'

type View =
  | { name: 'browse' }
  | { name: 'create' }
  | { name: 'detail'; listingId: string }

function requestedListingId() {
  const [page, query] = window.location.hash.slice(1).split('?')
  if (page !== 'market') return null
  return new URLSearchParams(query ?? '').get('listing')
}

function initialView(): View {
  const listingId = requestedListingId()
  if (listingId) return { name: 'detail', listingId }
  return marketOptions().get('show') === 'post' ? { name: 'create' } : { name: 'browse' }
}

function marketOptions() {
  const [page, query] = window.location.hash.slice(1).split('?')
  return new URLSearchParams(page === 'market' ? query : undefined)
}

function linkedPollWindow(): PollWindowState | null {
  const options = marketOptions()
  const pollId = options.get('poll')
  return pollId || options.get('show') === 'polls' ? { minimized: false, pollId, intro: false } : null
}

type PollWindowState = { minimized: boolean; pollId: string | null; intro: boolean }

let hasPlayedPollIntro = false

export function MarketplacePage() {
  const [pollWindow, setPollWindow] = useState(linkedPollWindow)

  useEffect(() => {
    const syncFeaturedPoll = () => setPollWindow(linkedPollWindow())
    window.addEventListener('hashchange', syncFeaturedPoll)
    return () => window.removeEventListener('hashchange', syncFeaturedPoll)
  }, [])

  const openPolls = () => {
    if (pollWindow) {
      setPollWindow({ ...pollWindow, minimized: false })
      return
    }
    const intro = !hasPlayedPollIntro && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    hasPlayedPollIntro = true
    setPollWindow({ minimized: false, pollId: null, intro })
  }

  return (
    <>
      <MarketplaceContent onOpenPolls={openPolls} />
      {pollWindow && (
        <PollWindow
          key={pollWindow.pollId}
          open={!pollWindow.minimized}
          initialPollId={pollWindow.pollId}
          playIntro={pollWindow.intro}
          onMinimize={() => {
            setPollWindow({ ...pollWindow, minimized: true })
            requestAnimationFrame(() => document.getElementById('should-i-resume')?.focus())
          }}
          onClose={() => {
            setPollWindow(null)
            if (linkedPollWindow()) window.history.replaceState(null, '', '#market')
            requestAnimationFrame(() =>
              (document.getElementById('should-i-launcher') ?? document.getElementById('main-content'))?.focus())
          }}
        />
      )}
      {pollWindow?.minimized && (
        <button id="should-i-resume" className="primary-action should-i-resume" type="button" onClick={openPolls}>
          Resume Should I?
        </button>
      )}
    </>
  )
}

function MarketplaceContent({ onOpenPolls }: { onOpenPolls: () => void }) {
  const { listings } = useMarketplace()
  const [view, setView] = useState<View>(initialView)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState(() => marketOptions().get('show') === 'tutoring' ? 'tutoring' : 'all')
  const [savedOnly, setSavedOnly] = useState(false)
  const [requestsOnly, setRequestsOnly] = useState(() => marketOptions().get('show') === 'requests')
  const { savedIds } = useMarketplace()

  useEffect(() => {
    const handleHashChange = () => {
      setView(initialView())
      if (requestedListingId()) return
      const show = marketOptions().get('show')
      setSearch('')
      setSavedOnly(false)
      setCategory(show === 'tutoring' ? 'tutoring' : 'all')
      setRequestsOnly(show === 'requests')
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const showBrowse = () => {
    setView({ name: 'browse' })
    window.history.replaceState(null, '', '#market')
  }

  const showDetail = (listingId: string) => {
    setView({ name: 'detail', listingId })
    window.history.replaceState(null, '', `#market?listing=${listingId}`)
  }

  if (view.name === 'create') {
    return (
      <ListingForm
        onCancel={showBrowse}
        onCreated={(listing) => showDetail(listing.id)}
      />
    )
  }

  if (view.name === 'detail') {
    const listing = listings.find((item) => item.id === view.listingId)
    if (listing) {
      return <ListingDetail listing={listing} onBack={showBrowse} />
    }
  }

  const query = search.trim().toLowerCase()
  const filteredListings = listings.filter((listing) => {
    const matchesQuery =
      !query ||
      `${listing.title} ${listing.description} ${listing.authorName}`
        .toLowerCase()
        .includes(query)
    const matchesCategory = category === 'all' || listing.category === category
    const matchesSaved = !savedOnly || savedIds.has(listing.id)
    const matchesRequest = !requestsOnly || listing.kind === 'request'
    return matchesQuery && matchesCategory && matchesSaved && matchesRequest && listing.status === 'active' && listing.moderationStatus !== 'removed'
  })

  const resetFilters = () => {
    setSearch('')
    setCategory('all')
    setSavedOnly(false)
    setRequestsOnly(false)
    clearFilterLink()
  }

  const clearFilterLink = () => {
    const show = marketOptions().get('show')
    if (show === 'requests' || show === 'tutoring' || show === 'browse') {
      window.history.replaceState(null, '', '#market')
    }
  }

  return (
    <div className="marketplace-page">
      <header className="market-heading">
        <div>
          <p className="eyebrow">XEC community exchange</p>
          <h1>Campus marketplace</h1>
          <p>
            Browse example items, requests, tutoring, and original learning
            resources. No real payments are processed.
          </p>
        </div>
        <div className="market-heading__actions">
          <button id="should-i-launcher" className="secondary-action" type="button" aria-haspopup="dialog" onClick={onOpenPolls}>
            Should I?
          </button>
          <button className="secondary-action" type="button" aria-pressed={requestsOnly} onClick={() => {
            setRequestsOnly(!requestsOnly)
            clearFilterLink()
          }}>
            Requests
          </button>
          <button className="primary-action" type="button" onClick={() => setView({ name: 'create' })}>
            Post
          </button>
        </div>
      </header>

      <section className="market-rules" aria-label="Marketplace rules summary">
        <strong>Learn and exchange safely.</strong>
        <span>
          Tutoring is separate from services; no assessed-work completion,
          cheating, or unauthorised materials. Food and category policies remain
          under confirmation.
        </span>
      </section>

      <section className="market-filters" aria-label="Marketplace search and filters">
        <div className="filter-search">
          <label htmlFor="market-search">Search listings</label>
          <input
            id="market-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search title, description, or member"
          />
        </div>
        <div>
          <label htmlFor="market-category">Category</label>
          <select
            id="market-category"
            value={category}
            onChange={(event) => {
              setCategory(event.target.value)
              clearFilterLink()
            }}
          >
            <option value="all">All categories</option>
            {marketplaceCategories.map((item) => (
              <option key={item.id} value={item.id}>{item.label}</option>
            ))}
          </select>
        </div>
        <label className="saved-filter">
          <input
            type="checkbox"
            checked={savedOnly}
            onChange={(event) => setSavedOnly(event.target.checked)}
          />
          Saved only
        </label>
      </section>

      <div className="market-results-heading">
        <h2>{requestsOnly ? 'Item requests' : 'Community posts'}</h2>
        <p role="status">
          {filteredListings.length} {filteredListings.length === 1 ? 'post' : 'posts'}
        </p>
      </div>

      {filteredListings.length > 0 ? (
        <div className="market-grid">
          {filteredListings.map((listing: MarketplaceListing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              onOpen={showDetail}
            />
          ))}
        </div>
      ) : (
        <section className="market-empty" aria-labelledby="empty-market-title">
          <h2 id="empty-market-title">No posts match these filters</h2>
          <p>Try a broader search or show all categories and saved posts.</p>
          <button className="secondary-action" type="button" onClick={resetFilters}>
            Reset filters
          </button>
        </section>
      )}
    </div>
  )
}
