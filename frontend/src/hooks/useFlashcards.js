import { useState, useCallback, useMemo } from 'react';

export function useFlashcards(flashcards = []) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownCards, setKnownCards] = useState(new Set());
  const [reviewCards, setReviewCards] = useState(new Set());
  const [cardOrder, setCardOrder] = useState(() => flashcards.map((_, i) => i));

  const totalCards = flashcards.length;
  const currentCardIndex = cardOrder[currentIndex];
  const currentCard = flashcards[currentCardIndex] || null;
  const progress = totalCards > 0 ? ((currentIndex + 1) / totalCards) * 100 : 0;

  const stats = useMemo(() => ({
    total: totalCards,
    known: knownCards.size,
    review: reviewCards.size,
    remaining: totalCards - knownCards.size - reviewCards.size,
  }), [totalCards, knownCards, reviewCards]);

  const next = useCallback(() => {
    setIsFlipped(false);
    setCurrentIndex(prev => Math.min(prev + 1, totalCards - 1));
  }, [totalCards]);

  const prev = useCallback(() => {
    setIsFlipped(false);
    setCurrentIndex(prev => Math.max(prev - 1, 0));
  }, []);

  const flip = useCallback(() => {
    setIsFlipped(prev => !prev);
  }, []);

  const markKnown = useCallback(() => {
    setKnownCards(prev => new Set([...prev, currentCardIndex]));
    setReviewCards(prev => {
      const next = new Set(prev);
      next.delete(currentCardIndex);
      return next;
    });
  }, [currentCardIndex]);

  const markReview = useCallback(() => {
    setReviewCards(prev => new Set([...prev, currentCardIndex]));
    setKnownCards(prev => {
      const next = new Set(prev);
      next.delete(currentCardIndex);
      return next;
    });
  }, [currentCardIndex]);

  const shuffle = useCallback(() => {
    setCardOrder(prev => {
      const shuffled = [...prev];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    });
    setCurrentIndex(0);
    setIsFlipped(false);
  }, []);

  const restart = useCallback(() => {
    setCardOrder(flashcards.map((_, i) => i));
    setCurrentIndex(0);
    setIsFlipped(false);
    setKnownCards(new Set());
    setReviewCards(new Set());
  }, [flashcards]);

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalCards - 1;
  const isKnown = knownCards.has(currentCardIndex);
  const isReview = reviewCards.has(currentCardIndex);

  return {
    currentCard, currentIndex, isFlipped, totalCards, progress, stats,
    isFirst, isLast, isKnown, isReview,
    next, prev, flip, markKnown, markReview, shuffle, restart,
  };
}
