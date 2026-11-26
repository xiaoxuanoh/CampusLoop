import type { navigationItems } from '../app/navigation'

type Page = (typeof navigationItems)[number]

type PagePlaceholderProps = {
  page: Page
}

export function PagePlaceholder({ page }: PagePlaceholderProps) {
  return (
    <>
      <header className="page-heading">
        <div>
          <p className="eyebrow">XEC member preview</p>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
        </div>
        <span className="stage-badge">Stage {page.stage}</span>
      </header>

      <section className="placeholder-panel" aria-labelledby="placeholder-title">
        <p className="placeholder-panel__label">Navigation foundation</p>
        <h2 id="placeholder-title">{page.label} is ready for its feature stage</h2>
        <p>
          This placeholder confirms the destination and responsive shell. Its
          interactive product features have not been implemented yet.
        </p>
        {page.id !== 'home' && <a href="#home">Return to Home</a>}
      </section>
    </>
  )
}
