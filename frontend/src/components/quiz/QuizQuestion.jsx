import { motion } from 'motion/react';
import { Check, X, Lightbulb } from 'lucide-react';
import GlassCard from '../ui/GlassCard.jsx';
import { playSound } from '../../utils/soundEngine.js';

export default function QuizQuestion({ question, selectedAnswer, showExplanation, onSelectAnswer }) {
  if (!question) return null;

  const isAnswered = selectedAnswer !== undefined;

  const handleSelectOption = (option) => {
    if (isAnswered) return;

    const isCorrect = option === question.correctAnswer;
    if (isCorrect) {
      playSound('correct');
    } else {
      playSound('wrong');
    }

    onSelectAnswer(option);
  };

  return (
    <motion.div
      key={question.question}
      initial={{ opacity: 0, scale: 0.97, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: -12 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="space-y-6 w-full max-w-[700px] mx-auto"
    >
      {/* Centered Glass Quiz Card */}
      <GlassCard variant="strong" className="p-6 sm:p-8 space-y-6 border-white/20 shadow-2xl">
        <h2 className="text-xl sm:text-2xl font-bold text-white leading-relaxed text-left break-words">
          {question.question}
        </h2>

        {/* Answer Options Grid */}
        <div className="space-y-3.5">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = option === question.correctAnswer;
            const showResult = isAnswered;

            // Option Glow States
            let optionStyles = 'glass hover:bg-white/15 border-white/15 text-white/90 hover:text-white shadow-md hover:border-primary-400/50 hover:shadow-primary-500/25';

            if (showResult) {
              if (isCorrect) {
                optionStyles = 'bg-emerald-500/20 border-2 border-emerald-400 text-emerald-200 shadow-xl shadow-emerald-500/30 cursor-default';
              } else if (isSelected && !isCorrect) {
                optionStyles = 'bg-red-500/20 border-2 border-red-400 text-red-200 shadow-xl shadow-red-500/30 cursor-default';
              } else {
                optionStyles = 'glass opacity-40 cursor-default border-white/5';
              }
            } else if (isSelected) {
              optionStyles = 'bg-purple-500/20 border-2 border-purple-400 text-purple-200 shadow-xl shadow-purple-500/30';
            }

            return (
              <motion.button
                key={option}
                whileHover={!isAnswered ? { scale: 1.015, y: -1 } : undefined}
                whileTap={!isAnswered ? { scale: 0.98 } : undefined}
                onClick={() => handleSelectOption(option)}
                disabled={isAnswered}
                className={`w-full min-h-[56px] p-4 rounded-2xl text-left flex items-center gap-3.5 transition-all duration-200 cursor-pointer ${optionStyles}`}
              >
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 transition-colors ${
                    showResult && isCorrect
                      ? 'bg-emerald-400 text-slate-950 shadow-md'
                      : showResult && isSelected && !isCorrect
                      ? 'bg-red-400 text-slate-950 shadow-md'
                      : 'bg-white/10 text-white/80'
                  }`}
                >
                  {showResult ? (
                    isCorrect ? <Check className="w-5 h-5 stroke-[3]" /> :
                    isSelected ? <X className="w-5 h-5 stroke-[3]" /> :
                    String.fromCharCode(65 + index)
                  ) : String.fromCharCode(65 + index)}
                </span>

                <span className="text-sm sm:text-base font-semibold leading-normal flex-1 break-words">
                  {option}
                </span>
              </motion.button>
            );
          })}
        </div>
      </GlassCard>

      {/* Slide-down Explanation Card */}
      {showExplanation && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <GlassCard variant="glow" className="p-5 border-l-4 border-l-primary-400 space-y-2 bg-primary-500/[0.08]">
            <div className="flex items-center gap-2 text-primary-300 text-xs font-bold uppercase tracking-wider">
              <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Explanation</span>
            </div>
            <p className="text-white/80 text-sm leading-relaxed break-words">{question.explanation}</p>
          </GlassCard>
        </motion.div>
      )}
    </motion.div>
  );
}
