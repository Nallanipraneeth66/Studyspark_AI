import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Trophy, RotateCcw, RefreshCw, ArrowLeft, BookOpen, Download, Clock, CheckCircle2, XCircle, Zap } from 'lucide-react';
import GlassCard from '../ui/GlassCard.jsx';
import PremiumButton from '../ui/PremiumButton.jsx';
import Confetti from '../ui/Confetti.jsx';
import QuizReviewModal from './QuizReviewModal.jsx';
import { playSound } from '../../utils/soundEngine.js';

export default function QuizResults({
  score,
  incorrectCount,
  onRetryIncorrect,
  onRestart,
  onGoHome,
  _timerSeconds = 0,
  formattedTimer = '00:00',
  averageTimePerQuestion = 0,
  questions = [],
  answers = {},
}) {
  const [isReviewOpen, setIsReviewOpen] = useState(false);

  useEffect(() => {
    playSound('success');
  }, []);

  const message = score.percentage >= 90 ? 'Outstanding Performance' : score.percentage >= 70 ? 'Great Job' : score.percentage >= 50 ? 'Good Effort' : 'Keep Studying';

  const handleDownloadSummary = () => {
    const lines = [
      `==========================================`,
      `       STUDYSPARK PLATFORM - QUIZ REPORT   `,
      `==========================================`,
      `Score: ${score.correct} / ${score.total} (${score.percentage}%)`,
      `Time Taken: ${formattedTimer}`,
      `Average Response Time: ${averageTimePerQuestion}s per question`,
      `Date: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`,
      `==========================================\n`,
    ];

    questions.forEach((q, idx) => {
      const uAns = answers[idx] || 'Not answered';
      const isCor = uAns === q.correctAnswer;
      lines.push(`Q${idx + 1}: ${q.question}`);
      lines.push(`Your Answer: ${uAns} [${isCor ? 'CORRECT' : 'INCORRECT'}]`);
      if (!isCor) lines.push(`Correct Answer: ${q.correctAnswer}`);
      lines.push(`Explanation: ${q.explanation}`);
      lines.push('------------------------------------------');
    });

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `StudySpark_Quiz_Report_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Confetti />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-xl mx-auto space-y-6"
      >
        <GlassCard variant="strong" className="p-8 sm:p-10 text-center space-y-6 shadow-2xl border-white/20">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-primary-500/20 to-purple-500/20 text-primary-400 border border-primary-500/30 flex items-center justify-center shadow-xl shadow-primary-500/20">
            <Trophy className="w-10 h-10 text-primary-400" />
          </div>

          <div className="space-y-1">
            <h2 className="text-3xl font-black gradient-text">{message}</h2>
            <p className="text-xs text-white/50">Quiz completed successfully</p>
          </div>

          {/* Circular SVG Score Chart */}
          <div className="my-6">
            <div className="relative w-36 h-36 mx-auto">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="9" />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="url(#scoreGradient)"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 42}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - score.percentage / 100) }}
                  transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#5b8cff" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold text-white">{score.percentage}%</span>
                <span className="text-[10px] uppercase font-bold text-white/40 tracking-wider">Accuracy</span>
              </div>
            </div>
          </div>

          {/* Detailed Statistics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
            <div className="p-3.5 rounded-2xl glass border-emerald-500/20 bg-emerald-500/[0.05] space-y-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <div className="text-lg font-bold text-white">{score.correct}</div>
              <div className="text-[11px] text-white/50">Correct</div>
            </div>

            <div className="p-3.5 rounded-2xl glass border-red-500/20 bg-red-500/[0.05] space-y-1">
              <XCircle className="w-4 h-4 text-red-400" />
              <div className="text-lg font-bold text-white">{incorrectCount}</div>
              <div className="text-[11px] text-white/50">Incorrect</div>
            </div>

            <div className="p-3.5 rounded-2xl glass border-primary-500/20 bg-primary-500/[0.05] space-y-1">
              <Clock className="w-4 h-4 text-primary-400" />
              <div className="text-lg font-bold text-white">{formattedTimer}</div>
              <div className="text-[11px] text-white/50">Total Time</div>
            </div>

            <div className="p-3.5 rounded-2xl glass border-purple-500/20 bg-purple-500/[0.05] space-y-1">
              <Zap className="w-4 h-4 text-purple-400" />
              <div className="text-lg font-bold text-white">{averageTimePerQuestion}s</div>
              <div className="text-[11px] text-white/50">Avg / Question</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-3 flex-wrap">
            <PremiumButton
              variant="primary"
              size="md"
              onClick={() => setIsReviewOpen(true)}
              icon={BookOpen}
            >
              Review All Answers
            </PremiumButton>

            {incorrectCount > 0 && (
              <PremiumButton variant="secondary" size="md" onClick={onRetryIncorrect} icon={RefreshCw}>
                Retry {incorrectCount} Incorrect
              </PremiumButton>
            )}

            <PremiumButton variant="ghost" size="md" onClick={handleDownloadSummary} icon={Download}>
              Save Report
            </PremiumButton>

            <PremiumButton variant="ghost" size="md" onClick={onRestart} icon={RotateCcw}>
              Restart Quiz
            </PremiumButton>

            <PremiumButton variant="ghost" size="md" onClick={onGoHome} icon={ArrowLeft}>
              Back Home
            </PremiumButton>
          </div>
        </GlassCard>
      </motion.div>

      {/* Review Drawer Modal */}
      <QuizReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        questions={questions}
        answers={answers}
      />
    </>
  );
}
