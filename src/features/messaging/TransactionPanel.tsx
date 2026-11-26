import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  xecMeetingSlots,
  xecPickupPointCandidates,
} from '../../data/xec/coordination'
import type { Conversation } from '../../types/messaging'
import { getTransactionStatusLabel } from '../../types/messaging'
import { useMessaging } from './messagingStore'

const dateTimeFormatter = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

type TransactionPanelProps = {
  conversation: Conversation
}

export function TransactionPanel({ conversation }: TransactionPanelProps) {
  const {
    expressIntent,
    respondToIntent,
    setPickupPoint,
    setMeetingAt,
    completeTransaction,
    cancelTransaction,
    submitRating,
  } = useMessaging()
  const [score, setScore] = useState('5')
  const [review, setReview] = useState('')
  const transaction = conversation.transaction

  if (!transaction) {
    return (
      <section className="transaction-panel" aria-labelledby="transaction-title">
        <h2 id="transaction-title">Transaction coordination</h2>
        <p>No exchange has started. Express interest to create a local mock record.</p>
        <button
          className="primary-action"
          type="button"
          disabled={conversation.status === 'blocked'}
          onClick={() => expressIntent(conversation.id)}
        >
          Express purchase intent
        </button>
        <p className="card-note">No payment is requested or processed.</p>
      </section>
    )
  }

  const pickupPoint = xecPickupPointCandidates.find(
    (point) => point.id === transaction.pickupPointId,
  )
  const canCoordinate = conversation.status !== 'blocked' && ['sellerConfirmed', 'coordination', 'readyToMeet'].includes(
    transaction.status,
  )
  const canCancel = !['completed', 'cancelled', 'declined'].includes(transaction.status)

  const handleRating = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    submitRating(
      conversation.id,
      Number(score) as 1 | 2 | 3 | 4 | 5,
      review,
    )
  }

  return (
    <section className="transaction-panel" aria-labelledby="transaction-title">
      <div className="transaction-panel__heading">
        <div>
          <h2 id="transaction-title">Mock transaction record</h2>
          <p>{transaction.id}</p>
        </div>
        <span className={`transaction-status transaction-status--${transaction.status}`} role="status">
          {getTransactionStatusLabel(transaction.status)}
        </span>
      </div>

      <dl className="transaction-facts">
        <div><dt>Buyer</dt><dd>Alex · Prototype member</dd></div>
        <div><dt>Seller/tutor</dt><dd>{conversation.participantName}</dd></div>
        <div>
          <dt>Public pickup</dt>
          <dd>{pickupPoint?.name ?? 'Not selected'}</dd>
        </div>
        <div>
          <dt>Meeting</dt>
          <dd>{transaction.meetingAt ? dateTimeFormatter.format(new Date(transaction.meetingAt)) : 'Not selected'}</dd>
        </div>
      </dl>

      {transaction.status === 'intentExpressed' && (
        <div className="transaction-actions">
          <p>Simulate the other participant’s response for this demonstration:</p>
          <button className="primary-action" type="button" onClick={() => respondToIntent(conversation.id, true)}>
            Simulate seller confirmation
          </button>
          <button className="secondary-action" type="button" onClick={() => respondToIntent(conversation.id, false)}>
            Simulate seller decline
          </button>
        </div>
      )}

      {canCoordinate && (
        <div className="coordination-controls">
          <div>
            <label htmlFor="pickup-point">Public pickup candidate</label>
            <select
              id="pickup-point"
              value={transaction.pickupPointId ?? ''}
              onChange={(event) => {
                const point = xecPickupPointCandidates.find((item) => item.id === event.target.value)
                if (point) setPickupPoint(conversation.id, point.id, point.name)
              }}
            >
              <option value="" disabled>Select a precise public landmark</option>
              {xecPickupPointCandidates.map((point) => (
                <option key={point.id} value={point.id}>{point.name}</option>
              ))}
            </select>
            <p className="field-help">Illustrative candidates; approval and exact landmarks require confirmation.</p>
          </div>
          <div>
            <label htmlFor="meeting-time">Meeting time</label>
            <select
              id="meeting-time"
              value={transaction.meetingAt ?? ''}
              onChange={(event) => setMeetingAt(conversation.id, event.target.value)}
            >
              <option value="" disabled>Select an example meeting time</option>
              {xecMeetingSlots.map((slot) => (
                <option key={slot.value} value={slot.value}>{slot.label}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {transaction.status === 'readyToMeet' && conversation.status !== 'blocked' && (
        <button className="primary-action" type="button" onClick={() => completeTransaction(conversation.id)}>
          Simulate completed exchange
        </button>
      )}

      {canCancel && (
        <button className="text-button" type="button" onClick={() => cancelTransaction(conversation.id)}>
          Cancel coordination
        </button>
      )}

      {transaction.status === 'completed' && !transaction.rating && (
        <form className="rating-form" onSubmit={handleRating}>
          <h3>Rate the completed exchange</h3>
          <label htmlFor="exchange-rating">Rating</label>
          <select id="exchange-rating" value={score} onChange={(event) => setScore(event.target.value)}>
            {[5, 4, 3, 2, 1].map((value) => (
              <option key={value} value={value}>{value} out of 5</option>
            ))}
          </select>
          <label htmlFor="exchange-review">Feedback (optional)</label>
          <textarea
            id="exchange-review"
            rows={3}
            value={review}
            onChange={(event) => setReview(event.target.value)}
            placeholder="Share factual feedback about the example exchange."
          />
          <button className="primary-action" type="submit">Submit local rating</button>
        </form>
      )}

      {transaction.rating && (
        <p className="rating-confirmation" role="status">
          Rating recorded: {transaction.rating.score}/5
          {transaction.rating.review ? ` · ${transaction.rating.review}` : ''}
        </p>
      )}

      <details className="transaction-history">
        <summary>View status history</summary>
        <ol>
          {transaction.statusHistory.map((entry, index) => (
            <li key={`${entry.status}-${entry.at}-${index}`}>
              {getTransactionStatusLabel(entry.status)} · {dateTimeFormatter.format(new Date(entry.at))}
            </li>
          ))}
        </ol>
      </details>
      <p className="card-note">Local simulation only. No funds are held or moved.</p>
    </section>
  )
}
