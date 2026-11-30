import React from 'react';
import {
  Award,
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  TrendingUp,
  Sparkles,
  Bot
} from 'lucide-react';

export default function FeedbackSection({ feedback, questionNumber }) {
  if (!feedback) return null;

  const {
    score = 8.0,
    technicalCorrectness,
    conceptualUnderstanding,
    clarity,
    completeness,
    strengths = [],
    improvements = [],
    areasOfImprovement = [],
    sampleAnswer = '',
    customNote = ''
  } = feedback;

  // Normalize list of improvements (supports both 'improvements' and 'areasOfImprovement')
  const finalImprovements = Array.isArray(improvements) && improvements.length > 0
    ? improvements
    : Array.isArray(areasOfImprovement)
    ? areasOfImprovement
    : [];

  // Helper to extract display string whether criterion is a direct string or nested under metrics
  const getMetricDisplay = (val, nestedVal) => {
    if (typeof val === 'string' && val.trim() !== '') return val;
    if (typeof nestedVal === 'string' && nestedVal.trim() !== '') return nestedVal;
    return 'Evaluated';
  };

  const techCorrectnessText = getMetricDisplay(technicalCorrectness, feedback.metrics?.technicalCorrectness);
  const conceptualUnderstandingText = getMetricDisplay(conceptualUnderstanding, feedback.metrics?.conceptualUnderstanding);
  const clarityText = getMetricDisplay(clarity, feedback.metrics?.clarity);
  const completenessText = getMetricDisplay(completeness, feedback.metrics?.completeness);

  return (
    <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-6 sm:p-7 space-y-6 animate-fadeIn">
      {/* Header with Question Score */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 mb-2">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
            V3 Optimized Prompt Evaluation • Question {questionNumber}
          </div>
          <h3 className="text-xl font-bold text-slate-900 tracking-tight">
            Detailed AI Performance Feedback
          </h3>
          {customNote && (
            <p className="text-xs text-slate-600 mt-1 italic">"{customNote}"</p>
          )}
        </div>

        {/* Score Pill */}
        <div className="flex items-center gap-3 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 px-4 py-2.5 rounded-2xl self-start sm:self-auto shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-blue-800 uppercase tracking-wider block">
              Score out of 10
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-blue-900">{score}</span>
              <span className="text-xs font-semibold text-slate-400">/ 10</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Core Dimensions Metrics Grid */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
          <TrendingUp className="w-3.5 h-3.5 text-blue-600" />
          <span>Prompt Evaluation Dimensions</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* 1. Technical Correctness */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
            <span className="text-[11px] font-bold text-blue-900 uppercase tracking-wider block">
              Technical Correctness
            </span>
            <p className="text-xs text-slate-700 leading-relaxed">
              {techCorrectnessText}
            </p>
          </div>

          {/* 2. Conceptual Understanding */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
            <span className="text-[11px] font-bold text-blue-900 uppercase tracking-wider block">
              Conceptual Understanding
            </span>
            <p className="text-xs text-slate-700 leading-relaxed">
              {conceptualUnderstandingText}
            </p>
          </div>

          {/* 3. Clarity */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
            <span className="text-[11px] font-bold text-blue-900 uppercase tracking-wider block">
              Clarity & Structure
            </span>
            <p className="text-xs text-slate-700 leading-relaxed">
              {clarityText}
            </p>
          </div>

          {/* 4. Completeness */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
            <span className="text-[11px] font-bold text-blue-900 uppercase tracking-wider block">
              Completeness & Depth
            </span>
            <p className="text-xs text-slate-700 leading-relaxed">
              {completenessText}
            </p>
          </div>
        </div>
      </div>

      {/* Strengths & Areas of Improvement */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
        {/* Strengths */}
        <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-100 space-y-3">
          <h4 className="text-xs font-bold text-emerald-900 flex items-center gap-1.5 uppercase tracking-wider">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>Demonstrated Strengths</span>
          </h4>
          <ul className="space-y-2 text-xs text-emerald-950">
            {Array.isArray(strengths) && strengths.length > 0 ? (
              strengths.map((str, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-emerald-600 font-bold mt-0.5">•</span>
                  <span>{str}</span>
                </li>
              ))
            ) : (
              <li className="text-slate-500 italic">No specific strengths recorded.</li>
            )}
          </ul>
        </div>

        {/* Improvements */}
        <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-100 space-y-3">
          <h4 className="text-xs font-bold text-amber-900 flex items-center gap-1.5 uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <span>Areas for Improvement</span>
          </h4>
          <ul className="space-y-2 text-xs text-amber-950">
            {finalImprovements.length > 0 ? (
              finalImprovements.map((area, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-amber-600 font-bold mt-0.5">•</span>
                  <span>{area}</span>
                </li>
              ))
            ) : (
              <li className="text-slate-500 italic">No specific areas for improvement recorded.</li>
            )}
          </ul>
        </div>
      </div>

      {/* Improved Model Sample Answer */}
      {sampleAnswer && (
        <div className="p-4 sm:p-5 rounded-xl bg-blue-50/70 border border-blue-100 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-blue-900 uppercase tracking-wider">
            <Lightbulb className="w-4 h-4 text-blue-600" />
            <span>Benchmark Model Sample Answer (Prompt-Engineered)</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-sans bg-white/80 p-3.5 rounded-lg border border-blue-100/80">
            {sampleAnswer}
          </p>
        </div>
      )}
    </div>
  );
}
