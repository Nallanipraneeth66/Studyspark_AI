import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { BookOpen, Brain, Layers, Sparkles } from 'lucide-react';
import { useStudy } from '../context/StudyContext.jsx';
import { useApi } from '../hooks/useApi.js';
import { generateFlashcards, generateQuiz } from '../services/api.js';
import { validateFlashcardData, validateQuizData } from '../utils/validators.js';
import GlassCard from '../components/ui/GlassCard.jsx';
import PremiumButton from '../components/ui/PremiumButton.jsx';
import FeatureCard from '../components/ui/FeatureCard.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import ErrorDisplay from '../components/ui/ErrorDisplay.jsx';
import PageTransition from '../components/ui/PageTransition.jsx';

const DIFFICULTIES = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

const COUNTS = [5, 10, 15, 20];

const SAMPLE_TOPICS = [
  'React Hooks & State',
  'Photosynthesis Process',
  'Data Structures & Algorithms',
  'Quantum Physics Basics',
];

export default function HomePage() {
  const navigate = useNavigate();
  const { saveFlashcards, saveQuiz } = useStudy();
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('medium');
  const [count, setCount] = useState(10);

  const flashcardApi = useApi(generateFlashcards);
  const quizApi = useApi(generateQuiz);

  const isLoading = flashcardApi.isLoading || quizApi.isLoading;
  const error = flashcardApi.error || quizApi.error;
  const isSlow = flashcardApi.slowRequest || quizApi.slowRequest;

  const handleGenerate = async (type) => {
    if (!topic.trim()) return;

    const config = { topic: topic.trim(), difficulty, count };

    if (type === 'flashcards') {
      const result = await flashcardApi.execute(topic.trim(), difficulty, count);
      if (result && validateFlashcardData(result)) {
        saveFlashcards(result, config);
        navigate('/flashcards');
      } else if (result) {
        flashcardApi.reset();
      }
    } else {
      const result = await quizApi.execute(topic.trim(), difficulty, count);
      if (result && validateQuizData(result)) {
        saveQuiz(result, config);
        navigate('/quiz');
      } else if (result) {
        quizApi.reset();
      }
    }
  };

  const handleRetry = () => {
    flashcardApi.reset();
    quizApi.reset();
  };

  return (
    <PageTransition>
      <div className="w-full min-h-[calc(100vh-100px)] flex flex-col items-center justify-center px-4 sm:px-6 py-6 sm:py-10">
        <div className="w-full max-w-[900px] mx-auto flex flex-col items-center justify-center">

          {/* Compact Centered Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center w-full max-w-2xl mx-auto mb-8 space-y-3"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-pill text-[11px] font-bold text-primary-300 border border-primary-500/30 whitespace-nowrap shadow-sm">
              <Sparkles className="w-3 h-3 text-primary-400 shrink-0" />
              <span>STUDY PLATFORM</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              <span className="gradient-text">StudySpark</span>
              <span className="text-white"> AI</span>
            </h1>

            <p className="text-sm sm:text-base text-white/60 max-w-xl mx-auto leading-normal font-normal">
              Transform notes into interactive 3D flashcards and quizzes with live analytics.
            </p>
          </motion.div>

          {/* AI Workspace Container (Not a form, a sleek workspace) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="w-full max-w-[740px] mx-auto"
          >
            {isLoading ? (
              <LoadingSpinner
                message={`Preparing your ${topic.trim().slice(0, 30)} study set...`}
                isSlow={isSlow}
              />
            ) : error ? (
              <ErrorDisplay message={error} onRetry={handleRetry} />
            ) : (
              <GlassCard variant="strong" className="p-5 sm:p-7 space-y-5 shadow-2xl border-white/15">
                {/* Notes Input Area */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="topic" className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/80">
                      <BookOpen className="w-3.5 h-3.5 text-primary-400 shrink-0" />
                      <span>Study Notes or Topic</span>
                    </label>
                    <span className="text-[11px] text-white/40 font-mono shrink-0">{topic.length}/5000</span>
                  </div>

                  <textarea
                    id="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Paste your notes or enter a topic like 'React Hooks'..."
                    rows={4}
                    maxLength={5000}
                    className="w-full glass-input px-4 py-3 text-sm placeholder-white/30 resize-none font-sans leading-relaxed"
                  />

                  {/* Sample Chips */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-[11px] text-white/40 font-medium mr-1">Examples:</span>
                    {SAMPLE_TOPICS.map((sample) => (
                      <button
                        key={sample}
                        type="button"
                        onClick={() => setTopic(sample)}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/5 hover:bg-white/15 text-white/70 hover:text-white border border-white/10 transition-colors cursor-pointer"
                      >
                        {sample}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Option Controls Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Difficulty */}
                  <div className="space-y-1.5">
                    <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/50">
                      <Brain className="w-3 h-3 text-purple-400 shrink-0" />
                      <span>Difficulty</span>
                    </label>
                    <div className="grid grid-cols-3 gap-1 p-1 rounded-xl glass border-white/10">
                      {DIFFICULTIES.map((d) => (
                        <button
                          key={d.value}
                          type="button"
                          onClick={() => setDifficulty(d.value)}
                          className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
                            difficulty === d.value
                              ? 'bg-gradient-to-r from-primary-500 to-purple-600 text-white shadow-sm'
                              : 'text-white/60 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          {d.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Item Count */}
                  <div className="space-y-1.5">
                    <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/50">
                      <Layers className="w-3 h-3 text-accent-400 shrink-0" />
                      <span>Items Count</span>
                    </label>
                    <div className="grid grid-cols-4 gap-1 p-1 rounded-xl glass border-white/10">
                      {COUNTS.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setCount(c)}
                          className={`py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
                            count === c
                              ? 'bg-gradient-to-r from-accent-500 to-primary-600 text-white shadow-sm'
                              : 'text-white/60 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Clear Button Hierarchy: Primary Gradient vs Secondary Glass */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <PremiumButton
                    variant="primary"
                    size="md"
                    fullWidth
                    className="flex-1 text-sm py-3 font-bold shadow-lg shadow-primary-500/25"
                    onClick={() => handleGenerate('flashcards')}
                    disabled={!topic.trim()}
                    icon={BookOpen}
                  >
                    Generate Flashcards
                  </PremiumButton>
                  <PremiumButton
                    variant="secondary"
                    size="md"
                    fullWidth
                    className="flex-1 text-sm py-3 font-bold"
                    onClick={() => handleGenerate('quiz')}
                    disabled={!topic.trim()}
                    icon={Brain}
                  >
                    Generate Quiz
                  </PremiumButton>
                </div>
              </GlassCard>
            )}
          </motion.div>

          {/* Generous Whitespace Before Compact Feature Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="w-full max-w-[860px] mx-auto mt-14 sm:mt-20"
          >
            <FeatureCard />
          </motion.div>

          {/* Footer */}
          <footer className="text-center text-white/30 text-[11px] pt-8 space-y-0.5">
            <p>StudySpark Platform • Modern Learning Interface</p>
            <p>© 2026 StudySpark. All rights reserved.</p>
          </footer>
        </div>
      </div>
    </PageTransition>
  );
}
