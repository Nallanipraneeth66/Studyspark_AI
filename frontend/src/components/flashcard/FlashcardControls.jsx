import { ChevronLeft, ChevronRight, Check, BookmarkPlus, Shuffle, RotateCcw } from 'lucide-react';
import PremiumButton from '../ui/PremiumButton.jsx';

export default function FlashcardControls({
  onPrev, onNext, onMarkKnown, onMarkReview, onShuffle, onRestart,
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

        <PremiumButton
          variant="primary"
          size="md"
          className="flex-1 text-sm sm:text-base font-bold py-3.5 shadow-lg shadow-primary-500/25"
          onClick={onNext}
          disabled={isLast}
          icon={ChevronRight}
        >
          Next Card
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
