import { createContext, useContext } from 'react'
import type { BuyOrSkipPoll, NewPollInput, PollChoice, PollView } from '../../types/poll'

export type PollsContextValue = {
  polls: PollView[]
  createPoll: (input: NewPollInput) => BuyOrSkipPoll
  voteOnPoll: (pollId: string, choice: PollChoice) => boolean
  addComment: (pollId: string, body: string) => boolean
  toggleSaved: (pollId: string) => void
  setModerationStatus: (
    pollId: string,
    moderationStatus: BuyOrSkipPoll['moderationStatus'],
  ) => void
}

export const PollsContext = createContext<PollsContextValue | null>(null)

export function usePolls() {
  const context = useContext(PollsContext)
  if (!context) throw new Error('usePolls must be used inside PollsProvider')
  return context
}
