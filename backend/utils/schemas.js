// JSON Schemas used with Gemini's responseSchema for guaranteed structured output

export const flashcardResponseSchema = {
  type: 'object',
  properties: {
    title: { type: 'string', description: 'Descriptive title for the flashcard set' },
    flashcards: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          question: { type: 'string', description: 'The flashcard question' },
          answer: { type: 'string', description: 'The flashcard answer' },
        },
        required: ['question', 'answer'],
      },
    },
  },
  required: ['title', 'flashcards'],
};

export const quizResponseSchema = {
  type: 'object',
  properties: {
    title: { type: 'string', description: 'Descriptive title for the quiz' },
    questions: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          question: { type: 'string', description: 'The quiz question' },
          options: {
            type: 'array',
            items: { type: 'string' },
            description: 'Four multiple choice options',
          },
          correctAnswer: { type: 'string', description: 'The correct option text' },
          explanation: { type: 'string', description: 'Why this answer is correct' },
        },
        required: ['question', 'options', 'correctAnswer', 'explanation'],
      },
    },
  },
  required: ['title', 'questions'],
};
