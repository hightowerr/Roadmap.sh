# JavaScript Flashcards — Shaping Doc

## Frame

### Problem
- Learners need a way to practice JavaScript knowledge through active recall
- Static study materials don't provide interactive testing
- Modern web apps lack the nostalgic aesthetic that makes learning fun

### Outcome
- Users can flip through pre-defined JavaScript Q&A flashcards
- Progress is visible as users work through the deck
- UI evokes Windows 98 nostalgia

---

## Requirements (R)

| ID | Requirement | Status |
|----|-------------|--------|
| **R0** | Users can practice JavaScript knowledge through interactive flashcards | Core goal |
| **R1** | App contains pre-defined JavaScript questions and answers | Must-have |
| **R2** | Users can flip a card to reveal the answer | Must-have |
| **R3** | Users can navigate forward and backward through the deck | Must-have |
| **R4** | Progress indicator shows position in deck | Must-have |
| **R5** | UI uses nostalgic Windows 98 aesthetic | Must-have |
| **R6** | Only one flashcard visible at a time | Must-have |
| **R7** | Cards start with question side visible (answer hidden) | Must-have |
| **R8** | Progress persists across page refresh | Must-have |
| **R9** | Users can shuffle/randomize card order | Must-have |
| **R10** | Built with Next.js framework | Must-have |
| **R11** | State management is clean and maintainable | Must-have |
| **R12** | Components are reusable and well-architected | Must-have |

---

## Shapes

### A: 98.css Library with Context API

| Part | Mechanism |
|------|-----------|
| **A1** | Use 98.css library for Windows 98 UI components |
| **A2** | React Context + useReducer for state management |
| **A3** | localStorage for persistence (current index, shuffle state) |
| **A4** | Single Next.js page (app/page.tsx) |
| **A5** | Flashcard data as JSON constant in /data folder |
| **A6** | Reusable components: FlashCard, ProgressBar, NavigationButtons |

---

### B: Custom Win98 Components with Zustand

| Part | Mechanism |
|------|-----------|
| **B1** | Custom styled-components mimicking Windows 98 aesthetic |
| **B2** | Zustand for state management (lighter than Context) |
| **B3** | URL params + localStorage for persistence |
| **B4** | Single Next.js page (app/page.tsx) |
| **B5** | Flashcard data as TypeScript constants with types |
| **B6** | Reusable components: Card, Progress, Controls, Win98Window |

---

### C: React95 with Custom Hooks ✓ SELECTED

| Part | Mechanism |
|------|-----------|
| **C1** | React95 library for authentic Win98 components |
| **C2** | React hooks (useState, useEffect) + custom hook for flashcard logic |
| **C3** | localStorage for persistence |
| **C4** | Single Next.js page (app router) |
| **C5** | Flashcard data as typed JSON with validation |
| **C6** | Reusable components: FlashCardViewer, Win98ProgressBar, CardNavigation |

---

## Detail C: Concrete Implementation

Now let me break down Shape C into detailed components and mechanisms:

### Data Layer

| Part | Mechanism |
|------|-----------|
| **C1** | **Flashcard data structure** |
| C1.1 | TypeScript interface: `FlashCard { id: string, question: string, answer: string, category?: string }` |
| C1.2 | Data file: `/data/javascript-questions.ts` exports typed array of flashcards |
| C1.3 | Minimum 20 JavaScript Q&A pairs covering fundamentals, closures, promises, etc. |

### State Management

| Part | Mechanism |
|------|-----------|
| **C2** | **Custom hook: useFlashCardDeck** |
| C2.1 | State: `currentIndex`, `isFlipped`, `isShuffled`, `shuffledIndices` |
| C2.2 | Actions: `nextCard()`, `prevCard()`, `flipCard()`, `toggleShuffle()`, `resetDeck()` |
| C2.3 | Returns: current card, navigation methods, progress (current/total) |
| C2.4 | useEffect syncs state to localStorage on change |
| C2.5 | useEffect loads state from localStorage on mount (SSR-safe) |

### UI Components

| Part | Mechanism |
|------|-----------|
| **C3** | **FlashCard component** |
| C3.1 | Props: `question`, `answer`, `isFlipped`, `onFlip` |
| C3.2 | Uses React95 `Window` component as card container |
| C3.3 | Click/tap anywhere on card to flip |
| C3.4 | CSS flip animation (3D transform) |
| C3.5 | Question side: blue title bar "Question", answer side: green "Answer" |
| **C4** | **ProgressBar component** |
| C4.1 | Props: `current`, `total` |
| C4.2 | Uses React95 `ProgressBar` component |
| C4.3 | Shows "Card X of Y" text label |
| C4.4 | Percentage-based fill (current/total * 100) |
| **C5** | **NavigationControls component** |
| C5.1 | Props: `onPrev`, `onNext`, `onShuffle`, `isShuffled`, `canGoPrev`, `canGoNext` |
| C5.2 | Uses React95 `Button` components |
| C5.3 | Previous/Next buttons (disabled at deck boundaries) |
| C5.4 | Shuffle toggle button (pressed state when shuffled) |
| C5.5 | Reset button to restart deck |
| **C6** | **App layout** |
| C6.1 | React95 `ThemeProvider` wraps entire app |
| C6.2 | Main container: React95 `Window` with title "JavaScript Flashcards" |
| C6.3 | Layout: header (title), body (card + progress), footer (controls) |

### Styling & Polish

| Part | Mechanism |
|------|-----------|
| **C7** | **Win98 aesthetic details** |
| C7.1 | Use React95 default theme (original Windows 98 colors) |
| C7.2 | Window titlebar with minimize/maximize/close buttons (non-functional, decorative) |
| C7.3 | Proper padding/spacing matching Win98 dialog conventions |
| C7.4 | System font stack: MS Sans Serif fallback |

---

## Breadboard: Shape C

### UI Affordances

| ID | Affordance | Place | Wires Out |
|----|------------|-------|-----------|
| **U1** | Question/Answer text display | FlashCard | — |
| **U2** | Flip card click area | FlashCard | N1 |
| **U3** | Card flip animation (3D transform) | FlashCard | — |
| **U4** | Progress bar fill | ProgressBar | — |
| **U5** | "Card X of Y" label | ProgressBar | — |
| **U6** | Previous button | NavigationControls | N2 |
| **U7** | Next button | NavigationControls | N3 |
| **U8** | Shuffle toggle button | NavigationControls | N4 |
| **U9** | Reset button | NavigationControls | N5 |
| **U10** | Window chrome (title, borders) | App | — |

### Non-UI Affordances

| ID | Affordance | Place | Wires Out | Returns To |
|----|------------|-------|-----------|------------|
| **N1** | flipCard() method | useFlashCardDeck | state update | U1, U3 |
| **N2** | prevCard() method | useFlashCardDeck | state update | U1, U6, U7, N7 |
| **N3** | nextCard() method | useFlashCardDeck | state update | U1, U6, U7, N7 |
| **N4** | toggleShuffle() method | useFlashCardDeck | state update, N6 | U8, N7 |
| **N5** | resetDeck() method | useFlashCardDeck | state update | U1, U4, U5, N7 |
| **N6** | Shuffle algorithm (Fisher-Yates) | useFlashCardDeck | shuffledIndices | N7 |
| **N7** | getCurrentCard() selector | useFlashCardDeck | current flashcard | U1 |
| **N8** | getProgress() selector | useFlashCardDeck | {current, total} | U4, U5 |
| **N9** | localStorage.setItem | useFlashCardDeck (useEffect) | persist state | — |
| **N10** | localStorage.getItem | useFlashCardDeck (useEffect) | — | N1-N8 |
| **N11** | Flashcard data array | /data/javascript-questions.ts | flashcards[] | N7 |

### Wiring Diagram

```mermaid
flowchart TB
    subgraph app["PLACE: App (page.tsx)"]
        U10["U10: Window chrome"]

        subgraph flashcard["FlashCard Component"]
            U1["U1: Question/Answer display"]
            U2["U2: Click area"]
            U3["U3: Flip animation"]
        end

        subgraph progress["ProgressBar Component"]
            U4["U4: Progress fill"]
            U5["U5: Card X of Y label"]
        end

        subgraph nav["NavigationControls Component"]
            U6["U6: Previous button"]
            U7["U7: Next button"]
            U8["U8: Shuffle toggle"]
            U9["U9: Reset button"]
        end

        subgraph hook["useFlashCardDeck Hook"]
            N1["N1: flipCard()"]
            N2["N2: prevCard()"]
            N3["N3: nextCard()"]
            N4["N4: toggleShuffle()"]
            N5["N5: resetDeck()"]
            N6["N6: Shuffle algorithm"]
            N7["N7: getCurrentCard()"]
            N8["N8: getProgress()"]
            N9["N9: localStorage.setItem"]
            N10["N10: localStorage.getItem"]
        end

        N11["N11: Flashcard data"]
    end

    %% User interactions
    U2 -->|click| N1
    U6 -->|click| N2
    U7 -->|click| N3
    U8 -->|click| N4
    U9 -->|click| N5

    %% State updates trigger UI
    N1 -.->|isFlipped| U1
    N1 -.->|trigger| U3
    N2 -.->|currentIndex| U1
    N2 -.->|canGoPrev| U6
    N2 -.->|canGoNext| U7
    N3 -.->|currentIndex| U1
    N3 -.->|canGoPrev| U6
    N3 -.->|canGoNext| U7
    N4 -.->|isShuffled| U8
    N5 -.->|currentIndex| U1
    N5 -.->|progress| U4
    N5 -.->|progress| U5

    %% Data flow
    N4 --> N6
    N6 -.->|shuffledIndices| N7
    N11 -.->|flashcards| N7
    N7 -.->|current card| U1
    N8 -.->|{current, total}| U4
    N8 -.->|{current, total}| U5

    %% Persistence
    N2 --> N9
    N3 --> N9
    N4 --> N9
    N5 --> N9
    N10 -.->|restored state| N1
    N10 -.->|restored state| N2
    N10 -.->|restored state| N3
    N10 -.->|restored state| N4
    N10 -.->|restored state| N5

    %% Styling
    classDef ui fill:#ffb6c1,stroke:#d87093,color:#000
    classDef nonui fill:#d3d3d3,stroke:#808080,color:#000
    class U1,U2,U3,U4,U5,U6,U7,U8,U9,U10 ui
    class N1,N2,N3,N4,N5,N6,N7,N8,N9,N10,N11 nonui
```

**Legend:**
- **Pink nodes (U)** = UI affordances (things users see/interact with)
- **Grey nodes (N)** = Non-UI affordances (hooks, methods, data stores)
- **Solid lines** = Wires Out (calls, triggers, writes)
- **Dashed lines** = Returns To (return values, data reads)

---

## Fit Check (R × C)

| Req | Requirement | Status | C |
|-----|-------------|--------|---|
| R0 | Users can practice JavaScript knowledge through interactive flashcards | Core goal | ✅ |
| R1 | App contains pre-defined JavaScript questions and answers | Must-have | ✅ |
| R2 | Users can flip a card to reveal the answer | Must-have | ✅ |
| R3 | Users can navigate forward and backward through the deck | Must-have | ✅ |
| R4 | Progress indicator shows position in deck | Must-have | ✅ |
| R5 | UI uses nostalgic Windows 98 aesthetic | Must-have | ✅ |
| R6 | Only one flashcard visible at a time | Must-have | ✅ |
| R7 | Cards start with question side visible (answer hidden) | Must-have | ✅ |
| R8 | Progress persists across page refresh | Must-have | ✅ |
| R9 | Users can shuffle/randomize card order | Must-have | ✅ |
| R10 | Built with Next.js framework | Must-have | ✅ |
| R11 | State management is clean and maintainable | Must-have | ✅ |
| R12 | Components are reusable and well-architected | Must-have | ✅ |

**Notes:**
- All requirements satisfied by Shape C
