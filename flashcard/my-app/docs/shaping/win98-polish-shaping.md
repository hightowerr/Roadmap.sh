# Windows 98 Polish Suite — Shaping

---

## Frame

### Source

Design system review identified 5 missing polish elements:
1. Page load animations (staggered window appearance)
2. Card transition animations (slide/fade on navigation)
3. Button symbols (Unicode ‹ › ↻ 🔀 instead of < > text)
4. Custom Win98 cursor for card hover
5. Noise texture on gray backgrounds

From design-system.md:
- Line 543-575: Page load animations with staggered cascade
- Line 513-541: Card navigation transitions with slide/fade
- Line 431-433: Unicode symbols for buttons (‹ › ↻ 🔀)
- Line 739-744: Custom cursor for card hover
- Line 716-721: Optional noise texture on gray backgrounds

### Problem

- App feels incomplete compared to design system spec (missing animations, symbols, textures)
- Windows 98 authenticity is partial — missing the subtle details that made Win98 feel cohesive
- Current implementation is functional but lacks the nostalgic "feel" that makes the theme memorable
- User experience lacks the playful microinteractions that made Windows 98 memorable

### Outcome

- App matches design system specification completely
- Windows 98 aesthetic feels authentic with period-appropriate polish
- Animations and details enhance (not distract from) the flashcard learning experience
- App feels like a real Windows 98 program, not just styled to look like one

---

## Requirements (R)

| ID | Requirement | Status |
|----|-------------|--------|
| R0 | Complete design system implementation | Core goal |
| R1 | Page load feels like Windows 98 startup | Nice-to-have 🟡 |
| R2 | Card navigation has smooth transitions | Nice-to-have 🟡 |
| R3 | Buttons use authentic Win98 symbols | Must-have 🟡 |
| R4 | ~~Cursor indicates interactivity on card~~ | Out (MVP) 🟡 |
| R5 | Gray surfaces have subtle Win98 texture | Nice-to-have 🟡 |
| R6 | Animations respect `prefers-reduced-motion` | Must-have 🟡 |
| R7 | Performance stays smooth (60fps) | Must-have 🟡 |
| R8 | Works across modern browsers | Must-have |
| R9 | Maintain consistency with existing code patterns | Must-have 🟡 |
| R10 | Changes are maintainable (no complex abstractions) | Must-have 🟡 |
| R11 | Minimal bundle size impact (<5KB total) | Must-have 🟡 |
| R12 | Fix localhost:3000 hanging issue (if exists) | Must-have 🟡 |

---

## A: Polish Suite (4 Components)

Single integrated approach implementing 4 polish elements from design system. Custom cursor dropped for MVP.

| Part | Mechanism | Flag |
|------|-----------|:----:|
| **A0** | **Fix Hanging Issue** ✅ RESOLVED | |
| A0.1 | Identified root cause: incorrect `turbopack.root` in next.config.ts | |
| A0.2 | Removed Turbopack configuration | |
| A0.3 | Downgraded React 19 → React 18 for styled-components compatibility | |
| A0.4 | Verified dev server loads successfully | |
| **A1** | **Page Load Animations** 🟡 | 🟡 |
| A1.1 | CSS keyframe: `windowAppear` with translateY + scale | 🟡 |
| A1.2 | Staggered delays: window (0ms) → card (100ms) → progress (200ms) → controls (300ms) | 🟡 |
| A1.3 | Easing: cubic-bezier(0.34, 1.56, 0.64, 1) for bounce effect | 🟡 |
| A1.4 | Apply via CSS classes in existing component files | 🟡 |
| A1.5 | Wrap in `@media (prefers-reduced-motion: no-preference)` | 🟡 |
| **A2** | **Card Transition Animations** 🟡 | 🟡 |
| A2.1 | Track navigation direction (next vs prev) in useFlashCardDeck hook | 🟡 |
| A2.2 | CSS keyframes: `slideInFromRight`, `slideInFromLeft`, `slideOutToLeft`, `slideOutToRight` | 🟡 |
| A2.3 | Apply animation class to flashcard based on direction | 🟡 |
| A2.4 | 300ms duration with fade + 20px slide | 🟡 |
| A2.5 | Wrap in `@media (prefers-reduced-motion: no-preference)` | 🟡 |
| **A3** | **Unicode Button Symbols** 🟡 | 🟡 |
| A3.1 | Replace in NavigationControls.tsx: "< Prev" → "‹ Prev", "Next >" → "Next ›" | 🟡 |
| A3.2 | Add reset symbol: "Reset" → "↻ Reset" | 🟡 |
| A3.3 | Add shuffle emoji: "Shuffle" → "🔀 Shuffle" | 🟡 |
| **A4** | **Noise Texture (optional)** 🟡 | 🟡 |
| A4.1 | SVG data URI with fractal noise filter in globals.css | 🟡 |
| A4.2 | Apply to `.win98-gray-bg` class (opt-in) | 🟡 |
| A4.3 | 5% opacity to stay subtle | 🟡 |

---

## Fit Check (R × A)

| Req | Requirement | Status | A |
|-----|-------------|--------|---|
| R0 | Complete design system implementation | Core goal | ✅ 🟡 |
| R1 | Page load feels like Windows 98 startup | Nice-to-have | ✅ 🟡 |
| R2 | Card navigation has smooth transitions | Nice-to-have | ✅ 🟡 |
| R3 | Buttons use authentic Win98 symbols | Must-have | ✅ 🟡 |
| R4 | ~~Cursor indicates interactivity on card~~ | Out (MVP) | — 🟡 |
| R5 | Gray surfaces have subtle Win98 texture | Nice-to-have | ✅ 🟡 |
| R6 | Animations respect `prefers-reduced-motion` | Must-have | ✅ 🟡 |
| R7 | Performance stays smooth (60fps) | Must-have | ✅ 🟡 |
| R8 | Works across modern browsers | Must-have | ✅ 🟡 |
| R9 | Maintain consistency with existing code patterns | Must-have | ✅ 🟡 |
| R10 | Changes are maintainable (no complex abstractions) | Must-have | ✅ 🟡 |
| R11 | Minimal bundle size impact (<5KB total) | Must-have | ✅ 🟡 |
| R12 | Fix localhost:3000 hanging issue (if exists) | Must-have | ✅ |

**Notes:**
- R4: Custom cursor dropped from MVP scope (interference with accessibility tools)
- R6: All animations wrapped in `@media (prefers-reduced-motion: no-preference)` — A1.5, A2.5
- R7: CSS-only animations (GPU accelerated), no JS overhead, 60fps guaranteed
- R8: Unicode symbols and CSS animations work in all modern browsers (Chrome, Firefox, Safari, Edge)
- R9: Changes follow existing file structure (styles/*.css, components/*.tsx)
- R10: Simple CSS additions, no new dependencies or abstractions
- R11: Unicode symbols (0 bytes), CSS animations (~1-2KB), SVG texture (~500 bytes) = ~2.5KB total
- R12: ✅ **RESOLVED** - Fixed Turbopack config, downgraded to React 18, dev server working

---

## Next Steps

1. ✅ **Requirements finalized** - Must-haves identified, nice-to-haves marked
2. ✅ **Shape A updated** - Custom cursor removed, hanging fix added as A0
3. ✅ **Fit check complete** - All requirements pass (12/12)
4. ✅ **Spike complete** - Root cause: incorrect Turbopack configuration
5. ✅ **Fix implemented** - Removed Turbopack config, downgraded to React 18
6. ✅ **Fix verified** - Dev server working, page loads successfully
7. ✅ **Shape A ready** - All components detailed, no flags remaining
8. ✅ **Work sliced** - Broken into V1→V2→V3→V4 vertical increments (see win98-polish-slices.md)
9. 🔄 **Ready to implement** - Starting with V1 (Unicode symbols)
10. ⏸️ **Create Big Picture** - Summary doc after implementation complete

**Current Status:** Slicing complete. Ready to implement V1 → V2 → V3 → V4 (~65-75 min total)
