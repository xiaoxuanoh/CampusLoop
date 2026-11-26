import type { ProfileReview } from '../../types/profile'

export function getRatingSummary(reviews: Array<Pick<ProfileReview, 'score'>>) {
  if (reviews.length === 0) return { average: 0, count: 0 }
  const total = reviews.reduce((sum, review) => sum + review.score, 0)
  return {
    average: Math.round((total / reviews.length) * 10) / 10,
    count: reviews.length,
  }
}
