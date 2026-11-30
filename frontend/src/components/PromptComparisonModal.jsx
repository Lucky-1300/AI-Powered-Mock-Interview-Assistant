import React, { useState } from 'react';
import {
  X,
  Play,
  RefreshCw,
  Sparkles,
  Award,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  FileCode,
  Zap,
  Info
} from 'lucide-react';
import { comparePromptsApi, formatApiError } from '../services/api';

const DEFAULT_SAMPLE = {
  role: 'Frontend Developer',
  difficulty: 'Medium',
  question: 'Explain what the Virtual DOM is in React and how the reconciliation process optimizes rendering performance.',
  userAnswer: 'The Virtual DOM is a lightweight copy of the real DOM kept in memory. When state changes, React compares the new virtual DOM with the previous snapshot using a diffing algorithm, and updates only the modified nodes in the real DOM instead of reloading the whole page.'
};

export default function PromptComparisonModal({ isOpen, onClose }) {
  const [role, setRole] = useState(DEFAULT_SAMPLE.role);
  const [difficulty, setDifficulty] = useState(DEFAULT_SAMPLE.difficulty);
  const [question, setQuestion] = useState(DEFAULT_SAMPLE.question);
  const [userAnswer, setUserAnswer] = useState(DEFAULT_SAMPLE.userAnswer);

  const [isLoading, setIsLoading] = useState(false);
  const [comparisonData, setComparisonData] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  if (!isOpen) return null;

  const handleRunComparison = async () => {
    if (!question.trim() || !userAnswer.trim()) {
      setErrorMessage('Please provide both an interview question and candidate answer.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await comparePromptsApi({
        role,
        difficulty,
        question: question.trim(),
        userAnswer: userAnswer.trim()
      });

      setComparisonData(response.comparison);
    } catch (err) {
      console.error('Error running prompt comparison:', err);
      setErrorMessage(formatApiError(err));
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadSample = () => {
    setRole(DEFAULT_SAMPLE.role);
    setDifficulty(DEFAULT_SAMPLE.difficulty);
    setQuestion(DEFAULT_SAMPLE.question);
    setUserAnswer(DEFAULT_SAMPLE.userAnswer);
    setComparisonData(null);
    setErrorMessage(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-3xl border border-sky-100 shadow-2xl w-full max-w-6xl max-h-[92vh] flex flex-col overflow-hidden my-auto">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-sky-50/70 to-blue-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                  Prompt Engineering Comparison Lab
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                  BCA 303 Study Suite
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Run the same question and answer through V1 (Basic), V2 (Detailed), and V3 (Optimized)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          {/* Inputs Section */}
          <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <FileCode className="w-4 h-4 text-blue-600" />
                <span>Test Benchmark Inputs</span>
              </span>

              <button
                type="button"
                onClick={handleLoadSample}
                className="text-xs font-semibold text-blue-600 hover:text-blue-800 underline self-start sm:self-auto"
              >
                Reset to BCA 303 Benchmark Sample
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                  Target Role:
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:border-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                  Difficulty Level:
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:border-blue-500 outline-none"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                Interview Question:
              </label>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:border-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                Candidate's Answer:
              </label>
              <textarea
                rows={3}
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                className="w-full p-3 text-xs rounded-xl border border-slate-200 bg-white focus:border-blue-500 outline-none resize-y leading-relaxed font-sans"
              />
            </div>

            {/* Run Comparison Button */}
            <div className="pt-1 flex items-center justify-between">
              <p className="text-[11px] text-slate-500">
                Executes all 3 prompt versions using live Gemini AI outputs.
              </p>

              <button
                onClick={handleRunComparison}
                disabled={isLoading}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-xl text-xs shadow-md shadow-blue-500/20 transition-all"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Running AI Evaluation (V1, V2, V3)...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Run Live Comparison</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Error executing comparison</p>
                <p className="mt-0.5">{errorMessage}</p>
              </div>
            </div>
          )}

          {/* Side-by-Side Comparison Results */}
          {comparisonData && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
                <Layers className="w-4 h-4 text-blue-600" />
                <span>Side-by-Side Actual AI Output Comparison</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* 1. VERSION 1 CARD */}
                <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 flex flex-col justify-between shadow-xs">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                          Version 1
                        </span>
                        <h4 className="font-bold text-slate-900 text-sm">Basic Prompt</h4>
                      </div>
                      <span className="text-[10px] bg-slate-100 text-slate-600 font-mono px-2 py-0.5 rounded">
                        {comparisonData.v1_basic?.latencyMs}ms
                      </span>
                    </div>

                    <div className="flex items-baseline gap-1.5 p-2 bg-slate-50 rounded-lg">
                      <span className="text-xl font-extrabold text-slate-900">
                        {comparisonData.v1_basic?.output?.score || 0}
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">/ 10</span>
                      <span className="text-[10px] text-slate-500 ml-auto">Unanchored Scale</span>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div>
                        <span className="font-semibold text-slate-800 block text-[11px]">Technical Correctness:</span>
                        <p className="text-slate-600 text-[11px] line-clamp-3 leading-relaxed">
                          {comparisonData.v1_basic?.output?.technicalCorrectness || 'N/A'}
                        </p>
                      </div>

                      <div>
                        <span className="font-semibold text-slate-800 block text-[11px]">Strengths ({comparisonData.v1_basic?.output?.strengths?.length || 0}):</span>
                        <ul className="list-disc pl-4 text-[11px] text-slate-600 space-y-0.5">
                          {comparisonData.v1_basic?.output?.strengths?.slice(0, 2).map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <span className="font-semibold text-slate-800 block text-[11px]">Improvements ({comparisonData.v1_basic?.output?.improvements?.length || 0}):</span>
                        <ul className="list-disc pl-4 text-[11px] text-slate-600 space-y-0.5">
                          {comparisonData.v1_basic?.output?.improvements?.slice(0, 2).map((imp, i) => (
                            <li key={i}>{imp}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 text-[10px] text-slate-400">
                    ⚠️ No role or rubric constraints.
                  </div>
                </div>

                {/* 2. VERSION 2 CARD */}
                <div className="bg-white rounded-2xl border border-blue-200 p-4 space-y-3 flex flex-col justify-between shadow-xs">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <div>
                        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider block">
                          Version 2
                        </span>
                        <h4 className="font-bold text-slate-900 text-sm">Detailed Prompt</h4>
                      </div>
                      <span className="text-[10px] bg-blue-50 text-blue-700 font-mono px-2 py-0.5 rounded border border-blue-200">
                        {comparisonData.v2_detailed?.latencyMs}ms
                      </span>
                    </div>

                    <div className="flex items-baseline gap-1.5 p-2 bg-blue-50/60 rounded-lg border border-blue-100">
                      <span className="text-xl font-extrabold text-blue-900">
                        {comparisonData.v2_detailed?.output?.score || 0}
                      </span>
                      <span className="text-xs text-blue-400 font-semibold">/ 10</span>
                      <span className="text-[10px] text-blue-600 ml-auto font-medium">Role Aware</span>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div>
                        <span className="font-semibold text-slate-800 block text-[11px]">Technical Correctness:</span>
                        <p className="text-slate-600 text-[11px] line-clamp-3 leading-relaxed">
                          {comparisonData.v2_detailed?.output?.technicalCorrectness || 'N/A'}
                        </p>
                      </div>

                      <div>
                        <span className="font-semibold text-slate-800 block text-[11px]">Strengths ({comparisonData.v2_detailed?.output?.strengths?.length || 0}):</span>
                        <ul className="list-disc pl-4 text-[11px] text-slate-600 space-y-0.5">
                          {comparisonData.v2_detailed?.output?.strengths?.slice(0, 2).map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <span className="font-semibold text-slate-800 block text-[11px]">Improvements ({comparisonData.v2_detailed?.output?.improvements?.length || 0}):</span>
                        <ul className="list-disc pl-4 text-[11px] text-slate-600 space-y-0.5">
                          {comparisonData.v2_detailed?.output?.improvements?.slice(0, 2).map((imp, i) => (
                            <li key={i}>{imp}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 text-[10px] text-blue-600 font-medium">
                    ✓ Role & difficulty included; no anti-hallucination.
                  </div>
                </div>

                {/* 3. VERSION 3 CARD (OPTIMIZED) */}
                <div className="bg-gradient-to-b from-blue-50/50 to-white rounded-2xl border-2 border-blue-600 p-4 space-y-3 flex flex-col justify-between shadow-md relative">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-blue-100">
                      <div>
                        <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider block flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-blue-600" />
                          Version 3 (Production)
                        </span>
                        <h4 className="font-bold text-slate-900 text-sm">Optimized Prompt</h4>
                      </div>
                      <span className="text-[10px] bg-blue-600 text-white font-mono px-2 py-0.5 rounded font-bold">
                        {comparisonData.v3_optimized?.latencyMs}ms
                      </span>
                    </div>

                    <div className="flex items-baseline gap-1.5 p-2 bg-blue-100/70 rounded-lg border border-blue-200">
                      <span className="text-xl font-extrabold text-blue-900">
                        {comparisonData.v3_optimized?.output?.score || 0}
                      </span>
                      <span className="text-xs text-blue-700 font-semibold">/ 10</span>
                      <span className="text-[10px] text-blue-700 ml-auto font-bold">Calibrated Rubric</span>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div>
                        <span className="font-semibold text-slate-900 block text-[11px]">Technical Correctness:</span>
                        <p className="text-slate-700 text-[11px] line-clamp-3 leading-relaxed">
                          {comparisonData.v3_optimized?.output?.technicalCorrectness || 'N/A'}
                        </p>
                      </div>

                      <div>
                        <span className="font-semibold text-slate-900 block text-[11px]">Strengths ({comparisonData.v3_optimized?.output?.strengths?.length || 0}):</span>
                        <ul className="list-disc pl-4 text-[11px] text-slate-700 space-y-0.5">
                          {comparisonData.v3_optimized?.output?.strengths?.slice(0, 2).map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <span className="font-semibold text-slate-900 block text-[11px]">Improvements ({comparisonData.v3_optimized?.output?.improvements?.length || 0}):</span>
                        <ul className="list-disc pl-4 text-[11px] text-slate-700 space-y-0.5">
                          {comparisonData.v3_optimized?.output?.improvements?.slice(0, 2).map((imp, i) => (
                            <li key={i}>{imp}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-blue-100 text-[10px] text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Anti-hallucination & rubric grounded.</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
