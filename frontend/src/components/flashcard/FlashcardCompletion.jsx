import { motion } from 'motion/react';
import { Trophy, RotateCcw, ArrowLeft, CheckCircle2, BookmarkPlus } from 'lucide-react';
import GlassCard from '../ui/GlassCard.jsx';
import PremiumButton from '../ui/PremiumButton.jsx';
import Confetti from '../ui/Confetti.jsx';

export default function FlashcardCompletion({ stats, onRestart, onGoHome }) {
  return (
    <>
      <Confetti />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-lg mx-auto"
      >
        <GlassCard variant="strong" className="p-8 sm:p-12 text-center space-y-8 shadow-2xl border-white/20">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-primary-500/20 to-purple-500/20 text-primary-400 border border-primary-500/30 flex items-center justify-center shadow-xl shadow-primary-500/20">
            <Trophy className="w-10 h-10 text-primary-400" />
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold gradient-text">Deck Completed</h2>
            <p className="text-sm text-white/60">Great job reviewing all your flashcards.</p>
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

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <PremiumButton variant="primary" size="md" onClick={onRestart} icon={RotateCcw}>
              Restart Deck
            </PremiumButton>
            <PremiumButton variant="secondary" size="md" onClick={onGoHome} icon={ArrowLeft}>
              Back to Home
            </PremiumButton>
          </div>
        </GlassCard>
      </motion.div>
    </>
  );
}
