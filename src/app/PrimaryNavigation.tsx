import { useEffect, useRef, useState } from 'react'
import { navigationItems, primarySection, sectionLinks } from './navigation'
import type { MemberPage, PageId } from './navigation'

export function PrimaryNavigation({ page }: { page: MemberPage }) {
  const [open, setOpen] = useState<{ id: PageId; pinned: boolean } | null>(null)
  const nav = useRef<HTMLElement>(null)
  const section = primarySection(page)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (nav.current?.contains(document.activeElement)) {
        document.getElementById(`nav-toggle-${open.id}`)?.focus()
      }
      setOpen(null)
    }
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) setOpen(null)
    }
    const close = () => setOpen(null)
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('hashchange', close)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('hashchange', close)
    }
  }, [open])

  return (
    <nav ref={nav} className="primary-nav" aria-label="Primary navigation">
      <ul className="primary-nav__items">
        {navigationItems.map(({ id, label }) => {
          const links = sectionLinks[id]
          const expanded = open?.id === id
          return (
            <li
              key={id}
              className="primary-nav__item"
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse' && links.length && !open?.pinned) setOpen({ id, pinned: false })
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === 'mouse' && expanded && !open.pinned && !event.currentTarget.contains(document.activeElement)) setOpen(null)
              }}
              onBlur={(event) => {
                if (expanded && !event.currentTarget.contains(event.relatedTarget)) setOpen(null)
              }}
            >
              <a
                className="primary-nav__link"
                href={`#${id}`}
                aria-current={id === section ? id === page ? 'page' : 'location' : undefined}
                onClick={() => setOpen(null)}
              >{label}</a>
              {links.length > 0 && (
                <>
                  <button
                    id={`nav-toggle-${id}`}
                    className="primary-nav__toggle"
                    aria-label={`${label} options`}
                    aria-expanded={expanded}
                    aria-controls={`nav-options-${id}`}
                    type="button"
                    onClick={() => setOpen(expanded && open.pinned ? null : { id, pinned: true })}
                  ><span aria-hidden="true">⌄</span></button>
                  <ul className="primary-nav__options" id={`nav-options-${id}`} hidden={!expanded}>
                    {links.map(({ label: linkLabel, href }) => (
                      <li key={href}><a href={href} onClick={() => setOpen(null)}>{linkLabel}</a></li>
                    ))}
                  </ul>
                </>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function MobileSectionLinks({ page }: { page: MemberPage }) {
  const section = primarySection(page)
  const links = sectionLinks[section]
  const name = navigationItems.find(({ id }) => id === section)?.label
  if (!links.length) return null
  return (
    <nav className="mobile-section-links" aria-label={`${name} options`}>
      {links.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
    </nav>
  )
}
