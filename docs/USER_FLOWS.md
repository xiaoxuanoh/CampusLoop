# Prototype user flows

These flows define the intended demonstration paths. All accounts, codes, messages, listings, transactions, events, routes, votes, and reports are local example data. Each flow must work without real external services and must expose accessible recovery states. “Member” below means a simulated verified community member.

## 1. Mock XJTLU verification

**Precondition:** The visitor is on the public welcome page.

1. The visitor reviews the XEC community introduction and prototype notice, then chooses Join/Continue.
2. They enter an XJTLU-style email address. A student suffix such as `@student.xjtlu.edu.cn` produces a student example role; a staff suffix such as `@xjtlu.edu.cn` produces a staff example role.
3. The interface explicitly states that verification is simulated and no real email or official SSO is used. No password field appears.
4. The visitor requests a mock code. The prototype explains how to obtain/use the demonstration code without sending email.
5. They submit the code, see a successful prototype-verification state, and enter Home.

**Alternates:** Invalid email formats, unsupported domains, incorrect codes, and expired mock codes show specific inline errors and allow correction. The user can return to the welcome page.

**Expected outcome:** The session has a local member preview state only; no real account or credential has been created.

## 2. Browse and purchase an item

**Precondition:** A member is verified in the prototype and at least one example item listing exists.

1. Open Market, browse cards, enter a search term, and/or select a category.
2. Open a listing and review its example images, details, condition, price, seller profile context, and safety guidance.
3. Optionally save the listing.
4. Choose Buy/Make offer to express purchase intent; no payment is requested.
5. Continue through seller confirmation, pickup and meeting-time selection as described in flows 5 and 6.
6. Review the mock transaction record. After the simulated exchange, confirm completion and leave a rating.

**Alternates:** Empty search results offer filter reset; the buyer can cancel before completion; the seller can decline an offer.

**Expected outcome:** A local transaction progresses through clear statuses and becomes ratable only after completion. No money moves.

## 3. Post an item for sale

**Precondition:** A member is in Market.

1. Choose Create listing and select Sale.
2. Select an approved category; do not offer a generic Services category.
3. Enter title, description, price, condition, and other category-relevant details; add an example image or placeholder.
4. Choose allowed pickup-point preferences if desired. Only public approved points are available.
5. Review prohibited-content, food, and safety guidance and preview the listing.
6. Publish to local prototype state and open the new listing.

**Alternates:** Required-field errors preserve entered values; the member can save/cancel according to the implemented local-state design. Restricted content is blocked or flagged with an explanation.

**Expected outcome:** The listing appears in the member’s profile and relevant Market results without implying permanent backend storage.

## 4. Post a request for an item

**Precondition:** A member is in Market.

1. Choose Create listing/post and select Request.
2. Enter the item sought, category, description, acceptable condition, and example budget/price context.
3. Add optional public pickup preferences and review community rules.
4. Publish the request.
5. View the request detail and interested responses/example messages.

**Alternates:** Validation identifies missing information; the member can edit/close the local request if those controls are implemented.

**Expected outcome:** The request is visually distinct from a sale listing and supports in-app responses without requiring WeChat contact.

## 5. Select a pickup/drop-off point

**Precondition:** A buyer and seller are coordinating a listing in a conversation or transaction.

1. Choose Select pickup point.
2. Open the pickup list or activate “View pickup/drop-off locations” on Campus.
3. In map mode, observe that ordinary scene detail recedes and approved markers become prominent.
4. Search/filter or select a marker at a precise public landmark associated with Buildings A–G or Dormitories 1–4.
5. Review the location name, public landmark description, and accessible text alternative. Dormitory choices expose only public entrance/reception details.
6. Confirm the point and return to the conversation/transaction.

**Alternates:** The user can cancel or change the point before completion; unconfirmed example landmarks must be labelled and must not be presented as officially approved.

**Expected outcome:** The same structured pickup point appears in the location card and mock transaction record. No room or live position is collected.

## 6. Message a seller and coordinate an exchange

**Precondition:** A member has opened an item listing.

1. Choose Message seller; a conversation opens with listing context attached.
2. Read or add a local example message about condition, availability, or price.
3. Express purchase intent. The simulated seller confirms or declines.
4. If confirmed, share/select an approved pickup point and choose a meeting time.
5. See the location card and transaction status in the conversation.
6. After the simulated meeting, confirm completion and open the rating flow.

**Alternates:** Inappropriate messages can be reported; the seller can be blocked; either participant can cancel according to the displayed state. No real delivery is claimed.

**Expected outcome:** Listing, conversation, pickup, and transaction state remain linked and understandable.

## 7. Find and navigate to a building

**Precondition:** A member opens Campus.

1. Use visible search/filter controls or choose a labelled building.
2. On laptop, hover feedback may highlight a building; click/tap opens its information panel/bottom sheet.
3. Review building letter/name, confirmed facilities, image placeholder, known hours, activities, and pickup information. Unknown values are not fabricated.
4. Choose Navigate here.
5. View a clearly simulated route/guidance state and the destination; reset or adjust the bounded camera as needed.

**Alternates:** Keyboard and non-3D users perform the same task through search/results and semantic details. No live user position or exact indoor directions are shown.

**Expected outcome:** The user can identify the destination and understand that navigation is illustrative.

## 8. Discover a campus activity

**Precondition:** Example activities are available on Home or Campus.

1. Open an activity card or browse/filter the activity collection. Home’s Register shortcut opens and focuses the featured activity.
2. Review name, date/time, location, language, organiser, and availability where provided.
3. Choose the location link to select that place on Campus.
4. Choose Register to simulate registration and/or Reminder to update local reminder state.
5. Confirm the changed state and clear prototype wording.

**Alternates:** Full/cancelled example activities show unavailable states; users can remove a local reminder or undo simulated registration if supported.

**Expected outcome:** The activity is connected to its map location, with no Outlook or official event-feed claim.

## 9. Add a coursework deadline

**Precondition:** A member opens the planner from Home navigation or the upcoming coursework card.

1. Choose Add deadline.
2. Enter coursework title, module, due date/time, and prototype reminder preference.
3. Review that data is manual and not imported from Learning Mall.
4. Save and see the deadline on its calendar date, in the upcoming list and, when relevant, Home.
5. Select a day in Calendar or switch to List to review deadlines and change completion status.
5. Mark it complete; optionally reopen it if the interface supports correction.

**Alternates:** Invalid/past dates or missing module/title produce accessible validation; cancelling does not create a deadline.

**Expected outcome:** Local upcoming/completed states update. No official module data or real notification is claimed.

## 10. Create and vote on a Should I? poll

**Precondition:** A member opens **Should I?** from Market, selects the featured poll on Home, or follows a local poll link.

**Create:**

1. Choose **Ask a question**. Enter the question, reason, total-vote goal, and closing time. Select an item or activity and add a description, image, or price if relevant.
2. Confirm the fixed Yes and No options and preview the poll.
3. Publish to local community example data.

**Vote and discuss:**

1. Scroll through the card backs to see Yes votes, No votes and progress toward each goal. Swipe or use **Flip card** to reveal a proposal and vote Yes or No on the board.
2. See a confirmation, updated count, and a clear textual result. Either vote can advance the card’s border tier.
3. Choose **Comments and options** on a board card to read or add a local example comment.
4. Save the poll or use the simulated in-community share action.
5. After closing, view results without being able to add a vote.

**Alternates:** Duplicate votes are prevented or an explicit vote-change rule is applied consistently; reduced motion removes nonessential animation; invalid closing times are rejected.

**Expected outcome:** The interaction feels social and playful while vote state and results remain understandable.

## 11. Report inappropriate content or behaviour

**Precondition:** A member finds concerning listing, resource, poll/comment, message, or profile content.

1. Choose Report from the relevant context.
2. Select a reason such as prohibited service, academic-integrity violation, copyright concern, fraud, harassment, food-rule violation, or privacy concern.
3. Add optional details and review the report; avoid requesting sensitive personal information.
4. Submit to local prototype state and receive a clear acknowledgement without promising a real response time.
5. Optionally block the member where relevant.
6. In the small moderation example, a moderator opens the report, sees its context, and selects an example review outcome. An appeal/review concept is documented for affected users.

**Alternates:** The user can cancel before submission; duplicate/invalid states are handled; urgent real-world danger is not represented as something this prototype can resolve.

**Expected outcome:** The report is traceable in local data and the moderation example demonstrates accountability beyond email verification.
