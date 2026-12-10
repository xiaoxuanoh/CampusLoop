# User-testing facilitation guide

This guide prepares a rehearsed, repeatable user-testing session for the CampusLoop XEC assessment prototype. It implements roadmap Stage 18 and the tasks in `TEST_PLAN.md` §16. The pilot rehearsal (all tasks run back-to-back in real Chrome with no console errors) is recorded in `SESSION_LOG.md`.

**Scope (approved):** all seven feature areas at their current interaction depth — verification, marketplace/exchange, map, activities, planner, polls, and reporting/trust.

## 1. Session setup

- Serve the production build (`npm run build`, then `npm run preview`) or the dev server (`npm run dev`) and open the printed local URL in the participant's browser at a comfortable window size.
- Use the laptop viewport as the primary setup. A phone-sized window may be offered as an optional extra, not a requirement.
- **Reset between participants (approved procedure):** reload the page. All example data — listings, messages, transactions, votes, deadlines, reports, blocks, ratings — returns to the known starting fixtures. There is no durable storage; nothing carries over between sessions. Confirm the welcome page appears before the next participant begins.
- Do not use real email accounts, passwords, payment details, or personal information at any point. The verification code for every session is `246810`.

## 2. Prototype disclosure (read aloud before starting)

> CampusLoop is a student assessment prototype, not an official university service. It is not connected to XJTLU systems, and nothing you do here is real: verification is simulated, no email is sent, no money moves, no messages are delivered, and no one else can see what you do. Everything resets when the page reloads.
>
> Please don't enter real passwords, payment details, or private information — the prototype never needs them. I'm testing the prototype, not you. Please think aloud as you work. You can stop at any time.

## 3. Facilitator run sheet (~40 minutes)

| Step | Time | What happens |
| --- | --- | --- |
| 1 | 5 min | Welcome, disclosure (§2), consent to observe/note-take. |
| 2 | 25–30 min | Participant works through the task sheet (§4) unaided where possible. Facilitator observes and notes (§5); help only when the participant is fully blocked, and record the blockage. |
| 3 | 5–10 min | Feedback discussion (§6). |

Facilitator pointers:

- Give tasks one at a time, reading them as written. Do not name the exact buttons or locations.
- If the participant asks what something means, ask them what they think it means first — misread prototype wording is a finding.
- Task 3 requires the Messages area; the participant should discover that purchase intent, pickup, completion, and rating all live there.
- Task 10 is a discussion, not a click-through.

## 4. Participant task sheet

1. Join the XEC community using the student verification, and tell me what you think the verification did.
2. Find an item you might actually want, save it, and contact the seller.
3. Arrange a public pickup point and meeting time, complete the exchange, and leave a rating.
4. Post something of your own for sale (or request an item), and point out the rules you noticed while posting.
5. Find Building A on the campus map, look at its details, and try "Navigate here". Tell me what you think that showed.
6. Find a campus activity, see where it happens on the map, and register or set a reminder.
7. Add a coursework deadline and then mark it as completed.
8. Open **Should I?** from Market or Home, vote on a poll, add a comment, and tell me what the result is.
9. If something in the app concerned you, report it — and block the person involved if you would.
10. (Discussion) What information here do you trust? What feels private? Which features would you actually use?

## 5. Observation notes (one sheet per participant)

Record per task: **Completed unaided / Completed with help / Not completed**, plus notes on hesitation, wrong turns, errors, and any misinterpretation of prototype status (e.g. believing verification, payment, messaging, registration, or navigation is real or official).

| Task | Outcome | Hesitation / errors / misreadings |
| --- | --- | --- |
| 1 Verification | | |
| 2 Find & save & contact | | |
| 3 Exchange & rating | | |
| 4 Post & rules | | |
| 5 Map & navigate | | |
| 6 Activity | | |
| 7 Deadline | | |
| 8 Poll | | |
| 9 Report & block | | |

Also note: map orientation confusion, whether the 3D scene helped or hindered, mobile vs laptop comments, and any wording the participant believed was an official claim.

## 6. Feedback discussion and collection

Ask, and write down answers verbatim where possible:

1. What surprised you, good or bad?
2. Which features would you actually use on a real campus? Which would you ignore?
3. What information did you trust most and least? Why?
4. Did anything feel unsafe, intrusive, or unclear about privacy?
5. Was anything confusing about what is simulated versus real?
6. One thing you would change first?

**Do not collect:** names linked to answers (use participant numbers), real credentials, payment information, real exchange details, private residential data, live locations, or anything the participant marks off-record.

## 7. Known limitations to expect participants may hit

- Verification, messages, transactions, registration, reminders, navigation, ratings, and moderation are simulations; wording says so, but participants may still misread them — that is a finding, not a failure.
- All data resets on refresh; a participant who reloads mid-session loses their entries (facilitator: treat as a reset, not an error).
- Building layout and uses now come from the official XEC campus guidebook and are labelled as confirmed; dormitory official names, some building details (including Building F's uses beyond the confirmed Zemo Cafe), and exact pickup landmark approval remain "Requires confirmation".
- The map is a stylised architectural scene simplified from the official layout, not wayfinding: no live position, no indoor navigation.
- Lighting preview uses fixed local-hour demo ranges, not real conditions.
- The 3D scene is a large lazy-loaded chunk (~257 kB gzip); first Campus load on a slow machine may pause briefly.
- Screen-reader and real-device passes are pending; sessions should use laptop + mouse/keyboard unless the participant prefers otherwise.

## 8. After each session

1. Reload the app to reset example data and confirm the welcome page shows.
2. File the observation sheet and feedback notes under the participant number.
3. Note any defect or confusion that looks like a prototype bug rather than a design finding, and add it to `docs/OPEN_QUESTIONS.md` or the next session's work.
