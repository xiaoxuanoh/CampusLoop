import { getCategoryLabel } from '../../types/marketplace'
import type { MarketplaceListing } from '../../types/marketplace'
import { useMessaging } from '../messaging/messagingStore'
import { ReportForm } from '../profile/ReportForm'
import {
  getContactLabel,
  getListingKindLabel,
  getPriceLabel,
} from './listingFormat'
import { useMarketplace } from './marketplaceStore'

type ListingDetailProps = {
  listing: MarketplaceListing
  onBack: () => void
}

export function ListingDetail({ listing, onBack }: ListingDetailProps) {
  const { savedIds, toggleSaved } = useMarketplace()
  const { openConversationForListing } = useMessaging()
  const saved = savedIds.has(listing.id)
  const isOwnPost = listing.authorId === 'xec-member-alex'
  const isLearning = listing.kind === 'tutoring' || listing.kind === 'resource'

  return (
    <article className="listing-detail">
      <button className="back-button" type="button" onClick={onBack}>
        Back to Market
      </button>
      <div className="listing-detail__layout">
        <div className="listing-detail__visual listing-visual" aria-hidden="true">
          <span>{getCategoryLabel(listing.category)}</span>
        </div>
        <div className="listing-detail__content">
          <div className="listing-card__labels">
            <span>{getListingKindLabel(listing)}</span>
            <span>{getCategoryLabel(listing.category)}</span>
          </div>
          <h1>{listing.title}</h1>
          <p className="listing-detail__price">{getPriceLabel(listing)}</p>
          <p className="listing-detail__author"><a href={`#profile?member=${listing.authorId}`}>{listing.authorName}</a></p>
          <p className="listing-detail__description">{listing.description}</p>
          <dl className="listing-detail__facts">
            {listing.condition && (
              <div>
                <dt>Condition</dt>
                <dd>{listing.condition}</dd>
              </div>
            )}
            {listing.format && (
              <div>
                <dt>Format</dt>
                <dd>{listing.format}</dd>
              </div>
            )}
            {listing.availabilityText && (
              <div>
                <dt>Availability</dt>
                <dd>{listing.availabilityText}</dd>
              </div>
            )}
            <div>
              <dt>Data status</dt>
              <dd>{listing.isPrototypeExample ? 'Example listing' : 'Your local listing'}</dd>
            </div>
            {listing.moderationStatus !== 'visible' && (
              <div>
                <dt>Moderation example</dt>
                <dd>{listing.moderationStatus === 'removed' ? 'Removed locally' : 'Under review locally'}</dd>
              </div>
            )}
          </dl>

          <section className="listing-safety" aria-labelledby="listing-safety-title">
            <h2 id="listing-safety-title">Community and safety rules</h2>
            <p>
              Coordinate in Messages without sharing WeChat unless you choose to.
              Use confirmed public pickup landmarks only. No real payment is
              processed in this prototype.
            </p>
            {isLearning && (
              <p>
                No assessed-work completion, cheating, impersonation, stolen or
                copyrighted material, unauthorised recordings, or academic
                guarantees are permitted.
              </p>
            )}
            {listing.category === 'foodUnopenedPackaged' && (
              <p>
                Food examples must be sealed, unopened, labelled, and within date.
                Final food policy requires confirmation.
              </p>
            )}
          </section>

          <div className="listing-detail__actions">
            <button
              className="secondary-action"
              type="button"
              aria-pressed={saved}
              onClick={() => toggleSaved(listing.id)}
            >
              {saved ? 'Remove from saved' : 'Save listing'}
            </button>
            {!isOwnPost && (
              <a
                className="primary-action"
                href="#messages"
                onClick={() => openConversationForListing(listing)}
              >
                {getContactLabel(listing)}
              </a>
            )}
          </div>
          {!isOwnPost && (
            <ReportForm
              key={listing.id}
              targetType="marketplaceListing"
              targetId={listing.id}
              targetLabel={listing.title}
            />
          )}
          <p className="card-note">
            Contact opens a listing-linked local conversation. Purchase intent,
            pickup, completion, and ratings are simulated in Messages. Final
            categories and food policy require confirmation.
          </p>
        </div>
      </div>
    </article>
  )
}
