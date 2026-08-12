# Library Discussion Room Reservation System MVP: Build Report

## 1. MVP Scope and Product Intent

The Library Discussion Room Reservation System MVP was designed to replace a manual campus-library process in which students reserve rooms in person, librarians assign spaces, and room availability is updated inconsistently. The product goal was deliberately narrow and practical: give students a mobile-friendly way to see current room availability, select a same-day time slot, reserve it immediately, and review or cancel their active reservations before arriving at the library.

The delivered MVP covers four core screens and the complete browse-to-reserve journey. The **Browse Rooms** screen presents discussion rooms with a room code, name, floor, capacity, description, amenity tags, and a live availability badge. Students can search by room name or code, filter by floor, filter by amenity, and choose a reservation date. The **Room Detail** screen provides a larger room image, room information, equipment details, and an hourly time-slot picker. Booked slots are not merely greyed out: they are visibly disabled and labeled as booked, with an explanatory status message. The **Reserve Room** interaction opens a confirmation dialog for the selected room and slot and requests a student name and ID. Finally, **My Reservations** displays active reservations as front-desk passes containing the room, floor, date, time, student information, and cancellation control.

The MVP intentionally uses local mock state rather than login, backend, or database integration, matching the requested constraints. However, the state vocabulary is structured around reusable room, time-slot, and reservation types, making a future backend substitution more straightforward. Local storage persistence ensures that a refresh does not immediately erase the student's current session state.

## 2. Phased Development

### Phase 1: Project Scaffold and Browse Rooms

The first phase established the React static web project and the visual direction called **Modern Atheneum**, a contemporary academic style combining deep scholarly blue, teal status accents, cool white surfaces, Space Grotesk headings, and Inter body text. The initial implementation created typed mock room data, including six rooms distributed across three floors and a mixture of available, partially booked, and fully booked examples. The Browse Rooms screen was then built with a responsive card layout, status badges, search input, floor tabs, amenity pills, and date selection.

Verification showed that the room cards rendered effectively on desktop and mobile. The first meaningful refinement was improving the distinction between available and fully booked states so the availability message could be understood at a glance while walking to the library.

### Phase 2: Room Detail and Booking Logic

The second phase focused on the reservation decision itself. A Room Detail screen was added with a sticky date bar, room image, capacity and floor metadata, amenity cards, and a vertically scrollable time-slot list. The booking logic was centralized in a React context so room state and reservation state could be updated together. When a student confirms a slot, the selected time slot becomes booked immediately and a reservation record is added to the active list.

The critical verification case was attempting to book the same room and slot twice. The booking function checks the slot's current state before creating a reservation. If the slot is already booked, the operation fails with an explanatory message rather than adding a duplicate reservation. This preserves the key MVP requirement that the interface should not continue to present an already-booked slot as open.

### Phase 3: My Reservations and Cancellation

The third phase implemented the equivalent of the checkout or cart screen: **My Reservations**. Each reservation is presented as a compact digital pass with a QR-style visual cue, front-desk instructions, reservation timestamp, and clear cancellation action. Cancellation requires confirmation through an alert dialog to reduce accidental deletion.

Verification confirmed that cancellation updates both sides of the local state model. The reservation disappears from My Reservations, and its associated room slot becomes available again without a page refresh. This also protects the availability display from becoming stale after a student changes their mind.

### Phase 4: Mobile Responsiveness and Visual Polish

The fourth phase treated mobile use as the primary scenario rather than a later adaptation. The navigation collapses into a mobile menu, touch targets remain visible and comfortably sized, and room and reservation cards stack into a single-column flow. Spacing, typography, sticky controls, image crops, and status contrast were reviewed at a 375-by-812 phone viewport as well as at desktop width. Motion was kept restrained: cards, buttons, badges, and navigation provide short transitions without delaying high-frequency actions.

## 3. Loop-Engineering Process

The build followed an explicit **plan–execute–verify–refine** loop rather than attempting the whole product in one pass. Before each phase, the intended scope was identified and limited. Implementation then changed only the files and behaviors needed for that phase. Verification combined visual inspection with behavior-focused checks: rendering the main routes, checking mobile layouts, confirming disabled booked slots, testing duplicate booking prevention, and checking cancellation recovery. Refinement was driven by the findings rather than by adding unrelated features.

This loop was especially useful for separating visual problems from state-management problems. For example, a booked slot could look disabled but still be logically bookable; the verification step required both the visual signal and the underlying guard. Likewise, a cancellation control could remove a card while leaving a room unavailable; the state synchronization check caught that risk.

## 4. Reflection on Using the AI Build Tool

The AI build tool accelerated the work most effectively in three areas: scaffolding the project structure, composing reusable interface components, and iterating quickly between desktop and mobile layouts. It was particularly useful for generating consistent room cards, modal flows, alert dialogs, responsive navigation, and typed local state in a short cycle. The visual preview made it possible to catch issues that would have been easy to miss in code alone, such as content density, mobile stacking, and the need for stronger status contrast.

The main limitation was that generated code required active product judgment. A generic starter layout could have drifted toward a template-like appearance, so the build needed a deliberate design direction and a written ideas file before implementation. The tool could also have overbuilt the solution by assuming authentication or backend endpoints; that risk was controlled by restating the local/mock-state constraint and keeping server work out of scope. A seeded reservation was retained to make the My Reservations screen immediately testable, although a production version would replace that with real authenticated data.

Overall, the AI build tool was most valuable as an accelerator within a disciplined engineering loop, not as a substitute for requirements analysis or verification. For a future iteration, I would specify test cases even earlier, particularly date-specific availability, simultaneous booking behavior against a real backend, reservation expiry, and accessibility checks. Those additions would make the transition from a persuasive MVP to an operational campus service more robust.
