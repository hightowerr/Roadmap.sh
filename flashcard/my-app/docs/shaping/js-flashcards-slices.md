# JavaScript Flashcards — Slices

## Vertical Slices

### V1: Project Setup + Static Card Display

→ **[Detailed Implementation Plan](./v1-plan.md)**

**Goal:** Next.js app with React95 showing first flashcard in Win98 window

**Setup Tasks:**
- Create Next.js app with TypeScript
- Install React95 package
- Install React95 types (if available)
- Create folder structure (components/, hooks/, data/)
- Set up React95 ThemeProvider in layout
- Create CSS variables file (design system colors/spacing)

**Implementation:**
- N11: Create `/data/javascript-questions.ts` with 20+ flashcard objects
- Create FlashCard component (basic, no flip yet)
- Create simple page.tsx that renders one card
- N7: Basic getCurrentCard() returning first card (index 0)
- U1: Question text display
- U10: React95 Window chrome with titlebar

**Files Created:**
- `app/layout.tsx` (ThemeProvider)
- `app/page.tsx` (main page)
- `app/globals.css` (CSS variables)
- `components/FlashCard.tsx`
- `data/javascript-questions.ts`
- `package.json` (dependencies)

**Demo:** User sees a Win98 window with the first JavaScript question visible. No navigation, no flip yet - just static display.

---

### V2: Card Flip

→ **[Detailed Implementation Plan](./v2-plan.md)**

**Goal:** Click card to reveal answer with 3D flip animation

**Implementation:**
- Add `isFlipped` state to FlashCard component
- U2: Make entire card clickable (onClick handler)
- N1: Create flipCard() toggle function
- U3: CSS 3D flip animation (perspective, transform, transition)
- Update FlashCard to show question on front, answer on back
- Add backface-visibility CSS for clean flip
- Color-code titlebars: Navy (question), Green (answer)

**Files Modified:**
- `components/FlashCard.tsx` (add flip state & animation)
- `app/globals.css` (add flip animation keyframes)

**Demo:** Click the card, it flips with smooth 3D animation to show answer. Click again to flip back to question.

---

### V3: Navigation

→ **[Detailed Implementation Plan](./v3-plan.md)**

**Goal:** Previous/Next buttons cycle through deck

**Implementation:**
- Create `hooks/useFlashCardDeck.ts` hook
- State: `currentIndex`, `isFlipped`
- N2: Implement prevCard() (decrement index, reset flip)
- N3: Implement nextCard() (increment index, reset flip)
- Hook returns: current card, navigation methods, boundary flags
- Create NavigationControls component
- U6: Previous button (disabled at index 0)
- U7: Next button (disabled at last card)
- Wire buttons to hook methods
- Refactor page.tsx to use hook instead of hardcoded card

**Files Created:**
- `hooks/useFlashCardDeck.ts`
- `components/NavigationControls.tsx`

**Files Modified:**
- `app/page.tsx` (use hook, add controls)
- `components/FlashCard.tsx` (accept card data as prop)

**Demo:** Click Next to advance through cards. Previous button goes back. Buttons disabled at boundaries (first/last card). Flipped cards auto-reset on navigation.

---

### V4: Progress Bar

→ **[Detailed Implementation Plan](./v4-plan.md)**

**Goal:** Visual progress indicator

**Implementation:**
- Create ProgressBar component
- U4: React95 ProgressBar component
- U5: "Card X of Y" label below bar
- N8: Add getProgress() method to hook (returns {current, total})
- Calculate percentage: (current / total) * 100
- Wire progress data from hook to component
- Add to page layout between card and controls

**Files Created:**
- `components/ProgressBar.tsx`

**Files Modified:**
- `hooks/useFlashCardDeck.ts` (add getProgress method)
- `app/page.tsx` (add ProgressBar component)

**Demo:** Progress bar fills as you navigate. Label shows "Card 3 of 20" etc. Updates in real-time with navigation.

---

### V5: Shuffle & Reset

→ **[Detailed Implementation Plan](./v5-plan.md)**

**Goal:** Randomize deck order and reset to start

**Implementation:**
- Add state to hook: `isShuffled`, `shuffledIndices`
- N6: Implement Fisher-Yates shuffle algorithm
- N4: Implement toggleShuffle() (generate/clear shuffledIndices)
- N5: Implement resetDeck() (index to 0, clear flip state)
- Update getCurrentCard() to use shuffledIndices when active
- U8: Add Shuffle button to NavigationControls (toggle, pressed state)
- U9: Add Reset button to NavigationControls
- Wire buttons to hook methods

**Files Modified:**
- `hooks/useFlashCardDeck.ts` (add shuffle/reset logic)
- `components/NavigationControls.tsx` (add Shuffle & Reset buttons)

**Demo:** Click Shuffle to randomize card order - cards appear in different sequence. Click Reset to go back to card 1 in original or shuffled order. Shuffle button shows pressed/active state when shuffle mode is on.

---

### V6: Persistence

→ **[Detailed Implementation Plan](./v6-plan.md)**

**Goal:** State survives page refresh

**Implementation:**
- N10: Add useEffect in hook to load state from localStorage on mount
- Handle SSR safety (check `typeof window !== 'undefined'`)
- N9: Add useEffect to save state to localStorage on change
- Save: currentIndex, isFlipped, isShuffled, shuffledIndices
- Parse and validate loaded state (handle corrupted data)
- Debounce saves (optional, for performance)

**Files Modified:**
- `hooks/useFlashCardDeck.ts` (add persistence useEffects)

**Demo:** Navigate to card 5, flip it, shuffle deck, refresh page → state is restored exactly as it was (same card, flipped, shuffled order preserved).

---

## Implementation Order

1. **V1** → See something on screen (foundational)
2. **V2** → Core interaction (flip to reveal)
3. **V3** → Navigate through content
4. **V4** → Visual feedback on progress
5. **V5** → Enhanced features (shuffle/reset)
6. **V6** → Polish (persistence)

Each slice produces working, demo-able UI.
