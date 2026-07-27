import { RotateCcw, CheckCircle2, BookmarkPlus } from 'lucide-react';
import { playSound } from '../../utils/soundEngine.js';

export default function FlashcardItem({ card, isFlipped, onFlip, isKnown, isReview }) {
  if (!card) return null;

  const handleFlip = (e) => {
    playSound('flip');
    onFlip(e);
  };

  return (
    <div
      className="flashcard-scene w-full max-w-xl mx-auto h-80 sm:h-96 cursor-pointer select-none"
      onClick={handleFlip}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleFlip(e);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={isFlipped ? 'Show question' : 'Show answer'}
    >
      <div className={`flashcard-inner ${isFlipped ? 'flipped' : ''}`}>
        {/* Front - Question */}
        <div className="flashcard-face glass-strong border-white/20 hover:border-white/30 transition-all shadow-2xl relative p-6 sm:p-8 flex flex-col justify-between">
          {/* Status Badges */}
          <div className="w-full flex items-center justify-between gap-2 shrink-0">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-400 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20">
              Question
            </span>

            <div className="flex items-center gap-1.5">
              {isKnown && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Known
                </span>
              )}
              {isReview && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
                  <BookmarkPlus className="w-3.5 h-3.5" /> Review
                </span>
              )}
            </div>
          </div>

          <div className="my-auto overflow-y-auto max-h-[180px] sm:max-h-[220px] px-2 py-1 w-full text-center">
            <p className="text-lg sm:text-2xl font-semibold text-white leading-relaxed break-words">
              {card.question}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 text-white/40 text-xs font-medium shrink-0 pt-2">
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Click or press Space to reveal answer</span>
          </div>
        </div>

        {/* Back - Answer */}
        <div className="flashcard-face flashcard-back glass-strong bg-gradient-to-br from-primary-950/70 via-purple-950/50 to-slate-950/90 border-primary-500/30 shadow-2xl relative p-6 sm:p-8 flex flex-col justify-between">
          <div className="w-full flex items-center justify-start shrink-0">
            <span className="text-xs font-bold uppercase tracking-widest text-accent-400 px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20">
              Answer
            </span>
          </div>

          <div className="my-auto overflow-y-auto max-h-[180px] sm:max-h-[220px] px-2 py-1 w-full text-center">
            <p className="text-lg sm:text-2xl font-semibold text-white leading-relaxed break-words">
              {card.answer}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 text-white/40 text-xs font-medium shrink-0 pt-2">
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Click to flip back to question</span>
          </div>
        </div>
      </div>
    </div>
  );
}
