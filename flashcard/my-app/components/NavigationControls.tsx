"use client";

import { Button } from "react95";

interface NavigationControlsProps {
  onPrev: () => void;
  onNext: () => void;
  onShuffle: () => void;
  onReset: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
  isShuffled: boolean;
}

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
