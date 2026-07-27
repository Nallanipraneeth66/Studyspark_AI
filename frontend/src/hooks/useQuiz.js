import { useState, useCallback, useMemo, useEffect, useRef } from 'react';

export function useQuiz(questions = []) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [questionTimeMap, setQuestionTimeMap] = useState({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [questionSet, setQuestionSet] = useState(() => questions.map((_, i) => i));

  // Live Timer
  const [timerSeconds, setTimerSeconds] = useState(0);
  const timerRef = useRef(null);
  const questionStartTimeRef = useRef(Date.now());

  useEffect(() => {
    if (!isComplete) {
      timerRef.current = setInterval(() => {
        setTimerSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isComplete]);

  // Reset question timer start when index changes
  useEffect(() => {
    questionStartTimeRef.current = Date.now();
  }, [currentIndex]);

  const totalQuestions = questionSet.length;
  const currentQuestionIndex = questionSet[currentIndex];
  const currentQuestion = questions[currentQuestionIndex] || null;
  const progress = totalQuestions > 0 ? ((currentIndex + 1) / totalQuestions) * 100 : 0;
  const selectedAnswer = answers[currentQuestionIndex];

  const score = useMemo(() => {
    let correct = 0;
    for (const [index, answer] of Object.entries(answers)) {
      if (questions[Number(index)]?.correctAnswer === answer) {
        correct++;
      }
    }
    return {
      correct,
      total: totalQuestions,
      percentage: totalQuestions > 0 ? Math.round((correct / totalQuestions) * 100) : 0,
    };
  }, [answers, questions, totalQuestions]);

  const selectAnswer = useCallback((answer) => {
    if (answers[currentQuestionIndex] !== undefined) return; // Already answered

    const duration = Math.max(1, Math.round((Date.now() - questionStartTimeRef.current) / 1000));
    setQuestionTimeMap(prev => ({ ...prev, [currentQuestionIndex]: duration }));

    setAnswers(prev => ({ ...prev, [currentQuestionIndex]: answer }));
    setShowExplanation(true);
  }, [currentQuestionIndex, answers]);

  const nextQuestion = useCallback(() => {
    setShowExplanation(false);
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsComplete(true);
    }
  }, [currentIndex, totalQuestions]);

  const retryIncorrect = useCallback(() => {
    const incorrectIndices = Object.entries(answers)
      .filter(([index, answer]) => questions[Number(index)]?.correctAnswer !== answer)
      .map(([index]) => Number(index));

    if (incorrectIndices.length === 0) return;

    setQuestionSet(incorrectIndices);
    setCurrentIndex(0);
    setAnswers({});
    setQuestionTimeMap({});
    setShowExplanation(false);
    setIsComplete(false);
    setTimerSeconds(0);
  }, [answers, questions]);

  const restart = useCallback(() => {
    setQuestionSet(questions.map((_, i) => i));
    setCurrentIndex(0);
    setAnswers({});
    setQuestionTimeMap({});
    setShowExplanation(false);
    setIsComplete(false);
    setTimerSeconds(0);
  }, [questions]);

  const incorrectCount = useMemo(() => {
    return Object.entries(answers)
      .filter(([index, answer]) => questions[Number(index)]?.correctAnswer !== answer)
      .length;
  }, [answers, questions]);

  const averageTimePerQuestion = useMemo(() => {
    const times = Object.values(questionTimeMap);
    if (times.length === 0) return 0;
    const sum = times.reduce((a, b) => a + b, 0);
    return Math.round(sum / times.length);
  }, [questionTimeMap]);

  const formattedTimer = useMemo(() => {
    const mins = Math.floor(timerSeconds / 60);
    const secs = timerSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, [timerSeconds]);

  return {
    currentQuestion,
    currentIndex,
    totalQuestions,
    progress,
    selectedAnswer,
    showExplanation,
    isComplete,
    score,
    incorrectCount,
    timerSeconds,
    formattedTimer,
    averageTimePerQuestion,
    answers,
    questions,
    selectAnswer,
    nextQuestion,
    retryIncorrect,
    restart,
  };
}
