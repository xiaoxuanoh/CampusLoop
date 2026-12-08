# Open questions and confirmation register

## How to use this register

These decisions and facts are unresolved. Do not silently choose plausible answers during implementation. **Requires confirmation** means the answer must come from the user, an appropriate campus/official source, or an explicitly approved prototype-policy decision as noted below. Update this register, affected documentation, and `SESSION_LOG.md` when an answer changes.

Priority: **High** blocks truthful or central implementation; **Medium** affects scope/design quality; **Low** can remain provisional longer.

## Project and assessment scope

| ID | Priority | Question requiring confirmation | Impact and suggested source | Status |
| --- | --- | --- | --- | --- |
| OQ-01 | Medium | What is the final project name? “CampusLoop” is only a working title. | Branding, README, fixtures, assessment material; project owner. | Requires confirmation |
| OQ-02 | High | Which functions must appear in the assessed prototype, and at what interaction depth? | User approved in Stage 18: all seven feature areas (verification, marketplace/exchange, map, activities, planner, polls, reporting/trust) at their current interaction depth form the assessed scope. | Resolved — approved in Stage 18 |
| OQ-03 | Medium | What level of map navigation simulation is required: destination focus, illustrative outdoor path, step-like guidance, or another bounded demo? | Scene/path data, testing, and risk of seeming like real wayfinding; project owner plus map references. | Requires confirmation |
| OQ-04 | Medium | Should later product collections reset on refresh, persist locally, or offer a demo reset control? | User approved in Stage 18: refresh-to-reset is the testing reset procedure, documented in `USER_TESTING.md`; no durable storage or demo-reset control is added for the prototype. | Resolved — approved in Stage 18 |
| OQ-05 | Low | Which browsers/devices and assessment machine must be supported? | Test matrix and performance levels; project owner/assessment environment. | Requires confirmation |

## XEC campus facts and assets

| ID | Priority | Question requiring confirmation | Impact and suggested source | Status |
| --- | --- | --- | --- | --- |
| OQ-06 | High | What is the exact/official use of Building F? | The official guidebook confirms Zemo Cafe (F-1005, Western restaurant, 8:00–20:00 Mon–Sat) and an F Northeast entrance; the academic units table omits F, so uses beyond the cafe remain unresolved. | Partially resolved — cafe confirmed from guidebook; other uses still require confirmation |
| OQ-07 | High | What are the official names of the student living-quarters buildings? | The living quarters occupy a diagonal parcel west of Fuda Road along the canal. The owner annotation identifies Buildings 1–6 by common student usage. Official names remain unconfirmed, so fixtures use "Living Quarters Building 1–6" with an unconfirmed status. The two additional canal-side footprints are visible in satellite imagery. Their names and uses require confirmation and are omitted from the app. | Partially resolved — student usage known; official names require confirmation |
| OQ-08 | High | What relative layout, footprints, names, departments, facilities, and hours accurately describe Buildings A–G and relevant H/J/M/shared facilities? | Resolved from the official XEC campus guidebook (2023, xjtlu.edu.cn; copy in `docs/reference/`): ring-shaped Learning Mall campus, college letters A–G around the ring, H Administrative Services Centre, J Students Centre, M Multifunctional Hall, units per building, and a few sourced hours. Footprint proportions and most hours remain simplified/unconfirmed. | Resolved — layout and uses confirmed from guidebook; proportions/hours still require confirmation |
| OQ-09 | High | Where exactly are the gym, stadium, outdoor sports areas, river, roads, paths, bridges, gardens, and open spaces relative to the buildings? | The published campus map and Google satellite imagery show the canal through the teaching ring, its northeast and south branches, Fuda Road at the dorm parcel’s east edge, and the track and courts southwest of the ring. Detailed gym facts and exact landmark positions still require confirmation. | Resolved — composition confirmed from guidebook/references; details require confirmation |
| OQ-10 | Medium | Which campus photographs or illustrations may be used, under what permissions? | Location panels and visual assets; asset owner/official communications source. | Requires confirmation |
| OQ-11 | High | What are the exact approved pickup/drop-off landmarks for Buildings A–H and Living Quarters Buildings 1–6, and who/what defines “approved”? | Core exchange safety and pickup map; project owner and appropriate campus authority/policy. Candidates now sit at guidebook-named entrances but remain illustrative until approval. | Requires confirmation |
| OQ-12 | Medium | Does the prompt’s example D Building label (“Library · AIAC · IoT”) reflect confirmed current facilities? | Resolved: the official guidebook lists the Library, School of AI and Advanced Computing, and School of Internet of Things in Building D. | Resolved — confirmed from guidebook |

## Marketplace, learning, and safety policy

| ID | Priority | Question requiring confirmation | Impact and suggested source | Status |
| --- | --- | --- | --- | --- |
| OQ-13 | High | What are the final marketplace categories and definitions of “Other approved student-created products”? | Forms, filters, moderation, fixtures; project owner with safety review. Current categories are proposals from the brief. | Requires confirmation |
| OQ-14 | High | What is the final food-listing policy: allowed packaged foods, expiry/allergen/storage information, and exclusions? | Listing form, examples, moderation; project owner and applicable university/food-safety guidance. Conservative baseline is in `CONTENT_AND_SAFETY.md`. | Requires confirmation |
| OQ-15 | High | What detailed tutoring and learning-resource policy applies, including permitted support, pricing examples, originality, recording permission, and takedown/review? | Creation/detail rules and moderation; project owner and academic-integrity/copyright guidance. Firm prohibitions remain in force. | Requires confirmation |
| OQ-16 | Medium | What constitutes sufficient prototype moderation and appeal/review evidence for assessment? | Project owner/assessment brief. Stage 15 now provides structured private reports, local review outcomes, listing/poll visibility changes, shared blocking, and an appeal-request/review path; whether this is sufficient assessment evidence remains open. | Requires confirmation |
| OQ-17 | Medium | Are staff members allowed to buy/sell/tutor in the pilot narrative, or only participate in selected community functions? | Role fixtures and permissions presentation; project owner. | Requires confirmation |

## Coursework and external services

| ID | Priority | Question requiring confirmation | Impact and suggested source | Status |
| --- | --- | --- | --- | --- |
| OQ-18 | Medium | Will coursework data remain entirely manual throughout the assessment prototype? | Planner scope and user expectations; project owner. Stage 13 is manual-only with no Learning Mall connection; whether that remains sufficient for final assessment requires confirmation. | Requires confirmation |
| OQ-19 | Low | Is optional future deadline sharing with classmates worth retaining in later product discovery? | Future data/privacy model, not pilot implementation; project owner/user research. | Requires confirmation |
| OQ-20 | Low | If production work ever proceeds, would official XJTLU SSO and a licensed external payment provider be approved? | Long-term direction only; university/provider approvals. Neither is current scope and neither may be claimed. | Requires confirmation |

## Visual, interaction, and technical decisions

| ID | Priority | Question requiring confirmation | Impact and suggested source | Status |
| --- | --- | --- | --- | --- |
| OQ-21 | Medium | Which Home modules are highest priority, and which can be collapsed to avoid clutter? | Information hierarchy; user testing/project owner. All candidate modules remain documented. | Requires confirmation |
| OQ-22 | Medium | What visual references best represent the desired semi-realistic XEC style without photorealism? | User approved the middle-ground style with the ring-layout rebuild: simplified materials but silhouette-level forms matching the real campus (ring, U-shaped wings, round H, stadium roof, canal and bridge), using the official guidebook and owner-provided map references. | Resolved — approved during ring-layout rebuild |
| OQ-23 | Medium | What local-hour boundaries should define dawn/day/sunset/night for the manual/local lighting prototype? | User approved fixed demo ranges in Stage 11: dawn 05:00–06:59, day 07:00–16:59, sunset 17:00–18:59, night 19:00–04:59. These are not solar/official campus data. | Resolved — approved in Stage 11 |
| OQ-24 | Medium | What frame/bundle/load budgets are acceptable on assessment laptop and target phones? | Quality levels and performance acceptance; project owner plus measurements in stages 8, 16, and 17. | Requires confirmation |
| OQ-25 | Medium | Which exact dependency versions and scaffold/check tooling should be approved for stage 2? | React/React DOM 19.3.1, Vite 8.3.8, TypeScript 6.0.3, and the approved Vite/ESLint/type tooling are pinned in `package.json` and `package-lock.json`. TypeScript 6.0.3 replaced the initially proposed 7.0.2 with user approval because typescript-eslint 8.73.0 declares support for TypeScript below 6.1.0. | Resolved — approved and installed in Stage 2 |
| OQ-26 | Low | Should quality selection be automatic only or expose a user-facing quality control? | Map settings and test matrix; project owner/user testing. Automatic with possible override is only a proposal. | Requires confirmation |
| OQ-27 | Medium | Which exact Stage 8 map packages should be approved? | User approved three 0.187.0, @react-three/fiber 9.8.2, @react-three/drei 10.7.9, and development-only @types/three 0.187.0; pinned in the manifest/lockfile. | Resolved — approved and installed in Stage 8 |

## Current decisions that are not open

These boundaries should not be relitigated silently: XEC is the pilot; no real passwords/SSO/payments/accounts/live location/official integrations; tutoring is separate from a prohibited generic Services category; public precise pickup points only; all campus uncertainties must be labelled; one responsive architecture; local structured example data; dependencies require approval; and implementation proceeds through separately approved roadmap stages.
