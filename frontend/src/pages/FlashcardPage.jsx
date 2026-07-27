import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useStudy } from '../context/StudyContext.jsx';
import FlashcardViewer from '../components/flashcard/FlashcardViewer.jsx';
import PageTransition from '../components/ui/PageTransition.jsx';

export default function FlashcardPage() {
  const navigate = useNavigate();
  const { flashcardData } = useStudy();

  useEffect(() => {
    if (!flashcardData) navigate('/', { replace: true });
  }, [flashcardData, navigate]);

  if (!flashcardData) return null;

  return (
    <PageTransition>
      <div className="w-full min-h-[calc(100vh-90px)] flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
        <FlashcardViewer data={flashcardData} />
      </div>
    </PageTransition>
  );
}
