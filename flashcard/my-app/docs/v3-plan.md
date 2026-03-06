# V3 Implementation Plan: Navigation

**Goal:** Previous/Next buttons cycle through deck

**Demo:** Click Next to advance through cards. Previous button goes back. Buttons disabled at boundaries (first/last card). Flipped cards auto-reset on navigation.

**Prerequisites:** V1 and V2 must be complete and working

---

## Acceptance Criteria

- [ ] Previous button navigates to previous card
- [ ] Next button navigates to next card
- [ ] Previous disabled on first card (index 0)
- [ ] Next disabled on last card (index 21)
- [ ] Card auto-flips back to question side on navigation
- [ ] NavigationControls component uses React95 Buttons
- [ ] useFlashCardDeck hook manages all state
- [ ] Current card updates smoothly
- [ ] No console errors during navigation
- [ ] Keyboard shortcuts work (arrow keys optional)
- [ ] TypeScript types are correct
- [ ] All 22 cards are accessible via navigation

---

## Step-by-Step Implementation

### Step 1: Create useFlashCardDeck Hook

**File:** `hooks/useFlashCardDeck.ts`

**Action:** Create new file with flashcard state management hook

**Content:**
```typescript
'use client';

import { useState } from 'react';
import { flashcards, FlashCard } from '@/data/javascript-questions';

export function useFlashCardDeck() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Get current card
  const currentCard = flashcards[currentIndex];
  const totalCards = flashcards.length;

  // Navigation methods
  const nextCard = () => {
    if (currentIndex < totalCards - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false); // Reset to question side
    }
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false); // Reset to question side
    }
  };

  // Flip method
  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  // Boundary flags
  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < totalCards - 1;

  // Progress info
  const progress = {
    current: currentIndex + 1, // 1-indexed for display
    total: totalCards,
    percentage: ((currentIndex + 1) / totalCards) * 100
  };

  return {
    // State
    currentCard,
    currentIndex,
    isFlipped,

    // Methods
    nextCard,
    prevCard,
    flipCard,

    // Flags
    canGoPrev,
    canGoNext,

    // Progress
    progress
  };
}
```

**Key points:**
- ✅ Manages `currentIndex` and `isFlipped` state
- ✅ `nextCard()` increments index and resets flip
- ✅ `prevCard()` decrements index and resets flip
- ✅ Boundary checks prevent going out of range
- ✅ Returns current card, methods, and flags
- ✅ Progress calculation for future use (V4)

**Verify:** TypeScript compiles with no errors

---

### Step 2: Create NavigationControls Component

**File:** `components/NavigationControls.tsx`

**Action:** Create new file with React95 button controls

**Content:**
```typescript
'use client';

import { Button } from 'react95';

interface NavigationControlsProps {
  onPrev: () => void;
  onNext: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
}

export default function NavigationControls({
  onPrev,
  onNext,
  canGoPrev,
  canGoNext
}: NavigationControlsProps) {
  return (
    <div className="navigation-controls">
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
  );
}
```

**Key points:**
- ✅ Uses React95 Button component
- ✅ Props: navigation methods and boundary flags
- ✅ Disabled states based on canGoPrev/canGoNext
- ✅ ARIA labels for accessibility
- ✅ Unicode arrows for visual direction (‹ ›)

**Verify:** TypeScript compiles, React95 Button imports correctly

---

### Step 3: Add NavigationControls Styles

**File:** `styles/navigation.css`

**Action:** Create new file for navigation styles

**Content:**
```css
.navigation-controls {
  display: flex;
  gap: var(--space-sm);
  justify-content: center;
  align-items: center;
  margin-top: var(--space-md);
  width: 100%;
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

/* Active/pressed effect */
.navigation-controls button:not(:disabled):active {
  box-shadow: inset 2px 2px 3px rgba(0, 0, 0, 0.3);
  transform: translateY(1px);
}

/* Focus indicator */
.navigation-controls button:focus-visible {
  outline: 1px dotted var(--win98-black);
  outline-offset: -4px;
}

/* Responsive - stack vertically on small screens */
@media (max-width: 480px) {
  .navigation-controls {
    flex-direction: row; /* Keep horizontal even on mobile */
    gap: var(--space-xs);
  }

  .navigation-controls button {
    flex: 1;
    min-width: 60px;
  }
}
```

**Key additions:**
- ✅ Flexbox layout with 8px gap
- ✅ Disabled state styling (gray text, no-drop cursor)
- ✅ Hover and active effects for feedback
- ✅ Focus indicators for accessibility
- ✅ Responsive layout for mobile

---

### Step 4: Update FlashCard Component to Accept Props

**File:** `components/FlashCard.tsx`

**Action:** Modify to accept isFlipped and onFlip as props (controlled component)

**Content:**
```typescript
'use client';

import { Window, WindowHeader, WindowContent } from 'react95';
import { FlashCard as FlashCardType } from '@/data/javascript-questions';

interface FlashCardProps {
  card: FlashCardType;
  isFlipped: boolean;
  onFlip: () => void;
}

export default function FlashCard({ card, isFlipped, onFlip }: FlashCardProps) {
  return (
    <div
      className="flashcard-container"
      onClick={onFlip}
      role="button"
      tabIndex={0}
      aria-label={`Flashcard ${card.id}. ${isFlipped ? 'Showing answer' : 'Showing question'}. Click to flip.`}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          onFlip();
        }
      }}
    >
      <div className={`flashcard ${isFlipped ? 'flipped' : ''}`}>
        {/* Front - Question */}
        <div className="flashcard-face flashcard-front">
          <Window className="flashcard-window">
            <WindowHeader className="question-header">
              <span>Question</span>
            </WindowHeader>
            <WindowContent>
              <div className="card-content">
                <p>{card.question}</p>
              </div>
            </WindowContent>
          </Window>
        </div>

        {/* Back - Answer */}
        <div className="flashcard-face flashcard-back">
          <Window className="flashcard-window">
            <WindowHeader className="answer-header">
              <span>Answer</span>
            </WindowHeader>
            <WindowContent>
              <div className="card-content">
                <p>{card.answer}</p>
              </div>
            </WindowContent>
          </Window>
        </div>
      </div>
    </div>
  );
}
```

**Key changes:**
- ✅ Removed internal `useState` (now controlled by parent)
- ✅ Added `isFlipped` prop
- ✅ Added `onFlip` prop
- ✅ Updated ARIA label to include card ID
- ✅ Click and keyboard handlers call `onFlip()`

**Rationale:** Making FlashCard a controlled component allows the parent (via hook) to manage flip state and reset it on navigation.

**Verify:** TypeScript compiles, component still works

---

### Step 5: Update Layout to Import Navigation Styles

**File:** `app/layout.tsx`

**Action:** Add navigation.css import

**Content:**
```typescript
import type { Metadata } from 'next';
import { ThemeProvider } from 'react95';
import original from 'react95/dist/themes/original';
import 'react95/dist/styles.css';
import './globals.css';
import '@/styles/flashcard.css';
import '@/styles/app.css';
import '@/styles/navigation.css'; // ← Add this line

export const metadata: Metadata = {
  title: 'JavaScript Flashcards',
  description: 'Learn JavaScript with nostalgic Windows 98 flashcards',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider theme={original}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

**Verify:** No import errors

---

### Step 6: Update Main Page to Use Hook and Navigation

**File:** `app/page.tsx`

**Action:** Replace entire file to use hook and navigation

**Content:**
```typescript
'use client';

import { Window, WindowHeader, WindowContent } from 'react95';
import FlashCard from '@/components/FlashCard';
import NavigationControls from '@/components/NavigationControls';
import { useFlashCardDeck } from '@/hooks/useFlashCardDeck';

export default function Home() {
  const {
    currentCard,
    isFlipped,
    flipCard,
    nextCard,
    prevCard,
    canGoPrev,
    canGoNext
  } = useFlashCardDeck();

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

          <NavigationControls
            onPrev={prevCard}
            onNext={nextCard}
            canGoPrev={canGoPrev}
            canGoNext={canGoNext}
          />
        </WindowContent>
      </Window>
    </main>
  );
}
```

**Key changes:**
- ✅ Removed hardcoded `flashcards[0]`
- ✅ Added `useFlashCardDeck()` hook
- ✅ Pass hook values to FlashCard component
- ✅ Added NavigationControls component
- ✅ Wire navigation methods to buttons

**Verify:** TypeScript compiles, no errors

---

### Step 7: Test Basic Navigation

**Commands:**
```bash
npm run dev
```

**Open:** `http://localhost:3000`

**Manual Test:**
1. Page loads showing first card (Question: "What is a closure?")
2. Previous button is disabled (grayed out)
3. Click Next button
4. Card changes to second question
5. Both buttons are now enabled
6. Click Next 20 more times to reach last card
7. Next button becomes disabled
8. Click Previous to go back

**Expected behavior:**
- ✅ Cards change smoothly
- ✅ Previous disabled on first card
- ✅ Next disabled on last card (card 22)
- ✅ No console errors

---

### Step 8: Test Flip Reset on Navigation

**Test Steps:**
1. Load page (card 1, question side)
2. Click card to flip to answer
3. Verify answer is showing (green titlebar)
4. Click Next button
5. Verify card 2 shows question side (not answer)

**Expected:**
- ✅ Navigating to new card resets to question side
- ✅ No glitches during transition
- ✅ Answer doesn't flash briefly

---

### Step 9: Test Boundary Conditions

**Test 1: First card**
- Navigate to first card (use Prev until disabled)
- Verify Previous button is disabled
- Verify can't go before card 1
- Click Previous (disabled) - should do nothing

**Test 2: Last card**
- Navigate to last card (click Next 21 times)
- Verify Next button is disabled
- Verify showing card 22 ("What are modules?")
- Click Next (disabled) - should do nothing

**Test 3: Mid-deck**
- Navigate to card 10-12 (middle of deck)
- Verify both buttons are enabled
- Verify can navigate both directions

**Expected:**
- ✅ Boundary checks work perfectly
- ✅ No out-of-bounds errors
- ✅ Disabled buttons don't respond to clicks

---

### Step 10: Add Keyboard Shortcuts (Optional Enhancement)

**File:** `app/page.tsx`

**Action:** Add keyboard event listener for arrow keys

**Enhanced Content:**
```typescript
'use client';

import { useEffect } from 'react';
import { Window, WindowHeader, WindowContent } from 'react95';
import FlashCard from '@/components/FlashCard';
import NavigationControls from '@/components/NavigationControls';
import { useFlashCardDeck } from '@/hooks/useFlashCardDeck';

export default function Home() {
  const {
    currentCard,
    isFlipped,
    flipCard,
    nextCard,
    prevCard,
    canGoPrev,
    canGoNext
  } = useFlashCardDeck();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (e.target instanceof HTMLInputElement) return;

      switch (e.key) {
        case 'ArrowRight':
          if (canGoNext) nextCard();
          break;
        case 'ArrowLeft':
          if (canGoPrev) prevCard();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextCard, prevCard, canGoPrev, canGoNext]);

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

          <NavigationControls
            onPrev={prevCard}
            onNext={nextCard}
            canGoPrev={canGoPrev}
            canGoNext={canGoNext}
          />
        </WindowContent>
      </Window>
    </main>
  );
}
```

**Test keyboard shortcuts:**
- Press Right Arrow → Next card
- Press Left Arrow → Previous card
- Arrows respect boundary conditions

**Note:** This is optional but greatly improves UX.

---

### Step 11: Test Rapid Navigation

**Test rapid clicking:**
1. Click Next button rapidly 10 times
2. Verify cards advance properly
3. Verify no cards are skipped
4. Verify no visual glitches

**Test rapid keyboard:**
1. Hold Right Arrow key
2. Cards should advance rapidly
3. Should stop at last card
4. No errors in console

**Expected:**
- ✅ State updates handle rapid input
- ✅ No race conditions
- ✅ Boundary checks still work

---

### Step 12: Test Card Content Display

**Verify all cards display correctly:**

Navigate through all 22 cards and check:
- [ ] Card 1: "What is a closure?" displays
- [ ] Card 5: "What is a Promise?" displays
- [ ] Card 10: "What is the spread operator?" displays
- [ ] Card 22: "What are modules?" displays

**Check for:**
- Text fits in card
- No overflow issues
- All questions are unique
- All answers are present

---

### Step 13: Verify TypeScript Types

**Command:**
```bash
npm run build
```

**Expected:**
- ✓ No TypeScript errors
- ✓ Hook types are correct
- ✓ Component prop types are correct
- ✓ Event handler types are correct
- ✓ Build succeeds

**Common type issues to check:**
- `useFlashCardDeck` return type is inferred correctly
- `NavigationControlsProps` interface matches usage
- `FlashCardProps` interface matches usage

---

### Step 14: Accessibility Testing

**Keyboard navigation test:**
1. Tab through page
2. Should focus: Card → Prev button → Next button
3. Space/Enter on buttons should trigger navigation
4. Arrow keys should navigate (if implemented)

**Screen reader test (optional):**
1. Enable screen reader
2. Navigate to Prev button
3. Should announce: "Previous flashcard, button, disabled" (on first card)
4. Navigate to Next button
5. Should announce: "Next flashcard, button"

**Focus indicators:**
- [ ] Card has visible focus outline
- [ ] Buttons have visible focus outline
- [ ] Focus order is logical

---

### Step 15: Visual Polish Check

**Visual consistency:**
- [ ] NavigationControls align center below card
- [ ] Buttons have proper spacing (8px gap)
- [ ] Buttons match Win98 style (React95)
- [ ] Disabled buttons appear grayed out
- [ ] Hover effects work on enabled buttons
- [ ] Active/pressed effect visible on click

**Layout check:**
```
┌────────────────────────────────────────┐
│ JavaScript Flashcards         [_][□][×]│
├────────────────────────────────────────┤
│                                        │
│  ┌──────────────────────────────────┐ │
│  │ Question               [_][□][×] │ │
│  ├──────────────────────────────────┤ │
│  │                                  │ │
│  │  What is a closure in JS?       │ │
│  │                                  │ │
│  └──────────────────────────────────┘ │
│                                        │
│         [‹ Prev]    [Next ›]          │ ← Controls centered
│                                        │
└────────────────────────────────────────┘
```

---

### Step 16: Mobile Testing

**Test on mobile viewport:**

Chrome DevTools → Toggle device toolbar → iPhone/Android

**Check:**
- [ ] Navigation buttons fit horizontally
- [ ] Buttons are tappable (not too small)
- [ ] Gap between buttons is visible
- [ ] Cards navigate smoothly
- [ ] No layout overflow

**Mobile-specific test:**
1. Tap Next button 5 times
2. Tap Prev button 3 times
3. Verify smooth navigation
4. Check disabled states work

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
- Navigation works
- Buttons render correctly
- Disabled state appears
- Card content displays
- No console errors

---

## Testing Checklist

### Functional Tests
- [ ] Previous button navigates backward
- [ ] Next button navigates forward
- [ ] Previous disabled on card 1
- [ ] Next disabled on card 22
- [ ] Card resets to question side on navigation
- [ ] All 22 cards accessible
- [ ] Rapid navigation works smoothly
- [ ] Keyboard shortcuts work (if implemented)

### Visual Tests
- [ ] NavigationControls centered below card
- [ ] Buttons use React95 styling
- [ ] 8px gap between buttons
- [ ] Disabled buttons appear grayed
- [ ] Hover effect on enabled buttons
- [ ] Active/pressed effect on click
- [ ] Focus indicators visible

### Accessibility Tests
- [ ] Tab order is logical
- [ ] Space/Enter activate buttons
- [ ] ARIA labels present
- [ ] Disabled buttons announce as disabled
- [ ] Focus indicators visible

### Mobile Tests
- [ ] Buttons fit horizontally
- [ ] Touch tap works
- [ ] No layout overflow
- [ ] Buttons are tappable size

### Integration Tests
- [ ] Hook state persists correctly
- [ ] FlashCard receives correct props
- [ ] Navigation doesn't break flip
- [ ] TypeScript compiles with no errors
- [ ] No console warnings/errors

---

## Troubleshooting

### Issue: Previous button not disabled on first card
**Debug:**
```typescript
// Add console.log in hook
const canGoPrev = currentIndex > 0;
console.log('currentIndex:', currentIndex, 'canGoPrev:', canGoPrev);
```

**Solution:** Verify `currentIndex` is 0 on first card and `canGoPrev` is false

---

### Issue: Card doesn't reset to question on navigation
**Debug:**
```typescript
// Check if setIsFlipped(false) is called in nextCard/prevCard
const nextCard = () => {
  console.log('nextCard called, resetting flip');
  if (currentIndex < totalCards - 1) {
    setCurrentIndex(currentIndex + 1);
    setIsFlipped(false); // Make sure this is here
  }
};
```

**Solution:** Ensure `setIsFlipped(false)` is in both `nextCard` and `prevCard`

---

### Issue: Buttons don't respond to clicks
**Debug:**
1. Check React DevTools - verify NavigationControls receives props
2. Check console for errors
3. Verify `onClick` handlers are wired correctly

**Solution:**
```typescript
// Verify props are passed
<NavigationControls
  onPrev={prevCard}  // Not: onPrev={() => {}}
  onNext={nextCard}
  canGoPrev={canGoPrev}
  canGoNext={canGoNext}
/>
```

---

### Issue: TypeScript error on hook return
**Error:** `Property 'X' does not exist on type...`

**Solution:** Explicitly type the return:
```typescript
interface UseFlashCardDeckReturn {
  currentCard: FlashCard;
  currentIndex: number;
  isFlipped: boolean;
  nextCard: () => void;
  prevCard: () => void;
  flipCard: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
  progress: {
    current: number;
    total: number;
    percentage: number;
  };
}

export function useFlashCardDeck(): UseFlashCardDeckReturn {
  // ... implementation
}
```

---

### Issue: Keyboard shortcuts interfere with other inputs
**Cause:** Arrow keys trigger navigation even when typing

**Solution:** Already handled in code - check `e.target instanceof HTMLInputElement`

---

### Issue: Navigation buttons too small on mobile
**Solution:**
```css
@media (max-width: 480px) {
  .navigation-controls button {
    min-width: 70px; /* Increase from 60px */
    padding: 6px 12px; /* Increase touch target */
  }
}
```

---

## Completion Criteria

V3 is complete when:

✅ **All acceptance criteria met**
✅ **Navigation buttons work perfectly**
✅ **Previous disabled on first card**
✅ **Next disabled on last card**
✅ **Card resets to question on navigation**
✅ **useFlashCardDeck hook manages all state**
✅ **All 22 cards accessible**
✅ **Keyboard shortcuts work (optional)**
✅ **Mobile touch works**
✅ **No TypeScript errors**
✅ **All tests pass**

---

## Files Created

**New Files:**
- ✅ `hooks/useFlashCardDeck.ts` - State management hook
- ✅ `components/NavigationControls.tsx` - Previous/Next buttons
- ✅ `styles/navigation.css` - Navigation styling

**Modified Files:**
- ✅ `components/FlashCard.tsx` - Now accepts isFlipped/onFlip props
- ✅ `app/page.tsx` - Uses hook and navigation
- ✅ `app/layout.tsx` - Imports navigation.css

---

## Demo Script

After V3 is complete, demo the navigation:

1. **Show initial state:** "We start on card 1, Previous is disabled"
2. **Navigate forward:** "Click Next to see card 2... card 3... card 4..."
3. **Show auto-reset:** "Notice when we navigate, the card flips back to the question"
4. **Navigate backward:** "Click Previous to go back"
5. **Show boundaries:** "Navigate to card 22... Next is now disabled"
6. **Keyboard shortcuts:** "You can also use arrow keys to navigate"
7. **Count cards:** "We have 22 JavaScript flashcards total"

---

## Next Steps

After V3 is complete and verified:
- **V4:** Add progress bar showing "Card X of 22"
- **V5:** Add shuffle and reset buttons
- **V6:** Add localStorage persistence

---

## Notes

**Design decisions:**
- Auto-reset flip on navigation: Prevents confusion (user expects to see question first)
- Disabled state on boundaries: Clear feedback about deck limits
- Keyboard shortcuts: Power user feature, doesn't interfere with normal use
- Controlled component pattern: Allows parent (hook) to manage all state centrally

**Why custom hook vs Context:**
- Hook is simpler for this scope (single component tree)
- No prop drilling needed (only one level)
- Easier to test and reason about
- Can upgrade to Context later if needed

**State management:**
```
useFlashCardDeck (hook)
    ↓
page.tsx
    ↓
FlashCard + NavigationControls
```

Clean, unidirectional data flow.
