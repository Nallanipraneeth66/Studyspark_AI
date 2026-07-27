import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, XCircle, BookOpen } from 'lucide-react';
import GlassCard from '../ui/GlassCard.jsx';
import GlassButton from '../ui/GlassButton.jsx';

export default function QuizReviewModal({ isOpen, onClose, questions, answers }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative z-10 w-full max-w-2xl max-h-[85vh] flex flex-col"
          >
            <GlassCard variant="strong" className="p-6 sm:p-8 flex flex-col h-full overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-primary-500/20 text-primary-400 border border-primary-500/30">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Full Quiz Review</h3>
                    <p className="text-xs text-white/50">Inspect questions, correct options & explanations</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Questions List */}
              <div className="overflow-y-auto py-4 space-y-6 flex-1 pr-2 custom-scrollbar">
                {questions.map((q, idx) => {
                  const userAnswer = answers[idx];
                  const isCorrect = userAnswer === q.correctAnswer;

                  return (
                    <div
                      key={idx}
                      className={`p-5 rounded-2xl glass border ${
                        isCorrect ? 'border-emerald-500/30 bg-emerald-500/[0.05]' : 'border-red-500/30 bg-red-500/[0.05]'
                      } space-y-3`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/10 text-white/70">
                          Q{idx + 1}
                        </span>
                        {isCorrect ? (
                          <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" /> Correct
                          </span>
                        ) : (
                          <span className="text-xs font-semibold text-red-400 flex items-center gap-1">
                            <XCircle className="w-4 h-4" /> Incorrect
                          </span>
                        )}
                      </div>

                      <p className="text-base font-semibold text-white leading-relaxed">
                        {q.question}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                          <span className="text-white/40 block mb-0.5">Your Choice:</span>
                          <span className={isCorrect ? 'text-emerald-300 font-medium' : 'text-red-300 font-medium'}>
                            {userAnswer || 'Not Answered'}
                          </span>
                        </div>

                        {!isCorrect && (
                          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                            <span className="text-emerald-400/70 block mb-0.5">Correct Answer:</span>
                            <span className="text-emerald-300 font-medium">{q.correctAnswer}</span>
                          </div>
                        )}
                      </div>

                      <div className="p-3 rounded-xl bg-white/[0.04] text-xs text-white/70 border border-white/5 space-y-1">
                        <span className="text-primary-400 font-semibold block">Explanation:</span>
                        <p className="leading-relaxed">{q.explanation}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-white/10 flex justify-end shrink-0">
                <GlassButton variant="primary" size="sm" onClick={onClose}>
                  Done Reviewing
                </GlassButton>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
