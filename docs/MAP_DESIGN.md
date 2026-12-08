# XEC campus map design

## 1. Experience goal

The map is the prototype’s distinctive visual feature: a semi-realistic architectural model of XEC that helps students discover places, activities, and safe public exchange points. It must not look like a basic embedded commercial map, but visual ambition must not compromise orientation, accessibility, or performance.

The scene layout is based on satellite imagery and XJTLU’s published campus map. Building uses are based on the XEC guidebook. Geometry is deliberately simplified (see §3). No photorealism, detailed interiors, photogrammetry, exact indoor navigation, live positioning, or large crowds are in scope.

## 2. Scene and art direction

The owner-approved style uses simplified silhouettes and materials to reproduce the relative XEC layout. A continuous elevated ring crosses seven radial U-shaped buildings. The branching canal, diagonal living-quarters parcel, surrounding roads, bridges, and sports facilities provide the main orientation cues.

Use simplified three-dimensional building masses with recognisable relative positions, varied roof/facade forms where supported by references, and a coherent campus-scale composition. Materials may suggest concrete, glass, metal, water, and vegetation without expensive physically accurate simulation.

Environmental detail should remain restrained:

- Soft shadows and limited reflections on capable devices.
- Slow water movement and gently moving trees.
- A small number of non-interactive or minimally animated student figures.
- Activity and pickup markers with clear visual priorities.
- Building-window illumination at night.
- Roads, pedestrian paths, bridges, gardens, river, and open spaces that aid orientation.

Do not let animation obscure labels or imply real-time campus activity. Reduced-motion and lower-quality modes remove nonessential motion.

## 3. Campus location inventory

### Source-based layout

The map uses a north-up coordinate frame traced from [Google Maps satellite imagery](https://www.google.com/maps/@31.4830,121.1536,16z/data=!3m1!1e3), checked against [XJTLU’s published Taicang map](https://www.xjtlu.edu.cn/wp-content/uploads/2025/03/campus-map.jpg) and [HPP’s campus project documentation](https://dev.hpp.com/en/projects/xjtlu-campus-taicang/). The archived references in `docs/reference/` include the guidebook campus map and units table, Gaode road-map overview, and owner-annotated living-quarters map.

The diagonal living-quarters parcel sits west of Fuda Road along the canal. Buildings 1–4 follow the long edge from southwest to northeast, with 5 and 6 toward the canal, following the owner’s numbering. A paved internal lane separates the two rows. The pedestrian bridge meets its eastern end beside the building opposite D4. Two separate low roof footprints continue the canal-side row opposite D3 and D4. These are scenery without labels or pickup points. Their identities and uses require confirmation. The canal passes under Fuda Road, enters the teaching ring from the west, and branches northeast and south. Three pedestrian bridges connect the inner banks. The elevated ring crosses the U-shaped teaching buildings and stays unlabelled in the app. H is northeast of J. S and M sit close together northwest of the ring. The full oval track and pitch lie southwest of the ring, with blue courts between the track and canal and beside the south end of the track.

Scene proportions and elevations are approximate. Pickup pins remain illustrative candidates at public entrances. The dormitory names and exact pickup landmarks still require confirmation.

### Inventory

| Group | Content | Information status |
| --- | --- | --- |
| Ring | Elevated teaching ring (unlabelled scene geometry) | Confirmed from the official guidebook; simplified ring geometry; not presented as a named location. |
| Primary buildings | Buildings A–G (radial U-shaped buildings with outward wings) | Names, positions, and uses confirmed from the official guidebook. Building F: Zemo Cafe (F-1005) and its hours confirmed; other uses require confirmation. |
| Additional/shared | H (Administrative Services Centre), J (Students Centre), M (Multifunctional Hall) | Confirmed from the official guidebook. |
| Residential | Living Quarters Buildings 1–6, diagonal parcel west of Fuda Road | Numbering is common student usage; official names and exact entrance/reception landmarks require confirmation. |
| Sports | Stadium (S), outdoor court groups flanking the sports ground southwest of the ring | Confirmed from the official guidebook; gym/fitness details require confirmation. |
| Landscape/circulation | Branching canal through the ring, Fuda Road crossing, pedestrian bridges, roads and open spaces | Approximate aerial geometry checked against the published campus map. |
| Activities | Example events attached to structured campus locations | Event data is fictional/prototype-only; host building identities are confirmed. |
| Pickup | Candidate points at Buildings A–H and Living Quarters Buildings 1–6 | Illustrative candidates only; approval and exact landmarks require confirmation. |

The previously used example label “D Building — Library · AIAC · IoT” is now genuinely sourced: the official guidebook lists the Library, School of AI and Advanced Computing, and School of Internet of Things in Building D.

## 4. Camera and orientation

### Controls

- Drag to orbit; right-drag to pan; wheel or pinch to zoom on laptop and mobile.
- Touch drag orbits and pinch zooms; two-finger drag pans.
- Rotation is free in azimuth so users can orient the view any way they want; the default framing matches the satellite orientation (living quarters left/west, ring right/east, north at the top).
- A persistent Reset view button restores the default target, bearing, tilt, and zoom.
- Search selection may smoothly focus a location; reduced-motion mode focuses immediately.

### Constraints

- Restrict panning to a campus-centred bounding area with limited padding.
- Set minimum/maximum zoom so users cannot enter geometry or lose the whole campus context.
- Constrain tilt to useful ranges (no going below ground); azimuth rotation is unconstrained per the owner's interaction request.
- Keep the scene’s ground orientation understandable and preserve a reset route at all times.
- Clamp focus transitions and prevent selected objects from moving off-screen unexpectedly.

The current limits are: default camera position (−12, 55, 37) with a 43° minimum vertical field of view that expands on taller canvases targeting (−12, 0, 1), target X clamped to −42…22 and Z to −19…23, camera distance 18–115, polar angle 30°–73.5°, and free azimuth. These are prototype controls chosen to frame the whole campus in both orientations, not campus measurements. Retune them if the confirmed geometry requires different framing.

Home and Location list use the same lightweight north-up overview. It shares the 3D scene’s building positions, canal, roads, bridges, dorm lane and sports geometry. It highlights the selected building in Location list. The list puts searchable locations or pickup candidates first, supports opening details without WebGL, and hides 3D-only lighting and camera controls. Searching matches documented building facilities such as Library as well as names, activities, and pickup candidates.

## 5. Labels and selection

### Label behaviour

- Important building/facility labels remain visible and readable during pan, zoom, rotation, tilt, and lighting changes.
- Use an HTML overlay or equally accessible screen-facing approach with collision/priority rules; avoid tiny text baked into textures.
- Scale within restrained limits and keep selected building labels readable in all lighting phases. Building label text and background colours change together without a crossfade.
- On compact views, prioritise the selected label and suppress overlapping labels within each group. The text lists retain all locations and pickup candidates.
- Labels need a text name, not colour or shape alone.

Stage 9 uses one non-interactive HTML overlay outside the canvas. `LabelProjection` projects selectable location positions (campus buildings and living-quarters blocks) each frame and updates stable `data-location-id` elements directly, without per-frame React state or per-label React roots. Semantic results remain the accessible text alternative. This replaced an initial Drei `Html` approach that produced development StrictMode root-unmount warnings and missing labels.

### Hover and selection

- Hovering a selectable building on pointer devices highlights it and indicates interactivity.
- Click/tap selects it and opens details; keyboard users select through a semantic location list/search result.
- Selected, hovered, activity, and pickup states must be visually distinct without relying on colour alone.
- Moving the pointer away clears hover but not the selected details.

## 6. Location information

On laptop, selecting a location opens a right-side panel while search and filters remain available. On mobile, the equivalent becomes a bottom sheet that does not trap users or permanently hide the map.

Building/location content includes:

1. Building letter and confirmed name.
2. Confirmed departments and facilities.
3. Photograph or illustration placeholder, with meaningful alternative text when informative.
4. Opening hours only where known and sourced.
5. Current example activities at that location.
6. Associated approved public pickup location, if any.
7. Navigate here button.
8. More-detail option for the full location view.

Unknown fields should be omitted or marked **Requires confirmation**, never filled with plausible inventions. Panel focus, Escape/close behaviour, and return focus must be keyboard accessible.

## 7. Search, filters, activities, and navigation

Search should match confirmed names, building letters, facilities, activities, and pickup points. Filters may include location type, activities, and pickup availability. A semantic results list provides an alternative to manipulating the scene.

Activity markers may open activity details and connect back to the activity collection. Stage 12 uses semantic activity links in building information panels and shared activity names in Campus search; it does not add a separate 3D activity-marker layer. Activity cards link to the selected building, and panel links return to a focused `#activities?activity=…` card. Times, organisers, registration, and availability are fictional local examples, not live campus information.

Navigate here produces a simulated guidance/route state, such as highlighting an illustrative outdoor path and identifying the destination. It must be labelled as a simulation. It does not use GPS, live location, exact indoor routing, accessibility-route certification, or official wayfinding data. The required fidelity of this simulation remains an open question.

## 8. Pickup/drop-off mode

A clearly labelled control, approximately **View pickup/drop-off locations**, toggles this mode.

When active:

- Ordinary building/environment detail becomes slightly less prominent through restrained dimming or marker suppression.
- Approved pickup markers become the dominant interactive layer.
- Markers cover Buildings A–H and Living Quarters Buildings 1–6 after their exact points are confirmed.
- Each point refers to a specific public landmark: for example, a main entrance, lobby, reception, or similarly visible public place.
- Selecting a marker shows the precise public description and allows use in a simulated transaction.
- A text list offers the same choices and details without requiring map interaction.

A building-wide marker is not sufficient. Dormitory points must remain at public entrances or receptions. Never display room numbers, private residential locations, live user positions, or inferred movements. Example points cannot be called “approved” until the relevant approval/source is established; until then label them as illustrative candidates.

Stage 10 implements fourteen shared `illustrativeCandidate` records with explicit scene positions at outward-facing entrances on each college arc (A south, B southeast, C east, D north reception, E north, F west, G southwest, H north) and the six living-quarters public entrances facing the river. Pickup mode dims ordinary buildings/labels, displays prominent 3D markers and projected text labels, and offers the same fourteen choices semantically. Marker and text selection share one details panel. Eligible active transactions can accept a candidate and return to Messages, where the same entity appears in the location card and record.

## 9. Real-time lighting and manual preview

### Default behaviour

The default is **Use local time**, based on the user device’s local time. The lighting model has four recognisable phases:

- **Dawn:** cool, low-intensity ambient light and a low warm sun transition.
- **Daytime:** brighter neutral sky/ambient light and clearer shadows within the active quality level.
- **Golden hour/sunset:** warmer sky and sun, lower angle, softer atmospheric treatment.
- **Night:** darker sky/ambient environment, illuminated windows, and high-contrast labels/markers.

The approved prototype ranges are dawn 05:00–06:59, daytime 07:00–16:59, golden hour/sunset 17:00–18:59, and night 19:00–04:59. These fixed local-hour ranges are a demonstration decision, not official sunrise/sunset data; a more accurate solar model is unnecessary unless approved.

Stage 11 implements these ranges in pure `getLightingPhase(Date)` logic. Campus rechecks local time every 60 seconds and on visibility changes, while manual preview state remains separate from the device clock. A scene-level environment controller varies sky/fog, ambient/hemisphere light, sun position/colour/intensity, and shadow intensity. Existing building glass materials provide warm emissive windows only at night, without adding window lights or draw calls. Labels switch to higher-contrast phase themes, and manual/local status is always stated in semantic HTML. Changes interpolate under ordinary motion and apply immediately under reduced motion.

### Visual variables

Time phase should affect sky colour, sun position and colour, ambient lighting, shadow intensity, window illumination, label contrast, and environmental atmosphere. Interface text and controls must meet contrast needs independently of scene brightness.

### Demonstration control

A manual preview selects any phase and makes the override state obvious. Returning to Use local time restores device-based behaviour. Changes should be gentle unless reduced motion is enabled, in which case they are immediate. Manual preview does not claim to represent actual campus weather or lighting.

## 10. Responsive adaptation

### Laptop first

- The scene may occupy approximately 65–75% of the Campus view.
- Search and filters remain visible.
- Building information opens in a right-side panel.
- Hover and click are available, alongside keyboard-accessible equivalents.
- Quality can include moderate shadows and environmental detail within a measured frame budget.

### Mobile

- The map becomes nearly full-screen with essential controls kept reachable.
- Information opens as a bottom sheet.
- Tap replaces hover; drag and pinch are supported without blocking ordinary page navigation outside the map.
- Reduce shadow resolution, reflections, vegetation/student animation, and marker density as needed.
- Retain the same search, details, navigation simulation, and pickup-selection functionality.

Stage 16 implements the mobile map as a near-full-screen, safe-area-aware canvas with `touch-action: none` so map gestures never scroll the page. Sheets are fixed bottom panels with a drag handle and overscroll containment, plus a short-landscape rule (`max-height: 30rem` with a coarse pointer) that keeps the sheet inside the viewport after rotation.

## 11. Accessibility

- Provide semantic search, filter, result-list, location-detail, activity, and pickup controls outside the canvas.
- The canvas must have an accessible name and concise instructions; do not expose meaningless scene-graph nodes to screen readers.
- All map tasks must be possible without drag, precise gestures, hover, colour discrimination, or animation.
- Keyboard focus must be visible; panels/sheets need sensible focus placement and return.
- Respect `prefers-reduced-motion`; stop nonessential water/tree/student animation and avoid sweeping camera transitions.
- Maintain text/marker contrast through all lighting phases and supply text equivalents for statuses.
- Do not communicate a simulated route as certified accessible wayfinding.

## 12. Performance levels

Quality selection should be automatic initially with a manual override if needed. It must not alter informational content.

| Level | Intended use | Rendering approach |
| --- | --- | --- |
| High | Capable laptop | Moderate geometry, soft shadows, restrained reflections, full allowed environmental animation, smooth transitions. |
| Balanced | Default laptop/tablet | Reduced shadow/reflection cost, controlled pixel ratio, simplified materials, fewer animated details. |
| Low | Mobile/constrained devices | Lower pixel ratio, simplified geometry/materials, minimal or baked shadows, no expensive reflections, sparse static vegetation/figures. |
| Non-3D fallback | Failure, preference, or accessibility need | Semantic searchable location list, static illustration if available, full details/activity/pickup actions. |

Implementation should lazy-load the scene, dispose resources, reuse geometry/materials, limit draw calls and marker work, pause rendering when hidden where practical, and measure real interactions rather than assuming a device is fast. See `ARCHITECTURE.md` and `TEST_PLAN.md`.

Stage 16 implements automatic selection through `useSceneQuality`: `low` when `(max-width: 48rem), (pointer: coarse)` matches, otherwise `balanced`, reacting to live media-query changes. The balanced preset caps device pixel ratio at 1.5 with 1024 px shadows, eight trees, and four student figures; the low preset caps it at 1 with shadows and figures removed, five trees, compact labels, and no antialiasing. Low quality and reduced motion switch the canvas to demand rendering. The `high` level remains a design option, not an implemented preset.

## 13. Information requiring confirmation

Building letters and documented uses come from the XEC guidebook (recorded in `docs/reference/`). See §3 for the layout references. Still confirm before claiming more accuracy:

- Footprint proportions and measured geometry; the scene is a deliberate simplification.
- Building opening hours beyond the few guidebook entries (e.g. Zemo Cafe).
- Uses of Building F beyond the confirmed Zemo Cafe.
- Official names of Living Quarters Buildings 1–6.
- Gym/fitness facility details.
- Measured canal bank, bridge, and road geometry. The scene uses approximate proportions from the aerial reference.
- Exact safe/public pickup landmarks and what “approved” means operationally.
- Suitable photographs/illustrations and their usage permissions.
- Required depth and accuracy of the simulated navigation path.

Track these in `OPEN_QUESTIONS.md`, record official sources when obtained, and distinguish sourced facts from illustrative fixture content in local data.
