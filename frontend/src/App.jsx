import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router';
import { AnimatePresence } from 'motion/react';
import Navbar from './components/ui/Navbar.jsx';
import AnimatedBackground from './components/ui/AnimatedBackground.jsx';
import SkeletonLoader from './components/ui/SkeletonLoader.jsx';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const FlashcardPage = lazy(() => import('./pages/FlashcardPage.jsx'));
const QuizPage = lazy(() => import('./pages/QuizPage.jsx'));

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col relative selection:bg-primary-500/30 selection:text-primary-200">
      <AnimatedBackground />
      <Navbar />

      <main className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          <Suspense
            fallback={
              <div className="max-w-xl mx-auto p-12 mt-12">
                <SkeletonLoader count={3} />
              </div>
            }
          >
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<HomePage />} />
              <Route path="/flashcards" element={<FlashcardPage />} />
              <Route path="/quiz" element={<QuizPage />} />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </main>
    </div>
  );
}
