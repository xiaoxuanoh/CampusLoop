import { useEffect, useRef, useState } from 'react'
import { PollsPage } from './PollsPage'

type PollWindowProps = {
  open: boolean
  playIntro: boolean
  initialPollId: string | null
  onMinimize: () => void
  onClose: () => void
}

export function PollWindow({ open, initialPollId, playIntro, onMinimize, onClose }: PollWindowProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)
  const scrollPosition = useRef(0)
  const [countdown, setCountdown] = useState(playIntro ? 4 : 0)
  const intro = countdown > 0

  useEffect(() => {
    if (!open || countdown === 0) return
    const timer = window.setTimeout(() => {
      setCountdown((current) => current - 1)
      if (countdown === 1) requestAnimationFrame(() => document.getElementById('poll-collection-title')?.focus())
    }, countdown === 4 ? 1800 : 1000)
    return () => window.clearTimeout(timer)
  }, [open, countdown])

  const skipIntro = () => {
    setCountdown(0)
    requestAnimationFrame(() => document.getElementById('poll-collection-title')?.focus())
  }

  useEffect(() => {
    const window = dialog.current
    if (!window) return
    if (open && !window.open) {
      window.showModal()
      if (lastFocus.current?.isConnected) lastFocus.current.focus({ preventScroll: true })
      else title.current?.focus({ preventScroll: true })
      if (body.current) body.current.scrollTop = scrollPosition.current
    } else if (!open && window.open) {
      window.close()
    }
  }, [open])

  return (
    <dialog ref={dialog} className="should-i-window" aria-labelledby="should-i-title" onCancel={(event) => {
      event.preventDefault()
      onClose()
    }}>
      <header className="should-i-window__header">
        <div>
          <h2 ref={title} id="should-i-title" tabIndex={-1}>Should I?</h2>
          <p>Should I get this...</p>
        </div>
        <div className="should-i-window__controls">
          <button type="button" aria-label="Minimize Should I?" title="Minimize" onClick={() => {
            setCountdown(0)
            scrollPosition.current = body.current?.scrollTop ?? 0
            onMinimize()
          }}><span aria-hidden="true">−</span></button>
          <button type="button" aria-label="Close Should I?" title="Close" onClick={onClose}>
            <span aria-hidden="true">×</span>
          </button>
        </div>
      </header>
      <div className="should-i-window__body" ref={body} onFocus={(event) => {
        if (event.target instanceof HTMLElement) lastFocus.current = event.target
      }}>
        {intro ? (
          <div className="should-i-countdown">
            <div className="should-i-countdown__stage" key={countdown}>
              {countdown === 4 ? <p>Are you ready?</p> : <p aria-hidden="true">{countdown}</p>}
            </div>
            <button className="secondary-action" type="button" onClick={skipIntro}>Skip intro</button>
          </div>
        ) : <PollsPage embedded initialPollId={initialPollId} />}
      </div>
    </dialog>
  )
}
