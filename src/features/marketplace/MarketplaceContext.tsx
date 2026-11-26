import { useState } from 'react'
import type { ReactNode } from 'react'
import { xecMarketplaceListings } from '../../data/xec/marketplace'
import type {
  MarketplaceListing,
  NewListingInput,
} from '../../types/marketplace'
import { MarketplaceContext } from './marketplaceStore'

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [listings, setListings] = useState(xecMarketplaceListings)
  const [savedIds, setSavedIds] = useState<Set<string>>(
    () => new Set(['xec-listing-desk-lamp']),
  )

  const toggleSaved = (listingId: string) => {
    setSavedIds((current) => {
      const next = new Set(current)
      if (next.has(listingId)) next.delete(listingId)
      else next.add(listingId)
      return next
    })
  }

  const setModerationStatus = (
    listingId: string,
    moderationStatus: MarketplaceListing['moderationStatus'],
  ) => {
    setListings((current) => current.map((listing) => listing.id === listingId ? {
      ...listing,
      moderationStatus,
      updatedAt: new Date().toISOString(),
    } : listing))
  }

  const addListing = (input: NewListingInput) => {
    const now = new Date().toISOString()
    const kind =
      input.kind === 'request'
        ? 'request'
        : input.category === 'tutoring'
          ? 'tutoring'
          : input.category === 'originalStudyResources'
            ? 'resource'
            : 'sale'
    const listing: MarketplaceListing = {
      ...input,
      id: `xec-listing-${crypto.randomUUID()}`,
      organisationId: 'xec',
      authorId: 'xec-member-alex',
      authorName: 'Alex · Your local listing',
      kind,
      currency: input.price === undefined ? undefined : 'CNY',
      createdAt: now,
      updatedAt: now,
      status: 'active',
      moderationStatus: 'visible',
      isPrototypeExample: false,
    }
    setListings((current) => [listing, ...current])
    return listing
  }

  return (
    <MarketplaceContext.Provider
      value={{ listings, savedIds, toggleSaved, setModerationStatus, addListing }}
    >
      {children}
    </MarketplaceContext.Provider>
  )
}
