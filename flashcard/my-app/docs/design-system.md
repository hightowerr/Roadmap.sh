# JavaScript Flashcards — Windows 98 Design System

## Design Philosophy

**Aesthetic Direction:** Authentic Windows 98 Nostalgia
**Tone:** Playful yet functional, retro computing, educational
**Memorable Element:** The satisfying 3D card flip animation combined with pixel-perfect Win98 chrome

**Core Principle:** Don't parody Windows 98 — faithfully recreate it with modern polish. Every border, shadow, and color should feel like 1998.

---

## Color Palette

### Windows 98 System Colors

```css
:root {
  /* Primary UI Colors */
  --win98-gray: #c0c0c0;           /* Main background, button face */
  --win98-dark-gray: #808080;      /* Disabled text, shadows */
  --win98-light-gray: #dfdfdf;     /* Button highlights */
  --win98-white: #ffffff;          /* Window backgrounds, highlights */
  --win98-black: #000000;          /* Text, deep shadows */

  /* Titlebar Colors */
  --win98-titlebar-active: #000080;    /* Active window title - navy blue */
  --win98-titlebar-gradient: linear-gradient(
    90deg,
    #000080 0%,
    #1084d0 100%
  );
  --win98-titlebar-text: #ffffff;

  /* Accent Colors */
  --win98-desktop-teal: #008080;   /* Classic teal background */
  --win98-selection-blue: #000080; /* Selected items */
  --win98-focus-dotted: #000000;   /* Focus indicator */

  /* Interactive States */
  --win98-button-shadow-dark: #000000;
  --win98-button-shadow-light: #ffffff;
  --win98-button-face: #c0c0c0;

  /* Progress Bar */
  --win98-progress-bar: #000080;   /* Navy blue fill */
  --win98-progress-bg: #ffffff;

  /* Flashcard Specific */
  --card-question-title: #000080;  /* Navy - Question side */
  --card-answer-title: #008000;    /* Green - Answer side */
  --card-background: #ffffff;
  --card-text: #000000;
}
```

### Semantic Color Mapping

| Element | Color | Hex | Usage |
|---------|-------|-----|-------|
| App titlebar | Navy gradient | `#000080 → #1084d0` | Main window chrome |
| Card (Question) | Navy | `#000080` | Question titlebar |
| Card (Answer) | Green | `#008000` | Answer titlebar |
| Buttons | Gray | `#c0c0c0` | All buttons (Prev/Next/etc) |
| Progress fill | Navy | `#000080` | Progress bar fill |
| Text | Black | `#000000` | All body text |
| Background | White | `#ffffff` | Card content area |

---

## Typography

### Font Stack

Windows 98 used specific system fonts. Recreate with web-safe fallbacks:

```css
:root {
  /* System UI Font - Buttons, Labels, Titlebars */
  --font-system: 'MS Sans Serif', 'Microsoft Sans Serif',
                 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;

  /* Code/Monospace - For JavaScript code in answers */
  --font-mono: 'Courier New', Courier, monospace;

  /* Sizes (Windows 98 used small fonts!) */
  --font-size-title: 11px;    /* Window titlebars */
  --font-size-body: 13px;     /* Card content */
  --font-size-button: 11px;   /* Button labels */
  --font-size-small: 10px;    /* Progress label */

  /* Weights */
  --font-weight-normal: 400;
  --font-weight-bold: 700;
}
```

### Typography Scale

| Element | Font | Size | Weight | Case |
|---------|------|------|--------|------|
| Window title | MS Sans Serif | 11px | Bold | Title Case |
| Card content | MS Sans Serif | 13px | Normal | Sentence case |
| Code snippets | Courier New | 12px | Normal | As-is |
| Buttons | MS Sans Serif | 11px | Normal | Title Case |
| Progress label | MS Sans Serif | 10px | Normal | Sentence case |

### Text Rendering

```css
body {
  -webkit-font-smoothing: none;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeSpeed;
}
```

**Rationale:** Windows 98 didn't have font smoothing. Disable it for authenticity (optional - may reduce readability on modern displays).

---

## Spacing System

Windows 98 used consistent 8px-based spacing:

```css
:root {
  --space-xs: 4px;   /* Tight spacing */
  --space-sm: 8px;   /* Standard padding */
  --space-md: 16px;  /* Section spacing */
  --space-lg: 24px;  /* Large gaps */
  --space-xl: 32px;  /* Extra large */

  /* Window Chrome */
  --window-padding: 8px;
  --titlebar-height: 24px;
  --button-padding: 4px 12px;

  /* Component Spacing */
  --card-padding: 24px;
  --control-spacing: 8px; /* Gap between buttons */
}
```

### Spacing Application

| Context | Value | Usage |
|---------|-------|-------|
| Window internal padding | 8px | All sides of window content |
| Titlebar height | 24px | Fixed height |
| Card padding | 24px | Internal card content padding |
| Button gap | 8px | Space between navigation buttons |
| Section gap | 16px | Between card and progress bar |

---

## Component Specifications

### 1. Main Window (App Container)

**React95 Component:** `<Window>`

**Specs:**
- Width: 600px (desktop), 95vw (mobile)
- Shadow: Classic Win98 window shadow
- Titlebar: "JavaScript Flashcards" with system buttons
- Internal padding: 8px

**Structure:**
```tsx
<Window className="main-window">
  <WindowHeader>
    <span>JavaScript Flashcards</span>
    <Button size="sm" disabled>×</Button>
  </WindowHeader>
  <WindowContent>
    {/* App content */}
  </WindowContent>
</Window>
```

**Styling:**
```css
.main-window {
  width: 600px;
  max-width: 95vw;
  margin: 40px auto;
  box-shadow:
    inset -1px -1px 0 rgba(0,0,0,0.5),
    inset 1px 1px 0 rgba(255,255,255,0.9),
    2px 2px 8px rgba(0,0,0,0.3);
}
```

---

### 2. FlashCard Component

**Custom Component** (wraps React95 Window)

**Specs:**
- Dimensions: 450px × 300px (fixed aspect ratio)
- Flip animation: 600ms cubic-bezier
- Perspective: 1000px for 3D effect
- Click target: Entire card surface

**States:**
- **Front (Question):** Navy titlebar, question text
- **Back (Answer):** Green titlebar, answer text
- **Flipping:** 3D rotation on Y-axis

**Structure:**
```tsx
<div className="flashcard-container">
  <div className={`flashcard ${isFlipped ? 'flipped' : ''}`}>
    <div className="flashcard-face flashcard-front">
      <Window>
        <WindowHeader className="question-header">
          <span>Question</span>
        </WindowHeader>
        <WindowContent>
          {question}
        </WindowContent>
      </Window>
    </div>
    <div className="flashcard-face flashcard-back">
      <Window>
        <WindowHeader className="answer-header">
          <span>Answer</span>
        </WindowHeader>
        <WindowContent>
          {answer}
        </WindowContent>
      </Window>
    </div>
  </div>
</div>
```

**Animation CSS:**
```css
.flashcard-container {
  perspective: 1000px;
  width: 450px;
  height: 300px;
  cursor: pointer;
  user-select: none;
}

.flashcard {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 600ms cubic-bezier(0.4, 0.0, 0.2, 1);
  transform-style: preserve-3d;
}

.flashcard.flipped {
  transform: rotateY(180deg);
}

.flashcard-face {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.flashcard-front {
  transform: rotateY(0deg);
}

.flashcard-back {
  transform: rotateY(180deg);
}

.question-header {
  background: var(--win98-titlebar-gradient);
  color: var(--win98-titlebar-text);
}

.answer-header {
  background: linear-gradient(90deg, #008000 0%, #00c000 100%);
  color: var(--win98-titlebar-text);
}

.flashcard-container:hover {
  /* Subtle hint that it's clickable */
  filter: brightness(1.02);
}

.flashcard-container:active {
  /* Pressed state feedback */
  transform: scale(0.99);
  transition: transform 100ms;
}
```

**Interaction:**
- Click anywhere on card to flip
- No double-click required
- Smooth 3D rotation
- Backface hidden to prevent transparency issues

---

### 3. ProgressBar Component

**React95 Component:** `<ProgressBar>` + custom label

**Specs:**
- Width: 100% of container
- Height: 24px (React95 default)
- Fill color: Navy blue
- Label: "Card X of Y" below bar

**Structure:**
```tsx
<div className="progress-container">
  <ProgressBar
    value={current}
    total={total}
    className="win98-progress"
  />
  <div className="progress-label">
    Card {current} of {total}
  </div>
</div>
```

**Styling:**
```css
.progress-container {
  width: 100%;
  margin: var(--space-md) 0;
}

.win98-progress {
  width: 100%;
  height: 24px;
}

.progress-label {
  font-family: var(--font-system);
  font-size: var(--font-size-small);
  text-align: center;
  margin-top: var(--space-xs);
  color: var(--win98-black);
}
```

---

### 4. NavigationControls Component

**React95 Component:** `<Button>` (multiple)

**Specs:**
- Button size: Auto width with 4px/12px padding
- Gap between buttons: 8px
- Layout: Flexbox row, center-aligned
- States: Normal, Hover, Active, Disabled

**Buttons:**
1. **Previous** - Navigate to previous card
2. **Next** - Navigate to next card
3. **Shuffle** - Toggle shuffle mode (pressed state when active)
4. **Reset** - Return to first card

**Structure:**
```tsx
<div className="navigation-controls">
  <Button
    onClick={onPrev}
    disabled={!canGoPrev}
  >
    ‹ Prev
  </Button>

  <Button
    onClick={onNext}
    disabled={!canGoNext}
  >
    Next ›
  </Button>

  <Button
    onClick={onShuffle}
    active={isShuffled}
  >
    🔀 Shuffle
  </Button>

  <Button onClick={onReset}>
    ↻ Reset
  </Button>
</div>
```

**Styling:**
```css
.navigation-controls {
  display: flex;
  gap: var(--space-sm);
  justify-content: center;
  align-items: center;
  margin-top: var(--space-md);
}

.navigation-controls button {
  font-family: var(--font-system);
  font-size: var(--font-size-button);
  padding: var(--button-padding);
  min-width: 80px;
}

/* Disabled state (boundary detection) */
.navigation-controls button:disabled {
  color: var(--win98-dark-gray);
  cursor: not-allowed;
}

/* Active state (shuffle pressed) */
.navigation-controls button[aria-pressed="true"] {
  background: var(--win98-dark-gray);
  box-shadow: inset 2px 2px 3px rgba(0,0,0,0.5);
}
```

**Icons/Symbols:**
- Use Unicode arrows: `‹ › ↻`
- Shuffle emoji: `🔀` (authentic to Win98 era when emoji started appearing)

---

## Layout Structure

### Page Layout (app/page.tsx)

```
┌────────────────────────────────────────┐
│ JavaScript Flashcards         [_][□][×]│ ← React95 Window
├────────────────────────────────────────┤
│                                        │ ← 8px padding
│  ┌──────────────────────────────────┐ │
│  │ Question               [_][□][×] │ │ ← FlashCard (Window)
│  ├──────────────────────────────────┤ │
│  │                                  │ │
│  │  What is a closure in JS?       │ │ ← 24px padding
│  │                                  │ │
│  │                                  │ │
│  └──────────────────────────────────┘ │
│                                        │ ← 16px gap
│  ████████████░░░░░░░░░░░░░░░         │ ← ProgressBar
│            Card 3 of 20                │ ← Label (centered)
│                                        │ ← 16px gap
│     [‹ Prev] [Next ›] [🔀] [↻]       │ ← NavigationControls
│                                        │
└────────────────────────────────────────┘
```

**CSS Grid Layout:**
```css
.app-layout {
  display: grid;
  grid-template-rows: auto 1fr auto auto;
  gap: var(--space-md);
  padding: var(--window-padding);
  min-height: 500px;
}

.flashcard-section {
  display: flex;
  justify-content: center;
  align-items: center;
}

.progress-section {
  /* Auto height */
}

.controls-section {
  /* Auto height */
}
```

---

## Animations

### 1. Card Flip Animation

**Trigger:** Click on flashcard
**Duration:** 600ms
**Easing:** `cubic-bezier(0.4, 0.0, 0.2, 1)` (Material ease-out)
**Effect:** 3D rotation on Y-axis (180deg)

```css
@keyframes flipToAnswer {
  from { transform: rotateY(0deg); }
  to { transform: rotateY(180deg); }
}

@keyframes flipToQuestion {
  from { transform: rotateY(180deg); }
  to { transform: rotateY(0deg); }
}
```

**Micro-interaction:** Slight scale on click (0.99) for tactile feedback

### 2. Card Transition (Navigation)

**Trigger:** Next/Previous button click
**Duration:** 300ms
**Effect:** Fade + slight slide

```css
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
```

### 3. Page Load (Initial Reveal)

**Duration:** Staggered
**Effect:** Window appears with cascade

```css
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

.main-window {
  animation: windowAppear 400ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

.flashcard-container {
  animation: windowAppear 400ms cubic-bezier(0.34, 1.56, 0.64, 1) 100ms both;
}

.progress-container {
  animation: windowAppear 400ms cubic-bezier(0.34, 1.56, 0.64, 1) 200ms both;
}

.navigation-controls {
  animation: windowAppear 400ms cubic-bezier(0.34, 1.56, 0.64, 1) 300ms both;
}
```

**Easing:** Slight bounce (`cubic-bezier(0.34, 1.56, 0.64, 1)`) for playful Win98 feel

### 4. Button Interactions

**Hover:** Subtle brightness increase
**Active:** Inset shadow (pressed state)
**Disabled:** Grayed out, no interaction

```css
button:hover:not(:disabled) {
  filter: brightness(1.05);
  transition: filter 100ms;
}

button:active:not(:disabled) {
  box-shadow: inset 2px 2px 3px rgba(0,0,0,0.3);
  transform: translateY(1px);
}
```

---

## Responsive Behavior

### Desktop (≥768px)
- Card: 450px × 300px (fixed)
- Window: 600px width
- All features visible

### Tablet (481px - 767px)
- Card: 90vw × auto (maintain aspect ratio)
- Window: 95vw width
- Buttons stack if needed

### Mobile (≤480px)
- Card: 95vw × auto
- Window: 100vw (full width)
- Buttons vertical stack
- Smaller fonts for readability

```css
@media (max-width: 768px) {
  .flashcard-container {
    width: 90vw;
    height: auto;
    aspect-ratio: 3/2;
  }

  .main-window {
    width: 95vw;
    margin: 20px auto;
  }
}

@media (max-width: 480px) {
  .navigation-controls {
    flex-direction: column;
    gap: var(--space-xs);
  }

  .navigation-controls button {
    width: 100%;
  }

  :root {
    --font-size-body: 12px;
    --font-size-button: 10px;
  }
}
```

---

## Accessibility

### Keyboard Navigation

| Key | Action |
|-----|--------|
| `Space` / `Enter` | Flip current card |
| `Arrow Right` | Next card |
| `Arrow Left` | Previous card |
| `R` | Reset deck |
| `S` | Toggle shuffle |

### ARIA Labels

```tsx
<div
  className="flashcard-container"
  onClick={handleFlip}
  onKeyDown={handleKeyDown}
  role="button"
  tabIndex={0}
  aria-label={`Flashcard ${current} of ${total}. ${isFlipped ? 'Showing answer' : 'Showing question'}. Press space to flip.`}
>
  {/* Card content */}
</div>

<Button
  onClick={onPrev}
  disabled={!canGoPrev}
  aria-label="Previous flashcard"
>
  ‹ Prev
</Button>
```

### Focus Management

```css
/* Win98 had dotted focus indicators */
*:focus-visible {
  outline: 1px dotted var(--win98-black);
  outline-offset: 2px;
}

button:focus-visible {
  outline: 1px dotted var(--win98-black);
  outline-offset: -4px;
}
```

### Screen Reader Support

- Announce card number on navigation
- Announce flip state change
- Announce when reaching deck boundaries
- Progress updates

---

## Visual Polish

### Texture & Depth

Windows 98 used subtle textures and shadows:

```css
/* Optional: Add subtle noise texture to gray areas */
.win98-gray-bg {
  background:
    url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E"),
    var(--win98-gray);
}

/* Classic Win98 inset bevel */
.inset-bevel {
  box-shadow:
    inset -1px -1px 0 var(--win98-button-shadow-light),
    inset 1px 1px 0 var(--win98-button-shadow-dark);
}

/* Raised bevel (buttons) */
.raised-bevel {
  box-shadow:
    inset -1px -1px 0 var(--win98-button-shadow-dark),
    inset 1px 1px 0 var(--win98-button-shadow-light);
}
```

### Custom Cursor

```css
.flashcard-container {
  cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path d="M0,0 L0,16 L6,10 L10,16 L12,15 L8,9 L16,9 Z" fill="white" stroke="black"/></svg>'), pointer;
}
```

---

## File Structure

```
flashcard/
├── app/
│   ├── layout.tsx          # Root layout with React95 ThemeProvider
│   ├── page.tsx            # Main flashcard page
│   └── globals.css         # Design system CSS variables
├── components/
│   ├── FlashCard.tsx       # Flippable card component
│   ├── ProgressBar.tsx     # Progress indicator
│   └── NavigationControls.tsx  # Button controls
├── hooks/
│   └── useFlashCardDeck.ts # State management hook
├── data/
│   └── javascript-questions.ts  # Flashcard data
└── styles/
    └── win98.css           # Windows 98 specific styles
```

---

## Implementation Checklist

- [ ] Install React95: `npm install react95`
- [ ] Set up CSS variables (colors, spacing, typography)
- [ ] Create FlashCard component with flip animation
- [ ] Create ProgressBar component with React95
- [ ] Create NavigationControls with React95 Buttons
- [ ] Implement useFlashCardDeck hook
- [ ] Add keyboard navigation
- [ ] Add ARIA labels
- [ ] Test responsive breakpoints
- [ ] Add page load animations
- [ ] Polish micro-interactions
- [ ] Test localStorage persistence

---

## Next Steps

This design system provides the visual foundation. Ready to implement:

1. **V1**: Set up Next.js + React95, create static card display
2. **V2**: Add flip animation
3. **V3**: Wire up navigation
4. **V4**: Add progress bar
5. **V5**: Implement shuffle/reset
6. **V6**: Add persistence

Would you like me to start implementing V1?
