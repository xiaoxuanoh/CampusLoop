import { useState } from 'react'
import type { ReactNode } from 'react'
import { xecPollData } from '../../data/xec/polls'
import type { DecisionPoll, NewPollInput, PollChoice } from '../../types/poll'
import { getPollTotals, isPollClosed } from './pollRules'
import { PollsContext } from './pollStore'

export function PollsProvider({ children }: { children: ReactNode }) {
  const [polls, setPolls] = useState(xecPollData.polls)
  const [votes, setVotes] = useState(xecPollData.votes)
  const [comments, setComments] = useState(xecPollData.comments)
  const [savedIds, setSavedIds] = useState<Set<string>>(() => new Set())

  const createPoll = (input: NewPollInput) => {
    const timestamp = new Date().toISOString()
    const poll: DecisionPoll = {
      id: `xec-poll-${crypto.randomUUID()}`,
      organisationId: 'xec',
      creatorId: 'xec-member-alex',
      creatorName: 'Alex · Your local poll',
      createdAt: timestamp,
      updatedAt: timestamp,
      itemTitle: input.itemTitle.trim(),
      imageAsset: input.imageAsset,
      imageAlt: input.imageAsset ? input.imageAlt?.trim() : undefined,
      kind: input.kind,
      voteGoal: input.voteGoal,
      price: input.price,
      description: input.description?.trim(),
      currency: 'CNY',
      explanation: input.explanation.trim(),
      options: ['yes', 'no'],
      closesAt: new Date(input.closesAt).toISOString(),
      status: 'open',
      moderationStatus: 'visible',
    }
    setPolls((current) => [poll, ...current])
    return poll
  }

  const voteOnPoll = (pollId: string, choice: PollChoice) => {
    const poll = polls.find((item) => item.id === pollId)
    if (!poll || isPollClosed(poll) || votes.some((vote) => vote.pollId === pollId && vote.memberId === 'xec-member-alex')) {
      return false
    }
    setVotes((current) => current.some((vote) => vote.pollId === pollId && vote.memberId === 'xec-member-alex') ? current : [...current, {
      id: `${pollId}-vote-${crypto.randomUUID()}`,
      organisationId: 'xec',
      pollId,
      memberId: 'xec-member-alex',
      choice,
      votedAt: new Date().toISOString(),
    }])
    return true
  }

  const addComment = (pollId: string, body: string) => {
    if (!polls.some((poll) => poll.id === pollId) || !body.trim()) return false
    setComments((current) => [...current, {
      id: `xec-comment-${crypto.randomUUID()}`,
      organisationId: 'xec',
      targetType: 'buyOrSkipPoll',
      targetId: pollId,
      authorId: 'xec-member-alex',
      authorName: 'Alex · Your local comment',
      body: body.trim(),
      createdAt: new Date().toISOString(),
      status: 'visible',
    }])
    return true
  }

  const toggleSaved = (pollId: string) => {
    if (!polls.some((poll) => poll.id === pollId)) return
    setSavedIds((current) => {
      const next = new Set(current)
      if (next.has(pollId)) next.delete(pollId)
      else next.add(pollId)
      return next
    })
  }

  const setModerationStatus = (
    pollId: string,
    moderationStatus: DecisionPoll['moderationStatus'],
  ) => {
    setPolls((current) => current.map((poll) => poll.id === pollId ? {
      ...poll,
      moderationStatus,
      updatedAt: new Date().toISOString(),
    } : poll))
  }

  const pollViews = polls.map((poll) => {
    const pollVotes = votes.filter((vote) => vote.pollId === poll.id)
    return {
      ...poll,
      ...getPollTotals(pollVotes),
      viewerVote: pollVotes.find((vote) => vote.memberId === 'xec-member-alex')?.choice ?? null,
      isSaved: savedIds.has(poll.id),
      comments: comments.filter((comment) => comment.targetId === poll.id && comment.status === 'visible'),
    }
  })

  return (
    <PollsContext.Provider value={{
      polls: pollViews,
      createPoll,
      voteOnPoll,
      addComment,
      toggleSaved,
      setModerationStatus,
    }}>
      {children}
    </PollsContext.Provider>
  )
}
