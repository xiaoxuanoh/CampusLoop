# Prototype test plan

## 1. Purpose and current status

This plan defines verification for the interactive assessment prototype. The Stage 15 shell, verification, Home, Marketplace, Messages/transactions, Activities, Planner, Buy-or-Skip polls, profiles/trust/moderation, and interactive Campus/pickup/lighting scene have lint/build checks and temporary headless-Chrome interaction/rendering checks, but no persistent automated unit, component, or end-to-end test suite. Record actual commands/results in `SESSION_LOG.md` and never substitute compilation alone for user-flow testing.

Test data must be fictional/anonymised and must not include passwords, payment credentials, real private messages, dormitory rooms, live locations, or sensitive reports.

## 2. Test levels

- **Unit (Vitest):** email-domain recognition, validation, filters, poll totals/closure, lighting-phase boundaries, transaction transitions, and rating eligibility.
- **Component (React Testing Library):** accessible forms/navigation, Home composition, listing/request creation, messages, polls, planner, profile/report flows, panels/sheets, and error/status announcements.
- **End-to-end (Playwright later):** critical desktop/mobile user flows and route/state continuity.
- **Manual/exploratory:** 3D visual quality, camera/touch feel, screen reader, real-device performance, lighting, safety wording, and user-testing tasks.

Automated accessibility checks may supplement but never replace keyboard, screen-reader, contrast, and task-based review.

## 3. Desktop-browser testing

Test the supported browser matrix once agreed, including at least an available Chromium browser, Firefox, and Safari on macOS where feasible; include Edge if assessment devices require it.

For each browser:

- Public welcome, mock verification, and all five primary destinations work.
- Laptop navigation, forms, dialogs, links, and browser back/forward behave predictably.
- Market/planner grids use desktop width without clipping or excessive empty space.
- Campus search/filter/panel remain usable; canvas loads and cleans up after navigation.
- Zoom at common desktop viewport sizes and browser text/page zoom; check focus visibility and overflow.
- No console errors, failed local assets, or stale UI state in the exercised flow.

Record browser/version, OS, viewport, result, and evidence for failures.

## 4. Responsive mobile testing

Use representative narrow/wide phone and tablet viewports plus at least one real touch device before final user testing when available.

- Five-item bottom navigation remains visible, reachable, and correctly labelled; safe-area insets do not obscure it.
- No horizontal page overflow; cards/forms/results stack legibly and touch targets are usable.
- Campus is nearly full-screen; details become a dismissible bottom sheet with sensible focus.
- Tap replaces hover; drag/pinch do not accidentally trigger unrelated navigation; reset remains accessible.
- Marketplace, planner, messages, polls, and profiles retain equivalent functions.
- Low-quality mode reduces expensive scene details without removing information.
- Rotate device and resize during an open panel/form; state is not unexpectedly lost.

Stage 16 verification used real Chrome with touch emulation and high-DPI device metrics against the production-shaped dev build. The mobile scene passed the low-quality DPR cap (≤1 at 2× device scale), reduced presets (5 trees, no students, no shadows, compact labels), demand frameloop, near-full-screen safe-area layout, and the low-power caption. Real dispatched touch events passed one-finger pan, two-finger pinch, page-scroll isolation, and deterministic reset. The bottom sheet passed heading focus, simulated-route privacy wording, touch scrolling with overscroll containment, portrait→landscape→portrait orientation preservation within the viewport, close, and focus return. Pickup mode retained all eleven candidates, compact markers, privacy wording, and the non-3D list. Representative mobile Market search/detail, planner creation, poll voting, and Profile continuity passed with 16 px form controls; all primary routes had no overflow at 390 px and representative routes at 320 px. Desktop 1440 px retained balanced quality, DPR ≤1.5, shadows, fourteen labels, the static side panel, and reduced-motion demand rendering. No browser runtime/console errors occurred. This is emulated evidence, not a real-device performance guarantee.

The post-Stage-18 satellite-layout rebuild (owner-directed, matching the Amap satellite arrangement: curved college arcs A–G hugging the Learning Mall ring, round H, J/M/S north, a winding boundary river wrapping west/north/east with a bridge, and six living-quarters blocks in two columns west of the river) was verified with lint/build and the same headless-Chrome harness against the production preview. Desktop day/golden-hour/night passes covered the satellite-matched default view, Building D selection with confirmed-status panel text, the simulated route from the bridge plaza, pickup mode with all fourteen candidate labels at outward-facing entrances, the updated orbit caption, the Home ring-preview card with corrected dorm numbering, and a fresh-load 390 px mobile pass showing the whole campus in the wider portrait field of view; screenshots were compared against the satellite and guidebook references. No browser runtime/console errors occurred. Scene chunk stays ≈973 kB minified and the documented large-chunk warning remains.

An owner review round corrected four things against the guidebook entrance maps and Amap references: the college U-wings now open **outward** (matching the official maps), the "Learning Mall" name was removed entirely (the ring is unlabelled geometry, not a listed location), the water was redrawn as a continuous northwest→southeast river separating the living-quarters cluster (southwest bank, six buildings per the owner-annotated map) from campus (northeast bank, sports ground by the river, Block A at the southeast stretch), and the bridge now crosses at the cluster. A second headless-Chrome pass confirmed no "LM"/"Learning Mall" text remains, all 17 building labels render, and pickup mode still shows 14 candidates without console errors.

The 2026-12-08 source-based revision supersedes the boundary-river layout described above. Lint and the production build passed. Temporary layout assertions checked the west approach and two canal branches, land positions for all selectable building centres and pickup candidates, all seven U-shaped buildings, and the annotated dormitory order. Headless Chrome exercised desktop orbit and reset, Building D search and route, fourteen pickup markers, night lighting and the text alternative. A fresh 390 px mobile load framed the dorms and ring with nonoverlapping compact building labels. No browser runtime or console errors occurred. This pass used desktop Chrome and mobile emulation.

A third owner review round refined the composition against a close-up satellite reference: the ring diameter was enlarged so its band overlaps the closed ends of the college U's (the ring reads as the connecting channel, with colleges appearing to sit on and cross it), the water was rerouted into a Y-shape whose branch crosses the campus interior through the ring area and exits northeast while the main flow continues southeast past Block A, and the six living-quarters buildings were scattered with varied rotations to mimic the satellite rather than a regular grid. A headless-Chrome pass (day/night, selection, simulated route, pickup mode) confirmed no console errors and no "Learning Mall" text.

## 5. Keyboard and screen-reader accessibility

- Complete verification, listing/search, poll vote, deadline creation, report, and pickup selection using keyboard only.
- Tab order follows the visual/task order; all interactive elements have visible focus and accessible names.
- Escape closes dialogs/panels/sheets where appropriate and focus returns to the trigger.
- Current navigation, selected filters, transaction state, poll results, and validation are not conveyed by colour alone.
- Status changes such as vote confirmation, mock registration, and errors are announced appropriately without excessive interruption.
- Campus has an accessible name/instructions; semantic search/results/details provide all essential tasks without canvas gestures.
- Screen-reader headings, landmarks, forms, buttons, lists, and dialog names are meaningful.
- Text and controls maintain readable contrast in every lighting phase and browser zoom/reflow remains usable.

Stage 17 verification used real Chrome with CDP-driven key events and computed-style measurement. Keyboard-only flows passed for mock verification, skip-link-first tab order, campus building/pickup selection with panel focus and Escape return, poll voting with `role="status"` announcement, planner validation focus/`role="alert"`/`aria-invalid` and creation, report-form open/cancel focus management, and conversation messaging. All nine routes passed accessible-name, h1, and banner/nav/main landmark scans; Home's 19 tab stops all showed visible outlines and names; `aria-current`/`aria-pressed` states avoid colour-only signalling. Computed text contrast passed ≥4.5:1 for labels, captions, and controls in dawn/day/sunset/night (11.2–14.9:1) and on five feature routes (6.4–14.9:1); the audit measured daytime pickup labels at 3.99:1 and the amber chip was darkened (#b96d19 → #a05f10, now 5.07:1). Reduced motion set scroll to auto, demand rendering, and no poll bar/count animation. Eight routes reflowed without horizontal overflow at 640 px (200% zoom equivalent). Screen-reader testing remains structural/semantic, not a live VoiceOver/NVDA pass.

## 6. Reduced-motion behaviour

With reduced motion enabled:

- Vote counts/bars update without nonessential animation and retain textual confirmation/results.
- Camera focus and lighting changes are immediate or minimally transitional rather than sweeping.
- Water, trees, and student figures stop nonessential motion.
- No functional information disappears and no rapid flashing occurs.

With motion allowed, animations remain restrained and do not delay task completion.

## 7. Marketplace flows

Test browse, search, category filter, clear/empty results, details, save/unsave, sale listing, and item request.

- Categories distinguish physical items, tutoring, and original resources; no Services category appears.
- Required-field and invalid-price/date/input states preserve drafts and explain correction.
- Listing/request appears correctly in Market and profile local state.
- Food examples obey the current conservative rules and final-policy uncertainty is not hidden.
- Tutoring/resource boundaries appear at creation/detail; assessed work, cheating, impersonation, stolen/copyrighted content, unauthorised recordings, and guarantees are prohibited/reportable.
- Message seller opens the correct listing context.

## 8. Messaging and transaction flow

Exercise both happy and alternate paths:

1. Contact seller/tutor and add a local message.
2. Express intent; seller confirms, declines, or buyer cancels.
3. Select/change public pickup point and meeting time.
4. Confirm the same location card and status appear in thread and transaction record.
5. Complete the exchange; confirm rating becomes available only then.
6. Submit rating/review and verify profile summary/local record updates consistently.
7. Report an inappropriate message and block a member; verify local-only wording.

No real message delivery, payment, credentials, funds-held language, or invalid backward/skip state should occur. Refresh/persistence behaviour must match the documented prototype limitation.

## 9. Poll interactions

- Create valid poll with title/image/price/explanation/closing time; validate missing or invalid values.
- Vote Buy and Skip across example members; derived totals and percentages are correct.
- Duplicate-vote or vote-change behaviour follows one explicit rule.
- Confirmation, count/result bar, and comments beneath the poll work with keyboard and reduced motion.
- Save and simulated in-community share provide clear local feedback.
- Closed poll displays results/comments and rejects new votes.
- Zero-vote and tied states do not produce division errors or misleading winners.

Stage 14 verification used deterministic poll-rule checks and real Chrome against three relative-dated examples. Creation passed required/negative-price/past-closing/image-alt validation, draft-preserving clear, explicit preview/edit/publish, local PNG rendering, and focus management without publishing early. Keyboard Buy voting updated shared Home/poll totals from 42/18 to 43/18 with rounded 70%/30% text and animated bars; duplicate votes were disabled. Comments, saved filtering, local share feedback, first Skip vote, closed tied results, and closed-poll comments passed. Refresh restored only initial polls/votes/comments/saves. Reduced motion removed count/bar animation while retaining textual updates; query-only deep-link focus and a clean 390 px mobile layout with five primary destinations passed. Desktop/preview/created/mobile screenshots were visually reviewed, with no browser runtime/console errors. No persistent test suite was installed.

## 10. Map controls and building interactions

- Pan/drag, zoom, rotate, tilt, and reset work with supported mouse/touch/controls.
- Camera bounds prevent excessive distance, underground/inside geometry, and loss of campus orientation.
- Labels remain legible through movement and phases; collision/priority rules avoid unacceptable clutter.
- Hover highlights on pointer devices; click/tap opens the correct details; keyboard/list selection is equivalent.
- Search/filter finds included A–G/H/J/M, dormitory, facility, activity, and pickup examples without presenting unconfirmed facts as official.
- Panel/sheet contains only sourced or marked details; Navigate here is clearly simulated and resettable.
- WebGL failure/non-3D fallback preserves search, details, activities, navigation simulation, and pickup selection.

## 11. Pickup-point selection and privacy

- “View pickup/drop-off locations” de-emphasises ordinary detail and prioritises pickup markers.
- Buildings A–G and Dormitories 1–4 have the intended example markers only after content is supplied; no entire-building ambiguity.
- Marker and semantic list select the same precise public landmark.
- Transaction accepts the selected point and conversation/record retain its identity.
- Candidate points are not labelled approved; official status requires a source.
- Search fixtures, UI, screenshots, transaction state, and reports for room numbers/private residential locations/live positions: none are allowed.
- Dormitory points are limited to public entrances/receptions.

## 12. Time-based lighting

- Test dawn, day, sunset/golden hour, and night through manual preview.
- Verify sky, sun colour/position, ambient light, shadows, windows, atmosphere, and label contrast change as designed.
- Use local time is the default; preview is visibly active and returning to local mode works.
- Unit-test exact phase-boundary logic once ranges are implemented, including midnight/noon and boundary-adjacent values.
- Changing system/local time in a controlled test updates at the designed low-frequency interval; no per-frame app rerenders.
- Reduced-motion and low-quality modes preserve readable content and avoid expensive transitions/effects.
- No view claims actual weather, live campus lighting, or real-time conditions.

Stage 11 verification used the approved ranges (dawn 05:00–06:59, day 07:00–16:59, sunset 17:00–18:59, night 19:00–04:59). A temporary Chrome harness passed eleven exact boundary cases, default/local restoration, controlled local-clock updates, all four real WebGL previews, night-only window state, fourteen visible labels, and ordinary/pickup label contrast. Computed building-label contrast ranged from 11.15:1 to 14.25:1. Reduced-motion, three mount/unmount cycles, and a clean 390 px mobile load with exactly a 390 px layout viewport passed. Desktop/mobile phase screenshots were visually reviewed. These are temporary checks, not a persistent Vitest/Playwright suite or a cross-device performance guarantee.

## 13. Activities and planner

Activities:

- Browse all requested example types; inspect date/time/location/language/organiser/availability.
- Simulated registration/reminder states update and full/cancelled examples behave correctly.
- Location link opens the correct Campus selection; no Outlook claim appears.

Stage 12 verification used real Chrome against eight relative-dated examples. Home entry, all seven categories, organisation/example metadata, and card focus passed. Keyboard registration changed 12/24 to 11/24 remaining places and reversal restored 12/24; reminder state appeared on Home and persisted across in-session navigation. Full/cancelled action guards, full-event reminders, category/search/empty reset, activity → Building A → activity navigation, query-only deep-link focus, and refresh reset passed. A clean mobile load explicitly measured a 390 px viewport with no overflow and five primary destinations. Desktop/mobile screenshots were visually reviewed. No persistent test suite was installed.

Planner:

- Add title/module/due date/reminder; validate required and invalid date inputs.
- Upcoming ordering, complete/reopen, and Home reminder derive consistently.
- Data is manual/private to example member; no Learning Mall/official module claim or real notification appears.

Stage 13 verification covered pure required/invalid/past/equal/future validation and real Chrome user flows. Empty submission focused the title and showed three errors; past submission focused the due field while preserving title/module/reminder. A valid future deadline appeared first in upcoming/Home with its one-hour local reminder. Keyboard completion moved it to Completed, reopening restored Upcoming, and clearing a draft added nothing. Completing all three current entries produced empty planner/Home states. Refresh restored two upcoming and one completed examples without the new entry. A clean 390 px mobile planner had no overflow and retained five primary destinations. Desktop/mobile screenshots were visually reviewed; no persistent test suite was installed.

## 14. Performance and resilience

Measure after a production build when possible, using representative laptop and mobile hardware:

- Initial non-Campus pages do not eagerly load the full 3D bundle.
- Record bundle size, scene load time, interaction responsiveness, approximate frame behaviour, and resource cleanup; investigate regressions before adding visual detail.
- Test high/balanced/low presets and capped pixel ratio/shadows/reflections/animated detail.
- Navigate repeatedly into/out of Campus and watch for increasing memory, duplicate canvases, or continuing background work.
- Test slow asset loading, WebGL unavailable/context loss where feasible, hidden tab/off-screen scene, and low-powered mobile mode.
- No performance target should be declared met without measured evidence. As a provisional experience goal, aim for smooth laptop interaction and usable approximately 30 fps-or-better mobile rendering, adjusting quality rather than removing essential tasks.

Stage 17 verification used the production build served by `vite preview` in real Chrome. Initial non-Campus load transferred ~99 kB of JS with no CampusScene chunk; Campus navigation lazy-loaded the 255 kB (gzip) scene chunk in ~430 ms. Five Campus↔Home mount/unmount cycles kept exactly one canvas and showed no post-GC heap growth (steady 41–45 MB). With WebGL context creation blocked, the scene boundary showed the unavailability alert and the semantic fallback retained building details, route simulation, all eleven pickup candidates, pickup details, and search. Visible-page frame scheduling held ~60 rAF/s in balanced mode. Headless Chrome can suspend BeginFrames after DOM/WebGL changes, stalling rAF-dependent focus return; this is an emulator artefact (real visible tabs schedule frames continuously) and the harness nudges frames while polling. Real-device frame-rate measurement remains open for user-testing preparation.

## 15. Privacy, trust, and safety scenarios

Attempt to submit or expose prohibited services, assessed-work help, cheating, copyrighted/stolen resources, unauthorised recordings, misleading guarantees, unsafe food, harassment, fraud, and private locations. Verify clear rules, report paths, and local moderation states.

Also verify:

- No password/payment fields, official SSO/integration claims, or real external effects.
- Verification is labelled as prototype-only and is not the sole trust signal.
- Report/block controls work from relevant profile/message/content contexts.
- Reports retain context without public exposure; moderation and appeal/review examples do not promise real response/enforcement.
- No live user location, dormitory room, private residential point, or real sensitive test data appears.

Stage 15 verification used pure rating-summary checks and real Chrome against fictional profiles and shared feature providers. Own/member profiles passed role/student/staff wording, two-way fixture exchange history, live listings, saved Market/poll content, voting activity, private reports, and query focus. Poll votes/saves appeared on Profile. Profile block/unblock immediately disabled/restored the related Message composer and coordination. Report forms moved focus to Reason, returned it on cancel, and retained structured member/listing/conversation context. Moderation passed under-review/action-taken outcomes, local listing removal, target deep links, and appeal request/completion. Ratings remained absent before completion, accepted one 4/5 review after completion, and updated Jay’s exchanges/reviews. Poll/comment report entries and conversation reporting passed. Refresh restored initial reports, ratings, saves, and blocks. Clean 390 px own/member/moderation layouts and a 320 px overflow check passed with five primary destinations; desktop/member/moderation/mobile screenshots were visually reviewed. No browser errors or persistent test suite were added.

## 16. User-testing tasks

Give participants the prototype disclosure and ask them to complete tasks without leading instructions:

1. Enter the XEC community using mock student verification and explain what verification means here.
2. Find a relevant item, save it, and contact the seller.
3. Coordinate a public pickup/time, complete the mock exchange, and leave a rating.
4. Post either a sale item or request and identify relevant safety rules.
5. Find a building, inspect its details, and simulate Navigate here.
6. Find an activity, locate it on Campus, and set a mock reminder/registration.
7. Add and complete a coursework deadline.
8. Create or vote/comment on a Buy-or-Skip poll and interpret the result.
9. Report concerning content or a message and optionally block the member.
10. Describe what information they trust, what feels private, and which features they would actually use.

Observe completion, hesitation, errors, misinterpretation of prototype status, map orientation, and feature priority. Do not collect real credentials, payment information, sensitive exchange details, private residential data, or live locations. Use findings to resolve `OPEN_QUESTIONS.md`, especially assessment must-haves and navigation fidelity.

Stage 18 prepared and rehearsed these tasks: the assessed scope (all seven feature areas at current depth) and the refresh-to-reset procedure were approved, and `USER_TESTING.md` records the disclosure script, facilitator run sheet, task sheet, observation template, feedback questions, and known limitations. An automated pilot rehearsal executed tasks 1–9 back-to-back in real Chrome against the dev build — verification with disclosure, search/save/contact, intent/pickup/completion/rating, listing creation with rules, building details and simulated navigation, activity registration/reminder/map link, deadline add/complete, poll vote/comment/results, and report/block — with no browser console errors; a repeat run confirmed refresh restores the known fixtures. Task 10 remains a facilitated discussion with live participants.
