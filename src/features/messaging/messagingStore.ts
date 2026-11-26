import { createContext, useContext } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import type { MarketplaceListing } from '../../types/marketplace'
import type {
  Conversation,
  TransactionRating,
} from '../../types/messaging'

export type MessagingContextValue = {
  conversations: Conversation[]
  activeConversationId: string
  setActiveConversationId: Dispatch<SetStateAction<string>>
  openConversationForListing: (listing: MarketplaceListing) => void
  sendMessage: (conversationId: string, body: string) => void
  expressIntent: (conversationId: string) => void
  respondToIntent: (conversationId: string, accepted: boolean) => void
  setPickupPoint: (
    conversationId: string,
    pickupPointId: string,
    pointName: string,
  ) => void
  setMeetingAt: (conversationId: string, meetingAt: string) => void
  completeTransaction: (conversationId: string) => void
  cancelTransaction: (conversationId: string) => void
  submitRating: (
    conversationId: string,
    score: TransactionRating['score'],
    review: string,
  ) => void
  reportConversation: (conversationId: string) => void
  toggleBlocked: (conversationId: string) => void
}

export const MessagingContext = createContext<MessagingContextValue | null>(null)

export function useMessaging() {
  const context = useContext(MessagingContext)
  if (!context) throw new Error('useMessaging must be used inside MessagingProvider')
  return context
}
