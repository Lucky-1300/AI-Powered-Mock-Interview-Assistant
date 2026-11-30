import React, { useState } from 'react';
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Sparkles,
  Target,
  Trophy,
  Zap,
  BarChart,
  Layers,
  FileCheck2,
  Server,
  Layout,
  FileCode,
  BarChart3,
  Check,
  AlertCircle
} from 'lucide-react';
import { JOB_ROLES } from '../data/mockData';

const roleIconMap = {
  frontend: Layout,
  backend: Server,
  fullstack: Layers,
  python: FileCode,
  'data-analyst': BarChart3,
};

export default function LandingPage({ onStartInterview }) {
  // Store selected role in state
  const [selectedRole, setSelectedRole] = useState(null);
  const [validationMessage, setValidationMessage] = useState('');

  const handleSelectRole = (roleTitle) => {
    setSelectedRole(roleTitle);
    setValidationMessage('');
  };

  const handleLaunchSetup = () => {
    if (!selectedRole) {
      setValidationMessage('Please select a job role above to continue to interview setup.');
      const section = document.getElementById('roles-section');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    setValidationMessage('');
    onStartInterview(selectedRole);
  };

  const handleHeroStart = () => {
    if (selectedRole) {
      onStartInterview(selectedRole);
    } else {
      const section = document.getElementById('roles-section');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      } else {
        onStartInterview();
      }
    }
  };

  return (
    <div className="space-y-12 py-6 sm:py-10 animate-fadeIn">
      {/* Hero Section */}
      <section className="text-center max-w-4xl mx-auto px-4 space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 shadow-xs">
          <Sparkles className="w-4 h-4 text-blue-600" />
          <span>Intelligent Prompt-Engineered Interview Simulations</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Ace Your Next Job Interview with{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            InterviewAce AI
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Prepare for real-world technical and conceptual interviews with tailored questions,
          instant multi-dimensional feedback, and prompt-engineered sample answers built for aspiring engineers.
        </p>

        {/* Primary Call To Action */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={handleHeroStart}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/35 transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-base cursor-pointer"
          >
            <span>{selectedRole ? `Start ${selectedRole} Interview` : 'Start Interview'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Key SaaS Trust Badges */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-slate-600">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
            <span>5 Specialized Job Roles</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
            <span>Multi-Metric Rubric Scoring</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
            <span>Comprehensive Final Report</span>
          </div>
        </div>
      </section>

      {/* Supported Roles Preview Grid */}
      <section id="roles-section" className="max-w-5xl mx-auto px-4 scroll-mt-24">
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Select from In-Demand Industry Roles
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Click on a role card to select your focus area before launching setup
          </p>
        </div>

        {/* Responsive Grid on Mobile and Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {JOB_ROLES.map((role) => {
            const isSelected = selectedRole === role.title;
            const RoleIcon = roleIconMap[role.id] || Code2;

            return (
              <div
                key={role.id}
                onClick={() => handleSelectRole(role.title)}
                className={`p-5 rounded-2xl transition-all duration-200 cursor-pointer flex flex-col justify-between group transform hover:-translate-y-1 select-none ${
                  isSelected
                    ? 'bg-blue-50/70 border-2 border-blue-600 shadow-md shadow-blue-500/10 ring-2 ring-blue-500/20'
                    : 'bg-white border border-sky-100 shadow-xs hover:border-blue-300 hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold transition-colors ${
                        isSelected
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'
                      }`}
                    >
                      <RoleIcon className="w-5 h-5" />
                    </div>

                    {isSelected ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-600 text-white shadow-xs animate-fadeIn">
                        <Check className="w-3 h-3 stroke-[3]" />
                        <span>Selected</span>
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-slate-400 group-hover:text-blue-600 transition-colors">
                        Click to select
                      </span>
                    )}
                  </div>

                  <h3
                    className={`font-bold transition-colors ${
                      isSelected ? 'text-blue-900' : 'text-slate-900 group-hover:text-blue-600'
                    }`}
                  >
                    {role.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {role.description}
                  </p>
                </div>

                <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-blue-600">
                  <span>5 Curated Questions</span>
                  <span>3 Difficulty Levels</span>
                </div>
              </div>
            );
          })}

          {/* Quick Start Card: "Launch Interview Setup" */}
          <div
            onClick={handleLaunchSetup}
            className="cursor-pointer bg-gradient-to-br from-blue-600 to-indigo-700 p-5 rounded-2xl text-white shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-white/20 text-white flex items-center justify-center font-bold">
                  <Zap className="w-5 h-5" />
                </div>
                {selectedRole && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/20 text-white backdrop-blur-xs">
                    {selectedRole}
                  </span>
                )}
              </div>
              <h3 className="font-bold text-white text-base">
                Ready to Test Your Skills?
              </h3>
              <p className="text-xs text-blue-100 mt-1.5 leading-relaxed">
                {selectedRole
                  ? `Click to launch customized interview setup for ${selectedRole}.`
                  : 'Select a job role card to configure questions, pick difficulty, and start.'}
              </p>
            </div>
            <div className="pt-4 mt-2 flex items-center justify-between text-xs font-semibold text-white">
              <span>Launch Interview Setup</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

        {/* Validation Message if no role is selected */}
        {validationMessage && (
          <div className="mt-4 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-center gap-2 animate-fadeIn shadow-xs">
            <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span className="font-medium">{validationMessage}</span>
          </div>
        )}
      </section>

      {/* How It Works Section */}
      <section className="bg-white border-y border-sky-100 py-12">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl font-bold text-slate-900">How InterviewAce AI Works</h2>
            <p className="text-sm text-slate-500 mt-1">
              A 3-step structured prompt engineering framework for interview success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-sky-50/50 border border-sky-100 relative">
              <span className="text-xs font-bold text-blue-600 bg-white px-2.5 py-1 rounded-full border border-sky-200 inline-block mb-3">
                Step 1
              </span>
              <h3 className="font-bold text-slate-900 text-base mb-2">Configure Your Interview</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Choose from 5 developer roles and pick your target difficulty (Easy, Medium, or Hard) for a targeted 5-question round.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-sky-50/50 border border-sky-100 relative">
              <span className="text-xs font-bold text-blue-600 bg-white px-2.5 py-1 rounded-full border border-sky-200 inline-block mb-3">
                Step 2
              </span>
              <h3 className="font-bold text-slate-900 text-base mb-2">Simulate Real Questions</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Type your authentic responses into the clean interview interface, testing both your conceptual grasp and problem-solving.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-sky-50/50 border border-sky-100 relative">
              <span className="text-xs font-bold text-blue-600 bg-white px-2.5 py-1 rounded-full border border-sky-200 inline-block mb-3">
                Step 3
              </span>
              <h3 className="font-bold text-slate-900 text-base mb-2">Instant Feedback & Report</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Get an instant breakdown of technical correctness, clarity, completeness, sample answers, and a final performance scorecard.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
