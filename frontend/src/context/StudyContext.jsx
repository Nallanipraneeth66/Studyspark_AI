import { createContext, useContext, useState, useCallback } from 'react';

const StudyContext = createContext(null);

export function StudyProvider({ children }) {
  const [flashcardData, setFlashcardData] = useState(null);
  const [quizData, setQuizData] = useState(null);
  const [studyConfig, setStudyConfig] = useState({
    topic: '',
    difficulty: 'medium',
    count: 10,
  });

  const saveFlashcards = useCallback((data, config) => {
    setFlashcardData(data);
    setStudyConfig(config);
  }, []);

  const saveQuiz = useCallback((data, config) => {
    setQuizData(data);
    setStudyConfig(config);
  }, []);

  const clearData = useCallback(() => {
    setFlashcardData(null);
    setQuizData(null);
  }, []);

  return (
    <StudyContext.Provider value={{
      flashcardData,
      quizData,
      studyConfig,
      saveFlashcards,
      saveQuiz,
      clearData,
    }}>
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  const context = useContext(StudyContext);
  if (!context) {
    throw new Error('useStudy must be used within a StudyProvider');
  }
  return context;
}
