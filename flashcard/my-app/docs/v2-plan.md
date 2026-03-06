# V2 Implementation Plan: Card Flip

**Goal:** Click card to reveal answer with 3D flip animation

**Demo:** Click the card, it flips with smooth 3D animation to show answer. Click again to flip back to question.

**Prerequisites:** V1 must be complete and working

---

## Acceptance Criteria

- [ ] Clicking anywhere on the card flips it
- [ ] 3D flip animation is smooth (600ms duration)
- [ ] Front shows question with navy titlebar
- [ ] Back shows answer with green titlebar
- [ ] No visual glitches during flip (backface hidden)
- [ ] Clicking flipped card flips it back to question
- [ ] Animation works on all browsers
- [ ] Mobile touch tap triggers flip
- [ ] Cursor indicates card is clickable

---

## Step-by-Step Implementation

### Step 1: Update FlashCard Component Structure

**File:** `components/FlashCard.tsx`

**Action:** Replace entire file with flip-capable version

**Content:**
```typescript
'use client';

import { useState } from 'react';
import { Window, WindowHeader, WindowContent } from 'react95';
import { FlashCard as FlashCardType } from '@/data/javascript-questions';

interface FlashCardProps {
  card: FlashCardType;
}

export default function FlashCard({ card }: FlashCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div
      className="flashcard-container"
      onClick={handleFlip}
      role="button"
      tabIndex={0}
      aria-label={`Flashcard. ${isFlipped ? 'Showing answer' : 'Showing question'}. Click to flip.`}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          handleFlip();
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
- ✅ Added `useState` for `isFlipped` state
- ✅ Created `handleFlip` toggle function
- ✅ Added click handler to container
- ✅ Added keyboard support (Space/Enter)
- ✅ Added ARIA labels for accessibility
- ✅ Duplicated Window structure for front/back
- ✅ Applied conditional `flipped` class
- ✅ Different headers for question (navy) vs answer (green)

**Verify:** TypeScript compiles with no errors

---

### Step 2: Add 3D Flip Animation CSS

**File:** `styles/flashcard.css`

**Action:** Replace existing content with flip-capable styles

**Content:**
```css
/* Container with 3D perspective */
.flashcard-container {
  perspective: 1000px;
  width: 450px;
  max-width: 90vw;
  height: 300px;
  margin: var(--space-md) auto;
  cursor: pointer;
  user-select: none;
}

/* The card itself - rotates in 3D */
.flashcard {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 600ms cubic-bezier(0.4, 0.0, 0.2, 1);
  transform-style: preserve-3d;
}

/* Flipped state - rotate 180 degrees */
.flashcard.flipped {
  transform: rotateY(180deg);
}

/* Both faces (front and back) */
.flashcard-face {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

/* Front face - starts visible */
.flashcard-front {
  transform: rotateY(0deg);
}

/* Back face - starts rotated 180 degrees */
.flashcard-back {
  transform: rotateY(180deg);
}

/* Window inside card */
.flashcard-window {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

/* Question header - Navy gradient */
.question-header {
  background: linear-gradient(90deg, #000080 0%, #1084d0 100%) !important;
  color: var(--win98-titlebar-text) !important;
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-title);
}

/* Answer header - Green gradient */
.answer-header {
  background: linear-gradient(90deg, #008000 0%, #00c000 100%) !important;
  color: var(--win98-titlebar-text) !important;
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-title);
}

/* Card content area */
.card-content {
  padding: var(--card-padding);
  font-family: var(--font-system);
  font-size: var(--font-size-body);
  line-height: 1.6;
  color: var(--card-text);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  height: 100%;
  overflow-y: auto;
}

.card-content p {
  max-width: 100%;
}

/* Hover effect - subtle brightness increase */
.flashcard-container:hover {
  filter: brightness(1.02);
}

/* Active (clicking) effect - slight scale down */
.flashcard-container:active {
  transform: scale(0.99);
  transition: transform 100ms;
}

/* Focus indicator for keyboard navigation */
.flashcard-container:focus-visible {
  outline: 2px dotted var(--win98-black);
  outline-offset: 4px;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .flashcard-container {
    width: 90vw;
    height: auto;
    aspect-ratio: 3 / 2;
  }

  .card-content {
    font-size: 12px;
    padding: var(--space-md);
  }
}

@media (max-width: 480px) {
  .card-content {
    font-size: 11px;
    padding: var(--space-sm);
  }
}
```

**Key additions:**
- ✅ `perspective: 1000px` on container (enables 3D space)
- ✅ `transform-style: preserve-3d` on card (maintains 3D transformations)
- ✅ `transition: transform 600ms` (smooth animation)
- ✅ `backface-visibility: hidden` (prevents seeing back through front)
- ✅ Front face at `rotateY(0deg)`, back at `rotateY(180deg)`
- ✅ `.flipped` class rotates card `rotateY(180deg)`
- ✅ Green gradient for answer header
- ✅ Hover and active states for feedback
- ✅ Focus indicator for accessibility

**Verify:** No CSS syntax errors

---

### Step 3: Test Basic Flip Functionality

**Commands:**
```bash
npm run dev
```

**Open:** `http://localhost:3000`

**Manual Test:**
1. Click on the card
2. Should see smooth 3D flip animation
3. Back should show answer with green titlebar
4. Click again to flip back to question

**Expected behavior:**
- ✅ Smooth 600ms rotation
- ✅ No transparency issues
- ✅ Clean transition between front/back
- ✅ Navy titlebar on question side
- ✅ Green titlebar on answer side

---

### Step 4: Test Keyboard Accessibility

**Test Steps:**
1. Tab to focus the card (should see dotted outline)
2. Press Space or Enter
3. Card should flip
4. Press Space/Enter again
5. Card should flip back

**Expected:**
- ✅ Card receives focus with dotted outline
- ✅ Space key triggers flip
- ✅ Enter key triggers flip
- ✅ No console errors

---

### Step 5: Test Mobile Touch

**Commands:**
```bash
# Open DevTools
# Toggle device toolbar (Cmd+Shift+M or Ctrl+Shift+M)
# Select iPhone or Android device
```

**Test Steps:**
1. Tap the card
2. Should flip smoothly
3. Tap again to flip back

**Expected:**
- ✅ Touch tap triggers flip
- ✅ Animation is smooth on mobile
- ✅ No double-tap zoom issues
- ✅ Text is readable on small screens

---

### Step 6: Verify Animation Smoothness

**Browser Tests:**

Test in multiple browsers:
- Chrome/Edge (Chromium)
- Firefox
- Safari (if on Mac)

**Check:**
- [ ] No stuttering during animation
- [ ] Consistent 600ms duration
- [ ] Smooth easing (cubic-bezier)
- [ ] No visual glitches
- [ ] Backface properly hidden

**If animation stutters:**
```css
/* Add hardware acceleration */
.flashcard {
  will-change: transform;
}
```

---

### Step 7: Test Edge Cases

**Test 1: Rapid clicking**
- Click card rapidly multiple times
- Expected: Animation should queue properly, no visual bugs

**Test 2: Long answer text**
- Find card #5 (Promise answer is longer)
- Expected: Scroll appears if needed, text doesn't overflow

**Test 3: Window resize during flip**
- Start flip animation
- Resize browser window mid-flip
- Expected: Animation continues smoothly

**Test 4: Tab away during flip**
- Start flip animation
- Switch browser tab
- Return to tab
- Expected: Card completes animation or is in correct state

---

### Step 8: Add Micro-interaction Polish

**File:** `styles/flashcard.css`

**Action:** Add subtle scale effect on active state (already in code above)

**Optional enhancement - Sound effect (V2.1):**

If you want authentic Win98 click sound:

```typescript
// components/FlashCard.tsx - inside handleFlip function
const handleFlip = () => {
  // Optional: Add click sound
  // const audio = new Audio('/sounds/click.wav');
  // audio.play().catch(() => {});

  setIsFlipped(!isFlipped);
};
```

**Note:** Sound is optional and requires audio file. Skip for now.

---

### Step 9: Test Answer Display

**Verify all cards have answers:**

Open DevTools console and run:
```javascript
// Check if any cards have empty answers
fetch('/data/javascript-questions.ts')
  .then(r => r.text())
  .then(text => console.log('All cards loaded'));
```

**Manual check:**
1. Click through first 5 cards
2. Verify each answer displays correctly
3. Check for text overflow
4. Verify green titlebar on all answer sides

---

### Step 10: Verify TypeScript Types

**Command:**
```bash
npm run build
```

**Expected:**
- ✓ No TypeScript errors
- ✓ No type warnings
- ✓ Build succeeds

**Common issues:**
- If `useState` has type errors, it should infer `boolean` automatically
- If event handlers have type errors, use `React.MouseEvent` / `React.KeyboardEvent`

---

### Step 11: Performance Check

**Test animation performance:**

1. Open DevTools → Performance tab
2. Start recording
3. Click card to flip
4. Stop recording

**Check:**
- FPS should stay at 60fps during animation
- No layout thrashing
- No excessive repaints

**If performance is poor:**
```css
/* Add to .flashcard */
.flashcard {
  transform: translateZ(0); /* Force GPU acceleration */
  will-change: transform;
}
```

---

### Step 12: Accessibility Audit

**Use browser accessibility tools:**

Chrome DevTools → Lighthouse → Accessibility

**Check:**
- [ ] Card has proper role="button"
- [ ] Card is keyboard accessible
- [ ] ARIA labels are descriptive
- [ ] Focus indicator is visible
- [ ] Color contrast meets WCAG AA (text on backgrounds)

**Screen reader test (optional):**
- Enable VoiceOver (Mac) or NVDA (Windows)
- Navigate to card
- Should announce: "Flashcard. Showing question. Click to flip."
- After flip: Should announce state change

---

### Step 13: Cross-Browser Testing

**Test in:**

| Browser | Desktop | Mobile |
|---------|---------|--------|
| Chrome | ✓ | ✓ |
| Firefox | ✓ | ✓ |
| Safari | ✓ | ✓ (iOS) |
| Edge | ✓ | - |

**Key checks:**
- 3D transform works
- Backface hidden works
- Animation duration consistent
- Click/tap works
- No visual glitches

---

### Step 14: Visual Regression Check

**Compare before/after:**

**Before (V1):**
- Static card showing question
- Navy titlebar
- No interaction

**After (V2):**
- Interactive card (cursor: pointer)
- Flips on click
- Shows answer on back
- Green titlebar on answer side
- Smooth 600ms animation

**Take screenshots:**
```bash
# Front side (question)
# Back side (answer)
# Mid-flip animation (if possible)
```

---

## Testing Checklist

### Visual Tests
- [ ] Question side has navy gradient titlebar
- [ ] Answer side has green gradient titlebar
- [ ] Card flips smoothly in 3D
- [ ] No visual glitches during flip
- [ ] Backface is properly hidden
- [ ] Hover effect shows (slight brightness)
- [ ] Active effect shows (slight scale)
- [ ] Cursor changes to pointer

### Functional Tests
- [ ] Clicking card flips it
- [ ] Clicking flipped card returns to question
- [ ] Rapid clicking works without bugs
- [ ] Animation completes before next flip
- [ ] State persists during animation

### Accessibility Tests
- [ ] Tab focuses the card (dotted outline visible)
- [ ] Space key flips card
- [ ] Enter key flips card
- [ ] ARIA label announces state
- [ ] Screen reader compatible (if tested)

### Mobile Tests
- [ ] Touch tap flips card
- [ ] Animation smooth on mobile
- [ ] No zoom on double-tap
- [ ] Text readable on small screens
- [ ] Card scales responsively

### Performance Tests
- [ ] 60fps during animation
- [ ] No stuttering or lag
- [ ] Works on low-end devices (if tested)

### Browser Tests
- [ ] Chrome: Works perfectly
- [ ] Firefox: Works perfectly
- [ ] Safari: Works perfectly
- [ ] Edge: Works perfectly
- [ ] Mobile browsers: Work perfectly

---

## Troubleshooting

### Issue: Card doesn't flip
**Debug steps:**
1. Check console for errors
2. Verify `isFlipped` state changes in React DevTools
3. Check if `flipped` class is applied to `.flashcard`
4. Verify CSS `transform: rotateY(180deg)` is present

**Solution:** Ensure `.flashcard.flipped` selector has higher specificity

---

### Issue: Can see through card during flip
**Cause:** `backface-visibility` not working

**Solution:**
```css
.flashcard-face {
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden; /* Safari */
}
```

---

### Issue: Animation is choppy
**Cause:** Browser not using GPU acceleration

**Solution:**
```css
.flashcard {
  transform: translateZ(0);
  will-change: transform;
}
```

---

### Issue: Answer text overflows
**Cause:** Long answers don't fit in card height

**Solution:**
```css
.card-content {
  overflow-y: auto; /* Already in code */
  max-height: 100%;
}
```

---

### Issue: Click doesn't work on mobile
**Cause:** Touch events not registered

**Solution:** Already using `onClick` which handles touch. If still issues:
```typescript
onTouchEnd={(e) => {
  e.preventDefault();
  handleFlip();
}}
```

---

### Issue: Animation too slow/fast
**Adjust duration:**
```css
.flashcard {
  transition: transform 400ms cubic-bezier(0.4, 0.0, 0.2, 1); /* Faster */
  /* OR */
  transition: transform 800ms cubic-bezier(0.4, 0.0, 0.2, 1); /* Slower */
}
```

Current: 600ms (good balance)

---

### Issue: Green color doesn't match Win98
**Adjust green gradient:**
```css
.answer-header {
  /* Darker green */
  background: linear-gradient(90deg, #006000 0%, #009000 100%) !important;

  /* OR brighter green */
  background: linear-gradient(90deg, #00a000 0%, #00d000 100%) !important;
}
```

---

## Completion Criteria

V2 is complete when:

✅ **All acceptance criteria met**
✅ **Card flips smoothly on click**
✅ **Question shows navy titlebar, answer shows green**
✅ **3D animation is smooth (600ms)**
✅ **Keyboard accessible (Space/Enter)**
✅ **Works on mobile touch**
✅ **No visual glitches**
✅ **All tests pass**
✅ **Cross-browser compatible**

---

## Files Modified

**Modified:**
- ✅ `components/FlashCard.tsx` - Added flip state and dual-sided structure
- ✅ `styles/flashcard.css` - Added 3D flip animation CSS

**No new files created** - V2 only modifies existing files from V1

---

## Demo Script

After V2 is complete, demo the flip feature:

1. **Show question side:** "This is card #1 asking 'What is a closure?'"
2. **Click to flip:** "Watch the smooth 3D animation..."
3. **Show answer side:** "Notice the green titlebar indicating this is the answer"
4. **Read answer:** "A closure is a function that has access to variables..."
5. **Flip back:** "Click again to return to the question"
6. **Show keyboard:** "You can also press Space or Enter to flip"
7. **Show mobile:** "Works perfectly with touch on mobile devices"

---

## Next Steps

After V2 is complete and verified:
- **V3:** Add navigation (previous/next buttons + useFlashCardDeck hook)
- **V4:** Add progress bar
- **V5:** Add shuffle and reset
- **V6:** Add localStorage persistence

---

## Notes

**Design decisions:**
- 600ms duration: Long enough to see the animation, short enough to feel responsive
- Cubic-bezier easing: Material Design ease-out for natural motion
- Navy vs Green: Clear visual distinction between question/answer
- Cursor pointer: Indicates interactivity
- Backface hidden: Prevents transparency glitches

**Why 3D transform instead of fade:**
- More engaging and memorable
- Matches nostalgic software behavior (Windows flip animations)
- Provides clear spatial metaphor (front/back of card)
- More satisfying user feedback
