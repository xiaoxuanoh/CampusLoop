# Product requirements

## 1. Requirement conventions

These requirements describe the intended assessment prototype, not production guarantees. “Must” indicates required prototype behaviour or a firm boundary; “could” identifies optional detail within the stated scope. All data and external interactions are local simulations unless explicitly changed in a later approved decision.

Global acceptance conditions:

- The experience visibly focuses on XEC and uses structured example data.
- Prototype verification, messages, transactions, activities, navigation, and moderation are labelled as simulations where confusion could arise.
- No workflow requests real passwords, real payments, private residential locations, or live user positions.
- Uncertain campus facts are marked **Requires confirmation** and tracked in `OPEN_QUESTIONS.md`.
- All primary tasks are usable on laptop and mobile, by keyboard where applicable, and without relying exclusively on 3D, colour, hover, or animation.

## 2. Public welcome and mock verification

**PR-01 Welcome:** The public experience must explain the private campus-community purpose, XEC pilot, main benefits, and prototype status before entry.

**PR-02 Email recognition:** Mock registration must recognise student addresses such as `@student.xjtlu.edu.cn` and staff addresses such as `@xjtlu.edu.cn`, and distinguish the resulting example role.

**PR-03 Mock code:** The flow must simulate sending and entering an email verification code. It must clearly state that no real email is sent and provide a usable demonstration path.

**PR-04 Honest access:** The interface must label verification as a prototype simulation, must not request/store passwords, and must not claim XJTLU SSO or official integration.

**PR-05 Validation:** Invalid or unrecognised addresses and incorrect/expired mock codes must produce clear, accessible recovery states rather than silent failure.

## 3. Application structure and roles

**PR-06 Primary areas:** The authenticated product must provide Home, Market, Explore, Messages, and Profile. Explore contains the pilot’s campus map, activities, and pickup points.

**PR-07 Mobile navigation:** Those five destinations must appear in a mobile bottom navigation bar, with the current destination identifiable by more than colour alone. Section shortcuts appear above the current page content.

**PR-08 Laptop navigation:** The five primary destinations remain visible in a sticky top navigation bar while the branding row scrolls away. Hover and keyboard-operable disclosure buttons reveal section shortcuts.

**PR-09 Roles:** The model must distinguish community member, moderator, and organisation administrator. The pilot must demonstrate member interactions and only a small moderation example; full administration is excluded.

**PR-10 Responsive components:** One responsive implementation must support desktop and mobile rather than separate applications.

## 4. Function 1 — Home

**PR-11 Overview:** Authenticated Home must provide a personalised, glanceable overview of campus life without excessive density.

**PR-12 Content:** Home should compose a map preview or map-centred hero, at least one upcoming activity, recommended listings, a current Buy-or-Skip poll, a coursework reminder, nearby pickup/activity information, an important example announcement, and quick links to Market, Campus, and Messages. Content priority may be validated through user testing.

**PR-13 Continuity:** Cards and quick links must lead to the relevant detail or feature state rather than being dead decorative elements.

**Home layout preferences:** Members can reorder cards, hide optional cards, and restore the default layout. The map and community notice remain visible. Saved layout preferences persist in the browser, and Planner remains reachable through Home navigation.

**PR-14 Activity without clutter:** Desktop must use available width deliberately; mobile must stack content with clear priorities and no horizontal overflow.

## 5. Function 2 — Campus marketplace

**PR-15 Discovery:** Members must be able to browse physical-item listings, search by relevant text, filter by category, and open a listing detail view.

**PR-16 Listing details:** A detail view must show sufficient example information to understand the item/resource, condition or format where relevant, price or request context, member, and available exchange/coordination action.

**PR-17 Member actions:** Members must be able to save/unsave listings, create a sale listing, and post a request for an item using local prototype state.

**PR-18 Contact:** Listing and request views must provide an in-app messaging entry point; exchanging WeChat details must never be required.

**PR-19 Exchange:** Marketplace coordination must allow selection of an approved pickup/drop-off point, display a mock transaction record, mark an exchange complete, and rate the other participant after completion.

**PR-20 Categories:** Proposed categories are Textbooks, Electronics, Dormitory Supplies, Clothing, Food and Unopened Packaged Goods, Moving-out Sales, Tutoring, Original Study Resources, and Other Approved Student-created Products. Final categories and food policy require confirmation.

**PR-21 Category boundary:** Tutoring must remain its own category. A broad “Services” category must not be introduced.

## 6. Function 3 — Tutoring and learning resources

**PR-22 Offers:** The prototype must support examples of subject tutoring, language practice, original revision notes, study guides, templates, and student-created recorded lessons.

**PR-23 Discovery:** Tutoring and resources must be distinguishable from physical items and searchable/filterable within Market.

**PR-24 Integrity notice:** Creation and detail experiences must clearly communicate that assessed-work completion, exam cheating, impersonation, stolen or copyrighted materials, unauthorised recordings, and misleading academic guarantees are prohibited.

**PR-25 Reporting:** Users must be able to report concerning tutoring/resource content through the common reporting flow.

## 7. Function 4 — Should I? community polls

**PR-26 Creation:** A member must be able to create an item or activity poll with a question, reason, total-vote goal, Yes and No choices, and a closing time. Description, image, and price are optional.

**PR-27 Participation:** Members must be able to vote, see vote totals and result proportions, read/add example community comments, save a poll, and use an in-community share action.

**PR-28 Feedback:** After voting, counts and result bars should update smoothly and a small confirmation should appear. Comments should open beneath the poll.

**PR-29 Accessible motion:** Animations must respect reduced-motion preferences; results and confirmation must remain understandable without animation or colour.

**PR-30 Closing:** Closed polls must clearly display their state and prevent additional votes while preserving results and comments.

**PR-30a Entry and layout:** Market’s violet launcher opens a centered popup. Its breathing glow continues after the popup is closed and becomes static with reduced motion. The first launch offers a skippable countdown, while Home opens its featured poll directly and existing shared links remain valid. Creation is a separate view. Minimizing keeps the open state within Market.

**PR-30b Decision cards:** The board starts with the participation side of each fixed-size card in a single scrollable column. Swiping, pointer or trackpad gestures, or a keyboard-operable button reveal the proposal and its Yes and No controls in place. The border reflects total Yes and No votes divided by the poster’s fixed goal, independently of the vote split.

## 8. Function 5 — In-app messaging

**PR-31 Prominence:** Messages must remain in primary navigation.

**PR-32 Conversations:** Members must be able to open realistic example conversations with buyers, sellers, or tutors and view listing context.

**PR-33 Prototype composer:** The interface may simulate sending messages using local state, but must not connect to a real messaging service or imply delivery outside the prototype.

**PR-34 Location cards:** A conversation must support sharing an approved pickup point and displaying it as a location card linked to Campus.

**PR-35 Transaction context:** Relevant conversations must display simulated transaction status and coordination actions.

**PR-36 Safety:** Users must be able to report inappropriate messages and access blocking controls without needing to reveal a personal WeChat account.

## 9. Function 6 — Transaction coordination

**PR-37 Simulated sequence:** The prototype must demonstrate purchase intent/offer, seller confirmation, pickup-point selection, meeting-time selection, transaction status, completion confirmation, and post-completion rating/feedback.

**PR-38 Record:** A mock transaction record must show participants/context, listing, selected public place/time, state history or current state, and completion state using example data.

**PR-39 State integrity:** Actions must be appropriate to the current state; for example, rating becomes available only after completion.

**PR-40 Payments:** No real payment processing is permitted. The prototype must not suggest that XJTLU or the project team holds funds. Any future licensed payment-provider integration is outside current scope.

## 10. Function 7 — Interactive XEC campus map

**PR-41 Visual direction:** Campus must present a semi-realistic architectural 3D scene, not a basic embedded commercial map. It should use simplified concrete, glass, metal, water, vegetation, soft shadows/reflections, and restrained environmental motion.

**PR-42 Locations:** The scene plan must include Buildings A–G; H, J, M and important shared facilities where relevant; Dormitories 1–4; gym, stadium, outdoor sports, river, roads, paths, bridges, gardens, and open spaces. Exact relative geometry and official details require confirmation.

**PR-43 Camera:** Users must be able to pan/drag, zoom, rotate and tilt within controlled limits, and reset the view. Bounds must prevent excessive distance or disorientation.

**PR-44 Labels:** Important location labels must remain readable and visible as the camera moves. A label may combine a building and facilities, for example “D Building — Library · AIAC · IoT” only where those facility associations are confirmed; the example is not verification.

**PR-45 Selection:** Hover must highlight interactive buildings on supporting devices; click/tap must open location information.

**PR-46 Information panel:** Building details must include letter/name, confirmed departments/facilities, photograph or illustration placeholder, opening hours where known, current activities, approved pickup location, Navigate here, and a more-detail option. Unknown values must be omitted or explicitly marked unconfirmed.

**PR-47 Discovery:** Search and filters must help users find buildings, facilities, activities, and pickup points.

**PR-48 Navigation:** Navigate here must provide a clearly simulated route or guidance interaction, not exact indoor navigation or live positioning.

**PR-49 Map content:** Activities must appear at their example campus locations and approved marketplace meeting points must be available on the map.

**PR-50 Environment:** Restrained moving water, gently moving trees, a small number of student figures, activity/pickup markers, and night window lighting may enrich the scene without photorealism or crowds.

## 11. Function 8 — Pickup/drop-off map mode

**PR-51 Control:** A control labelled approximately “View pickup/drop-off locations” must toggle the mode.

**PR-52 Visual hierarchy:** In pickup mode, normal details become less prominent and approved pickup markers become prominent.

**PR-53 Coverage:** The design must provide markers associated with Buildings A–G and Dormitories 1–4, subject to confirmation of exact landmarks.

**PR-54 Precision:** Each marker must identify a precise visible public meeting point such as a main entrance, lobby, reception, or public landmark—not an entire building.

**PR-55 Dormitory privacy:** Dormitory points must be restricted to public entrances/receptions. Room numbers, private residential locations, and live positions are prohibited.

**PR-56 Transaction integration:** Users must be able to choose one of these points during marketplace coordination and see the same point in conversation/transaction context.

## 12. Function 9 — Real-time campus lighting

**PR-57 Local-time default:** The map must default to the user’s local time and support dawn, daytime, golden hour/sunset, and night phases.

**PR-58 Environmental response:** Phase changes must influence sky colour, sun position/colour, ambient light, shadow intensity, building-window illumination, label contrast, and environmental atmosphere.

**PR-59 Preview:** A manual time-preview control must support demonstrations/testing, with an obvious return to “Use local time.” The preview must not change the user’s system time or imply real campus conditions.

**PR-60 Accessibility/performance:** Lighting transitions must respect reduced motion where appropriate, maintain label/UI contrast, and scale expensive effects to the active quality level.

## 13. Function 10 — Campus activities

**PR-61 Discovery:** Members must be able to browse example university activities, workshops, first-aid training, society events, sports, competitions, and informal student-organised activities.

**PR-62 Cards:** Activity cards may include name, date/time, location, language, organiser, availability, registration and reminder actions, and a link to the map location.

**PR-63 Simulation:** Registration and reminders update local prototype state only. No Outlook connection or official event feed is claimed.

**PR-64 Map link:** The location action must open Campus with the relevant location selected or otherwise clearly identified.

## 14. Function 11 — Coursework planner

**PR-65 Manual deadlines:** Members must be able to add a coursework deadline, assign a module, set a due date, and configure a prototype reminder.

**PR-66 Tracking:** The planner opens to a month calendar with deadline titles on wider screens and date markers on phones. Selecting a date shows its deadlines and completion controls. A list view retains the upcoming and completed filters. All views use the same local state.

**PR-67 Home coursework:** Home shows up to three upcoming incomplete manual deadlines, soonest first, with each title, module, and due date/time. It links to the full planner and separately to the official [Learning Mall Core portal](https://core.xjtlu.edu.cn/). The portal link does not import or submit coursework.

**PR-68 Integration boundary:** No Learning Mall or official module-data connection is permitted. Optional sharing with classmates is a future possibility, not a required pilot feature.

## 15. Function 12 — Profile, trust, and safety

**PR-69 Profile:** A member profile may show display name, verified-XJTLU prototype status, student/staff role, listings, completed exchanges, ratings/reviews, saved items, and poll activity.

**PR-70 Controls:** Report and block controls must be available in relevant profile/content/conversation contexts.

**PR-71 Layered trust:** The product must not treat email verification as sufficient trust. It must include example ratings, reports, blocking, moderation, transaction records, prohibited-content rules, and an appeal/review concept.

**PR-72 Moderation example:** A small moderator-facing example must show how a report could be reviewed. It need not implement a complete administration system or production permissions.

## 16. Visual, responsive, and accessible experience

**PR-73 Style:** The interface must be modern, clean, student-oriented, trustworthy, distinctive, and visually restrained—not overloaded or excessively oversized.

**PR-74 Laptop map:** The map may occupy approximately 65–75% of the main Campus view, with right-side details and persistent search/filter controls.

**PR-75 Mobile map:** The map should be nearly full-screen, with bottom-sheet details, tap interactions, drag/pinch support, and reduced expensive effects.

**PR-76 Accessible alternatives:** Location search, details, activity discovery, and pickup selection must remain possible through semantic non-3D UI.

## 17. Future organisation configuration

**PR-77 Ownership:** Proposed local data must include `organisationId` or an equivalent organisation boundary.

**PR-78 Configuration concept:** Architecture should allow future organisation name/branding, email domains, verification method, rules, feature availability, roles/permissions, map, pickup points, categories, and moderation settings.

**PR-79 Pilot limit:** Do not build full multi-organisation infrastructure, organisation switching, or a complete administration portal for this prototype.

## 18. Explicit non-goals

The current prototype must not implement real XJTLU SSO, real passwords, real payments, real accounts, live location tracking, exact indoor navigation, official Outlook integration, official Learning Mall integration, production backend infrastructure, a complete organisation-administration portal, photorealistic building models, or production-security claims.
