# V2 Implementation Plan: Page Load Animation

**Goal:** Add staggered cascade animation when page first loads (Windows 98 style)

**Demo:** Refresh page, watch window → card → progress → controls appear with bounce

**Prerequisites:** V1 complete (or can be done independently)

---

## Acceptance Criteria

- [ ] Main window appears first with bounce effect
- [ ] Flashcard appears 100ms after window
- [ ] Progress bar appears 200ms after window
- [ ] Navigation controls appear 300ms after window
- [ ] Bounce easing feels playful (not jarring)
- [ ] Animation respects `prefers-reduced-motion`
- [ ] No layout shift during animation
- [ ] Performance: 60fps during animation
- [ ] No flash of unstyled content (FOUC)
- [ ] TypeScript compiles successfully

---

## Step-by-Step Implementation

### Step 1: Create Base Keyframe Animation

**File:** `styles/app.css`

**Add after existing styles (around line 52):**

```css
/* Page Load Animations */
@keyframes windowAppear {
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
```

**Explanation:**
- Starts 20px above final position
- Starts at 95% scale (slightly smaller)
- Fades in from 0 to 1 opacity
- Bounces into place

---

### Step 2: Apply Animation to Main Window

**File:** `styles/app.css`

**Update `.main-window` class (around line 10-17):**

```css
.main-window {
  width: 600px;
  max-width: 95vw;
  box-shadow:
    inset -1px -1px 0 rgba(0, 0, 0, 0.5),
    inset 1px 1px 0 rgba(255, 255, 255, 0.9),
    2px 2px 8px rgba(0, 0, 0, 0.3);

  /* Add animation - only if motion is allowed */
  @media (prefers-reduced-motion: no-preference) {
    animation: windowAppear 400ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }
}
```

**Easing breakdown:**
- `cubic-bezier(0.34, 1.56, 0.64, 1)` = bounce effect
- `1.56` (> 1.0) creates overshoot/bounce
- `400ms` = duration (not too slow)
- `both` = applies both from/to states

---

### Step 3: Animate Flashcard Container

**File:** `styles/flashcard.css`

**Update `.flashcard-container` class (around line 1-9):**

```css
.flashcard-container {
  perspective: 1000px;
  width: 450px;
  max-width: 90vw;
  height: 300px;
  margin: var(--space-md) auto;
  cursor: pointer;
  user-select: none;

  /* Add animation with 100ms delay */
  @media (prefers-reduced-motion: no-preference) {
    animation: windowAppear 400ms cubic-bezier(0.34, 1.56, 0.64, 1) 100ms both;
  }
}
```

**Key difference:**
- `100ms` delay - appears after main window

---

### Step 4: Animate Progress Container

**File:** `styles/progress.css`

**Update `.progress-container` class (around line 1-8):**

```css
.progress-container {
  width: 100%;
  max-width: 450px;
  margin: var(--space-md) auto 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);

  /* Add animation with 200ms delay */
  @media (prefers-reduced-motion: no-preference) {
    animation: windowAppear 400ms cubic-bezier(0.34, 1.56, 0.64, 1) 200ms both;
  }
}
```

**Key difference:**
- `200ms` delay - appears after flashcard

---

### Step 5: Animate Navigation Controls

**File:** `styles/navigation.css`

**Update `.navigation-controls` class (around line 1-8):**

```css
.navigation-controls {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  align-items: center;
  margin-top: var(--space-md);
  width: 100%;

  /* Add animation with 300ms delay */
  @media (prefers-reduced-motion: no-preference) {
    animation: windowAppear 400ms cubic-bezier(0.34, 1.56, 0.64, 1) 300ms both;
  }
}
```

**Key difference:**
- `300ms` delay - appears last

---

### Step 6: Add Keyframe to Globals (Shared)

**File:** `globals.css`

**Add after spacing variables (around line 67):**

```css
/* Shared Animations */
@keyframes windowAppear {
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
```

**Note:** This makes the keyframe available globally. Remove from `app.css` if added there first.

---

### Step 7: Test Animation Timing

**Start dev server:**
```bash
npm run dev
```

**Test sequence:**
1. Open `http://localhost:3000`
2. Hard refresh (Cmd+Shift+R / Ctrl+Shift+R)
3. Observe timing:
   - 0ms: Window appears
   - 100ms: Card appears
   - 200ms: Progress appears
   - 300ms: Controls appear
4. Total cascade: 700ms (400ms animation + 300ms delays)

**Should feel:** Smooth, playful, not sluggish

---

### Step 8: Test Reduced Motion

**Enable reduced motion:**

**macOS:**
```
System Settings → Accessibility → Display → Reduce motion → ON
```

**Windows:**
```
Settings → Accessibility → Visual effects → Animation effects → OFF
```

**Linux (GNOME):**
```
Settings → Accessibility → Seeing → Reduce Animation → ON
```

**Test:**
1. Refresh page
2. Elements should appear instantly (no animation)
3. Check DevTools: animation should not apply

**Verify CSS:**
```css
@media (prefers-reduced-motion: no-preference) {
  /* Animation only applies when motion is ALLOWED */
}
```

---

### Step 9: Performance Check

**Open DevTools:**
1. Performance tab
2. Start recording
3. Refresh page
4. Stop after 2 seconds

**Check:**
- FPS should be 60 (green line at top)
- No long tasks (red bars)
- No layout thrashing
- Animation runs smoothly

**If performance issues:**
- Check for `transform` and `opacity` (GPU accelerated)
- Avoid `width`, `height`, `top`, `left` (causes layout)
- Our animation uses only `transform` + `opacity` ✅

---

### Step 10: Cross-Browser Testing

**Test in each browser:**
- [ ] Chrome: bounce animation works
- [ ] Firefox: bounce animation works
- [ ] Safari: bounce animation works
- [ ] Edge: bounce animation works

**Check:**
- Cubic-bezier easing renders correctly
- Delays work as expected
- No janky transitions

---

## Testing Checklist

### Animation Tests
- [ ] Window appears first (0ms delay)
- [ ] Card appears second (100ms delay)
- [ ] Progress appears third (200ms delay)
- [ ] Controls appear last (300ms delay)
- [ ] Bounce effect feels good (not too bouncy)
- [ ] Duration feels right (not too slow/fast)

### Accessibility Tests
- [ ] Animation disabled when `prefers-reduced-motion: reduce`
- [ ] Content still accessible without animation
- [ ] No flashing or seizure risk

### Performance Tests
- [ ] 60fps during animation
- [ ] No layout shift
- [ ] No Flash of Unstyled Content (FOUC)
- [ ] Animation doesn't block interaction

### Responsive Tests
- [ ] Works on desktop (600px window)
- [ ] Works on tablet (95vw window)
- [ ] Works on mobile (full width)

---

## Rollback Plan

If animation causes issues:

**Option 1: Remove all animations**
```bash
# Comment out or remove @media blocks in:
# - styles/app.css
# - styles/flashcard.css
# - styles/progress.css
# - styles/navigation.css
```

**Option 2: Revert files**
```bash
git checkout styles/app.css styles/flashcard.css styles/progress.css styles/navigation.css globals.css
```

**Option 3: Disable specific element**
```css
/* Remove animation from just one element */
.flashcard-container {
  /* Comment out animation block */
}
```

---

## Common Issues & Solutions

### Issue 1: Animation plays on every render

**Problem:** Animation triggers when navigating cards
**Solution:** Animation only runs on mount (page load), not on updates
**Why it works:** CSS animations don't re-trigger unless className changes

### Issue 2: FOUC (flash of unstyled content)

**Problem:** Elements visible before animation starts
**Solution:** `animation-fill-mode: both` (included in `both` keyword)
**Effect:** Applies `from` state immediately

### Issue 3: Animation too bouncy

**Problem:** Overshoot feels jarring
**Solution:** Adjust cubic-bezier
```css
/* Less bouncy */
cubic-bezier(0.34, 1.2, 0.64, 1)  /* was 1.56 */
```

### Issue 4: Sequence feels slow

**Problem:** Total time too long
**Solution:** Reduce delays
```css
/* Faster sequence */
100ms → 50ms
200ms → 100ms
300ms → 150ms
```

---

## Expected Final Code

**globals.css** (add at end):
```css
/* Shared Animations */
@keyframes windowAppear {
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
```

**app.css** (.main-window):
```css
@media (prefers-reduced-motion: no-preference) {
  animation: windowAppear 400ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
```

**flashcard.css** (.flashcard-container):
```css
@media (prefers-reduced-motion: no-preference) {
  animation: windowAppear 400ms cubic-bezier(0.34, 1.56, 0.64, 1) 100ms both;
}
```

**progress.css** (.progress-container):
```css
@media (prefers-reduced-motion: no-preference) {
  animation: windowAppear 400ms cubic-bezier(0.34, 1.56, 0.64, 1) 200ms both;
}
```

**navigation.css** (.navigation-controls):
```css
@media (prefers-reduced-motion: no-preference) {
  animation: windowAppear 400ms cubic-bezier(0.34, 1.56, 0.64, 1) 300ms both;
}
```

---

## Demo Script

After implementation:

1. **Show before:** "Currently elements appear instantly"
2. **Implement V2:** Make the changes
3. **Hard refresh:** Cmd+Shift+R
4. **Narrate:** "Watch the elements cascade in..."
   - "Window appears first"
   - "Card pops in 100ms later"
   - "Progress bar follows"
   - "Controls complete the sequence"
5. **Show reduced motion:**
   - Enable in OS settings
   - Refresh: "Instantly appears for accessibility"
6. **Show performance:**
   - DevTools performance tab
   - "Smooth 60fps animation"

---

## Completion Criteria

V2 is complete when:

✅ Staggered cascade works (0ms → 100ms → 200ms → 300ms)
✅ Bounce easing feels playful
✅ Respects `prefers-reduced-motion`
✅ 60fps performance
✅ No FOUC or layout shift
✅ Works in all browsers
✅ TypeScript compiles
✅ No console errors

**Estimated time:** 20 minutes

---

## Files Modified

**Modified:**
- ✅ `globals.css` - Add windowAppear keyframe
- ✅ `styles/app.css` - Animate .main-window
- ✅ `styles/flashcard.css` - Animate .flashcard-container (100ms delay)
- ✅ `styles/progress.css` - Animate .progress-container (200ms delay)
- ✅ `styles/navigation.css` - Animate .navigation-controls (300ms delay)

**No new files created**

---

## Next Steps

After V2 is complete and verified:
- Proceed to V3 (Card Transitions)
- Or get user feedback before continuing
