import { useEffect, useRef, useState } from 'react'
import type { FormEvent, PointerEvent } from 'react'
import type { PollChoice, PollView } from '../../types/poll'
import { ReportForm } from '../profile/ReportForm'
import { getParticipationTier, isPollClosed } from './pollRules'

const closingFormatter = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

type PollCardProps = {
  poll: PollView
  currentTime: Date
  onOpenOptions?: () => void
  onVote: (choice: PollChoice) => boolean
  onComment: (body: string) => boolean
  onSave: () => void
  onShare: () => void
}

export function PollCard({
  poll,
  currentTime,
  onOpenOptions,
  onVote,
  onComment,
  onSave,
  onShare,
}: PollCardProps) {
  const [confirmation, setConfirmation] = useState('')
  const [comment, setComment] = useState('')
  const [commentError, setCommentError] = useState('')
  const [showFront, setShowFront] = useState(false)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [unlockedBorder, setUnlockedBorder] = useState(false)
  const card = useRef<HTMLDivElement>(null)
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null)
  const closed = isPollClosed(poll, currentTime)
  const voteDisabled = closed || poll.viewerVote !== null
  const tier = getParticipationTier(poll.totalVotes, poll.voteGoal)
  const prompt = poll.kind === 'do' ? 'Should I do this?' : 'Should I get this?'

  useEffect(() => {
    const element = card.current
    if (!element) return

    let previousTime = 0
    let moved = 0
    let flipped = false
    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      event.preventDefault()
      if (event.timeStamp - previousTime > 180) {
        moved = 0
        flipped = false
      }
      previousTime = event.timeStamp
      moved += event.deltaX * (event.deltaMode === 1 ? 16 : 1)
      if (!flipped && Math.abs(moved) >= 55) {
        flipped = true
        setShowFront((current) => !current)
      }
    }
    element.addEventListener('wheel', handleWheel, { passive: false })
    return () => element.removeEventListener('wheel', handleWheel)
  }, [])

  const startSwipe = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !event.isPrimary || (event.target instanceof Element && event.target.closest('button, a'))) return
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const finishSwipe = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointer.current
    if (!start || start.id !== event.pointerId) return
    pointer.current = null
    const x = Math.abs(event.clientX - start.x)
    const y = Math.abs(event.clientY - start.y)
    if (x >= 55 && x > y * 1.4) setShowFront((current) => !current)
  }

  const vote = (choice: PollChoice) => {
    if (!onVote(choice)) return
    const total = poll.totalVotes + 1
    const unlocked = tier !== getParticipationTier(total, poll.voteGoal)
    setUnlockedBorder(unlocked)
    setConfirmation([
      `Your ${choice === 'yes' ? 'Yes' : 'No'} vote was added locally.`,
      total === poll.voteGoal ? 'Vote goal reached.' : '',
      unlocked ? 'New border unlocked.' : '',
    ].filter(Boolean).join(' '))
  }

  const submitComment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!comment.trim()) {
      setCommentError('Write a comment before adding it.')
      return
    }
    if (!onComment(comment)) return
    setComment('')
    setCommentError('')
  }

  return (
    <article
      id={poll.id}
      className={onOpenOptions ? 'poll-item poll-item--board' : 'poll-item'}
      data-poll-id={poll.id}
      data-poll-status={closed ? 'closed' : 'open'}
      aria-label={poll.itemTitle}
      tabIndex={-1}
    >
      <div className="decision-card-controls">
        <span className={`activity-status ${closed ? 'activity-status--cancelled' : 'activity-status--upcoming'}`}>
          {closed ? 'Closed' : 'Open'}
        </span>
        <button className="secondary-action" type="button" aria-controls={`${poll.id}-card`} onClick={() => setShowFront((current) => !current)}>
          {showFront ? 'Flip to results' : 'Flip card'}
        </button>
      </div>

      <div
        ref={card}
        id={`${poll.id}-card`}
        className="decision-card"
        data-tier={tier}
        data-unlocked={unlockedBorder || undefined}
        data-face={showFront ? 'front' : 'back'}
        onPointerDown={startSwipe}
        onPointerUp={finishSwipe}
        onPointerCancel={() => { pointer.current = null }}
        onLostPointerCapture={() => { pointer.current = null }}
      >
        <div key={showFront ? 'front' : 'back'} className={`decision-card__face decision-card__face--${showFront ? 'front' : 'back'}`}>
          {showFront ? (
            <>
              <div className="decision-card__art" data-kind={poll.kind}>
                {poll.imageAsset && <img src={poll.imageAsset} alt={poll.imageAlt ?? ''} draggable={false} />}
              </div>
              <div className="decision-card__copy">
                <h2>{poll.itemTitle}</h2>
                {poll.price !== undefined && <p className="poll-item__price">¥{poll.price.toFixed(2)}</p>}
                {poll.description && <p className="decision-card__description">{poll.description}</p>}
                <p className="decision-card__reason"><strong>Why:</strong> {poll.explanation}</p>
                <button
                  className="text-button decision-card__more"
                  type="button"
                  aria-expanded={detailsOpen}
                  aria-controls={`${poll.id}-details`}
                  onClick={() => setDetailsOpen((current) => !current)}
                >{detailsOpen ? 'Hide full details' : 'Read more'}</button>
              </div>
              <div className="poll-vote-actions" role="group" aria-label={`Vote on ${poll.itemTitle}`}>
                {poll.options.map((choice) => (
                  <button
                    key={choice}
                    className={choice === 'yes' ? 'primary-action' : 'secondary-action'}
                    type="button"
                    disabled={voteDisabled}
                    onClick={() => vote(choice)}
                  >{choice === 'yes' ? 'Yes' : 'No'}</button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="decision-card__question">
                <p>{prompt}</p>
                <h2>{poll.itemTitle}</h2>
              </div>
              <div className="decision-card__results">
                <div className="decision-card__tally">
                  <span>Yes <strong>{poll.yesVotes}</strong></span>
                  <span>No <strong>{poll.noVotes}</strong></span>
                </div>
                <div className="poll-result" aria-hidden="true">
                  <span style={{ width: `${poll.yesPercentage}%` }} />
                  <span style={{ width: `${poll.noPercentage}%` }} />
                </div>
                <p>{poll.totalVotes} of {poll.voteGoal} total votes</p>
                {poll.totalVotes >= poll.voteGoal && <strong className="decision-card__goal">Vote goal reached</strong>}
              </div>
              <p className="decision-card__hint"><span aria-hidden="true">↔</span> Swipe to flip</p>
            </>
          )}
        </div>
      </div>

      <section id={`${poll.id}-details`} className="decision-card__details" hidden={!detailsOpen} aria-label="Full proposal">
        <h3>{poll.itemTitle}</h3>
        {poll.description && <p>{poll.description}</p>}
        <p><strong>Why:</strong> {poll.explanation}</p>
      </section>
      {confirmation && <p className="poll-confirmation" role="status">{confirmation}</p>}
      {poll.viewerVote && !confirmation && (
        <p className="poll-confirmation">Your local vote: {poll.viewerVote === 'yes' ? 'Yes' : 'No'}.</p>
      )}

      {onOpenOptions ? (
        <button
          id={`${poll.id}-options`}
          className="text-button decision-card-options"
          type="button"
          aria-label={`Comments and options for ${poll.itemTitle} (${poll.comments.length} comments)`}
          onClick={onOpenOptions}
        >Comments and options ({poll.comments.length})</button>
      ) : (
        <>
          <p className="poll-item__creator"><a href={`#profile?member=${poll.creatorId}`}>{poll.creatorName}</a></p>
          <p className="poll-item__closing">
            {closed ? 'Closed' : 'Closes'} <time dateTime={poll.closesAt}>{closingFormatter.format(new Date(poll.closesAt))}</time>
          </p>
          <div className="poll-secondary-actions">
            <button className="secondary-action" type="button" aria-pressed={poll.isSaved} onClick={onSave}>
              {poll.isSaved ? 'Saved · Remove from saved' : 'Save poll'}
            </button>
            <button className="text-button" type="button" onClick={onShare}>Share within community</button>
          </div>
          {poll.creatorId !== 'xec-member-alex' && (
            <ReportForm targetType="poll" targetId={poll.id} targetLabel={poll.itemTitle} />
          )}

          <details className="poll-comments">
            <summary>Comments ({poll.comments.length})</summary>
            {poll.comments.length > 0 ? (
              <ul>
                {poll.comments.map((item) => (
                  <li key={item.id}>
                    <strong><a href={`#profile?member=${item.authorId}`}>{item.authorName}</a></strong>
                    <p>{item.body}</p>
                    {item.authorId !== 'xec-member-alex' && (
                      <ReportForm targetType="comment" targetId={item.id} targetLabel={`Comment by ${item.authorName}`} />
                    )}
                  </li>
                ))}
              </ul>
            ) : <p>No comments yet. Add useful, respectful advice.</p>}
            <form onSubmit={submitComment} noValidate>
              <label htmlFor={`${poll.id}-comment`}>Add a local community comment</label>
              <textarea
                id={`${poll.id}-comment`}
                value={comment}
                maxLength={500}
                onChange={(event) => {
                  setComment(event.target.value)
                  setCommentError('')
                }}
                aria-invalid={Boolean(commentError)}
                aria-describedby={`${poll.id}-comment-error`}
                placeholder="Share reasoning, not personal or payment details"
              />
              {commentError && <p className="field-error" id={`${poll.id}-comment-error`} role="alert">{commentError}</p>}
              <button className="secondary-action" type="submit">Add comment</button>
            </form>
          </details>
        </>
      )}
    </article>
  )
}
