# CampusLoop

CampusLoop is a working title for an interactive campus-community web prototype. It is being developed for university assessment and user testing, initially for XJTLU Entrepreneur College (Taicang), abbreviated as XEC.

The prototype explores how one verified private community could bring together campus exchange, learning support, activities, planning, communication, and navigation. It is not a production service and is not affiliated with, endorsed by, or connected to official XJTLU systems.

## Pilot and future direction

The immediate priority is to validate useful, believable workflows for XEC students. Example content should reflect XEC locations and student scenarios, while uncertain campus facts must be marked **Requires confirmation** rather than invented.

A future version could support universities, companies, residential communities, and other organisations. Proposed data structures therefore include `organisationId`, and organisation-specific branding, rules, domains, maps, and categories are considered in the architecture. Full multi-organisation infrastructure is out of scope for the pilot.

## Main functions

- Public welcome and clearly labelled mock XJTLU email verification, without passwords.
- A personalised Home overview of activities, listings, polls, deadlines, announcements, and campus information.
- A student marketplace for items, requests, tutoring, and original learning resources.
- “Buy or Skip?” community purchase polls with votes and comments.
- In-app example messaging and simulated transaction coordination.
- A distinctive, semi-realistic interactive 3D XEC campus map.
- Approved public pickup/drop-off points, without exposing private locations.
- Time-responsive campus lighting with a manual demonstration preview.
- Campus activity discovery using example data.
- A manual coursework deadline planner.
- Profiles, ratings, reporting, blocking, transaction records, and a small moderation example.

Detailed requirements and boundaries are in [docs/PRODUCT_REQUIREMENTS.md](docs/PRODUCT_REQUIREMENTS.md), [docs/MAP_DESIGN.md](docs/MAP_DESIGN.md), and [docs/CONTENT_AND_SAFETY.md](docs/CONTENT_AND_SAFETY.md).

## Prototype status

**Current status: all eighteen stages are complete; the prototype is ready for facilitated user testing.** Own and other-member profiles combine fictional role/verification context with live listings, completed exchanges, ratings/reviews, saved Market and poll content, and poll activity. Structured private reports are available from profiles, listings, polls/comments, and conversations; blocking is shared with Messages. A small moderation example records review outcomes, updates local listing/poll visibility where applicable, and demonstrates appeal review. Ratings remain restricted to completed transactions and one rating per participant. Verification is explicitly not sufficient trust, no real identity or enforcement is claimed, and state resets on refresh. Mobile optimisation and the accessibility/performance audit are verified with measured evidence, and `docs/USER_TESTING.md` contains the rehearsed facilitation guide. Automated test tooling has not been installed.

The intended deliverable is a responsive, interactive prototype using local structured example data. Verification, messages, transactions, registration, reminders, navigation, and moderation are simulations. There is no production backend, real account system, real payment processing, live location tracking, official XJTLU SSO, or official Outlook/Learning Mall integration.

## Planned technology

The proposed stack is:

- React and TypeScript for the interface and typed prototype data.
- Vite for development and builds.
- Three.js with React Three Fiber and React Three Drei for the campus scene.
- Plain CSS and CSS variables for responsive styling and themes.
- Local structured data rather than a backend.
- Vitest and React Testing Library for component and logic tests.
- Playwright at a later end-to-end testing stage.

This stack is suitable for the assessment prototype: it supports a component-based responsive UI and an integrated 3D scene without requiring production infrastructure. The main risks are 3D rendering cost, mobile performance, accessibility of spatial interactions, and inaccurate campus information. The architecture therefore calls for lazy-loaded map code, quality levels, semantic HTML alternatives, bounded controls, and verified campus content. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/TEST_PLAN.md](docs/TEST_PLAN.md).

## Development stages

Work is divided into eighteen reviewable stages in [docs/ROADMAP.md](docs/ROADMAP.md):

1. Documentation and project decisions.
2. React scaffolding.
3. Responsive application shell.
4. Mock verification.
5. Home dashboard.
6. Marketplace.
7. Messaging and transaction flow.
8. Basic campus-map scene.
9. Building interactions and labels.
10. Pickup/drop-off mode.
11. Real-time lighting.
12. Activities.
13. Coursework planner.
14. Buy-or-Skip polls.
15. Profiles and trust features.
16. Mobile optimisation.
17. Accessibility and performance.
18. User-testing preparation.

Each stage should be reviewed before major new scope begins. Dependencies require approval before installation.

## Current limitations

- No real XJTLU authentication, passwords, accounts, payments, or external messaging.
- No official campus data feed, Outlook integration, or Learning Mall integration.
- No exact indoor navigation or live user positioning.
- No complete organisation-administration portal or production backend.
- No photorealistic models, detailed interiors, photogrammetry, or crowds.
- Example ratings, records, and verification states do not establish real-world trust.
- Lighting uses fixed local-hour demo ranges, not solar calculations, actual weather, or live campus conditions.
- Building F's uses beyond the confirmed Zemo Cafe, official living-quarters building names, opening hours beyond the few guidebook entries, exact geometry proportions, and pickup landmark approval require confirmation from appropriate sources. The building layout and uses themselves are confirmed from the official XEC campus guidebook (copies in `docs/reference/`).

See [docs/OPEN_QUESTIONS.md](docs/OPEN_QUESTIONS.md) for unresolved decisions.

## Setup

The scaffold was verified with Node.js `25.9.0` and npm `11.12.1`; `.nvmrc` records the Node.js version. Direct dependency versions are pinned in `package.json`, and the complete dependency tree is locked in `package-lock.json`.

```sh
npm ci
npm run dev
```

Vite prints the local development URL. The available checks and production commands are:

```sh
npm run lint
npm run build
npm run preview
```

`npm run build` runs TypeScript project checks before creating the production build. Automated unit, component, and end-to-end tests are not configured yet; Vitest, React Testing Library, and Playwright require separate approval at their relevant stages. Stage 8 map packages are pinned as `three 0.187.0`, `@react-three/fiber 9.8.2`, `@react-three/drei 10.7.9`, and development-only `@types/three 0.187.0`. The 3D scene is a separate lazy chunk and emits a large-chunk warning during build.

## Documentation map

- [Project brief](docs/PROJECT_BRIEF.md)
- [Product requirements](docs/PRODUCT_REQUIREMENTS.md)
- [User flows](docs/USER_FLOWS.md)
- [Map design](docs/MAP_DESIGN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Data model](docs/DATA_MODEL.md)
- [Content and safety](docs/CONTENT_AND_SAFETY.md)
- [Roadmap](docs/ROADMAP.md)
- [Test plan](docs/TEST_PLAN.md)
- [User-testing facilitation guide](docs/USER_TESTING.md)
- [Open questions](docs/OPEN_QUESTIONS.md)
- [Agent guidance](AGENTS.md)
- [Append-only session log](SESSION_LOG.md)
