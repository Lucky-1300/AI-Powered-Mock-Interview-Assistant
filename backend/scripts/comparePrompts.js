/**
 * BCA 303 Prompt Engineering Comparison Runner
 * InterviewAce AI
 * 
 * Runs a standardized technical interview question and candidate answer
 * across Version 1 (Basic), Version 2 (Detailed), and Version 3 (Optimized)
 * using the real Gemini model to compare prompt engineering effectiveness.
 */

import dotenv from 'dotenv';
dotenv.config();

import {
  buildEvaluationPromptV1,
  buildEvaluationPromptV2,
  buildEvaluationPromptV3
} from '../src/prompts/evaluationPrompts.js';
import { generateStructuredContent } from '../src/services/geminiService.js';
import { isGeminiConfigured, DEFAULT_GEMINI_MODEL } from '../src/config/gemini.js';

// Standardized Benchmark Test Case
const TEST_CASE = {
  role: 'Frontend Developer',
  difficulty: 'Medium',
  category: 'React & Virtual DOM',
  question: 'Explain what the Virtual DOM is in React and how the reconciliation process optimizes rendering performance.',
  userAnswer: 'The Virtual DOM is a lightweight copy of the real DOM in memory. When state changes, React creates a new virtual DOM, compares it with the old one using a diffing algorithm, and updates only the parts that changed in the real DOM instead of reloading the entire page.'
};

async function runComparison() {
  console.log('================================================================');
  console.log('🧪 BCA 303: PROMPT ENGINEERING COMPARISON TEST SUITE');
  console.log('🤖 Model:', DEFAULT_GEMINI_MODEL);
  console.log('================================================================\n');

  if (!isGeminiConfigured()) {
    console.error('❌ Error: GEMINI_API_KEY is not configured in backend/.env');
    console.error('👉 Please set GEMINI_API_KEY in backend/.env to run this test with live AI outputs.\n');
    process.exit(1);
  }

  console.log('📋 BENCHMARK INPUT:');
  console.log(`• Role:       ${TEST_CASE.role}`);
  console.log(`• Difficulty: ${TEST_CASE.difficulty}`);
  console.log(`• Question:   "${TEST_CASE.question}"`);
  console.log(`• Answer:     "${TEST_CASE.userAnswer}"\n`);
  console.log('----------------------------------------------------------------\n');

  try {
    // ------------------------------------------------------------
    // 1. VERSION 1: BASIC PROMPT
    // ------------------------------------------------------------
    console.log('🚀 [1/3] Executing VERSION 1 (Basic Prompt)...');
    const promptV1 = buildEvaluationPromptV1(TEST_CASE.question, TEST_CASE.userAnswer);
    const startV1 = Date.now();
    const resultV1 = await generateStructuredContent(promptV1);
    const durationV1 = Date.now() - startV1;
    console.log(`✅ Version 1 Completed in ${durationV1}ms\n`);

    // ------------------------------------------------------------
    // 2. VERSION 2: DETAILED PROMPT
    // ------------------------------------------------------------
    console.log('🚀 [2/3] Executing VERSION 2 (Detailed Prompt)...');
    const promptV2 = buildEvaluationPromptV2({
      role: TEST_CASE.role,
      difficulty: TEST_CASE.difficulty,
      question: TEST_CASE.question,
      userAnswer: TEST_CASE.userAnswer
    });
    const startV2 = Date.now();
    const resultV2 = await generateStructuredContent(promptV2);
    const durationV2 = Date.now() - startV2;
    console.log(`✅ Version 2 Completed in ${durationV2}ms\n`);

    // ------------------------------------------------------------
    // 3. VERSION 3: OPTIMIZED PROMPT
    // ------------------------------------------------------------
    console.log('🚀 [3/3] Executing VERSION 3 (Optimized Prompt - Production)...');
    const promptV3 = buildEvaluationPromptV3({
      role: TEST_CASE.role,
      difficulty: TEST_CASE.difficulty,
      category: TEST_CASE.category,
      question: TEST_CASE.question,
      userAnswer: TEST_CASE.userAnswer,
      expectedKeyPoints: [
        'Lightweight in-memory representation of DOM',
        'Diffing algorithm heuristic (O(n) complexity)',
        'Batching real DOM updates to prevent layout reflows'
      ]
    });
    const startV3 = Date.now();
    const resultV3 = await generateStructuredContent(promptV3);
    const durationV3 = Date.now() - startV3;
    console.log(`✅ Version 3 Completed in ${durationV3}ms\n`);

    // ------------------------------------------------------------
    // SIDE-BY-SIDE SUMMARY TABLE
    // ------------------------------------------------------------
    console.log('================================================================');
    console.log('📊 COMPARISON SUMMARY TABLE');
    console.log('================================================================');
    console.table([
      {
        Version: 'V1 - Basic',
        Score: `${resultV1.score}/10`,
        StrengthsCount: resultV1.strengths?.length || 0,
        ImprovementsCount: resultV1.improvements?.length || 0,
        Latency: `${durationV1}ms`
      },
      {
        Version: 'V2 - Detailed',
        Score: `${resultV2.score}/10`,
        StrengthsCount: resultV2.strengths?.length || 0,
        ImprovementsCount: resultV2.improvements?.length || 0,
        Latency: `${durationV2}ms`
      },
      {
        Version: 'V3 - Optimized',
        Score: `${resultV3.score}/10`,
        StrengthsCount: resultV3.strengths?.length || 0,
        ImprovementsCount: resultV3.improvements?.length || 0,
        Latency: `${durationV3}ms`
      }
    ]);

    console.log('\n================================================================');
    console.log('📄 FULL STRUCTURED OUTPUTS');
    console.log('================================================================\n');

    console.log('--- [OUTPUT: VERSION 1 - BASIC PROMPT] ---');
    console.log(JSON.stringify(resultV1, null, 2));

    console.log('\n--- [OUTPUT: VERSION 2 - DETAILED PROMPT] ---');
    console.log(JSON.stringify(resultV2, null, 2));

    console.log('\n--- [OUTPUT: VERSION 3 - OPTIMIZED PROMPT (PRODUCTION)] ---');
    console.log(JSON.stringify(resultV3, null, 2));

    console.log('\n================================================================');
    console.log('🎯 Prompt Engineering Evaluation Complete.');
    console.log('================================================================');
  } catch (err) {
    console.error('❌ Error during prompt comparison execution:', err.message);
  }
}

runComparison();
