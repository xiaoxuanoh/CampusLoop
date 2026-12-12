# Append-only session log

New entries must be appended below earlier entries. Do not rewrite, reorder, or remove prior entries. Include date/time, objective, files changed, decisions, tests/checks, problems, open questions, and the next action.

---

## 2026-11-17 15:43:26 CST (+0800)

### Session objective

Initialise the documentation and project-decision baseline for the XEC campus-community assessment prototype, including optional read-only review agents. Do not scaffold, install dependencies, or implement application code.

### Files changed

Created:

- `.gitignore`
- `AGENTS.md`
- `README.md`
- `SESSION_LOG.md`
- `docs/PROJECT_BRIEF.md`
- `docs/PRODUCT_REQUIREMENTS.md`
- `docs/USER_FLOWS.md`
- `docs/MAP_DESIGN.md`
- `docs/ARCHITECTURE.md`
- `docs/DATA_MODEL.md`
- `docs/CONTENT_AND_SAFETY.md`
- `docs/ROADMAP.md`
- `docs/TEST_PLAN.md`
- `docs/OPEN_QUESTIONS.md`
- `.kimi-code/agents/product-consistency-reviewer.md`
- `.kimi-code/agents/ui-ux-reviewer.md`
- `.kimi-code/agents/threejs-performance-reviewer.md`

No existing working-tree files were modified or deleted.

### Decisions

- Retained the pre-existing `.git/` repository metadata; did not rerun Git initialisation or change remotes/history.
- Used CampusLoop only as a working project name.
- Prioritised the XEC pilot; retained `organisationId` as a future-facing data boundary without proposing full multi-organisation infrastructure.
- Proposed React, TypeScript, Vite, Three.js, React Three Fiber/Drei, plain CSS variables, local structured data, Vitest, React Testing Library, and later Playwright as suitable, with map performance/accessibility and campus-data accuracy as principal risks.
- Proposed React built-in state primitives and feature reducers initially; no additional state library.
- Specified semantic HTML interfaces alongside the lazy-loaded 3D scene, responsive panels/sheets, bounded camera controls, quality levels, and a non-3D fallback.
- Kept verification, messaging, payments, transactions, activities, navigation, reminders, and moderation as prototype simulations; no passwords, real payments, live positions, or official integrations.
- Marked uncertain campus facts **Requires confirmation** and treated pickup points as illustrative candidates until appropriate approval/sources exist.
- Configured all three custom agents with `override: false`, only Read/Grep/Glob tools, Bash denied, and no subagent delegation.

### Tests and checks

- Inspected the initial directory and `git status`: only `.git/` existed, with no commits and no working-tree project files.
- Verified all twelve product-function sections are present in `PRODUCT_REQUIREMENTS.md` (PR-01 through PR-79).
- Verified all eleven requested user flows are present in `USER_FLOWS.md`.
- Verified all eighteen requested entity interfaces are present in `DATA_MODEL.md`.
- Verified all eighteen roadmap stages are present in order in `ROADMAP.md`.
- Verified map design includes scene direction, locations, labels, camera, details, search/navigation, pickup mode, lighting, responsive behaviour, accessibility, performance, and confirmation needs.
- Verified test plan includes desktop, mobile, keyboard/screen reader, reduced motion, marketplace, messaging/transaction, polls, map, pickup/privacy, lighting, activities/planner, performance, safety, and user-testing scenarios.
- Verified content/safety document covers prohibited services, academic integrity, copyright, marketplace, food, harassment, fraud, reporting/blocking/moderation/review, dormitory privacy, live-location privacy, and prototype-data limits.
- Verified requested unresolved decisions are represented in `OPEN_QUESTIONS.md`.
- Checked custom-agent frontmatter against Kimi Code’s documented format and confirmed the three agents were discovered with the intended read-only profiles.
- No application build, unit test, browser test, package installation, or scaffold was run because no application exists in this stage.

### Problems

- The folder was not literally empty because `.git/` already existed. There was no existing application or working-tree user work, so the repository was preserved and reused.
- Git reported no commits on `main` and an unavailable/gone upstream ref. No remote or history operation was attempted because it was outside this task.
- No official campus sources were supplied or consulted; exact XEC facts remain unresolved rather than inferred.

### Open questions

`docs/OPEN_QUESTIONS.md` contains 26 tracked items, including the final name, assessment must-haves, navigation fidelity, Building F use, dormitory names, campus layout/facilities/hours, exact approved pickup landmarks, categories, food policy, tutoring/resource policy, manual coursework scope, target devices, performance budgets, and package versions.

### Next action

Stop for user approval. If approved, begin roadmap stage 2 with minimal React/TypeScript/Vite scaffolding only after exact dependency versions and package installation are approved; then complete the README setup section and run the standard checks.

---

## 2026-11-17 15:58:16 CST (+0800)

### Session objective

Complete roadmap Stage 2: a minimal React/TypeScript/Vite scaffold with approved pinned dependencies, reproducible setup, lint/build checks, and no product features or later-stage packages.

### Files changed

Created:

- `.editorconfig`
- `.nvmrc`
- `eslint.config.js`
- `index.html`
- `package.json`
- `package-lock.json`
- `src/App.tsx`
- `src/index.css`
- `src/main.tsx`
- `src/vite-env.d.ts`
- `tsconfig.json`
- `tsconfig.app.json`
- `tsconfig.node.json`
- `vite.config.ts`

Updated:

- `README.md` — current stage and verified setup/commands.
- `docs/ARCHITECTURE.md` — scaffold status and current test limitations.
- `docs/OPEN_QUESTIONS.md` — OQ-25 resolved with approved versions and compatibility decision.
- `docs/ROADMAP.md` — Stages 1–2 marked complete; Stage 3 identified as the next gated stage.
- `SESSION_LOG.md` — this entry appended.

`node_modules/` and `dist/` were generated locally and remain ignored; they are not source deliverables.

### Decisions

- User approved Stage 2 and the initial exact dependency set, then explicitly approved changing only TypeScript from 7.0.2 to 6.0.3 after npm reported typescript-eslint 8.73.0 requires TypeScript below 6.1.0.
- Installed React/React DOM 19.3.1, Vite 8.3.8, TypeScript 6.0.3, @vitejs/plugin-react 6.3.0, @types/react and @types/react-dom 19.3.0, ESLint 10.15.0, @eslint/js 10.0.1, typescript-eslint 8.73.0, eslint-plugin-react-hooks 7.1.1, eslint-plugin-react-refresh 0.5.8, and globals 17.14.0.
- Used exact direct versions, `package-lock.json`, npm `11.12.1` package-manager metadata, and `.nvmrc` with Node.js `25.9.0` for reproducibility.
- Used standard TypeScript project references, strict checking, flat ESLint configuration, and EditorConfig; did not add Prettier or another unapproved package.
- Kept the app to a semantic placeholder page. No router, responsive application shell, verification, product feature, map package, or test package was added.
- Added the standard Vite client declaration file to preserve strict side-effect-import checking for CSS.

### Tests and checks

- `node --version` / `npm --version`: Node.js 25.9.0 and npm 11.12.1 confirmed.
- Initial `npm install`: stopped with ERESOLVE because TypeScript 7.0.2 exceeded the typescript-eslint peer range; no force/legacy-peer bypass was used.
- `npm install` after approved TypeScript 6.0.3 change: passed; npm reported zero vulnerabilities.
- `npm ls --depth=0`: passed and confirmed every approved direct version.
- Initial `npm run build`: identified the missing Vite CSS/client declaration; fixed with `src/vite-env.d.ts`.
- `npm ci`: clean locked installation passed; npm reported zero vulnerabilities.
- Final `npm run lint`: passed.
- Final `npm run build`: TypeScript checks and Vite production build passed (16 modules; main JS 219.85 kB, 68.73 kB gzip).
- Development-server smoke check: `npm run dev` served HTTP 200 at a local test port, with the React root and `/src/main.tsx` entry point present; temporary server was stopped.
- Final `git status --short`: only intended untracked source/documentation/config files; dependency/build output remained ignored.
- No unit/component/browser tests ran because those test packages are not installed in Stage 2.

### Problems

- TypeScript 7.0.2 was incompatible with the approved typescript-eslint 8.73.0 peer range. Resolved transparently with user-approved TypeScript 6.0.3.
- TypeScript initially rejected the CSS side-effect import because the standard Vite client declaration was absent. Added `src/vite-env.d.ts`; build then passed.
- No campus or product decisions were needed for this scaffold stage.

### Open questions

OQ-25 is resolved. Other items in `docs/OPEN_QUESTIONS.md` remain unchanged, including final naming, assessment scope, campus facts, policies, target devices, persistence, and map decisions.

### Next action

Stop for review and approval of Stage 2. If approved, begin Stage 3: responsive application shell with the five primary destinations and accessible laptop/mobile navigation. Ask separately before adding any router or other dependency.

---

## 2026-11-17 16:09:47 CST (+0800)

### Session objective

Complete roadmap Stage 3: a responsive public/authenticated-preview shell with five primary destinations, accessible navigation and focus states, design tokens, and placeholder pages, without new dependencies or feature implementation.

### Files changed

Created:

- `src/app/AppShell.tsx`
- `src/app/PublicWelcome.tsx`
- `src/app/navigation.ts`
- `src/components/PagePlaceholder.tsx`
- `src/components/SkipLink.tsx`

Updated:

- `src/App.tsx` — native hash-route handling, document titles, and route-change focus.
- `src/index.css` — shared design tokens, public/shell styling, laptop/mobile navigation, focus, safe-area, and reduced-motion rules.
- `README.md` — Stage 3 status and current limitations.
- `docs/ARCHITECTURE.md` — implemented shell, native hash navigation, and public-preview boundary.
- `docs/ROADMAP.md` — Stage 3 completion and Stage 4 next action.
- `docs/TEST_PLAN.md` — current check coverage and absence of a persistent automated test suite.
- `SESSION_LOG.md` — this entry appended.

### Decisions

- Used native hash links (`#welcome`, `#home`, `#market`, `#campus`, `#messages`, `#profile`) instead of adding a router dependency.
- Built separate public and authenticated-preview components. The Preview application shell link is explicitly not verification; Stage 4 remains necessary.
- Used one navigation definition and one responsive component tree for laptop top navigation and mobile five-item bottom navigation.
- Added shared SkipLink and PagePlaceholder primitives, semantic landmarks, `aria-current`, visible link focus, and route-change main focus.
- Initial page load does not steal focus. Route changes focus main without scrolling it into an offset position, then return to page top.
- Kept all five pages as placeholders; no Home, Market, Campus, Messages, Profile, verification, or map feature behaviour was implemented.
- Added no packages and made no changes to the approved dependency lockfile.

### Tests and checks

- `npm run lint`: passed after final changes.
- `npm run build`: TypeScript and Vite production build passed (21 modules; main JS 225.21 kB, 70.40 kB gzip).
- Real headless-Chrome checks through the development server verified public entry, all five destination links, exactly one current-page state per route, document/hash updates, and route-change focus.
- Keyboard check verified first Tab reaches the skip link and Enter focuses main content without changing the route.
- Device-emulation checks at 1440×1000, 390×844, and 320×700 verified no horizontal overflow and five visible fixed mobile navigation items.
- Reduced-motion emulation verified smooth scrolling is disabled.
- Exit-preview check verified return to the public welcome at page top.
- Desktop and mobile screenshots were visually inspected. Temporary screenshots, browser profiles, and logs were removed after review.
- No persistent automated unit/component/Playwright suite was added because those dependencies are not approved or installed.

### Problems

- Initial Chrome `--window-size=390` capture used a wider layout viewport and produced a misleading cropped mobile image. Re-ran with Chrome device-metrics emulation; actual 390 px and 320 px layouts passed.
- Two temporary browser-harness selector-quoting errors interrupted early check attempts; corrected the harness and completed all checks. These were not application failures.
- Programmatic main focus initially produced a browser outline and initial focus could bypass the skip link. Refined focus behaviour and removed the non-interactive main outline while retaining visible interactive-link focus.

### Open questions

All unresolved items in `docs/OPEN_QUESTIONS.md` remain unchanged. Stage 3 did not require campus facts, final policy choices, or persistence decisions.

### Next action

Stop for Stage 3 review. If approved, implement Stage 4 mock XJTLU email/code verification with accessible validation and clear prototype-only wording, preserving the existing shell and avoiding new dependencies.

---

## 2026-11-17 16:19:40 CST (+0800)

### Session objective

Complete roadmap Stage 4: simulated XJTLU student/staff email recognition, mock verification-code entry, accessible validation/recovery, and an in-memory local preview session without passwords or official integration.

### Files changed

Created:

- `src/features/verification/MockVerification.tsx`
- `src/features/verification/verification.ts`
- `src/types/member.ts`

Updated:

- `src/App.tsx` — local preview session, verification guard, student/staff entry, exit, and guarded document titles.
- `src/app/PublicWelcome.tsx` — XEC welcome content and the mock verification form.
- `src/app/AppShell.tsx` — member-type preview badge and session exit.
- `src/index.css` — verification forms, errors, code display, interactive focus, and screen-reader status styling.
- `README.md` — Stage 4 status and demonstration code.
- `docs/ARCHITECTURE.md` — implemented verification and in-memory route guard.
- `docs/OPEN_QUESTIONS.md` — verification reset behaviour recorded; later collection persistence remains open.
- `docs/ROADMAP.md` — Stage 4 completion and Stage 5 next action.
- `docs/TEST_PLAN.md` — current verification/browser-check coverage.
- `SESSION_LOG.md` — this entry appended.

### Decisions

- Recognise `@student.xjtlu.edu.cn` as student and `@xjtlu.edu.cn` as staff using trimmed, case-insensitive domain matching.
- Display demonstration code `246810` in the interface; no real email is sent.
- Keep codes valid for five minutes and provide incorrect, malformed, expired, and resend recovery states.
- Request no passwords and explicitly state no XJTLU SSO connection or official service status.
- Store only the member type in an in-memory preview session. Refresh resets verification; direct member links without a session display public verification.
- Preserve native hash navigation and all five existing placeholder destinations.
- Added no dependencies and did not change the lockfile.

### Tests and checks

- Final `npm run lint`: passed.
- Final `npm run build`: TypeScript and Vite production build passed (23 modules; main JS 229.04 kB, 71.60 kB gzip).
- Real Chrome verification exercised empty, malformed, and unsupported email errors; student and staff success; code format and incorrect-code errors; simulated expiry; resend; entry; and exit.
- Confirmed no password input, visible demonstration code, code-step focus, five-item navigation after entry, and correct student/staff badges.
- Confirmed refresh resets the session and an unverified direct `#market` link shows public verification with the correct document title.
- Desktop and 390 px mobile email/code steps passed overflow checks and were visually reviewed. Temporary screenshots, browser profile, and logs were removed.
- No persistent automated test suite was added.

### Problems

- TypeScript initially rejected the email-validation result because its union did not guarantee a member type after error handling. Replaced it with an explicit `ok: true/false` discriminated union; final checks passed.
- No dependency, campus-information, or external-service issues occurred.

### Open questions

Future product-collection persistence/reset behaviour remains OQ-04; verification itself intentionally resets on refresh. Other open questions remain unchanged.

### Next action

Fourteen stages remain. Stop for Stage 4 review. If approved, begin Stage 5: Home dashboard composed from local structured example data, with no new dependency currently required.

---

## 2026-11-17 16:30:57 CST (+0800)

### Session objective

Complete roadmap Stage 5: a personalised, responsive Home dashboard composed from structured XEC example data with working links and explicit prototype/campus uncertainty labels.

### Files changed

Created:

- `src/data/xec/home.ts`
- `src/features/home/HomePage.tsx`
- `src/types/home.ts`

Updated:

- `src/app/AppShell.tsx` — renders HomePage for the Home destination and preserves placeholders elsewhere.
- `src/index.css` — dashboard grid, map illustration, activity/deadline/poll/listing/quick-link cards, and responsive stacking.
- `README.md` — Stage 5 status and current limitations.
- `docs/ARCHITECTURE.md` — implemented Home and organisation-scoped typed fixture decisions.
- `docs/ROADMAP.md` — Stage 5 completion and Stage 6 next action.
- `docs/TEST_PLAN.md` — current Home/browser-check coverage.
- `SESSION_LOG.md` — this entry appended.

### Decisions

- Added seven overview modules: illustrative map hero, community announcement, upcoming activity, coursework reminder, current Buy-or-Skip poll, recommended listings, and quick links.
- Used typed local view data with stable IDs and `organisationId: "xec"`; activity/deadline/poll dates are generated relative to the demonstration date.
- Used fictional member name Alex and clearly labelled example activities, listings, organiser, availability, and announcement.
- Kept map geometry explicitly illustrative and stated that exact public pickup landmarks require confirmation.
- Made map, activity, listing, and quick links navigate to the relevant existing destination. Poll and planner cards are informative/read-only until Stages 14 and 13 rather than offering dead actions.
- Derived poll percentages from example vote counts and provided textual totals alongside the result bar.
- Added no packages and made no lockfile changes.

### Tests and checks

- `npm run lint`: passed.
- `npm run build`: TypeScript and Vite production build passed (25 modules; main JS 236.47 kB, 73.42 kB gzip).
- Real Chrome verification-to-Home flow passed.
- Confirmed all seven dashboard modules, two recommended listings, three quick links, valid relative fixture dates, 60 poll votes, and 70/30 result text.
- Exercised map, activity-location, listing, and all three quick links; each reached the correct destination.
- Confirmed no horizontal overflow at desktop, 390 px, or 320 px and full-width stacked mobile modules.
- Desktop and full-page mobile screenshots were visually inspected. The fixed bottom navigation appears at the initial viewport position in full-page capture, which is a screenshot-capture characteristic rather than page flow.
- Temporary screenshots, browser profiles, and logs were removed. No persistent automated test suite was added.

### Problems

- A browser-harness assertion incorrectly expected `grid-column: span 12` to appear in `gridColumnEnd`; replaced it with a direct card/main width comparison. The application layout passed.
- No product, dependency, or campus-data blockers occurred.

### Open questions

Home module priority remains subject to user testing under OQ-21. Other open questions are unchanged; Home fixtures do not resolve official campus information or policy decisions.

### Next action

Thirteen stages remain. Stop for Stage 5 review. If approved, begin Stage 6: Marketplace, reusing Home listing examples in a shared local collection and implementing browse/search/filter, details, save, sale, and request flows without new dependencies.

---

## 2026-11-17 16:42:57 CST (+0800)

### Session objective

Complete roadmap Stage 6: core local Marketplace browsing, search/filter, details, saving, sale/request creation, tutoring/resource distinctions, and visible safety/policy guidance without transaction implementation or new dependencies.

### Files changed

Created:

- `src/data/xec/marketplace.ts`
- `src/types/marketplace.ts`
- `src/features/marketplace/MarketplaceContext.tsx`
- `src/features/marketplace/marketplaceStore.ts`
- `src/features/marketplace/MarketplacePage.tsx`
- `src/features/marketplace/ListingCard.tsx`
- `src/features/marketplace/ListingDetail.tsx`
- `src/features/marketplace/ListingForm.tsx`
- `src/features/marketplace/listingFormat.ts`

Updated:

- `src/App.tsx` — scoped MarketplaceProvider around the authenticated shell.
- `src/app/AppShell.tsx` — renders MarketplacePage for Market.
- `src/data/xec/home.ts` — Home recommendations reuse shared marketplace fixtures.
- `src/features/home/HomePage.tsx` — optional price formatting for shared listing data.
- `src/types/home.ts` — compatible shared listing view fields.
- `src/index.css` — marketplace grid, filters, details, forms, live preview, policy notices, and responsive layouts.
- `README.md`, `docs/ARCHITECTURE.md`, `docs/DATA_MODEL.md`, `docs/ROADMAP.md`, `docs/TEST_PLAN.md` — Stage 6 implementation/decisions/status.
- `SESSION_LOG.md` — this entry appended.

### Decisions

- Added nine shared examples: physical sales, item request, subject tutoring, language practice, original notes, study-guide/template, and student-created recorded lesson.
- Used a unified local `MarketplaceListing` UI type with sale/request/tutoring/resource kinds, documented as a simplification without weakening distinct learning rules.
- Added all nine proposed categories, with Tutoring and Original Study Resources separate and no generic Services category. Final category/food policy remains visibly unresolved.
- Added search, category filter, saved-only filter, empty-state reset, details, save/unsave, and contact links to Messages.
- Added sale/request creation with validation, live preview, local IDs, own-post state, and in-memory persistence across primary navigation.
- Required explicit integrity/originality confirmation for tutoring/resource creation; detail pages show integrity, copyright, food, public-pickup, and no-payment boundaries as relevant.
- Pickup selection, purchase intent, transaction status, completion, and ratings remain excluded until Stage 7.
- Added no dependencies or lockfile changes.

### Tests and checks

- Final `npm run lint`: passed.
- Final `npm run build`: TypeScript and Vite production build passed (34 modules; main JS 253.65 kB, 77.66 kB gzip).
- Real Chrome checks passed for all nine examples, no Services option, search, category filters, empty results/reset, listing details, and safety wording.
- Saved a listing, opened Messages, returned to Market, and confirmed saved state persisted; new posts also survived Home/Market navigation.
- Created sale and request posts and confirmed details, budget context, local status, and browse visibility.
- Verified tutoring creation is rejected without the learning-rule checkbox and succeeds after confirmation.
- Desktop and mobile screenshots were reviewed, including a dedicated 390 px browse-grid capture; 390 px and 320 px overflow checks passed.
- Temporary screenshots, browser profiles, and logs were removed. No persistent automated test suite was added.

### Problems

- ESLint Fast Refresh rejected a component file that also exported the context hook. Separated context access from the provider.
- The first separation used a filename differing only by case, which TypeScript could not include reliably on the case-insensitive filesystem. Renamed it to `marketplaceStore.ts`; final lint/build passed.
- No campus-data or external-service calls were made.

### Open questions

Final marketplace categories (OQ-13), food policy (OQ-14), tutoring/resource policy (OQ-15), and exact pickup landmarks (OQ-11) remain unresolved. Later collection persistence remains OQ-04.

### Next action

Twelve stages remain. Stop for Stage 6 review. If approved, begin Stage 7: local Messages and transaction coordination linked to listings, public pickup/time selection, completion, and ratings without real messaging or payments.

---

## 2026-11-17 16:53:26 CST (+0800)

### Session objective

Complete roadmap Stage 7: listing-linked local Messages and simulated transaction coordination, including intent, seller response, public pickup/time selection, records, completion, ratings, and report/block entries without real messaging or payments.

### Files changed

Created:

- `src/types/messaging.ts`
- `src/data/xec/coordination.ts`
- `src/features/messaging/MessagingContext.tsx`
- `src/features/messaging/messagingStore.ts`
- `src/features/messaging/MessagesPage.tsx`
- `src/features/messaging/ConversationThread.tsx`
- `src/features/messaging/TransactionPanel.tsx`

Updated:

- `src/App.tsx` — MessagingProvider inside MarketplaceProvider.
- `src/app/AppShell.tsx` — renders MessagesPage.
- `src/features/marketplace/ListingDetail.tsx` — contact selects/creates the listing-linked conversation before navigation.
- `src/index.css` — conversation list/thread, messages, location cards, transaction record, coordination/rating forms, and responsive layouts.
- `README.md`, `docs/ARCHITECTURE.md`, `docs/DATA_MODEL.md`, `docs/ROADMAP.md`, `docs/TEST_PLAN.md` — Stage 7 implementation/decisions/status.
- `SESSION_LOG.md` — this entry appended.

### Decisions

- Added an initial realistic lamp conversation and local creation/reuse of listing-linked conversations from Market.
- Added local text composer, listing context, transaction updates, and public pickup location cards linked to Campus.
- Used three precise public illustrative pickup candidates: Building A main entrance, Building D reception, and Dormitory 1 public entrance. All are explicitly `illustrativeCandidate` and require confirmation; no rooms/private/live locations exist.
- Centralised transaction transitions in MessagingProvider: intent, seller confirmation/decline, coordination, ready-to-meet, completion, cancellation, and one post-completion rating.
- Completion requires ready-to-meet state with both pickup and time; ratings require completed state and are not repeatable.
- Mock records include participants, listing reference, pickup/time, current status, status history, completion, and optional rating/feedback. No payment fields or funds-held language exist.
- Added local-only report and block/unblock controls; blocking disables the composer without claiming external prevention.
- State survives in-session navigation and resets on exit/refresh. No packages were added.

### Tests and checks

- Final `npm run lint`: passed.
- Final `npm run build`: TypeScript and Vite production build passed (41 modules; main JS 269.22 kB, 81.17 kB gzip).
- Real Chrome flow passed from Market contact to the correct listing conversation and local composer.
- Verified intent, seller confirmation, pickup selection, the same Building A entity in location card/record, meeting selection, and ready-to-meet state.
- Opened Campus from the location card, returned to Messages, and confirmed transaction state persisted.
- Verified completion, rating availability, 5/5 feedback submission, duplicate-form removal, and status history.
- Verified local report, block disabling the composer, and unblock.
- Verified seller-decline path, no rating form, and no cancel action after decline.
- Desktop/mobile screenshots were reviewed; 390 px and 320 px overflow checks passed. Temporary artifacts were removed.
- No persistent automated test suite was added.

### Problems

- Strict TypeScript identified a missing optional conversation `lastMessageAt` and overly narrow intermediate transaction inference. Added the optional field and explicit `Transaction` annotations; final checks passed.
- The first browser harness attempted to cancel a declined transaction even though that action is correctly unavailable. Changed the assertion to verify the action is absent; all checks passed.

### Open questions

Exact pickup approval/landmarks (OQ-11), final policies, and future persistence remain unresolved. Stage 7 fixtures do not establish official campus approval.

### Next action

Eleven stages remain. Stop for Stage 7 review. Stage 8 requires separate approval to install exact compatible versions of Three.js, React Three Fiber, and Drei before building the lazy-loaded basic campus scene.

---

## 2026-11-17 20:26:36 CST (+0800)

### Session objective

Complete roadmap Stage 8 with approved Three.js dependencies and a lazy-loaded basic XEC architectural scene, bounded camera/reset, reduced motion, responsive rendering, and semantic fallback.

### Files changed

Created:

- `src/types/campus.ts`
- `src/data/xec/campusLocations.ts`
- `src/features/campus/CampusPage.tsx`
- `src/features/campus/SceneBoundary.tsx`
- `src/features/campus/useReducedMotion.ts`
- `src/features/campus/scene/CampusScene.tsx`
- `src/features/campus/scene/Building.tsx`
- `src/features/campus/scene/CameraRig.tsx`
- `src/features/campus/scene/Landscape.tsx`

Updated:

- `src/app/AppShell.tsx` — renders CampusPage.
- `src/index.css` — scene controls/layout, semantic list, fallback, and mobile scene.
- `package.json` / `package-lock.json` — approved exact map packages.
- `README.md`, `docs/ARCHITECTURE.md`, `docs/MAP_DESIGN.md`, `docs/OPEN_QUESTIONS.md`, `docs/ROADMAP.md`, `docs/TEST_PLAN.md` — Stage 8 implementation/decisions/status.
- `SESSION_LOG.md` — this entry appended.

### Decisions

- User explicitly approved and installed `three 0.187.0`, `@react-three/fiber 9.8.2`, `@react-three/drei 10.7.9`, and development-only `@types/three 0.187.0`; npm reported zero vulnerabilities.
- Built an asset-free illustrative scene with Buildings A–G/H/J/M, Dormitories 1–4, gym/stadium/outdoor sports, river/roads/paths/bridge/gardens, eight trees, and four student figures. No official geometry or names are claimed.
- Used reusable building meshes, instanced repeated details, capped DPR 1–1.5, one 1024 shadow map, and demand rendering under reduced motion.
- Camera controls use distance 18–58, target X ±8/Z ±6, polar 30°–73.5°, and azimuth ±60°; Reset restores deterministic default framing.
- Added a semantic 19-location list, explicit 3D/list switch, Suspense loading state, and error boundary/fallback for WebGL failure.
- Kept building labels/selection/details/navigation for Stage 9 and pickup/time modes for Stages 10–11.

### Tests and checks

- Final `npm run lint`: passed.
- Final `npm run build`: passed with a visible large-chunk warning. Main JS 276.25 kB (83.53 kB gzip); lazy CampusScene 942.13 kB (249.33 kB gzip).
- `npm ls` confirmed all four exact approved map packages.
- Real WebGL2 rendering succeeded in headless Chrome/SwiftShader; desktop and 390 px mobile screenshots were visually reviewed.
- A 45-frame headless software-renderer sample averaged 16.66 ms, approximately 60 fps. This is a local smoke measurement, not a cross-device performance guarantee.
- Zoom and pan changed the rendered scene; Reset restored a deterministic reduced-motion image.
- List mode removed the canvas and preserved all 19 semantic locations. Three Market/Campus cycles left no canvas off-route and exactly one on return.
- Forced WebGL-disabled test showed the fallback alert and all 19 locations without a canvas.
- Temporary screenshots, browser profiles, and logs were removed. No persistent automated test suite was added.

### Problems

- Initial browser assertion ran before the lazy scene mounted; replaced it with an explicit canvas wait.
- Early gesture coordinates were outside the canvas and drag-selected page text. Corrected coordinates and cleared selection before pixel comparison; scene/reset then passed.
- Initial forced-fallback reload cleared the mock session. Dedicated WebGL-disabled test re-verified before checking fallback and passed.
- Three.js/Fiber emitted upstream deprecation warnings for `THREE.Clock` and legacy `PCFSoftShadowMap`; Three.js used PCFShadowMap automatically. Scene checks passed; these remain non-blocking compatibility notes for future upgrades.

### Open questions

All campus geometry, Building F use, dormitory names, facilities, landscape, and pickup details remain unconfirmed. Scene quality controls (OQ-26), target performance budgets, and map navigation fidelity remain open. OQ-27 records the resolved Stage 8 package set.

### Next action

Ten stages remain. Stop for Stage 8 review. If approved, begin Stage 9: readable building labels, hover/tap selection, search/filter, responsive details, activities, and simulated navigation without new packages.

---

## 2026-11-17 20:50:53 CST (+0800)

### Session objective

Complete roadmap Stage 9: readable campus labels, mesh hover/click selection, semantic search/filter, responsive building details, activity/pickup links, and simulated navigation without new dependencies or invented campus facts.

### Files changed

Created:

- `src/features/campus/LocationPanel.tsx`
- `src/features/campus/scene/LabelProjection.tsx`
- `src/features/campus/scene/SimulatedRoute.tsx`

Updated:

- `src/App.tsx` — hash routes preserve optional location query parameters.
- `src/features/campus/CampusPage.tsx` — shared selection state, search/filter, semantic results, overlay labels, and route state.
- `src/features/campus/scene/CampusScene.tsx` — hover/selection props, route, and label projection.
- `src/features/campus/scene/Building.tsx` — pointer events, highlight/selected ring.
- `src/features/home/HomePage.tsx` — activity deep link selects Building A.
- `src/features/messaging/ConversationThread.tsx` — pickup cards deep-link to their building.
- `src/index.css` — projected labels, search/filter, desktop panel/mobile bottom sheet, and route status.
- `README.md`, `docs/ARCHITECTURE.md`, `docs/MAP_DESIGN.md`, `docs/ROADMAP.md`, `docs/TEST_PLAN.md` — Stage 9 implementation/status.
- `SESSION_LOG.md` — this entry appended.

### Decisions

- Added fourteen fixed-size projected labels for Buildings A–G/H/J/M and Dormitories 1–4.
- Replaced initial per-label Drei `Html` roots with one non-interactive HTML overlay outside the canvas. `LabelProjection` updates stable `data-location-id` elements each frame without React state updates.
- Mesh hover uses emissive highlighting and a ring; click/tap and semantic buttons share the same selected location state.
- Added text search across location names, the example activity, and pickup candidates, plus type filters and no-result recovery.
- Location details include building letter, illustration placeholder, unconfirmed facilities/hours, example activity where available, candidate pickup status, Navigate here, and More detail. No unknown facts are filled in.
- Desktop uses a right panel; mobile uses a dismissible bottom sheet. Escape/close returns focus to search.
- Navigate here displays an illustrative direct route from a scene point, never live location or official/indoor wayfinding.
- Added no packages or lockfile changes.

### Tests and checks

- Final `npm run lint`: passed.
- Final `npm run build`: passed; main JS 281.94 kB (84.82 kB gzip), lazy CampusScene 963.24 kB (255.72 kB gzip), with the documented large-chunk warning.
- Real Chrome confirmed fourteen projected labels and actual Building A mesh hover/click selection.
- Verified activity/pickup details, simulated route show/hide, Escape close/focus return, activity search, residential/academic filters, and no-result reset.
- Zoom retained visible/readable labels. Home activity deep link selected Building A correctly.
- Mobile details used fixed bottom-sheet presentation without overflow; non-3D list selection also opened Building A.
- Desktop and mobile screenshots were visually inspected; temporary artifacts were removed.
- No persistent automated test suite was added.

### Problems

- Initial Drei `Html` labels produced repeated development StrictMode root-unmount warnings and only 13/14 mounted labels. Replaced them with the projected HTML overlay; all labels and interactions passed.
- Several early harness assertions ran before Suspense/projection completed. Replaced them with waits for canvas plus projected transforms.
- React Hooks immutability checks rejected prop/ref-map mutations. Removed the map and query stable `data-location-id` DOM elements directly in the frame loop instead of weakening lint rules.

### Open questions

Official campus details and navigation fidelity remain unresolved. The direct route is illustrative and does not answer OQ-03. Building F use, dormitory names, facilities/hours, and pickup approval remain unconfirmed.

### Next action

Nine stages remain. Stop for Stage 9 review. If approved, begin Stage 10: pickup/drop-off mode with candidate markers at Buildings A–G and Dormitories 1–4, matching text choices, and transaction integration.

---

## 2026-11-17 21:08:54 CST (+0800)

### Session objective

Complete roadmap Stage 10: a dedicated pickup/drop-off map mode with prominent candidate markers at Buildings A–G and Dormitories 1–4, matching semantic choices, privacy safeguards, and active-transaction integration.

### Files changed

Created:

- `src/features/campus/PickupPointPanel.tsx`
- `src/features/campus/scene/PickupMarker.tsx`

Updated:

- `src/types/messaging.ts` — pickup positions.
- `src/data/xec/coordination.ts` — eleven shared illustrative candidates with positions derived from building fixtures.
- `src/features/campus/CampusPage.tsx` — pickup mode, shared marker/text selection, details, and transaction action.
- `src/features/campus/scene/CampusScene.tsx` — marker layer and pickup-specific interaction.
- `src/features/campus/scene/Building.tsx` — ordinary-building dimming/disabled interaction in pickup mode.
- `src/features/campus/scene/LabelProjection.tsx` — projected pickup labels alongside building labels.
- `src/features/messaging/ConversationThread.tsx` — location cards deep-link to exact pickup candidates.
- `src/index.css` — pickup controls, labels, panel, and visual hierarchy.
- `README.md`, `docs/ARCHITECTURE.md`, `docs/MAP_DESIGN.md`, `docs/ROADMAP.md`, `docs/TEST_PLAN.md` — Stage 10 implementation/status.
- `SESSION_LOG.md` — this entry appended.

### Decisions

- Expanded candidates from three to eleven: main entrances for A–G and public entrances for Dormitories 1–4, with D reception as the alternative public landmark.
- All points remain `illustrativeCandidate`; exact landmarks and approval require confirmation. No room numbers, private residential details, or live positions are modelled.
- Pickup mode dims ordinary buildings/labels and disables normal building selection while prominent orange 3D markers and projected labels become dominant.
- Marker and semantic text selection share one responsive details panel. Dormitory filters return exactly four public-entrance candidates.
- Eligible active transactions can accept a candidate and return to Messages; the same entity updates the transaction record and location card.
- Added no packages or lockfile changes.

### Tests and checks

- Final `npm run lint`: passed.
- Final `npm run build`: passed; main JS 287.24 kB (85.82 kB gzip), lazy CampusScene 964.80 kB (256.07 kB gzip), with the documented warning.
- Real Chrome confirmed eleven projected markers/text choices, ordinary-label opacity 0.2, and complete semantic list.
- Verified dormitory privacy wording, candidate-not-approved status, residential filter/search, and responsive panel.
- Started/seller-confirmed a transaction, selected Building A through an actual 3D marker, and returned to Messages with the same pickup in record/card.
- Verified pickup deep link, transaction status in panel, and fixed mobile bottom sheet without overflow.
- Desktop/mobile screenshots were visually reviewed; temporary artifacts were removed.

### Problems

- Returning through primary navigation opens default `#campus`, so an early test incorrectly expected pickup mode to persist. Confirmed that deep pickup links restore the mode and adjusted the user flow to reactivate it after normal Campus navigation.
- No rendering, dependency, privacy, or transaction-state blockers remain.

### Open questions

Exact landmarks and approval (OQ-11), official dormitory names (OQ-07), Building F use (OQ-06), and all campus geometry remain unresolved. Candidates are not official safety endorsements.

### Next action

Eight stages remain. Stop for Stage 10 review. If approved, begin Stage 11: local-time lighting with dawn/day/sunset/night, manual preview, window illumination, contrast, and reduced motion.

---

## 2026-11-18 13:37:50 CST (+0800)

### Session objective

Complete roadmap Stage 11: local-time campus lighting, dawn/day/golden-hour/night manual previews, environmental presets, night-only window illumination, readable labels, and reduced-motion behaviour without new dependencies.

### Files changed

Created:

- `src/features/campus/lighting.ts` — pure local-time phase mapping and typed scene presets.
- `src/features/campus/scene/SceneEnvironment.tsx` — interpolated sky, fog, ambient/hemisphere light, sun, and shadow controller.

Updated:

- `src/features/campus/CampusPage.tsx` — local clock state, 60-second/visibility refresh, semantic manual-preview controls, and phase status.
- `src/features/campus/scene/CampusScene.tsx` — scene lighting props, phase/window state, and accessible phase wording.
- `src/features/campus/scene/Building.tsx` — reused glass materials for phase colour and night-only emissive windows.
- `src/index.css` — preview controls, phase-specific label/marker contrast, responsive layout, and reduced-motion transitions.
- `README.md`, `docs/ARCHITECTURE.md`, `docs/MAP_DESIGN.md`, `docs/ROADMAP.md`, `docs/TEST_PLAN.md` — Stage 11 implementation, decisions, limitations, and verification.
- `docs/OPEN_QUESTIONS.md` — OQ-23 resolved with the user-approved ranges.
- `SESSION_LOG.md` — this entry appended.

### Decisions

- User approved fixed local-time demo ranges: dawn 05:00–06:59, day 07:00–16:59, sunset 17:00–18:59, and night 19:00–04:59. They are not sunrise/sunset calculations or official campus information.
- Local time is the default. A semantic select and separate return button expose manual preview and restoration; the current phase/range and non-live disclaimer remain visible.
- Local phase rechecks every 60 seconds and on visibility changes. Manual preview never changes the system clock, and no animation-frame React state updates were introduced.
- Sky/fog, sun position/colour/intensity, ambient/hemisphere lighting, shadow intensity, and label contrast vary by phase. Ordinary motion interpolates; reduced motion is immediate and retains demand rendering.
- Existing glass materials emit warm light only at night. No additional window lights, draw calls, packages, or lockfile changes were added.

### Tests and checks

- Final `npm run lint`: passed.
- Final `npm run build`: passed. Main JS 290.00 kB (86.72 kB gzip); CSS 34.49 kB (6.50 kB gzip); lazy CampusScene 966.82 kB (256.69 kB gzip). The documented large-chunk warning remains visible.
- Real headless-Chrome/SwiftShader checks passed eleven exact phase boundaries, local-time default, 60-second timer registration, return to local time, and controlled local-clock updates through all phases.
- All four real WebGL previews passed with fourteen visible labels and correct night-only window state. Computed building-label contrast was 11.15:1 for dawn/day, 11.45:1 for sunset, and 14.25:1 for night.
- Night pickup mode retained eleven semantic choices, de-emphasised ordinary labels, and passed marker contrast. Three Market/Campus cycles left no off-route canvas and one canvas on return.
- Reduced-motion phase changes and immediate CSS transitions passed. A clean emulated mobile load explicitly confirmed a 390 px layout viewport, no horizontal overflow, one rendered night canvas, and five primary navigation items.
- Desktop dawn/day/sunset/night/pickup, reduced-motion night, and mobile night screenshots were visually reviewed. No browser runtime or console errors occurred. Temporary screenshots, scripts, profiles, and logs were removed; no persistent automated test suite was added.

### Problems

- ESLint initially rejected direct scene/fog mutation in `SceneEnvironment`. Replaced scene-object access with Three.js refs and reran lint successfully without weakening rules.
- The first browser harness incorrectly expected lighting data attributes on the `<canvas>`; React Three Fiber places them on its wrapper. Corrected selectors after confirming that the scene had rendered and no browser errors existed.
- Mid-session desktop-to-mobile emulation produced a misleading expanded layout viewport and an incomplete capture. A fixed 390 px CSS viewport and then a clean mobile-emulated reload separated the harness issue from the app; the final explicit 390 px check and visual scene review passed.

### Open questions

Official campus geometry/details, Building F use, dormitory names, pickup approval, target devices/performance budgets, and quality-control choice remain unresolved. Fixed lighting ranges are approved prototype decisions, not live conditions. Vitest, React Testing Library, and Playwright remain uninstalled pending their relevant stages and approval.

### Next action

Seven stages remain. Stop for Stage 11 review. If approved, begin Stage 12: example campus activity discovery, availability, local registration/reminders, and map-location links without Outlook or official event-feed claims.

---

## 2026-11-18 13:59:30 CST (+0800)

### Session objective

Complete roadmap Stage 12: a fictional XEC activity collection with all requested categories, detailed discovery cards, availability states, local registration/reminders, and shared Home/Campus location links.

### Files changed

Created:

- `src/types/activity.ts` — organisation-scoped activity and local view-model types.
- `src/data/xec/activities.ts` — eight relative-dated fictional activities across seven categories plus full/cancelled examples.
- `src/features/activities/ActivitiesContext.tsx` — local registered/reminded ID state and transition guards.
- `src/features/activities/activityStore.ts` — separated context access.
- `src/features/activities/activityFormat.ts` — category, date/time, and availability formatting.
- `src/features/activities/ActivityCard.tsx` — details and guarded prototype actions.
- `src/features/activities/ActivitiesPage.tsx` — search/category/status filters, deep-link focus, notices, and empty recovery.

Updated:

- `src/App.tsx` — `ActivitiesProvider`, focused activities route, and page title.
- `src/app/AppShell.tsx` — activity view without a sixth primary destination.
- `src/data/xec/home.ts`, `src/types/home.ts` — removed the duplicated activity fixture.
- `src/features/home/HomePage.tsx` — shared activity card and reminder continuity.
- `src/features/campus/CampusPage.tsx` — shared activity search and collection link.
- `src/features/campus/LocationPanel.tsx` — all activities for the selected location with return links.
- `src/index.css` — responsive activity filters/cards, statuses, actions, and location activity lists.
- `README.md`, `docs/ARCHITECTURE.md`, `docs/DATA_MODEL.md`, `docs/MAP_DESIGN.md`, `docs/ROADMAP.md`, `docs/TEST_PLAN.md`, `docs/OPEN_QUESTIONS.md` — Stage 12 implementation/status and current reset limitation.
- `SESSION_LOG.md` — this entry appended.

### Decisions

- Added focused `#activities` and `#activities?activity=<id>` routes linked from Home and Campus; the five primary destinations remain unchanged.
- Eight fictional activities cover university, workshop, first-aid, society, sports, competition, and informal student-organised categories. One full and one cancelled example demonstrate unavailable states; every organiser is explicitly an example.
- Dates generate relative to demo time so examples remain upcoming. Locations reuse unconfirmed illustrative building IDs and are not official venue claims.
- Registration is reversible for upcoming activities and adjusts derived remaining capacity. Full activities reject registration but allow reminders; cancelled activities reject both.
- `ActivitiesProvider` shares local registered/reminded ID sets with Home. State survives in-session navigation and resets on exit/refresh; no real place, notification, Outlook event, or official registration is created.
- Activity links select the building on Campus, whose semantic panel links back to the focused activity. No separate 3D activity-marker layer was added in this stage.
- Added no packages or lockfile changes.

### Tests and checks

- Final `npm run lint`: passed.
- Final `npm run build`: passed. Main JS 301.37 kB (89.42 kB gzip); CSS 37.76 kB (6.94 kB gzip); lazy CampusScene 966.82 kB (256.69 kB gzip). The documented large-chunk warning remains visible.
- Real Chrome verified Home entry, eight cards, all seven categories, valid relative date ranges, organisation/example metadata, five primary navigation items, and explicit no-Outlook/official-feed wording.
- Keyboard Enter registered for first aid, changing availability from 12/24 to 11/24; cancellation restored 12/24. Reminder set/remove notices explicitly denied external effects.
- Reminder state appeared on Home and survived in-session navigation. Full/cancelled guards passed, including allowed reminders for a full activity and disabled actions for a cancelled activity.
- Category/status/search filters, empty-result recovery, activity → Building A → activity navigation, query-only deep-link focus, and refresh reset all passed.
- A clean mobile load explicitly confirmed a 390 px viewport, eight cards, no horizontal overflow, and five primary destinations. Desktop/mobile screenshots were visually reviewed; no browser runtime or console errors occurred.
- Temporary screenshots, scripts, profiles, and logs were removed. No persistent automated test suite was added.

### Problems

- Initial synthetic Enter-key events lacked the native payload needed to activate a button. Corrected the CDP event data; keyboard registration then passed without application changes.
- Query-only activity navigation initially retained the old focused card because the page route itself did not change. Added a hash-change listener in `ActivitiesPage`; in-page and Campus-origin deep links now focus correctly.
- Some focus assertions ran before the intentional animation-frame focus move. Updated the harness to wait for focus; no focus-management defect remained in the final checks.

### Open questions

Official campus locations/details and activity venues remain unconfirmed; all current activities are fictional examples. Final persistence/demo-reset behaviour (OQ-04), assessment scope, and target devices remain open. No Outlook or official activity source is available or claimed.

### Next action

Six stages remain. Stop for Stage 12 review. If approved, begin Stage 13: manual coursework deadline creation, validation, reminders, upcoming/completed views, and shared Home reminders without Learning Mall integration.

---

## 2026-11-18 17:10:13 CST (+0800)

### Session objective

Complete roadmap Stage 13: a manual coursework planner with validation, local reminders, upcoming/completed tracking, completion/reopening, and a shared Home deadline reminder.

### Files changed

Created:

- `src/types/planner.ts` — manual deadline and creation-input contracts.
- `src/data/xec/planner.ts` — two upcoming and one completed relative-dated examples.
- `src/features/planner/PlannerContext.tsx` — local creation and completion state.
- `src/features/planner/plannerStore.ts` — separated context access.
- `src/features/planner/plannerValidation.ts` — pure required/invalid/future-date validation.
- `src/features/planner/plannerFormat.ts` — local reminder options/formatting.
- `src/features/planner/DeadlineCard.tsx` — semantic deadline details and completion action.
- `src/features/planner/PlannerPage.tsx` — accessible form, draft preservation, views, notices, and empty states.

Updated:

- `src/App.tsx` — `PlannerProvider`, focused planner route, and page title.
- `src/app/AppShell.tsx` — planner view without a sixth primary destination.
- `src/data/xec/home.ts`, `src/types/home.ts` — removed the duplicated static deadline.
- `src/features/home/HomePage.tsx` — nearest incomplete shared deadline, reminder details, and empty state.
- `src/index.css` — responsive planner form, lists, completion states, and mobile stacking.
- `README.md`, `docs/ARCHITECTURE.md`, `docs/DATA_MODEL.md`, `docs/ROADMAP.md`, `docs/TEST_PLAN.md`, `docs/OPEN_QUESTIONS.md` — Stage 13 implementation/status and current limitations.
- `SESSION_LOG.md` — this entry appended.

### Decisions

- Added a focused `#planner` route from Home while retaining the five primary destinations.
- All module names are manual free text and explicitly examples; no Learning Mall or official module source is used.
- Creation requires title, module, and a valid future local date/time. Optional prototype reminder offsets are none, one hour, one day, or one week; none schedules a real notification.
- `PlannerProvider` owns local deadline state and completion timestamps. Entries can move between upcoming and completed views and be reopened.
- Home derives the nearest incomplete deadline and displays a clear empty state if all work is complete. Deadlines remain behind the mock member session and are not shared publicly or with classmates.
- Planner state survives in-session navigation but resets on exit/refresh, consistent with current prototype collections. OQ-04 and final manual-only assessment sufficiency (OQ-18) remain open.
- Added no packages or lockfile changes.

### Tests and checks

- Final `npm run lint`: passed.
- Final `npm run build`: passed. Main JS 310.74 kB (91.52 kB gzip); CSS 40.04 kB (7.22 kB gzip); lazy CampusScene 966.82 kB (256.69 kB gzip). The documented large-chunk warning remains visible.
- Pure validation checks passed for empty required fields, malformed dates, past dates, equality with current time, valid future dates, and no-reminder input.
- Real Chrome verified Home entry, two initial upcoming/one completed examples, manual/no-integration wording, and five primary navigation items.
- Empty submission focused the title and exposed three field errors; past submission focused the due field while preserving title/module/reminder and added nothing.
- Valid creation reset the form, added the upcoming entry with its one-hour reminder, and updated Home to the new nearest deadline.
- Keyboard completion moved the new entry to Completed; reopening restored Upcoming. Clear form preserved the collection and displayed a no-addition notice.
- Completing all three current entries produced empty upcoming planner/Home states. Refresh cleared the session and restored only the two upcoming/one completed initial examples.
- A clean 390 px mobile load passed with stacked planner content, no horizontal overflow, and five primary destinations. Desktop/mobile screenshots were visually reviewed; no browser runtime or console errors occurred.
- Temporary screenshots, scripts, profiles, and logs were removed. No persistent automated test suite was added.

### Problems

No application defects remained after verification. The browser harness and standard checks passed without requiring dependency or lint-rule changes. Background development/browser processes were stopped or reached their time limit after testing; they are not part of the deliverable.

### Open questions

Final planner persistence/reset behaviour (OQ-04), whether manual-only planning is sufficient for assessment (OQ-18), future classmate sharing (OQ-19), target devices, and overall assessment scope remain unresolved. Current implementation makes no official module-data or notification claim.

### Next action

Five stages remain. Stop for Stage 13 review. If approved, begin Stage 14: Buy-or-Skip creation, voting/results, comments, closing, save, and simulated community sharing with reduced-motion support.


---

## 2026-11-18 18:58:06 CST (+0800)

### Session objective

Complete roadmap Stage 14: local Buy-or-Skip poll creation and preview, one-vote Buy/Skip participation, derived totals and accessible result animation, comments, closing, saved polls, simulated community sharing, and shared Home state.

### Files changed

Created:

- `src/types/poll.ts` — organisation-scoped poll, vote, comment, creation-input, and derived view contracts.
- `src/data/xec/polls.ts` — three relative-dated examples with separate votes/comments, including zero-vote and closed-tied states.
- `src/features/polls/PollsContext.tsx` — shared local collections and creation/vote/comment/save actions.
- `src/features/polls/pollStore.ts` — separated context access.
- `src/features/polls/pollRules.ts` — pure closing and derived-total calculations.
- `src/features/polls/pollValidation.ts` — deterministic creation validation.
- `src/features/polls/PollCard.tsx` — semantic voting/results, confirmation, save/share, and beneath-poll comments.
- `src/features/polls/PollsPage.tsx` — validated creation, local image reading, preview/edit/publish, filters, focus, and notices.

Updated:

- `src/App.tsx` — `PollsProvider`, focused poll route, and page title.
- `src/app/AppShell.tsx` — poll view without a sixth primary destination.
- `src/features/home/HomePage.tsx`, `src/data/xec/home.ts`, `src/types/home.ts` — shared current-poll state without a duplicate fixture.
- `src/index.css` — responsive poll creation/results/comments, restrained motion, reduced motion, and explicit hidden-form styling.
- `README.md`, `docs/ARCHITECTURE.md`, `docs/DATA_MODEL.md`, `docs/ROADMAP.md`, `docs/TEST_PLAN.md`, `docs/OPEN_QUESTIONS.md` — Stage 14 implementation, status, verification, and reset limitation.
- `SESSION_LOG.md` — this entry appended.

### Decisions

- Added focused `#polls` and `#polls?poll=<id>` routes linked from Home; the five primary destinations remain unchanged.
- Three fictional relative-dated polls demonstrate an ordinary open question, a zero-vote question, and a closed tie. Votes and visible comments are separate organisation-scoped collections.
- Buy/Skip totals and rounded percentages always derive from votes. Zero votes display 0/0 with explicit text; ties have no misleading winner.
- The local member has one unchangeable vote per poll. Closed status or reaching the closing time disables both vote buttons while preserving results and comments; commenting remains available on closed polls.
- Creation requires title, positive CNY price, explanation, and future closing time. Optional PNG/JPEG/WebP images are limited to 2 MB and require alt text. A preview must be explicitly published; editing preserves the draft and selected file.
- Save/filter and share actions affect only local prototype state. Share presents a `#polls?poll=<id>` in-community link and sends nothing externally. Prices are advice context only, with no payment flow.
- `PollsProvider` shares poll state with Home. Created polls, votes, comments, and saves survive in-session navigation but reset on exit/refresh; OQ-04 remains open.
- Count/result-bar motion is restrained and disabled under reduced motion, while textual totals, proportions, leading/tied state, and confirmation remain available.
- Added no packages or lockfile changes.

### Tests and checks

- Final `npm run lint`: passed.
- Final `npm run build`: passed. Main JS 330.43 kB (96.14 kB gzip); CSS 43.79 kB (7.78 kB gzip); lazy CampusScene 966.82 kB (256.69 kB gzip). The documented large-chunk warning remains visible.
- Deterministic checks passed zero/tie totals, before/at closing boundaries, forced closed status, required/negative-price/past-closing/image-alt validation, and valid input.
- Real Chrome verified Home entry and 42/18 shared totals, three examples, poll focus/title, five primary destinations, and explicit local-only wording.
- Keyboard Buy voting updated totals to 43/18 and rounded 70%/30%, animated counts/bars, displayed confirmation, prevented duplicate voting, and updated Home. A first Skip vote on the zero-vote example produced 100% Skip.
- Empty-comment validation, beneath-poll comments, closed-poll comments, save/filter, and simulated local share feedback passed.
- Creation passed required-field and invalid-input focus, draft-preserving clear, preview without early publish, edit with draft/file preservation, explicit publish, local PNG/alt rendering, zero totals, and focused new-poll deep link.
- Refresh restored only initial polls, votes, comments, and saved state. Reduced motion removed animation while retaining immediate text results; query-only focus restoration passed.
- A clean 390 px mobile load retained five primary destinations and had no horizontal overflow. Desktop, preview, created-poll, and mobile screenshots were visually reviewed; no browser runtime or console errors occurred.
- Temporary screenshots, scripts, profiles, and logs were removed after verification. No persistent automated test suite was added.

### Problems

- Early harness selector syntax and incorrect expected rounding were corrected without changing application behaviour; 43/61 and 18/61 correctly round to 70% and 30%.
- Final requirements review found that creation originally published immediately despite the documented preview flow. Added explicit preview/edit/publish and browser coverage.
- The existing form display rule overrode the HTML `hidden` attribute, leaving the draft visible above its preview. Added a scoped hidden-form rule and a computed-layout assertion.
- One preview-focus assertion initially ran before the intentional animation-frame focus move. The harness now waits for focus; the final application checks pass.

### Open questions

Final persistence/demo-reset behaviour (OQ-04), target devices, performance budgets, and overall assessment scope remain unresolved. Polls use fictional local examples only; no real community, external sharing, payment, or durable account service is connected.

### Next action

Four stages remain. Stop for Stage 14 review. If approved, begin Stage 15: member profiles, listings/exchanges, ratings/reviews, saved content and poll activity, report/block controls, and a small moderation/appeal example without real identity or security claims.


---

## 2026-11-18 20:28:58 CST (+0800)

### Session objective

Complete roadmap Stage 15: member profiles, listings and exchange history, ratings/reviews, saved Market and poll content, poll activity, structured report/block controls, and a small moderation/appeal example with explicit prototype-only trust boundaries.

### Files changed

Created:

- `src/types/profile.ts` — member-role, profile, exchange, review, structured-report, moderation, and appeal contracts.
- `src/data/xec/profiles.ts` — five fictional member profiles, two-sided example exchange/review data, and two private example reports.
- `src/features/profile/TrustContext.tsx` — local reports, blocked members, moderation outcomes, and appeal transitions.
- `src/features/profile/trustStore.ts` — separated trust context access.
- `src/features/profile/profileRules.ts` — pure rating-summary calculation.
- `src/features/profile/ReportForm.tsx` — reusable target/reason/details reporting with focus management and private local acknowledgement.
- `src/features/profile/ProfilePage.tsx` — own/member profiles and shared activity/trust views.
- `src/features/profile/ModerationPage.tsx` — private example queue, outcomes, content moderation state, and appeal review.

Updated:

- `src/App.tsx`, `src/app/AppShell.tsx`, `src/app/navigation.ts` — trust provider, functional Profile, member/moderation routes, and current Profile wording.
- `src/features/marketplace/MarketplaceContext.tsx`, `marketplaceStore.ts`, `MarketplacePage.tsx`, `ListingDetail.tsx` — moderation status, listing deep links, member links, and listing reports.
- `src/features/messaging/MessagingContext.tsx`, `ConversationThread.tsx`, `MessagesPage.tsx`, `TransactionPanel.tsx` — shared block behaviour, member links, structured conversation reports, and listing continuity.
- `src/features/polls/PollsContext.tsx`, `pollStore.ts`, `PollsPage.tsx`, `PollCard.tsx` — moderation status, removed-poll filtering, member links, and poll/comment reports.
- `src/features/home/HomePage.tsx` — visible current-poll fallback after local moderation.
- `src/index.css` — responsive profiles, reports, moderation, statuses, and narrow-screen layouts.
- `README.md`, `docs/ARCHITECTURE.md`, `docs/CONTENT_AND_SAFETY.md`, `docs/DATA_MODEL.md`, `docs/ROADMAP.md`, `docs/TEST_PLAN.md`, `docs/OPEN_QUESTIONS.md` — Stage 15 implementation, safety boundaries, status, and verification.
- `SESSION_LOG.md` — this entry appended.

### Decisions

- Replaced the Profile placeholder while retaining the five primary destinations. Added `#profile?member=<id>`, focused `#moderation`, and `#market?listing=<id>` continuity without a router dependency.
- Five fictional profiles demonstrate member, moderator, and organisation-administrator role labels. Roles grant no real permissions; moderator tools are openly accessible only as a labelled demonstration.
- Profile verification wording describes recognition of an XJTLU-style email pattern, not identity proof. Ratings, records, reports, blocking, and moderation are presented as additional but still non-guaranteeing example trust signals.
- Profiles derive listings, saved content, poll creation/votes, dynamic completed exchanges, and transaction ratings from existing providers. Fixture exchanges appear from both participants’ perspectives; private saved content and own-report views are not exposed on other members’ profiles.
- The existing one-rating guard remains tied to a completed transaction. New local ratings immediately update the rated member’s exchange history, review list, and aggregate.
- Reports retain private target type/ID/label, reason, and optional details from member, listing, poll/comment, and conversation contexts. Forms explicitly prohibit sensitive real-world report data and make no response-time promise.
- Blocking is shared between Profile and Messages. It disables only the related local composer/coordination and never claims to prevent external contact.
- Moderation supports under-review, action-taken, and dismissed records plus appeal request/completion. Listing/poll outcomes update local moderation visibility; member/conversation outcomes remain records without simulated sanctions.
- All new state survives in-session navigation but resets on refresh. OQ-04 and assessment sufficiency of the moderation evidence (OQ-16) remain open.
- Added no packages or lockfile changes.

### Tests and checks

- Final `npm run lint`: passed.
- Final `npm run build`: passed. Main JS 354.92 kB (101.52 kB gzip); CSS 49.73 kB (8.60 kB gzip); lazy CampusScene 966.82 kB (256.69 kB gzip). The documented large-chunk warning remains visible.
- Pure rating summaries passed empty and mixed-score cases. Real Chrome verified own Profile student/role wording, two listings, one completed exchange, 5/5 example review, saved desk lamp, two private reports, and layered-trust wording.
- Shared poll voting/saving appeared on Profile. Jay’s member profile showed three listings, exchange/review context, query-focus restoration, and no private saved-content panel.
- Profile block/unblock immediately disabled/restored the related Message composer, list status, and transaction action. External-contact limitations were explicit.
- Report forms focused Reason on open, returned focus to the trigger on cancel, and retained structured member/listing/conversation reason/details. Private acknowledgement and own-report continuity passed.
- Mira’s counterparty view showed the same completed calculator exchange with Alex. Listing and member deep links opened the intended records.
- Moderation passed under-review/action-taken outcomes, local recorded-lesson removal from Market, target continuity, appeal request, and appeal completion. Poll/comment report entries were present.
- Ratings were absent during no-transaction, intent, coordination, and ready states. Completion enabled one 4/5 review; submission removed the form and updated Jay to two exchanges/two reviews.
- Refresh reset dynamic reports, blocks, ratings, and saved polls, restored initial moderation/content state, and preserved the correct staff-preview label after staff verification.
- Clean 390 px own/member/moderation layouts retained five primary destinations and had no overflow; the moderation layout also passed at 320 px. Desktop own/member/moderation and mobile Profile screenshots were visually reviewed.
- No browser runtime or console errors occurred. Temporary screenshots, scripts, profiles, and logs were removed after verification. No persistent automated test suite was added.

### Problems

No application defects remained after final verification. Final review added report-form focus/cancel restoration, counterparty fixture exchange views, and clearer moderation target labels. The temporary development server and Chrome processes reached their background time limits after testing; they are not part of the deliverable.

### Open questions

Final persistence/demo-reset behaviour (OQ-04), sufficient moderation/appeal assessment evidence (OQ-16), staff participation policy (OQ-17), target devices, performance budgets, and overall assessment scope remain unresolved. No real identity assurance, protected moderator portal, external enforcement, or production security is claimed.

### Next action

Three stages remain. Stop for Stage 15 review. If approved, begin Stage 16: mobile map/sheet/touch optimisation, bottom-navigation safe areas, responsive feature layouts, and lower mobile rendering cost.

## 2026-11-26 14:36:39 CST (+0800)

### Session objective

Complete roadmap Stage 16: nearly full-screen mobile map, bottom sheets, real touch gestures, bottom-navigation safe areas, responsive feature layouts, and lower mobile rendering cost, then verify with real browser touch events and high-DPI rendering. The scene/layout implementation was written on 2026-11-18; this session resumed after an interruption and completed verification plus two defects it exposed.

### Files changed

Created:

- `src/features/campus/sceneQuality.ts` — balanced/low rendering presets (pixel-ratio caps, shadows, vegetation/figure counts, label density, antialiasing).
- `src/features/campus/useSceneQuality.ts` — automatic quality selection from `(max-width: 48rem), (pointer: coarse)` with live media-query updates.

Updated:

- `src/features/campus/scene/CampusScene.tsx`, `Building.tsx`, `SceneEnvironment.tsx`, `Landscape.tsx`, `CameraRig.tsx`, `LabelProjection.tsx` — preset-driven pixel ratio, shadows, antialias, power preference, demand/always frameloop, reduced vegetation/figures, compact mobile labels, and scene quality/data attributes.
- `src/features/campus/CampusPage.tsx`, `src/app/AppShell.tsx` — quality-aware scene wiring, near-full-screen safe-area mobile map, sheet behaviour, and low-power caption.
- `src/index.css` — mobile sheet/safe-area/responsive layouts; `touch-action: none !important` on the campus canvas so the controls library’s inline style cannot re-enable page scrolling; a `(max-height: 30rem) and (pointer: coarse)` rule keeping the details sheet fixed inside short landscape viewports.
- `docs/ROADMAP.md`, `docs/TEST_PLAN.md`, `docs/MAP_DESIGN.md`, `docs/ARCHITECTURE.md` — Stage 16 completion, verification evidence, implemented quality presets/selection, mobile sheet/touch behaviour, and build sizes.
- `SESSION_LOG.md` — this entry appended.

### Decisions

- Quality selection is automatic via media queries (narrow or coarse pointer → low; otherwise balanced) rather than user-agent detection; a manual override and the `high` preset remain unimplemented design options.
- Low quality removes shadows, student figures, and antialiasing, caps DPR at 1, reduces trees to five, compacts labels, and switches to demand rendering; balanced keeps DPR ≤1.5, 1024 px shadows, eight trees, and four figures. Informational content is identical across levels.
- The canvas keeps `touch-action: none` via `!important` because three-stdlib `OrbitControls.dispose()` writes inline `touch-action: auto` during StrictMode effect replay, which otherwise silently re-enables page scrolling over the map.
- Landscape phones (`max-height: 30rem`, coarse pointer) keep the fixed bottom sheet instead of falling back to the static desktop panel, so rotation preserves the sheet within the viewport.
- Verification uses emulated touch/high-DPI Chrome; it is not presented as a real-device performance guarantee.

### Tests and checks

- Final `npm run lint`: passed.
- Final `npm run build`: passed. Main JS 355.40 kB (101.66 kB gzip); CSS 53.86 kB (9.28 kB gzip); lazy CampusScene 967.98 kB (257.15 kB gzip). The documented large-chunk warning remains visible.
- A temporary CDP harness (`.stage16-tmp/check-mobile.mjs`) drove real Chrome with touch emulation and 2× device metrics. Mobile passed: viewport-fit cover, five primary destinations, low-quality DPR ≤1, reduced presets, ≤8 compact labels, near-full-screen map, `touch-action: none`, low-power caption, real one-finger pan, two-finger pinch, page-scroll isolation, deterministic reset, sheet heading focus, simulated-route privacy wording, touch sheet scrolling with overscroll containment, portrait→landscape→portrait orientation preservation, close with focus return, eleven pickup candidates with privacy sheet, and the non-3D list.
- Representative mobile tasks passed: Market search/detail, planner deadline creation, poll voting with Profile continuity, and 16 px form controls. All primary/feature routes had no horizontal overflow at 390 px; representative routes passed at 320 px.
- Desktop 1440 px regression passed: balanced quality, DPR ≤1.5, shadows on, fourteen labels, two-column layout, static side panel, reduced-motion demand rendering, and night lighting. No browser runtime/console errors.
- Mobile campus/sheet/market and desktop campus screenshots were visually reviewed.

### Problems

- The interrupted 2026-11-18 session’s harness failure was environmental: its background dev server and Chrome had hit time limits, so the CDP fetch failed before any check ran.
- Headless Chrome launched with `--disable-gpu` could not create a WebGL context; the SceneBoundary correctly fell back to the list mode. Relaunching with GPU/SwiftShader allowed real scene verification, and the fallback itself was confirmed working.
- Verification exposed two genuine defects, both fixed: OrbitControls’ dispose left inline `touch-action: auto` on the canvas (fixed with `!important`), and the width-only `48rem` breakpoint dropped the fixed sheet in phone landscape (fixed with the short-landscape coarse-pointer rule).
- Two harness defects were corrected during the run: an in-flight smooth `scrollIntoView` raced the scroll-isolation assertion (now waits for a stable scroll position), and the planner title selector used `deadline-title` instead of the real `deadline-title-input` id.

### Open questions

Emulated results do not replace the planned real-device pass before user testing (TEST_PLAN §4). Target devices, performance budgets, and assessment scope remain open, as do the earlier OQ items (OQ-04, OQ-16, OQ-17). No real-device frame-rate measurement was taken.

### Next action

Two stages remain. Stop for Stage 16 review. If approved, begin Stage 17: systematic keyboard, screen-reader, contrast, reduced-motion, non-3D, bundle, rendering, and cleanup audit with measured, targeted fixes.

## 2026-11-26 15:44:26 CST (+0800)

### Session objective

Complete roadmap Stage 17: a systematic keyboard, screen-reader-semantics, contrast, reduced-motion, non-3D, bundle, rendering, and cleanup audit with measured evidence, resolving only the issues the measurements exposed.

### Files changed

Created (temporary verification only, `.stage17-tmp/`):

- `cdp.mjs` — shared CDP helper (real key events, waitFor with BeginFrame nudge, screencast keep-alive, error capture).
- `check-keyboard.mjs` — keyboard/focus/semantics audit.
- `check-visual.mjs` — contrast, reduced-motion, and reflow audit.
- `check-performance.mjs` — bundle/lazy-load, mount-cycle memory, WebGL-failure, and frame-scheduling audit.

Updated:

- `src/index.css` — daytime pickup-label chip darkened `#b96d19` → `#a05f10` after measurement showed 3.99:1 contrast (now 5.07:1). No other application code changed; the audit found the app otherwise conformant.
- `docs/ROADMAP.md`, `docs/TEST_PLAN.md`, `docs/ARCHITECTURE.md` — Stage 17 completion, measured evidence, exceptions, and status.
- `SESSION_LOG.md` — this entry appended.

### Decisions

- The audit measured before fixing: one genuine defect (pickup-label contrast) was found and fixed; everything else passed as implemented.
- Keyboard evidence uses real CDP `Input.dispatchKeyEvent`/`insertText` (typing, Tab, Enter, Escape), not synthetic `.click()` calls, so focus behaviour is exercised through the browser input pipeline.
- Screen-reader conformance is claimed structurally (names, landmarks, headings, live-region roles), not as a live VoiceOver/NVDA pass; a real screen-reader and real-device pass remains for user-testing preparation.
- Headless Chrome can suspend BeginFrames after DOM/WebGL changes, which stalls the app's rAF-based focus return. This is an emulator artefact — visible tabs schedule frames continuously — so the harness nudges the scheduler while polling rather than changing the app's standard rAF focus pattern.
- WebGL-failure testing blocks `getContext('webgl*')` via an injected new-document script; hash-only navigations do not create new documents, so the harness forces one with a query change.

### Tests and checks

- Final `npm run lint`: passed. Final `npm run build`: passed. Main JS 355.40 kB (101.66 kB gzip); CSS 53.86 kB (9.28 kB gzip); lazy CampusScene 967.98 kB (257.15 kB gzip). The documented large-chunk warning remains visible.
- Keyboard/semantics: skip link first tab stop targeting main; keyboard-only verification; 19 Home tab stops all with visible outlines and accessible names; accessible names, h1, and banner/nav/main landmarks on nine routes; campus and pickup keyboard selection with heading focus, Escape close, and search focus return; keyboard poll vote with `role="status"`; planner empty-submit focus plus `role="alert"`/`aria-invalid`; report-form open/cancel focus management; keyboard message send; `aria-current`/`aria-pressed` state markers. No browser errors.
- Visual/motion: computed contrast ≥4.5:1 for labels/captions/controls across dawn/day/sunset/night (11.2–14.9:1) and five feature routes (6.4–14.9:1); pickup labels 5.07:1 day and 9.11:1 night after the fix. Reduced motion: `scroll-behavior: auto`, demand frameloop, no poll bar/count animation. Eight routes reflow without horizontal overflow at 640 px (200% zoom equivalent).
- Performance/resilience (production build via `vite preview`): initial load ~99 kB JS with no CampusScene chunk; scene lazy-loads in ~430 ms (255 kB gzip transfer); five Campus↔Home cycles keep one canvas with zero post-GC heap growth; WebGL-blocked fallback retains the alert, details, route simulation, all eleven pickup candidates, pickup details, and search; ~60 rAF/s visible-page scheduling in balanced mode.
- Desktop audit screenshots were visually reviewed.

### Problems

One application defect found and fixed (daytime pickup-label contrast 3.99:1 → 5.07:1). Harness-side corrections during the audit: Enter key events need `text: '\r'` to submit forms; tab sweeps must skip BODY wrap-around; closed `<details>` content is correctly unnamed/invisible and excluded via `checkVisibility()`; the effective-background walk must include `:root`; phase-contrast measurement must wait out 300 ms CSS colour transitions; the message submit button is "Add to conversation"; the pickup panel replaces the list while open; WebGL injection needs a real document navigation. The headless BeginFrame stall was diagnosed with rAF counters and worked around in the harness only.

### Open questions

Live screen-reader pass, real touch-device pass, and real-device frame-rate measurement remain for Stage 18 preparation (TEST_PLAN §3/§4/§14). Target devices, performance budgets, assessment scope, and earlier OQ items (OQ-04, OQ-16, OQ-17) remain unresolved. The ~968 kB scene chunk stays under review with the warning visible.

### Next action

One stage remains. Stop for Stage 17 review. If approved, begin Stage 18: user-testing preparation — stabilise assessment must-have scenarios, resettable example data, facilitator script, prototype disclosure, tasks, observation notes, and feedback collection.

## 2026-11-26 22:35:27 CST (+0800)

### Session objective

Complete roadmap Stage 18: user-testing preparation — stabilise the assessment must-have scenarios, agree the data-reset procedure, and produce the facilitator script, prototype disclosure, task sheet, observation notes, and feedback collection, then rehearse the full session.

### Files changed

Created:

- `docs/USER_TESTING.md` — facilitation guide: session setup and reset procedure, read-aloud prototype disclosure, timed facilitator run sheet, participant task sheet (TEST_PLAN §16 tasks), per-task observation template, feedback discussion questions, known limitations, and post-session steps.
- `.stage18-tmp/rehearse.mjs`, `cdp.mjs` — temporary automated pilot rehearsal (tasks 1–9 back-to-back in real Chrome) plus the final-state screenshot.

Updated:

- `docs/OPEN_QUESTIONS.md` — OQ-02 resolved (assessed scope: all seven feature areas at current interaction depth, user-approved); OQ-04 resolved (refresh-to-reset approved as the testing reset procedure; no durable storage or reset control added).
- `docs/ROADMAP.md` — Stage 18 marked Completed; recommended-next-action now records that all eighteen stages are complete.
- `docs/TEST_PLAN.md` — §16 rehearsal evidence paragraph.
- `README.md` — status updated to all-stages-complete and the facilitation guide added to the documentation map.
- `SESSION_LOG.md` — this entry appended.

### Decisions

- The user approved the full assessed scope (verification, marketplace/exchange, map, activities, planner, polls, reporting/trust at current depth) and refresh-to-reset as the between-participant procedure; no demo-reset control or persistence was added.
- The facilitation guide treats misreading simulated features as real/official as a finding to record, not a participant failure, and instructs facilitators to help only when a participant is fully blocked.
- Task 10 (trust/privacy/feature-priority discussion) remains a facilitated conversation; tasks 1–9 are the click-through core.
- Feedback collection explicitly excludes names linked to answers, credentials, payment details, real exchange details, private residential data, and live locations.

### Tests and checks

- Automated pilot rehearsal in real Chrome passed all nine task flows in one continuous session with zero console errors: verification with disclosure wording and student role; lamp search/save/contact with listing context; intent → seller confirmation → pickup candidate + meeting time → simulated completion → 5★ rating with confirmation; sale listing creation with safety rules shown; Building A details and simulated navigation ("No live position"); activity registration, reminder, and campus map link; deadline add and complete (including the Upcoming/Completed view switch); poll vote, comment, and textual Buy/Skip results; structured conversation report with private acknowledgement and preview block disabling the composer.
- A repeat rehearsal run from a fresh page load confirmed refresh restores the known starting fixtures (the reset procedure participants will experience).
- Final screenshot of the post-task-9 Messages state was visually reviewed.
- No application source changed in this stage; the Stage 17 lint/build results stand.

### Problems

Rehearsal-script corrections only (no app defects): the example desk lamp starts pre-saved in the fixture profile, the seller contact label is "Contact seller", the planner moves completed items behind the Completed view tab, and the report acknowledgement reads "Report retained privately…". The copied CDP helper initially wrote the screenshot to `.stage17-tmp`; moved and fixed.

### Open questions

OQ-02 and OQ-04 are resolved. Live participant sessions, the real screen-reader/touch-device passes, and remaining campus-fact confirmations (Building F use, dormitory names, pickup landmark approval, geometry) stay open for the project owner; findings from user testing should be fed back into `OPEN_QUESTIONS.md`.

### Next action

All eighteen roadmap stages are complete. The prototype is ready for facilitated user testing with `docs/USER_TESTING.md`; stop for final review.

## 2026-12-01 — Post-Stage-18 campus ring-layout rebuild (pre-user-testing)

### What changed

- Rebuilt the campus scene to the real XEC layout from the official campus guidebook (2023, xjtlu.edu.cn): a central Learning Mall ring, U-shaped college wings A–G around it, round Administrative Services Centre H and Students Centre J inside the ring, Multifunctional Hall M north, stadium S with outdoor courts and sports ground along the west edge, and a canal with a bridge leading west to the six-block student living quarters.
- Replaced the four fictional on-campus dormitories with six "Living Quarters Building 1–6" blocks across the canal, matching the owner-annotated Apple Maps reference; numbering is common student usage and stays marked unconfirmed.
- Extended `CampusLocation` with `confirmationStatus: confirmed | unconfirmed | illustrative`, optional `source`, `units`, `hours`, `statusNote`, and silhouette `form` (box/u/cylinder/ring/stadium); building uses now come from the guidebook (e.g. Library in Building D, canteen Life of Hope A-0001, Meaning Mart E-1008, express station E-1012, Zemo Cafe F-1005 with hours).
- Building F: Zemo Cafe (F-1005) and its hours confirmed from the guidebook; other uses remain "Requires confirmation" (OQ-06 partially resolved).
- Pickup candidates repositioned to guidebook-named entrances: now 14 (A south main gate, B south, C northeast, D north reception, E north, F northeast, G entrance, H north, plus six living-quarters public entrances).
- Retuned default camera (position (14, 26, 23), target (−4, 0, 1.5), distance 20–64, target clamp −18…6/−9…9) so the ring and living quarters frame together; simulated route now starts at the south gate.
- Home "Campus preview" card redrawn as a CSS ring layout with letter dots and dorm blocks; campus wording changed from "illustrative" to "stylised from the official layout" with remaining unknowns still marked.
- Saved reference copies in `docs/reference/`: official guidebook campus map and building-units table, Amap overview, and the owner-annotated living-quarters screenshot.

### Docs updated

- `docs/MAP_DESIGN.md` — confirmed-layout section with references; camera limits; pickup counts; remaining-confirmation list.
- `docs/OPEN_QUESTIONS.md` — OQ-06/07/09/12 partially resolved or narrowed; OQ-08 resolved from the guidebook; OQ-22 resolved with the approved middle-ground style.
- `docs/ARCHITECTURE.md`, `docs/DATA_MODEL.md`, `docs/TEST_PLAN.md`, `docs/USER_TESTING.md`, `README.md` — brought in line with confirmed/simplified statuses and the new verification evidence.

### Decisions

- Owner approved: rebuild now before user testing; keep dorms as the six student-numbered living-quarters buildings across the canal with a bridge; Building F stays labelled with the confirmed cafe and "requires confirmation" for the rest; middle-ground silhouette style (simplified materials, real forms/positions) chosen over plain boxes or distinctive per-building architecture.

### Tests and checks

- `npm run lint` and `npm run build` pass; scene chunk ≈972 kB minified and the documented large-chunk warning remains.
- Headless-Chrome harness against the production preview: desktop day/night screenshots visually compared with the guidebook map; Building D selection panel shows confirmed status and guidebook units; simulated route from the south gate; pickup mode renders all 14 candidate labels; living-quarters pickup panel; view reset; Home ring-preview card; 390 px mobile pass with bottom sheet. Zero browser runtime/console errors.

### Open questions

OQ-06/07/08/09/12/22 updated as above; pickup landmark approval (OQ-11), photographs (OQ-10), living-quarters official names, and Building F's other uses still require confirmation.

### Next action

User testing can proceed on the realistic map; feed participant findings back into `OPEN_QUESTIONS.md`.

## 2026-12-01 (later) — Owner map corrections: outward U's, river flow, dorm cluster, LM removal

### What changed

- All seven college U-wings (A–G) now open **outward**, matching the official guidebook building-entrance maps (owner-verified); previously they opened toward the ring centre.
- "Learning Mall" removed entirely as a location: no scene label, no text-panel entry, no list row. The ring remains as unlabelled scene geometry so no unofficial building name is implied.
- Water redrawn from a short N-S canal into a continuous northwest→southeast river (two simplified segments meeting in a bend): it passes west of the stadium, separates the living-quarters cluster (southwest bank) from campus (northeast bank), runs past the sports ground and Block A, and exits the scene — matching the guidebook map and the owner's Amap/Apple Maps references.
- Six living-quarters buildings repositioned into the southwest-bank cluster per the owner-annotated screenshot (loose 2×3 arrangement); pickup pins sit at their campus-facing entrances.
- Sports ground moved to the river's northeast bank (southwest campus); stadium stays northwest; bridge crosses the river at the dorm cluster with plazas on both banks. Building A shifted slightly north so its south entrance faces the river stretch, per the references.
- Pickup candidate positions updated (14 total); the "Learning Mall" list entry and the static list-mode illustration were adjusted.

### Decisions

- Owner confirmed from the guidebook images that college atriums point outward, and asked for the Learning Mall name to disappear completely (label and text panel).

### Tests and checks

- `npm run lint` and `npm run build` pass.
- Headless-Chrome pass on the production preview: day view and pickup-mode screenshots compared with the guidebook entrance maps and Amap references; DOM checks confirmed no "LM"/"Learning Mall" text, 17 building labels (A–S + D1–D6), and 14 pickup labels; zero console errors.

### Next action

Owner re-review of the corrected map; then user testing can proceed.

## 2026-12-01 (third round) — Ring overlap, Y-river through campus, scattered dorms

### What changed

- Ring diameter enlarged (13 → 17 scene units) so its band overlaps the closed/turning end of each college U; colleges were pulled inward onto the ring so they appear to sit on and cross it — the ring now reads as the connecting channel, per the owner's satellite close-up.
- Water rerouted into a Y-shape: the west segment still separates the living quarters from campus, but a new branch now crosses the campus interior through the ring area (threading between the inner buildings and exiting northeast through the E/D corridor, with a road bridge over Taicang Avenue) while the main flow continues southeast past Block A.
- Six living-quarters buildings scattered with varied rotations and spacing to mimic the satellite view instead of a regular grid; annotated numbering (3/4 north, 2/6 middle, 1/5 south) preserved.
- Supporting tweaks: J Students Centre shifted slightly to clear the interior river branch, E moved a touch west so the river threads the E/D corridor, sports court and small track field repositioned along the water, G shifted to clear the new branches, dorm/pickup positions updated.

### Decisions

- Owner confirmed all three readings from the satellite close-up: colleges straddle the ring (atriums outward), the water is a Y crossing the interior, and dorms are scattered blocks; annotated numbering kept.

### Tests and checks

- `npm run lint` and `npm run build` pass.
- Headless-Chrome passes (day + night + selection/route regression) on the production preview: no console errors, no "Learning Mall" text, 17 building labels, 14 pickup candidates; close-up crops verified the ring/college overlap, the interior river branch, and the dorm cluster.

### Next action

Owner re-review; then user testing.

## 2026-12-01 (fourth round) — Satellite-layout rebuild: curved colleges, boundary river, orbit camera

### What changed

- Colleges A–G rebuilt from box-composed U-shapes into smooth curved arc extrusions (annular sectors) hugging the outer rim of the Learning Mall ring, opening outward — matching the real XEC crescent terraces and removing the abstract sharp-cornered look the owner flagged. Each arc keeps its curved glass band, roof trim, and a small entrance pad.
- Scene re-anchored to the owner's Amap satellite layout, left to right: living quarters (two rough columns west of the river, numbering 3/4 north, 2/6 middle, 1/5 south per the annotated map) → winding river → sports courts → teaching ring. The river is now a single smooth Catmull-Rom spline ribbon wrapping the campus on the west, north, and east edges (no longer a Y cutting through the interior); the bridge crosses the west branch near the courts; M and S sit north of the ring; the small sports ground is southwest.
- Camera switched from bounded MapControls (pan-only, ±60° azimuth) to full OrbitControls: left-drag/touch orbits freely, right-drag pans, wheel/pinch zooms. Default framing matches the satellite orientation (dorms left, north up); portrait screens load a wider 75° field of view from further back so the whole campus fits.
- All 14 pickup candidates repositioned to the new outward-facing arc entrances and dorm entrances facing the river; the simulated route now starts from the bridge plaza; the Home preview card's dorm numbering corrected to the annotated map; the scene caption updated ("Drag to orbit · Right-drag to pan …").

### Decisions

- Owner asked for the closest feasible replication of the satellite map (arrangement and adjacency, not photorealism), smooth non-abstract building forms, maximum interactivity including free rotation, and confirmed the river should border the campus rather than cross it.

### Tests and checks

- `npm run lint` and `npm run build` pass (scene chunk ≈973 kB; documented large-chunk warning unchanged).
- Headless-Chrome passes on the production preview: desktop day/golden-hour/night screenshots compared against the satellite and guidebook references; Building D selection panel and simulated route regression; pickup mode with all 14 labels; orbit caption present; no "Learning Mall" text anywhere; 21 list locations; zero console errors. A cache-disabled fresh-load 390 px mobile pass verified the portrait field of view frames the entire campus.

### Next action

Owner re-review of the rebuilt map (hard-refresh http://localhost:4173/); then user testing can proceed.

## 2026-12-08 — Handoff verification and map review preview

- Checked the handoff from a clean `main` at `ccc1471`. `git log origin/main..main` returned no commits.
- Ran `npm run lint` and `npm run build` successfully. Vite reported the documented large-chunk warning for the 972.93 kB lazy campus scene.
- Reused the existing localhost listener on port 4173 after verifying its CampusLoop HTML matched the fresh production build and returned HTTP 200. The browser regression harness was not rerun during this handoff.
- Appended this entry as the sole tracked change. Owner review of the rebuilt map is still pending. After approval, use `docs/USER_TESTING.md` for facilitated sessions. Campus-fact confirmations remain tracked in `docs/OPEN_QUESTIONS.md`.

## 2026-12-08 — Owner-requested campus imagery comparison

- Visually reviewed north-up Google Maps satellite imagery for XEC Taicang and cross-checked it against the university's published [Taicang campus map](https://www.xjtlu.edu.cn/wp-content/uploads/2025/03/campus-map.jpg), [HPP's project documentation](https://dev.hpp.com/en/projects/xjtlu-campus-taicang/), and the archived Gaode and owner-annotated maps in `docs/reference/`.
- The imagery shows a diagonal living-quarters parcel west of Fuda Road and along the canal. The water reaches the teaching ring from the west, branches inside it, and continues northeast and south. The university map confirms the branching layout and the footprint relationships for the connected U-shaped teaching buildings, H/J and S/M. The sports ground is a full oval track and pitch southwest of the ring, with separate court groups.
- Dorm numbering remains based on the owner annotation, with official names still requiring confirmation under OQ-07. No implementation or design decision was made and no application code changed. The owner requested comparison only, so map corrections remain pending.

## 2026-12-08 — Rebuild from the north-up XEC site layout

- Rebuilt the 3D scene from the Google satellite, XJTLU campus map, HPP, and annotated dorm references documented in `docs/MAP_DESIGN.md`. The canal now passes under Fuda Road and branches inside the ring. Added the internal pedestrian crossings, repositioned H/J and S/M, rebuilt A–G as U-shaped wings beneath the elevated unlabelled ring, placed the dorm slabs on their diagonal parcel, and modelled the oval sports ground and adjacent courts.
- Updated the Home diagram, illustrative pickup positions, and route preview to match. Preserved location and pickup IDs. All candidates remain unapproved, and the dormitory numbering follows the owner annotation. Used approximate scene proportions rather than surveyed footprints or elevations.
- Retuned fog and responsive framing. A browser reset test exposed residual OrbitControls damping after drag, which is now cleared on reset. The layout check caught two dorm candidates in the canal during development. Their pins and pictured entrance pads now face the public courtyard side. Compact labels suppress overlaps and prioritise the selection.
- `npm run lint`, `npm run build`, `git diff --check`, and the temporary layout assertions passed. The built lazy scene was 971.96 kB (258.75 kB gzip) with the documented Vite chunk warning. Headless Chrome passed desktop orbit/reset, Building D details and route, pickup mode with all fourteen candidates, night lighting, the text alternative, and a fresh 390 px mobile framing and label-spacing check. Screenshots were visually reviewed. Desktop pickup labels can crowd at nearby dorm entrances. No real-device measurement was taken.
- Updated the map design, architecture, data model, test plan and open questions alongside the map code. No dependencies were changed. The updated preview is available locally for the owner’s map review before facilitated user testing.

## 2026-12-08 — Two unlabelled canal-side buildings

- Rechecked [Google Maps satellite imagery](https://www.google.com/maps/@31.48219,121.15236,19z/data=!3m1!1e3) and the owner-annotated parcel map. Both show two separate roofs in the D5/D6 row opposite D3 and D4.
- Added both approximate, low-profile footprints as scenery in the 3D map. Their names and uses require confirmation. No labels, interactive locations, or pickup points were added.
- Lint, production build, layout assertions, and desktop and 390 px Chrome checks passed. Reviewed the desktop screenshot to confirm both buildings render separately without labels. The documented Vite scene chunk warning remains.

## 2026-12-08 — Living-quarters lane and bridge landing

- Added the paved lane visible between the two building rows in the Google satellite view. Adjusted the approximate dorm placements to leave a continuous gap. Moved the pedestrian bridge landing to the east end of the lane beside the unlabelled building opposite D4.
- Shared the lane and bridge coordinates with simulated residential routes. Those previews now follow the lane toward the existing public entrance candidate for the selected dorm. Actual road access and pickup approvals remain unconfirmed.
- Lint, production build, and layout checks passed. The geometry check sampled both edges of the lane and bridge against all eight footprints. Desktop Chrome exercised the simulated D6 route and the existing map flows. The 390 px Chrome check passed and the desktop route screenshot was visually reviewed.

## 2026-12-08 — Owner review and version-control handoff

- The owner approved the revised map after reviewing the dormitory lane and bridge landing, and asked to commit and push the map changes before moving on.
- Re-ran lint, the production build, the layout assertions, and the whitespace check before committing. All passed. The documented Vite scene chunk warning remains.

## 2026-12-08 — Align the Home and Location list maps

- Replaced the Home illustration and the Location list placeholder with one north-up overview that shares the 3D scene’s sources for building positions, canal, roads, bridges, dormitory lane, and sports facilities. The two scenery buildings remain unlabelled, and the overview highlights the selected building in Location list.
- Put search results and details first in Location list. The overview appears beside them on wider screens and below them on mobile. Camera and lighting controls belong to 3D scene mode. Updated search to match documented building facilities, including Library.
- Lint, production build, layout assertions and the whitespace check passed. Desktop and 390 px Chrome checks verified the shared diagram, switching views, keyboard location selection and focus return, opening the D6 pickup candidate, and returning to 3D. Reviewed desktop and mobile screenshots. The changes are local for owner review.

## 2026-12-08 — Selected building labels at golden hour

- Reproduced the selected letter’s 1.03:1 contrast at golden hour. The lighting selector overrode the selected chip’s light background while retaining its dark text.
- Limited the golden-hour background rule to unselected labels. Building label text and background now switch together, avoiding a brief loss of contrast during selection and lighting changes.
- Lint, production build, and whitespace checks passed. Chrome verified selected Buildings F and H in all four lighting phases on desktop and at 390 px. Contrast was 11.16:1 at dawn, day and golden hour and 9.11:1 at night.

## 2026-12-08 — Overview and label update handoff

- The owner requested a commit and push for the shared campus overviews, Location list improvements, and selected building label fix before moving on.
- Re-ran lint, the production build, and layout assertions successfully before committing. The documented Vite scene chunk warning remains.

## 2026-12-09 — Live redesign audit and first-pass proposal

- Opened the current localhost build and visited all five primary destinations in isolated Chrome at 1440 × 900 and 390 × 844. Captured baseline screenshots in the ignored `.stage19-tmp/` directory. Both sizes retained all five navigation links without horizontal overflow. The visible Chrome window was unavailable for capture, so the audit used the project’s isolated browser runner.
- Reviewed the shared shell, Home layout, Market filters and post entry, and applicable styles. The debug archive contains past prototype captures, and the map reference folder contains campus source imagery. No separate redesign mockups were identified.
- Proposed a single-row laptop header, retained five-item mobile navigation, and a map-led Home with the existing activity beside it on laptop and directly beneath it on mobile. The compact marketplace, poll, planner, and safety content stays in Home. Application changes await owner feedback.

## 2026-12-09 — Should I? in Market

- Renamed the poll feature to **Should I?** with the subtitle **Should I get this...**. Adapted the supplied mini-program references into a laptop side panel and a full-height phone sheet using CampusLoop’s visual style.
- Added **Should I?** and **Requests** beside **Post** in Market. Requests filters existing item requests. Home’s featured poll opens directly in the panel. The standalone `#polls` route and existing shared poll links remain valid.
- Separated the poll list, poll detail and creation. The existing Buy and Skip, comments, saves, sharing, reporting, validation and local preview/publish logic remain available. Minimizing keeps the poll screen, draft and scroll position within Market. Closing and leaving Market dismiss it.
- Reopened localhost in the isolated Chrome runner for before-and-after captures and desktop and 390 px flows. Verified Market entry and Requests filter, Home deep link, minimize/resume, close/focus, existing poll links, voting, local comments, saves, sharing, and creation preview/publish. Campus pan, zoom and Building D details passed. Lint, production build and whitespace checks passed. The documented Vite scene chunk warning remains.

## 2026-12-11 — Centered Should I? decision cards

- Centered the Market popup, added a breathing launcher and skippable **Are you ready?** countdown, and retained minimize/resume in Market. The intro runs on the first manual launcher opening in the loaded prototype and is skipped on deep links, resumption, and reduced-motion settings.
- Added fixed-size, two-sided cards with Yes/No tallies and participation progress on the back, and illustration or uploaded image, proposal, optional price, reason, and voting controls on the front. Long content expands below the card. Touch swipe, mouse drag, horizontal trackpad input, and the keyboard-operable flip button reveal the reverse side.
- Posters can create purchase or activity decisions and set a positive whole-number total-vote goal. Both Yes and No contribute to the border, which is calculated automatically. Animated silver, gold, and gold–silver tiers follow the agreed thresholds. Existing poll IDs, local shared links, comments, saves, and reporting remain in place.
- Tested layout, countdown, touch, mouse, trackpad and keyboard input, fixed card height, minimize/resume, no-price publishing, No unlocking the next tier, legacy links, and reduced motion in isolated Chrome. Campus pan, zoom and Building D details passed. Lint, production build, participation rules, and whitespace checks passed. Captured laptop and mobile screenshots in the ignored test directory for comparison with the previous pass.

## 2026-12-11 — Show Should I? card backs on the board

- Replaced the poll summary rows with a single scrollable column of fixed-size card backs. Each card flips and accepts a vote on the board. Comments and options open the existing poll detail and return focus to that card’s board action.
- Used an indigo and violet card back, a pale lilac front, and lilac and coral vote accents. Participation still determines the metallic border tier.
- Verified the board in isolated Chrome at 1440 × 900 and 390 × 844, including scrolling to the last card, independent flips, voting, saved filtering, minimize and resume, publishing, legacy links, and reduced motion. Campus pan, zoom, and Building D details passed. Lint, production build, participation rules, and whitespace checks passed. The known scene chunk warning remains.

## 2026-12-11 — Keep the Should I? launcher glowing

- Changed the Market launcher to a violet gradient and made its breathing glow continuous, including after a visit to the cards. Reduced motion keeps a static violet launcher.
- Matched the readiness prompt, countdown and skip control to the violet and lilac card palette. Verified all intro stages, close and reopen, and the glow continuing beyond its previous cutoff in isolated Chrome at laptop and phone widths. Captured before-and-after screenshots.
- Reduced-motion behavior, campus pan and zoom, Building D details, lint, build, and whitespace checks passed. The known scene chunk warning remains.

## 2026-12-11 — Cloudflare Pages setup check

- Confirmed `main` is synchronized with `origin/main` at `cf5eb12`. The Vite build command is `npm run build`, the output is `dist`, and `.nvmrc` pins Node 25.9.0.
- Reviewed Cloudflare Pages Git integration and Access settings for teammate testing. The browser dashboard was unavailable in this session, so the GitHub connection and deployment remain pending.

## 2026-12-11 — Home coursework timeline preview

- Replaced the single Home reminder with up to three upcoming incomplete deadlines from the manual planner. Each row shows the title, module, and due date and time. Added the official Learning Mall Core portal as a separate external shortcut.
- Captured before-and-after views at 1440 px and 390 px. Browser checks passed for adding and completing deadlines, sorting and limiting rows, the empty state, and map pan, zoom, and Building D details. Lint, build, and whitespace checks passed. The known map chunk warning remains.

## 2026-12-11 — Remaining teammate feedback

- Made desktop navigation sticky as the branding row scrolls away and kept the mobile bottom bar. Added a Home shortcut to the featured workshop’s existing prototype registration controls and underlined the return-to-listing action in Messages.
- Verified all five tabs remain accessible while scrolling, exercised registration and cancellation from Home and the message-to-listing flow at 1440 px and 390 px, and repeated the coursework and campus checks. Lint, build, and whitespace checks passed.

## 2026-12-12 — Planner calendar review pass

- Made the existing Home planner link open a month calendar. The grid shows deadline titles on wider screens and markers on phones. Date selection opens the day’s agenda with the same completion controls as List. Added month navigation, a Today action, and arrow-key date selection.
- Kept manual entry and the upcoming/completed list. A saved deadline selects its scheduled day in the calendar. The navigation redesign and editable Home are later review passes.
- Captured the previous and updated planner at 1440 px and 390 px. Chrome verified month navigation, keyboard selection, creating a deadline in a future month, completion shared across views, and campus pan, zoom, and Building D details. Lint, build, and whitespace checks passed. The known map chunk warning remains.

## 2026-12-12 — Grouped navigation and editable Home

- Renamed the Campus navigation label to Explore and retained the `#campus` route. Added desktop disclosures and mobile shortcuts for Home, Market, Explore, and Profile. Planner can be reached from Home navigation independently of the coursework card.
- Added an Edit Home panel with a live preview, reorder and visibility controls, Save, Cancel, and Restore defaults. The map and community notice stay visible. Saved layout preferences apply to the current browser.
- Captured laptop and mobile before-and-after views. Chrome checked hover, keyboard disclosure, the new links, Home customization and persistence, the planner calendar, and the campus map’s pan, zoom, and Building D details. Lint, build, and whitespace checks passed. The known scene chunk warning remains.

## 2026-12-12 — Shared dropdown tab highlight

- Moved the hover and expanded backgrounds to the whole navigation tab so the label and chevron are highlighted together. Chrome checked all four dropdown tabs, keyboard and mobile navigation, and campus map interactions. Lint and build passed.
