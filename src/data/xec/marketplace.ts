import type { MarketplaceListing } from '../../types/marketplace'

const createdAt = '2026-11-01T08:00:00.000Z'

function exampleListing(
  listing: Omit<
    MarketplaceListing,
    | 'organisationId'
    | 'createdAt'
    | 'updatedAt'
    | 'status'
    | 'moderationStatus'
    | 'isPrototypeExample'
  >,
): MarketplaceListing {
  return {
    ...listing,
    organisationId: 'xec',
    createdAt,
    updatedAt: createdAt,
    status: 'active',
    moderationStatus: 'visible',
    isPrototypeExample: true,
  }
}

export const xecMarketplaceListings: MarketplaceListing[] = [
  exampleListing({
    id: 'xec-listing-calculus-textbook',
    authorId: 'xec-member-mira',
    authorName: 'Mira · Example student',
    kind: 'sale',
    category: 'textbooks',
    title: 'Calculus I textbook',
    description:
      'A used calculus textbook with highlighted chapters and no missing pages. Suitable for revision and independent study.',
    price: 45,
    currency: 'CNY',
    condition: 'Good · Highlighted chapters',
  }),
  exampleListing({
    id: 'xec-listing-desk-lamp',
    authorId: 'xec-member-jay',
    authorName: 'Jay · Example student',
    kind: 'sale',
    category: 'dormitorySupplies',
    title: 'Compact desk lamp',
    description:
      'A small adjustable lamp for a dormitory desk. The light and charging cable have been tested and work well.',
    price: 20,
    currency: 'CNY',
    condition: 'Used · Working well',
  }),
  exampleListing({
    id: 'xec-listing-calculator',
    authorId: 'xec-member-mira',
    authorName: 'Mira · Example student',
    kind: 'sale',
    category: 'electronics',
    title: 'Scientific calculator',
    description:
      'A basic scientific calculator in a protective case. Ask about the model and permitted exam use before purchasing.',
    price: 65,
    currency: 'CNY',
    condition: 'Good · Minor surface marks',
  }),
  exampleListing({
    id: 'xec-request-mini-fridge',
    authorId: 'xec-member-alex',
    authorName: 'Alex · Example student',
    kind: 'request',
    category: 'dormitorySupplies',
    title: 'Request: compact mini fridge',
    description:
      'Looking for a clean, working compact fridge. Collection time and a public meeting point can be coordinated in Messages.',
    price: 150,
    currency: 'CNY',
    condition: 'Working condition preferred',
  }),
  exampleListing({
    id: 'xec-tutoring-calculus',
    authorId: 'xec-member-jay',
    authorName: 'Jay · Example student tutor',
    kind: 'tutoring',
    category: 'tutoring',
    title: 'Calculus concept tutoring',
    description:
      'Peer explanation of derivatives, integrals, and study strategies using original practice examples. No assessed-work completion or grade guarantees.',
    price: 80,
    currency: 'CNY',
    priceUnit: '/hour',
    format: 'Subject tutoring · On campus or simulated online',
    availabilityText: 'Example availability · Weekday evenings',
  }),
  exampleListing({
    id: 'xec-tutoring-language',
    authorId: 'xec-member-mira',
    authorName: 'Mira · Example student tutor',
    kind: 'tutoring',
    category: 'tutoring',
    title: 'English language practice',
    description:
      'Informal conversation practice and peer feedback on fluency. No impersonation, assessed presentations, or academic guarantees.',
    price: 0,
    currency: 'CNY',
    format: 'Language practice · On campus',
    availabilityText: 'Example availability · Friday afternoon',
  }),
  exampleListing({
    id: 'xec-resource-revision-notes',
    authorId: 'xec-member-alex',
    authorName: 'Alex · Example student creator',
    kind: 'resource',
    category: 'originalStudyResources',
    title: 'Original calculus revision notes',
    description:
      'Student-created revision notes with original diagrams and worked practice examples. No official course material is included.',
    price: 10,
    currency: 'CNY',
    format: 'Original revision notes · Preview placeholder',
  }),
  exampleListing({
    id: 'xec-resource-study-template',
    authorId: 'xec-member-jay',
    authorName: 'Jay · Example student creator',
    kind: 'resource',
    category: 'originalStudyResources',
    title: 'Weekly study-guide template',
    description:
      'An original editable template for planning topics, questions, and revision progress. No module data is imported.',
    price: 0,
    currency: 'CNY',
    format: 'Original study guide/template · Preview placeholder',
  }),
  exampleListing({
    id: 'xec-resource-recorded-lesson',
    authorId: 'xec-member-mira',
    authorName: 'Mira · Example student creator',
    kind: 'resource',
    category: 'originalStudyResources',
    title: 'Student-created recorded revision lesson',
    description:
      'A short example lesson recorded by the student creator using original slides. No teacher or student recordings are shared without permission.',
    price: 8,
    currency: 'CNY',
    format: 'Original recorded lesson · Preview placeholder',
  }),
]
