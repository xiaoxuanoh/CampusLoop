import { useState } from 'react'
import type { FormEvent } from 'react'
import type { CourseworkDeadline, NewDeadlineInput } from '../../types/planner'
import { DeadlineCard } from './DeadlineCard'
import { PlannerCalendar } from './PlannerCalendar'
import { reminderOptions } from './plannerFormat'
import { usePlanner } from './plannerStore'
import { validateDeadline } from './plannerValidation'
import type { DeadlineErrors, DeadlineField } from './plannerValidation'

const emptyForm: NewDeadlineInput = {
  title: '',
  moduleText: '',
  dueAt: '',
  reminderMinutes: 1440,
}

const fieldIds: Record<DeadlineField, string> = {
  title: 'deadline-title-input',
  moduleText: 'deadline-module',
  dueAt: 'deadline-due',
}

export function PlannerPage() {
  const { deadlines, addDeadline, toggleCompleted } = usePlanner()
  const [form, setForm] = useState<NewDeadlineInput>({ ...emptyForm })
  const [errors, setErrors] = useState<DeadlineErrors>({})
  const [view, setView] = useState<'upcoming' | 'completed'>('upcoming')
  const [layout, setLayout] = useState<'calendar' | 'list'>('calendar')
  const [selectedDay, setSelectedDay] = useState(() => new Date())
  const [formOpen, setFormOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const upcoming = deadlines
    .filter((deadline) => !deadline.completedAt)
    .sort((first, second) => first.dueAt.localeCompare(second.dueAt))
  const completed = deadlines
    .filter((deadline) => deadline.completedAt)
    .sort((first, second) => second.completedAt?.localeCompare(first.completedAt ?? '') ?? 0)
  const visibleDeadlines = view === 'upcoming' ? upcoming : completed
  const calendarDeadlines = [...upcoming, ...completed]
    .sort((first, second) => first.dueAt.localeCompare(second.dueAt))

  const handleToggleCompleted = (deadline: CourseworkDeadline) => {
    toggleCompleted(deadline.id)
    setNotice(deadline.completedAt
      ? `Reopened “${deadline.title}” in this local planner.`
      : `Marked “${deadline.title}” completed in this local planner.`)
  }

  const updateField = (field: keyof NewDeadlineInput, value: string | number | null) => {
    setForm((current) => ({ ...current, [field]: value }))
    if (field !== 'reminderMinutes') {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
  }

  const clearForm = () => {
    setForm({ ...emptyForm })
    setErrors({})
    setNotice('Form cleared. No deadline was added.')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validationErrors = validateDeadline(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setNotice('Review the highlighted fields. No deadline was added.')
      const firstField = (Object.keys(fieldIds) as DeadlineField[]).find((field) => validationErrors[field])
      if (firstField) requestAnimationFrame(() => document.getElementById(fieldIds[firstField])?.focus())
      return
    }
    const deadline = addDeadline(form)
    setForm({ ...emptyForm })
    setErrors({})
    setView('upcoming')
    setSelectedDay(new Date(deadline.dueAt))
    setNotice(`Added “${deadline.title}” to this local planner. No Learning Mall data or real notification was used.`)
  }

  return (
    <div className="planner-page">
      <header className="market-heading">
        <div>
          <p className="eyebrow">Coursework · Manual local planner</p>
          <h1>Plan your deadlines</h1>
          <p>Add example coursework, choose a prototype reminder, and track completion.</p>
        </div>
        <div className="planner-page-actions">
          <button
            className="primary-action"
            type="button"
            aria-expanded={formOpen}
            aria-controls="planner-new-deadline"
            onClick={() => {
              setFormOpen(!formOpen)
              if (!formOpen) requestAnimationFrame(() => document.getElementById(fieldIds.title)?.focus())
            }}
          >
            {formOpen ? 'Hide deadline form' : 'Add a deadline'}
          </button>
          <a className="back-button" href="#home">Back to Home</a>
        </div>
      </header>

      <p className="activity-prototype-note">
        All module names and deadlines are manual example data for this preview.
        Nothing is imported from Learning Mall, and reminders do not create real notifications.
        Entries reset on refresh and are not shared with classmates.
      </p>

      <div className="planner-layout">
        <section className="planner-form-card" id="planner-new-deadline" aria-labelledby="planner-form-title" hidden={!formOpen}>
          <h2 id="planner-form-title">Add a deadline</h2>
          <form className="planner-form" onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="deadline-title-input">Coursework title</label>
              <input
                id="deadline-title-input"
                value={form.title}
                maxLength={120}
                onChange={(event) => updateField('title', event.target.value)}
                aria-invalid={Boolean(errors.title)}
                aria-describedby="deadline-title-error"
                placeholder="e.g. Final reflection draft"
              />
              {errors.title && <p className="field-error" id="deadline-title-error" role="alert">{errors.title}</p>}
            </div>
            <div>
              <label htmlFor="deadline-module">Module name</label>
              <input
                id="deadline-module"
                value={form.moduleText}
                maxLength={100}
                onChange={(event) => updateField('moduleText', event.target.value)}
                aria-invalid={Boolean(errors.moduleText)}
                aria-describedby="deadline-module-error"
                placeholder="Manual example module name"
              />
              {errors.moduleText && <p className="field-error" id="deadline-module-error" role="alert">{errors.moduleText}</p>}
            </div>
            <div>
              <label htmlFor="deadline-due">Due date and time</label>
              <input
                id="deadline-due"
                type="datetime-local"
                value={form.dueAt}
                onChange={(event) => updateField('dueAt', event.target.value)}
                aria-invalid={Boolean(errors.dueAt)}
                aria-describedby="deadline-due-error"
              />
              {errors.dueAt && <p className="field-error" id="deadline-due-error" role="alert">{errors.dueAt}</p>}
            </div>
            <div>
              <label htmlFor="deadline-reminder">Prototype reminder</label>
              <select
                id="deadline-reminder"
                value={form.reminderMinutes === null ? 'none' : String(form.reminderMinutes)}
                onChange={(event) => updateField(
                  'reminderMinutes',
                  event.target.value === 'none' ? null : Number(event.target.value),
                )}
              >
                <option value="none">No reminder</option>
                {reminderOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label} · Prototype only</option>
                ))}
              </select>
            </div>
            <div className="planner-form__actions">
              <button className="primary-action" type="submit">Add deadline</button>
              <button className="secondary-action" type="button" onClick={clearForm}>Clear form</button>
            </div>
          </form>
        </section>

        <section className="planner-deadlines" aria-labelledby="planner-list-title">
          <div className="planner-deadlines__heading">
            <h2 id="planner-list-title">Coursework deadlines</h2>
            <div className="campus-view-switch" role="group" aria-label="Planner view">
              <button type="button" aria-pressed={layout === 'calendar'} onClick={() => setLayout('calendar')}>Calendar</button>
              <button type="button" aria-pressed={layout === 'list'} onClick={() => setLayout('list')}>List</button>
            </div>
          </div>
          <p className="planner-status" role="status">{notice}</p>
          {layout === 'calendar' ? (
            <PlannerCalendar deadlines={calendarDeadlines} selectedDay={selectedDay} onSelect={setSelectedDay} onToggle={handleToggleCompleted} />
          ) : (
            <div className="planner-list-view">
              <div className="campus-view-switch" role="group" aria-label="Deadline completion view">
                <button type="button" aria-pressed={view === 'upcoming'} onClick={() => setView('upcoming')}>
                  Upcoming ({upcoming.length})
                </button>
                <button type="button" aria-pressed={view === 'completed'} onClick={() => setView('completed')}>
                  Completed ({completed.length})
                </button>
              </div>
              {visibleDeadlines.length > 0 ? (
                <div className="deadline-list">
                  {visibleDeadlines.map((deadline) => (
                    <DeadlineCard key={deadline.id} deadline={deadline} onToggle={() => handleToggleCompleted(deadline)} />
                  ))}
                </div>
              ) : (
                <p className="planner-empty">
                  {view === 'upcoming' ? 'No upcoming deadlines.' : 'No completed deadlines yet.'}
                </p>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
