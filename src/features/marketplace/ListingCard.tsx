import { getCategoryLabel } from '../../types/marketplace'
import type { MarketplaceListing } from '../../types/marketplace'
import { getListingKindLabel, getPriceLabel } from './listingFormat'
import { useMarketplace } from './marketplaceStore'

type ListingCardProps = {
  listing: MarketplaceListing
  onOpen: (listingId: string) => void
}

export function ListingCard({ listing, onOpen }: ListingCardProps) {
  const { savedIds, toggleSaved } = useMarketplace()
  const saved = savedIds.has(listing.id)

  return (
    <article className="market-listing-card">
      <div className="listing-visual" aria-hidden="true">
        <span>{getCategoryLabel(listing.category)}</span>
      </div>
      <div className="market-listing-card__body">
        <div className="listing-card__labels">
          <span>{getListingKindLabel(listing)}</span>
          <span>{getCategoryLabel(listing.category)}</span>
        </div>
        <h2>
          <button type="button" onClick={() => onOpen(listing.id)}>
            {listing.title}
          </button>
        </h2>
        <p className="listing-card__description">{listing.description}</p>
        <p className="listing-card__author">{listing.authorName}</p>
        <div className="listing-card__footer">
          <strong>{getPriceLabel(listing)}</strong>
          <button
            type="button"
            className="save-button"
            aria-pressed={saved}
            onClick={() => toggleSaved(listing.id)}
          >
            {saved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>
    </article>
  )
}
