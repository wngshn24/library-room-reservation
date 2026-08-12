# Design Ideas: Library Discussion Room Reservation System

## Stylistic Approaches

### 1. Scholar's Sanctuary
- **Intro**: A classic, sophisticated look evoking the traditional library atmosphere. Warm wood tones, parchment backgrounds, and elegant serif typography.
- **Probability**: 0.04

### 2. Modern Atheneum
- **Intro**: A sleek, high-tech academic vibe with deep navy accents, glassmorphism, and sharp geometric typography. Focuses on efficiency and real-time clarity.
- **Probability**: 0.07

### 3. Campus Pulse
- **Intro**: A vibrant, student-focused design with energetic colors, playful icons, and rounded corners. Emphasizes the social and collaborative nature of study spaces.
- **Probability**: 0.02

---

## Chosen Approach: Modern Atheneum

### Design Movement
**Modern Academic Minimalism** – Combining the gravitas of a research institution with the speed of a modern digital tool.

### Core Principles
1. **Precision & Clarity**: Information-first layout with high contrast for quick reading on the move.
2. **Glassmorphism**: Using frosted glass effects for overlays and cards to maintain a sense of depth and layered space.
3. **Scholarly Sophistication**: A color palette and type system that feels authoritative yet contemporary.

### Color Philosophy
- **Primary**: `oklch(0.32 0.05 256)` (Deep Scholarly Blue) – Represents focus and reliability.
- **Accent**: `oklch(0.7 0.15 190)` (Cyan/Teal) – Used for live status and "Available" indicators.
- **Background**: `oklch(0.98 0.01 256)` (Cool White) – Clean, airy workspace feel.
- **Warning**: `oklch(0.6 0.18 30)` (Academic Crimson) – For booked slots and alerts.

### Layout Paradigm
**The Focused Stack** – A mobile-first, single-column layout that uses vertical space efficiently. Instead of a standard grid, it uses "Study Pod" cards with subtle shadows and varying heights to create a rhythmic flow.

### Signature Elements
- **Live Pulse**: A subtle glowing animation for "Available" rooms to emphasize real-time status.
- **Blueprint Icons**: Custom-styled icons for amenities (whiteboard, projector) that look like architectural floor plan symbols.
- **Frosted Time Bar**: A sticky, glass-effect time selection bar at the bottom of the room detail view.

### Interaction Philosophy
- **Instant Feedback**: Every tap triggers a haptic-like visual response (scale down slightly).
- **Contextual Transitions**: Smooth layout shifts when expanding room details or moving between floors.

### Animation
- **Entrance**: Staggered fade-in and slide-up for room cards (duration: 300ms, easing: `cubic-bezier(0.23, 1, 0.32, 1)`).
- **Status Shift**: Color transitions for availability indicators should be smooth but fast (150ms).

### Typography System
- **Display**: *Space Grotesk* (Bold) – For room codes and major headings. It feels technical and modern.
- **Body**: *Inter* (Regular/Medium) – For amenities, descriptions, and UI controls. High legibility.

### Brand Essence
- **Positioning**: The high-speed companion for the modern student.
- **Adjectives**: Efficient, Authoritative, Fluid.

### Brand Voice
- **Tone**: Helpful, direct, and slightly academic.
- **Examples**: "Secure your focus space." / "Room 402 is ready for your session."

### Wordmark & Logo
**The Open Portal** – A stylized 'L' that forms a geometric square (representing a room) with one side open.

### Signature Brand Color
**Oxford Deep Blue** – `oklch(0.25 0.04 256)`

---

## Style Decisions
- Use `backdrop-blur-md` for all card overlays.
- Border radius fixed at `0.75rem` for a modern, slightly rounded feel.
- Use thin `1px` borders with low opacity for section dividers.
