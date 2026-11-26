import type { BuyOrSkipPoll, PollVote } from '../../types/poll'

export function isPollClosed(poll: BuyOrSkipPoll, now = new Date()) {
  return poll.status === 'closed' || new Date(poll.closesAt).getTime() <= now.getTime()
}

export function getPollTotals(votes: PollVote[]) {
  const buyVotes = votes.filter((vote) => vote.choice === 'buy').length
  const skipVotes = votes.length - buyVotes
  const totalVotes = votes.length
  return {
    buyVotes,
    skipVotes,
    totalVotes,
    buyPercentage: totalVotes === 0 ? 0 : Math.round((buyVotes / totalVotes) * 100),
    skipPercentage: totalVotes === 0 ? 0 : Math.round((skipVotes / totalVotes) * 100),
  }
}
