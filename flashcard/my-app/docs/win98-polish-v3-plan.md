# V3 Implementation Plan: Card Transitions

**Goal:** Add slide/fade animations when navigating between flashcards

**Demo:** Click Next/Prev, see cards slide in from right/left with fade

**Prerequisites:** V1 and V2 complete (or can be done independently)

---

## Acceptance Criteria

- [ ] Click "Next": card slides in from right
- [ ] Click "Prev": card slides in from left
- [ ] Fade effect during transition (opacity 0 → 1)
- [ ] 300ms duration (feels smooth, not sluggish)
- [ ] Works when card is flipped (both sides animate)
- [ ] Respects `prefers-reduced-motion`
- [ ] No flicker or double-rendering
- [ ] Performance: 60fps transition
- [ ] TypeScript compiles successfully
- [ ] No layout shift during transition

---

## Step-by-Step Implementation

### Step 1: Add Direction Tracking to Hook

**File:** `hooks/useFlashCardDeck.ts`

**Add new state (after line 141):**

```typescript
export function useFlashCardDeck(): UseFlashCardDeckReturn {
  const totalCards = flashcards.length;
  const [initialPersistedState] = useState<PersistedState | null>(() => loadState(totalCards));
  const [currentIndex, setCurrentIndex] = useState(initialPersistedState?.currentIndex ?? 0);
  const [isFlipped, setIsFlipped] = useState(initialPersistedState?.isFlipped ?? false);
  const [isShuffled, setIsShuffled] = useState(initialPersistedState?.isShuffled ?? false);
  const [shuffledIndices, setShuffledIndices] = useState<number[]>(
    initialPersistedState?.shuffledIndices ?? [],
  );

  // ADD THIS: Track navigation direction for animations
  const [direction, setDirection] = useState<'next' | 'prev' | null>(null);
```

**Update TypeScript interface (around line 20):**

```typescript
interface UseFlashCardDeckReturn {
  currentCard: FlashCard;
  currentIndex: number;
  isFlipped: boolean;
  isShuffled: boolean;
  nextCard: () => void;
  prevCard: () => void;
  flipCard: () => void;
  toggleShuffle: () => void;
  resetDeck: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
  progress: DeckProgress;
  direction: 'next' | 'prev' | null; // ADD THIS
}
```

---

### Step 2: Update nextCard Function

**File:** `hooks/useFlashCardDeck.ts`

**Modify `nextCard` callback (around line 152-157):**

```typescript
const nextCard = useCallback(() => {
  if (currentIndex < totalCards - 1) {
    setDirection('next'); // ADD THIS
    setCurrentIndex(currentIndex + 1);
    setIsFlipped(false);
  }
}, [currentIndex, totalCards]);
```

---

### Step 3: Update prevCard Function

**File:** `hooks/useFlashCardDeck.ts`

**Modify `prevCard` callback (around line 159-164):**

```typescript
const prevCard = useCallback(() => {
  if (currentIndex > 0) {
    setDirection('prev'); // ADD THIS
    setCurrentIndex(currentIndex - 1);
    setIsFlipped(false);
  }
}, [currentIndex]);
```

---

### Step 4: Clear Direction After Animation

**File:** `hooks/useFlashCardDeck.ts`

**Add useEffect to reset direction (after progress useMemo, around line 207):**

```typescript
  const progress = useMemo(
    () => ({
      current: currentIndex + 1,
      total: totalCards,
      percentage: ((currentIndex + 1) / totalCards) * 100,
    }),
    [currentIndex, totalCards],
  );

  // ADD THIS: Clear direction after animation completes
  useEffect(() => {
    if (direction) {
      const timer = setTimeout(() => {
        setDirection(null);
      }, 300); // Match animation duration
      return () => clearTimeout(timer);
    }
  }, [direction]);

  useEffect(() => {
    saveState({
      currentIndex,
      isFlipped,
      isShuffled,
      shuffledIndices,
      version: STATE_VERSION,
    });
  }, [currentIndex, isFlipped, isShuffled, shuffledIndices]);
```

---

### Step 5: Return Direction from Hook

**File:** `hooks/useFlashCardDeck.ts`

**Update return statement (around line 218-232):**

```typescript
  return {
    currentCard,
    currentIndex,
    isFlipped,
    isShuffled,
    nextCard,
    prevCard,
    flipCard,
    toggleShuffle,
    resetDeck,
    canGoPrev,
    canGoNext,
    progress,
    direction, // ADD THIS
  };
}
```

---

### Step 6: Pass Direction to FlashCard Component

**File:** `app/page.tsx`

**Update component usage (around line 10-23):**

```typescript
export default function Home() {
  const {
    currentCard,
    isFlipped,
    isShuffled,
    flipCard,
    nextCard,
    prevCard,
    toggleShuffle,
    resetDeck,
    canGoPrev,
    canGoNext,
    progress,
    direction, // ADD THIS
  } = useFlashCardDeck();
```

**Update FlashCard usage (around line 70):**

```tsx
<FlashCard
  card={currentCard}
  isFlipped={isFlipped}
  onFlip={flipCard}
  direction={direction} // ADD THIS
/>
```

---

### Step 7: Update FlashCard Component Props

**File:** `components/FlashCard.tsx`

**Update interface (around line 6-10):**

```typescript
interface FlashCardProps {
  card: FlashCardType;
  isFlipped: boolean;
  onFlip: () => void;
  direction: 'next' | 'prev' | null; // ADD THIS
}
```

**Update function signature (around line 12):**

```typescript
export default function FlashCard({ card, isFlipped, onFlip, direction }: FlashCardProps) {
```

---

### Step 8: Apply Animation Class

**File:** `components/FlashCard.tsx`

**Update flashcard container div (around line 30):**

```tsx
<div
  className={`flashcard ${isFlipped ? "flipped" : ""} ${
    direction === 'next' ? 'slide-in-right' :
    direction === 'prev' ? 'slide-in-left' : ''
  }`}
>
```

**Explanation:**
- `slide-in-right`: Applied when navigating forward (Next button)
- `slide-in-left`: Applied when navigating backward (Prev button)
- Empty string: No animation class when direction is null

---

### Step 9: Create CSS Keyframes

**File:** `styles/flashcard.css`

**Add at end of file (after responsive styles, around line 111):**

```css
/* Card Transition Animations */
@keyframes slideInFromRight {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInFromLeft {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Apply animations only if motion is allowed */
@media (prefers-reduced-motion: no-preference) {
  .flashcard.slide-in-right {
    animation: slideInFromRight 300ms ease-out both;
  }

  .flashcard.slide-in-left {
    animation: slideInFromLeft 300ms ease-out both;
  }
}

/* Reduced motion: instant transition */
@media (prefers-reduced-motion: reduce) {
  .flashcard.slide-in-right,
  .flashcard.slide-in-left {
    animation: none;
  }
}
```

**Explanation:**
- `slideInFromRight`: Starts 20px to the right, fades in, slides to position
- `slideInFromLeft`: Starts 20px to the left, fades in, slides to position
- `300ms`: Duration (matches timeout in useEffect)
- `ease-out`: Decelerates toward end (feels natural)
- `both`: Applies from/to states

---

### Step 10: Test Basic Navigation

**Start dev server:**
```bash
npm run dev
```

**Test sequence:**
1. Open `http://localhost:3000`
2. Click "Next ›" button
3. Observe: Card slides in from right with fade
4. Click "Next ›" again
5. Observe: Same animation
6. Click "‹ Prev" button
7. Observe: Card slides in from left with fade

**Should feel:** Smooth, directional, not jarring

---

### Step 11: Test Edge Cases

**Test 1: Flip + Navigate**
1. Flip card to answer side
2. Click Next
3. Verify: New card appears (question side), animation works

**Test 2: Rapid Clicking**
1. Click Next rapidly (5 times fast)
2. Verify: Animations don't stack or glitch
3. Cards transition smoothly

**Test 3: Keyboard Navigation**
1. Press Arrow Right
2. Verify: Animation triggers
3. Press Arrow Left
4. Verify: Animation triggers

**Test 4: Shuffle Mode**
1. Click Shuffle
2. Navigate with Next/Prev
3. Verify: Animations still work

---

### Step 12: Test Reduced Motion

**Enable reduced motion (OS settings)**

**Test:**
1. Refresh page
2. Click Next
3. Verify: Card changes instantly (no animation)
4. Click Prev
5. Verify: Card changes instantly

**DevTools check:**
```css
/* In Elements tab, verify: */
@media (prefers-reduced-motion: reduce) {
  /* animation: none should apply */
}
```

---

### Step 13: Performance Check

**Open DevTools Performance:**
1. Start recording
2. Click Next 5 times
3. Stop recording

**Check:**
- FPS: 60 (green line)
- No long tasks
- Transition smooth
- No layout thrashing

**GPU acceleration check:**
```css
/* transform: translateX() is GPU accelerated ✅ */
/* opacity transitions are GPU accelerated ✅ */
```

---

### Step 14: Cross-Browser Testing

**Test in each browser:**
- [ ] Chrome: slide animation smooth
- [ ] Firefox: slide animation smooth
- [ ] Safari: slide animation smooth
- [ ] Edge: slide animation smooth

**Check:**
- Animation direction correct (right vs left)
- Fade effect works
- No flicker

---

## Testing Checklist

### Animation Tests
- [ ] Next: slides in from right
- [ ] Prev: slides in from left
- [ ] Fade effect visible (0 → 1 opacity)
- [ ] 300ms duration feels right
- [ ] No double-rendering
- [ ] No flicker

### Interaction Tests
- [ ] Works with flipped cards
- [ ] Works with shuffle mode
- [ ] Works with keyboard navigation
- [ ] Rapid clicking doesn't break
- [ ] Animation clears after 300ms

### Accessibility Tests
- [ ] Respects `prefers-reduced-motion`
- [ ] Instant transition when motion reduced
- [ ] Keyboard navigation still works
- [ ] Screen reader announces card changes

### Performance Tests
- [ ] 60fps during transition
- [ ] No layout shift
- [ ] GPU accelerated (transform + opacity)
- [ ] No memory leaks (timeout cleared)

---

## Rollback Plan

If animation causes issues:

**Option 1: Remove animation classes**
```tsx
// In FlashCard.tsx, remove:
className={`flashcard ${isFlipped ? "flipped" : ""} ${
  direction === 'next' ? 'slide-in-right' :
  direction === 'prev' ? 'slide-in-left' : ''
}`}

// Replace with:
className={`flashcard ${isFlipped ? "flipped" : ""}`}
```

**Option 2: Revert all files**
```bash
git checkout hooks/useFlashCardDeck.ts app/page.tsx components/FlashCard.tsx styles/flashcard.css
```

**Option 3: Disable just CSS animations**
```css
/* Comment out in flashcard.css */
/* .flashcard.slide-in-right { ... } */
/* .flashcard.slide-in-left { ... } */
```

---

## Common Issues & Solutions

### Issue 1: Animation plays on flip

**Problem:** Flipping card triggers slide animation
**Solution:** Direction only set by nextCard/prevCard, not flipCard
**Verify:** `flipCard()` doesn't call `setDirection()`

### Issue 2: Animation stacks on rapid clicking

**Problem:** Multiple animations overlap
**Solution:** Timeout clears direction after 300ms
**Effect:** Each navigation gets clean state

### Issue 3: Wrong direction

**Problem:** Next slides from left instead of right
**Solution:** Check CSS keyframe directions
```css
/* Right should START at +20px */
slideInFromRight: from { translateX(20px) }

/* Left should START at -20px */
slideInFromLeft: from { translateX(-20px) }
```

### Issue 4: Flicker on transition

**Problem:** Old card visible before new card appears
**Solution:** `animation-fill-mode: both` (included in `both`)
**Effect:** From state applies immediately

---

## Expected Final Code Snippets

**useFlashCardDeck.ts** (new state):
```typescript
const [direction, setDirection] = useState<'next' | 'prev' | null>(null);

const nextCard = useCallback(() => {
  if (currentIndex < totalCards - 1) {
    setDirection('next');
    setCurrentIndex(currentIndex + 1);
    setIsFlipped(false);
  }
}, [currentIndex, totalCards]);

useEffect(() => {
  if (direction) {
    const timer = setTimeout(() => setDirection(null), 300);
    return () => clearTimeout(timer);
  }
}, [direction]);
```

**FlashCard.tsx** (className):
```tsx
<div
  className={`flashcard ${isFlipped ? "flipped" : ""} ${
    direction === 'next' ? 'slide-in-right' :
    direction === 'prev' ? 'slide-in-left' : ''
  }`}
>
```

**flashcard.css** (animations):
```css
@media (prefers-reduced-motion: no-preference) {
  .flashcard.slide-in-right {
    animation: slideInFromRight 300ms ease-out both;
  }
  .flashcard.slide-in-left {
    animation: slideInFromLeft 300ms ease-out both;
  }
}
```

---

## Demo Script

After implementation:

1. **Show before:** "Cards change instantly"
2. **Implement V3:** Make the changes
3. **Demo forward navigation:**
   - Click Next
   - "Card slides in from the right"
   - "Notice the fade effect"
4. **Demo backward navigation:**
   - Click Prev
   - "Card slides in from the left"
   - "Direction matches button"
5. **Show with flip:**
   - Flip card
   - Navigate
   - "Works on both sides"
6. **Show reduced motion:**
   - Enable in OS
   - "Instant transitions for accessibility"

---

## Completion Criteria

V3 is complete when:

✅ Next slides from right
✅ Prev slides from left
✅ Fade effect works
✅ 300ms duration feels smooth
✅ Works with flipped cards
✅ Respects `prefers-reduced-motion`
✅ 60fps performance
✅ No flicker or glitches
✅ TypeScript compiles
✅ All browsers work

**Estimated time:** 30-40 minutes

---

## Files Modified

**Modified:**
- ✅ `hooks/useFlashCardDeck.ts` - Add direction state, update callbacks, add useEffect
- ✅ `app/page.tsx` - Destructure direction, pass to FlashCard
- ✅ `components/FlashCard.tsx` - Add direction prop, apply animation classes
- ✅ `styles/flashcard.css` - Add keyframes and animation classes

**No new files created**

---

## Next Steps

After V3 is complete and verified:
- Proceed to V4 (Noise Texture) - optional refinement
- Or get user feedback before continuing
- Or skip V4 and create Big Picture summary
