import { Router } from 'express';
import {
  generateQuestion,
  evaluateAnswer,
  generateReport,
  comparePrompts
} from '../controllers/interviewController.js';

const router = Router();

// POST /api/interview/question - Generate dynamic question based on role, difficulty & previous performance
router.post('/question', generateQuestion);

// POST /api/interview/evaluate - Evaluate student answer using V3 (Optimized Prompt)
router.post('/evaluate', evaluateAnswer);

// POST /api/interview/report - Generate final interview performance report
router.post('/report', generateReport);

// POST /api/interview/compare-prompts - Test the same question/answer against V1, V2, and V3
router.post('/compare-prompts', comparePrompts);

export default router;
