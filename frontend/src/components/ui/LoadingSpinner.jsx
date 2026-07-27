import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Brain, Clock } from 'lucide-react';
import GlassCard from './GlassCard.jsx';

const ROTATING_TIPS = [
  "Active recall strengthens neural pathways by up to 150% compared to passive reading.",
  "Spaced repetition helps lock new concepts into long-term memory permanently.",
  "Testing yourself before studying improves learning efficiency by 40%.",
  "Breaking complex topics into flashcards simplifies mastery of tough subjects.",
  "StudySpark structures AI content to give exact answers with zero fluff.",
];

export default function LoadingSpinner({ message = 'Generating your study materials...', isSlow = false }) {
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % ROTATING_TIPS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <GlassCard variant="strong" className="p-8 sm:p-12 text-center max-w-lg mx-auto my-6 space-y-8 shadow-2xl border-white/20">
      {/* Glowing AI Core Animation */}
      <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-dashed border-primary-400/40"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-2 rounded-full bg-gradient-to-tr from-primary-500/30 via-purple-500/30 to-accent-400/30 blur-md"
        />
        <div className="relative z-10 p-5 rounded-3xl bg-gradient-to-tr from-primary-600 to-purple-600 shadow-xl shadow-primary-500/40">
          <Sparkles className="w-9 h-9 text-white animate-pulse" />
        </div>
      </div>

      {/* Main Status */}
      <div className="space-y-2">
        <h3 className="text-xl sm:text-2xl font-bold text-white">
          {message}
        </h3>
        <p className="text-sm text-white/60 flex items-center justify-center gap-2">
          <Brain className="w-4 h-4 text-primary-400 inline" />
          Structuring custom flashcards & quizzes with Gemini AI
        </p>
      </div>

      {/* Progress Shimmer */}
      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden relative">
        <motion.div
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-1/2 h-full bg-gradient-to-r from-transparent via-primary-400 to-transparent shadow-lg shadow-primary-500/80"
        />
      </div>

      {/* Slow Warning Banner */}
      {isSlow && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 rounded-xl glass border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs flex items-center justify-center gap-2 font-medium"
        >
          <Clock className="w-4 h-4 shrink-0" />
          <span>Generating high quality detailed answers... Thank you for your patience!</span>
        </motion.div>
      )}

      {/* Rotating Educational Tips */}
      <div className="pt-2 border-t border-white/10 min-h-[60px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={tipIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4 }}
            className="text-xs sm:text-sm text-white/70 italic px-4 leading-relaxed font-normal"
          >
            "{ROTATING_TIPS[tipIndex]}"
          </motion.p>
        </AnimatePresence>
      </div>
    </GlassCard>
  );
}
