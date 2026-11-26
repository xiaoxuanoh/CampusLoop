# Coding-agent guidance

## Before editing

1. Read `README.md`, `docs/PROJECT_BRIEF.md`, and the documents relevant to the task. For product work, also read `docs/PRODUCT_REQUIREMENTS.md` and `docs/USER_FLOWS.md`; for map work, read `docs/MAP_DESIGN.md`; for data or state work, read `docs/ARCHITECTURE.md` and `docs/DATA_MODEL.md`; for trust or content work, read `docs/CONTENT_AND_SAFETY.md`.
2. Read `docs/OPEN_QUESTIONS.md` and `SESSION_LOG.md` for current uncertainties and prior decisions.
3. Inspect the working tree and preserve all user work. Do not delete, overwrite, reset, or reformat unrelated files.
4. Check for more specific `AGENTS.md` files in subdirectories before editing there.

## Change discipline

- Make small, coherent, reviewable changes. Avoid unrelated fixes, broad refactors, and unsolicited files.
- Follow the existing code, naming, CSS, data, and test conventions once implementation exists.
- Ask for approval before installing, adding, upgrading, or removing any dependency. Record the approved decision.
- Do not scaffold or implement a later roadmap stage without the user’s approval.
- Update `SESSION_LOG.md` after each working session. It is append-only: never rewrite or remove earlier entries.
- Update the relevant documentation whenever requirements, architecture, data, policies, or decisions change. Do not leave comments or docstrings describing superseded behaviour.
- Run relevant checks before claiming completion. Report checks that could not run; never present unverified work as done.

## Product priorities

- Build and validate the XEC pilot first. Keep future multi-organisation support in data boundaries, but do not build full multi-tenant infrastructure.
- Maintain one responsive component architecture for laptop and mobile. Preserve the five primary destinations: Home, Market, Campus, Messages, and Profile.
- Prioritise semantic HTML, keyboard operation, visible focus, readable contrast, reduced motion, touch usability, and a non-3D alternative to spatial map tasks.
- Keep the 3D map performant: lazy-load it, constrain scene complexity, provide quality levels, reduce expensive mobile effects, and test real interactions.
- Use local, structured, clearly labelled prototype data until another approach is approved.

## Truthfulness and campus information

- Never claim official XJTLU SSO, university endorsement, official integration, real payments, real accounts, live messaging, or production security.
- Label email verification and all external-service behaviour as prototype simulations. Never request or store real passwords.
- Use official campus information where available and record its source. Do not fabricate building uses, dormitory names, opening hours, campus geometry, facilities, or approved pickup landmarks.
- Mark uncertain campus information **Requires confirmation** and add or update an entry in `docs/OPEN_QUESTIONS.md`.
- Do not represent the university or project team as holding user funds. Any future payment integration would require a licensed external provider and separate approval.

## Privacy and safety

- Pickup points must be precise, visible public locations such as entrances, lobbies, or receptions—not an entire building.
- Dormitory markers must remain at public entrances or reception areas. Never expose room numbers, private residential locations, or live user positions.
- Do not add live-location tracking or exact indoor navigation to the prototype.
- Enforce the academic-integrity, copyright, food-listing, anti-harassment, anti-fraud, reporting, blocking, and moderation rules in `docs/CONTENT_AND_SAFETY.md`.
- Tutoring is its own category. Do not introduce a broad “Services” category or permit assessed-work completion, cheating, impersonation, unauthorised recordings, stolen/copyrighted material, or misleading academic guarantees.
- Example verification alone must not be presented as sufficient trust; preserve ratings, reports, records, and moderation in user flows.

## Completion

- Exercise the user-facing scenario affected by a change, not only imports or compilation.
- Use the project’s standard checks once they exist, and cover laptop and mobile behaviour where relevant.
- Leave generated test output, logs, and build artifacts out of version control.
- Stop and ask when a requirement depends on unresolved official XEC information or a materially new product decision.
