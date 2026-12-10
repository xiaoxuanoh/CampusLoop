import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { NewPollInput, PollKind, PollView } from '../../types/poll'
import { PollCard } from './PollCard'
import { isPollClosed } from './pollRules'
import { usePolls } from './pollStore'
import { validatePoll } from './pollValidation'
import type { PollErrors, PollField, PollFormInput } from './pollValidation'

const emptyForm: PollFormInput = {
  itemTitle: '',
  kind: 'get',
  voteGoal: '',
  price: '',
  description: '',
  explanation: '',
  closesAt: '',
  imageAlt: '',
  imageSelected: false,
}

const fieldIds: Record<PollField, string> = {
  itemTitle: 'poll-item-title',
  price: 'poll-price',
  voteGoal: 'poll-vote-goal',
  explanation: 'poll-explanation',
  closesAt: 'poll-closing',
  imageAlt: 'poll-image-alt',
}

function requestedPollId() {
  return new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('poll')
}

function readImage(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.addEventListener('load', () => resolve(String(reader.result)))
    reader.addEventListener('error', () => reject(new Error('The local image could not be read.')))
    reader.readAsDataURL(file)
  })
}

const closingFormatter = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

type PollScreen = { type: 'browse' } | { type: 'create' } | { type: 'detail'; pollId: string }

function pollScreen(pollId: string | null): PollScreen {
  return pollId ? { type: 'detail', pollId } : { type: 'browse' }
}

export function PollsPage({ embedded = false, initialPollId = null }: {
  embedded?: boolean
  initialPollId?: string | null
}) {
  const { polls, createPoll, voteOnPoll, addComment, toggleSaved } = usePolls()
  const [form, setForm] = useState<PollFormInput>({ ...emptyForm })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [errors, setErrors] = useState<PollErrors>({})
  const [imageError, setImageError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [preview, setPreview] = useState<NewPollInput | null>(null)
  const [filter, setFilter] = useState<'all' | 'open' | 'closed' | 'saved'>('all')
  const [notice, setNotice] = useState('')
  const [currentTime, setCurrentTime] = useState(() => new Date())
  const [screen, setScreen] = useState(() => pollScreen(embedded ? initialPollId : requestedPollId()))
  const selectedPoll = screen.type === 'detail'
    ? polls.find((poll) => poll.id === screen.pollId && poll.moderationStatus !== 'removed')
    : undefined
  const formRef = useRef<HTMLFormElement>(null)
  const returnToPoll = useRef<string | null>(null)
  const visiblePolls = polls.filter((poll) => {
    if (poll.moderationStatus === 'removed') return false
    if (filter === 'saved') return poll.isSaved
    if (filter === 'open') return !isPollClosed(poll, currentTime)
    if (filter === 'closed') return isPollClosed(poll, currentTime)
    return true
  })

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentTime(new Date()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (embedded) return
    const handleHashChange = () => setScreen(pollScreen(requestedPollId()))
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [embedded])

  useEffect(() => {
    if (screen.type === 'browse') return
    const id = screen.type === 'create' ? fieldIds.itemTitle : screen.pollId
    const frame = requestAnimationFrame(() => {
      const element = document.getElementById(id)
      const scroller = element?.closest('.should-i-window__body')
      const target = screen.type === 'detail' ? element?.querySelector('button') : element
      if (scroller) scroller.scrollTop = 0
      target?.focus({ preventScroll: Boolean(scroller) })
    })
    return () => cancelAnimationFrame(frame)
  }, [screen])

  const browse = () => {
    const pollId = returnToPoll.current
    returnToPoll.current = null
    setScreen({ type: 'browse' })
    setNotice('')
    if (!embedded) window.history.replaceState(null, '', '#polls')
    requestAnimationFrame(() => {
      const trigger = pollId && document.getElementById(`${pollId}-options`)
      if (trigger) {
        trigger.scrollIntoView({ block: 'nearest', behavior: 'instant' })
        trigger.focus({ preventScroll: true })
      } else {
        document.getElementById('poll-collection-title')?.focus()
      }
    })
  }

  const openPoll = (pollId: string) => {
    setScreen({ type: 'detail', pollId })
    setNotice('')
    if (!embedded) window.history.replaceState(null, '', `#polls?poll=${pollId}`)
  }

  const updateField = (field: keyof PollFormInput, value: string | boolean) => {
    setForm((current) => ({ ...current, [field]: value }))
    if (field !== 'imageSelected') setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const clearForm = () => {
    setForm({ ...emptyForm })
    setImageFile(null)
    setErrors({})
    setImageError('')
    setPreview(null)
    formRef.current?.reset()
    setNotice('Poll form cleared. Nothing was published.')
  }

  const editPreview = () => {
    setPreview(null)
    setNotice('Editing the poll draft. Nothing was published.')
    requestAnimationFrame(() => document.getElementById(fieldIds.itemTitle)?.focus())
  }

  const publishPreview = () => {
    if (!preview) return
    const validationErrors = validatePoll(form)
    if (Object.keys(validationErrors).length > 0) {
      setPreview(null)
      setErrors(validationErrors)
      setNotice('Review the poll fields. Nothing was published.')
      const firstField = (Object.keys(fieldIds) as PollField[]).find((field) => validationErrors[field])
      if (firstField) requestAnimationFrame(() => document.getElementById(fieldIds[firstField])?.focus())
      return
    }
    const poll = createPoll(preview)
    setForm({ ...emptyForm })
    setImageFile(null)
    setErrors({})
    setImageError('')
    setPreview(null)
    formRef.current?.reset()
    setFilter('all')
    setCurrentTime(new Date())
    openPoll(poll.id)
    setNotice(`Created “${poll.itemTitle}” in this local community. No external post or real vote was created.`)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validationErrors = validatePoll(form)
    if (Object.keys(validationErrors).length > 0 || imageError) {
      setErrors(validationErrors)
      setNotice('Review the poll fields. Nothing was published.')
      const firstField = (Object.keys(fieldIds) as PollField[]).find((field) => validationErrors[field])
      if (firstField) requestAnimationFrame(() => document.getElementById(fieldIds[firstField])?.focus())
      return
    }
    setSubmitting(true)
    try {
      const imageAsset = imageFile ? await readImage(imageFile) : undefined
      setPreview({
        itemTitle: form.itemTitle,
        kind: form.kind,
        voteGoal: Number(form.voteGoal),
        price: form.price.trim() ? Number(form.price) : undefined,
        description: form.description,
        explanation: form.explanation,
        closesAt: form.closesAt,
        imageAsset,
        imageAlt: form.imageAlt,
      })
      setNotice('Review the poll preview. Nothing was published.')
      requestAnimationFrame(() => document.getElementById('poll-preview-title')?.focus())
    } catch {
      setImageError('The local image could not be read. Choose another image or remove it.')
      setNotice('The poll was not created.')
    } finally {
      setSubmitting(false)
    }
  }

  const renderPoll = (poll: PollView, inBoard = false) => (
    <PollCard
      key={poll.id}
      poll={poll}
      currentTime={currentTime}
      onOpenOptions={inBoard ? () => {
        returnToPoll.current = poll.id
        openPoll(poll.id)
      } : undefined}
      onVote={(choice) => {
        const added = voteOnPoll(poll.id, choice)
        if (!added) setNotice('This poll is closed or already has your local vote.')
        return added
      }}
      onComment={(body) => {
        const added = addComment(poll.id, body)
        if (added) setNotice('Comment added to this local poll.')
        return added
      }}
      onSave={() => {
        toggleSaved(poll.id)
        setNotice(poll.isSaved ? 'Removed from saved polls.' : 'Saved in this preview.')
      }}
      onShare={() => setNotice(`Local share link: #polls?poll=${poll.id}`)}
    />
  )

  return (
    <div className="polls-page">
      {!embedded && (
        <header className="should-i-heading">
          <div>
            <h1>Should I?</h1>
            <p>Should I get this...</p>
          </div>
          <a className="back-button" href="#home">Back to Home</a>
        </header>
      )}
      <p className="should-i-disclosure">Local example polls. Votes and comments reset on refresh.</p>
      {screen.type !== 'browse' && (screen.type === 'create' || selectedPoll) && (
        <button className="text-button should-i-back" type="button" onClick={browse}>Back to polls</button>
      )}
      <p className="activity-action-status should-i-notice" role="status">{notice}</p>

      <section className="poll-form-card" aria-labelledby="poll-form-title" hidden={screen.type !== 'create'}>
          <h2 id="poll-form-title">Ask a question</h2>
          <form ref={formRef} className="planner-form" onSubmit={handleSubmit} noValidate hidden={preview !== null}>
            <div>
              <label htmlFor="poll-item-title">Item title or question</label>
              <input id="poll-item-title" value={form.itemTitle} maxLength={120} onChange={(event) => updateField('itemTitle', event.target.value)} aria-invalid={Boolean(errors.itemTitle)} aria-describedby="poll-title-error" placeholder="e.g. Compact keyboard for my desk?" />
              {errors.itemTitle && <p className="field-error" id="poll-title-error" role="alert">{errors.itemTitle}</p>}
            </div>
            <div className="poll-form-pair">
              <div>
                <label htmlFor="poll-kind">Question type</label>
                <select id="poll-kind" value={form.kind} onChange={(event) => updateField('kind', event.target.value as PollKind)}>
                  <option value="get">Should I get this?</option>
                  <option value="do">Should I do this?</option>
                </select>
              </div>
              <div>
                <label htmlFor="poll-vote-goal">Total-vote goal</label>
                <input id="poll-vote-goal" type="number" min="1" step="1" value={form.voteGoal} onChange={(event) => updateField('voteGoal', event.target.value)} aria-invalid={Boolean(errors.voteGoal)} aria-describedby="poll-vote-goal-help poll-vote-goal-error" placeholder="10" />
                <p className="field-help" id="poll-vote-goal-help">Yes and No both count toward this goal.</p>
                {errors.voteGoal && <p className="field-error" id="poll-vote-goal-error" role="alert">{errors.voteGoal}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="poll-description">Description (optional)</label>
              <textarea id="poll-description" value={form.description} maxLength={240} onChange={(event) => updateField('description', event.target.value)} placeholder="What are you considering?" />
            </div>
            <div>
              <label htmlFor="poll-price">Price in CNY (optional)</label>
              <input id="poll-price" type="number" min="0" step="0.01" value={form.price} onChange={(event) => updateField('price', event.target.value)} aria-invalid={Boolean(errors.price)} aria-describedby="poll-price-error" placeholder="199" />
              {errors.price && <p className="field-error" id="poll-price-error" role="alert">{errors.price}</p>}
            </div>
            <div>
              <label htmlFor="poll-explanation">Why are you considering it?</label>
              <textarea id="poll-explanation" value={form.explanation} maxLength={400} onChange={(event) => updateField('explanation', event.target.value)} aria-invalid={Boolean(errors.explanation)} aria-describedby="poll-explanation-error" placeholder="What are you unsure about?" />
              {errors.explanation && <p className="field-error" id="poll-explanation-error" role="alert">{errors.explanation}</p>}
            </div>
            <div>
              <label htmlFor="poll-closing">Closing date and time</label>
              <input id="poll-closing" type="datetime-local" value={form.closesAt} onChange={(event) => updateField('closesAt', event.target.value)} aria-invalid={Boolean(errors.closesAt)} aria-describedby="poll-closing-error" />
              {errors.closesAt && <p className="field-error" id="poll-closing-error" role="alert">{errors.closesAt}</p>}
            </div>
            <div>
              <label htmlFor="poll-image">Optional image</label>
              <input
                id="poll-image"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                aria-describedby="poll-image-help poll-image-error"
                onChange={(event) => {
                  const file = event.target.files?.[0] ?? null
                  setImageFile(file)
                  updateField('imageSelected', Boolean(file))
                  if (file && (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 2_000_000)) {
                    setImageError('Choose a PNG, JPEG, or WebP image no larger than 2 MB.')
                  } else setImageError('')
                }}
              />
              <p className="field-help" id="poll-image-help">Local preview only · PNG/JPEG/WebP · Maximum 2 MB. Use only images you may share.</p>
              {imageError && <p className="field-error" id="poll-image-error" role="alert">{imageError}</p>}
            </div>
            {form.imageSelected && (
              <div>
                <label htmlFor="poll-image-alt">Image description</label>
                <input id="poll-image-alt" value={form.imageAlt} maxLength={160} onChange={(event) => updateField('imageAlt', event.target.value)} aria-invalid={Boolean(errors.imageAlt)} aria-describedby="poll-image-alt-error" placeholder="Describe the item shown" />
                {errors.imageAlt && <p className="field-error" id="poll-image-alt-error" role="alert">{errors.imageAlt}</p>}
              </div>
            )}
            <p className="poll-form-options">Fixed choices: <strong>Yes</strong> and <strong>No</strong></p>
            <div className="planner-form__actions">
              <button className="primary-action" type="submit" disabled={submitting}>{submitting ? 'Preparing…' : 'Preview poll'}</button>
              <button className="secondary-action" type="button" onClick={clearForm}>Clear form</button>
            </div>
          </form>
          {preview && (
            <section className="poll-preview" aria-labelledby="poll-preview-title">
              <p className="card-kicker">Review before publishing</p>
              <h3 id="poll-preview-title" tabIndex={-1}>{preview.itemTitle}</h3>
              {preview.imageAsset && <img className="poll-item__image" src={preview.imageAsset} alt={preview.imageAlt ?? ''} />}
              {preview.price !== undefined && <p className="poll-item__price">¥{preview.price.toFixed(2)}</p>}
              {preview.description && <p className="poll-item__explanation">{preview.description}</p>}
              <p className="poll-item__creator">Goal: {preview.voteGoal} total votes</p>
              <p className="poll-item__explanation">{preview.explanation}</p>
              <p className="poll-item__closing">Closes <time dateTime={preview.closesAt}>{closingFormatter.format(new Date(preview.closesAt))}</time></p>
              <p className="poll-form-options">Fixed choices: <strong>Yes</strong> and <strong>No</strong></p>
              <p className="poll-item__creator">Preview only. Nothing is published until you confirm.</p>
              <div className="planner-form__actions">
                <button id="poll-publish" className="primary-action" type="button" onClick={publishPreview}>Publish local poll</button>
                <button id="poll-edit-preview" className="secondary-action" type="button" onClick={editPreview}>Edit poll</button>
              </div>
            </section>
          )}
      </section>

      {selectedPoll && renderPoll(selectedPoll)}

      {screen.type !== 'create' && !selectedPoll && (
        <section className="poll-collection" aria-labelledby="poll-collection-title">
          <div className="should-i-poll-toolbar">
            <h2 id="poll-collection-title" tabIndex={-1}>Polls</h2>
            <select className="should-i-filter" id="poll-filter" aria-label="Filter polls" value={filter} onChange={(event) => setFilter(event.target.value as typeof filter)}>
              <option value="all">All polls</option>
              <option value="open">Open polls</option>
              <option value="closed">Closed polls</option>
              <option value="saved">Saved polls</option>
            </select>
            <button className="primary-action" type="button" onClick={() => {
              setNotice('')
              setScreen({ type: 'create' })
            }}>Ask a question</button>
          </div>
          {screen.type === 'detail' && <p className="card-note">This poll is unavailable.</p>}
          {visiblePolls.length > 0 ? (
            <ul className="should-i-poll-list" role="list">
              {visiblePolls.map((poll) => (
                <li key={poll.id}>{renderPoll(poll, true)}</li>
              ))}
            </ul>
          ) : (
            <div className="campus-no-results">
              <p>No polls match this view.</p>
              <button className="text-button" type="button" onClick={() => setFilter('all')}>Show all polls</button>
            </div>
          )}
        </section>
      )}
    </div>
  )
}
