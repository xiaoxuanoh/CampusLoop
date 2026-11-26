import { SkipLink } from '../components/SkipLink'
import { MockVerification } from '../features/verification/MockVerification'
import type { MemberType } from '../types/member'

type PublicWelcomeProps = {
  onVerified: (memberType: MemberType) => void
}

export function PublicWelcome({ onVerified }: PublicWelcomeProps) {
  return (
    <div className="public-shell">
      <SkipLink />
      <header className="public-header">
        <a className="brand" href="#welcome" aria-label="CampusLoop welcome">
          <span className="brand__mark" aria-hidden="true">
            CL
          </span>
          <span>CampusLoop</span>
        </a>
        <span className="prototype-badge">Assessment prototype</span>
      </header>

      <main className="public-main" id="main-content" tabIndex={-1}>
        <section className="welcome-hero" aria-labelledby="welcome-title">
          <p className="eyebrow">XJTLU Entrepreneur College · Taicang</p>
          <h1 id="welcome-title">Campus life, connected.</h1>
          <p className="welcome-hero__intro">
            A private-community concept for student exchange, learning,
            activities, planning, and finding your way around XEC.
          </p>
          <ul className="welcome-highlights">
            <li>Marketplace and safe public pickup coordination</li>
            <li>Tutoring, original resources, and campus activities</li>
            <li>Interactive campus discovery and coursework planning</li>
          </ul>
          <p className="prototype-note">
            CampusLoop is an assessment prototype, not an official university
            service. Verification and member state are simulated locally.
          </p>
        </section>

        <MockVerification onVerified={onVerified} />
      </main>
    </div>
  )
}
