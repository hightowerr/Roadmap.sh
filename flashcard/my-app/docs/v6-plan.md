# V6 Implementation Plan: Persistence

**Goal:** State survives page refresh

**Demo:** Navigate to card 5, flip it, shuffle deck, refresh page → state is restored exactly as it was (same card, flipped, shuffled order preserved).

**Prerequisites:** V1, V2, V3, V4, and V5 must be complete and working

---

## Acceptance Criteria

- [ ] Current card index persists across refresh
- [ ] Flip state (isFlipped) persists across refresh
- [ ] Shuffle state (isShuffled) persists across refresh
- [ ] Shuffled order (shuffledIndices) persists across refresh
- [ ] State loads on app mount (SSR-safe)
- [ ] State saves on every change (debounced optional)
- [ ] localStorage key is namespaced (e.g., "flashcards-state")
- [ ] Corrupted/invalid state handled gracefully
- [ ] Works in all browsers that support localStorage
- [ ] No console errors on save or load
- [ ] TypeScript compiles successfully
- [ ] App still works if localStorage is disabled/unavailable

---

## Step-by-Step Implementation

### Step 1: Define State Interface

**File:** `hooks/useFlashCardDeck.ts`

**Action:** Add TypeScript interface for persisted state

**Content (add at top of file):**
```typescript
'use client';

import { useState, useEffect } from 'react';
import { flashcards, FlashCard } from '@/data/javascript-questions';

// State structure for localStorage
interface PersistedState {
  currentIndex: number;
  isFlipped: boolean;
  isShuffled: boolean;
  shuffledIndices: number[];
  version: number; // For future migrations
}

const STORAGE_KEY = 'flashcards-state';
const STATE_VERSION = 1;

export function useFlashCardDeck() {
  // ... existing code
}
```

**Key additions:**
- ✅ `PersistedState` interface defines what we save
- ✅ `STORAGE_KEY` constant for localStorage key
- ✅ `STATE_VERSION` for future schema migrations
- ✅ Version field allows handling breaking changes later

**Verify:** TypeScript compiles, interface defined

---

### Step 2: Add Helper Functions for localStorage

**File:** `hooks/useFlashCardDeck.ts`

**Action:** Add save/load helper functions

**Content (add after interface, before hook):**
```typescript
// Helper: Save state to localStorage
const saveState = (state: PersistedState): void => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  } catch (error) {
    console.warn('Failed to save state to localStorage:', error);
    // Fail silently - app continues to work without persistence
  }
};

// Helper: Load state from localStorage
const loadState = (): PersistedState | null => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as PersistedState;

        // Validate version
        if (parsed.version !== STATE_VERSION) {
          console.warn('State version mismatch, using defaults');
          return null;
        }

        // Validate structure
        if (
          typeof parsed.currentIndex === 'number' &&
          typeof parsed.isFlipped === 'boolean' &&
          typeof parsed.isShuffled === 'boolean' &&
          Array.isArray(parsed.shuffledIndices)
        ) {
          return parsed;
        }
      }
    }
  } catch (error) {
    console.warn('Failed to load state from localStorage:', error);
  }
  return null;
};
```

**Key features:**
- ✅ SSR-safe: checks `typeof window !== 'undefined'`
- ✅ Try-catch: handles localStorage errors gracefully
- ✅ Validation: checks version and structure
- ✅ Fail silently: app works even if localStorage fails
- ✅ Returns null if invalid or missing

**Verify:** TypeScript compiles, helpers defined

---

### Step 3: Load State on Mount

**File:** `hooks/useFlashCardDeck.ts`

**Action:** Initialize state from localStorage

**Content (modify useState declarations):**
```typescript
export function useFlashCardDeck() {
  // Load initial state from localStorage
  const initialState = loadState();

  const [currentIndex, setCurrentIndex] = useState(
    initialState?.currentIndex ?? 0
  );
  const [isFlipped, setIsFlipped] = useState(
    initialState?.isFlipped ?? false
  );
  const [isShuffled, setIsShuffled] = useState(
    initialState?.isShuffled ?? false
  );
  const [shuffledIndices, setShuffledIndices] = useState<number[]>(
    initialState?.shuffledIndices ?? []
  );

  // ... rest of hook
}
```

**Key changes:**
- ✅ Call `loadState()` once on mount
- ✅ Use nullish coalescing (`??`) for defaults
- ✅ All state initialized from localStorage or defaults
- ✅ Preserves shuffle order across refresh

**Verify:** TypeScript compiles, state loads on refresh

---

### Step 4: Save State on Changes

**File:** `hooks/useFlashCardDeck.ts`

**Action:** Add useEffect to save state when it changes

**Content (add before return statement):**
```typescript
export function useFlashCardDeck() {
  // ... existing state and methods

  // Save state to localStorage whenever it changes
  useEffect(() => {
    const state: PersistedState = {
      currentIndex,
      isFlipped,
      isShuffled,
      shuffledIndices,
      version: STATE_VERSION
    };
    saveState(state);
  }, [currentIndex, isFlipped, isShuffled, shuffledIndices]);

  // ... rest of hook (return statement)
}
```

**Key features:**
- ✅ useEffect watches all state values
- ✅ Saves on every change (navigation, flip, shuffle)
- ✅ Dependencies include all persisted state
- ✅ Creates PersistedState object with version

**Verify:** TypeScript compiles, state saves on change

---

### Step 5: Add Debouncing (Optional Enhancement)

**File:** `hooks/useFlashCardDeck.ts`

**Action:** Debounce saves to reduce localStorage writes

**Content (replace save useEffect with debounced version):**
```typescript
export function useFlashCardDeck() {
  // ... existing state and methods

  // Debounced save to localStorage (optional - improves performance)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const state: PersistedState = {
        currentIndex,
        isFlipped,
        isShuffled,
        shuffledIndices,
        version: STATE_VERSION
      };
      saveState(state);
    }, 300); // Wait 300ms after last change

    return () => clearTimeout(timeoutId);
  }, [currentIndex, isFlipped, isShuffled, shuffledIndices]);

  // ... rest of hook (return statement)
}
```

**Benefits:**
- ✅ Reduces localStorage writes (better performance)
- ✅ 300ms debounce: saves after user stops interacting
- ✅ Cleanup prevents memory leaks
- ✅ Still feels instant to user

**Trade-off:** If user closes tab within 300ms, last change might not save. For this app, immediate save (Step 4) is fine. Use debouncing only if performance is an issue.

**Recommendation:** Start with Step 4 (no debounce), add this only if needed.

---

### Step 6: Test Basic Persistence

**Commands:**
```bash
npm run dev
```

**Open:** `http://localhost:3000`

**Manual Test:**
1. Navigate to card 5
2. Open DevTools → Application → Local Storage
3. Check for `flashcards-state` key
4. Verify value contains currentIndex: 4 (0-indexed)
5. Refresh page
6. Should still be on card 5

**Expected behavior:**
- ✅ localStorage key exists
- ✅ State is valid JSON
- ✅ Page refresh restores card position
- ✅ No console errors

---

### Step 7: Test Flip State Persistence

**Test Steps:**
1. Navigate to card 3
2. Flip card to answer side (green titlebar)
3. Refresh page
4. Should still be on card 3, answer side showing

**Check localStorage:**
```json
{
  "currentIndex": 2,
  "isFlipped": true,
  "isShuffled": false,
  "shuffledIndices": [],
  "version": 1
}
```

**Expected:**
- ✅ Card stays flipped after refresh
- ✅ Answer side visible immediately
- ✅ isFlipped: true in localStorage

---

### Step 8: Test Shuffle State Persistence

**Test Steps:**
1. Click Shuffle button
2. Shuffle button shows pressed state
3. Navigate to card 7 (random card at position 7)
4. Note which question is showing
5. Refresh page
6. Should be on same card (position 7, same question)
7. Shuffle button still appears pressed
8. Navigate through deck - same shuffled order

**Check localStorage:**
```json
{
  "currentIndex": 6,
  "isFlipped": false,
  "isShuffled": true,
  "shuffledIndices": [15, 3, 8, 19, 2, ...],
  "version": 1
}
```

**Expected:**
- ✅ Shuffled order preserved across refresh
- ✅ Shuffle button state persists
- ✅ Same card at same position
- ✅ Navigation follows same shuffled order

---

### Step 9: Test Complex State Persistence

**Test scenario:**
1. Click Shuffle
2. Navigate to card 12
3. Flip to answer
4. Refresh page

**Expected after refresh:**
- ✅ Position: card 12
- ✅ Flip: answer side showing
- ✅ Shuffle: still in shuffle mode, same order
- ✅ Shuffle button: still pressed
- ✅ Progress: "Card 12 of 22", ~55% bar

**Check localStorage:**
```json
{
  "currentIndex": 11,
  "isFlipped": true,
  "isShuffled": true,
  "shuffledIndices": [15, 3, 8, ...],
  "version": 1
}
```

---

### Step 10: Test Invalid State Handling

**Test 1: Corrupted JSON**
1. Open DevTools → Application → Local Storage
2. Manually edit `flashcards-state` to invalid JSON: `{broken`
3. Refresh page
4. Should load with defaults (card 1, not flipped, not shuffled)
5. Check console: Warning about failed load
6. App should work normally

**Test 2: Invalid values**
1. Set localStorage to: `{"currentIndex": "invalid", ...}`
2. Refresh page
3. Should validate and use defaults
4. No app crash

**Test 3: Out of bounds index**
1. Set localStorage to: `{"currentIndex": 100, ...}`
2. Refresh page
3. Should handle gracefully (clamp to valid range or use default)

**Expected:**
- ✅ App never crashes from bad data
- ✅ Warnings logged to console
- ✅ Falls back to safe defaults
- ✅ User can continue using app

---

### Step 11: Add Bounds Checking

**File:** `hooks/useFlashCardDeck.ts`

**Action:** Add validation to loadState helper

**Content (enhance loadState):**
```typescript
const loadState = (): PersistedState | null => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as PersistedState;

        // Validate version
        if (parsed.version !== STATE_VERSION) {
          console.warn('State version mismatch, using defaults');
          return null;
        }

        // Validate structure
        if (
          typeof parsed.currentIndex === 'number' &&
          typeof parsed.isFlipped === 'boolean' &&
          typeof parsed.isShuffled === 'boolean' &&
          Array.isArray(parsed.shuffledIndices)
        ) {
          // Validate bounds
          const totalCards = flashcards.length;
          if (parsed.currentIndex < 0 || parsed.currentIndex >= totalCards) {
            console.warn('currentIndex out of bounds, using default');
            parsed.currentIndex = 0;
          }

          // Validate shuffledIndices if in shuffle mode
          if (parsed.isShuffled && parsed.shuffledIndices.length !== totalCards) {
            console.warn('Invalid shuffledIndices length, disabling shuffle');
            parsed.isShuffled = false;
            parsed.shuffledIndices = [];
          }

          return parsed;
        }
      }
    }
  } catch (error) {
    console.warn('Failed to load state from localStorage:', error);
  }
  return null;
};
```

**Key additions:**
- ✅ Bounds checking on currentIndex
- ✅ Validate shuffledIndices length matches deck size
- ✅ Auto-correct invalid values
- ✅ Console warnings for debugging

**Verify:** TypeScript compiles, validation works

---

### Step 12: Test SSR Safety (Next.js)

**Why this matters:**
Next.js renders pages on the server where `window` and `localStorage` don't exist.

**Verify SSR safety:**
1. Build the app: `npm run build`
2. Start production server: `npm start`
3. Load page in browser
4. Check console for SSR hydration errors
5. Should work perfectly with no errors

**Expected:**
- ✅ No "window is not defined" errors
- ✅ No hydration mismatches
- ✅ State loads after client-side hydration
- ✅ App renders correctly on server

**If SSR errors occur:**
```typescript
// Ensure all localStorage access is guarded
if (typeof window !== 'undefined' && window.localStorage) {
  // Safe to use localStorage
}
```

---

### Step 13: Test localStorage Unavailable

**Test in private/incognito mode:**

Some browsers disable localStorage in private mode.

**Steps:**
1. Open browser in private/incognito mode
2. Navigate to `http://localhost:3000`
3. App should load normally
4. Navigate through cards
5. Flip cards, shuffle, etc.
6. Everything works except persistence

**Expected:**
- ✅ App works without persistence
- ✅ No error modals or crashes
- ✅ Warning in console (optional)
- ✅ Features work, just don't persist

---

### Step 14: Test State Cleanup

**Test scenario:**
1. Navigate to card 10, flip, shuffle
2. Check localStorage has state
3. Open DevTools → Application → Local Storage
4. Right-click flashcards-state → Delete
5. Refresh page
6. Should load with defaults (card 1, etc.)

**Expected:**
- ✅ Missing state handled gracefully
- ✅ App resets to defaults
- ✅ New state created on next interaction

---

### Step 15: Add Clear State Method (Optional)

**File:** `hooks/useFlashCardDeck.ts`

**Action:** Add method to clear persisted state

**Content:**
```typescript
export function useFlashCardDeck() {
  // ... existing code

  // Clear persisted state (useful for "reset all" feature)
  const clearPersistedState = () => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (error) {
      console.warn('Failed to clear state:', error);
    }
  };

  return {
    // ... existing returns
    clearPersistedState // Optional: expose if needed
  };
}
```

**Use cases:**
- "Reset All" button (future enhancement)
- Testing and debugging
- User wants to start fresh

**Note:** This is optional for V6. Not required for acceptance criteria.

---

### Step 16: Verify TypeScript Types

**Command:**
```bash
npm run build
```

**Expected:**
- ✓ No TypeScript errors
- ✓ PersistedState interface matches usage
- ✓ Helper functions typed correctly
- ✓ Build succeeds

**Type checking:**
```typescript
// Verify interface matches
interface PersistedState {
  currentIndex: number;      // ✓ matches useState
  isFlipped: boolean;        // ✓ matches useState
  isShuffled: boolean;       // ✓ matches useState
  shuffledIndices: number[]; // ✓ matches useState<number[]>
  version: number;           // ✓ for future migrations
}
```

---

### Step 17: Performance Check

**Test localStorage performance:**

1. Open DevTools → Performance tab
2. Start recording
3. Click Next 10 times rapidly
4. Stop recording

**Check:**
- Each navigation triggers save (or after 300ms if debounced)
- No blocking on main thread
- No noticeable lag
- Frame rate stays smooth

**localStorage is synchronous but fast:**
- Small data: ~1-5ms per write
- Our state: ~100-200 bytes (tiny)
- Should not impact performance

**If performance issues:**
- Add debouncing (Step 5)
- Batch updates
- Consider IndexedDB for larger apps (overkill here)

---

## Testing Checklist

### Functional Tests
- [ ] Current card index persists
- [ ] Flip state persists
- [ ] Shuffle state persists
- [ ] Shuffled order persists
- [ ] State loads on mount
- [ ] State saves on changes
- [ ] Refresh preserves all state
- [ ] Complex state (shuffled + flipped + position 12) persists

### Validation Tests
- [ ] Corrupted JSON handled gracefully
- [ ] Invalid types handled
- [ ] Out of bounds index handled
- [ ] Invalid shuffle indices handled
- [ ] Version mismatch handled
- [ ] Missing state handled

### Safety Tests
- [ ] SSR-safe (no window errors)
- [ ] Works without localStorage (private mode)
- [ ] No hydration mismatches
- [ ] Try-catch prevents crashes
- [ ] App works even if persistence fails

### Integration Tests
- [ ] Works with navigation (V3)
- [ ] Works with flip (V2)
- [ ] Works with progress (V4)
- [ ] Works with shuffle/reset (V5)
- [ ] All features persist correctly

### Performance Tests
- [ ] No noticeable lag on save
- [ ] Rapid navigation smooth
- [ ] Frame rate unaffected
- [ ] localStorage writes efficient

---

## Troubleshooting

### Issue: State doesn't persist after refresh
**Debug:**
```typescript
// Check if state is being saved
useEffect(() => {
  console.log('Saving state:', {
    currentIndex,
    isFlipped,
    isShuffled,
    shuffledIndices
  });
  const state: PersistedState = { ... };
  saveState(state);
}, [currentIndex, isFlipped, isShuffled, shuffledIndices]);

// Check localStorage in DevTools
// Application → Local Storage → flashcards-state
```

**Solution:** Verify localStorage key exists and has valid JSON

---

### Issue: SSR hydration mismatch
**Error:** "Text content did not match..."

**Cause:** Server renders with defaults, client loads different state

**Solution:**
```typescript
// Don't initialize from localStorage in useState
// Instead, use useEffect to load after mount
const [isLoaded, setIsLoaded] = useState(false);

useEffect(() => {
  const loaded = loadState();
  if (loaded) {
    setCurrentIndex(loaded.currentIndex);
    setIsFlipped(loaded.isFlipped);
    // ... etc
  }
  setIsLoaded(true);
}, []);

// Optionally show loading state
if (!isLoaded) return <div>Loading...</div>;
```

**Note:** The approach in Step 3 should work for Next.js App Router. Only use this if hydration errors occur.

---

### Issue: localStorage quota exceeded
**Error:** "QuotaExceededError"

**Cause:** Browser localStorage full (usually 5-10MB limit)

**Solution:**
```typescript
const saveState = (state: PersistedState): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      console.error('localStorage quota exceeded');
      // Optionally: clear old data, compress, or notify user
    } else {
      console.warn('Failed to save state:', error);
    }
  }
};
```

**Note:** Our state is ~200 bytes, so this is extremely unlikely.

---

### Issue: State loads but shuffle order is wrong
**Cause:** shuffledIndices validation failed or corrupted

**Debug:**
```typescript
console.log('Loaded shuffledIndices:', parsed.shuffledIndices);
console.log('Total cards:', flashcards.length);
console.log('Indices length:', parsed.shuffledIndices.length);
```

**Solution:** Validate length matches totalCards (added in Step 11)

---

### Issue: Private browsing mode errors
**Cause:** localStorage throws errors in some private modes

**Solution:** Already handled with try-catch. App works, just doesn't persist.

Optional enhancement:
```typescript
// Detect if localStorage is available
const isStorageAvailable = (() => {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
})();

// Show notice to user (optional)
if (!isStorageAvailable) {
  console.info('Persistence disabled (private mode or localStorage unavailable)');
}
```

---

## Completion Criteria

V6 is complete when:

✅ **All acceptance criteria met**
✅ **Current card index persists**
✅ **Flip state persists**
✅ **Shuffle state and order persist**
✅ **State loads on mount (SSR-safe)**
✅ **State saves on every change**
✅ **Corrupted/invalid state handled**
✅ **App works without localStorage**
✅ **No console errors**
✅ **No SSR hydration errors**
✅ **TypeScript compiles**
✅ **All tests pass**

---

## Files Modified

**Modified Files:**
- ✅ `hooks/useFlashCardDeck.ts` - Add persistence logic, helpers, useEffect

**No new files created** - V6 only modifies existing hook

---

## Demo Script

After V6 is complete, demo persistence:

1. **Show initial state:** "Starting fresh on card 1"
2. **Make changes:** "Let me navigate to card 12, flip to answer, and turn on shuffle"
3. **Show state:** "Open DevTools → you can see our state saved in localStorage"
4. **Refresh page:** "Watch what happens when I refresh..."
5. **State restored:** "We're back on card 12, answer is showing, shuffle is still on"
6. **Navigate in shuffle:** "And the shuffled order is exactly the same - completely restored"
7. **Test reset:** "Click Reset → back to card 1. Refresh → still on card 1"
8. **Test complex:** "Now flip, navigate, shuffle again, refresh → everything persists perfectly"

---

## Next Steps

**All slices complete!** 🎉

The flashcard app is now fully implemented:
- ✅ V1: Project setup with Next.js + React95
- ✅ V2: 3D card flip animation
- ✅ V3: Navigation with Previous/Next
- ✅ V4: Progress bar
- ✅ V5: Shuffle and reset
- ✅ V6: localStorage persistence

**Future enhancements (beyond scope):**
- Add categories/tags filtering
- Add dark mode toggle
- Add custom deck creation
- Add spaced repetition algorithm
- Add statistics/analytics
- Add export/import decks
- Add sound effects
- Add achievements/gamification

---

## Notes

**Design decisions:**
- localStorage over sessionStorage: State survives browser close
- JSON serialization: Simple, human-readable, debuggable
- Version field: Enables future schema migrations
- SSR-safe: Works with Next.js App Router
- Fail silently: App always works, even without persistence
- Immediate save: User never loses progress (debounce optional)

**localStorage vs alternatives:**
- **localStorage**: Perfect for this use case (simple, synchronous, persistent)
- **sessionStorage**: Would lose state on browser close (not ideal)
- **IndexedDB**: Overkill for ~200 bytes of data
- **Cookies**: Limited size, sent with requests (wasteful)
- **URL params**: Would make URLs messy, limited size

**Security considerations:**
- localStorage is domain-specific (safe from XSS across domains)
- No sensitive data stored (just flashcard position/state)
- No auth tokens or personal info
- JSON serialization safe for this data

**State size:**
```json
{
  "currentIndex": 11,              // ~2 bytes
  "isFlipped": true,               // ~6 bytes
  "isShuffled": true,              // ~7 bytes
  "shuffledIndices": [0,1,2...21], // ~60 bytes
  "version": 1                     // ~2 bytes
}
```
**Total: ~100-200 bytes** (localStorage limit: 5-10MB = plenty of room)

**Migration strategy (future):**
If we need to change state structure:
```typescript
const loadState = (): PersistedState | null => {
  const parsed = JSON.parse(stored);

  // Migrate old versions
  if (parsed.version === 1) {
    // Convert v1 to v2
    parsed.newField = defaultValue;
    parsed.version = 2;
  }

  // Current version
  if (parsed.version === STATE_VERSION) {
    return parsed;
  }

  return null; // Unsupported version
};
```
