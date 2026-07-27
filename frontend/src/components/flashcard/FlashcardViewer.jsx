import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { CheckCircle2, BookmarkPlus, Layers, ArrowLeft } from 'lucide-react';
import { useFlashcards } from '../../hooks/useFlashcards.js';
import FlashcardItem from './FlashcardItem.jsx';
import FlashcardControls from './FlashcardControls.jsx';
import FlashcardCompletion from './FlashcardCompletion.jsx';
import ProgressBar from '../ui/ProgressBar.jsx';
import GlassButton from '../ui/GlassButton.jsx';
import GlassCard from '../ui/GlassCard.jsx';

export default function FlashcardViewer({ data }) {
  const navigate = useNavigate();
  const {
    currentCard, currentIndex, isFlipped, totalCards, progress, stats,
    isFirst, isLast, isKnown, isReview,
    next, prev, flip, markKnown, markReview, shuffle, restart,
  } = useFlashcards(data.flashcards);

  // Keyboard navigation shortcuts
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      switch (e.key) {
        case 'ArrowLeft':
          prev();
          break;
        case 'ArrowRight':
          next();
          break;
        case ' ':
        case 'Enter':
          e.preventDefault();
          flip();
          break;
        case 'k':
        case 'K':
          markKnown();
          break;
        case 'r':
        case 'R':
          markReview();
          break;
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prev, next, flip, markKnown, markReview]);

  const isSessionComplete = stats.known + stats.review === totalCards && totalCards > 0;

  if (isSessionComplete && isLast) {
    return (
      <FlashcardCompletion
        stats={stats}
        onRestart={restart}
        onGoHome={() => navigate('/')}
      />
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <GlassButton variant="ghost" size="sm" onClick={() => navigate('/')} icon={ArrowLeft}>
          Back to Home
        </GlassButton>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded-full glass text-xs font-semibold text-white/80 flex items-center gap-1.5 border-white/10">
            <Layers className="w-3.5 h-3.5 text-primary-400" />
            <span>Card {currentIndex + 1} of {totalCards}</span>
          </div>

          {stats.known > 0 && (
            <div className="px-3 py-1 rounded-full glass-pill text-xs font-semibold text-emerald-300 border-emerald-500/30 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{stats.known}</span>
            </div>
          )}

          {stats.review > 0 && (
            <div className="px-3 py-1 rounded-full glass-pill text-xs font-semibold text-amber-300 border-amber-500/30 flex items-center gap-1">
              <BookmarkPlus className="w-3.5 h-3.5" />
              <span>{stats.review}</span>
            </div>
          )}
        </div>
      </div>

      {/* Title */}
      <div className="text-center">
        <h1 className="text-2xl sm:text-4xl font-extrabold gradient-text">{data.title}</h1>
      </div>

      {/* Progress Bar */}
      <ProgressBar value={progress} showLabel />

      {/* 3D Flashcard Item */}
      <FlashcardItem
        card={currentCard}
        isFlipped={isFlipped}
        onFlip={flip}
        isKnown={isKnown}
        isReview={isReview}
      />

      {/* Controls */}
      <FlashcardControls
        onPrev={prev}
        onNext={next}
        onMarkKnown={markKnown}
        onMarkReview={markReview}
        onShuffle={shuffle}
        onRestart={restart}
        isFirst={isFirst}
        isLast={isLast}
        isKnown={isKnown}
        isReview={isReview}
      />

      {/* Keyboard Shortcut Hint */}
      <GlassCard variant="subtle" className="p-3 text-center text-xs text-white/40 space-x-3">
        <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/70">←</kbd> <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/70">→</kbd> Navigate</span>
        <span>•</span>
        <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/70">Space</kbd> Flip</span>
        <span>•</span>
        <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/70">K</kbd> Known</span>
        <span>•</span>
        <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/70">R</kbd> Review</span>
      </GlassCard>
    </div>
  );
}
