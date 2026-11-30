import React, { useState } from 'react';
import {
  Briefcase,
  Sliders,
  HelpCircle,
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
  Info
} from 'lucide-react';
import { JOB_ROLES, DIFFICULTIES } from '../data/mockData';

export default function InterviewSetup({ onStartInterview, onBackToLanding, initialRole }) {
  const [selectedRole, setSelectedRole] = useState(initialRole || JOB_ROLES[0].title);
  const [selectedDifficulty, setSelectedDifficulty] = useState('Medium');
  const numQuestions = 5;

  const handleSubmit = (e) => {
    e.preventDefault();
    onStartInterview({
      role: selectedRole,
      difficulty: selectedDifficulty,
      numQuestions
    });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 animate-fadeIn">
      {/* Back button */}
      <button
        onClick={onBackToLanding}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Landing</span>
      </button>

      {/* Main Setup Card */}
      <div className="bg-white rounded-2xl border border-sky-100 shadow-md p-6 sm:p-8 space-y-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            Interview Configuration
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Configure Your Mock Interview
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
            Select your target job role and desired challenge level. We will prepare 5 targeted technical and conceptual questions.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 1. Job Role Dropdown */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-blue-600" />
              <span>Select Job Role</span>
            </label>
            <div className="relative">
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-50/80 focus:bg-white text-slate-900 font-medium rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm appearance-none cursor-pointer"
              >
                {JOB_ROLES.map((role) => (
                  <option key={role.id} value={role.title}>
                    {role.title} — {role.description.split(',')[0]}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            <p className="text-[11px] text-slate-400">
              Selected role determines the questions, evaluation rubrics, and model sample answers.
            </p>
          </div>

          {/* 2. Difficulty Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-blue-600" />
              <span>Difficulty Level</span>
            </label>
            <div className="grid grid-cols-3 gap-3">
              {DIFFICULTIES.map((item) => {
                const isSelected = selectedDifficulty === item.level;
                return (
                  <button
                    type="button"
                    key={item.level}
                    onClick={() => setSelectedDifficulty(item.level)}
                    className={`p-3.5 rounded-xl border text-left transition-all relative flex flex-col justify-between ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 shadow-xs ring-1 ring-blue-600'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-1">
                      <span className={`text-xs font-bold ${isSelected ? 'text-blue-900' : 'text-slate-900'}`}>
                        {item.level}
                      </span>
                      {isSelected && (
                        <span className="w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-500 line-clamp-2 leading-tight">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Number of Questions (Fixed at 5) */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-blue-600" />
              <span>Number of Questions</span>
            </label>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-sm font-bold text-slate-900">5 Questions Round</span>
                <p className="text-[11px] text-slate-500">
                  Optimal session length for thorough multi-criteria prompt assessment
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-600 text-white shadow-xs">
                5 Questions
              </span>
            </div>
          </div>

          {/* Info Callout */}
          <div className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-100 flex items-start gap-2.5 text-xs text-blue-900">
            <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed text-[11px]">
              <strong>Pro-tip:</strong> Take your time answering each question. Provide explanations, structural details, and real-world examples to maximize your score across all evaluation criteria.
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/35 transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-sm"
          >
            <span>Start Interview Session</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
