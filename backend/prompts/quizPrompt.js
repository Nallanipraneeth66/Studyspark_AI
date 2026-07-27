export function buildQuizPrompt(topic, difficulty, count) {
  const difficultyGuide = {
    easy: 'Questions should test basic recall and understanding. Options should be clearly distinguishable.',
    medium: 'Questions should test application and analysis. Include plausible distractors.',
    hard: 'Questions should test deep understanding and edge cases. Distractors should be very plausible.',
  };

  return `Generate exactly ${count} multiple-choice quiz questions about the following topic.

Topic/Notes: ${topic}

Difficulty: ${difficulty} - ${difficultyGuide[difficulty] || difficultyGuide.medium}

Requirements:
- Each question must have exactly 4 options
- Exactly one option must be correct
- Include a clear explanation for why the correct answer is right
- Distractors should be plausible but clearly wrong when analyzed
- Cover different aspects of the topic
- Questions should progress from fundamental to advanced
- Generate a descriptive title for this quiz

Return ONLY valid JSON with this exact structure:
{
  "title": "Descriptive title for the quiz",
  "questions": [
    {
      "question": "Clear question text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": "The exact text of the correct option",
      "explanation": "Why this answer is correct"
    }
  ]
}`;
}
