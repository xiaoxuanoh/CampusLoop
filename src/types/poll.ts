export type PollChoice = 'yes' | 'no'
export type PollKind = 'get' | 'do'

export type DecisionPoll = {
  id: string
  organisationId: 'xec'
  creatorId: string
  creatorName: string
  createdAt: string
  updatedAt: string
  itemTitle: string
  imageAsset?: string
  imageAlt?: string
  kind: PollKind
  voteGoal: number
  price?: number
  description?: string
  currency: 'CNY'
  explanation: string
  options: ['yes', 'no']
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
  kind: PollKind
  voteGoal: number
  price?: number
  description?: string
  explanation: string
  closesAt: string
  imageAsset?: string
  imageAlt?: string
}

export type PollView = DecisionPoll & {
  yesVotes: number
  noVotes: number
  totalVotes: number
  yesPercentage: number
  noPercentage: number
  viewerVote: PollChoice | null
  isSaved: boolean
  comments: PollComment[]
}
