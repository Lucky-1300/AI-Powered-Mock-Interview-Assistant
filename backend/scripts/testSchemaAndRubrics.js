/**
 * Schema & Prompt Engine Verification Test
 * Tests normalization, score bounds (0-10), and 8-field schema adherence
 */

import { cleanAndParseJson } from '../src/services/geminiService.js';

console.log('================================================================');
console.log('🧪 TESTING SCHEMA NORMALIZATION & RUBRICS');
console.log('================================================================\n');

function normalizeScore(rawScore) {
  const parsed = parseFloat(rawScore);
  if (isNaN(parsed)) return 5.0;
  const clamped = Math.min(10.0, Math.max(0.0, parsed));
  return Math.round(clamped * 10) / 10;
}

function normalizeEvaluation(rawData) {
  return {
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
}

// 1. Test Clean and Parse JSON with Markdown Fences
const sampleMarkdownOutput = `
Here is the evaluation:
\`\`\`json
{
  "score": 8.7,
  "technicalCorrectness": "Accurately explained Virtual DOM reconciliation.",
  "conceptualUnderstanding": "Strong grasp of diffing algorithms.",
  "clarity": "Structured and clear.",
  "completeness": "Good coverage of core topics.",
  "strengths": ["Mentioned batch updates", "Accurate diffing description"],
  "improvements": ["Could mention React Fiber keys"],
  "sampleAnswer": "The Virtual DOM is an in-memory representation..."
}
\`\`\`
`;

const parsed = cleanAndParseJson(sampleMarkdownOutput);
const normalized = normalizeEvaluation(parsed);

const hasAll8Fields = 
  typeof normalized.score === 'number' &&
  normalized.technicalCorrectness &&
  normalized.conceptualUnderstanding &&
  normalized.clarity &&
  normalized.completeness &&
  Array.isArray(normalized.strengths) &&
  Array.isArray(normalized.improvements) &&
  normalized.sampleAnswer;

const scoreValid = normalized.score >= 0 && normalized.score <= 10;

console.log('1. Markdown Code Fence Extraction: ', parsed.score === 8.7 ? '✅ PASS' : '❌ FAIL');
console.log('2. All 8 Required Fields Present:   ', hasAll8Fields ? '✅ PASS' : '❌ FAIL');
console.log('3. Score Clamped Between 0 and 10:  ', scoreValid ? '✅ PASS' : '❌ FAIL');

// Test Boundary Clamping
const high = normalizeScore(14.5);
const low = normalizeScore(-3.2);
console.log('4. High Score Clamping (14.5 -> 10):', high === 10 ? '✅ PASS' : '❌ FAIL');
console.log('5. Low Score Clamping (-3.2 -> 0):  ', low === 0 ? '✅ PASS' : '❌ FAIL');
console.log('\n================================================================');
