import { createContext, useContext } from 'react'
import type {
  CommunityReport,
  MemberProfile,
  NewReportInput,
  ProfileExchange,
  ProfileReview,
  ReportStatus,
} from '../../types/profile'

export type TrustContextValue = {
  members: MemberProfile[]
  exchanges: ProfileExchange[]
  reviews: ProfileReview[]
  reports: CommunityReport[]
  blockedMemberIds: Set<string>
  submitReport: (input: NewReportInput) => CommunityReport
  toggleBlockedMember: (memberId: string) => void
  reviewReport: (reportId: string, status: Exclude<ReportStatus, 'submitted'>) => void
  requestAppeal: (reportId: string) => void
  reviewAppeal: (reportId: string) => void
}

export const TrustContext = createContext<TrustContextValue | null>(null)

export function useTrust() {
  const context = useContext(TrustContext)
  if (!context) throw new Error('useTrust must be used inside TrustProvider')
  return context
}
