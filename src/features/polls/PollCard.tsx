import { useState } from 'react'
import type { FormEvent } from 'react'
import type { PollChoice, PollView } from '../../types/poll'
import { ReportForm } from '../profile/ReportForm'
import { isPollClosed } from './pollRules'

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
  focused: boolean
  currentTime: Date
  onVote: (choice: PollChoice) => boolean
  onComment: (body: string) => boolean
  onSave: () => void
  onShare: () => void
}

export function PollCard({
  poll,
  focused,
  currentTime,
  onVote,
  onComment,
  onSave,
  onShare,
}: PollCardProps) {
  const [confirmation, setConfirmation] = useState('')
  const [comment, setComment] = useState('')
  const [commentError, setCommentError] = useState('')
  const closed = isPollClosed(poll, currentTime)
  const voteDisabled = closed || poll.viewerVote !== null

  const vote = (choice: PollChoice) => {
    if (!onVote(choice)) return
    setConfirmation(`Your ${choice === 'buy' ? 'Buy' : 'Skip'} vote was added locally. One vote per member; no real community total changed.`)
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
      className={`poll-item ${focused ? 'poll-item--focused' : ''}`}
      data-poll-id={poll.id}
      data-poll-status={closed ? 'closed' : 'open'}
      aria-labelledby={`${poll.id}-title`}
      tabIndex={-1}
    >
      <div className="poll-item__topline">
        <span className="card-kicker">Buy or Skip? · Community advice</span>
        <span className={`activity-status ${closed ? 'activity-status--cancelled' : 'activity-status--upcoming'}`}>
          {closed ? 'Closed' : 'Open'}
        </span>
      </div>
      <h2 id={`${poll.id}-title`}>{poll.itemTitle}</h2>
      <p className="poll-item__creator"><a href={`#profile?member=${poll.creatorId}`}>{poll.creatorName}</a> · Local example community</p>
      {poll.imageAsset && <img className="poll-item__image" src={poll.imageAsset} alt={poll.imageAlt ?? ''} />}
      <p className="poll-item__price">¥{poll.price.toFixed(2)} <span>CNY · Advice only, no payment</span></p>
      <p className="poll-item__explanation">{poll.explanation}</p>
      <p className="poll-item__closing">
        {closed ? 'Closed' : 'Closes'} <time dateTime={poll.closesAt}>{closingFormatter.format(new Date(poll.closesAt))}</time>
      </p>

      <div className="poll-vote-actions" role="group" aria-label={`Vote on ${poll.itemTitle}`}>
        {poll.options.map((choice) => (
          <button
            key={choice}
            className={choice === 'buy' ? 'primary-action' : 'secondary-action'}
            type="button"
            disabled={voteDisabled}
            onClick={() => vote(choice)}
          >
            {closed ? `${choice === 'buy' ? 'Buy' : 'Skip'} · Voting closed` : `Vote ${choice === 'buy' ? 'Buy' : 'Skip'}`}
          </button>
        ))}
      </div>
      {confirmation && <p className="poll-confirmation" role="status">{confirmation}</p>}
      {poll.viewerVote && !confirmation && (
        <p className="poll-confirmation">Your local vote: {poll.viewerVote === 'buy' ? 'Buy' : 'Skip'}. Duplicate votes are prevented.</p>
      )}

      <div className="poll-results" aria-label="Text poll results">
        <div>
          <span>Buy · <strong key={`buy-${poll.buyVotes}`} className="poll-vote-count">{poll.buyVotes}</strong> votes</span>
          <strong>{poll.buyPercentage}%</strong>
        </div>
        <div>
          <span>Skip · <strong key={`skip-${poll.skipVotes}`} className="poll-vote-count">{poll.skipVotes}</strong> votes</span>
          <strong>{poll.skipPercentage}%</strong>
        </div>
        <p>{poll.totalVotes === 0 ? 'No votes yet. Results start at zero.' : `${poll.totalVotes} total votes · ${poll.buyPercentage === poll.skipPercentage ? 'Tied result' : poll.buyVotes > poll.skipVotes ? 'Buy leads' : 'Skip leads'}`}</p>
      </div>
      <div className="poll-result" aria-hidden="true">
        <span style={{ width: `${poll.buyPercentage}%` }} />
        <span style={{ width: `${poll.skipPercentage}%` }} />
      </div>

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
        ) : <p>No comments yet. Add useful, respectful purchase advice.</p>}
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
    </article>
  )
}
