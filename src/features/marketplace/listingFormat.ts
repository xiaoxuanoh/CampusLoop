import type { MarketplaceListing } from '../../types/marketplace'

export function getListingKindLabel(listing: MarketplaceListing) {
  if (listing.kind === 'request') return 'Item request'
  if (listing.kind === 'tutoring') return 'Tutoring'
  if (listing.kind === 'resource') return 'Original learning resource'
  return 'For sale'
}

export function getPriceLabel(listing: MarketplaceListing) {
  if (listing.price === undefined) return 'Price to discuss'
  if (listing.price === 0) return 'Free'
  const prefix = listing.kind === 'request' ? 'Budget up to ' : ''
  return `${prefix}¥${listing.price}${listing.priceUnit ?? ''}`
}

export function getContactLabel(listing: MarketplaceListing) {
  if (listing.kind === 'request') return 'Respond to request'
  if (listing.kind === 'tutoring') return 'Contact tutor'
  if (listing.kind === 'resource') return 'Contact creator'
  return 'Contact seller'
}
