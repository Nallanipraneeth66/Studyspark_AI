export function validateFlashcardData(data) {
  if (!data || typeof data !== 'object') return false;
  if (typeof data.title !== 'string') return false;
  if (!Array.isArray(data.flashcards) || data.flashcards.length === 0) return false;
  return data.flashcards.every(
    card => card && typeof card.question === 'string' && typeof card.answer === 'string'
  );
}

export function validateQuizData(data) {
  if (!data || typeof data !== 'object') return false;
  if (typeof data.title !== 'string') return false;
  if (!Array.isArray(data.questions) || data.questions.length === 0) return false;
  return data.questions.every(
    q => q &&
      typeof q.question === 'string' &&
      Array.isArray(q.options) &&
      q.options.length >= 2 &&
      typeof q.correctAnswer === 'string' &&
      typeof q.explanation === 'string'
  );
}
