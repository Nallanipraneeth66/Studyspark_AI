export function buildFlashcardPrompt(topic, difficulty, count) {
  const difficultyGuide = {
    easy: 'Use simple language and cover foundational concepts. Suitable for beginners.',
    medium: 'Use moderate complexity. Cover core concepts with some depth. Suitable for intermediate learners.',
    hard: 'Use advanced terminology and cover nuanced, in-depth concepts. Suitable for advanced learners.',
  };

  return `Generate exactly ${count} study flashcards about the following topic.

Topic/Notes: ${topic}

Difficulty: ${difficulty} - ${difficultyGuide[difficulty] || difficultyGuide.medium}

Requirements:
- Each flashcard must have a clear, specific question and a comprehensive answer
- Questions should test understanding, not just recall
- Answers should be concise but complete (1-3 sentences)
- Cover different aspects of the topic
- Order from fundamental to advanced concepts
- Generate a descriptive title for this flashcard set

Return ONLY valid JSON with this exact structure:
{
  "title": "Descriptive title for the flashcard set",
  "flashcards": [
    {
      "question": "Clear question text",
      "answer": "Comprehensive answer text"
    }
  ]
}`;
}
