import { useEffect, useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { reportReasons } from '../../types/profile'
import type { ReportReason, ReportTargetType } from '../../types/profile'
import { useTrust } from './trustStore'

type ReportFormProps = {
  targetType: ReportTargetType
  targetId: string
  targetLabel: string
  alreadyReported?: boolean
  onSubmitted?: () => void
}

export function ReportForm({
  targetType,
  targetId,
  targetLabel,
  alreadyReported = false,
  onSubmitted,
}: ReportFormProps) {
  const { submitReport } = useTrust()
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [reason, setReason] = useState<ReportReason>('other')
  const [details, setDetails] = useState('')
  const triggerRef = useRef<HTMLButtonElement>(null)
  const reasonRef = useRef<HTMLSelectElement>(null)
  const id = useId()

  useEffect(() => {
    if (open) reasonRef.current?.focus()
  }, [open])

  if (submitted || alreadyReported) {
    return (
      <p className="report-acknowledgement" role="status">
        Report retained privately in this local prototype. No real moderator or response time is implied.
      </p>
    )
  }

  if (!open) {
    return (
      <button ref={triggerRef} className="text-button" type="button" onClick={() => setOpen(true)}>
        Report {targetType === 'marketplaceListing' ? 'listing' : targetType}
      </button>
    )
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    submitReport({ targetType, targetId, targetLabel, reason, details })
    setSubmitted(true)
    setOpen(false)
    onSubmitted?.()
  }

  const cancel = () => {
    setOpen(false)
    requestAnimationFrame(() => triggerRef.current?.focus())
  }

  return (
    <form className="report-form" onSubmit={handleSubmit}>
      <h3>Report {targetLabel}</h3>
      <label htmlFor={`${id}-reason`}>Reason</label>
      <select
        ref={reasonRef}
        id={`${id}-reason`}
        value={reason}
        onChange={(event) => setReason(event.target.value as ReportReason)}
      >
        {reportReasons.map((item) => (
          <option key={item.id} value={item.id}>{item.label}</option>
        ))}
      </select>
      <label htmlFor={`${id}-details`}>Optional details</label>
      <textarea
        id={`${id}-details`}
        value={details}
        maxLength={500}
        rows={3}
        onChange={(event) => setDetails(event.target.value)}
        placeholder="Describe the example concern without sensitive personal information."
      />
      <p className="field-help">
        Private local example only. Do not enter passwords, payment details, private addresses, or real sensitive reports.
      </p>
      <div className="report-form__actions">
        <button className="primary-action" type="submit">Submit local report</button>
        <button className="secondary-action" type="button" onClick={cancel}>Cancel</button>
      </div>
    </form>
  )
}
