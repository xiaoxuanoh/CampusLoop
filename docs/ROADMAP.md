# Reviewable development roadmap

Each stage should produce a small reviewable change set. Do not begin a stage without the user’s approval where it introduces new scope, and ask before installing/upgrading/removing any package. Update requirements, architecture, safety documentation, and `SESSION_LOG.md` when decisions change.

## Stage 1 — Documentation and project decisions

**Scope:** Establish XEC pilot goals, all twelve functions, roles, user flows, map direction, architecture/data proposal, safety, testing, uncertainties, and agent guidance.

**Deliverables:** The root documentation, `docs/`, and read-only review agents described in this baseline.

**Exit/review:** Requirement coverage checked; uncertain XEC information marked; user approved the foundation. **Completed.**

## Stage 2 — React scaffolding

**Scope:** After approval, scaffold React + TypeScript + Vite and establish the minimal formatting/check conventions.

**Deliverables:** Runnable blank application shell foundation, package manifest/lockfile, standard scripts, and completed README setup instructions.

**Exit/review:** Clean install, lint, development-server HTTP check, and production build passed using the approved pinned versions. No product features, router, test packages, or map dependencies were added. **Completed.**

## Stage 3 — Responsive application shell

**Scope:** Build public/authenticated layout boundaries, five primary destinations, laptop top/side navigation, mobile bottom navigation, design tokens, and shared accessible primitives.

**Deliverables:** Responsive navigation and placeholder pages with correct current/focus states.

**Exit/review:** Lint/build and real Chrome interaction checks passed for public entry, keyboard skip navigation, all five destinations, current-page/focus states, 390 px and 320 px mobile layouts, overflow, and reduced motion. **Completed.**

## Stage 4 — Mock verification

**Scope:** Welcome, student/staff email recognition, mock code flow, validation, prototype notices, and local preview session.

**Deliverables:** Complete simulated entry flow without passwords or official SSO claims.

**Exit/review:** Lint/build and real Chrome checks passed for student/staff entry, empty/malformed/unsupported email, incorrect/expired code, resend, exit, refresh reset, direct-route guarding, and mobile rendering. Prototype wording was visually reviewed. **Completed.**

## Stage 5 — Home dashboard

**Scope:** Compose map preview/hero, activity, recommended listings, current poll, deadline, nearby/public information, announcement, and quick links from local structured data.

**Deliverables:** Responsive personalised overview with working links and uncluttered priority.

**Exit/review:** Lint/build and real Chrome checks passed for all seven Home modules, fixture dates and poll totals, map/activity/listing links, all quick links, and desktop/390 px/320 px layouts. Content derives from organisation-scoped typed fixtures. **Completed.**

## Stage 6 — Marketplace

**Scope:** Browse/search/filter, details, save, sale listing, item request, tutoring/resource distinctions, creation guidance, and category rules.

**Deliverables:** Core local marketplace flows, excluding full transaction coordination until stage 7.

**Exit/review:** Lint/build and real Chrome checks passed for nine shared examples, search/category/empty/reset, details, saved-state continuity, contact, sale/request/tutoring creation, required learning confirmation, and desktop/mobile rendering. No Services category exists; safety/food/integrity wording and policy uncertainty are visible. **Completed.**

## Stage 7 — Messaging and transaction flow

**Scope:** Example threads/composer, listing context, intent/confirmation, public pickup and meeting selection, location cards, transaction record/status, completion, rating, and report/block entries.

**Deliverables:** End-to-end simulated exchange linked across Market, Messages, and pickup data.

**Exit/review:** Real Chrome checks passed for listing contact, composer, intent, seller confirmation/decline, shared pickup/location card, meeting, state continuity, completion, one rating/history, report/block, and mobile layouts. No payment fields or real messaging claims exist; the same pickup candidate appears in thread and record. **Completed.**

## Stage 8 — Basic campus-map scene

**Scope:** After approval of Three.js/R3F/Drei installation, lazy-load a basic architectural XEC scene with illustrative geometry, landscape, bounded camera, and reset.

**Deliverables:** Basic map plus semantic fallback/list, with clearly marked unconfirmed geometry.

**Exit/review:** Approved exact packages installed. Lint/build passed; real WebGL checks covered zoom/pan, bounded controls, deterministic reset, reduced motion, list fallback, three mount/unmount cycles, mobile rendering, and forced WebGL failure. Headless SwiftShader sampled about 60 fps; lazy 3D chunk size warning recorded. **Completed.**

## Stage 9 — Building interactions and labels

**Scope:** Readable labels, hover/tap selection, search/filter, right panel/mobile sheet, confirmed facility/hours fields, activities, and Navigate here simulation.

**Deliverables:** Location discovery and details across input modes.

**Exit/review:** Real Chrome checks passed for fourteen projected labels, mesh hover/click, semantic selection, search/filter/reset, activity deep links, simulated route, Escape/focus, mobile bottom sheet, and non-3D selection. Unknown fields remain explicitly unconfirmed. **Completed.**

## Stage 10 — Pickup/drop-off mode

**Scope:** Mode toggle, visual de-emphasis, precise public markers/list for A–G and Dormitories 1–4, and transaction pickup integration.

**Deliverables:** Safe public meeting-point discovery and selection.

**Exit/review:** Real Chrome checks passed for eleven markers/text choices, de-emphasis, dormitory privacy/filter/search, 3D marker selection, active-transaction integration, shared record/card, deep links, and mobile panel. All points remain illustrative and unapproved. **Completed.**

## Stage 11 — Real-time lighting

**Scope:** Local-time default, dawn/day/sunset/night environment, readable label contrast, manual preview, and reduced-motion behaviour.

**Deliverables:** Pure phase logic and visual lighting presets integrated with quality levels.

**Exit/review:** Eleven deterministic boundary checks and real Chrome phase checks passed. Use local time restoration, controlled clock updates, reduced motion, night pickup mode, scene cleanup, and a clean 390 px mobile load passed. No extra window lights/draw calls or dependencies were added; the documented lazy-chunk warning remains. **Completed.**

## Stage 12 — Activities

**Scope:** Example activity browsing/cards, details, availability, simulated registration/reminder, and map-location links.

**Deliverables:** Activity discovery covering the requested categories without Outlook integration.

**Exit/review:** Real Chrome checks passed for eight examples across seven categories, search/filter/reset, keyboard registration and capacity changes, reversible registration/reminders, Home continuity, full/cancelled guards, activity/map/activity deep links, refresh reset, and a clean 390 px mobile layout. Examples are explicitly fictional and no Outlook/official feed is connected. **Completed.**

## Stage 13 — Coursework planner

**Scope:** Manual deadline creation, module/due date/reminder fields, upcoming/completed views, and Home reminder.

**Deliverables:** Local planner with validation and no official module-data connection.

**Exit/review:** Real Chrome and deterministic validation checks passed for required/invalid/past/equal/future dates, draft preservation/focus, valid creation, reminder options, upcoming ordering, keyboard completion, reopening, clear/cancel, shared/empty Home states, refresh reset, and a clean 390 px mobile layout. Manual-only/no-Learning-Mall wording is explicit. **Completed.**

## Stage 14 — Buy-or-Skip polls

**Scope:** Poll creation, Buy/Skip voting, derived totals/result bars, confirmation, comments, closing, save, and simulated community share.

**Deliverables:** Playful accessible poll interactions backed by shared local data.

**Exit/review:** Lint/build and real Chrome checks passed for validated preview/edit/publish, keyboard voting, derived zero/tied/updated totals, duplicate/closed guards, comments, save/filter, local share feedback, Home continuity, refresh reset, reduced motion, deep-link focus, and a clean 390 px mobile layout. Results have text equivalents. **Completed.**

## Stage 15 — Profiles and trust features

**Scope:** Member profiles, listings, exchanges, ratings/reviews, saved content, poll activity, report/block controls, and small moderation/appeal example.

**Deliverables:** Layered trust demonstration without real identity/security claims.

**Exit/review:** Lint/build and real Chrome checks passed for own/member profiles, shared activity, completed-transaction-only and duplicate-safe ratings, structured reports, shared block state, moderation outcomes/content visibility, appeal review, focus management, refresh reset, and 390/320 px layouts. Verification is explicitly not presented as sufficient trust. **Completed.**

## Stage 16 — Mobile optimisation

**Scope:** Refine nearly full-screen map, sheets, touch gestures, bottom navigation, responsive Market/planner layouts, safe areas, and lower rendering cost.

**Deliverables:** One responsive application with equivalent mobile task coverage.

**Exit/review:** Lint/build and real Chrome checks passed for the high-DPI low-power mobile scene (DPR cap, reduced presets/labels, demand rendering), real one-finger pan/two-finger pinch with page-scroll isolation and deterministic reset, bottom-sheet focus/scroll/orientation behaviour, complete pickup list with privacy wording, the non-3D alternative, representative mobile Market/planner/polls/Profile tasks, 390/320 px overflow checks, unchanged balanced desktop rendering, and reduced-motion lighting. Verification wording keeps expensive effects reduced without removing information. **Completed.**

## Stage 17 — Accessibility and performance

**Scope:** Systematic keyboard, screen-reader, contrast, reduced-motion, non-3D, bundle, rendering, and cleanup audit; resolve measured issues.

**Deliverables:** Test evidence and targeted fixes, not just automated scores.

**Exit/review:** `TEST_PLAN.md` keyboard, semantics, contrast, reduced-motion, reflow, non-3D, and performance scenarios passed in real Chrome with measured evidence: keyboard-only completion of verification, campus/pickup selection, poll voting, planner creation, reporting, and messaging; accessible names/landmarks on all routes; ≥4.5:1 text contrast in every lighting phase after one measured pickup-label fix; reduced-motion scroll/frameloop/animation checks; 640 px reflow; no eager 3D load; zero heap growth across mount cycles; and a working WebGL-failure fallback. Screen-reader and real-device passes remain manual exceptions for user-testing preparation. **Completed.**

## Stage 18 — User-testing preparation

**Scope:** Stabilise assessment must-have scenarios, resettable example data, facilitator script, prototype disclosure, tasks, observation notes, and feedback collection.

**Deliverables:** Rehearsable demo and test plan covering verification, marketplace/exchange, map, activities, planner, polls, and reporting.

**Exit/review:** Assessment scope approved (all seven areas at current depth) and refresh-to-reset approved as the data-reset procedure. `USER_TESTING.md` provides the facilitator run sheet, disclosure script, task sheet, observation and feedback instruments, and known limitations. A full pilot rehearsal ran tasks 1–9 back-to-back in real Chrome with no console errors, and repeat runs confirmed refresh restores the known starting fixtures. No sensitive test data is requested or collected. Live participant sessions remain a project-owner activity. **Completed.**

## Recommended next action

All eighteen stages are complete. The prototype is ready for facilitated user testing using `USER_TESTING.md`; findings from those sessions should feed back into `OPEN_QUESTIONS.md` and any post-assessment work.
