import { getGeminiModel, isGeminiConfigured, getActiveModel } from '../config/gemini.js';
import { INTERVIEWER_SYSTEM_INSTRUCTION } from './promptService.js';

/**
 * Robustly strips markdown code fences, leading text, and parses JSON
 * @param {string} rawText 
 * @returns {object} Parsed JSON object
 */
export function cleanAndParseJson(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    throw new Error('Received empty response from Gemini API.');
  }

  let cleaned = rawText.trim();

  // 1. Try finding markdown fenced json block: ```json ... ``` or ``` ... ```
  const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fenceMatch) {
    cleaned = fenceMatch[1].trim();
  } else {
    // 2. Try extracting from first '{' to last '}'
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      cleaned = cleaned.substring(firstBrace, lastBrace + 1).trim();
    }
  }

  try {
    return JSON.parse(cleaned);
  } catch (parseError) {
    console.error('Failed to parse Gemini output as JSON. Raw text was:\n', rawText);
    throw new Error(`Failed to parse AI output as JSON: ${parseError.message}`);
  }
}

/**
 * Executes a prompt against the Gemini API and returns parsed JSON
 * @param {string} prompt 
 * @param {string} [systemInstruction]
 * @param {string} [modelName]
 * @returns {Promise<object>}
 */
export async function generateStructuredContent(
  prompt,
  systemInstruction = INTERVIEWER_SYSTEM_INSTRUCTION,
  modelName = getActiveModel()
) {
  if (!isGeminiConfigured()) {
    const error = new Error('GEMINI_API_KEY is not configured in backend/.env');
    error.status = 503;
    error.code = 'API_KEY_MISSING';
    throw error;
  }

  const activeModel = modelName || getActiveModel();

  try {
    const model = getGeminiModel(activeModel, systemInstruction);
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    if (!text || text.trim() === '') {
      const error = new Error('Gemini API returned an empty response.');
      error.status = 502;
      error.code = 'EMPTY_RESPONSE';
      throw error;
    }

    return cleanAndParseJson(text);
  } catch (error) {
    console.error(`Gemini Service Error [${activeModel}]:`, error.message);

    // Differentiate known API error conditions
    if (error.status === 503 && error.code === 'API_KEY_MISSING') {
      throw error;
    }

    // 404 Model Not Found or Not Supported
    if (
      error.status === 404 ||
      error.message?.includes('404') ||
      error.message?.includes('NOT_FOUND') ||
      error.message?.includes('is not found for API version') ||
      error.message?.includes('is not supported for generateContent')
    ) {
      const err = new Error(
        `The configured Gemini model "${activeModel}" is not found or not supported for generateContent. Please update GEMINI_MODEL in backend/.env to a supported model (e.g. gemini-3.5-flash-lite).`
      );
      err.status = 404;
      err.code = 'MODEL_NOT_FOUND';
      throw err;
    }

    // Invalid API Key
    if (
      error.status === 401 ||
      error.message?.includes('API_KEY_INVALID') ||
      error.message?.includes('API key not valid')
    ) {
      const err = new Error('The configured GEMINI_API_KEY is invalid. Please verify your key at Google AI Studio.');
      err.status = 401;
      err.code = 'INVALID_API_KEY';
      throw err;
    }

    // Quota / Rate limits
    if (
      error.status === 429 ||
      error.message?.includes('RESOURCE_EXHAUSTED') ||
      error.message?.includes('quota')
    ) {
      const err = new Error('Gemini API rate limit or quota exceeded. Please try again in a few moments.');
      err.status = 429;
      err.code = 'RATE_LIMIT_EXCEEDED';
      throw err;
    }

    // Network / Connection errors
    if (
      error.message?.includes('fetch failed') ||
      error.code === 'ENOTFOUND' ||
      error.code === 'ECONNRESET' ||
      error.code === 'ETIMEDOUT'
    ) {
      const err = new Error('Network connection to Gemini AI failed. Please check your internet connection.');
      err.status = 503;
      err.code = 'NETWORK_ERROR';
      throw err;
    }

    // Pass through status if already defined, or set 500
    if (!error.status) {
      error.status = 500;
    }
    throw error;
  }
}
