import { ChevronLeft, ChevronRight, Check, BookmarkPlus, Shuffle, RotateCcw, Brain } from 'lucide-react';
import PremiumButton from '../ui/PremiumButton.jsx';

export default function FlashcardControls({
  onPrev, onNext, onMarkKnown, onMarkReview, onShuffle, onRestart, onTakeQuiz,
  isFirst, isLast, isKnown, isReview,
}) {
  return (
    <div className="space-y-4 w-full max-w-2xl mx-auto">
      {/* Primary Navigation Buttons */}
      <div className="flex items-center justify-between gap-4">
        <PremiumButton
          variant="glass"
          size="md"
          className="flex-1 text-sm sm:text-base font-bold py-3.5"
          onClick={onPrev}
          disabled={isFirst}
          icon={ChevronLeft}
        >
          Previous
        </PremiumButton>

        {/* On last card, button triggers Finish & Quiz completion screen! */}
        <PremiumButton
          variant="primary"
          size="md"
          className="flex-1 text-sm sm:text-base font-bold py-3.5 shadow-lg shadow-primary-500/25"
          onClick={onNext}
          icon={isLast ? Brain : ChevronRight}
        >
          {isLast ? 'Finish & Take Quiz' : 'Next Card'}
        </PremiumButton>
      </div>

      {/* Action Toolbar */}
      <div className="flex items-center justify-center gap-3 flex-wrap pt-2">
        <PremiumButton
          variant={isKnown ? 'success' : 'glass'}
          size="sm"
          onClick={onMarkKnown}
          icon={Check}
        >
          {isKnown ? 'Known ✓' : 'Mark Known'}
        </PremiumButton>

        <PremiumButton
          variant={isReview ? 'danger' : 'glass'}
          size="sm"
          onClick={onMarkReview}
          icon={BookmarkPlus}
        >
          {isReview ? 'Review ✓' : 'Review Later'}
        </PremiumButton>

        {onTakeQuiz && (
          <PremiumButton
            variant="secondary"
            size="sm"
            onClick={onTakeQuiz}
            icon={Brain}
          >
            Take Quiz Now
          </PremiumButton>
        )}

        <PremiumButton
          variant="secondary"
          size="sm"
          onClick={onShuffle}
          icon={Shuffle}
        >
          Shuffle
        </PremiumButton>

        <PremiumButton
          variant="ghost"
          size="sm"
          onClick={onRestart}
          icon={RotateCcw}
        >
          Restart
        </PremiumButton>
      </div>
    </div>
  );
}
