import { Router } from 'express';
import { generateFlashcards } from '../controllers/flashcardController.js';
import { generateQuiz } from '../controllers/quizController.js';
import { validateGenerateRequest } from '../middleware/validateRequest.js';

const router = Router();

router.post('/generate-flashcards', validateGenerateRequest, generateFlashcards);
router.post('/generate-quiz', validateGenerateRequest, generateQuiz);

export default router;
