# JavaScript Flashcards — Big Picture

**Selected shape:** C (React95 with Custom Hooks)

---

## Frame

### Problem

- Learners need a way to practice JavaScript knowledge through active recall
- Static study materials don't provide interactive testing
- Modern web apps lack the nostalgic aesthetic that makes learning fun

### Outcome

- Users can flip through pre-defined JavaScript Q&A flashcards
- Progress is visible as users work through the deck
- UI evokes Windows 98 nostalgia
- State persists across sessions
- Deck can be shuffled for varied practice

---

## Shape

### Fit Check (R × C)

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

### Parts

| Part | Mechanism | Flag |
|------|-----------|:----:|
| **C1** | **Flashcard data structure** | |
| C1.1 | TypeScript interface: `FlashCard { id, question, answer, category? }` | |
| C1.2 | Data file: `/data/javascript-questions.ts` with typed array | |
| C1.3 | Minimum 20 JavaScript Q&A pairs | |
| **C2** | **Custom hook: useFlashCardDeck** | |
| C2.1 | State: `currentIndex`, `isFlipped`, `isShuffled`, `shuffledIndices` | |
| C2.2 | Actions: `nextCard()`, `prevCard()`, `flipCard()`, `toggleShuffle()`, `resetDeck()` | |
| C2.3 | Returns: current card, navigation methods, progress | |
| C2.4 | useEffect syncs state to localStorage | |
| C2.5 | useEffect loads state from localStorage (SSR-safe) | |
| **C3** | **FlashCard component** | |
| C3.1 | Props: `question`, `answer`, `isFlipped`, `onFlip` | |
| C3.2 | React95 `Window` component as card container | |
| C3.3 | Click/tap anywhere to flip | |
| C3.4 | CSS flip animation (3D transform) | |
| C3.5 | Blue titlebar for question, green for answer | |
| **C4** | **ProgressBar component** | |
| C4.1 | Props: `current`, `total` | |
| C4.2 | React95 `ProgressBar` component | |
| C4.3 | "Card X of Y" text label | |
| C4.4 | Percentage-based fill | |
| **C5** | **NavigationControls component** | |
| C5.1 | Props: `onPrev`, `onNext`, `onShuffle`, `isShuffled`, etc. | |
| C5.2 | React95 `Button` components | |
| C5.3 | Previous/Next buttons (disabled at boundaries) | |
| C5.4 | Shuffle toggle button (pressed state when active) | |
| C5.5 | Reset button to restart deck | |
| **C6** | **App layout** | |
| C6.1 | React95 `ThemeProvider` wraps app | |
| C6.2 | Main container: React95 `Window` with title | |
| C6.3 | Layout: header, body (card + progress), footer (controls) | |
| **C7** | **Win98 aesthetic details** | |
| C7.1 | React95 default theme (Windows 98 colors) | |
| C7.2 | Window titlebar with decorative buttons | |
| C7.3 | Win98 dialog padding/spacing | |
| C7.4 | MS Sans Serif font fallback | |

### Breadboard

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

## Slices

### Sliced Breadboard

```mermaid
flowchart TB
    subgraph slice1["V1: STATIC CARD DISPLAY"]
        U10["U10: Window chrome"]
        U1["U1: Question/Answer display"]
        N7["N7: getCurrentCard()"]
        N11["N11: Flashcard data"]
    end

    subgraph slice2["V2: CARD FLIP"]
        U2["U2: Click area"]
        U3["U3: Flip animation"]
        N1["N1: flipCard()"]
    end

    subgraph slice3["V3: NAVIGATION"]
        U6["U6: Previous button"]
        U7["U7: Next button"]
        N2["N2: prevCard()"]
        N3["N3: nextCard()"]
    end

    subgraph slice4["V4: PROGRESS BAR"]
        U4["U4: Progress fill"]
        U5["U5: Card X of Y"]
        N8["N8: getProgress()"]
    end

    subgraph slice5["V5: SHUFFLE & RESET"]
        U8["U8: Shuffle toggle"]
        U9["U9: Reset button"]
        N4["N4: toggleShuffle()"]
        N5["N5: resetDeck()"]
        N6["N6: Shuffle algorithm"]
    end

    subgraph slice6["V6: PERSISTENCE"]
        N9["N9: localStorage.setItem"]
        N10["N10: localStorage.getItem"]
    end

    %% Force slice ordering
    slice1 ~~~ slice2 ~~~ slice3 ~~~ slice4 ~~~ slice5 ~~~ slice6

    %% Cross-slice wiring
    U2 -->|click| N1
    U6 -->|click| N2
    U7 -->|click| N3
    U8 -->|click| N4
    U9 -->|click| N5
    N1 -.->|isFlipped| U1
    N1 -.->|trigger| U3
    N2 -.->|currentIndex| U1
    N3 -.->|currentIndex| U1
    N4 --> N6
    N6 -.->|shuffledIndices| N7
    N11 -.->|flashcards| N7
    N7 -.->|current card| U1
    N8 -.->|progress| U4
    N8 -.->|progress| U5
    N2 --> N9
    N3 --> N9
    N4 --> N9
    N5 --> N9
    N10 -.->|state| N1
    N10 -.->|state| N2

    %% Slice styling
    style slice1 fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
    style slice2 fill:#e3f2fd,stroke:#2196f3,stroke-width:2px
    style slice3 fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style slice4 fill:#f3e5f5,stroke:#9c27b0,stroke-width:2px
    style slice5 fill:#fff8e1,stroke:#ffc107,stroke-width:2px
    style slice6 fill:#fce4ec,stroke:#e91e63,stroke-width:2px

    %% Node styling
    classDef ui fill:#ffb6c1,stroke:#d87093,color:#000
    classDef nonui fill:#d3d3d3,stroke:#808080,color:#000
    class U1,U2,U3,U4,U5,U6,U7,U8,U9,U10 ui
    class N1,N2,N3,N4,N5,N6,N7,N8,N9,N10,N11 nonui
```

### Slices Grid

|  |  |  |
|:--|:--|:--|
| **[V1: PROJECT SETUP + STATIC CARD](./v1-plan.md)**<br>⏳ PENDING<br><br>• Create Next.js app + TypeScript<br>• Install React95 package<br>• Set up ThemeProvider & CSS vars<br>• Create flashcard data (20+ cards)<br>• Display first card in Win98 window<br><br>*Demo: See first JavaScript question in Win98 window* | **[V2: CARD FLIP](./v2-plan.md)**<br>⏳ PENDING<br><br>• Add isFlipped state<br>• Click handler on card<br>• 3D flip animation CSS<br>• Show question/answer sides<br>• Color-coded titlebars<br><br>*Demo: Click card to flip and see answer* | **[V3: NAVIGATION](./v3-plan.md)**<br>⏳ PENDING<br><br>• Create useFlashCardDeck hook<br>• Previous/Next buttons<br>• NavigationControls component<br>• Boundary detection<br>• Auto-reset flip on navigate<br><br>*Demo: Navigate through full deck* |
| **[V4: PROGRESS BAR](./v4-plan.md)**<br>⏳ PENDING<br><br>• ProgressBar component<br>• React95 ProgressBar<br>• getProgress() in hook<br>• "Card X of Y" label<br>• Wire to navigation<br><br>*Demo: Progress updates as you navigate* | **[V5: SHUFFLE & RESET](./v5-plan.md)**<br>⏳ PENDING<br><br>• Add shuffle state to hook<br>• Fisher-Yates algorithm<br>• Shuffle/Reset buttons<br>• Pressed state on Shuffle<br>• Update getCurrentCard logic<br><br>*Demo: Randomize deck, reset to card 1* | **[V6: PERSISTENCE](./v6-plan.md)**<br>⏳ PENDING<br><br>• Load from localStorage (mount)<br>• Save to localStorage (changes)<br>• SSR-safe checks<br>• Validate loaded state<br>• • &nbsp;<br><br>*Demo: Refresh page, state restored* |
