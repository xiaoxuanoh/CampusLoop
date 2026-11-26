# Project brief

## Purpose and status

CampusLoop is a working title for an interactive campus-community website being designed for university assessment and user testing. The initial pilot is XJTLU Entrepreneur College (Taicang), abbreviated as XEC. The deliverable is a responsive prototype with realistic local example data, not a production application or an official university service.

The initial project prompt is the source of truth for scope. This document summarises that scope; detailed behavioural requirements live in `PRODUCT_REQUIREMENTS.md`, and unresolved facts or choices live in `OPEN_QUESTIONS.md`.

## Core problem

XEC students currently divide campus life among WeChat groups, email, Outlook, informal messages, and separate campus systems. This fragmentation can make marketplace posts hard to find, discourage contact with unknown students, weaken transaction records and accountability, and cause students to miss activities. New students may have difficulty navigating campus or choosing a safe exchange location. Coursework deadlines are scattered, purchasing advice is informal and difficult to retrieve, and useful tutoring or student-created learning resources are hard to discover.

The prototype will explore whether a single verified private community can make these tasks easier to find, coordinate, and understand without requiring students to exchange personal contact details.

## Pilot principles

1. **XEC first:** use XEC scenarios, locations, and student needs. Do not let future organisation support displace pilot validation.
2. **Prototype honesty:** label mock verification, messages, transactions, navigation, registration, and reminders as simulations.
3. **Verified-community context:** simulate access through XJTLU email patterns while making clear that no real account or official SSO exists.
4. **Safety beyond verification:** combine verification state with ratings, reporting, blocking, moderation, transaction records, and content rules.
5. **Privacy by design:** use public pickup landmarks only; never expose dormitory rooms, private residential locations, or live user positions.
6. **Distinctive but usable:** make the interactive campus map the visual centrepiece while retaining accessible non-3D alternatives.
7. **Evidence over invention:** use official campus information where available and mark unknown XEC details **Requires confirmation**.

## Users and roles

### Primary pilot users

- XEC students buying or selling items.
- Students offering or seeking tutoring and original study resources.
- Students discovering campus activities.
- Students navigating around XEC.
- Students coordinating safe marketplace exchanges.
- Students tracking coursework deadlines.
- Students seeking community opinions before purchases.

### Prototype roles

- **Community member:** the main student or verified staff user experience.
- **Moderator:** a small example of reviewing reported content or behaviour; no full moderation suite is required.
- **Organisation administrator:** represented in the role/data model for future configuration, but no complete administration portal is required.

Verified staff may appear where appropriate. Role presentation must not imply real identity verification or authorisation in the prototype.

## Verification and access

The public entry experience will simulate registration with an XJTLU email address. Student addresses such as `@student.xjtlu.edu.cn` and staff addresses such as `@xjtlu.edu.cn` should be recognised, followed by a mock email verification-code flow. The interface must call this “prototype verification” or equivalent, never request or store a real password, and never claim connection to XJTLU SSO.

Official SSO is only a future possibility if the university approves it. Other organisations could someday configure approved domains or verification methods; this is not pilot infrastructure to build now.

## Product scope

The authenticated information architecture has five primary areas:

- **Home:** a personalised, uncluttered campus overview.
- **Market:** items, requests, tutoring, original learning resources, saved listings, and exchange coordination.
- **Campus:** the interactive map, activities, pickup points, and navigation simulation.
- **Messages:** example conversations, location cards, transaction state, and reporting.
- **Profile:** member details, listings, exchange history, ratings, saved content, polls, and trust controls.

Buy-or-Skip polls and coursework planning are important cross-feature experiences surfaced from Home and linked into the wider product. Detailed acceptance requirements are in `PRODUCT_REQUIREMENTS.md`.

## Map vision

The campus map should be a semi-realistic architectural 3D scene rather than an embedded commercial map. It should evoke the recognisable relative XEC layout with simplified buildings, concrete/glass/metal, water, vegetation, paths, roads, bridges, sports spaces, soft shadows, and restrained environmental motion. Interaction includes bounded pan, zoom, rotation, tilt, reset, readable labels, hover/tap highlighting, location details, search/filtering, and simulated navigation.

A dedicated pickup/drop-off mode emphasises approved public meeting points. Local time should influence dawn/day/sunset/night lighting, with a manual preview for demonstrations. Exact campus information and geometry must not be invented. See `MAP_DESIGN.md`.

## Visual and responsive direction

The interface should feel modern, clean, student-oriented, trustworthy, and distinctive without becoming an oversized accessibility-parody interface or a dense dashboard. Use readable typography, deliberate spacing, clear hierarchy, and restrained motion.

Laptop is the first implementation target: the map may occupy about 65–75% of the Campus view, with visible search/filter controls and a right information panel. Mobile uses the same components and information architecture, with a nearly full-screen map, bottom-sheet details, tap rather than hover, touch pan/pinch, reduced rendering effects, and five-item bottom navigation. Do not create separate desktop and mobile applications.

## Future multi-organisation direction

Future organisations might configure names, branding, approved email domains, verification methods, rules, features, roles, maps, pickup points, categories, and moderation settings. Proposed entities should include `organisationId` or an equivalent ownership boundary. This is a design constraint, not approval to build organisation switching, tenant provisioning, production permissions, or an administration platform.

## Prototype non-goals

- Real XJTLU SSO, passwords, or persistent real user accounts.
- Real payment processing or holding user funds.
- Live messaging services, live location tracking, or exact indoor navigation.
- Official Outlook, Learning Mall, module-data, or other university integrations.
- Production backend infrastructure or a complete organisation-administration portal.
- Photorealistic models, detailed interiors, photogrammetry, or large crowds.
- Production security, safety, identity, or availability claims.

## Success for the assessment prototype

The prototype should let a tester understand the verified-community concept and complete key tasks without facilitator rescue: find and contact a seller, coordinate a public pickup, find a building/activity, create/vote on a poll, add a deadline, and report a concern. Testing should also assess whether the map is impressive without obscuring tasks, whether safety boundaries are understandable, and which functions are essential before further development.

## Uncertainty handling

Building F’s use, official Dormitory 1–4 names, exact campus layout, opening hours, shared-facility details, and precise approved pickup landmarks are not established by the initial prompt. These and other unresolved choices are tracked in `OPEN_QUESTIONS.md`. Placeholder content must be visibly illustrative and must not become de facto official information.
