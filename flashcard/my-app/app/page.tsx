"use client";

import { useEffect } from "react";
import { Window, WindowContent, WindowHeader } from "react95";
import FlashCard from "@/components/FlashCard";
import NavigationControls from "@/components/NavigationControls";
import ProgressBar from "@/components/ProgressBar";
import { useFlashCardDeck } from "@/hooks/useFlashCardDeck";

export default function Home() {
  const {
    currentCard,
    isFlipped,
    isShuffled,
    flipCard,
    nextCard,
    prevCard,
    toggleShuffle,
    resetDeck,
    canGoPrev,
    canGoNext,
    progress,
    direction,
  } = useFlashCardDeck();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditableTarget =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable;

      if (isEditableTarget) {
        return;
      }

      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      if (event.key === "ArrowRight" && canGoNext) {
        nextCard();
      }

      if (event.key === "ArrowLeft" && canGoPrev) {
        prevCard();
      }

      if (event.key === "s" || event.key === "S") {
        toggleShuffle();
      }

      if (event.key === "r" || event.key === "R") {
        resetDeck();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextCard, prevCard, toggleShuffle, resetDeck, canGoNext, canGoPrev]);

  return (
    <main className="app-container">
      <Window className="main-window with-texture">
        <WindowHeader className="app-header">
          <span>JavaScript Flashcards</span>
        </WindowHeader>
        <WindowContent className="app-content">
          <FlashCard
            card={currentCard}
            isFlipped={isFlipped}
            onFlip={flipCard}
            direction={direction}
          />
          <ProgressBar
            current={progress.current}
            total={progress.total}
            percentage={progress.percentage}
          />
          <NavigationControls
            onPrev={prevCard}
            onNext={nextCard}
            onShuffle={toggleShuffle}
            onReset={resetDeck}
            canGoPrev={canGoPrev}
            canGoNext={canGoNext}
            isShuffled={isShuffled}
          />
        </WindowContent>
      </Window>
    </main>
  );
}
