export type PickupPoint = {
  id: string
  organisationId: 'xec'
  buildingId: string
  name: string
  publicLandmark: string
  position: [number, number, number]
  approvalStatus: 'illustrativeCandidate'
}

export type TransactionStatus =
  | 'intentExpressed'
  | 'sellerConfirmed'
  | 'coordination'
  | 'readyToMeet'
  | 'completed'
  | 'cancelled'
  | 'declined'

export type TransactionRating = {
  id: string
  organisationId: 'xec'
  transactionId: string
  raterId: 'xec-member-alex'
  ratedMemberId: string
  score: 1 | 2 | 3 | 4 | 5
  review?: string
}

export type Transaction = {
  id: string
  organisationId: 'xec'
  listingId: string
  buyerId: 'xec-member-alex'
  sellerId: string
  pickupPointId?: string
  meetingAt?: string
  status: TransactionStatus
  statusHistory: Array<{
    status: TransactionStatus
    at: string
    actorId: string
  }>
  completedAt?: string
  rating?: TransactionRating
}

export type Message = {
  id: string
  organisationId: 'xec'
  senderId: 'xec-member-alex' | string
  kind: 'text' | 'pickupPointCard' | 'transactionStatus'
  body: string
  pickupPointId?: string
  sentAt: string
  status: 'localExample' | 'locallyAdded'
}

export type Conversation = {
  id: string
  organisationId: 'xec'
  participantIds: ['xec-member-alex', string]
  participantName: string
  participantId: string
  listingId: string
  messages: Message[]
  lastMessageAt?: string
  transaction?: Transaction
  status: 'active' | 'blocked'
  reported: boolean
  isPrototypeExample: boolean
}

export function getTransactionStatusLabel(status: TransactionStatus) {
  const labels: Record<TransactionStatus, string> = {
    intentExpressed: 'Intent expressed',
    sellerConfirmed: 'Seller confirmed',
    coordination: 'Coordination needed',
    readyToMeet: 'Ready to meet',
    completed: 'Completed',
    cancelled: 'Cancelled',
    declined: 'Declined',
  }
  return labels[status]
}
