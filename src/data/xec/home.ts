import type { HomeData } from '../../types/home'
import { getCategoryLabel } from '../../types/marketplace'
import { xecMarketplaceListings } from './marketplace'

export function createHomeData(): HomeData {
  return {
    listings: xecMarketplaceListings.slice(0, 2).map((listing) => ({
      ...listing,
      category: getCategoryLabel(listing.category),
    })),
    announcement: {
      id: 'xec-announcement-community-guide',
      organisationId: 'xec',
      title: 'Keep exchanges public and in-app',
      body: 'Example community notice: choose visible public meeting points and keep coordination in Messages. Exact XEC pickup landmarks require confirmation.',
    },
  }
}

export const xecHomeData = createHomeData()
