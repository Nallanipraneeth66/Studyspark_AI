import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useStudy } from '../context/StudyContext.jsx';
import QuizViewer from '../components/quiz/QuizViewer.jsx';
import PageTransition from '../components/ui/PageTransition.jsx';

export default function QuizPage() {
  const navigate = useNavigate();
  const { quizData } = useStudy();

  useEffect(() => {
    if (!quizData) navigate('/', { replace: true });
  }, [quizData, navigate]);

  if (!quizData) return null;

  return (
    <PageTransition>
      <div className="w-full min-h-[calc(100vh-90px)] flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
        <QuizViewer data={quizData} />
      </div>
    </PageTransition>
  );
}
