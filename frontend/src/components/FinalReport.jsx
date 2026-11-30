import React, { useState } from 'react';
import {
  Trophy,
  Award,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  RotateCcw,
  Printer,
  ChevronDown,
  ChevronUp,
  Sparkles,
  BarChart2,
  FileCheck2,
  ShieldCheck,
  Bot
} from 'lucide-react';
import { generateFinalReport } from '../data/mockData';

export default function FinalReport({
  role = 'Frontend Developer',
  difficulty = 'Medium',
  report = null,
  evaluations = [],
  onRestart
}) {
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  // Use the real Gemini report generated from the backend, with fallback if omitted
  const activeReport = report || generateFinalReport(role, difficulty, evaluations);

  const toggleAccordion = (idx) => {
    setExpandedQuestion(expandedQuestion === idx ? null : idx);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      {/* Celebration Header */}
      <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/30 text-blue-200 border border-blue-400/30 backdrop-blur-sm">
            <Trophy className="w-3.5 h-3.5 text-amber-300" />
            <span>Gemini AI Interview Completed</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Final Performance Scorecard
          </h2>

          <p className="text-blue-200 text-xs sm:text-sm leading-relaxed">
            Congratulations on completing the 5-question AI mock interview for the{' '}
            <span className="font-semibold text-white">{role}</span> ({difficulty} Level).
            Below is your synthesized Gemini prompt engineering report and actionable study roadmap.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onRestart}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-md transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Start New Interview</span>
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold rounded-xl border border-white/20 transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save Scorecard</span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary KPI Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total Score */}
        <div className="bg-white p-5 rounded-2xl border border-sky-100 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Total Score</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-2xl font-extrabold text-slate-900">{activeReport.totalScore}</span>
              <span className="text-xs font-medium text-slate-400">/ {activeReport.maxScore || evaluations.length * 10}</span>
            </div>
          </div>
        </div>

        {/* Average Score */}
        <div className="bg-white p-5 rounded-2xl border border-sky-100 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <BarChart2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Average Score</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-2xl font-extrabold text-emerald-600">{activeReport.averageScore}</span>
              <span className="text-xs font-medium text-slate-400">/ 10</span>
            </div>
          </div>
        </div>

        {/* Rating Band */}
        <div className="bg-white p-5 rounded-2xl border border-sky-100 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Performance Tier</span>
            <span className="text-sm font-bold text-indigo-900 mt-1 block">
              {activeReport.ratingBand || 'Strong & Competent'}
            </span>
          </div>
        </div>
      </div>

      {/* Executive Performance Summary */}
      <div className="bg-white rounded-2xl border border-sky-100 shadow-xs p-6 space-y-3">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <FileCheck2 className="w-4 h-4 text-blue-600" />
          <span>Executive Performance Summary</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
          {activeReport.performanceSummary}
        </p>
      </div>

      {/* Strengths & Weak Areas 2-Column Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths */}
        <div className="bg-white rounded-2xl border border-sky-100 shadow-xs p-6 space-y-4">
          <div className="flex items-center gap-2 text-emerald-800">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-sm sm:text-base">Key Strengths Demonstrated</h3>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-700">
            {activeReport.strengths?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] font-bold mt-0.5 flex-shrink-0">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Weak Areas */}
        <div className="bg-white rounded-2xl border border-sky-100 shadow-xs p-6 space-y-4">
          <div className="flex items-center gap-2 text-amber-900">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <h3 className="font-bold text-sm sm:text-base">Target Areas for Improvement</h3>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-700">
            {activeReport.weakAreas?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-[10px] font-bold mt-0.5 flex-shrink-0">
                  !
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Actionable Recommendations */}
      <div className="bg-white rounded-2xl border border-sky-100 shadow-xs p-6 space-y-4">
        <div className="flex items-center gap-2 text-blue-900">
          <BookOpen className="w-5 h-5 text-blue-600" />
          <h3 className="font-bold text-sm sm:text-base">
            Actionable Preparation Recommendations
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
          {activeReport.recommendations?.map((rec, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-sky-50/50 border border-sky-100 flex items-start gap-2.5"
            >
              <span className="w-5 h-5 rounded-lg bg-blue-600 text-white flex items-center justify-center text-[11px] font-bold flex-shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span className="leading-relaxed">{rec}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Question-by-Question Review Breakdown */}
      {evaluations.length > 0 && (
        <div className="bg-white rounded-2xl border border-sky-100 shadow-xs p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>Question-by-Question Session Review</span>
          </h3>

          <div className="space-y-3">
            {evaluations.map((item, idx) => {
              const isExpanded = expandedQuestion === idx;
              return (
                <div
                  key={idx}
                  className="border border-slate-200 rounded-xl overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100/70 flex items-center justify-between text-left transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-md bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <div>
                        <span className="text-xs font-bold text-slate-900 block line-clamp-1">
                          {item.question?.question || `Question ${idx + 1}`}
                        </span>
                        <span className="text-[10px] text-slate-500">
                          {item.question?.category || 'Technical Prompt'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                        {item.score || 8.0}/10
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="p-4 bg-white border-t border-slate-100 space-y-3 text-xs">
                      <div>
                        <span className="font-bold text-slate-700 block mb-1">Your Submitted Answer:</span>
                        <p className="bg-slate-50 p-3 rounded-lg text-slate-800 leading-relaxed font-sans border border-slate-100">
                          {item.userAnswer || '(No answer provided)'}
                        </p>
                      </div>

                      {item.sampleAnswer && (
                        <div>
                          <span className="font-bold text-blue-900 block mb-1">Benchmark Model Answer:</span>
                          <p className="bg-blue-50/70 p-3 rounded-lg text-slate-800 leading-relaxed font-sans border border-blue-100">
                            {item.sampleAnswer}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Bottom CTA */}
      <div className="text-center pt-4">
        <button
          onClick={onRestart}
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 transition-all text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Practice Another Mock Interview</span>
        </button>
      </div>
    </div>
  );
}
