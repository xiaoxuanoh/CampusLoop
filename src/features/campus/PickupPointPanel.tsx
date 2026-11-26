import { useEffect, useRef } from 'react'
import type { PickupPoint, TransactionStatus } from '../../types/messaging'
import { getTransactionStatusLabel } from '../../types/messaging'

type PickupPointPanelProps = {
  point: PickupPoint
  buildingName: string
  transactionStatus?: TransactionStatus
  canUseInTransaction: boolean
  onUse: () => void
  onClose: () => void
}

export function PickupPointPanel({
  point,
  buildingName,
  transactionStatus,
  canUseInTransaction,
  onUse,
  onClose,
}: PickupPointPanelProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [onClose])

  return (
    <aside className="location-panel pickup-point-panel" aria-labelledby="pickup-panel-title">
      <div className="location-panel__topline">
        <span className="stage-badge">Public candidate</span>
        <button className="text-button" type="button" onClick={onClose}>Close details</button>
      </div>
      <h2 id="pickup-panel-title" ref={headingRef} tabIndex={-1}>{point.name}</h2>
      <p className="location-panel__status">{buildingName} · Illustrative candidate, not approved</p>
      <dl className="location-facts">
        <div><dt>Public landmark</dt><dd>{point.publicLandmark}</dd></div>
        <div><dt>Approval</dt><dd>Exact landmark and approval require confirmation</dd></div>
        <div><dt>Privacy</dt><dd>Public entrance/reception only. No room numbers, private residential locations, or live positions.</dd></div>
        {transactionStatus && <div><dt>Current transaction</dt><dd>{getTransactionStatusLabel(transactionStatus)}</dd></div>}
      </dl>
      <p className="pickup-panel__note">
        This marker represents a precise candidate landmark, not an entire building.
      </p>
      {canUseInTransaction ? (
        <button className="primary-action" type="button" onClick={onUse}>
          Use in current transaction
        </button>
      ) : (
        <>
          <p className="card-note">Start or open a transaction in Messages to select this point during coordination.</p>
          <a className="primary-action" href="#messages">Open Messages</a>
        </>
      )}
    </aside>
  )
}
