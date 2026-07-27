import { callGemini } from '../services/geminiService.js';
import { validateFlashcardResponse } from '../services/validatorService.js';
import { buildFlashcardPrompt } from '../prompts/flashcardPrompt.js';
import { flashcardResponseSchema } from '../utils/schemas.js';

export async function generateFlashcards(req, res, next) {
  try {
    const { topic, difficulty = 'medium', count = 10 } = req.body;

    const prompt = buildFlashcardPrompt(topic, difficulty, count);

    const rawResponse = await callGemini(prompt, flashcardResponseSchema);

    const validatedData = validateFlashcardResponse(rawResponse);

    res.json({ success: true, data: validatedData });
  } catch (error) {
    next(error);
  }
}
