export type PollChoice = 'buy' | 'skip'

export type BuyOrSkipPoll = {
  id: string
  organisationId: 'xec'
  creatorId: string
  creatorName: string
  createdAt: string
  updatedAt: string
  itemTitle: string
  imageAsset?: string
  imageAlt?: string
  price: number
  currency: 'CNY'
  explanation: string
  options: ['buy', 'skip']
  closesAt: string
  status: 'open' | 'closed'
  moderationStatus: 'visible' | 'underReview' | 'removed'
}

export type PollVote = {
  id: string
  organisationId: 'xec'
  pollId: string
  memberId: string
  choice: PollChoice
  votedAt: string
}

export type PollComment = {
  id: string
  organisationId: 'xec'
  targetType: 'buyOrSkipPoll'
  targetId: string
  authorId: string
  authorName: string
  body: string
  createdAt: string
  status: 'visible' | 'underReview' | 'removed'
}

export type NewPollInput = {
  itemTitle: string
  price: number
  explanation: string
  closesAt: string
  imageAsset?: string
  imageAlt?: string
}

export type PollView = BuyOrSkipPoll & {
  buyVotes: number
  skipVotes: number
  totalVotes: number
  buyPercentage: number
  skipPercentage: number
  viewerVote: PollChoice | null
  isSaved: boolean
  comments: PollComment[]
}
