# Windows 98 Polish Suite — Slices

**Shape:** A (Polish Suite with 4 components)

**Slicing Strategy:** Vertical increments, simple → complex, each demo-able

---

## Slice Overview

| Slice | Name | Description | Demo |
|-------|------|-------------|------|
| **V1** | Unicode Symbols | Replace text with authentic Win98 symbols | Click buttons, see ‹ › ↻ 🔀 |
| **V2** | Page Load Animation | Staggered cascade on initial load | Refresh page, watch elements appear |
| **V3** | Card Transitions | Slide/fade animations on navigation | Click Next/Prev, see smooth transition |
| **V4** | Noise Texture (Optional) | Subtle texture on gray backgrounds | View app, see authentic Win98 grain |

---

## V1: Unicode Symbols

**Goal:** Replace ASCII button labels with authentic Unicode symbols

**What's included:**
- A3.1: Replace "< Prev" → "‹ Prev"
- A3.2: Replace "Next >" → "Next ›"
- A3.3: Add "↻ Reset"
- A3.4: Add "🔀 Shuffle"

**Files changed:**
- `components/NavigationControls.tsx` (4 text changes)

**Demo script:**
1. Open app
2. Look at navigation buttons
3. Should see: "‹ Prev" | "Next ›" | "🔀 Shuffle" | "↻ Reset"

**Acceptance criteria:**
- ✅ Prev button shows "‹ Prev"
- ✅ Next button shows "Next ›"
- ✅ Shuffle button shows "🔀 Shuffle"
- ✅ Reset button shows "↻ Reset"
- ✅ Symbols render correctly in all browsers
- ✅ No layout shift or button size changes

**Estimated complexity:** Simple (5 min)

---

## V2: Page Load Animation

**Goal:** Add staggered cascade animation when page first loads

**What's included:**
- A1.1: CSS keyframe `windowAppear` (translateY + scale)
- A1.2: Staggered delays on components
- A1.3: Bounce easing (cubic-bezier)
- A1.4: Apply to main-window, flashcard, progress, controls
- A1.5: Wrap in `@media (prefers-reduced-motion: no-preference)`

**Files changed:**
- `styles/app.css` - Animation for .main-window
- `styles/flashcard.css` - Animation for .flashcard-container
- `styles/progress.css` - Animation for .progress-container
- `styles/navigation.css` - Animation for .navigation-controls

**Demo script:**
1. Refresh page (Cmd+R / Ctrl+R)
2. Watch elements appear with bounce effect
3. Order: window (0ms) → card (100ms) → progress (200ms) → controls (300ms)
4. Enable "Reduce motion" in OS settings
5. Refresh - animations should be disabled

**Acceptance criteria:**
- ✅ Window appears first with bounce
- ✅ Card appears 100ms after window
- ✅ Progress bar appears 200ms after window
- ✅ Controls appear 300ms after window
- ✅ Bounce easing feels playful, not jarring
- ✅ Respects `prefers-reduced-motion`
- ✅ No layout shift during animation
- ✅ Performance: 60fps on animation

**Estimated complexity:** Medium (20 min)

---

## V3: Card Transitions

**Goal:** Add slide/fade animations when navigating between cards

**What's included:**
- A2.1: Track navigation direction in `useFlashCardDeck` hook
- A2.2: CSS keyframes: `slideInFromRight`, `slideInFromLeft`
- A2.3: Apply animation class based on direction
- A2.4: 300ms duration with fade + 20px slide
- A2.5: Wrap in `@media (prefers-reduced-motion: no-preference)`

**Files changed:**
- `hooks/useFlashCardDeck.ts` - Add direction tracking
- `components/FlashCard.tsx` - Accept direction prop, apply animation class
- `app/page.tsx` - Pass direction to FlashCard
- `styles/flashcard.css` - Add transition keyframes

**Demo script:**
1. Click "Next ›" button
2. Card should slide in from right with fade
3. Click "‹ Prev" button
4. Card should slide in from left with fade
5. Flip card, navigate - animation works on both sides
6. Enable "Reduce motion" - transitions disabled

**Acceptance criteria:**
- ✅ Next: card slides in from right
- ✅ Prev: card slides in from left
- ✅ Fade effect during transition
- ✅ 300ms duration (not too slow/fast)
- ✅ Works when card is flipped
- ✅ Respects `prefers-reduced-motion`
- ✅ No flicker or double-rendering
- ✅ Performance: 60fps transition

**Estimated complexity:** Complex (30-40 min)

---

## V4: Noise Texture (Optional)

**Goal:** Add subtle fractal noise texture to gray backgrounds

**What's included:**
- A4.1: SVG data URI with fractal noise filter
- A4.2: Apply to `.win98-gray-bg` class (opt-in)
- A4.3: 5% opacity for subtlety

**Files changed:**
- `globals.css` - Add noise texture definition
- `styles/app.css` - Apply to .main-window (optional)

**Demo script:**
1. View app with default styling
2. Look closely at gray window chrome
3. Should see very subtle grain/texture
4. Zoom in 200% - texture becomes visible
5. Compare to solid gray - texture adds depth

**Acceptance criteria:**
- ✅ Noise texture defined in CSS
- ✅ 5% opacity (subtle, not distracting)
- ✅ Applied to Win98 gray surfaces
- ✅ No performance impact
- ✅ Works in all browsers
- ✅ Can be disabled by removing class

**Estimated complexity:** Simple (10 min)

**Note:** This slice is optional. Can skip if texture feels too subtle or unnecessary.

---

## Implementation Order

**Recommended sequence:**
1. **V1** (5 min) - Quick win, immediate visual improvement
2. **V2** (20 min) - Polish on load, sets professional tone
3. **V3** (30-40 min) - Most complex, best tackled when fresh
4. **V4** (10 min) - Optional refinement, can skip if time-constrained

**Total estimated time:** ~65-75 minutes (or ~50 min without V4)

---

## Slicing Principles Applied

✅ **Vertical slices** - Each slice touches all layers (CSS, components, hooks)
✅ **Demo-able** - Every slice produces visible user-facing change
✅ **Incremental** - Each builds on previous without breaking existing features
✅ **Independent** - V1-V4 can be deployed separately
✅ **Simple → Complex** - Starts easy (text change), ends complex (animation logic)

---

## Slice Plan Files

Detailed implementation plans created:

- ✅ **[win98-polish-v1-plan.md](../win98-polish-v1-plan.md)** - Unicode Symbols (5 min)
- ✅ **[win98-polish-v2-plan.md](../win98-polish-v2-plan.md)** - Page Load Animation (20 min)
- ✅ **[win98-polish-v3-plan.md](../win98-polish-v3-plan.md)** - Card Transitions (30-40 min)
- ✅ **[win98-polish-v4-plan.md](../win98-polish-v4-plan.md)** - Noise Texture (10 min, optional)

Each plan includes:
- Step-by-step implementation
- Acceptance criteria
- Testing checklist
- Demo script
- Rollback plan
- Common issues & solutions

---

## Next Actions

1. ✅ Review slice breakdown with user
2. ✅ Create individual slice plan files (V1-plan.md, V2-plan.md, etc.)
3. 🔄 **Ready to implement** - Start with V1, proceed through V4
4. ⏸️ Test each slice before moving to next
5. ⏸️ Create Big Picture summary when all slices complete
