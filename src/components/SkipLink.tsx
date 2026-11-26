import type { MouseEvent } from 'react'

export function SkipLink() {
  const handleSkip = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    document.getElementById('main-content')?.focus()
  }

  return (
    <a className="skip-link" href="#main-content" onClick={handleSkip}>
      Skip to content
    </a>
  )
}
