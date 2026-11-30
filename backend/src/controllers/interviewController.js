import {
  buildQuestionPrompt,
  buildEvaluationPrompt,
  buildReportPrompt,
  buildEvaluationPromptV1,
  buildEvaluationPromptV2,
  buildEvaluationPromptV3
} from '../services/promptService.js';
import { generateStructuredContent } from '../services/geminiService.js';
import { isGeminiConfigured, DEFAULT_GEMINI_MODEL, getActiveModel, verifyGeminiService } from '../config/gemini.js';

const VALID_DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

/**
 * Normalizes and bounds the evaluation score to a float between 0.0 and 10.0
 * @param {any} rawScore 
 * @returns {number}
 */
function normalizeScore(rawScore) {
  const parsed = parseFloat(rawScore);
  if (isNaN(parsed)) return 5.0;
  const clamped = Math.min(10.0, Math.max(0.0, parsed));
  return Math.round(clamped * 10) / 10;
}

/**
 * Validates and handles POST /api/interview/question
 * Generates an interview question based on job role, difficulty, and previous performance
 */
export async function generateQuestion(req, res, next) {
  try {
    const {
      role,
      difficulty = 'Medium',
      questionNumber = 1,
      totalQuestions = 5,
      previousQuestions = [],
      previousPerformance = []
    } = req.body;

    // Input Validation
    if (!role || typeof role !== 'string' || role.trim() === '') {
      return res.status(400).json({
        error: 'Invalid Input',
        message: 'The "role" field is required and must be a non-empty string.'
      });
    }

    if (!VALID_DIFFICULTIES.includes(difficulty)) {
      return res.status(400).json({
        error: 'Invalid Input',
        message: `The "difficulty" field must be one of: ${VALID_DIFFICULTIES.join(', ')}.`
      });
    }

    const qNum = parseInt(questionNumber, 10);
    const totalQ = parseInt(totalQuestions, 10);

    if (isNaN(qNum) || qNum < 1) {
      return res.status(400).json({
        error: 'Invalid Input',
        message: 'The "questionNumber" must be a positive integer.'
      });
    }

    if (isNaN(totalQ) || totalQ < 1) {
      return res.status(400).json({
        error: 'Invalid Input',
        message: 'The "totalQuestions" must be a positive integer.'
      });
    }

    if (!Array.isArray(previousQuestions)) {
      return res.status(400).json({
        error: 'Invalid Input',
        message: 'The "previousQuestions" must be an array of strings.'
      });
    }

    if (!Array.isArray(previousPerformance)) {
      return res.status(400).json({
        error: 'Invalid Input',
        message: 'The "previousPerformance" must be an array of objects.'
      });
    }

    // Build Prompt & Call Gemini
    const prompt = buildQuestionPrompt({
      role: role.trim(),
      difficulty,
      questionNumber: qNum,
      totalQuestions: totalQ,
      previousQuestions,
      previousPerformance
    });

    const questionData = await generateStructuredContent(prompt);

    // Ensure standard question structure
    const normalizedQuestion = {
      id: questionData.id || qNum,
      role: questionData.role || role.trim(),
      difficulty: questionData.difficulty || difficulty,
      category: questionData.category || 'Technical Assessment',
      question: questionData.question || 'Explain your technical approach.',
      hint: questionData.hint || '',
      expectedKeyPoints: Array.isArray(questionData.expectedKeyPoints) ? questionData.expectedKeyPoints : []
    };

    return res.status(200).json({
      success: true,
      data: normalizedQuestion
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Validates and handles POST /api/interview/evaluate
 * Evaluates the student's submitted answer using VERSION 3 (Optimized Prompt)
 */
export async function evaluateAnswer(req, res, next) {
  try {
    const {
      role = 'Software Developer',
      difficulty = 'Medium',
      question,
      userAnswer,
      category = 'Technical Knowledge',
      expectedKeyPoints = []
    } = req.body;

    // Input Validation: Reject empty question or empty answer
    if (!question || typeof question !== 'string' || question.trim() === '') {
      return res.status(400).json({
        error: 'Invalid Input',
        message: 'The "question" field is required and must be a non-empty string.'
      });
    }

    if (!userAnswer || typeof userAnswer !== 'string' || userAnswer.trim() === '') {
      return res.status(400).json({
        error: 'Invalid Input',
        message: 'The "userAnswer" field is required and must contain the candidate\'s answer. Empty answers cannot be evaluated.'
      });
    }

    // Uses Version 3 (Optimized Prompt)
    const prompt = buildEvaluationPrompt({
      role,
      difficulty,
      question: question.trim(),
      userAnswer: userAnswer.trim(),
      category,
      expectedKeyPoints: Array.isArray(expectedKeyPoints) ? expectedKeyPoints : []
    });

    const rawData = await generateStructuredContent(prompt);

    // Normalize and enforce all 8 required schema fields & score range 0-10
    const normalizedEvaluation = {
      score: normalizeScore(rawData.score),
      technicalCorrectness: String(rawData.technicalCorrectness || 'Assessment complete.').trim(),
      conceptualUnderstanding: String(rawData.conceptualUnderstanding || 'Assessment complete.').trim(),
      clarity: String(rawData.clarity || 'Assessment complete.').trim(),
      completeness: String(rawData.completeness || 'Assessment complete.').trim(),
      strengths: Array.isArray(rawData.strengths) ? rawData.strengths : [],
      improvements: Array.isArray(rawData.improvements)
        ? rawData.improvements
        : Array.isArray(rawData.areasOfImprovement)
        ? rawData.areasOfImprovement
        : [],
      sampleAnswer: String(rawData.sampleAnswer || '').trim()
    };

    return res.status(200).json({
      success: true,
      version: 'V3-Optimized',
      data: normalizedEvaluation
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Validates and handles POST /api/interview/report
 * Generates a comprehensive final interview performance report
 */
export async function generateReport(req, res, next) {
  try {
    const {
      role = 'Software Developer',
      difficulty = 'Medium',
      evaluations
    } = req.body;

    // Input Validation
    if (!Array.isArray(evaluations) || evaluations.length === 0) {
      return res.status(400).json({
        error: 'Invalid Input',
        message: 'The "evaluations" field is required and must be a non-empty array of completed question evaluations.'
      });
    }

    // Build Prompt & Call Gemini
    const prompt = buildReportPrompt({
      role,
      difficulty,
      evaluations
    });

    const reportData = await generateStructuredContent(prompt);

    // Calculate baseline score bounds
    const totalScoreNum = evaluations.reduce((sum, item) => sum + (parseFloat(item.score) || 0), 0);
    const avgScoreNum = Math.round((totalScoreNum / evaluations.length) * 10) / 10;

    const normalizedReport = {
      totalScore: reportData.totalScore ? String(reportData.totalScore) : String(Math.round(totalScoreNum * 10) / 10),
      maxScore: reportData.maxScore || (evaluations.length * 10),
      averageScore: reportData.averageScore ? String(reportData.averageScore) : String(avgScoreNum),
      ratingBand: reportData.ratingBand || (avgScoreNum >= 8.5 ? 'Outstanding Performance' : avgScoreNum >= 7.0 ? 'Strong & Competent' : 'Developing Proficiency'),
      performanceSummary: String(reportData.performanceSummary || 'Performance evaluated successfully across all dimensions.').trim(),
      strengths: Array.isArray(reportData.strengths) ? reportData.strengths : ['Strong technical foundation demonstrated.'],
      weakAreas: Array.isArray(reportData.weakAreas) ? reportData.weakAreas : ['Edge-case handling can be practiced further.'],
      recommendations: Array.isArray(reportData.recommendations) ? reportData.recommendations : ['Continue practicing timed technical interviews with structured prompt rubrics.']
    };

    return res.status(200).json({
      success: true,
      data: normalizedReport
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Handles POST /api/interview/compare-prompts
 * Executes the exact same question and answer through V1 (Basic), V2 (Detailed), and V3 (Optimized)
 * Returns all three outputs for side-by-side prompt engineering analysis
 */
export async function comparePrompts(req, res, next) {
  try {
    const {
      role = 'Frontend Developer',
      difficulty = 'Medium',
      category = 'Core Concepts',
      question,
      userAnswer
    } = req.body;

    if (!question || typeof question !== 'string' || question.trim() === '') {
      return res.status(400).json({
        error: 'Invalid Input',
        message: 'The "question" field is required.'
      });
    }

    if (!userAnswer || typeof userAnswer !== 'string' || userAnswer.trim() === '') {
      return res.status(400).json({
        error: 'Invalid Input',
        message: 'The "userAnswer" field is required.'
      });
    }

    const cleanQuestion = question.trim();
    const cleanAnswer = userAnswer.trim();

    // 1. Version 1 Prompt Execution
    const p1 = buildEvaluationPromptV1(cleanQuestion, cleanAnswer);
    const start1 = Date.now();
    const rawV1 = await generateStructuredContent(p1);
    const duration1 = Date.now() - start1;
    const outputV1 = {
      ...rawV1,
      score: normalizeScore(rawV1.score)
    };

    // 2. Version 2 Prompt Execution
    const p2 = buildEvaluationPromptV2({
      role,
      difficulty,
      question: cleanQuestion,
      userAnswer: cleanAnswer
    });
    const start2 = Date.now();
    const rawV2 = await generateStructuredContent(p2);
    const duration2 = Date.now() - start2;
    const outputV2 = {
      ...rawV2,
      score: normalizeScore(rawV2.score)
    };

    // 3. Version 3 Prompt Execution
    const p3 = buildEvaluationPromptV3({
      role,
      difficulty,
      category,
      question: cleanQuestion,
      userAnswer: cleanAnswer
    });
    const start3 = Date.now();
    const rawV3 = await generateStructuredContent(p3);
    const duration3 = Date.now() - start3;
    const outputV3 = {
      ...rawV3,
      score: normalizeScore(rawV3.score)
    };

    return res.status(200).json({
      success: true,
      testCase: {
        role,
        difficulty,
        category,
        question: cleanQuestion,
        userAnswer: cleanAnswer
      },
      comparison: {
        v1_basic: {
          name: 'VERSION 1 – Basic Prompt',
          prompt: p1,
          output: outputV1,
          latencyMs: duration1
        },
        v2_detailed: {
          name: 'VERSION 2 – Detailed Prompt',
          prompt: p2,
          output: outputV2,
          latencyMs: duration2
        },
        v3_optimized: {
          name: 'VERSION 3 – Optimized Prompt (Production)',
          prompt: p3,
          output: outputV3,
          latencyMs: duration3
        }
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Handles GET /api/health
 * Checks backend server status and verifies live Gemini AI service readiness
 */
export async function getHealth(req, res) {
  try {
    const forceRefresh = req.query?.refresh === 'true';
    const verification = await verifyGeminiService(forceRefresh);
    const isServiceReady = Boolean(verification.ok);

    return res.status(200).json({
      status: 'healthy',
      project: 'InterviewAce AI',
      course: 'BCA 303 Prompt Engineering',
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      gemini: {
        configured: isServiceReady,
        verified: isServiceReady,
        model: verification.model || getActiveModel(),
        displayName: verification.displayName || verification.model || getActiveModel(),
        message: verification.message,
        ...(verification.error && { error: verification.error })
      }
    });
  } catch (err) {
    return res.status(200).json({
      status: 'healthy',
      project: 'InterviewAce AI',
      course: 'BCA 303 Prompt Engineering',
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      gemini: {
        configured: false,
        verified: false,
        model: getActiveModel(),
        message: err.message || 'Gemini service verification failed.',
        error: 'VERIFICATION_EXCEPTION'
      }
    });
  }
}
