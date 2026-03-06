# V1 Implementation Plan: Project Setup + Static Card Display

**Goal:** Next.js app with React95 showing first flashcard in Win98 window

**Demo:** User sees a Win98 window with the first JavaScript question visible. No navigation, no flip yet - just static display.

---

## Acceptance Criteria

- [x] Next.js app runs successfully on `localhost:3000`
- [x] React95 ThemeProvider wraps the app
- [x] First flashcard displays with Win98 styling
- [x] Window has titlebar with "JavaScript Flashcards"
- [x] Card shows question text in Win98 window
- [x] Design system CSS variables are loaded
- [x] TypeScript compiles with no errors
- [x] 20+ JavaScript flashcards defined in data file

---

## Step-by-Step Implementation

### Step 1: Create Next.js App with TypeScript

**Commands:**
```bash
cd /home/yunix/learning-agentic/ideas/roadmap.sh/Roadmap.sh/flashcard
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"
```

**Configuration selections:**
- TypeScript: Yes
- ESLint: Yes
- Tailwind CSS: Yes (we'll override with Win98 styles)
- App Router: Yes
- Import alias: Yes (@/*)

**Verify:**
```bash
npm run dev
# Should see Next.js default page at localhost:3000
```

---

### Step 2: Install React95

**Commands:**
```bash
npm install react95
```

**Verify:**
```bash
npm list react95
# Should show installed version
```

**Note:** React95 has built-in TypeScript support, no separate @types package needed.

---

### Step 3: Create Folder Structure

**Commands:**
```bash
mkdir -p components hooks data styles
```

**Result:**
```
flashcard/
├── app/
├── components/     ← New
├── hooks/          ← New
├── data/           ← New
├── styles/         ← New
├── public/
├── package.json
└── ...
```

---

### Step 4: Create Design System CSS Variables

**File:** `app/globals.css`

**Action:** Replace existing content with design system CSS

**Content:**
```css
/* Windows 98 Design System */

:root {
  /* Primary UI Colors */
  --win98-gray: #c0c0c0;
  --win98-dark-gray: #808080;
  --win98-light-gray: #dfdfdf;
  --win98-white: #ffffff;
  --win98-black: #000000;

  /* Titlebar Colors */
  --win98-titlebar-active: #000080;
  --win98-titlebar-text: #ffffff;

  /* Accent Colors */
  --win98-desktop-teal: #008080;
  --win98-selection-blue: #000080;

  /* Flashcard Specific */
  --card-question-title: #000080;
  --card-answer-title: #008000;
  --card-background: #ffffff;
  --card-text: #000000;

  /* Typography */
  --font-system: 'MS Sans Serif', 'Microsoft Sans Serif', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  --font-mono: 'Courier New', Courier, monospace;
  --font-size-title: 11px;
  --font-size-body: 13px;
  --font-size-button: 11px;
  --font-size-small: 10px;
  --font-weight-normal: 400;
  --font-weight-bold: 700;

  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --window-padding: 8px;
  --titlebar-height: 24px;
  --button-padding: 4px 12px;
  --card-padding: 24px;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--font-system);
  font-size: var(--font-size-body);
  background: var(--win98-desktop-teal);
  color: var(--win98-black);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Disable font smoothing for authentic Win98 look (optional) */
body {
  -webkit-font-smoothing: none;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeSpeed;
}
```

**Verify:** No syntax errors in CSS

---

### Step 5: Create Flashcard Data

**File:** `data/javascript-questions.ts`

**Content:**
```typescript
export interface FlashCard {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export const flashcards: FlashCard[] = [
  {
    id: '1',
    question: 'What is a closure in JavaScript?',
    answer: 'A closure is a function that has access to variables in its outer (enclosing) lexical scope, even after the outer function has returned.',
    category: 'Fundamentals'
  },
  {
    id: '2',
    question: 'What is the difference between let, const, and var?',
    answer: 'var is function-scoped and hoisted. let and const are block-scoped. const cannot be reassigned, but let can. All are hoisted, but let/const are in a "temporal dead zone" until initialized.',
    category: 'Variables'
  },
  {
    id: '3',
    question: 'What is event bubbling?',
    answer: 'Event bubbling is when an event starts at the target element and propagates up through its ancestors to the document root. You can stop it with event.stopPropagation().',
    category: 'DOM'
  },
  {
    id: '4',
    question: 'What is the difference between == and ===?',
    answer: '== performs type coercion before comparison. === (strict equality) compares both value and type without coercion. Always prefer === to avoid unexpected results.',
    category: 'Operators'
  },
  {
    id: '5',
    question: 'What is a Promise?',
    answer: 'A Promise is an object representing the eventual completion or failure of an asynchronous operation. It has three states: pending, fulfilled, or rejected.',
    category: 'Async'
  },
  {
    id: '6',
    question: 'What is the purpose of async/await?',
    answer: 'async/await provides syntactic sugar over Promises, making asynchronous code look and behave more like synchronous code. async functions always return a Promise.',
    category: 'Async'
  },
  {
    id: '7',
    question: 'What is the "this" keyword in JavaScript?',
    answer: 'this refers to the object that is executing the current function. Its value depends on how the function is called: method call, regular function, arrow function, or constructor.',
    category: 'Functions'
  },
  {
    id: '8',
    question: 'What are arrow functions?',
    answer: 'Arrow functions are a shorter syntax for writing functions. They do not have their own "this" binding, cannot be used as constructors, and do not have an arguments object.',
    category: 'Functions'
  },
  {
    id: '9',
    question: 'What is destructuring?',
    answer: 'Destructuring is a syntax for extracting values from arrays or properties from objects into distinct variables. Example: const { name, age } = person;',
    category: 'ES6+'
  },
  {
    id: '10',
    question: 'What is the spread operator?',
    answer: 'The spread operator (...) expands an iterable (like an array) into individual elements. Useful for copying arrays, merging objects, and passing arguments.',
    category: 'ES6+'
  },
  {
    id: '11',
    question: 'What is prototypal inheritance?',
    answer: 'JavaScript uses prototypal inheritance where objects can inherit properties and methods from other objects through the prototype chain.',
    category: 'OOP'
  },
  {
    id: '12',
    question: 'What is the difference between null and undefined?',
    answer: 'undefined means a variable has been declared but not assigned a value. null is an intentional assignment representing "no value". typeof null returns "object" (legacy bug).',
    category: 'Types'
  },
  {
    id: '13',
    question: 'What is hoisting?',
    answer: 'Hoisting is JavaScript\'s behavior of moving declarations to the top of their scope during compilation. Function declarations are fully hoisted; var is hoisted but not initialized.',
    category: 'Fundamentals'
  },
  {
    id: '14',
    question: 'What are template literals?',
    answer: 'Template literals use backticks (`) for strings and support multi-line strings and string interpolation with ${expression} syntax.',
    category: 'ES6+'
  },
  {
    id: '15',
    question: 'What is the event loop?',
    answer: 'The event loop is JavaScript\'s concurrency model. It continuously checks the call stack and task queue, executing tasks when the stack is empty.',
    category: 'Advanced'
  },
  {
    id: '16',
    question: 'What are higher-order functions?',
    answer: 'Higher-order functions are functions that take other functions as arguments or return functions. Examples: map, filter, reduce.',
    category: 'Functions'
  },
  {
    id: '17',
    question: 'What is the difference between map and forEach?',
    answer: 'map creates and returns a new array with transformed elements. forEach just iterates and returns undefined. Use map when you need a transformed array.',
    category: 'Arrays'
  },
  {
    id: '18',
    question: 'What is a callback function?',
    answer: 'A callback is a function passed as an argument to another function, to be executed later. Commonly used for async operations and event handlers.',
    category: 'Functions'
  },
  {
    id: '19',
    question: 'What is the DOM?',
    answer: 'The Document Object Model (DOM) is a programming interface for HTML documents. It represents the page structure as a tree of objects that can be manipulated with JavaScript.',
    category: 'DOM'
  },
  {
    id: '20',
    question: 'What is strict mode?',
    answer: '"use strict" enables strict mode, which catches common coding errors, prevents use of certain syntax, and makes JavaScript more secure and optimized.',
    category: 'Fundamentals'
  },
  {
    id: '21',
    question: 'What is JSON?',
    answer: 'JSON (JavaScript Object Notation) is a text format for storing and transporting data. Use JSON.parse() to convert JSON to objects and JSON.stringify() to convert objects to JSON.',
    category: 'Data'
  },
  {
    id: '22',
    question: 'What are modules in JavaScript?',
    answer: 'Modules let you split code into separate files with their own scope. Use export to expose values and import to consume them. ES6 modules use import/export syntax.',
    category: 'ES6+'
  }
];
```

**Verify:**
```bash
# TypeScript should compile without errors
npm run build
```

---

### Step 6: Create FlashCard Component

**File:** `components/FlashCard.tsx`

**Content:**
```typescript
'use client';

import { Window, WindowHeader, WindowContent } from 'react95';
import { FlashCard as FlashCardType } from '@/data/javascript-questions';

interface FlashCardProps {
  card: FlashCardType;
}

export default function FlashCard({ card }: FlashCardProps) {
  return (
    <div className="flashcard-container">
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
  );
}
```

**Verify:** Component exports correctly, no TypeScript errors

---

### Step 7: Add FlashCard Component Styles

**File:** `styles/flashcard.css`

**Content:**
```css
.flashcard-container {
  width: 450px;
  max-width: 90vw;
  height: 300px;
  margin: var(--space-md) auto;
}

.flashcard-window {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.question-header {
  background: linear-gradient(90deg, #000080 0%, #1084d0 100%) !important;
  color: var(--win98-titlebar-text) !important;
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-title);
}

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
}

.card-content p {
  max-width: 100%;
}

@media (max-width: 768px) {
  .flashcard-container {
    width: 90vw;
    height: auto;
    aspect-ratio: 3 / 2;
  }
}
```

---

### Step 8: Update Root Layout with React95 ThemeProvider

**File:** `app/layout.tsx`

**Content:**
```typescript
import type { Metadata } from 'next';
import { ThemeProvider } from 'react95';
import original from 'react95/dist/themes/original';
import 'react95/dist/styles.css';
import './globals.css';
import '@/styles/flashcard.css';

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

**Key points:**
- Import React95 theme and styles
- Wrap children with ThemeProvider
- Use 'original' theme (Windows 98 authentic colors)
- Import global CSS and component styles

---

### Step 9: Create Main Page

**File:** `app/page.tsx`

**Content:**
```typescript
'use client';

import { Window, WindowHeader, WindowContent } from 'react95';
import FlashCard from '@/components/FlashCard';
import { flashcards } from '@/data/javascript-questions';

export default function Home() {
  // V1: Just show the first card (index 0)
  const currentCard = flashcards[0];

  return (
    <main className="app-container">
      <Window className="main-window">
        <WindowHeader className="app-header">
          <span>JavaScript Flashcards</span>
        </WindowHeader>
        <WindowContent className="app-content">
          <FlashCard card={currentCard} />
        </WindowContent>
      </Window>
    </main>
  );
}
```

---

### Step 10: Add Main App Styles

**File:** `styles/app.css`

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
  min-height: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

@media (max-width: 768px) {
  .main-window {
    width: 95vw;
  }

  .app-content {
    min-height: 300px;
  }
}
```

**Then import in layout.tsx:**
```typescript
// Add to app/layout.tsx imports
import '@/styles/app.css';
```

---

### Step 11: Run Development Server

**Commands:**
```bash
npm run dev
```

**Expected result:**
- Server starts on `http://localhost:3000`
- No TypeScript errors
- No console errors

---

### Step 12: Verify Visual Output

**Open:** `http://localhost:3000`

**Expected UI:**
```
┌────────────────────────────────────────┐
│ JavaScript Flashcards         [_][□][×]│ ← Navy gradient titlebar
├────────────────────────────────────────┤
│                                        │
│  ┌──────────────────────────────────┐ │
│  │ Question               [_][□][×] │ │ ← Navy gradient
│  ├──────────────────────────────────┤ │
│  │                                  │ │
│  │ What is a closure in JavaScript?│ │
│  │                                  │ │
│  └──────────────────────────────────┘ │
│                                        │
└────────────────────────────────────────┘
```

**Check:**
- [x] Windows 98 styled window with titlebar
- [x] Navy blue gradient on titlebar
- [x] Flashcard displays inside main window
- [x] Question text is centered and readable
- [x] Fonts match MS Sans Serif style
- [x] Background is teal (Win98 desktop color)
- [x] Responsive on mobile (test with DevTools)

---

### Step 13: Test TypeScript Compilation

**Command:**
```bash
npm run build
```

**Expected:**
- ✓ No TypeScript errors
- ✓ No linting errors
- ✓ Build succeeds

---

### Step 14: Verify File Structure

**Final structure:**
```
flashcard/
├── app/
│   ├── layout.tsx          ✓ ThemeProvider setup
│   ├── page.tsx            ✓ Main page with first card
│   ├── globals.css         ✓ CSS variables
│   └── favicon.ico
├── components/
│   └── FlashCard.tsx       ✓ Card component
├── data/
│   └── javascript-questions.ts  ✓ 22 flashcards
├── styles/
│   ├── flashcard.css       ✓ Card styles
│   └── app.css             ✓ App layout styles
├── hooks/                  (empty, ready for V2+)
├── public/
├── package.json            ✓ react95 installed
├── tsconfig.json
└── next.config.js
```

---

## Testing Checklist

### Visual Tests
- [x] Window appears centered on screen
- [x] Titlebar has correct navy gradient
- [x] Question text is readable and centered
- [x] Window has proper Win98 borders/shadows
- [x] Desktop background is teal
- [x] Mobile: Window scales responsively

### Functional Tests
- [x] Page loads without errors
- [x] No console warnings/errors
- [x] TypeScript compiles successfully
- [x] Dev server hot-reloads on file changes

### Data Tests
- [x] flashcards array has 22 items
- [x] First card has id '1'
- [x] First card question displays correctly
- [x] TypeScript types are correct

---

## Troubleshooting

### Issue: React95 styles not loading
**Solution:** Ensure `import 'react95/dist/styles.css';` is in layout.tsx before other CSS imports

### Issue: Fonts don't look right
**Solution:** Check font-smoothing is disabled in globals.css and MS Sans Serif is loaded

### Issue: Window not centered
**Solution:** Verify body has `display: flex; align-items: center; justify-content: center;`

### Issue: TypeScript errors on React95 imports
**Solution:** Ensure react95 is installed and try restarting TS server

### Issue: Mobile layout broken
**Solution:** Check media queries in flashcard.css and app.css

---

## Completion Criteria

V1 is complete when:

✅ **All acceptance criteria met**
✅ **No TypeScript errors**
✅ **First flashcard displays in Win98 window**
✅ **Visual design matches design system**
✅ **Responsive on mobile/tablet/desktop**
✅ **Code is clean and well-structured**

---

## Next Steps

After V1 is complete and verified:
- **V2:** Add card flip animation
- **V3:** Add navigation (prev/next buttons)
- **V4:** Add progress bar
- **V5:** Add shuffle and reset
- **V6:** Add localStorage persistence
