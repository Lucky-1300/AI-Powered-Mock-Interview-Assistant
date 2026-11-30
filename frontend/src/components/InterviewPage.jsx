import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  Send,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  FileText,
  Clock,
  Layers,
  Award,
  RefreshCw,
  BrainCircuit,
  Bot
} from 'lucide-react';
import FeedbackSection from './FeedbackSection';
import {
  requestQuestion,
  evaluateAnswer,
  requestFinalReport,
  formatApiError
} from '../services/api';

export default function InterviewPage({
  role = 'Frontend Developer',
  difficulty = 'Medium',
  totalQuestions = 5,
  onFinishInterview,
  onExit
}) {
  const [questionNumber, setQuestionNumber] = useState(1);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  
  // Evaluation for the current question
  const [currentFeedback, setCurrentFeedback] = useState(null);
  const [hasSubmittedCurrent, setHasSubmittedCurrent] = useState(false);

  // Completed rounds storage for final report and previous performance context
  const [completedEvaluations, setCompletedEvaluations] = useState([]);
  const [previousQuestions, setPreviousQuestions] = useState([]);
  const [previousPerformance, setPreviousPerformance] = useState([]);

  // Loading States
  const [isLoadingQuestion, setIsLoadingQuestion] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  // Error States
  const [errorMessage, setErrorMessage] = useState(null);
  const [validationError, setValidationError] = useState('');

  const isLastQuestion = questionNumber >= totalQuestions;

  // 1. Fetch Question from Backend Gemini API
  const fetchQuestion = async (qNum, prevQuestionsList = previousQuestions, prevPerfList = previousPerformance) => {
    setQuestionNumber(qNum);
    setIsLoadingQuestion(true);
    setErrorMessage(null);
    setValidationError('');
    setUserAnswer('');
    setCurrentFeedback(null);
    setHasSubmittedCurrent(false);

    try {
      const data = await requestQuestion({
        role,
        difficulty,
        questionNumber: qNum,
        totalQuestions,
        previousQuestions: prevQuestionsList,
        previousPerformance: prevPerfList
      });

      setCurrentQuestion(data);
      // Track question to avoid repeats
      setPreviousQuestions((prev) => [...prev, data.question]);
    } catch (err) {
      console.error('Error fetching question from Gemini:', err);
      setErrorMessage(formatApiError(err));
    } finally {
      setIsLoadingQuestion(false);
    }
  };

  // Fetch initial question on mount
  useEffect(() => {
    setCompletedEvaluations([]);
    setPreviousQuestions([]);
    setPreviousPerformance([]);
    fetchQuestion(1, [], []);
  }, [role, difficulty]);

  // 2. Submit Answer to Backend Gemini Evaluation API
  const handleSubmitAnswer = async (e) => {
    e.preventDefault();

    // Client-side empty validation check
    if (!userAnswer || !userAnswer.trim()) {
      setValidationError('Please type an answer before submitting. Empty answers are rejected.');
      return;
    }

    if (!currentQuestion) {
      setErrorMessage('No active question to evaluate. Please try refreshing the question.');
      return;
    }

    setValidationError('');
    setErrorMessage(null);
    setIsEvaluating(true);

    try {
      const evaluationResult = await evaluateAnswer({
        role,
        difficulty,
        question: currentQuestion.question,
        userAnswer: userAnswer.trim(),
        category: currentQuestion.category || 'Technical Knowledge',
        expectedKeyPoints: currentQuestion.expectedKeyPoints || []
      });

      setCurrentFeedback(evaluationResult);
      setHasSubmittedCurrent(true);

      // Save round data
      const roundRecord = {
        questionNumber,
        question: currentQuestion,
        userAnswer: userAnswer.trim(),
        ...evaluationResult
      };

      setCompletedEvaluations((prev) => [...prev, roundRecord]);

      // Update previous performance context for the next prompt
      setPreviousPerformance((prev) => [
        ...prev,
        {
          category: currentQuestion.category || 'Topic',
          score: evaluationResult.score || 8.0,
          feedback: evaluationResult.customNote || evaluationResult.technicalCorrectness || 'Completed'
        }
      ]);
    } catch (err) {
      console.error('Error evaluating answer:', err);
      setErrorMessage(formatApiError(err));
    } finally {
      setIsEvaluating(false);
    }
  };

  // 3. Move to Next Question or Trigger Final Report
  const handleNextOrFinish = async () => {
    if (isLastQuestion) {
      // Trigger Final Performance Report from Gemini
      setIsGeneratingReport(true);
      setErrorMessage(null);

      try {
        const finalReportData = await requestFinalReport({
          role,
          difficulty,
          evaluations: completedEvaluations
        });

        onFinishInterview(finalReportData, completedEvaluations);
      } catch (err) {
        console.error('Error generating final report:', err);
        setErrorMessage(formatApiError(err));
        setIsGeneratingReport(false);
      }
    } else {
      const nextQNum = questionNumber + 1;
      fetchQuestion(nextQNum);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6 animate-fadeIn">
      {/* Top Header & Progress Bar */}
      <div className="bg-white rounded-2xl border border-sky-100 shadow-xs p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                {role}
              </span>
              <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                {difficulty} Difficulty
              </span>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                <Bot className="w-3 h-3 text-emerald-600" />
                Gemini AI Active
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 mt-2">
              Question {questionNumber} of {totalQuestions}
            </h2>
          </div>

          {/* Numbered Progress Dots */}
          <div className="flex items-center gap-1.5 self-start sm:self-auto">
            {Array.from({ length: totalQuestions }).map((_, idx) => {
              const qIndex = idx + 1;
              const isDone = qIndex < questionNumber || (qIndex === questionNumber && hasSubmittedCurrent);
              const isCurrent = qIndex === questionNumber;
              return (
                <div
                  key={idx}
                  className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center transition-all ${
                    isCurrent
                      ? 'bg-blue-600 text-white shadow-xs ring-2 ring-blue-300'
                      : isDone
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {qIndex}
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Progress Bar */}
        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{
              width: `${((questionNumber - 1 + (hasSubmittedCurrent ? 1 : 0.4)) / totalQuestions) * 100}%`
            }}
          ></div>
        </div>
      </div>

      {/* Global Error Banner */}
      {errorMessage && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-red-800 text-xs">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm text-red-900">AI Service Alert</p>
              <p className="mt-0.5 leading-relaxed">{errorMessage}</p>
            </div>
          </div>
          <button
            onClick={() => {
              if (!currentQuestion) {
                fetchQuestion(questionNumber);
              } else if (hasSubmittedCurrent && isLastQuestion) {
                handleNextOrFinish();
              } else {
                setErrorMessage(null);
              }
            }}
            className="px-3.5 py-1.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-xs transition-colors flex items-center gap-1.5 flex-shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry Action</span>
          </button>
        </div>
      )}

      {/* Question Card or Loading State */}
      <div className="bg-white rounded-2xl border border-sky-100 shadow-md p-6 sm:p-7 space-y-5">
        {isLoadingQuestion ? (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center animate-pulse">
              <BrainCircuit className="w-6 h-6 animate-spin text-blue-600" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Generating Question {questionNumber} with Gemini AI...
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Prompting model for {role} at {difficulty} level with adaptive context
              </p>
            </div>
          </div>
        ) : currentQuestion ? (
          <>
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                <span>{currentQuestion.category || 'Technical Prompt'}</span>
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                {currentQuestion.question}
              </h3>
              {currentQuestion.hint && (
                <p className="text-xs text-slate-500 italic bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  💡 Hint: {currentQuestion.hint}
                </p>
              )}
            </div>

            {/* Answer Input Area */}
            <div className="space-y-2 pt-2">
              <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider">
                Your Answer:
              </label>
              <textarea
                rows={6}
                value={userAnswer}
                disabled={isEvaluating || hasSubmittedCurrent || isGeneratingReport}
                onChange={(e) => {
                  setUserAnswer(e.target.value);
                  if (validationError) setValidationError('');
                }}
                placeholder="Type your authentic response here. Explain core principles, edge cases, trade-offs, and practical examples..."
                className="w-full p-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-slate-900 text-sm outline-none transition-all placeholder:text-slate-400 leading-relaxed font-sans resize-y disabled:bg-slate-50 disabled:text-slate-700"
              />

              <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
                <span>
                  Word count: {userAnswer.trim().split(/\s+/).filter(Boolean).length} words
                </span>
                <span>Prompt evaluation analyzes depth, clarity & correctness</span>
              </div>

              {validationError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}
            </div>

            {/* Action Buttons: Submit and Next Question */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
              <div className="text-xs text-slate-500">
                {hasSubmittedCurrent ? (
                  <span className="text-emerald-600 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    Answer evaluated by Gemini! Proceed when ready.
                  </span>
                ) : (
                  <span>Submit your answer for instant Gemini prompt evaluation.</span>
                )}
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                {/* Submit Answer Button */}
                {!hasSubmittedCurrent && (
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={isEvaluating || isLoadingQuestion}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white font-semibold rounded-xl text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all"
                  >
                    {isEvaluating ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Evaluating with Gemini AI...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Answer</span>
                      </>
                    )}
                  </button>
                )}

                {/* Next Question / Final Report Button */}
                {hasSubmittedCurrent && (
                  <button
                    onClick={handleNextOrFinish}
                    disabled={isGeneratingReport || isLoadingQuestion}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 disabled:cursor-not-allowed text-white font-semibold rounded-xl text-xs sm:text-sm shadow-md shadow-emerald-500/20 transition-all"
                  >
                    {isGeneratingReport ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Generating Final Scorecard...</span>
                      </>
                    ) : isLastQuestion ? (
                      <>
                        <span>Generate Final Performance Report</span>
                        <Award className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        <span>Next Question</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </>
        ) : null}
      </div>

      {/* Render AI Feedback Section Once Answer is Submitted */}
      {hasSubmittedCurrent && currentFeedback && (
        <FeedbackSection
          feedback={currentFeedback}
          questionNumber={questionNumber}
        />
      )}
    </div>
  );
}
