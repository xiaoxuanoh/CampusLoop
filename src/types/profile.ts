import type { MemberType } from './member'

export type MemberRole = 'member' | 'moderator' | 'organisationAdmin'

export type MemberProfile = {
  id: string
  organisationId: 'xec'
  displayName: string
  memberType: MemberType
  role: MemberRole
  verificationStatus: 'prototypeVerified'
  bio: string
  joinedAt: string
}

export type ProfileExchange = {
  id: string
  organisationId: 'xec'
  memberId: string
  otherMemberId: string
  listingId: string
  completedAt: string
  pickupPointId?: string
}

export type ProfileReview = {
  id: string
  organisationId: 'xec'
  transactionId: string
  raterId: string
  ratedMemberId: string
  score: 1 | 2 | 3 | 4 | 5
  review: string
  createdAt: string
}

export const reportReasons = [
  { id: 'prohibitedService', label: 'Prohibited service or item' },
  { id: 'academicIntegrity', label: 'Academic-integrity concern' },
  { id: 'copyright', label: 'Copyright or permission concern' },
  { id: 'fraud', label: 'Fraud or misleading behaviour' },
  { id: 'harassment', label: 'Harassment or unwanted contact' },
  { id: 'foodPolicy', label: 'Food-policy concern' },
  { id: 'privacy', label: 'Privacy concern' },
  { id: 'other', label: 'Other community concern' },
] as const

export type ReportReason = (typeof reportReasons)[number]['id']
export type ReportTargetType = 'member' | 'marketplaceListing' | 'poll' | 'comment' | 'conversation'
export type ReportStatus = 'submitted' | 'underReview' | 'actionTaken' | 'dismissed'
export type AppealStatus = 'notRequested' | 'requested' | 'reviewed'

export type CommunityReport = {
  id: string
  organisationId: 'xec'
  reporterId: 'xec-member-alex'
  targetType: ReportTargetType
  targetId: string
  targetLabel: string
  reason: ReportReason
  details?: string
  status: ReportStatus
  createdAt: string
  updatedAt: string
  resolutionNote?: string
  reviewedAt?: string
  appealStatus: AppealStatus
}

export type NewReportInput = Pick<
  CommunityReport,
  'targetType' | 'targetId' | 'targetLabel' | 'reason' | 'details'
>

export function getMemberRoleLabel(role: MemberRole) {
  const labels: Record<MemberRole, string> = {
    member: 'Community member',
    moderator: 'Moderator example',
    organisationAdmin: 'Organisation administrator example',
  }
  return labels[role]
}

export function getReportReasonLabel(reason: ReportReason) {
  return reportReasons.find((item) => item.id === reason)?.label ?? reason
}

export function getReportStatusLabel(status: ReportStatus) {
  const labels: Record<ReportStatus, string> = {
    submitted: 'Submitted',
    underReview: 'Under review',
    actionTaken: 'Action taken',
    dismissed: 'Dismissed',
  }
  return labels[status]
}
