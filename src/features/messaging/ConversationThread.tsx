import { useState } from 'react'
import type { FormEvent } from 'react'
import { xecPickupPointCandidates } from '../../data/xec/coordination'
import type { MarketplaceListing } from '../../types/marketplace'
import type { Conversation } from '../../types/messaging'
import { ReportForm } from '../profile/ReportForm'
import { useTrust } from '../profile/trustStore'
import { TransactionPanel } from './TransactionPanel'
import { useMessaging } from './messagingStore'

const timeFormatter = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
})

type ConversationThreadProps = {
  conversation: Conversation
  listing: MarketplaceListing
}

export function ConversationThread({ conversation, listing }: ConversationThreadProps) {
  const {
    sendMessage,
    reportConversation,
    toggleBlocked,
  } = useMessaging()
  const { blockedMemberIds } = useTrust()
  const [draft, setDraft] = useState('')
  const blocked = blockedMemberIds.has(conversation.participantId)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!draft.trim() || blocked) return
    sendMessage(conversation.id, draft)
    setDraft('')
  }

  return (
    <section className="conversation-thread" aria-labelledby="conversation-title">
      <header className="conversation-header">
        <div>
          <p className="card-kicker">Local example conversation</p>
          <h2 id="conversation-title"><a href={`#profile?member=${conversation.participantId}`}>{conversation.participantName}</a></h2>
          <p>{listing.title}</p>
        </div>
        <div className="conversation-safety-actions">
          <ReportForm
            key={conversation.id}
            targetType="conversation"
            targetId={conversation.id}
            targetLabel={`Conversation with ${conversation.participantName}`}
            alreadyReported={conversation.reported}
            onSubmitted={() => reportConversation(conversation.id)}
          />
          <button className="text-button" type="button" onClick={() => toggleBlocked(conversation.id)}>
            {blocked ? 'Unblock in preview' : 'Block in preview'}
          </button>
        </div>
      </header>

      <a className="conversation-listing-context" href={`#market?listing=${listing.id}`}>
        <span>Listing context</span>
        <strong>{listing.title}</strong>
        <small>Return to listing</small>
      </a>

      <ol className="message-list" aria-label="Local messages">
        {conversation.messages.map((message) => {
          const pickupPoint = xecPickupPointCandidates.find(
            (point) => point.id === message.pickupPointId,
          )
          const own = message.senderId === 'xec-member-alex'
          const system = message.kind === 'transactionStatus'
          return (
            <li
              key={message.id}
              className={`${own ? 'message--own' : 'message--other'} ${system ? 'message--system' : ''}`}
            >
              <span className="message-sender">
                {system ? 'Prototype update' : own ? 'You' : conversation.participantName}
              </span>
              {message.kind === 'pickupPointCard' && pickupPoint ? (
                <a className="message-location-card" href={`#campus?pickup=${pickupPoint.id}`}>
                  <strong>{pickupPoint.name}</strong>
                  <span>{pickupPoint.publicLandmark}</span>
                  <small>Candidate · Requires confirmation · View Campus</small>
                </a>
              ) : (
                <p>{message.body}</p>
              )}
              <time dateTime={message.sentAt}>{timeFormatter.format(new Date(message.sentAt))}</time>
            </li>
          )
        })}
      </ol>

      <TransactionPanel conversation={{ ...conversation, status: blocked ? 'blocked' : 'active' }} />

      <form className="message-composer" onSubmit={handleSubmit}>
        <label htmlFor="message-draft">Add a local message</label>
        <textarea
          id="message-draft"
          rows={3}
          value={draft}
          disabled={blocked}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={blocked ? 'Unblock to use the local composer' : 'Discuss the listing without sharing personal contact details.'}
        />
        <button className="primary-action" type="submit" disabled={blocked || !draft.trim()}>
          Add to conversation
        </button>
        <p className="card-note">
          No real message is delivered. Reporting and blocking affect this local preview only.
        </p>
      </form>
    </section>
  )
}
