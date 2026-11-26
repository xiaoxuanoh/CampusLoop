export const marketplaceCategories = [
  { id: 'textbooks', label: 'Textbooks' },
  { id: 'electronics', label: 'Electronics' },
  { id: 'dormitorySupplies', label: 'Dormitory Supplies' },
  { id: 'clothing', label: 'Clothing' },
  {
    id: 'foodUnopenedPackaged',
    label: 'Food and Unopened Packaged Goods',
  },
  { id: 'movingOut', label: 'Moving-out Sales' },
  { id: 'tutoring', label: 'Tutoring' },
  { id: 'originalStudyResources', label: 'Original Study Resources' },
  {
    id: 'otherApprovedStudentProduct',
    label: 'Other Approved Student-created Products',
  },
] as const

export type MarketplaceCategory = (typeof marketplaceCategories)[number]['id']
export type ListingKind = 'sale' | 'request' | 'tutoring' | 'resource'

export type MarketplaceListing = {
  id: string
  organisationId: 'xec'
  authorId: string
  authorName: string
  kind: ListingKind
  category: MarketplaceCategory
  title: string
  description: string
  price?: number
  currency?: 'CNY'
  priceUnit?: string
  condition?: string
  format?: string
  availabilityText?: string
  createdAt: string
  updatedAt: string
  status: 'active' | 'reserved' | 'completed' | 'closed'
  moderationStatus: 'visible' | 'underReview' | 'removed'
  isPrototypeExample: boolean
}

export type NewListingInput = Pick<
  MarketplaceListing,
  'title' | 'description' | 'category' | 'condition'
> & {
  kind: 'sale' | 'request'
  price?: number
}

export function getCategoryLabel(category: MarketplaceCategory) {
  return marketplaceCategories.find((item) => item.id === category)?.label ?? category
}
