import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { BookOpen, Brain, Sparkles, SlidersHorizontal, Layers } from 'lucide-react';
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
  { value: 'easy', label: 'Beginner' },
  { value: 'medium', label: 'Intermediate' },
  { value: 'hard', label: 'Advanced' },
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
      <div className="w-full min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 sm:px-6">
        <div className="w-full max-w-[1050px] mx-auto flex flex-col items-center justify-center">

          {/* 1. Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center w-full pt-[70px] sm:pt-[80px] flex flex-col items-center justify-center space-y-4"
          >
            {/* Small Badge */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass-pill text-xs font-bold text-primary-300 border border-primary-500/30 whitespace-nowrap shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-primary-400 shrink-0" />
              <span>AI STUDY PLATFORM</span>
            </div>

            {/* Main Heading: Desktop 56px, Tablet 44px, Mobile 36px */}
            <h1 className="text-[36px] sm:text-[44px] lg:text-[56px] font-black tracking-tight leading-tight text-center">
              <span className="gradient-text">StudySpark</span>
              <span className="text-white"> AI</span>
            </h1>

            {/* Subtitle centered on middle of screen */}
            <p className="text-base sm:text-lg text-white/70 max-w-[840px] w-full mx-auto text-center leading-relaxed font-normal">
              Transform your notes into AI-powered flashcards and quizzes for smarter learning.
            </p>
          </motion.div>

          {/* 2. AI Workspace Glass Card Container (840px max width) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="w-full max-w-[840px] mx-auto mt-10 sm:mt-14"
          >
            {isLoading ? (
              <LoadingSpinner
                message={`Preparing your ${topic.trim().slice(0, 30)} study set...`}
                isSlow={isSlow}
              />
            ) : error ? (
              <ErrorDisplay message={error} onRetry={handleRetry} />
            ) : (
              <GlassCard variant="strong" className="p-7 sm:p-10 pb-8 sm:pb-10 space-y-8 shadow-2xl border-white/20">
                {/* Notes Textarea & Aligned Header Row */}
                <div className="space-y-2.5 w-full">
                  <div className="flex items-center justify-between w-full px-0.5">
                    <label htmlFor="topic" className="flex items-center gap-2 text-sm sm:text-base font-bold text-white/90">
                      <BookOpen className="w-4.5 h-4.5 text-primary-400 shrink-0" />
                      <span>Study Notes or Topic</span>
                    </label>
                    <span className="px-2.5 py-1 rounded-lg bg-white/10 text-white/60 text-xs font-mono shadow-inner shrink-0">
                      {topic.length}/5000
                    </span>
                  </div>

                  <textarea
                    id="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Paste your study notes or enter a topic like 'React Hooks'..."
                    maxLength={5000}
                    className="w-full h-[130px] sm:h-[180px] glass-input px-4 py-3.5 text-sm sm:text-base placeholder-white/30 resize-none font-sans leading-relaxed"
                  />
                </div>

                {/* Example Topic Chips */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                  <span className="text-xs text-white/40 font-medium mr-1">Examples:</span>
                  {SAMPLE_TOPICS.map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => setTopic(sample)}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 hover:bg-white/15 text-white/70 hover:text-white border border-white/10 transition-colors cursor-pointer"
                    >
                      {sample}
                    </button>
                  ))}
                </div>

                {/* Settings Section (Labels: Choose Difficulty & Quiz Length) */}
                <div className="space-y-7 pt-4 border-t border-white/10">
                  {/* Choose Difficulty */}
                  <div className="space-y-3">
                    <label className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-white/80">
                      <SlidersHorizontal className="w-4 h-4 text-purple-400 shrink-0" />
                      <span>Choose Difficulty</span>
                    </label>
                    <div className="grid grid-cols-3 gap-3 p-2 rounded-2xl glass border border-white/15">
                      {DIFFICULTIES.map((d) => (
                        <button
                          key={d.value}
                          type="button"
                          onClick={() => setDifficulty(d.value)}
                          className={`py-3 px-4 rounded-xl text-sm sm:text-base font-bold transition-all cursor-pointer text-center ${
                            difficulty === d.value
                              ? 'bg-gradient-to-r from-primary-500 to-purple-600 text-white shadow-md shadow-purple-500/25 scale-[1.02]'
                              : 'text-white/60 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          {d.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quiz Length */}
                  <div className="space-y-3">
                    <label className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-white/80">
                      <Layers className="w-4 h-4 text-accent-400 shrink-0" />
                      <span>Quiz Length</span>
                    </label>
                    <div className="grid grid-cols-4 gap-3 p-2 rounded-2xl glass border border-white/15">
                      {COUNTS.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setCount(c)}
                          className={`py-3 px-3 rounded-xl text-sm sm:text-base font-bold transition-all cursor-pointer text-center ${
                            count === c
                              ? 'bg-gradient-to-r from-accent-500 to-primary-600 text-white shadow-md shadow-accent-500/25 scale-[1.02]'
                              : 'text-white/60 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons: Create Flashcards & Create Quiz */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/10">
                  <PremiumButton
                    variant="primary"
                    size="lg"
                    fullWidth
                    className="flex-1 text-sm sm:text-base py-3.5 font-bold shadow-lg shadow-primary-500/25"
                    onClick={() => handleGenerate('flashcards')}
                    disabled={!topic.trim()}
                    icon={BookOpen}
                  >
                    Create Flashcards
                  </PremiumButton>
                  <PremiumButton
                    variant="secondary"
                    size="lg"
                    fullWidth
                    className="flex-1 text-sm sm:text-base py-3.5 font-bold"
                    onClick={() => handleGenerate('quiz')}
                    disabled={!topic.trim()}
                    icon={Brain}
                  >
                    Create Quiz
                  </PremiumButton>
                </div>
              </GlassCard>
            )}
          </motion.div>

          {/* 3. Feature Section Header & Grid (Centered on middle of screen) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-full max-w-[920px] mx-auto mt-[100px] mb-24 flex flex-col items-center justify-center text-center"
          >
            <div className="text-center mb-10 space-y-2 flex flex-col items-center justify-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight text-center">
                Everything You Need to Learn Smarter
              </h2>
              <p className="text-sm sm:text-base text-white/60 max-w-xl w-full mx-auto text-center font-normal leading-relaxed">
                Create flashcards, practice quizzes, and improve your understanding with AI-powered learning.
              </p>
            </div>
            <FeatureCard />
          </motion.div>

          {/* Footer */}
          <footer className="text-center text-white/30 text-xs pb-12 space-y-1">
            <p>StudySpark Platform • Apple Landing Page Architecture</p>
            <p>© 2026 StudySpark AI. All rights reserved.</p>
          </footer>
        </div>
      </div>
    </PageTransition>
  );
}
