"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { flashcards, type FlashCard } from "@/data/javascript-questions";

interface DeckProgress {
  current: number;
  total: number;
  percentage: number;
}

interface PersistedState {
  currentIndex: number;
  isFlipped: boolean;
  isShuffled: boolean;
  shuffledIndices: number[];
  version: number;
}

interface UseFlashCardDeckReturn {
  currentCard: FlashCard;
  currentIndex: number;
  isFlipped: boolean;
  isShuffled: boolean;
  nextCard: () => void;
  prevCard: () => void;
  flipCard: () => void;
  toggleShuffle: () => void;
  resetDeck: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
  progress: DeckProgress;
  direction: "next" | "prev" | null;
}

const STORAGE_KEY = "flashcards-state";
const STATE_VERSION = 1;

const isStorageAvailable = (): boolean => {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    return "localStorage" in window && window.localStorage !== null;
  } catch {
    return false;
  }
};

const isValidShuffledIndices = (indices: number[], totalCards: number): boolean => {
  if (indices.length !== totalCards) {
    return false;
  }

  const seen = new Set<number>();
  for (const value of indices) {
    if (!Number.isInteger(value) || value < 0 || value >= totalCards || seen.has(value)) {
      return false;
    }
    seen.add(value);
  }

  return true;
};

const loadState = (totalCards: number): PersistedState | null => {
  if (!isStorageAvailable()) {
    return null;
  }

  try {
    const storedState = window.localStorage.getItem(STORAGE_KEY);
    if (!storedState) {
      return null;
    }

    const parsed = JSON.parse(storedState) as Partial<PersistedState>;

    if (
      parsed.version !== STATE_VERSION ||
      typeof parsed.currentIndex !== "number" ||
      typeof parsed.isFlipped !== "boolean" ||
      typeof parsed.isShuffled !== "boolean" ||
      !Array.isArray(parsed.shuffledIndices)
    ) {
      return null;
    }

    const maxIndex = Math.max(totalCards - 1, 0);
    const normalizedIndex = Number.isInteger(parsed.currentIndex)
      ? Math.min(Math.max(parsed.currentIndex, 0), maxIndex)
      : 0;

    const normalizedShuffledIndices = parsed.shuffledIndices.every((value) => typeof value === "number")
      ? (parsed.shuffledIndices as number[])
      : [];

    if (parsed.isShuffled && !isValidShuffledIndices(normalizedShuffledIndices, totalCards)) {
      return {
        currentIndex: 0,
        isFlipped: parsed.isFlipped,
        isShuffled: false,
        shuffledIndices: [],
        version: STATE_VERSION,
      };
    }

    return {
      currentIndex: normalizedIndex,
      isFlipped: parsed.isFlipped,
      isShuffled: parsed.isShuffled,
      shuffledIndices: parsed.isShuffled ? normalizedShuffledIndices : [],
      version: STATE_VERSION,
    };
  } catch (error) {
    console.warn("Failed to load flashcard state:", error);
    return null;
  }
};

const saveState = (state: PersistedState): void => {
  if (!isStorageAvailable()) {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("Failed to save flashcard state:", error);
  }
};

export function useFlashCardDeck(): UseFlashCardDeckReturn {
  const totalCards = flashcards.length;
  // Start with default state on both server and client to avoid hydration mismatch
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [shuffledIndices, setShuffledIndices] = useState<number[]>([]);
  const [direction, setDirection] = useState<"next" | "prev" | null>(null);

  // Load persisted state after hydration (client-side only)
  useEffect(() => {
    const persistedState = loadState(totalCards);
    if (persistedState) {
      setCurrentIndex(persistedState.currentIndex);
      setIsFlipped(persistedState.isFlipped);
      setIsShuffled(persistedState.isShuffled);
      setShuffledIndices(persistedState.shuffledIndices);
    }
  }, [totalCards]);

  const shuffleArray = useCallback((array: number[]): number[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }, []);

  const nextCard = useCallback(() => {
    if (currentIndex < totalCards - 1) {
      setDirection("next");
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  }, [currentIndex, totalCards]);

  const prevCard = useCallback(() => {
    if (currentIndex > 0) {
      setDirection("prev");
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  }, [currentIndex]);

  const flipCard = useCallback(() => {
    setIsFlipped((prevIsFlipped) => !prevIsFlipped);
  }, []);

  const toggleShuffle = useCallback(() => {
    if (!isShuffled) {
      const indices = Array.from({ length: totalCards }, (_, index) => index);
      setShuffledIndices(shuffleArray(indices));
      setIsShuffled(true);
    } else {
      setShuffledIndices([]);
      setIsShuffled(false);
    }

    setCurrentIndex(0);
    setIsFlipped(false);
  }, [isShuffled, shuffleArray, totalCards]);

  const resetDeck = useCallback(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, []);

  const currentCard = useMemo(() => {
    if (isShuffled && shuffledIndices.length > 0) {
      const shuffledIndex = shuffledIndices[currentIndex];
      return flashcards[shuffledIndex] ?? flashcards[currentIndex];
    }
    return flashcards[currentIndex];
  }, [currentIndex, isShuffled, shuffledIndices]);

  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < totalCards - 1;
  const progress = useMemo(
    () => ({
      current: currentIndex + 1,
      total: totalCards,
      percentage: ((currentIndex + 1) / totalCards) * 100,
    }),
    [currentIndex, totalCards],
  );

  useEffect(() => {
    if (direction) {
      const timer = setTimeout(() => {
        setDirection(null);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [direction]);

  useEffect(() => {
    saveState({
      currentIndex,
      isFlipped,
      isShuffled,
      shuffledIndices,
      version: STATE_VERSION,
    });
  }, [currentIndex, isFlipped, isShuffled, shuffledIndices]);

  return {
    currentCard,
    currentIndex,
    isFlipped,
    isShuffled,
    nextCard,
    prevCard,
    flipCard,
    toggleShuffle,
    resetDeck,
    canGoPrev,
    canGoNext,
    progress,
    direction,
  };
}
