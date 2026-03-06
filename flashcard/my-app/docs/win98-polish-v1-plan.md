# V1 Implementation Plan: Unicode Symbols

**Goal:** Replace ASCII button labels with authentic Windows 98 Unicode symbols

**Demo:** Click buttons, see ‹ › ↻ 🔀 instead of < > text labels

**Prerequisites:** None (first slice)

---

## Acceptance Criteria

- [ ] Prev button shows "‹ Prev" (left-pointing single guillemet)
- [ ] Next button shows "Next ›" (right-pointing single guillemet)
- [ ] Shuffle button shows "🔀 Shuffle" (shuffle emoji)
- [ ] Reset button shows "↻ Reset" (anticlockwise arrow)
- [ ] Symbols render correctly in Chrome, Firefox, Safari, Edge
- [ ] No layout shift or button size changes
- [ ] TypeScript compiles successfully
- [ ] Buttons remain accessible (aria-labels unchanged)

---

## Step-by-Step Implementation

### Step 1: Update Navigation Controls Component

**File:** `components/NavigationControls.tsx`

**Current code (lines 27-44):**
```tsx
<Button onClick={onPrev} disabled={!canGoPrev} aria-label="Previous flashcard">
  {"< Prev"}
</Button>
<Button onClick={onNext} disabled={!canGoNext} aria-label="Next flashcard">
  {"Next >"}
</Button>
...
<Button
  onClick={onShuffle}
  aria-label={isShuffled ? "Shuffle is on. Click to turn off." : "Shuffle deck"}
  aria-pressed={isShuffled}
>
  Shuffle
</Button>
<Button onClick={onReset} aria-label="Reset to first card">
  Reset
</Button>
```

**Change 1: Update Prev button (line 28)**
```tsx
// Before:
{"< Prev"}

// After:
{"‹ Prev"}
```

**Change 2: Update Next button (line 31)**
```tsx
// Before:
{"Next >"}

// After:
{"Next ›"}
```

**Change 3: Update Shuffle button (line 40)**
```tsx
// Before:
Shuffle

// After:
{"🔀 Shuffle"}
```

**Change 4: Update Reset button (line 43)**
```tsx
// Before:
Reset

// After:
{"↻ Reset"}
```

**Unicode reference:**
- `‹` = U+2039 (SINGLE LEFT-POINTING ANGLE QUOTATION MARK)
- `›` = U+203A (SINGLE RIGHT-POINTING ANGLE QUOTATION MARK)
- `↻` = U+21BB (CLOCKWISE OPEN CIRCLE ARROW)
- `🔀` = U+1F500 (TWISTED RIGHTWARDS ARROWS)

---

### Step 2: Verify TypeScript Compilation

**Command:**
```bash
npm run build
```

**Expected:**
- ✓ No TypeScript errors
- ✓ Build succeeds
- ✓ No warnings about Unicode characters

---

### Step 3: Test in Browser

**Start dev server:**
```bash
npm run dev
```

**Open:** `http://localhost:3000`

**Visual checks:**
1. Previous button shows "‹ Prev" (not "< Prev")
2. Next button shows "Next ›" (not "Next >")
3. Shuffle button shows "🔀 Shuffle"
4. Reset button shows "↻ Reset"
5. Symbols are crisp, not blurry
6. Button widths are consistent (no layout shift)
7. Symbols align vertically with text

---

### Step 4: Cross-Browser Testing

**Test in each browser:**
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari (if on macOS)
- [ ] Edge

**Check:**
- Symbols render correctly (not boxes/tofu)
- Font rendering is clear
- No emoji vs text inconsistencies

---

### Step 5: Accessibility Check

**Screen reader test (optional):**
```bash
# Enable screen reader
# Tab to each button
# Verify aria-label is announced (not the symbol)
```

**Expected:**
- "Previous flashcard" (not "single left-pointing angle quotation mark Prev")
- "Next flashcard" (not "Next single right...")
- "Shuffle deck" (unchanged)
- "Reset to first card" (unchanged)

**Why this works:** aria-label overrides the visible text, so screen readers announce the label, not the Unicode symbol.

---

### Step 6: Mobile/Responsive Check

**Test on small screen:**
```bash
# Resize browser to 375px width (iPhone SE)
# Or use DevTools responsive mode
```

**Check:**
- Buttons still readable
- Symbols don't wrap oddly
- No horizontal scroll

---

## Testing Checklist

### Functional Tests
- [ ] Prev button still navigates backward
- [ ] Next button still navigates forward
- [ ] Shuffle button still toggles shuffle
- [ ] Reset button still resets to card 1
- [ ] Disabled states work (prev disabled on card 1)

### Visual Tests
- [ ] Symbols render clearly
- [ ] No layout shift
- [ ] Button alignment unchanged
- [ ] Consistent spacing

### Browser Tests
- [ ] Chrome: symbols render
- [ ] Firefox: symbols render
- [ ] Safari: symbols render
- [ ] Edge: symbols render

### Accessibility Tests
- [ ] Keyboard navigation works (Tab, Enter, Space)
- [ ] aria-labels unchanged
- [ ] Focus indicators visible
- [ ] Screen reader announces labels (not symbols)

---

## Rollback Plan

If symbols don't render or cause issues:

**Revert changes:**
```bash
git checkout components/NavigationControls.tsx
```

**Or manually change back:**
- "‹ Prev" → "< Prev"
- "Next ›" → "Next >"
- "🔀 Shuffle" → "Shuffle"
- "↻ Reset" → "Reset"

---

## Expected Final Code

**File:** `components/NavigationControls.tsx`

```tsx
export default function NavigationControls({
  onPrev,
  onNext,
  onShuffle,
  onReset,
  canGoPrev,
  canGoNext,
  isShuffled,
}: NavigationControlsProps) {
  return (
    <div className="navigation-controls">
      <div className="nav-primary">
        <Button onClick={onPrev} disabled={!canGoPrev} aria-label="Previous flashcard">
          {"‹ Prev"}
        </Button>
        <Button onClick={onNext} disabled={!canGoNext} aria-label="Next flashcard">
          {"Next ›"}
        </Button>
      </div>
      <div className="nav-secondary">
        <Button
          onClick={onShuffle}
          aria-label={isShuffled ? "Shuffle is on. Click to turn off." : "Shuffle deck"}
          aria-pressed={isShuffled}
        >
          {"🔀 Shuffle"}
        </Button>
        <Button onClick={onReset} aria-label="Reset to first card">
          {"↻ Reset"}
        </Button>
      </div>
    </div>
  );
}
```

---

## Demo Script

After implementation:

1. **Start dev server:** `npm run dev`
2. **Open app:** `http://localhost:3000`
3. **Point out symbols:**
   - "See the authentic Windows 98 navigation symbols"
   - "‹ and › for prev/next (like Win98 wizards)"
   - "↻ for reset (circular arrow)"
   - "🔀 for shuffle (twist arrows)"
4. **Test functionality:**
   - Click each button
   - Show they still work correctly
5. **Show accessibility:**
   - Tab through buttons
   - Focus indicators still work

---

## Completion Criteria

V1 is complete when:

✅ All 4 buttons use Unicode symbols
✅ Symbols render in all browsers
✅ No visual regressions
✅ Accessibility maintained
✅ TypeScript compiles
✅ No console errors

**Estimated time:** 5 minutes

---

## Files Modified

**Modified:**
- ✅ `components/NavigationControls.tsx` - 4 text changes (lines 28, 31, 40, 43)

**No new files created**

---

## Next Steps

After V1 is complete and verified:
- Proceed to V2 (Page Load Animation)
- Or get user feedback before continuing
