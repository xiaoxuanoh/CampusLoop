import { useState } from 'react'
import type { ReactNode } from 'react'
import { xecProfileData } from '../../data/xec/profiles'
import type {
  CommunityReport,
  NewReportInput,
  ReportStatus,
} from '../../types/profile'
import { TrustContext } from './trustStore'

const resolutionNotes: Record<Exclude<ReportStatus, 'submitted'>, string> = {
  underReview: 'The example report is marked under review locally. No real moderator has been contacted.',
  actionTaken: 'Action taken recorded in this local moderation example. No real sanction or external enforcement occurred.',
  dismissed: 'The example report was dismissed in this local demonstration. No real investigation outcome is claimed.',
}

export function TrustProvider({ children }: { children: ReactNode }) {
  const [reports, setReports] = useState(xecProfileData.reports)
  const [blockedMemberIds, setBlockedMemberIds] = useState<Set<string>>(() => new Set())

  const submitReport = (input: NewReportInput) => {
    const timestamp = new Date().toISOString()
    const report: CommunityReport = {
      ...input,
      id: `xec-report-${crypto.randomUUID()}`,
      organisationId: 'xec',
      reporterId: 'xec-member-alex',
      details: input.details?.trim() || undefined,
      status: 'submitted',
      createdAt: timestamp,
      updatedAt: timestamp,
      appealStatus: 'notRequested',
    }
    setReports((current) => [report, ...current])
    return report
  }

  const toggleBlockedMember = (memberId: string) => {
    if (memberId === 'xec-member-alex') return
    setBlockedMemberIds((current) => {
      const next = new Set(current)
      if (next.has(memberId)) next.delete(memberId)
      else next.add(memberId)
      return next
    })
  }

  const reviewReport = (
    reportId: string,
    status: Exclude<ReportStatus, 'submitted'>,
  ) => {
    const timestamp = new Date().toISOString()
    setReports((current) => current.map((report) => report.id === reportId ? {
      ...report,
      status,
      updatedAt: timestamp,
      reviewedAt: timestamp,
      resolutionNote: resolutionNotes[status],
      appealStatus: 'notRequested',
    } : report))
  }

  const requestAppeal = (reportId: string) => {
    const timestamp = new Date().toISOString()
    setReports((current) => current.map((report) => (
      report.id === reportId
      && ['actionTaken', 'dismissed'].includes(report.status)
      && report.appealStatus === 'notRequested'
    ) ? {
      ...report,
      appealStatus: 'requested',
      updatedAt: timestamp,
    } : report))
  }

  const reviewAppeal = (reportId: string) => {
    const timestamp = new Date().toISOString()
    setReports((current) => current.map((report) => (
      report.id === reportId && report.appealStatus === 'requested'
    ) ? {
      ...report,
      appealStatus: 'reviewed',
      updatedAt: timestamp,
      reviewedAt: timestamp,
      resolutionNote: `${report.resolutionNote ?? ''} Appeal review recorded locally; the example outcome is unchanged.`,
    } : report))
  }

  return (
    <TrustContext.Provider value={{
      members: xecProfileData.members,
      exchanges: xecProfileData.exchanges,
      reviews: xecProfileData.reviews,
      reports,
      blockedMemberIds,
      submitReport,
      toggleBlockedMember,
      reviewReport,
      requestAppeal,
      reviewAppeal,
    }}>
      {children}
    </TrustContext.Provider>
  )
}
