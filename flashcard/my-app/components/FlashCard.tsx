"use client";

import { Window, WindowContent, WindowHeader } from "react95";
import { FlashCard as FlashCardType } from "@/data/javascript-questions";

interface FlashCardProps {
  card: FlashCardType;
  isFlipped: boolean;
  onFlip: () => void;
  direction: "next" | "prev" | null;
}

export default function FlashCard({
  card,
  isFlipped,
  onFlip,
  direction,
}: FlashCardProps) {
  return (
    <div
      className="flashcard-container"
      onClick={onFlip}
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      aria-label={`Flashcard ${card.id}. ${
        isFlipped ? "Showing answer" : "Showing question"
      }. Click to flip.`}
      onKeyDown={(event) => {
        if (event.key === " " || event.key === "Enter") {
          event.preventDefault();
          onFlip();
        }
      }}
    >
      <div
        className={`flashcard ${isFlipped ? "flipped" : ""} ${
          direction === "next"
            ? "slide-in-right"
            : direction === "prev"
              ? "slide-in-left"
              : ""
        }`}
      >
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
