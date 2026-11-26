import { useState } from 'react'
import type { ReactNode } from 'react'
import type { MarketplaceListing } from '../../types/marketplace'
import type {
  Conversation,
  Message,
  Transaction,
  TransactionRating,
  TransactionStatus,
} from '../../types/messaging'
import { MessagingContext } from './messagingStore'
import { useTrust } from '../profile/trustStore'

const initialConversation: Conversation = {
  id: 'xec-conversation-lamp',
  organisationId: 'xec',
  participantIds: ['xec-member-alex', 'xec-member-jay'],
  participantName: 'Jay',
  participantId: 'xec-member-jay',
  listingId: 'xec-listing-desk-lamp',
  messages: [
    {
      id: 'xec-message-lamp-1',
      organisationId: 'xec',
      senderId: 'xec-member-jay',
      kind: 'text',
      body: 'Hi Alex, the lamp is still available and the charging cable is included.',
      sentAt: new Date().toISOString(),
      status: 'localExample',
    },
    {
      id: 'xec-message-lamp-2',
      organisationId: 'xec',
      senderId: 'xec-member-alex',
      kind: 'text',
      body: 'Thanks. Could I ask about the light settings here before deciding?',
      sentAt: new Date().toISOString(),
      status: 'localExample',
    },
  ],
  status: 'active',
  reported: false,
  isPrototypeExample: true,
}

function localMessage(
  conversationId: string,
  body: string,
  senderId: string = 'xec-member-alex',
  kind: Message['kind'] = 'text',
  pickupPointId?: string,
): Message {
  return {
    id: `${conversationId}-message-${crypto.randomUUID()}`,
    organisationId: 'xec',
    senderId,
    kind,
    body,
    pickupPointId,
    sentAt: new Date().toISOString(),
    status: 'locallyAdded',
  }
}

function withMessage(conversation: Conversation, message: Message): Conversation {
  return {
    ...conversation,
    messages: [...conversation.messages, message],
    lastMessageAt: message.sentAt,
  }
}

function transition(
  transaction: Transaction,
  status: TransactionStatus,
  actorId: string,
): Transaction {
  if (transaction.status === status) return transaction
  return {
    ...transaction,
    status,
    statusHistory: [
      ...transaction.statusHistory,
      { status, at: new Date().toISOString(), actorId },
    ],
  }
}

export function MessagingProvider({ children }: { children: ReactNode }) {
  const { blockedMemberIds, toggleBlockedMember } = useTrust()
  const [conversations, setConversations] = useState<Conversation[]>([
    initialConversation,
  ])
  const [activeConversationId, setActiveConversationId] = useState(
    initialConversation.id,
  )

  const updateConversation = (
    conversationId: string,
    updater: (conversation: Conversation) => Conversation,
  ) => {
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === conversationId ? updater(conversation) : conversation,
      ),
    )
  }

  const openConversationForListing = (listing: MarketplaceListing) => {
    const existing = conversations.find((item) => item.listingId === listing.id)
    if (existing) {
      setActiveConversationId(existing.id)
      return
    }

    const id = `xec-conversation-${crypto.randomUUID()}`
    const conversation: Conversation = {
      id,
      organisationId: 'xec',
      participantIds: ['xec-member-alex', listing.authorId],
      participantName: listing.authorName.split(' · ')[0],
      participantId: listing.authorId,
      listingId: listing.id,
      messages: [
        localMessage(
          id,
          `Hi Alex, thanks for your interest in “${listing.title}”. Ask me about it here in this local example conversation.`,
          listing.authorId,
        ),
      ],
      status: 'active',
      reported: false,
      isPrototypeExample: true,
    }
    setConversations((current) => [conversation, ...current])
    setActiveConversationId(id)
  }

  const sendMessage = (conversationId: string, body: string) => {
    const trimmed = body.trim()
    if (!trimmed) return
    updateConversation(conversationId, (conversation) =>
      withMessage(conversation, localMessage(conversationId, trimmed)),
    )
  }

  const expressIntent = (conversationId: string) => {
    updateConversation(conversationId, (conversation) => {
      if (conversation.transaction) return conversation
      const now = new Date().toISOString()
      const transaction: Transaction = {
        id: `xec-transaction-${crypto.randomUUID()}`,
        organisationId: 'xec',
        listingId: conversation.listingId,
        buyerId: 'xec-member-alex',
        sellerId: conversation.participantId,
        status: 'intentExpressed',
        statusHistory: [
          { status: 'intentExpressed', at: now, actorId: 'xec-member-alex' },
        ],
      }
      return withMessage(
        { ...conversation, transaction },
        localMessage(
          conversationId,
          'Purchase intent recorded locally. No payment has been made.',
          'xec-member-alex',
          'transactionStatus',
        ),
      )
    })
  }

  const respondToIntent = (conversationId: string, accepted: boolean) => {
    updateConversation(conversationId, (conversation) => {
      if (conversation.transaction?.status !== 'intentExpressed') return conversation
      const status = accepted ? 'sellerConfirmed' : 'declined'
      const transaction = transition(conversation.transaction, status, conversation.participantId)
      return withMessage(
        { ...conversation, transaction },
        localMessage(
          conversationId,
          accepted
            ? 'Simulated seller confirmation recorded. Choose a public pickup candidate and meeting time.'
            : 'Simulated seller declined this intent. No payment or exchange occurred.',
          conversation.participantId,
          'transactionStatus',
        ),
      )
    })
  }

  const setPickupPoint = (conversationId: string, pickupPointId: string, pointName: string) => {
    updateConversation(conversationId, (conversation) => {
      const transaction = conversation.transaction
      if (!transaction || !['sellerConfirmed', 'coordination', 'readyToMeet'].includes(transaction.status)) {
        return conversation
      }
      let updated: Transaction = { ...transaction, pickupPointId }
      updated = transition(
        updated,
        updated.meetingAt ? 'readyToMeet' : 'coordination',
        'xec-member-alex',
      )
      return withMessage(
        { ...conversation, transaction: updated },
        localMessage(
          conversationId,
          `${pointName} selected as an illustrative public pickup candidate.`,
          'xec-member-alex',
          'pickupPointCard',
          pickupPointId,
        ),
      )
    })
  }

  const setMeetingAt = (conversationId: string, meetingAt: string) => {
    updateConversation(conversationId, (conversation) => {
      const transaction = conversation.transaction
      if (!transaction || !['sellerConfirmed', 'coordination', 'readyToMeet'].includes(transaction.status)) {
        return conversation
      }
      let updated: Transaction = { ...transaction, meetingAt }
      updated = transition(
        updated,
        updated.pickupPointId ? 'readyToMeet' : 'coordination',
        'xec-member-alex',
      )
      return withMessage(
        { ...conversation, transaction: updated },
        localMessage(
          conversationId,
          'Meeting time updated in the mock transaction record.',
          'xec-member-alex',
          'transactionStatus',
        ),
      )
    })
  }

  const completeTransaction = (conversationId: string) => {
    updateConversation(conversationId, (conversation) => {
      const transaction = conversation.transaction
      if (!transaction || transaction.status !== 'readyToMeet') return conversation
      const completed = {
        ...transition(transaction, 'completed', 'xec-member-alex'),
        completedAt: new Date().toISOString(),
      }
      return withMessage(
        { ...conversation, transaction: completed },
        localMessage(
          conversationId,
          'Exchange marked completed in this prototype. Rating is now available.',
          'xec-member-alex',
          'transactionStatus',
        ),
      )
    })
  }

  const cancelTransaction = (conversationId: string) => {
    updateConversation(conversationId, (conversation) => {
      const transaction = conversation.transaction
      if (!transaction || ['completed', 'cancelled', 'declined'].includes(transaction.status)) {
        return conversation
      }
      return withMessage(
        { ...conversation, transaction: transition(transaction, 'cancelled', 'xec-member-alex') },
        localMessage(
          conversationId,
          'Coordination cancelled locally. No payment or exchange occurred.',
          'xec-member-alex',
          'transactionStatus',
        ),
      )
    })
  }

  const submitRating = (
    conversationId: string,
    score: TransactionRating['score'],
    review: string,
  ) => {
    updateConversation(conversationId, (conversation) => {
      const transaction = conversation.transaction
      if (!transaction || transaction.status !== 'completed' || transaction.rating) {
        return conversation
      }
      const rating: TransactionRating = {
        id: `xec-rating-${crypto.randomUUID()}`,
        organisationId: 'xec',
        transactionId: transaction.id,
        raterId: 'xec-member-alex',
        ratedMemberId: conversation.participantId,
        score,
        review: review.trim() || undefined,
      }
      return withMessage(
        { ...conversation, transaction: { ...transaction, rating } },
        localMessage(
          conversationId,
          `A ${score}-star prototype rating was recorded locally.`,
          'xec-member-alex',
          'transactionStatus',
        ),
      )
    })
  }

  const reportConversation = (conversationId: string) => {
    updateConversation(conversationId, (conversation) => ({
      ...conversation,
      reported: true,
    }))
  }

  const toggleBlocked = (conversationId: string) => {
    const conversation = conversations.find((item) => item.id === conversationId)
    if (!conversation) return
    const willBlock = !blockedMemberIds.has(conversation.participantId)
    toggleBlockedMember(conversation.participantId)
    updateConversation(conversationId, (current) => ({
      ...current,
      status: willBlock ? 'blocked' : 'active',
    }))
  }

  return (
    <MessagingContext.Provider
      value={{
        conversations,
        activeConversationId,
        setActiveConversationId,
        openConversationForListing,
        sendMessage,
        expressIntent,
        respondToIntent,
        setPickupPoint,
        setMeetingAt,
        completeTransaction,
        cancelTransaction,
        submitRating,
        reportConversation,
        toggleBlocked,
      }}
    >
      {children}
    </MessagingContext.Provider>
  )
}
