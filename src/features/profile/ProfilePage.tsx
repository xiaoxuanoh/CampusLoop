import { useEffect, useState } from 'react'
import { xecPickupPointCandidates } from '../../data/xec/coordination'
import type { MemberType } from '../../types/member'
import { getCategoryLabel } from '../../types/marketplace'
import type { ProfileExchange, ProfileReview } from '../../types/profile'
import { getMemberRoleLabel, getReportStatusLabel } from '../../types/profile'
import { useMarketplace } from '../marketplace/marketplaceStore'
import { useMessaging } from '../messaging/messagingStore'
import { isPollClosed } from '../polls/pollRules'
import { usePolls } from '../polls/pollStore'
import { ReportForm } from './ReportForm'
import { getRatingSummary } from './profileRules'
import { useTrust } from './trustStore'

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

const joinedFormatter = new Intl.DateTimeFormat('en-GB', {
  month: 'long',
  year: 'numeric',
})

function profileOptions() {
  const [page, query] = window.location.hash.slice(1).split('?')
  return new URLSearchParams(page === 'profile' ? query : undefined)
}

type ProfilePageProps = {
  memberType: MemberType
}

export function ProfilePage({ memberType }: ProfilePageProps) {
  const { listings, savedIds } = useMarketplace()
  const { conversations } = useMessaging()
  const { polls } = usePolls()
  const {
    members,
    exchanges,
    reviews,
    reports,
    blockedMemberIds,
    toggleBlockedMember,
  } = useTrust()
  const [options, setOptions] = useState(profileOptions)
  const selectedMemberId = options.get('member')
  const [actionNotice, setActionNotice] = useState('')
  const member = members.find((item) => item.id === selectedMemberId) ?? members[0]
  const ownProfile = member.id === 'xec-member-alex'
  const blocked = blockedMemberIds.has(member.id)

  useEffect(() => {
    const handleHashChange = () => {
      setOptions(profileOptions())
      setActionNotice('')
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    const section = options.get('section')
    const target = section === 'saved' && ownProfile ? 'profile-saved-title'
      : section === 'exchanges' ? 'profile-exchanges-title' : 'profile-member-title'
    const frame = requestAnimationFrame(() => document.getElementById(target)?.focus())
    return () => cancelAnimationFrame(frame)
  }, [options, ownProfile])

  const memberName = (memberId: string) => members.find((item) => item.id === memberId)?.displayName ?? 'Example member'
  const memberListings = listings.filter((listing) => listing.authorId === member.id)
  const createdPolls = polls.filter((poll) => poll.creatorId === member.id)
  const votedPolls = ownProfile ? polls.filter((poll) => poll.viewerVote) : []
  const savedListings = ownProfile ? listings.filter((listing) => savedIds.has(listing.id)) : []
  const savedPolls = ownProfile ? polls.filter((poll) => poll.isSaved) : []
  const ownReports = ownProfile ? reports.filter((report) => report.reporterId === member.id) : []

  const dynamicExchanges: ProfileExchange[] = conversations.flatMap((conversation) => {
    const transaction = conversation.transaction
    if (!transaction || transaction.status !== 'completed' || !transaction.completedAt) return []
    const isBuyer = transaction.buyerId === member.id
    const isSeller = transaction.sellerId === member.id
    if (!isBuyer && !isSeller) return []
    return [{
      id: transaction.id,
      organisationId: 'xec' as const,
      memberId: member.id,
      otherMemberId: isBuyer ? transaction.sellerId : transaction.buyerId,
      listingId: transaction.listingId,
      completedAt: transaction.completedAt,
      pickupPointId: transaction.pickupPointId,
    }]
  })
  const memberExchanges = [
    ...exchanges.flatMap((exchange) => {
      if (exchange.memberId === member.id) return [exchange]
      if (exchange.otherMemberId === member.id) return [{
        ...exchange,
        memberId: member.id,
        otherMemberId: exchange.memberId,
      }]
      return []
    }),
    ...dynamicExchanges,
  ].sort((first, second) => second.completedAt.localeCompare(first.completedAt))

  const dynamicReviews: ProfileReview[] = conversations.flatMap((conversation) => {
    const transaction = conversation.transaction
    const rating = transaction?.rating
    if (!transaction || !rating || rating.ratedMemberId !== member.id) return []
    return [{
      id: rating.id,
      organisationId: 'xec' as const,
      transactionId: rating.transactionId,
      raterId: rating.raterId,
      ratedMemberId: rating.ratedMemberId,
      score: rating.score,
      review: rating.review ?? '',
      createdAt: transaction.completedAt ?? new Date().toISOString(),
    }]
  })
  const memberReviews = [
    ...reviews.filter((review) => review.ratedMemberId === member.id),
    ...dynamicReviews,
  ]
  const ratingSummary = getRatingSummary(memberReviews)

  return (
    <div className="profile-page">
      <header className="market-heading">
        <div>
          <p className="eyebrow">XEC prototype community · Layered trust</p>
          <h1>{ownProfile ? 'Your profile' : member.displayName}</h1>
          <p>Example identity context, activity, exchange records, reviews, and local safety controls.</p>
        </div>
        {!ownProfile && <a className="back-button" href="#profile">Back to your profile</a>}
      </header>

      <p className="activity-prototype-note">
        Profiles, roles, verification states, exchanges, reviews, reports, blocks, and moderation outcomes are local examples.
        They do not prove identity, trustworthiness, official authority, or real-world safety. State resets on refresh.
      </p>

      <section className="profile-summary" aria-labelledby="profile-member-title">
        <div className="profile-summary__identity">
          <span className="profile-avatar" aria-hidden="true">{member.displayName.slice(0, 2).toUpperCase()}</span>
          <div>
            <h2 id="profile-member-title" tabIndex={-1}>{member.displayName}</h2>
            <div className="profile-badges">
              <span className="stage-badge">Prototype-verified email pattern</span>
              <span className="activity-status activity-status--upcoming">
                {ownProfile ? memberType === 'student' ? 'Student preview' : 'Staff preview' : member.memberType === 'student' ? 'Student example' : 'Staff example'}
              </span>
              <span className="activity-status activity-status--full">{getMemberRoleLabel(member.role)}</span>
            </div>
            <p>{member.bio}</p>
            <p className="card-note">Joined {joinedFormatter.format(new Date(member.joinedAt))} · Fictional XEC example</p>
          </div>
        </div>

        <dl className="profile-stats">
          <div><dt>Listings</dt><dd>{memberListings.length}</dd></div>
          <div><dt>Completed exchanges</dt><dd>{memberExchanges.length}</dd></div>
          <div><dt>Example rating</dt><dd>{ratingSummary.count ? `${ratingSummary.average}/5` : 'No ratings'}</dd></div>
          <div><dt>Polls created</dt><dd>{createdPolls.length}</dd></div>
        </dl>

        <p className="profile-trust-note">
          Prototype verification only recognises an XJTLU-style email pattern. Use the example ratings, reports,
          transaction records, blocking, and moderation together; none guarantees trust or eliminates risk.
        </p>

        {!ownProfile && (
          <div className="profile-actions">
            <button
              className="secondary-action"
              type="button"
              aria-pressed={blocked}
              onClick={() => {
                toggleBlockedMember(member.id)
                setActionNotice(blocked
                  ? `${member.displayName} unblocked in this local preview.`
                  : `${member.displayName} blocked in this local preview. External contact is not prevented.`)
              }}
            >
              {blocked ? 'Unblock in preview' : 'Block in preview'}
            </button>
            <ReportForm
              key={member.id}
              targetType="member"
              targetId={member.id}
              targetLabel={`${member.displayName} · Example profile`}
            />
          </div>
        )}
        {blocked && <p className="report-acknowledgement">Blocked locally. Conversation composition and coordination are disabled for this member.</p>}
        {actionNotice && <p className="activity-action-status" role="status">{actionNotice}</p>}
      </section>

      <div className="profile-grid">
        <section className="profile-panel" aria-labelledby="profile-listings-title">
          <h2 id="profile-listings-title">Listings and learning posts</h2>
          {memberListings.length ? (
            <ul className="profile-list">
              {memberListings.map((listing) => (
                <li key={listing.id}>
                  <div>
                    <a href={`#market?listing=${listing.id}`}>{listing.title}</a>
                    <span>{getCategoryLabel(listing.category)} · {listing.kind}</span>
                  </div>
                  <small>{listing.moderationStatus === 'removed' ? 'Removed in moderation example' : listing.status}</small>
                </li>
              ))}
            </ul>
          ) : <p className="profile-empty">No local listings for this example member.</p>}
        </section>

        <section className="profile-panel" aria-labelledby="profile-exchanges-title">
          <h2 id="profile-exchanges-title" tabIndex={-1}>Completed exchanges</h2>
          {memberExchanges.length ? (
            <ul className="profile-list">
              {memberExchanges.map((exchange) => {
                const listing = listings.find((item) => item.id === exchange.listingId)
                const pickup = xecPickupPointCandidates.find((point) => point.id === exchange.pickupPointId)
                const exchangeReview = memberReviews.find((review) => review.transactionId === exchange.id && review.raterId !== member.id)
                return (
                  <li key={exchange.id}>
                    <div>
                      <a href={`#market?listing=${exchange.listingId}`}>{listing?.title ?? 'Local example exchange'}</a>
                      <span>With <a href={`#profile?member=${exchange.otherMemberId}`}>{memberName(exchange.otherMemberId)}</a> · {dateFormatter.format(new Date(exchange.completedAt))}</span>
                      <small>{pickup ? `${pickup.name} · Illustrative candidate` : 'Public pickup recorded locally'}</small>
                    </div>
                    {exchangeReview && <strong>{exchangeReview.score}/5</strong>}
                  </li>
                )
              })}
            </ul>
          ) : <p className="profile-empty">No completed example exchanges yet.</p>}
        </section>

        <section className="profile-panel profile-panel--wide" aria-labelledby="profile-reviews-title">
          <div className="profile-section-heading">
            <h2 id="profile-reviews-title">Ratings and reviews</h2>
            <strong>{ratingSummary.count ? `${ratingSummary.average}/5 · ${ratingSummary.count} example ${ratingSummary.count === 1 ? 'review' : 'reviews'}` : 'No example reviews'}</strong>
          </div>
          {memberReviews.length ? (
            <ul className="profile-review-list">
              {memberReviews.map((review) => (
                <li key={review.id}>
                  <strong>{review.score}/5 · <a href={`#profile?member=${review.raterId}`}>{memberName(review.raterId)}</a></strong>
                  <p>{review.review || 'Local rating without written feedback.'}</p>
                  <small>{dateFormatter.format(new Date(review.createdAt))} · Prototype review</small>
                </li>
              ))}
            </ul>
          ) : <p className="profile-empty">No ratings yet. Example verification alone is not a trust endorsement.</p>}
        </section>

        <section className="profile-panel" aria-labelledby="profile-polls-title">
          <h2 id="profile-polls-title">Poll activity</h2>
          <h3>Created polls</h3>
          {createdPolls.length ? (
            <ul className="profile-list">
              {createdPolls.map((poll) => (
                <li key={poll.id}>
                  <div>
                    <a href={`#polls?poll=${poll.id}`}>{poll.itemTitle}</a>
                    <span>{poll.totalVotes} votes · {poll.moderationStatus === 'removed' ? 'Removed in moderation example' : isPollClosed(poll) ? 'Closed' : 'Open'}</span>
                  </div>
                </li>
              ))}
            </ul>
          ) : <p className="profile-empty">No polls created by this member.</p>}
          {ownProfile && (
            <>
              <h3>Your votes</h3>
              {votedPolls.length ? (
                <ul className="profile-list">
                  {votedPolls.map((poll) => (
                    <li key={poll.id}>
                      <div><a href={`#polls?poll=${poll.id}`}>{poll.itemTitle}</a><span>Your local vote: {poll.viewerVote === 'yes' ? 'Yes' : 'No'}</span></div>
                    </li>
                  ))}
                </ul>
              ) : <p className="profile-empty">No local votes yet.</p>}
            </>
          )}
        </section>

        {ownProfile && (
          <section className="profile-panel" aria-labelledby="profile-saved-title">
            <h2 id="profile-saved-title" tabIndex={-1}>Saved content</h2>
            <h3>Listings</h3>
            {savedListings.length ? (
              <ul className="profile-list">
                {savedListings.map((listing) => <li key={listing.id}><div><a href={`#market?listing=${listing.id}`}>{listing.title}</a><span>{getCategoryLabel(listing.category)}</span></div></li>)}
              </ul>
            ) : <p className="profile-empty">No saved listings.</p>}
            <h3>Polls</h3>
            {savedPolls.length ? (
              <ul className="profile-list">
                {savedPolls.map((poll) => <li key={poll.id}><div><a href={`#polls?poll=${poll.id}`}>{poll.itemTitle}</a><span>{poll.totalVotes} local votes</span></div></li>)}
              </ul>
            ) : <p className="profile-empty">No saved polls.</p>}
          </section>
        )}

        {ownProfile && (
          <section className="profile-panel profile-panel--wide" aria-labelledby="profile-reports-title">
            <div className="profile-section-heading">
              <h2 id="profile-reports-title">Your private local reports</h2>
              <a href="#moderation">Open moderation example</a>
            </div>
            <p className="card-note">Reports are not shown publicly. No real moderation service, response time, or emergency support is connected.</p>
            <ul className="profile-list">
              {ownReports.map((report) => (
                <li key={report.id}>
                  <div><strong>{report.targetLabel}</strong><span>{report.targetType} · {getReportStatusLabel(report.status)} · Appeal: {report.appealStatus}</span></div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  )
}
