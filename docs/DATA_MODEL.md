# Proposed local prototype data model

## 1. Scope and conventions

These TypeScript-like structures are illustrative contracts for local structured prototype data, not a production database or security design. All IDs are stable example strings; timestamps are ISO 8601 strings. Every organisation-owned entity includes `organisationId`, even though XEC is the only pilot fixture set.

No real passwords, payment credentials, live positions, dormitory rooms, or private residential addresses belong in this model. Email verification is simulated; real personal email storage is unnecessary. Types may be refined when implementation begins, but changes must preserve product and privacy requirements.

```ts
type ID = string;
type ISODateTime = string;
type ConfirmationStatus = "confirmed" | "unconfirmed" | "illustrative";
type MemberRole = "member" | "moderator" | "organisationAdmin";
type MemberType = "student" | "staff";

interface SourceReference {
  label: string;
  url?: string;
  checkedAt?: ISODateTime;
}

interface OrganisationEntity {
  id: ID;
  organisationId: ID;
  createdAt: ISODateTime;
  updatedAt: ISODateTime;
}
```

## 2. Organisation

```ts
interface Organisation {
  id: ID;                         // Used as organisationId elsewhere
  slug: string;                   // Example: "xec"
  name: string;
  shortName: string;
  branding: {
    logoAsset?: string;
    colourTokens?: Record<string, string>;
  };
  approvedEmailDomains: string[]; // Prototype recognition only
  verificationMethod: "mockEmailCode" | "futureApprovedSso";
  communityRuleIds: ID[];
  enabledFeatures: string[];
  categoryIds: ID[];
  moderationSettings?: {
    reviewEnabled: boolean;
    appealProcessText?: string;
  };
  status: "pilot" | "future";
}
```

This models configurability without implementing runtime tenant administration. Roles/permissions remain prototype role labels, not production access control.

## 3. Member

```ts
interface Member extends OrganisationEntity {
  displayName: string;
  role: MemberRole;
  memberType: MemberType;
  verification: {
    method: "prototypeXjtluEmail";
    status: "verified" | "unverified";
    recognisedDomain: string;     // Example domain, not proof of identity
  };
  avatarAsset?: string;
  bio?: string;
  joinedAt: ISODateTime;
  blockedMemberIds: ID[];         // Local example state
  ratingSummary?: {
    average: number;
    count: number;
  };
}
```

No password or official SSO identifier is stored. `verified` always refers to prototype status in the UI.

## 4. Building

```ts
interface Building extends OrganisationEntity {
  code: string;                   // A–G, H, J, M
  name?: string;                  // Requires confirmation where unknown
  kind: "academic" | "shared" | "residential" | "sports" | "other";
  description?: string;
  facilityIds: ID[];
  departmentNames: string[];      // Confirmed entries only
  position: { x: number; z: number }; // Illustrative scene coordinates
  footprint?: Array<{ x: number; z: number }>;
  modelKey: string;
  imageAsset?: string;
  openingHours?: string;          // Only when known
  confirmationStatus: ConfirmationStatus;
  sources: SourceReference[];
}
```

Living-quarters building names (students say Building 1–6) and Building F's uses beyond the confirmed Zemo Cafe remain unconfirmed until sourced; campus building letters and documented uses come from the guidebook. The scene positions use approximate north-up aerial proportions and have no connection to live geolocation.

## 5. Campus facility

```ts
interface CampusFacility extends OrganisationEntity {
  buildingId?: ID;
  name: string;
  type: "library" | "learningSpace" | "gym" | "stadium" | "outdoorSports" |
    "river" | "road" | "path" | "bridge" | "garden" | "openSpace" | "other";
  description?: string;
  position: { x: number; z: number };
  openingHours?: string;
  confirmationStatus: ConfirmationStatus;
  sources: SourceReference[];
}
```

## 6. Pickup point

```ts
interface PickupPoint extends OrganisationEntity {
  buildingId: ID;
  name: string;
  publicLandmark: string;         // Precise entrance/lobby/reception description
  position: { x: number; z: number };
  kind: "mainEntrance" | "lobby" | "reception" | "publicLandmark";
  approvalStatus: "illustrativeCandidate" | "approved";
  confirmationStatus: ConfirmationStatus;
  sources: SourceReference[];
  active: boolean;
}
```

Do not add room number, private address, or live-position fields. Only `approved` points may be presented as approved; candidate fixtures must be visibly illustrative.

## 7. Activity

```ts
interface Activity extends OrganisationEntity {
  title: string;
  description: string;
  category: "university" | "workshop" | "firstAid" | "society" |
    "sports" | "competition" | "informalStudent";
  startsAt: ISODateTime;
  endsAt?: ISODateTime;
  buildingId?: ID;
  facilityId?: ID;
  locationText: string;
  language: string;
  organiserName: string;
  organiserMemberId?: ID;
  capacity?: number;
  registeredCount?: number;       // Example data
  status: "upcoming" | "full" | "cancelled" | "completed";
  isPrototypeExample: true;
}
```

Registration and reminder state can be separate local member-specific collections; neither represents Outlook or an official event system.

**Stage 12 implementation note:** `src/data/xec/activities.ts` contains eight fictional, organisation-scoped activities covering all seven categories plus full and cancelled examples. Dates are generated relative to demo time. `ActivitiesProvider` derives `ActivityView` objects from local registered/reminded ID sets, including remaining capacity. Upcoming activities support reversible registration; full activities reject registration but allow reminders; cancelled activities reject both. State survives in-session navigation and resets on refresh. Home, Campus search, and location panels use this shared collection rather than duplicating activity fixtures.

## 8. Marketplace listing

```ts
type MarketCategory =
  | "textbooks" | "electronics" | "dormitorySupplies" | "clothing"
  | "foodUnopenedPackaged" | "movingOut" | "otherApprovedStudentProduct";

interface MarketplaceListing extends OrganisationEntity {
  sellerId: ID;
  kind: "sale" | "request";
  category: MarketCategory;
  title: string;
  description: string;
  imageAssets: string[];
  price?: number;                 // Display/coordination only; no payment
  currency?: string;
  condition?: string;
  budgetMax?: number;             // Relevant to requests
  preferredPickupPointIds: ID[];
  status: "draft" | "active" | "reserved" | "completed" | "closed";
  savedByMemberIds: ID[];
  moderationStatus: "visible" | "underReview" | "removed";
}
```

Food listings remain subject to the unresolved food policy and the minimum unopened-packaged-goods restrictions in `CONTENT_AND_SAFETY.md`.

**Stage 6 implementation note:** the current UI uses one `MarketplaceListing` type with `kind: "sale" | "request" | "tutoring" | "resource"` to support common browsing and local creation. This is a view-state simplification, not a relaxation of the distinct tutoring/resource rules above. Split these structures if their fields or workflows diverge in later stages.

## 9. Tutoring listing

```ts
interface TutoringListing extends OrganisationEntity {
  tutorId: ID;
  category: "tutoring";
  tutoringType: "subject" | "languagePractice";
  title: string;
  subjects: string[];
  description: string;
  deliveryFormat: "onCampus" | "onlineSimulated" | "either";
  price?: number;
  currency?: string;
  availabilityText?: string;
  academicIntegrityAccepted: true;
  status: "draft" | "active" | "closed";
  moderationStatus: "visible" | "underReview" | "removed";
}
```

Tutoring never permits completing assessed work, cheating, impersonation, or academic guarantees.

## 10. Learning resource

```ts
interface LearningResource extends OrganisationEntity {
  creatorId: ID;
  category: "originalStudyResources";
  resourceType: "revisionNotes" | "studyGuide" | "template" | "recordedLesson";
  title: string;
  description: string;
  subjectOrModuleText?: string;   // Manual/example, not official module data
  fileOrPreviewAsset?: string;
  price?: number;
  currency?: string;
  originalityDeclared: true;
  permissionsConfirmed: boolean;  // Especially recordings/shared material
  status: "draft" | "active" | "closed";
  moderationStatus: "visible" | "underReview" | "removed";
}
```

A declaration is not a production copyright-verification guarantee. Prohibited stolen/copyrighted material and unauthorised recordings remain reportable/removable.

## 11. Buy-or-Skip poll

```ts
interface DecisionPoll extends OrganisationEntity {
  creatorId: ID;
  itemTitle: string;
  kind: "get" | "do";
  voteGoal: number;
  description?: string;
  imageAsset?: string;
  price?: number;
  currency?: string;
  explanation: string;
  options: ["yes", "no"];
  closesAt: ISODateTime;
  status: "open" | "closed";
  savedByMemberIds: ID[];
  moderationStatus: "visible" | "underReview" | "removed";
}
```

Votes determine both the Yes/No split and participation toward the total-vote goal. The goal stays fixed after publishing. Border tiers start at 20%, 40%, 60%, 80%, and 90% of the goal. Reaching the goal leaves voting open until the closing time.

## 12. Poll vote

```ts
interface PollVote extends OrganisationEntity {
  pollId: ID;
  memberId: ID;
  choice: "yes" | "no";
  votedAt: ISODateTime;
}
```

The prototype should enforce one active vote per member/poll or document an explicit vote-change rule. Closed polls reject new votes.

## 13. Comment

```ts
interface Comment extends OrganisationEntity {
  authorId: ID;
  targetType: "buyOrSkipPoll";
  targetId: ID;
  body: string;
  status: "visible" | "underReview" | "removed";
  parentCommentId?: ID;           // Optional; threading not required initially
}
```

The initial prompt requires poll comments; other comment targets should not be added without scope review.

**Stage 14 implementation note:** `src/data/xec/polls.ts` provides four organisation-scoped examples with separate vote and visible-comment collections. `PollsProvider` owns local polls, votes, comments, and saved poll IDs. Totals and rounded proportions derive from votes; the local member may vote once and cannot change that vote. Closing is derived from both status and closing time, so closed polls reject votes but retain results and comments. Creation validates a positive whole-number total-vote goal, future closing time, and optional CNY price and image alt text, then requires an explicit preview/edit/publish step. PNG/JPEG/WebP images up to 2 MB become local data URLs. State resets on refresh; the share action only exposes a local `#polls?poll=<id>` link and has no external effect.

## 14. Conversation

```ts
interface Conversation extends OrganisationEntity {
  participantIds: ID[];
  contextType: "marketplaceListing" | "tutoringListing" | "learningResource" | "request";
  contextId: ID;
  transactionId?: ID;
  lastMessageAt?: ISODateTime;
  status: "active" | "blocked" | "archived";
  isPrototypeExample: true;
}
```

## 15. Message

```ts
interface Message extends OrganisationEntity {
  conversationId: ID;
  senderId: ID;
  kind: "text" | "pickupPointCard" | "transactionStatus";
  body?: string;
  pickupPointId?: ID;
  transactionId?: ID;
  sentAt: ISODateTime;
  status: "localExample" | "locallyAdded";
  moderationStatus: "visible" | "underReview" | "removed";
}
```

`sentAt` describes the local simulation, not delivery through a messaging service.

## 16. Transaction

```ts
interface Transaction extends OrganisationEntity {
  listingType: "marketplace" | "tutoring" | "learningResource";
  listingId: ID;
  buyerId: ID;
  sellerId: ID;
  conversationId?: ID;
  pickupPointId?: ID;
  meetingAt?: ISODateTime;
  status: "intentExpressed" | "sellerConfirmed" | "coordination" |
    "readyToMeet" | "completed" | "cancelled" | "declined";
  statusHistory: Array<{
    status: Transaction["status"];
    at: ISODateTime;
    actorId: ID;
  }>;
  completedAt?: ISODateTime;
  isPrototypeExample: true;
}
```

There are deliberately no payment-intent, card, escrow, balance, or funds-held fields. State transitions should be validated in one feature reducer.

**Stage 7 implementation note:** local prototype conversations currently aggregate their messages and optional transaction/rating rather than using separate normalized collections. `MessagingProvider` centralises intent, response, coordination, completion, cancellation, and one-rating transitions. Pickup points are `illustrativeCandidate` records, not approved official landmarks. Split/normalise these aggregates if later feature requirements need independent editing or moderation.

## 17. Coursework deadline

```ts
interface CourseworkDeadline extends OrganisationEntity {
  ownerId: ID;
  title: string;
  moduleText: string;             // Manual entry, not official module data
  dueAt: ISODateTime;
  reminder?: {
    offsetMinutes: number;
    enabled: boolean;             // Prototype reminder only
  };
  completedAt?: ISODateTime;
  source: "manual";
}
```

Classmate sharing is future scope. Deadlines are private to the example owner in the pilot.

**Stage 13 implementation note:** `src/data/xec/planner.ts` provides two upcoming and one completed manual examples. `PlannerProvider` adds validated manual entries and toggles `completedAt`/`updatedAt`; reminder offsets represent local prototype state only. `validateDeadline(input, now)` supports deterministic required/invalid/past-date checks. Home derives the nearest incomplete deadline from this collection, including an explicit no-upcoming state, rather than keeping a duplicate fixture. Entries reset on refresh.

## 18. Rating

```ts
interface Rating extends OrganisationEntity {
  transactionId: ID;
  raterId: ID;
  ratedMemberId: ID;
  score: 1 | 2 | 3 | 4 | 5;
  review?: string;
  status: "visible" | "underReview" | "removed";
}
```

A rating is valid only for a completed transaction, with rater/rated member as participants and no self-rating. The UI should prevent duplicate ratings per participant/transaction unless a later rule allows edits.

## 19. Report

```ts
interface Report extends OrganisationEntity {
  reporterId: ID;
  targetType: "member" | "marketplaceListing" | "tutoringListing" |
    "learningResource" | "poll" | "comment" | "message" | "conversation";
  targetId: ID;
  reason: "prohibitedService" | "academicIntegrity" | "copyright" |
    "fraud" | "harassment" | "foodPolicy" | "privacy" | "other";
  details?: string;
  status: "submitted" | "underReview" | "actionTaken" | "dismissed";
  assignedModeratorId?: ID;
  resolutionNote?: string;
  reviewedAt?: ISODateTime;
  appealStatus?: "notRequested" | "requested" | "reviewed";
}
```

Reports and moderation outcomes are example data; the interface must not promise real response times or production enforcement.

**Stage 15 implementation note:** `src/data/xec/profiles.ts` and `src/types/profile.ts` define fictional members, example completed exchanges/reviews, and structured private reports. The three role labels are explicit examples with no permissions. `TrustProvider` owns reports, local review/appeal transitions, and shared blocked member IDs. `ReportForm` retains target type/ID/label, reason, and optional details without requesting sensitive information. Profiles derive listings, saved content, polls, dynamic completed transactions, and ratings from their existing providers; fixture exchanges appear from both participants’ perspectives. Moderation outcomes update local listing/poll moderation status where applicable; member/conversation outcomes are records only. Blocking disables the related local composer/coordination but makes no external-contact claim. State resets on refresh.

## 20. Relationships and integrity rules

- Organisation `id` equals every owned entity’s `organisationId`; all referenced IDs should belong to the same pilot organisation unless a future approved model says otherwise.
- Buildings reference facilities; activities reference a building and/or facility; pickup points reference a building but identify a precise public landmark.
- Listings/resources reference members and preferred pickup points; conversations reference their subject and participants; transactions connect listing, participants, conversation, and pickup.
- Votes and comments reference polls; totals derive from votes. Ratings reference completed transactions. Reports reference their target and may reference a moderator through `assignedModeratorId`.
- Home derives its recommendations/reminders from these collections rather than duplicating contradictory copies.
- Saved items, poll activity, completed exchanges, and reviews can be derived or represented with small member-specific local collections; avoid embedding large duplicated objects.
- All example timestamps must be internally plausible and should be generated relative to the demonstration date where necessary to avoid stale “upcoming” content.

## 21. Prototype-data limitations

Local verification does not prove identity; fixture ratings/reports do not establish trust; no state is secure or durable; and organisation scoping in TypeScript is not tenant security. If a future backend is approved, authentication, authorisation, validation, privacy, retention, moderation, and tenancy require a new production design rather than direct reuse of these assurances.
