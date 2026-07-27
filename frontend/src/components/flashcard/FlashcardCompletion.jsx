import { motion } from 'motion/react';
import { Trophy, Brain, RotateCcw, ArrowLeft, CheckCircle2, BookmarkPlus } from 'lucide-react';
import GlassCard from '../ui/GlassCard.jsx';
import PremiumButton from '../ui/PremiumButton.jsx';
import Confetti from '../ui/Confetti.jsx';

export default function FlashcardCompletion({ stats, onRestart, onGoHome, onTakeQuiz, isGeneratingQuiz }) {
  return (
    <>
      <Confetti />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-lg mx-auto"
      >
        <GlassCard variant="strong" className="p-8 sm:p-10 text-center space-y-7 shadow-2xl border-white/20">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-primary-500/20 to-purple-500/20 text-primary-400 border border-primary-500/30 flex items-center justify-center shadow-xl shadow-primary-500/20">
            <Trophy className="w-10 h-10 text-primary-400" />
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold gradient-text">Deck Completed!</h2>
            <p className="text-base font-semibold text-white/90">
              Would you like to take a Quiz on this topic?
            </p>
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl glass border-emerald-500/30 bg-emerald-500/10 space-y-1">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto" />
              <div className="text-2xl font-bold text-emerald-300">{stats.known}</div>
              <div className="text-xs text-white/60 font-medium">Marked Known</div>
            </div>

            <div className="p-4 rounded-2xl glass border-amber-500/30 bg-amber-500/10 space-y-1">
              <BookmarkPlus className="w-6 h-6 text-amber-400 mx-auto" />
              <div className="text-2xl font-bold text-amber-300">{stats.review}</div>
              <div className="text-xs text-white/60 font-medium">Flagged for Review</div>
            </div>
          </div>

          {/* Clear Yes/No Options */}
          <div className="space-y-3 pt-2">
            {/* Yes Option: Generate Quiz */}
            {onTakeQuiz && (
              <PremiumButton
                variant="primary"
                size="lg"
                fullWidth
                loading={isGeneratingQuiz}
                onClick={onTakeQuiz}
                icon={Brain}
                className="w-full text-base font-bold py-4 shadow-xl shadow-primary-500/30"
              >
                Yes, Take a Quiz on this Topic
              </PremiumButton>
            )}

            {/* No Option: Go Home & Restart */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <PremiumButton
                variant="secondary"
                size="md"
                className="flex-1 py-3"
                onClick={onGoHome}
                icon={ArrowLeft}
              >
                No, Back to Home
              </PremiumButton>

              <PremiumButton
                variant="ghost"
                size="md"
                className="flex-1 py-3"
                onClick={onRestart}
                icon={RotateCcw}
              >
                Restart Deck
              </PremiumButton>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </>
  );
}
