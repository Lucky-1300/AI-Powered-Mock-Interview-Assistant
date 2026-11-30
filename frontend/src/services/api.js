import axios from 'axios';

// Base URL for backend Express server
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000, // 60 seconds timeout for comparison suites
});

/**
 * Formats API errors into user-friendly messages
 * @param {Error} error 
 * @returns {string}
 */
export function formatApiError(error) {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.response?.data?.error) {
    return `Error: ${error.response.data.error}`;
  }
  if (error.code === 'ECONNABORTED') {
    return 'The AI request timed out. Please check your internet connection and try again.';
  }
  if (!error.response) {
    return `Unable to connect to the backend server at ${API_BASE_URL}. Ensure the Express server is running (cd backend && npm run dev).`;
  }
  return error.message || 'An unexpected error occurred while communicating with the AI service.';
}

/**
 * Checks backend health and Gemini status
 * @returns {Promise<object>}
 */
export async function checkBackendHealth() {
  const response = await apiClient.get('/api/health');
  return response.data;
}

/**
 * Requests a new question from the backend Gemini API
 * @param {object} payload { role, difficulty, questionNumber, totalQuestions, previousQuestions, previousPerformance }
 * @returns {Promise<object>}
 */
export async function requestQuestion(payload) {
  const response = await apiClient.post('/api/interview/question', payload);
  return response.data.data;
}

/**
 * Sends candidate's answer to the backend Gemini evaluation API (uses V3 Optimized Prompt)
 * @param {object} payload { role, difficulty, question, userAnswer, category, expectedKeyPoints }
 * @returns {Promise<object>}
 */
export async function evaluateAnswer(payload) {
  const response = await apiClient.post('/api/interview/evaluate', payload);
  return response.data.data;
}

/**
 * Requests the comprehensive final scorecard from the backend Gemini API
 * @param {object} payload { role, difficulty, evaluations }
 * @returns {Promise<object>}
 */
export async function requestFinalReport(payload) {
  const response = await apiClient.post('/api/interview/report', payload);
  return response.data.data;
}

/**
 * Compares the same question and answer across Version 1, Version 2, and Version 3 prompts
 * @param {object} payload { role, difficulty, question, userAnswer }
 * @returns {Promise<object>}
 */
export async function comparePromptsApi(payload) {
  const response = await apiClient.post('/api/interview/compare-prompts', payload);
  return response.data;
}

export default apiClient;
