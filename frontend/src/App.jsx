import React, { useState } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import InterviewSetup from './components/InterviewSetup';
import InterviewPage from './components/InterviewPage';
import FinalReport from './components/FinalReport';

export default function App() {
  // Navigation step: 'landing' | 'setup' | 'interview' | 'report'
  const [currentStep, setCurrentStep] = useState('landing');

  // Interview configuration state
  const [config, setConfig] = useState({
    role: 'Frontend Developer',
    difficulty: 'Medium',
    numQuestions: 5
  });

  // Final evaluation results & report from backend Gemini API
  const [finalReport, setFinalReport] = useState(null);
  const [finalEvaluations, setFinalEvaluations] = useState([]);

  // Navigation Handlers
  const handleGoToSetup = (selectedRole) => {
    if (selectedRole && typeof selectedRole === 'string') {
      setConfig((prev) => ({ ...prev, role: selectedRole }));
    }
    setCurrentStep('setup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToLanding = () => {
    setCurrentStep('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartInterviewSession = (newConfig) => {
    setConfig(newConfig);
    setFinalReport(null);
    setFinalEvaluations([]);
    setCurrentStep('interview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishInterview = (generatedReport, completedEvaluations) => {
    setFinalReport(generatedReport);
    setFinalEvaluations(completedEvaluations);
    setCurrentStep('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestartInterview = () => {
    setFinalReport(null);
    setFinalEvaluations([]);
    setCurrentStep('setup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/60 via-white to-sky-50/40 text-slate-900 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Top Navigation Bar with Live Status */}
      <Navbar
        currentStep={currentStep}
        onNavigateHome={handleBackToLanding}
        interviewRole={config.role}
        currentQuestionNum={1}
        totalQuestions={config.numQuestions}
      />

      {/* Main App Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-4">
        {currentStep === 'landing' && (
          <LandingPage onStartInterview={handleGoToSetup} />
        )}

        {currentStep === 'setup' && (
          <InterviewSetup
            initialRole={config.role}
            onStartInterview={handleStartInterviewSession}
            onBackToLanding={handleBackToLanding}
          />
        )}

        {currentStep === 'interview' && (
          <InterviewPage
            role={config.role}
            difficulty={config.difficulty}
            totalQuestions={config.numQuestions}
            onFinishInterview={handleFinishInterview}
            onExit={handleBackToLanding}
          />
        )}

        {currentStep === 'report' && (
          <FinalReport
            role={config.role}
            difficulty={config.difficulty}
            report={finalReport}
            evaluations={finalEvaluations}
            onRestart={handleRestartInterview}
          />
        )}
      </main>

      {/* Modern SaaS Footer */}
      <footer className="bg-white border-t border-sky-100 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">InterviewAce AI</span>
            <span>•</span>
            <span>BCA 303 Prompt Engineering Project</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <span>React + Vite</span>
            <span>•</span>
            <span>Axios HTTP</span>
            <span>•</span>
            <span>Google Gemini SDK</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
