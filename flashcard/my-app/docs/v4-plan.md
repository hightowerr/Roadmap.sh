# V4 Implementation Plan: Progress Bar

**Goal:** Visual progress indicator

**Demo:** Progress bar fills as you navigate. Label shows "Card 3 of 22" etc. Updates in real-time with navigation.

**Prerequisites:** V1, V2, and V3 must be complete and working

---

## Acceptance Criteria

- [ ] Progress bar displays below flashcard
- [ ] Progress bar uses React95 ProgressBar component
- [ ] Bar fill reflects current position (percentage-based)
- [ ] "Card X of Y" label displays below bar
- [ ] Label updates immediately on navigation
- [ ] Progress bar updates immediately on navigation
- [ ] Bar shows 100% on last card
- [ ] Bar shows ~4.5% on first card (1/22)
- [ ] Visual styling matches Win98 aesthetic
- [ ] Component is responsive on mobile
- [ ] No console errors
- [ ] TypeScript compiles successfully

---

## Step-by-Step Implementation

### Step 1: Verify Hook Already Has Progress Method

**File:** `hooks/useFlashCardDeck.ts`

**Action:** Verify the progress calculation exists (added in V3)

**Check for:**
```typescript
// Should already exist from V3
const progress = {
  current: currentIndex + 1, // 1-indexed for display
  total: totalCards,
  percentage: ((currentIndex + 1) / totalCards) * 100
};

return {
  // ... other returns
  progress
};
```

**If missing, add it:**
```typescript
// Inside useFlashCardDeck hook, before return statement
const progress = {
  current: currentIndex + 1, // 1-indexed for display (1-22, not 0-21)
  total: totalCards,
  percentage: ((currentIndex + 1) / totalCards) * 100
};

// Add to return object
return {
  currentCard,
  currentIndex,
  isFlipped,
  nextCard,
  prevCard,
  flipCard,
  canGoPrev,
  canGoNext,
  progress // ← Make sure this is returned
};
```

**Verify:** TypeScript compiles, progress is accessible

---

### Step 2: Create ProgressBar Component

**File:** `components/ProgressBar.tsx`

**Action:** Create new file with progress indicator

**Content:**
```typescript
'use client';

import { ProgressBar as React95ProgressBar } from 'react95';

interface ProgressBarProps {
  current: number;
  total: number;
  percentage: number;
}

export default function ProgressBar({ current, total, percentage }: ProgressBarProps) {
  return (
    <div className="progress-container">
      <React95ProgressBar
        value={Math.round(percentage)}
        className="progress-bar"
      />
      <div className="progress-label">
        Card {current} of {total}
      </div>
    </div>
  );
}
```

**Key points:**
- ✅ Uses React95 ProgressBar component
- ✅ Props: current, total, percentage from hook
- ✅ Math.round() for clean percentage (no decimals)
- ✅ Label shows "Card X of Y" format
- ✅ Clean, simple component

**Verify:** TypeScript compiles, React95 ProgressBar imports correctly

---

### Step 3: Add ProgressBar Styles

**File:** `styles/progress.css`

**Action:** Create new file for progress bar styling

**Content:**
```css
/* Progress container */
.progress-container {
  width: 100%;
  max-width: 450px;
  margin: var(--space-md) auto 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

/* React95 ProgressBar styling */
.progress-bar {
  width: 100%;
  height: 24px;
}

/* "Card X of Y" label */
.progress-label {
  font-family: var(--font-system);
  font-size: var(--font-size-small);
  text-align: center;
  color: var(--win98-black);
  font-weight: var(--font-weight-normal);
  margin-top: var(--space-xs);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .progress-container {
    max-width: 90vw;
  }

  .progress-label {
    font-size: 10px;
  }
}

@media (max-width: 480px) {
  .progress-bar {
    height: 20px;
  }

  .progress-label {
    font-size: 9px;
  }
}
```

**Key additions:**
- ✅ Container with max-width matching card (450px)
- ✅ Flexbox column layout with 4px gap
- ✅ Progress bar 24px height (Win98 standard)
- ✅ Label centered, small font (10px)
- ✅ Responsive sizing for mobile
- ✅ Matches design system variables

**Verify:** No CSS syntax errors

---

### Step 4: Import Progress Styles in Layout

**File:** `app/layout.tsx`

**Action:** Add progress.css import

**Content:**
```typescript
import type { Metadata } from 'next';
import { ThemeProvider } from 'react95';
import original from 'react95/dist/themes/original';
import 'react95/dist/styles.css';
import './globals.css';
import '@/styles/flashcard.css';
import '@/styles/app.css';
import '@/styles/navigation.css';
import '@/styles/progress.css'; // ← Add this line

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

### Step 5: Add ProgressBar to Main Page

**File:** `app/page.tsx`

**Action:** Import and render ProgressBar component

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
    flipCard,
    nextCard,
    prevCard,
    canGoPrev,
    canGoNext,
    progress
  } = useFlashCardDeck();

  // Keyboard shortcuts (from V3)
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

          <ProgressBar
            current={progress.current}
            total={progress.total}
            percentage={progress.percentage}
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
- ✅ Import ProgressBar component
- ✅ Destructure `progress` from hook
- ✅ Add ProgressBar between FlashCard and NavigationControls
- ✅ Pass progress.current, progress.total, progress.percentage as props

**Verify:** TypeScript compiles, no errors

---

### Step 6: Adjust App Content Layout

**File:** `styles/app.css`

**Action:** Update to accommodate progress bar in layout

**Content:**
```css
.app-container {
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-md);
}

.main-window {
  width: 600px;
  max-width: 95vw;
  box-shadow:
    inset -1px -1px 0 rgba(0, 0, 0, 0.5),
    inset 1px 1px 0 rgba(255, 255, 255, 0.9),
    2px 2px 8px rgba(0, 0, 0, 0.3);
}

.app-header {
  background: linear-gradient(90deg, #000080 0%, #1084d0 100%) !important;
  color: var(--win98-titlebar-text) !important;
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-title);
}

.app-content {
  padding: var(--window-padding);
  min-height: 500px; /* Increased from 400px to fit progress bar */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start; /* Changed from center to allow spacing */
  gap: var(--space-md); /* Add gap between elements */
}

@media (max-width: 768px) {
  .main-window {
    width: 95vw;
  }

  .app-content {
    min-height: 450px;
  }
}

@media (max-width: 480px) {
  .app-content {
    min-height: 400px;
    gap: var(--space-sm);
  }
}
```

**Key changes:**
- ✅ Increased min-height to 500px (from 400px)
- ✅ Changed justify-content to flex-start
- ✅ Added gap: var(--space-md) for spacing
- ✅ Mobile adjustments for smaller gap

**Verify:** No CSS syntax errors

---

### Step 7: Test Progress Bar Display

**Commands:**
```bash
npm run dev
```

**Open:** `http://localhost:3000`

**Manual Test:**
1. Page loads showing card 1
2. Progress bar appears below card
3. Progress bar shows minimal fill (~4.5%)
4. Label shows "Card 1 of 22"

**Expected layout:**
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
│  █░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │ ← Progress bar
│          Card 1 of 22                  │ ← Label
│                                        │
│         [‹ Prev]    [Next ›]          │
│                                        │
└────────────────────────────────────────┘
```

**Check:**
- [ ] Progress bar is visible
- [ ] Bar has Win98 styling
- [ ] Label is centered and readable
- [ ] Spacing looks correct

---

### Step 8: Test Progress Updates on Navigation

**Test Steps:**
1. Start on card 1 (should show "Card 1 of 22")
2. Click Next → should update to "Card 2 of 22", bar fills more
3. Click Next 9 more times → card 11, bar ~50% filled
4. Click Next 10 more times → card 21, bar ~95% filled
5. Click Next → card 22, bar 100% filled, "Card 22 of 22"

**Expected behavior:**
- ✅ Label updates immediately
- ✅ Bar fill percentage increases proportionally
- ✅ No lag or delay
- ✅ Smooth visual update

---

### Step 9: Test Progress Calculation Accuracy

**Test specific percentages:**

| Card | Expected % | Expected Fill |
|------|-----------|---------------|
| 1 | ~4.5% | Small sliver |
| 5 | ~22.7% | About 1/5 |
| 11 | 50% | Half full |
| 16 | ~72.7% | About 3/4 |
| 22 | 100% | Completely full |

**Navigate to each card and verify:**
```typescript
// Console test
console.log('Card 1:', (1/22) * 100); // 4.545454...
console.log('Card 11:', (11/22) * 100); // 50
console.log('Card 22:', (22/22) * 100); // 100
```

**Check:**
- [ ] Percentages are accurate
- [ ] Math.round() removes decimals
- [ ] Bar fill matches percentage visually

---

### Step 10: Test Backward Navigation Updates

**Test Steps:**
1. Navigate to card 22 (bar 100% full)
2. Click Prev → card 21, bar decreases
3. Click Prev repeatedly back to card 1
4. Verify bar empties progressively

**Expected:**
- ✅ Bar decreases on Prev
- ✅ Label counts down correctly
- ✅ Reaches "Card 1 of 22" with minimal fill

---

### Step 11: Test Visual Consistency

**Win98 styling check:**
- [ ] Progress bar has inset border (Win98 style)
- [ ] Bar fill is navy blue (Win98 color)
- [ ] Bar background is white/light gray
- [ ] Label uses MS Sans Serif font
- [ ] Label is 10px font size
- [ ] Overall aesthetic matches rest of app

**React95 ProgressBar should handle Win98 styling automatically**

If styling looks wrong:
```typescript
// Check React95 version
npm list react95

// Try explicit theme prop
<React95ProgressBar
  value={Math.round(percentage)}
  variant="default" // or "tile"
/>
```

---

### Step 12: Test Mobile Responsive Behavior

**Test on mobile viewport:**

Chrome DevTools → Toggle device toolbar → iPhone/Android

**Check:**
- [ ] Progress bar width matches card width
- [ ] Bar doesn't overflow container
- [ ] Label is readable (not too small)
- [ ] Bar height is appropriate for mobile
- [ ] Spacing looks correct

**Mobile-specific test:**
1. Navigate through 5 cards on mobile
2. Verify bar updates smoothly
3. Check label wraps correctly if needed

---

### Step 13: Test Accessibility

**Screen reader test (optional):**
1. Enable screen reader
2. Navigate to progress area
3. Should announce: "Card 5 of 22" (or current position)

**Add ARIA labels:**

If accessibility is insufficient, enhance ProgressBar:
```typescript
export default function ProgressBar({ current, total, percentage }: ProgressBarProps) {
  return (
    <div className="progress-container" role="status" aria-live="polite">
      <React95ProgressBar
        value={Math.round(percentage)}
        className="progress-bar"
        aria-label={`Progress: ${Math.round(percentage)} percent`}
      />
      <div className="progress-label" aria-label={`Card ${current} of ${total}`}>
        Card {current} of {total}
      </div>
    </div>
  );
}
```

**Key additions:**
- `role="status"` - Announces changes to screen readers
- `aria-live="polite"` - Announces updates without interrupting
- `aria-label` on bar and label

---

### Step 14: Test Edge Cases

**Test 1: First card**
- Navigate to card 1
- Verify: "Card 1 of 22"
- Verify: Bar shows ~4.5% fill (small sliver)

**Test 2: Last card**
- Navigate to card 22
- Verify: "Card 22 of 22"
- Verify: Bar shows 100% fill (completely full)

**Test 3: Rapid navigation**
- Click Next rapidly 10 times
- Verify: Progress updates keep up
- Verify: No visual glitches
- Verify: No console errors

**Test 4: Flip doesn't affect progress**
- Navigate to card 5
- Flip card to answer
- Verify: Progress still shows "Card 5 of 22"
- Verify: Flipping doesn't change progress

---

### Step 15: Verify TypeScript Types

**Command:**
```bash
npm run build
```

**Expected:**
- ✓ No TypeScript errors
- ✓ ProgressBarProps interface is correct
- ✓ Hook progress object types match
- ✓ Build succeeds

**Type check:**
```typescript
// ProgressBar.tsx should have:
interface ProgressBarProps {
  current: number;
  total: number;
  percentage: number;
}

// Hook should return:
progress: {
  current: number;
  total: number;
  percentage: number;
}
```

---

### Step 16: Performance Check

**Test rendering performance:**

1. Open DevTools → Performance tab
2. Start recording
3. Navigate through 10 cards rapidly
4. Stop recording

**Check:**
- No excessive re-renders
- Progress updates are smooth
- No layout thrashing
- Frame rate stays at 60fps

**Common issue:**
If ProgressBar re-renders too often, memoize it:
```typescript
import { memo } from 'react';

const ProgressBar = memo(({ current, total, percentage }: ProgressBarProps) => {
  // ... component code
});

export default ProgressBar;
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
- React95 ProgressBar renders correctly
- Bar fill animates/updates
- Label displays correctly
- No styling issues
- No console errors

---

## Testing Checklist

### Visual Tests
- [ ] Progress bar displays below flashcard
- [ ] Bar has Win98 inset border styling
- [ ] Bar fill is navy blue
- [ ] Label shows "Card X of Y" format
- [ ] Label is centered below bar
- [ ] Spacing matches design (16px gap)
- [ ] Bar width matches card width (450px)
- [ ] Bar height is 24px

### Functional Tests
- [ ] Progress updates on Next click
- [ ] Progress updates on Prev click
- [ ] Bar fill percentage is accurate
- [ ] Label counts update correctly
- [ ] First card shows ~4.5% fill
- [ ] Last card shows 100% fill
- [ ] Rapid navigation updates smoothly
- [ ] Flipping card doesn't affect progress

### Accessibility Tests
- [ ] Screen reader announces progress (optional)
- [ ] ARIA labels present (if added)
- [ ] Progress container has role="status" (if added)
- [ ] Updates announced politely

### Mobile Tests
- [ ] Bar width responsive (90vw max)
- [ ] Label readable on small screens
- [ ] Bar height appropriate (20px on mobile)
- [ ] No overflow issues
- [ ] Updates smooth on mobile

### Integration Tests
- [ ] Hook progress object calculated correctly
- [ ] ProgressBar receives correct props
- [ ] TypeScript compiles with no errors
- [ ] No console warnings/errors
- [ ] Works with navigation (V3)
- [ ] Works with flip (V2)

---

## Troubleshooting

### Issue: Progress bar doesn't appear
**Debug:**
```typescript
// Check if progress is being passed
console.log('Progress:', progress);

// Check if ProgressBar is imported
console.log('ProgressBar component loaded');
```

**Solution:** Verify ProgressBar is imported and progress is destructured from hook

---

### Issue: Progress percentage is wrong
**Debug:**
```typescript
// In hook, log calculation
const progress = {
  current: currentIndex + 1,
  total: totalCards,
  percentage: ((currentIndex + 1) / totalCards) * 100
};
console.log('Progress calc:', progress);
```

**Solution:** Ensure using 1-indexed (currentIndex + 1), not 0-indexed

---

### Issue: Bar doesn't fill to 100% on last card
**Cause:** Percentage calculation or rounding issue

**Debug:**
```typescript
// On card 22
console.log('Current:', currentIndex + 1); // Should be 22
console.log('Total:', totalCards); // Should be 22
console.log('Percentage:', ((currentIndex + 1) / totalCards) * 100); // Should be 100
```

**Solution:** Verify division is correct, use Math.round()

---

### Issue: React95 ProgressBar doesn't render
**Cause:** Import issue or version incompatibility

**Debug:**
```typescript
import { ProgressBar } from 'react95';
console.log('ProgressBar:', ProgressBar); // Should not be undefined
```

**Solution:**
```bash
# Check react95 version
npm list react95

# Reinstall if needed
npm install react95@latest
```

---

### Issue: Label text too small on mobile
**Solution:**
```css
@media (max-width: 480px) {
  .progress-label {
    font-size: 10px; /* Increase from 9px */
  }
}
```

---

### Issue: Progress bar styling doesn't match Win98
**Solution:**

React95 should handle this, but if needed:
```typescript
// Try different variant
<React95ProgressBar
  value={Math.round(percentage)}
  variant="tile"
/>

// Or check if theme is applied
<ThemeProvider theme={original}>
```

---

### Issue: Progress updates lag behind navigation
**Cause:** State update batching or re-render issue

**Solution:** Progress is calculated from currentIndex, which updates immediately. Ensure ProgressBar receives new props:

```typescript
// Should re-render when progress changes
React.useEffect(() => {
  console.log('Progress updated:', progress);
}, [progress]);
```

---

## Completion Criteria

V4 is complete when:

✅ **All acceptance criteria met**
✅ **Progress bar displays correctly**
✅ **Bar fill reflects current position accurately**
✅ **Label shows "Card X of Y" format**
✅ **Updates in real-time with navigation**
✅ **First card ~4.5%, last card 100%**
✅ **Win98 styling matches design system**
✅ **Mobile responsive**
✅ **No TypeScript errors**
✅ **All tests pass**

---

## Files Created

**New Files:**
- ✅ `components/ProgressBar.tsx` - Progress indicator component
- ✅ `styles/progress.css` - Progress bar styling

**Modified Files:**
- ✅ `app/page.tsx` - Added ProgressBar component
- ✅ `app/layout.tsx` - Imports progress.css
- ✅ `styles/app.css` - Adjusted layout for progress bar
- ✅ `hooks/useFlashCardDeck.ts` - Verify progress calculation exists (should already be there from V3)

---

## Demo Script

After V4 is complete, demo the progress bar:

1. **Show initial state:** "Starting on card 1 of 22, the progress bar shows just a small sliver"
2. **Navigate forward:** "As I click Next, watch the bar fill up progressively"
3. **Show halfway:** "At card 11, we're exactly halfway through - the bar is 50% filled"
4. **Show last card:** "On card 22, the bar is completely full at 100%"
5. **Navigate backward:** "Going back, the bar empties as we move to earlier cards"
6. **Show label:** "The label always tells us exactly where we are: Card X of 22"
7. **Show real-time updates:** "Everything updates instantly as we navigate"

---

## Next Steps

After V4 is complete and verified:
- **V5:** Add shuffle and reset buttons
- **V6:** Add localStorage persistence

---

## Notes

**Design decisions:**
- Navy blue fill: Matches Win98 selection color and app titlebar
- 24px height: Standard Win98 progress bar height
- Centered label: Easier to scan, matches UI alignment
- 1-indexed display: User-friendly (Card 1-22, not 0-21)
- Percentage rounded: Cleaner display, no decimals

**Why separate ProgressBar component:**
- Reusability: Could be used elsewhere
- Testability: Easier to test in isolation
- Maintainability: Progress logic separate from display
- Single Responsibility: Component only renders progress

**State flow:**
```
useFlashCardDeck
    ↓ progress object
page.tsx
    ↓ props
ProgressBar
    ↓ renders
React95 ProgressBar + Label
```

Clean, unidirectional data flow.

**Percentage calculation:**
- Formula: `(current / total) * 100`
- Example: Card 11 → (11/22) * 100 = 50%
- Rounded: Math.round() for clean integer
