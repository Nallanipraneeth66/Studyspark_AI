import { ChevronLeft, ChevronRight, Check, BookmarkPlus, Shuffle, RotateCcw } from 'lucide-react';
import GlassButton from '../ui/GlassButton.jsx';

export default function FlashcardControls({
  onPrev, onNext, onMarkKnown, onMarkReview, onShuffle, onRestart,
  isFirst, isLast, isKnown, isReview,
}) {
  return (
    <div className="space-y-4 max-w-xl mx-auto">
      {/* Primary Navigation */}
      <div className="flex items-center justify-between gap-4">
        <GlassButton
          variant="secondary"
          size="md"
          onClick={onPrev}
          disabled={isFirst}
          icon={ChevronLeft}
        >
          Previous
        </GlassButton>

        <GlassButton
          variant="primary"
          size="md"
          onClick={onNext}
          disabled={isLast}
          icon={ChevronRight}
        >
          Next
        </GlassButton>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-center gap-2.5 flex-wrap pt-2">
        <GlassButton
          variant={isKnown ? 'success' : 'secondary'}
          size="sm"
          onClick={onMarkKnown}
          icon={Check}
        >
          {isKnown ? 'Known ✓' : 'Mark Known'}
        </GlassButton>

        <GlassButton
          variant={isReview ? 'danger' : 'secondary'}
          size="sm"
          onClick={onMarkReview}
          icon={BookmarkPlus}
        >
          {isReview ? 'Review ✓' : 'Review Later'}
        </GlassButton>

        <GlassButton
          variant="ghost"
          size="sm"
          onClick={onShuffle}
          icon={Shuffle}
        >
          Shuffle
        </GlassButton>

        <GlassButton
          variant="ghost"
          size="sm"
          onClick={onRestart}
          icon={RotateCcw}
        >
          Restart
        </GlassButton>
      </div>
    </div>
  );
}
