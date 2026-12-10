import type { DecisionPoll, PollVote } from '../../types/poll'

export function isPollClosed(poll: DecisionPoll, now = new Date()) {
  return poll.status === 'closed' || new Date(poll.closesAt).getTime() <= now.getTime()
}

export function getPollTotals(votes: PollVote[]) {
  const yesVotes = votes.filter((vote) => vote.choice === 'yes').length
  const noVotes = votes.length - yesVotes
  const totalVotes = votes.length
  return {
    yesVotes,
    noVotes,
    totalVotes,
    yesPercentage: totalVotes === 0 ? 0 : Math.round((yesVotes / totalVotes) * 100),
    noPercentage: totalVotes === 0 ? 0 : Math.round((noVotes / totalVotes) * 100),
  }
}

export function getParticipationTier(totalVotes: number, voteGoal: number) {
  const progress = totalVotes / voteGoal
  if (progress >= 0.9) return 'foil'
  if (progress >= 0.8) return 'gold'
  if (progress >= 0.6) return 'bright-silver'
  if (progress >= 0.4) return 'silver'
  if (progress >= 0.2) return 'copper'
  return 'neutral'
}
