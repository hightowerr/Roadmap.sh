# V5 Implementation Plan: Shuffle & Reset

**Goal:** Randomize deck order and reset to start

**Demo:** Click Shuffle to randomize card order - cards appear in different sequence. Click Reset to go back to card 1 in original or shuffled order. Shuffle button shows pressed/active state when shuffle mode is on.

**Prerequisites:** V1, V2, V3, and V4 must be complete and working

---

## Acceptance Criteria

- [ ] Shuffle button toggles shuffle mode on/off
- [ ] Shuffle button shows pressed/active state when shuffle is on
- [ ] Fisher-Yates shuffle algorithm randomizes card order
- [ ] Cards appear in random order when shuffle is active
- [ ] Reset button returns to card 1 (first in current order)
- [ ] Reset button works in both normal and shuffled modes
- [ ] Clicking shuffle again generates new random order
- [ ] Progress bar updates correctly in shuffle mode
- [ ] Navigation boundaries work in shuffle mode
- [ ] Card flip resets on navigation in shuffle mode
- [ ] Shuffle state persists during session (not across refresh yet - that's V6)
- [ ] All 22 cards still accessible in shuffle mode
- [ ] No console errors
- [ ] TypeScript compiles successfully

---

## Step-by-Step Implementation

### Step 1: Add Shuffle State to Hook

**File:** `hooks/useFlashCardDeck.ts`

**Action:** Add shuffle state and logic to existing hook

**Content:**
```typescript
'use client';

import { useState } from 'react';
import { flashcards, FlashCard } from '@/data/javascript-questions';

export function useFlashCardDeck() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [shuffledIndices, setShuffledIndices] = useState<number[]>([]);

  const totalCards = flashcards.length;

  // Fisher-Yates shuffle algorithm
  const shuffleArray = (array: number[]): number[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Get current card (respects shuffle mode)
  const getCurrentCard = (): FlashCard => {
    if (isShuffled && shuffledIndices.length > 0) {
      const shuffledIndex = shuffledIndices[currentIndex];
      return flashcards[shuffledIndex];
    }
    return flashcards[currentIndex];
  };

  const currentCard = getCurrentCard();

  // Navigation methods
  const nextCard = () => {
    if (currentIndex < totalCards - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  // Flip method
  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  // Shuffle toggle
  const toggleShuffle = () => {
    if (!isShuffled) {
      // Turn shuffle ON - generate new random order
      const indices = Array.from({ length: totalCards }, (_, i) => i);
      const shuffled = shuffleArray(indices);
      setShuffledIndices(shuffled);
      setIsShuffled(true);
      setCurrentIndex(0); // Reset to first card in shuffled order
      setIsFlipped(false);
    } else {
      // Turn shuffle OFF - return to normal order
      setIsShuffled(false);
      setShuffledIndices([]);
      setCurrentIndex(0); // Reset to first card in normal order
      setIsFlipped(false);
    }
  };

  // Reset deck
  const resetDeck = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    // Keep shuffle state - just go back to first card
  };

  // Boundary flags
  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < totalCards - 1;

  // Progress info
  const progress = {
    current: currentIndex + 1,
    total: totalCards,
    percentage: ((currentIndex + 1) / totalCards) * 100
  };

  return {
    // State
    currentCard,
    currentIndex,
    isFlipped,
    isShuffled,

    // Methods
    nextCard,
    prevCard,
    flipCard,
    toggleShuffle,
    resetDeck,

    // Flags
    canGoPrev,
    canGoNext,

    // Progress
    progress
  };
}
```

**Key additions:**
- ✅ `isShuffled` state - tracks shuffle mode
- ✅ `shuffledIndices` state - array of randomized indices
- ✅ `shuffleArray()` - Fisher-Yates shuffle algorithm
- ✅ `getCurrentCard()` - respects shuffle mode
- ✅ `toggleShuffle()` - toggles shuffle on/off, generates new order
- ✅ `resetDeck()` - returns to card 1, preserves shuffle state

**Verify:** TypeScript compiles, no errors

---

### Step 2: Update NavigationControls Component

**File:** `components/NavigationControls.tsx`

**Action:** Add Shuffle and Reset buttons

**Content:**
```typescript
'use client';

import { Button } from 'react95';

interface NavigationControlsProps {
  onPrev: () => void;
  onNext: () => void;
  onShuffle: () => void;
  onReset: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
  isShuffled: boolean;
}

export default function NavigationControls({
  onPrev,
  onNext,
  onShuffle,
  onReset,
  canGoPrev,
  canGoNext,
  isShuffled
}: NavigationControlsProps) {
  return (
    <div className="navigation-controls">
      <div className="nav-primary">
        <Button
          onClick={onPrev}
          disabled={!canGoPrev}
          aria-label="Previous flashcard"
        >
          ‹ Prev
        </Button>

        <Button
          onClick={onNext}
          disabled={!canGoNext}
          aria-label="Next flashcard"
        >
          Next ›
        </Button>
      </div>

      <div className="nav-secondary">
        <Button
          onClick={onShuffle}
          active={isShuffled}
          aria-label={isShuffled ? "Shuffle is on. Click to turn off." : "Shuffle deck"}
          aria-pressed={isShuffled}
        >
          🔀 Shuffle
        </Button>

        <Button
          onClick={onReset}
          aria-label="Reset to first card"
        >
          ↻ Reset
        </Button>
      </div>
    </div>
  );
}
```

**Key changes:**
- ✅ Added `onShuffle` and `onReset` props
- ✅ Added `isShuffled` prop
- ✅ Created two button groups (primary/secondary)
- ✅ Shuffle button has `active={isShuffled}` for pressed state
- ✅ Shuffle button shows pressed state when shuffle is on
- ✅ ARIA labels and pressed state for accessibility

**Verify:** TypeScript compiles, React95 Button supports `active` prop

---

### Step 3: Update Navigation Styles

**File:** `styles/navigation.css`

**Action:** Add styles for two-row layout and active states

**Content:**
```css
.navigation-controls {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  align-items: center;
  margin-top: var(--space-md);
  width: 100%;
}

.nav-primary,
.nav-secondary {
  display: flex;
  gap: var(--space-sm);
  justify-content: center;
}

.navigation-controls button {
  font-family: var(--font-system);
  font-size: var(--font-size-button);
  padding: var(--button-padding);
  min-width: 80px;
}

/* Disabled state styling */
.navigation-controls button:disabled {
  color: var(--win98-dark-gray) !important;
  cursor: not-allowed;
}

/* Hover effect on enabled buttons */
.navigation-controls button:not(:disabled):hover {
  filter: brightness(1.05);
  transition: filter 100ms;
}

/* Active/pressed effect (clicking) */
.navigation-controls button:not(:disabled):active {
  box-shadow: inset 2px 2px 3px rgba(0, 0, 0, 0.3);
  transform: translateY(1px);
}

/* Shuffle pressed/active state (toggled on) */
.navigation-controls button[aria-pressed="true"] {
  background: var(--win98-dark-gray) !important;
  box-shadow: inset 2px 2px 3px rgba(0, 0, 0, 0.5) !important;
  border-style: inset !important;
}

/* Focus indicator */
.navigation-controls button:focus-visible {
  outline: 1px dotted var(--win98-black);
  outline-offset: -4px;
}

/* Responsive - adjust layout on mobile */
@media (max-width: 768px) {
  .nav-primary,
  .nav-secondary {
    gap: var(--space-xs);
  }
}

@media (max-width: 480px) {
  .navigation-controls {
    width: 100%;
  }

  .nav-primary,
  .nav-secondary {
    width: 100%;
  }

  .navigation-controls button {
    flex: 1;
    min-width: 60px;
    font-size: 10px;
  }
}
```

**Key additions:**
- ✅ Two-row flexbox layout (primary and secondary groups)
- ✅ `aria-pressed="true"` styling for active shuffle button
- ✅ Inset shadow and darker background for pressed state
- ✅ Responsive adjustments for mobile
- ✅ Maintains 8px gap between buttons

**Verify:** No CSS syntax errors

---

### Step 4: Update Main Page with New Buttons

**File:** `app/page.tsx`

**Action:** Wire up shuffle and reset methods

**Content:**
```typescript
'use client';

import { useEffect } from 'react';
import { Window, WindowHeader, WindowContent } from 'react95';
import FlashCard from '@/components/FlashCard';
import NavigationControls from '@/components/NavigationControls';
import ProgressBar from '@/components/ProgressBar';
import { useFlashCardDeck } from '@/hooks/useFlashCardDeck';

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
    progress
  } = useFlashCardDeck();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;

      switch (e.key) {
        case 'ArrowRight':
          if (canGoNext) nextCard();
          break;
        case 'ArrowLeft':
          if (canGoPrev) prevCard();
          break;
        case 's':
        case 'S':
          toggleShuffle();
          break;
        case 'r':
        case 'R':
          resetDeck();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextCard, prevCard, toggleShuffle, resetDeck, canGoPrev, canGoNext]);

  return (
    <main className="app-container">
      <Window className="main-window">
        <WindowHeader className="app-header">
          <span>JavaScript Flashcards</span>
        </WindowHeader>
        <WindowContent className="app-content">
          <FlashCard
            card={currentCard}
            isFlipped={isFlipped}
            onFlip={flipCard}
          />

          <ProgressBar
            current={progress.current}
            total={progress.total}
            percentage={progress.percentage}
          />

          <NavigationControls
            onPrev={prevCard}
            onNext={nextCard}
            onShuffle={toggleShuffle}
            onReset={resetDeck}
            canGoPrev={canGoPrev}
            canGoNext={canGoNext}
            isShuffled={isShuffled}
          />
        </WindowContent>
      </Window>
    </main>
  );
}
```

**Key changes:**
- ✅ Destructure `isShuffled`, `toggleShuffle`, `resetDeck` from hook
- ✅ Pass new props to NavigationControls
- ✅ Added keyboard shortcuts: 'S' for shuffle, 'R' for reset
- ✅ Updated useEffect dependencies

**Verify:** TypeScript compiles, no errors

---

### Step 5: Test Shuffle Functionality

**Commands:**
```bash
npm run dev
```

**Open:** `http://localhost:3000`

**Manual Test:**
1. Page loads showing card 1 (e.g., "What is a closure?")
2. Note the question text
3. Click Shuffle button
4. Shuffle button appears pressed/active (darker, inset)
5. Card changes (likely different question now at position 1)
6. Click Next several times
7. Cards appear in random order (not sequential)

**Expected behavior:**
- ✅ Shuffle button looks pressed when active
- ✅ Cards appear in randomized order
- ✅ All cards are still accessible
- ✅ No console errors

---

### Step 6: Test Shuffle Toggle

**Test Steps:**
1. Start with shuffle OFF (normal order)
2. Note card 1 question
3. Click Shuffle → shuffle ON
4. Card changes to random position 1
5. Click Shuffle again → shuffle OFF
6. Should return to original card 1
7. Verify button no longer appears pressed

**Expected:**
- ✅ Toggling shuffle regenerates random order
- ✅ Turning shuffle off returns to normal order
- ✅ Button visual state matches shuffle state
- ✅ Always resets to card 1 on toggle

---

### Step 7: Test Reset Functionality

**Test in normal mode:**
1. Navigate to card 10
2. Click Reset
3. Should return to card 1
4. Progress shows "Card 1 of 22"

**Test in shuffle mode:**
1. Click Shuffle
2. Navigate to card 10 (random card at position 10)
3. Click Reset
4. Should return to card 1 in shuffled order
5. Shuffle button still appears pressed
6. Progress shows "Card 1 of 22"

**Expected:**
- ✅ Reset goes to index 0 in current order
- ✅ Reset doesn't toggle shuffle off
- ✅ Progress updates correctly
- ✅ Card flips to question side

---

### Step 8: Test Fisher-Yates Shuffle Algorithm

**Verify randomness:**

Click shuffle multiple times and observe:
- Different card appears at position 1 each time
- Order is different each shuffle
- All cards eventually appear (check by going through full deck)

**Test in console:**
```javascript
// Check shuffle algorithm
const testShuffle = (arr) => {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Test 5 times
for (let i = 0; i < 5; i++) {
  console.log('Shuffle', i + 1, ':', testShuffle([0,1,2,3,4]));
}
// Should show different orders
```

**Expected:**
- ✅ True randomization (Fisher-Yates is proven)
- ✅ Each card appears exactly once in shuffled deck
- ✅ Different order on each shuffle

---

### Step 9: Test Navigation in Shuffle Mode

**Test Steps:**
1. Click Shuffle
2. Navigate forward through 10 cards
3. Verify each card is different
4. Navigate backward
5. Verify same cards appear in reverse order
6. Verify Previous/Next boundaries still work

**Expected:**
- ✅ Navigation works normally in shuffle mode
- ✅ Boundary detection works (first/last disabled)
- ✅ Progress bar updates correctly
- ✅ Card sequence is consistent (same order until reshuffled)

---

### Step 10: Test Progress Bar in Shuffle Mode

**Test Steps:**
1. Click Shuffle
2. Verify progress shows "Card 1 of 22"
3. Click Next 10 times
4. Verify progress shows "Card 11 of 22" and bar is ~50%
5. Navigate to card 22
6. Verify progress shows "Card 22 of 22" and bar is 100%

**Expected:**
- ✅ Progress counts position, not card ID
- ✅ Progress works identically in shuffle vs normal mode
- ✅ Bar percentage is accurate
- ✅ Label updates correctly

---

### Step 11: Test Keyboard Shortcuts

**Test 'S' key:**
1. Press 'S' key
2. Shuffle should toggle on
3. Press 'S' again
4. Shuffle should toggle off

**Test 'R' key:**
1. Navigate to card 10
2. Press 'R' key
3. Should return to card 1

**Expected:**
- ✅ 'S' key toggles shuffle
- ✅ 'R' key resets to card 1
- ✅ Keyboard shortcuts work with button clicks
- ✅ No conflicts with other shortcuts

---

### Step 12: Test Edge Cases

**Test 1: Shuffle at last card**
- Navigate to card 22
- Click Shuffle
- Should reset to card 1 in new random order

**Test 2: Reset after flipping**
- Navigate to card 5
- Flip to answer side
- Click Reset
- Should return to card 1, question side

**Test 3: Rapid shuffle toggling**
- Click Shuffle 5 times rapidly
- Each time should generate new random order
- No errors in console

**Test 4: All cards accessible in shuffle**
- Click Shuffle
- Navigate through all 22 cards
- Verify all unique cards appear (no duplicates, no missing)

**Expected:**
- ✅ Edge cases handled gracefully
- ✅ No errors or glitches
- ✅ State updates consistently

---

### Step 13: Test Visual States

**Shuffle button visual check:**

**When shuffle is OFF:**
- [ ] Button appears normal (raised)
- [ ] No inset shadow
- [ ] Standard background color

**When shuffle is ON:**
- [ ] Button appears pressed (inset)
- [ ] Darker background
- [ ] Inset shadow visible
- [ ] Border style changes

**Hover states:**
- [ ] Buttons brighten on hover (when enabled)
- [ ] Disabled buttons don't respond to hover

**Active states (clicking):**
- [ ] Buttons depress slightly on click
- [ ] Returns to normal on release (unless toggled like Shuffle)

---

### Step 14: Test Mobile Responsive Behavior

**Test on mobile viewport:**

Chrome DevTools → Toggle device toolbar → iPhone/Android

**Check:**
- [ ] Four buttons fit in two rows
- [ ] Buttons are tappable (not too small)
- [ ] Shuffle and Reset in second row
- [ ] Pressed state visible on mobile
- [ ] Touch tap works for all buttons

**Mobile-specific test:**
1. Tap Shuffle on mobile
2. Verify pressed state visible
3. Navigate through cards
4. Tap Reset
5. Verify returns to card 1

---

### Step 15: Verify TypeScript Types

**Command:**
```bash
npm run build
```

**Expected:**
- ✓ No TypeScript errors
- ✓ Hook return types include isShuffled, toggleShuffle, resetDeck
- ✓ NavigationControls props match usage
- ✓ shuffledIndices is number[]
- ✓ Build succeeds

**Common type issues:**
```typescript
// Ensure shuffledIndices is typed as number[]
const [shuffledIndices, setShuffledIndices] = useState<number[]>([]);

// Ensure shuffleArray is typed correctly
const shuffleArray = (array: number[]): number[] => {
  // ...
};
```

---

### Step 16: Accessibility Testing

**Screen reader test (optional):**
1. Enable screen reader
2. Tab to Shuffle button
3. Should announce: "Shuffle deck, button" (when off)
4. Or: "Shuffle is on. Click to turn off., button, pressed" (when on)

**Keyboard navigation:**
- [ ] Tab order: Card → Prev → Next → Shuffle → Reset
- [ ] Space/Enter activate all buttons
- [ ] 'S' key toggles shuffle
- [ ] 'R' key resets deck
- [ ] Focus indicators visible

**ARIA attributes check:**
```typescript
// Shuffle button should have:
aria-label={isShuffled ? "Shuffle is on. Click to turn off." : "Shuffle deck"}
aria-pressed={isShuffled}

// Reset button should have:
aria-label="Reset to first card"
```

---

### Step 17: Cross-Browser Testing

**Test in:**

| Browser | Desktop | Mobile |
|---------|---------|--------|
| Chrome | ✓ | ✓ |
| Firefox | ✓ | ✓ |
| Safari | ✓ | ✓ (iOS) |
| Edge | ✓ | - |

**Key checks:**
- Shuffle button pressed state renders correctly
- Random order is truly random
- Navigation works in shuffle mode
- Reset button works
- No console errors
- All buttons clickable/tappable

---

## Testing Checklist

### Functional Tests
- [ ] Shuffle button toggles shuffle mode on/off
- [ ] Fisher-Yates algorithm randomizes correctly
- [ ] Cards appear in random order when shuffled
- [ ] Toggling shuffle generates new random order
- [ ] Reset button returns to card 1
- [ ] Reset preserves shuffle state
- [ ] All 22 cards accessible in shuffle mode
- [ ] No duplicate or missing cards in shuffle
- [ ] Keyboard shortcuts work ('S' and 'R')

### Visual Tests
- [ ] Shuffle button shows pressed state when active
- [ ] Pressed state: darker background, inset shadow
- [ ] Two-row button layout (Prev/Next, Shuffle/Reset)
- [ ] 8px gap between buttons
- [ ] Hover effects work
- [ ] Active/pressed effects work
- [ ] Focus indicators visible

### Integration Tests
- [ ] Navigation works in shuffle mode
- [ ] Progress bar updates in shuffle mode
- [ ] Boundary detection works in shuffle
- [ ] Card flip resets on navigation in shuffle
- [ ] Shuffle works with all other features (flip, progress, nav)

### Accessibility Tests
- [ ] ARIA pressed state on shuffle button
- [ ] ARIA labels descriptive
- [ ] Screen reader announces shuffle state
- [ ] Keyboard shortcuts don't conflict
- [ ] Tab order logical

### Mobile Tests
- [ ] Four buttons fit in layout
- [ ] Buttons tappable on mobile
- [ ] Pressed state visible on mobile
- [ ] Two-row layout works on small screens
- [ ] No overflow issues

---

## Troubleshooting

### Issue: Shuffle button doesn't look pressed
**Debug:**
```typescript
// Check if active prop is passed
console.log('isShuffled:', isShuffled);

// Check if aria-pressed is applied
// Inspect button in DevTools
```

**Solution:** Ensure React95 Button supports `active` prop, or use `aria-pressed` styling

---

### Issue: Same order after shuffle
**Cause:** Shuffle algorithm not truly random or not being called

**Debug:**
```typescript
const toggleShuffle = () => {
  if (!isShuffled) {
    const indices = Array.from({ length: totalCards }, (_, i) => i);
    console.log('Original:', indices);
    const shuffled = shuffleArray(indices);
    console.log('Shuffled:', shuffled);
    setShuffledIndices(shuffled);
    setIsShuffled(true);
  }
};
```

**Solution:** Verify shuffleArray is called and produces different order

---

### Issue: Cards appear to skip or duplicate in shuffle
**Cause:** Index mapping error

**Debug:**
```typescript
const getCurrentCard = (): FlashCard => {
  console.log('isShuffled:', isShuffled);
  console.log('currentIndex:', currentIndex);
  if (isShuffled && shuffledIndices.length > 0) {
    const shuffledIndex = shuffledIndices[currentIndex];
    console.log('shuffledIndex:', shuffledIndex);
    console.log('Card:', flashcards[shuffledIndex].question);
    return flashcards[shuffledIndex];
  }
  return flashcards[currentIndex];
};
```

**Solution:** Ensure shuffledIndices[currentIndex] is used correctly

---

### Issue: Reset doesn't work in shuffle mode
**Cause:** Reset might be clearing shuffle state

**Solution:**
```typescript
const resetDeck = () => {
  setCurrentIndex(0);
  setIsFlipped(false);
  // Don't touch isShuffled or shuffledIndices
};
```

---

### Issue: Keyboard shortcuts interfere
**Cause:** 'S' or 'R' trigger when typing

**Solution:** Already handled - check for HTMLInputElement:
```typescript
if (e.target instanceof HTMLInputElement) return;
```

---

### Issue: Button layout breaks on mobile
**Solution:**
```css
@media (max-width: 480px) {
  .navigation-controls {
    width: 100%;
  }

  .nav-primary,
  .nav-secondary {
    flex-wrap: wrap; /* Allow wrapping if needed */
  }
}
```

---

## Completion Criteria

V5 is complete when:

✅ **All acceptance criteria met**
✅ **Shuffle button toggles shuffle mode**
✅ **Shuffle button shows pressed state when active**
✅ **Fisher-Yates shuffle randomizes correctly**
✅ **Reset button returns to card 1**
✅ **All 22 cards accessible in shuffle mode**
✅ **Navigation and progress work in shuffle**
✅ **Keyboard shortcuts work ('S' and 'R')**
✅ **Mobile responsive with two-row layout**
✅ **No TypeScript errors**
✅ **All tests pass**

---

## Files Modified

**Modified Files:**
- ✅ `hooks/useFlashCardDeck.ts` - Added shuffle state, algorithm, methods
- ✅ `components/NavigationControls.tsx` - Added Shuffle and Reset buttons
- ✅ `styles/navigation.css` - Two-row layout, pressed state styling
- ✅ `app/page.tsx` - Wire shuffle/reset methods, add keyboard shortcuts

**No new files created** - V5 only modifies existing files

---

## Demo Script

After V5 is complete, demo shuffle and reset:

1. **Show normal mode:** "We start in normal order - card 1, 2, 3..."
2. **Click Shuffle:** "Watch the Shuffle button - it becomes pressed. Now cards are randomized"
3. **Navigate in shuffle:** "Card 1 might be 'What is the DOM?', card 2 might be 'What is a closure?'"
4. **Show pressed state:** "Notice the Shuffle button looks pressed - it's in shuffle mode"
5. **Click Reset:** "Reset takes us back to card 1 in the current order - shuffle stays on"
6. **Toggle shuffle off:** "Click Shuffle again - button releases, back to normal order"
7. **Keyboard shortcuts:** "You can press 'S' to shuffle, 'R' to reset"
8. **Show randomness:** "Each time we shuffle, we get a completely new random order"

---

## Next Steps

After V5 is complete and verified:
- **V6:** Add localStorage persistence (save progress, shuffle state, flip state across page refresh)

---

## Notes

**Design decisions:**
- Fisher-Yates shuffle: Industry-standard, proven unbiased randomization
- Pressed state on Shuffle: Clear visual feedback of current mode
- Reset preserves shuffle: User might want to restart in shuffle mode
- Two-row layout: Groups primary (nav) and secondary (shuffle/reset) actions
- Keyboard shortcuts: Power user feature ('S' for shuffle, 'R' for reset)

**Why Fisher-Yates:**
- Unbiased: Each permutation equally likely
- Efficient: O(n) time complexity
- Standard: Well-known, battle-tested algorithm
- In-place: Minimal memory usage

**Shuffle algorithm visualization:**
```javascript
// Original: [0, 1, 2, 3, 4]
// i=4: swap 4 with random(0-4), e.g., 1 → [0, 4, 2, 3, 1]
// i=3: swap 3 with random(0-3), e.g., 0 → [3, 4, 2, 0, 1]
// i=2: swap 2 with random(0-2), e.g., 2 → [3, 4, 2, 0, 1]
// i=1: swap 1 with random(0-1), e.g., 0 → [4, 3, 2, 0, 1]
// Result: [4, 3, 2, 0, 1] - random permutation
```

**State management:**
- `isShuffled`: Boolean flag (mode indicator)
- `shuffledIndices`: Array mapping position → card index
- Example: shuffledIndices[0] = 15 means "show card 15 at position 0"

**Toggle behavior:**
- OFF → ON: Generate new random order, reset to position 0
- ON → OFF: Clear shuffle, reset to position 0 in normal order
- Each toggle ON generates fresh randomization
