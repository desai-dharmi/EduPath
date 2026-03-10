import express from 'express';
import { getQuestions, submitQuiz, getQuizResult } from '../controllers/quizController.js';
import requireAuth from '../middleware/auth.js';

const router = express.Router();

router.get('/questions', getQuestions); // Public or Auth, let's keep it open
router.post('/submit', requireAuth, submitQuiz);
router.get('/result', requireAuth, getQuizResult);

export default router;
