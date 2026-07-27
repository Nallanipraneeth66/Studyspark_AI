import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { CheckCircle2, BookmarkPlus, Layers, ArrowLeft } from 'lucide-react';
import { useFlashcards } from '../../hooks/useFlashcards.js';
import { useStudy } from '../../context/StudyContext.jsx';
import { useApi } from '../../hooks/useApi.js';
import { generateQuiz } from '../../services/api.js';
import { validateQuizData } from '../../utils/validators.js';
import FlashcardItem from './FlashcardItem.jsx';
import FlashcardControls from './FlashcardControls.jsx';
import FlashcardCompletion from './FlashcardCompletion.jsx';
import ProgressBar from '../ui/ProgressBar.jsx';
import PremiumButton from '../ui/PremiumButton.jsx';
import GlassCard from '../ui/GlassCard.jsx';
import LoadingSpinner from '../ui/LoadingSpinner.jsx';

export default function FlashcardViewer({ data }) {
  const navigate = useNavigate();
  const { studyConfig, saveQuiz } = useStudy();
  const quizApi = useApi(generateQuiz);
  const [showCompletion, setShowCompletion] = useState(false);

  const {
    currentCard, currentIndex, isFlipped, totalCards, progress, stats,
    isFirst, isLast, isKnown, isReview,
    next, prev, flip, markKnown, markReview, shuffle, restart,
  } = useFlashcards(data.flashcards);

  const handleNextClick = () => {
    if (isLast) {
      setShowCompletion(true);
    } else {
      next();
    }
  };

  const handleRestartDeck = () => {
    setShowCompletion(false);
    restart();
  };

  // Keyboard navigation shortcuts
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      switch (e.key) {
        case 'ArrowLeft':
          prev();
          break;
        case 'ArrowRight':
          handleNextClick();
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
  }, [prev, isLast, flip, markKnown, markReview, next]);

  const handleTakeQuizOnTopic = async () => {
    const topicToUse = studyConfig?.topic || data.title || 'Study Topic';
    const diffToUse = studyConfig?.difficulty || 'medium';
    const countToUse = studyConfig?.count || 10;

    const result = await quizApi.execute(topicToUse, diffToUse, countToUse);
    if (result && validateQuizData(result)) {
      saveQuiz(result, { topic: topicToUse, difficulty: diffToUse, count: countToUse });
      navigate('/quiz');
    }
  };

  const isSessionComplete = showCompletion || (stats.known + stats.review === totalCards && totalCards > 0);

  if (quizApi.isLoading) {
    return (
      <div className="w-full max-w-lg mx-auto py-12">
        <LoadingSpinner message="Generating your quiz on this topic..." />
      </div>
    );
  }

  if (isSessionComplete) {
    return (
      <FlashcardCompletion
        stats={stats}
        onRestart={handleRestartDeck}
        onGoHome={() => navigate('/')}
        onTakeQuiz={handleTakeQuizOnTopic}
        isGeneratingQuiz={quizApi.isLoading}
      />
    );
  }

  return (
    <div className="w-full max-w-[800px] mx-auto space-y-7 flex flex-col items-center">
      {/* Top Header Row - Top Left Back Button */}
      <div className="w-full flex items-center justify-between gap-4">
        <PremiumButton
          variant="glass"
          size="md"
          className="px-5 py-2.5 font-bold text-sm text-white hover:text-white border-white/20 hover:border-primary-400/50 shadow-md shrink-0"
          onClick={() => navigate('/')}
          icon={ArrowLeft}
        >
          Back to Home
        </PremiumButton>

        {/* Card Counter & Badges */}
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-full glass-pill text-xs sm:text-sm font-bold text-white/90 flex items-center gap-2 border-white/15 shadow-md">
            <Layers className="w-4 h-4 text-primary-400" />
            <span>Card {currentIndex + 1} of {totalCards}</span>
          </div>

          {stats.known > 0 && (
            <div className="px-3.5 py-1.5 rounded-full glass-pill text-xs sm:text-sm font-bold text-emerald-300 border-emerald-500/30 flex items-center gap-1.5 shadow-md">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{stats.known}</span>
            </div>
          )}

          {stats.review > 0 && (
            <div className="px-3.5 py-1.5 rounded-full glass-pill text-xs sm:text-sm font-bold text-amber-300 border-amber-500/30 flex items-center gap-1.5 shadow-md">
              <BookmarkPlus className="w-4 h-4 text-amber-400" />
              <span>{stats.review}</span>
            </div>
          )}
        </div>
      </div>

      {/* Deck Title */}
      <div className="w-full text-left space-y-1">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight gradient-text break-words">{data.title}</h1>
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

      {/* Action Controls */}
      <FlashcardControls
        onPrev={prev}
        onNext={handleNextClick}
        onMarkKnown={markKnown}
        onMarkReview={markReview}
        onShuffle={shuffle}
        onRestart={restart}
        onTakeQuiz={handleTakeQuizOnTopic}
        isFirst={isFirst}
        isLast={isLast}
        isKnown={isKnown}
        isReview={isReview}
      />

      {/* Keyboard Shortcut Hint Bar */}
      <GlassCard variant="subtle" className="w-full p-4 text-center text-sm font-medium text-white/70 space-x-3">
        <span><kbd className="px-2 py-0.5 rounded bg-white/10 text-white font-bold">←</kbd> <kbd className="px-2 py-0.5 rounded bg-white/10 text-white font-bold">→</kbd> Navigate</span>
        <span>•</span>
        <span><kbd className="px-2 py-0.5 rounded bg-white/10 text-white font-bold">Space</kbd> Flip</span>
        <span>•</span>
        <span><kbd className="px-2 py-0.5 rounded bg-white/10 text-white font-bold">K</kbd> Known</span>
        <span>•</span>
        <span><kbd className="px-2 py-0.5 rounded bg-white/10 text-white font-bold">R</kbd> Review</span>
      </GlassCard>
    </div>
  );
}
