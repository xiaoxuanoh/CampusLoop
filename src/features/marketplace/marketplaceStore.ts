import { createContext, useContext } from 'react'
import type {
  MarketplaceListing,
  NewListingInput,
} from '../../types/marketplace'

export type MarketplaceContextValue = {
  listings: MarketplaceListing[]
  savedIds: Set<string>
  toggleSaved: (listingId: string) => void
  setModerationStatus: (
    listingId: string,
    moderationStatus: MarketplaceListing['moderationStatus'],
  ) => void
  addListing: (input: NewListingInput) => MarketplaceListing
}

export const MarketplaceContext = createContext<MarketplaceContextValue | null>(null)

export function useMarketplace() {
  const context = useContext(MarketplaceContext)
  if (!context) {
    throw new Error('useMarketplace must be used inside MarketplaceProvider')
  }
  return context
}
