/**
 * Prompt Service for InterviewAce AI
 * BCA 303 Prompt Engineering Project
 * 
 * Houses all prompt engineering templates and role definitions.
 * Evaluates candidate responses using VERSION 3 (Optimized Prompt).
 */

import {
  buildEvaluationPromptV1,
  buildEvaluationPromptV2,
  buildEvaluationPromptV3
} from '../prompts/evaluationPrompts.js';

export {
  buildEvaluationPromptV1,
  buildEvaluationPromptV2,
  buildEvaluationPromptV3
};

/**
 * System Instruction establishing the AI Interviewer persona
 */
export const INTERVIEWER_SYSTEM_INSTRUCTION = `You are "InterviewAce AI", an elite senior technical interviewer and prompt engineer created for the BCA 303 Prompt Engineering course.
Your objective is to conduct rigorous, highly realistic, and constructive technical and conceptual mock interviews.
Always return your response in strictly valid JSON conforming to the requested schema.
Do not wrap your response in markdown code blocks or backticks unless specified. Return parseable JSON only.`;

/**
 * Builds the prompt to generate an adaptive interview question
 * @param {object} params
 * @returns {string}
 */
export function buildQuestionPrompt({
  role,
  difficulty = 'Medium',
  questionNumber = 1,
  totalQuestions = 5,
  previousQuestions = [],
  previousPerformance = []
}) {
  const prevQuestionsContext = previousQuestions.length > 0
    ? `PREVIOUS QUESTIONS ALREADY ASKED (DO NOT REPEAT OR OVERLAP):\n${previousQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n')}`
    : 'This is the first question of the interview round.';

  const performanceContext = previousPerformance.length > 0
    ? `CANDIDATE RECENT PERFORMANCE CONTEXT:\n${previousPerformance.map((p, i) => `- Q${i + 1} (${p.category || 'Topic'}): Score ${p.score || 'N/A'}/10. Feedback note: ${p.feedback || 'Good attempt'}`).join('\n')}\nUse this context to adapt: if candidate excelled, challenge deeper; if they struggled, probe a foundational or related aspect.`
    : 'No previous performance recorded yet. Start with standard difficulty calibration.';

  return `
TASK: Generate Question ${questionNumber} of ${totalQuestions} for an interview candidate.

TARGET ROLE: ${role}
DIFFICULTY: ${difficulty}
QUESTION NUMBER: ${questionNumber} of ${totalQuestions}

${prevQuestionsContext}

${performanceContext}

QUESTION REQUIREMENTS:
1. Must be highly relevant to industry standards for a "${role}".
2. Calibrate depth to "${difficulty}" level:
   - Easy: Foundational definitions, core syntax, primary architecture concepts.
   - Medium: Practical problem solving, framework mechanics, trade-offs, debugging scenarios.
   - Hard: System design, high-scale performance, subtle edge cases, architectural trade-offs.
3. Keep the question crisp, unambiguous, and thought-provoking.
4. Include a subtle, encouraging hint to guide the candidate.
5. Provide 2-4 expected key evaluation points that a strong answer must address.

OUTPUT FORMAT:
Return a JSON object with this exact structure:
{
  "id": ${questionNumber},
  "role": "${role}",
  "difficulty": "${difficulty}",
  "category": "Core domain / category (e.g. State Management, Indexing, Concurrency)",
  "question": "The interview question text",
  "hint": "Helpful guidance or hint for the candidate",
  "expectedKeyPoints": [
    "Key point 1",
    "Key point 2",
    "Key point 3"
  ]
}
`.trim();
}

/**
 * Builds the evaluation prompt using VERSION 3 (Optimized Prompt) in production
 * @param {object} params
 * @returns {string}
 */
export function buildEvaluationPrompt(params) {
  // Uses Version 3 (Optimized Prompt) as requested
  return buildEvaluationPromptV3(params);
}

/**
 * Builds the prompt to generate the comprehensive final performance report
 * @param {object} params
 * @returns {string}
 */
export function buildReportPrompt({
  role,
  difficulty = 'Medium',
  evaluations = []
}) {
  const evaluationsContext = evaluations.map((item, idx) => {
    const strengthsText = Array.isArray(item.strengths) ? item.strengths.join('; ') : '';
    const improvementsText = Array.isArray(item.improvements)
      ? item.improvements.join('; ')
      : Array.isArray(item.areasOfImprovement)
      ? item.areasOfImprovement.join('; ')
      : '';

    return `
--- Question ${idx + 1} ---
Category: ${item.category || item.question?.category || 'Technical Assessment'}
Question: ${item.question?.question || item.question || `Question ${idx + 1}`}
Candidate Answer: ${item.userAnswer || '(No answer provided)'}
Score: ${item.score || 0}/10
Technical Correctness: ${item.technicalCorrectness || 'Assessed'}
Conceptual Understanding: ${item.conceptualUnderstanding || 'Assessed'}
Clarity: ${item.clarity || 'Assessed'}
Completeness: ${item.completeness || 'Assessed'}
Strengths Noted: ${strengthsText}
Improvements Noted: ${improvementsText}
`;
  }).join('\n');

  return `
TASK: Generate a final, holistic interview performance scorecard synthesizing the candidate's performance across all completed questions.

ROLE: ${role}
DIFFICULTY: ${difficulty}
TOTAL QUESTIONS: ${evaluations.length}

DETAILED SESSION ROUND LOG:
${evaluationsContext}

INSTRUCTIONS:
1. Calculate:
   - totalScore: Sum of scores across all questions.
   - maxScore: ${evaluations.length * 10}.
   - averageScore: Average score across questions (e.g. 8.4).
   - ratingBand: "Outstanding Performance" (avg >= 8.5), "Strong & Competent" (avg >= 7.0), or "Developing Proficiency" (avg < 7.0).
2. Synthesize an Executive Performance Summary (2-3 sentences providing actionable high-level evaluation).
3. Identify 3-4 overarching Strengths demonstrated throughout the interview.
4. Identify 3-4 overarching Weak Areas or knowledge gaps to address.
5. Provide 4 actionable, prioritized Preparation Recommendations for their interview readiness and prompt engineering practice.

OUTPUT FORMAT:
Return a JSON object with this exact structure:
{
  "totalScore": "42.5",
  "maxScore": ${evaluations.length * 10},
  "averageScore": "8.5",
  "ratingBand": "Outstanding Performance",
  "performanceSummary": "Synthesized executive performance summary text...",
  "strengths": [
    "Overall strength 1",
    "Overall strength 2",
    "Overall strength 3"
  ],
  "weakAreas": [
    "Overall weak area 1",
    "Overall weak area 2",
    "Overall weak area 3"
  ],
  "recommendations": [
    "Actionable preparation recommendation 1",
    "Actionable preparation recommendation 2",
    "Actionable preparation recommendation 3",
    "Actionable preparation recommendation 4"
  ]
}
`.trim();
}
