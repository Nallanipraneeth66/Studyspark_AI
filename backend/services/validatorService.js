export function validateFlashcardResponse(data) {
  if (!data || typeof data !== 'object') {
    throw Object.assign(new Error('Invalid flashcard response structure'), { statusCode: 502, code: 'INVALID_SHAPE' });
  }

  const title = typeof data.title === 'string' ? data.title.trim() : 'Study Flashcards';

  if (!Array.isArray(data.flashcards) || data.flashcards.length === 0) {
    throw Object.assign(new Error('No flashcards generated'), { statusCode: 502, code: 'INVALID_SHAPE' });
  }

  const flashcards = data.flashcards
    .filter(card => card && typeof card.question === 'string' && typeof card.answer === 'string')
    .map(card => ({
      question: card.question.trim(),
      answer: card.answer.trim(),
    }));

  if (flashcards.length === 0) {
    throw Object.assign(new Error('All flashcards were invalid'), { statusCode: 502, code: 'INVALID_SHAPE' });
  }

  return { title, flashcards };
}

export function validateQuizResponse(data) {
  if (!data || typeof data !== 'object') {
    throw Object.assign(new Error('Invalid quiz response structure'), { statusCode: 502, code: 'INVALID_SHAPE' });
  }

  const title = typeof data.title === 'string' ? data.title.trim() : 'Study Quiz';

  if (!Array.isArray(data.questions) || data.questions.length === 0) {
    throw Object.assign(new Error('No quiz questions generated'), { statusCode: 502, code: 'INVALID_SHAPE' });
  }

  const questions = data.questions
    .filter(q =>
      q &&
      typeof q.question === 'string' &&
      Array.isArray(q.options) &&
      q.options.length >= 2 &&
      typeof q.correctAnswer === 'string' &&
      typeof q.explanation === 'string'
    )
    .map(q => ({
      question: q.question.trim(),
      options: q.options.map(o => String(o).trim()),
      correctAnswer: q.correctAnswer.trim(),
      explanation: q.explanation.trim(),
    }));

  if (questions.length === 0) {
    throw Object.assign(new Error('All quiz questions were invalid'), { statusCode: 502, code: 'INVALID_SHAPE' });
  }

  return { title, questions };
}
