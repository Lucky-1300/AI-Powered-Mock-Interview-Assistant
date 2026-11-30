import React, { useState, useEffect } from 'react';
import { BrainCircuit, Sparkles, Home, CheckCircle2, AlertCircle, RefreshCw, Layers } from 'lucide-react';
import { checkBackendHealth } from '../services/api';
import PromptComparisonModal from './PromptComparisonModal';

export default function Navbar({
  currentStep,
  onNavigateHome,
  interviewRole,
  currentQuestionNum,
  totalQuestions
}) {
  const [backendStatus, setBackendStatus] = useState(null); // 'online' | 'offline'
  const [geminiConfigured, setGeminiConfigured] = useState(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);

  const verifyHealth = async () => {
    try {
      const data = await checkBackendHealth();
      setBackendStatus('online');
      // Only consider connected when the backend has verified the AI service
      const isVerified = Boolean((data.gemini?.verified ?? true) && data.gemini?.configured);
      setGeminiConfigured(isVerified);
    } catch (err) {
      setBackendStatus('offline');
      setGeminiConfigured(false);
    }
  };

  useEffect(() => {
    verifyHealth();
    const interval = setInterval(verifyHealth, 15000); // Check every 15s
    return () => clearInterval(interval);
  }, []);

  const handleHomeClick = () => {
    if (currentStep === 'interview') {
      const confirmExit = window.confirm(
        'Are you sure you want to exit the current interview? Your current progress will be lost.'
      );
      if (confirmExit) {
        onNavigateHome();
      }
    } else {
      onNavigateHome();
    }
  };

  return (
    <>
      <header className="bg-white border-b border-sky-100 sticky top-0 z-30 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Brand Logo & Name */}
          <button
            onClick={handleHomeClick}
            className="flex items-center gap-3 text-left focus:outline-none group"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:bg-blue-700 transition-colors">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-slate-900 tracking-tight">
                  InterviewAce <span className="text-blue-600">AI</span>
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
                AI-Powered Mock Interview Assistant
              </p>
            </div>
          </button>

          {/* Center / Right Status & Navigation Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Live Backend Connection Indicator */}
            {backendStatus === 'online' ? (
              geminiConfigured ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="hidden sm:inline">Gemini AI Connected</span>
                  <span className="sm:hidden">Gemini</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200" title="Set GEMINI_API_KEY in backend/.env">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  <span className="hidden sm:inline">API Key Needed</span>
                  <span className="sm:hidden">No Key</span>
                </span>
              )
            ) : backendStatus === 'offline' ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-red-50 text-red-700 border border-red-200" title="Backend not reachable at http://localhost:5000">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                <span className="hidden sm:inline">Backend Offline</span>
                <span className="sm:hidden">Offline</span>
              </span>
            ) : null}

            {/* Prompt Comparison Lab Button (BCA 303 feature) */}
            <button
              onClick={() => setIsComparisonOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 transition-colors shadow-2xs"
              title="Compare Version 1, 2, and 3 prompt evaluations side-by-side"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span className="hidden md:inline">Prompt Lab (V1 vs V2 vs V3)</span>
              <span className="md:hidden">Prompt Lab</span>
            </button>

            {/* Exit Home Button */}
            {currentStep !== 'landing' && (
              <button
                onClick={handleHomeClick}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-blue-600 hover:bg-sky-50 rounded-lg transition-colors border border-slate-200/80"
                title="Return to Home"
              >
                <Home className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Home</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Prompt Comparison Studio Modal */}
      <PromptComparisonModal
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
      />
    </>
  );
}
