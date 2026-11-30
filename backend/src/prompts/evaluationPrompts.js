/**
 * Prompt Engineering Modules for InterviewAce AI
 * BCA 303: Prompt Engineering Course
 * 
 * Contains three documented prompt iterations for interview answer evaluation:
 * - VERSION 1: Basic Prompt
 * - VERSION 2: Detailed Prompt
 * - VERSION 3: Optimized Prompt (Used in production)
 */

/**
 * Standard Evaluation Output JSON Schema:
 * {
 *   "score": 0,
 *   "technicalCorrectness": "",
 *   "conceptualUnderstanding": "",
 *   "clarity": "",
 *   "completeness": "",
 *   "strengths": [],
 *   "improvements": [],
 *   "sampleAnswer": ""
 * }
 */

/**
 * ============================================================================
 * VERSION 1 – Basic Prompt
 * ============================================================================
 * Design: Simple, unconstrained prompt asking the model to evaluate an answer.
 * Limitations:
 * - No persona or target role calibration.
 * - No difficulty anchors or scale boundaries.
 * - Higher risk of hallucinations or overly generous scoring.
 * - Variable phrasing across runs.
 */
export function buildEvaluationPromptV1(question, userAnswer) {
  return `
Evaluate this student's interview answer to the question.

Question:
"${question}"

Student's Answer:
"${userAnswer}"

Criteria:
- Technical correctness
- Conceptual understanding
- Clarity
- Completeness

Return your evaluation in valid JSON with this exact schema:
{
  "score": 0,
  "technicalCorrectness": "",
  "conceptualUnderstanding": "",
  "clarity": "",
  "completeness": "",
  "strengths": [],
  "improvements": [],
  "sampleAnswer": ""
}
`.trim();
}

/**
 * ============================================================================
 * VERSION 2 – Detailed Prompt
 * ============================================================================
 * Design: Context-aware prompt incorporating job role, difficulty, explicit
 * criteria explanations, and a defined 0-10 score range.
 * Improvements over V1:
 * - Role-specific evaluation standards (e.g. Frontend vs Backend vs Python).
 * - Difficulty scaling (Easy vs Medium vs Hard).
 * - Defined scoring range (0 to 10).
 * Limitations:
 * - Lacks anti-hallucination instructions.
 * - Lacks granular score calibration bands (what distinguishes a 7 from an 8.5).
 */
export function buildEvaluationPromptV2({
  role = 'Software Developer',
  difficulty = 'Medium',
  question,
  userAnswer
}) {
  return `
You are an interviewer evaluating an interview answer for a "${role}" position at "${difficulty}" difficulty level.

Interview Question:
"${question}"

Student's Answer:
"${userAnswer}"

Please evaluate the answer based on the following four criteria:
1. Technical correctness: How technically accurate and factually correct the answer is for a ${role}.
2. Conceptual understanding: Whether the student demonstrates understanding of core underlying concepts and mechanics.
3. Clarity: How clearly, logically, and concisely the student articulates their response.
4. Completeness: Whether the student addressed all aspects of the question and mentioned critical trade-offs.

Provide constructive feedback including strengths, areas of improvement, and a better sample answer.

Return your evaluation strictly in valid JSON conforming to this schema:
{
  "score": 0,
  "technicalCorrectness": "Detailed feedback on technical accuracy",
  "conceptualUnderstanding": "Detailed feedback on conceptual depth",
  "clarity": "Detailed feedback on structure and clarity",
  "completeness": "Detailed feedback on question coverage",
  "strengths": ["Specific strength 1", "Specific strength 2"],
  "improvements": ["Specific area to improve 1", "Specific area to improve 2"],
  "sampleAnswer": "An improved model answer suitable for a ${role} interview"
}
`.trim();
}

/**
 * ============================================================================
 * VERSION 3 – Optimized Prompt (Production Standard)
 * ============================================================================
 * Design: State-of-the-art prompt engineered for precision, rubric alignment,
 * zero-shot chain of reasoning, anti-hallucination guardrails, and deterministic
 * JSON structure.
 * Key Enhancements:
 * 1. Persona & Authority: Defined as "InterviewAce AI", senior technical evaluator.
 * 2. Grounded Truth / Anti-Hallucination: Explicit directive to ONLY grade what the
 *    candidate wrote; no inventing facts or assuming unstated knowledge.
 * 3. Calibrated Scoring Rubric: Rigid 0.0 to 10.0 scale with clear threshold definitions.
 * 4. Four-Dimensional Rubric Anchors: Specific guidelines for Technical Correctness,
 *    Conceptual Understanding, Clarity, and Completeness.
 * 5. Deterministic JSON Output: Strictly typed fields matching requested schema.
 */
export function buildEvaluationPromptV3({
  role = 'Software Developer',
  difficulty = 'Medium',
  category = 'Core Technical Concepts',
  expectedKeyPoints = [],
  question,
  userAnswer
}) {
  const benchmarkPoints = expectedKeyPoints && expectedKeyPoints.length > 0
    ? `EXPECTED BENCHMARK KEY POINTS:\n${expectedKeyPoints.map((pt, i) => `${i + 1}. ${pt}`).join('\n')}\n`
    : '';

  return `
ROLE & PERSONA:
You are InterviewAce AI, an expert technical interviewer and rigorous prompt engineering evaluator assessing candidates for a "${role}" role.

EVALUATION CONTEXT:
- Target Role: ${role}
- Difficulty Level: ${difficulty}
- Category: ${category}
${benchmarkPoints}
QUESTION:
"${question}"

CANDIDATE'S SUBMITTED ANSWER:
"${userAnswer}"

EVALUATION RULES & GUARDRAILS:
1. Grounded Evaluation (Anti-Hallucination):
   - Evaluate ONLY the explicit statements provided in the candidate's answer.
   - Do NOT assume knowledge they failed to articulate.
   - Do NOT invent or fabricate facts on the candidate's behalf.
   - If the answer is vague, brief, or incorrect, reflect that accurately in the score.

2. Calibrated Scoring Rubric (0.0 to 10.0 scale, one decimal place):
   - 9.0 - 10.0: Outstanding. Highly accurate, comprehensive, mentions real-world trade-offs or edge cases.
   - 7.5 - 8.9: Strong. Covers all key mechanisms with correct technical terminology.
   - 6.0 - 7.4: Competent. Understands the basic premise, but lacks depth, precision, or omits key parts.
   - 4.0 - 5.9: Partial. Contains notable misconceptions, superficial buzzwords, or is incomplete.
   - Below 4.0: Significantly incorrect, off-topic, or trivial (e.g. 1-2 generic words).

3. Criteria Assessment Guidelines:
   - "technicalCorrectness": Assess factual correctness of statements, APIs, architectures, and algorithms.
   - "conceptualUnderstanding": Assess depth of "why" and "how" the system behaves, beyond rote memorization.
   - "clarity": Assess flow, conciseness, coherence, and professional communication.
   - "completeness": Assess whether all parts of the question prompt were addressed.

4. Actionable Feedback:
   - "strengths": Array of 2 to 4 distinct, concrete strengths observed in their answer.
   - "improvements": Array of 2 to 3 actionable, specific technical gaps or concepts to practice.
   - "sampleAnswer": A high-yield, prompt-engineered benchmark model answer (1 to 2 paragraphs) demonstrating how an industry expert answers this question.

OUTPUT FORMAT:
Return strictly parseable JSON conforming to this schema without markdown fences:
{
  "score": 0.0,
  "technicalCorrectness": "String assessing technical correctness",
  "conceptualUnderstanding": "String assessing conceptual understanding",
  "clarity": "String assessing communication clarity",
  "completeness": "String assessing question completeness",
  "strengths": ["Observed strength 1", "Observed strength 2"],
  "improvements": ["Actionable improvement 1", "Actionable improvement 2"],
  "sampleAnswer": "Comprehensive benchmark sample answer text"
}
`.trim();
}
