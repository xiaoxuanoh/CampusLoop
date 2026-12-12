# Proposed prototype architecture

## 1. Status and decision summary

The React + TypeScript + Vite scaffold, responsive shell, mock verification, Home, Marketplace, Messages/transactions, interactive Campus/pickup/lighting scene, Activities, coursework Planner, Should I? polls, profiles/trust/moderation, mobile optimisation, and the accessibility/performance audit are implemented and verified through Stage 17; the remaining work covers user-testing preparation. The approved React Three Fiber/Drei packages provide a React-friendly boundary around Three.js for the signature map. Plain CSS variables are used for themes and responsive layouts, and local typed fixtures avoid premature backend work.

The main architectural risks are map bundle/rendering cost, 3D accessibility, touch interaction, and unverified campus data. The design addresses these through lazy loading, separate semantic UI, bounded scene controls, quality levels, and sourced/confirmation-aware data.

## 2. Proposed React structure

The exact scaffold will be decided in roadmap stage 2. A feature-oriented source layout could be:

```text
src/
  app/                    # App entry, routes, providers, authenticated shell
  components/             # Shared semantic UI and layout primitives
  features/
    verification/         # Public welcome and mock code flow
    home/                 # Personalised overview composition
    marketplace/          # Items, requests, listing forms/details
    learning/             # Tutoring/resource-specific views and rules
    polls/                # Should I? decision cards, voting and comments
    messages/             # Conversation list, thread, location cards
    transactions/         # Coordination states, records, ratings
    campus/
      components/         # Search, filters, panels, sheets, activity UI
      scene/              # Lazy-loaded R3F scene only
      data/               # Typed location references and fixtures
    activities/
    planner/
    profile/
    moderation/           # Small report-review example
  data/                   # Organisation-scoped local structured fixtures
  state/                  # Prototype session and shared reducers/contexts
  styles/                 # Tokens, global styles, responsive utilities
  types/                  # Shared domain types
  test/                   # Test setup and shared helpers, when approved
```

Routes preserve Home, Market, Explore, Messages, and Profile as primary destinations. Explore keeps the `#campus` route. The app uses native hash links and a small React hash listener, avoiding a router dependency while supporting direct links and browser history. Shared section links drive desktop disclosures and mobile shortcuts, including direct Market modes, pickup mode, and saved content and exchanges in Profile. Activities uses `#activities` and optional `#activities?activity=<id>` card focus. The planner uses `#planner`. Polls supports `#polls` and optional `#polls?poll=<id>` focus, and Home opens its featured poll through `#market?poll=<id>`. The Market dialog and standalone route share the same poll screens and state provider. Existing `#profile?member=<id>`, `#moderation`, and `#market?listing=<id>` routes continue to work. The in-memory student/staff preview session guards member routes behind mock email/code verification.

Shared UI primitives should handle buttons, forms, dialogs, cards, navigation, status messages, panels, and sheets. Feature components own interaction logic; local repository/data modules own fixture access. Avoid making the 3D canvas the owner of product state.

## 3. Three.js scene organisation

A proposed R3F component hierarchy:

```text
CampusScene
  SceneEnvironment        # sky, fog/atmosphere, time-derived lights
  CampusGround            # terrain, river, roads, paths, bridges, gardens
  BuildingGroup           # reusable A–G/H/J/M building representations
  SportsAndFacilities     # gym, stadium, outdoor/shared facilities
  VegetationAndFigures    # instanced/reused restrained details
  ActivityMarkers         # data-driven marker layer
  PickupMarkers           # independently prioritised mode layer
  SimulatedRoute          # illustrative guidance only
  CameraRig               # bounded pan/zoom/rotate/tilt/reset/focus
  LabelLayer              # screen-facing readable labels or DOM overlay
```

Keep stable location IDs in user interactions. Meshes and markers receive domain IDs and emit `onSelect(locationId)`/`onHover(locationId)` rather than embedding details in mesh objects. Scene components consume view models derived from typed local data.

Use shared geometries/materials, instancing for repeated vegetation/figures, limited draw calls, controlled device pixel ratio, and proper disposal. Stage 8 implements reusable Building meshes, instanced trees/students, landscape/sports groups, and a CameraRig with bounded controls and reset. Stage 9 adds mesh hover/click selection, stable-ID search/details, and simulated routes. Stage 16 adds `sceneQuality.ts` presets and a `useSceneQuality` media-query hook (`low` on narrow/coarse-pointer devices, otherwise `balanced`) that drive pixel-ratio caps, shadows, vegetation/figure counts, label density, antialiasing, and demand versus always rendering. The current post-Stage-18 scene uses a shared north-up reference frame for the branching canal, road and bridge alignments, sports facilities, and selectable buildings. A continuous elevated ring crosses seven radial U-shaped teaching buildings. H and J use oval masses, and elongated dormitory blocks follow the diagonal parcel west of Fuda Road. Pickup positions follow their building geometry and remain illustrative candidates. OrbitControls retain free azimuth with pan/zoom clamps and separate portrait framing. Scene meshes use local geometry, without satellite imagery in the app.

`CampusPage` lazy-imports `scene/CampusScene` through React Suspense. Building labels use a separate HTML overlay projected by `LabelProjection`, not per-label React roots. Production builds separate the main application (355.40 kB, 101.66 kB gzip) from the 3D scene (967.98 kB, 257.15 kB gzip) in the verified Stage 16 build, which triggers a large-chunk warning. Keep this warning visible and reassess it as interactions/assets grow rather than raising the limit silently.

## 4. Separation of 3D rendering and interface

The scene is one representation of campus data, not the sole interface. Semantic HTML owns:

- Search, filters, and text results.
- Location/activity/pickup details.
- Building information panel or mobile bottom sheet.
- Navigate here, pickup confirmation, and time-preview controls.
- Notifications, errors, and transactional product state.

A `CampusView` coordinator can hold `selectedLocationId`, `mapMode`, `filters`, and `timeMode`, passing derived props to both scene and HTML. The canvas should be lazy-loaded and dynamically isolated so initial non-map pages do not pay the Three.js cost. If WebGL fails or a fallback is chosen, the semantic campus experience remains functional.

## 5. Local data and organisation awareness

Use typed TypeScript fixture modules grouped by organisation and entity. Stage 5 introduces `src/data/xec/home.ts` and `src/types/home.ts`; listing, poll, and announcement view data carry `organisationId: "xec"`, with upcoming dates generated relative to demo time. Stage 12 moves activities into shared `src/data/xec/activities.ts` and `src/types/activity.ts`; Stage 13 likewise moves deadlines into `src/data/xec/planner.ts` and `src/types/planner.ts`. Stage 14 adds `src/data/xec/polls.ts` and `src/types/poll.ts`, with separate poll, vote, and comment collections. Stage 15 adds `src/data/xec/profiles.ts` and `src/types/profile.ts` for fictional member roles, two-sided example exchanges/reviews, structured reports, moderation outcomes, and appeals. Home derives its activity, nearest-deadline, and current-poll cards from shared providers rather than duplicate fixtures. Future feature entities should likewise use organisation-scoped collections. A lightweight repository interface may expose query functions such as `getListings(organisationId)` and `getPickupPoints(organisationId)`.

Every organisation-owned entity includes `organisationId`; cross-entity references use stable string IDs. The XEC fixture is the only organisation required for the pilot. Do not build tenant resolution, organisation switching, server-side isolation, remote persistence, or an admin configuration system.

Campus content should distinguish `confirmed`, `unconfirmed`, and `illustrative` information and optionally record a source URL/reference and verification date. This prevents placeholder geometry or names from silently becoming official claims. See `DATA_MODEL.md`.

## 6. State-management proposal

Start with React primitives rather than adding a state library:

- URL/route state for primary pages and shareable search/filter state where useful.
- Local component state for forms, temporary dialog state, hover, and input drafts.
- Feature reducers for multi-step verification and transaction state transitions.
- A small app context for the mock session and organisation ID.
- Carefully scoped contexts for shared prototype collections. Stage 6 adds `MarketplaceProvider` above the authenticated shell, with context access separated into `marketplaceStore.ts` for Fast Refresh and case-insensitive filesystem compatibility.

Stage 7 nests `MessagingProvider` inside the marketplace provider. Conversations aggregate local messages and an optional transaction; provider methods validate state transitions and share pickup candidates between location cards and transaction records. Listing contact selects/creates the relevant conversation before native hash navigation.

Stage 12 wraps the authenticated shell in `ActivitiesProvider`, with context access separated into `activityStore.ts`. Local registered/reminded ID sets derive activity view models and capacity; provider guards reject registration for full/cancelled examples and reminders for cancelled examples. Activity state is shared with Home but creates no external registration or notification.

Stage 13 adds `PlannerProvider` and `plannerStore.ts`. The provider validates and adds manual deadlines and toggles completion timestamps. `PlannerPage` owns drafts, inline errors, view selection, the selected date, and status notices. `PlannerCalendar` groups the same deadlines by browser-local date and reuses the list view’s deadline details and completion controls. Reminder offsets never schedule real notifications. Home shows up to three incomplete deadlines with a due date/time at or after the current time and handles an empty upcoming collection.

Stage 14 adds `PollsProvider` and `pollStore.ts`. The provider derives vote totals/proportions and viewer vote/saved/comment view state from local collections. It enforces one unchangeable vote per example member and rejects votes for closed polls while preserving comments. `PollsPage` owns browsing, detail, and creation screens with validated drafts, local image reading, preview/edit/publish, filters, deep-link focus, and notices. `PollWindow` hosts those screens in a centered native dialog and keeps them mounted while minimized within Market. The first Market launch in the loaded prototype offers a skippable countdown. The proposal card derives its border from total votes and the immutable goal. Poll results are shared with Home; sharing only presents a local in-community link.

Stage 15 adds `TrustProvider` and `trustStore.ts` between Marketplace and Messaging. It owns structured private reports, blocked member IDs, review outcomes, and appeals. `ReportForm` supplies target/reason/details context and focus management from profiles, listings, polls/comments, and conversations. `ProfilePage` derives live listings, saved content, poll activity, completed transactions, and ratings from existing providers plus two-sided fixture records. `ModerationPage` records outcomes and coordinates local listing/poll moderation status; it is not an authorised portal. Messaging consumes shared blocked IDs to disable only local composition/coordination.

Marketplace, messaging, transaction, rating, activity, planner, poll, profile, and trust state survive in-session navigation but reset on exit/refresh. Do not imply that refreshing or changing devices preserves real accounts, transactions, registrations, deadlines, reminders, votes, comments, saves, blocks, reports, or moderation outcomes. Home recommendations and reminders derive from shared feature providers.

Home layout preferences store card identifiers and visibility in browser local storage. The editor previews changes in a draft and writes preferences on Save. The layout is shared between prototype roles in the same browser.

Time preview is campus-view state; transaction/pickup state is domain state; hover is scene-local state. This separation avoids rerendering the entire application on pointer or animation-frame updates.

## 7. Responsive architecture

Use shared semantic components and CSS variables for spacing, type, colour, and quality-independent themes. CSS media/container queries adapt layout; input-capability queries may refine hover and touch behaviour. Avoid user-agent detection and separate desktop/mobile component trees.

- Authenticated shell switches between laptop top/side navigation and mobile five-item bottom navigation.
- Campus changes from map plus right panel to nearly full-screen map plus bottom sheet.
- Market, planner, polls, profiles, and moderation use wider grids/forms on laptop and stacked layouts on mobile.
- Touch targets, keyboard focus, overflow, safe-area spacing, and reduced motion are cross-cutting concerns.
- Rendering quality may respond to measured capability/viewport, but information architecture and task availability do not change.

## 8. Real-time lighting logic

`src/features/campus/lighting.ts` defines the pure `getLightingPhase(Date)` mapping and typed presets. Approved fixed demo ranges are dawn 05:00–06:59, day 07:00–16:59, sunset 17:00–18:59, and night 19:00–04:59. `CampusPage` owns `timeMode: local | dawn | day | sunset | night`; local mode rechecks every 60 seconds and on visibility changes, never per animation frame. Manual preview does not modify the system clock.

`SceneEnvironment` receives one phase preset and updates sky/fog, sun direction/colour/intensity, ambient/hemisphere intensity, and shadow intensity through Three.js refs. `Building` reuses its glass material for warm emissive windows only at night, so windows add no lights or draw calls. CSS phase attributes control HTML label/marker contrast independently of canvas brightness. Motion-allowed changes interpolate with frame deltas; reduced-motion changes are immediate and the existing demand-render loop is retained. The semantic selector, phase/range status, prototype disclaimer, and enabled return button make manual overrides obvious.

## 9. Performance and failure fallbacks

- Lazy-load Campus scene code and avoid rendering it on unrelated routes.
- Establish high/balanced/low quality presets and a non-3D fallback.
- Cap pixel ratio, shadow map size, reflection use, transparency, animated objects, and marker/label count.
- Reuse assets and avoid allocations in frame loops; do not trigger React state every frame.
- Reduce effects on mobile and when reduced motion is requested.
- Pause or reduce work when the scene is off-screen/document-hidden where practical.
- Handle WebGL/context failure with the semantic campus UI and a clear explanation.
- Measure bundle weight, frame responsiveness, input latency, and memory/resource cleanup on representative devices before adding detail.

## 10. Testing architecture

Once dependencies are approved:

- **Vitest:** pure lighting-phase mapping, filtering, validation, poll calculations, transaction transitions, and organisation-scoped repository queries.
- **React Testing Library:** accessible forms, navigation, listing/poll/message/planner interactions, panel/sheet state, error announcements, and reduced-motion behaviour.
- **Three.js-focused tests:** keep camera-bound and marker-selection logic in pure functions where possible; avoid brittle pixel snapshots as the main verification method.
- **Playwright later:** critical end-to-end flows, responsive navigation, keyboard use, touch-like viewport checks, and map fallback.
- **Manual testing:** visual map quality, real touch gestures, frame responsiveness, screen-reader workflow, lighting atmosphere, and assessment tasks.

The Stage 2 scaffold has TypeScript/build and ESLint checks, but no executable unit or component tests because Vitest and React Testing Library are not installed yet. Detailed scenarios are in `TEST_PLAN.md`.
