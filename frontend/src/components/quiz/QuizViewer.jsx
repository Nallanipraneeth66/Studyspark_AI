import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, ArrowLeft, Clock, CheckCircle2 } from 'lucide-react';
import { useQuiz } from '../../hooks/useQuiz.js';
import QuizQuestion from './QuizQuestion.jsx';
import QuizResults from './QuizResults.jsx';
import ProgressBar from '../ui/ProgressBar.jsx';
import PremiumButton from '../ui/PremiumButton.jsx';
import GlassCard from '../ui/GlassCard.jsx';

export default function QuizViewer({ data }) {
  const navigate = useNavigate();
  const {
    currentQuestion, currentIndex, totalQuestions, progress,
    selectedAnswer, showExplanation, isComplete, score, incorrectCount,
    timerSeconds, formattedTimer, averageTimePerQuestion, answers, questions,
    selectAnswer, nextQuestion, retryIncorrect, restart,
  } = useQuiz(data.questions);

  // Keyboard shortcuts: 1-4 to select option, Enter to go to next question
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (!currentQuestion) return;

      if (selectedAnswer === undefined) {
        const num = parseInt(e.key);
        if (num >= 1 && num <= currentQuestion.options.length) {
          selectAnswer(currentQuestion.options[num - 1]);
        }
      } else if (e.key === 'Enter') {
        nextQuestion();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentQuestion, selectedAnswer, selectAnswer, nextQuestion]);

  if (isComplete) {
    return (
      <QuizResults
        score={score}
        incorrectCount={incorrectCount}
        onRetryIncorrect={retryIncorrect}
        onRestart={restart}
        onGoHome={() => navigate('/')}
        timerSeconds={timerSeconds}
        formattedTimer={formattedTimer}
        averageTimePerQuestion={averageTimePerQuestion}
        questions={questions}
        answers={answers}
      />
    );
  }

  return (
    <div className="w-full max-w-[760px] mx-auto flex flex-col items-center justify-center space-y-7">
      {/* Top Header Row - Top Left Glass Back Button */}
      <div className="w-full flex items-center justify-between gap-4">
        {/* Prominent Glass Back to Home Button on Left */}
        <PremiumButton
          variant="glass"
          size="md"
          className="px-5 py-2.5 font-bold text-sm text-white hover:text-white border-white/20 hover:border-primary-400/50 shadow-md"
          onClick={() => navigate('/')}
          icon={ArrowLeft}
        >
          Back to Home
        </PremiumButton>

        <div className="flex items-center gap-3">
          {/* Live Timer Pill */}
          <div className="px-4 py-2 rounded-full glass-pill text-xs sm:text-sm font-bold text-primary-300 border-primary-500/30 flex items-center gap-2 shadow-md">
            <Clock className="w-4 h-4 text-primary-400 animate-pulse" />
            <span>{formattedTimer}</span>
          </div>

          {/* Current Score Pill */}
          <div className="px-4 py-2 rounded-full glass-pill text-xs sm:text-sm font-bold text-emerald-300 border-emerald-500/30 flex items-center gap-2 shadow-md">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{score.correct} Correct</span>
          </div>
        </div>
      </div>

      {/* Quiz Title & Question Indicator */}
      <div className="w-full text-left space-y-1">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight gradient-text">{data.title}</h1>
        <p className="text-sm font-semibold text-primary-300">
          Question {currentIndex + 1} of {totalQuestions}
        </p>
      </div>

      {/* Progress Bar */}
      <ProgressBar value={progress} showLabel />

      {/* Centered Glass Quiz Question Card */}
      <QuizQuestion
        question={currentQuestion}
        selectedAnswer={selectedAnswer}
        showExplanation={showExplanation}
        onSelectAnswer={selectAnswer}
      />

      {/* Next Question / See Results Large CTA Button */}
      {showExplanation && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full flex justify-center pt-2"
        >
          <PremiumButton
            variant="primary"
            size="lg"
            fullWidth
            className="text-base sm:text-lg font-bold py-4 px-9 shadow-xl shadow-primary-500/30"
            onClick={nextQuestion}
            icon={ArrowRight}
          >
            {currentIndex < totalQuestions - 1 ? 'Next Question' : 'See Results'}
          </PremiumButton>
        </motion.div>
      )}

      {/* Keyboard Shortcut Hint */}
      <GlassCard variant="subtle" className="w-full p-4 text-center text-sm font-medium text-white/70 space-x-3">
        <span><kbd className="px-2 py-0.5 rounded bg-white/10 text-white font-bold">1</kbd> - <kbd className="px-2 py-0.5 rounded bg-white/10 text-white font-bold">4</kbd> Select Option</span>
        <span>•</span>
        <span><kbd className="px-2 py-0.5 rounded bg-white/10 text-white font-bold">Enter</kbd> Next Question</span>
      </GlassCard>
    </div>
  );
}
