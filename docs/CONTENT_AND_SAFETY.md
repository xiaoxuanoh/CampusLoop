# Content, integrity, and safety

## 1. Purpose and prototype limits

This policy defines the minimum content and interaction boundaries for the XEC assessment prototype. It is not a complete legal, safeguarding, or production moderation policy. Mock verification, ratings, transaction records, reports, blocking, and moderator actions use example/local data and do not provide real-world protection, identity assurance, dispute resolution, or emergency response.

The UI must not promise that the university or project team monitors, endorses, guarantees, or funds exchanges. It should encourage users to assess risks and use public meeting points without claiming that any exchange is guaranteed safe.

## 2. Prohibited services and marketplace scope

Do not introduce a broad “Services” category. Tutoring is a separate, explicitly bounded category; original study resources and approved student-created products have their own categories.

Prohibited content includes:

- Completing assignments, projects, exams, quizzes, or other assessed work for another student.
- Exam cheating, impersonation, credential misuse, or misrepresenting another person’s identity/work.
- Illegal, dangerous, deceptive, exploitative, sexual, or otherwise inappropriate services.
- Stolen goods, counterfeit goods, prohibited items, or content that violates university/community rules.
- Misleading academic guarantees such as promised grades or guaranteed assessment outcomes.
- Any attempt to use tutoring/resource categories to conceal an unapproved service.

Final category definitions and an escalation/enforcement process require product review. The prototype should communicate rules at creation and detail points, not only in documentation.

## 3. Academic integrity

Tutoring may support understanding, subject explanation, language practice, study skills, and original learning materials. It must not cross into doing assessed work or enabling dishonesty.

Creation forms and detail pages must state the boundaries clearly. Examples should model acceptable behaviour, such as explaining a concept or offering language practice, rather than showcasing questionable “assignment help.” Report reasons must include academic integrity. Moderators in the small review example must be able to flag/remove violating example content and record an outcome.

## 4. Copyright, ownership, and permission

Only original revision notes, study guides, templates, and student-created recorded lessons may be offered. Do not permit:

- Stolen, pirated, or unauthorised copyrighted materials.
- Uploading official course materials or other content without the necessary rights/permission.
- Sharing recordings of teachers or students without permission.
- Misrepresenting another person’s work as one’s own.

The prototype may ask creators to confirm originality/permission, but must not claim this proves ownership. Copyright concerns must be reportable, and example moderation must support review/removal. Asset licences and permissions also apply to campus photographs and illustrations.

## 5. Marketplace and transaction safety

- Use clear listing condition, price, ownership, and description expectations; deceptive listings are prohibited.
- Encourage in-app coordination so users need not exchange WeChat or other personal contact details unless they independently choose to.
- Offer precise public pickup/drop-off landmarks and meeting-time coordination.
- Do not describe a pickup point as officially approved until its status/source is established.
- Provide mock transaction records, completion state, ratings, reporting, and blocking; verification alone is not trust.
- Do not process real payments or hold funds. Any future licensed external provider would require separate design and approval.
- Do not promise that ratings, verification, public locations, or records eliminate fraud or personal risk.

## 6. Food-listing restrictions

The proposed category is **Food and unopened packaged goods**, and the final policy is an open question. For a conservative prototype baseline, examples should be limited to sealed, unopened, clearly labelled packaged goods with visible expiry/best-before information and no safety defect.

Unless a later approved policy explicitly allows them, exclude homemade food, opened/tampered packaging, perishable food requiring uncontrolled storage, alcohol, unlabelled allergens, expired goods, and items whose sale is otherwise prohibited. Listing examples must not imply that the university certifies food safety. The final allowed food types, storage requirements, allergens, expiry rules, and prohibited products require confirmation before implementation.

## 7. Harassment, hate, and unwanted contact

Prohibit threats, harassment, bullying, hate, sexual harassment, discriminatory abuse, stalking, coercive contact, and repeated unwanted messages. Blocking and reporting must be available from relevant messages and profiles. Blocking should clearly affect only the local prototype experience and must not be described as preventing contact through external services.

Do not require a reporting user to add personal contact details or publicly expose a report. Example conversations should avoid normalising pressure to move to WeChat or share private contact information.

## 8. Fraud and misleading behaviour

Prohibit impersonation, false listing details, bait-and-switch behaviour, fabricated transaction records presented as real, review manipulation, and requests for payment credentials. Since the prototype has no real payment processing, any example UI must avoid card/bank credential fields or payment-success claims.

Users must be able to report suspected fraud from listings, conversations, and profiles. Moderation examples should distinguish submitted, under-review, action-taken, and dismissed states without claiming production investigation capability.

## 9. Reporting, blocking, moderation, and review

A report should retain its target type/ID, reporter, reason, optional details, status, and example review outcome. Keep reports private within the prototype narrative. Blocking is a member control; reporting is a moderation request; neither should be presented as an emergency service.

The pilot needs only a small moderation example:

1. A member submits a report from content, a message, or a profile.
2. A moderator sees the report and relevant example context.
3. The moderator records an outcome such as dismiss, keep under review, remove content, or another clearly described prototype action.
4. The affected member has an appeal/review concept; a complete appeal administration system is not required.

Avoid automated claims about bias-free or accurate moderation. Production permissions, retention, audit, escalation, and legal processes remain outside scope.

**Stage 15 implementation:** Structured local reports retain private target/reason/details context from member profiles, marketplace listings, polls/comments, and conversations. Blocking is shared between profiles and Messages and disables only local composition/coordination. The `#moderation` demonstration records under-review/action-taken/dismissed outcomes and an appeal-request/review path. Listing/poll action outcomes also update local content visibility; no real investigation, sanction, permission system, response time, or emergency service is implied. Report forms move focus to the reason field and return it to the trigger on cancellation.

## 10. Dormitory and residential privacy

Dormitory pickup markers must refer only to public entrances or reception areas. Never collect or expose room numbers, private residential locations, exact accommodation details, or a student’s home/residence as a meeting point. Profiles, messages, transactions, fixtures, screenshots, and test data must follow the same restriction.

Precise pickup labels should identify visible public landmarks, not an entire building and not private space. Candidate dormitory landmarks require confirmation before being described as approved.

## 11. Live-location privacy

The prototype must not request, infer, store, broadcast, or simulate access to a user’s live location as though it were real. “Navigate here” is an illustrative destination/route interaction only. Do not show another member’s movement, current position, or proximity. Nearby Home content must be based on example campus context, not actual tracking.

## 12. Prototype-data limitations

- Use fictional or deliberately anonymised example members, listings, messages, ratings, reviews, reports, activities, deadlines, and transactions.
- Do not place real student/staff personal data, private messages, credentials, room numbers, or sensitive reports into fixtures or screenshots.
- Mock email recognition does not establish identity, enrolment, employment, or authorisation.
- Local state is not durable, secure, synchronised, or suitable for sensitive information.
- Example opening hours, campus facts, and pickup points must be sourced or marked **Requires confirmation**.
- Registration, reminders, sharing, and messaging have no real external effect.
- User testing must explain prototype limitations and avoid collecting sensitive real-world exchange information.

Related requirements: `PRODUCT_REQUIREMENTS.md`, `USER_FLOWS.md`, `MAP_DESIGN.md`, and `DATA_MODEL.md`.
