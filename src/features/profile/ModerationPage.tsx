import { getReportReasonLabel, getReportStatusLabel } from '../../types/profile'
import type { CommunityReport, ReportStatus } from '../../types/profile'
import { useMarketplace } from '../marketplace/marketplaceStore'
import { usePolls } from '../polls/pollStore'
import { useTrust } from './trustStore'

const dateTimeFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

function reportLink(report: CommunityReport) {
  if (report.targetType === 'member') return `#profile?member=${report.targetId}`
  if (report.targetType === 'marketplaceListing') return `#market?listing=${report.targetId}`
  if (report.targetType === 'poll') return `#polls?poll=${report.targetId}`
  if (report.targetType === 'conversation') return '#messages'
  return null
}

export function ModerationPage() {
  const { reports, reviewReport, requestAppeal, reviewAppeal } = useTrust()
  const { setModerationStatus: setListingModerationStatus } = useMarketplace()
  const { setModerationStatus: setPollModerationStatus } = usePolls()

  const applyReview = (
    report: CommunityReport,
    status: Exclude<ReportStatus, 'submitted'>,
  ) => {
    reviewReport(report.id, status)
    const moderationStatus = status === 'actionTaken' ? 'removed' : status === 'underReview' ? 'underReview' : 'visible'
    if (report.targetType === 'marketplaceListing') {
      setListingModerationStatus(report.targetId, moderationStatus)
    }
    if (report.targetType === 'poll') {
      setPollModerationStatus(report.targetId, moderationStatus)
    }
  }

  return (
    <div className="moderation-page">
      <header className="market-heading">
        <div>
          <p className="eyebrow">Trust and safety · Small local demonstration</p>
          <h1>Moderation example</h1>
          <p>Review private example reports, record an outcome, and demonstrate the appeal/review concept.</p>
        </div>
        <a className="back-button" href="#profile">Back to Profile</a>
      </header>

      <p className="activity-prototype-note">
        This screen is an openly accessible prototype demonstration, not a protected moderator portal.
        Member, moderator, and organisation-administrator labels are fictional roles with no real permissions.
        No investigation, enforcement, response-time promise, or emergency support exists.
      </p>

      <section className="moderation-principles" aria-labelledby="moderation-principles-title">
        <h2 id="moderation-principles-title">Layered trust, not verification alone</h2>
        <p>
          Review target context and reported behaviour alongside example ratings, transaction records, reports,
          blocking, and community rules. Outcomes here affect only labelled local content state where supported.
        </p>
      </section>

      <div className="moderation-list" aria-label="Private local example reports">
        {reports.map((report) => {
          const link = reportLink(report)
          const resolved = report.status === 'actionTaken' || report.status === 'dismissed'
          return (
            <article className="moderation-card" key={report.id} data-report-id={report.id}>
              <div className="moderation-card__heading">
                <div>
                  <p className="card-kicker">{report.targetType === 'marketplaceListing' ? 'marketplace listing' : report.targetType} · {report.id}</p>
                  <h2>{link ? <a href={link}>{report.targetLabel}</a> : report.targetLabel}</h2>
                </div>
                <span className={`moderation-status moderation-status--${report.status}`} role="status">{getReportStatusLabel(report.status)}</span>
              </div>
              <dl className="moderation-facts">
                <div><dt>Reason</dt><dd>{getReportReasonLabel(report.reason)}</dd></div>
                <div><dt>Reporter</dt><dd>Alex · Example reporter</dd></div>
                <div><dt>Submitted</dt><dd>{dateTimeFormatter.format(new Date(report.createdAt))}</dd></div>
                <div><dt>Appeal</dt><dd>{report.appealStatus === 'notRequested' ? 'Not requested' : report.appealStatus === 'requested' ? 'Review requested' : 'Review completed'}</dd></div>
              </dl>
              <p>{report.details || 'No optional details supplied.'}</p>
              {report.resolutionNote && <p className="moderation-resolution">{report.resolutionNote}</p>}

              {!resolved && (
                <div className="moderation-actions" aria-label={`Review ${report.targetLabel}`}>
                  <button
                    className="secondary-action"
                    type="button"
                    disabled={report.status === 'underReview'}
                    onClick={() => applyReview(report, 'underReview')}
                  >
                    Keep under review
                  </button>
                  <button className="primary-action" type="button" onClick={() => applyReview(report, 'actionTaken')}>
                    Record action taken
                  </button>
                  <button className="text-button" type="button" onClick={() => applyReview(report, 'dismissed')}>
                    Dismiss example report
                  </button>
                </div>
              )}

              {resolved && report.appealStatus === 'notRequested' && (
                <button className="secondary-action" type="button" onClick={() => requestAppeal(report.id)}>
                  Simulate appeal request
                </button>
              )}
              {report.appealStatus === 'requested' && (
                <button className="primary-action" type="button" onClick={() => reviewAppeal(report.id)}>
                  Mark appeal reviewed
                </button>
              )}
              {report.appealStatus === 'reviewed' && (
                <p className="report-acknowledgement" role="status">Appeal review recorded locally. No real appeal administration exists.</p>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
