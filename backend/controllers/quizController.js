import { callGemini } from '../services/geminiService.js';
import { validateQuizResponse } from '../services/validatorService.js';
import { buildQuizPrompt } from '../prompts/quizPrompt.js';
import { quizResponseSchema } from '../utils/schemas.js';

export async function generateQuiz(req, res, next) {
  try {
    const { topic, difficulty = 'medium', count = 10 } = req.body;

    const prompt = buildQuizPrompt(topic, difficulty, count);

    const rawResponse = await callGemini(prompt, quizResponseSchema);

    const validatedData = validateQuizResponse(rawResponse);

    res.json({ success: true, data: validatedData });
  } catch (error) {
    next(error);
  }
}
