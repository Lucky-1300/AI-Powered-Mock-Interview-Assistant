import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Robustly locate backend/.env regardless of process.cwd()
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config();

// Default supported model for prompt engineering mock interviews
export const DEFAULT_GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

/**
 * Returns the active model name from environment or fallback
 * @returns {string}
 */
export function getActiveModel() {
  return process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL;
}

/**
 * Checks if the Gemini API key is configured in the environment
 * @returns {boolean}
 */
export function isGeminiConfigured() {
  const key = process.env.GEMINI_API_KEY;
  return Boolean(key && key.trim() !== '' && key !== 'your_gemini_api_key_here');
}

/**
 * Cached verification state to prevent redundant API calls during frequent health checks
 */
let cachedVerification = {
  timestamp: 0,
  ttlMs: 60000, // 60 seconds TTL
  data: null
};

/**
 * Verifies live connectivity and model support with Google Gemini API
 * @param {boolean} [forceRefresh=false]
 * @returns {Promise<{ ok: boolean, model: string, displayName?: string, message: string, error?: string }>}
 */
export async function verifyGeminiService(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && cachedVerification.data && (now - cachedVerification.timestamp < cachedVerification.ttlMs)) {
    return cachedVerification.data;
  }

  const modelName = getActiveModel();

  if (!isGeminiConfigured()) {
    const result = {
      ok: false,
      model: modelName,
      error: 'API_KEY_MISSING',
      message: 'GEMINI_API_KEY is not configured in backend/.env. Please add a valid API key from Google AI Studio.'
    };
    cachedVerification = { timestamp: now, ttlMs: 10000, data: result };
    return result;
  }

  const apiKey = process.env.GEMINI_API_KEY.trim();
  const cleanModel = modelName.startsWith('models/') ? modelName : `models/${modelName}`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000); // 8 second timeout

    const url = `https://generativelanguage.googleapis.com/v1beta/${cleanModel}?key=${apiKey}`;
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      const supportsGeneration = data.supportedGenerationMethods?.includes('generateContent');

      if (!supportsGeneration) {
        const result = {
          ok: false,
          model: modelName,
          error: 'GENERATION_NOT_SUPPORTED',
          message: `Model "${modelName}" is available but does not support generateContent.`
        };
        cachedVerification = { timestamp: now, ttlMs: 15000, data: result };
        return result;
      }

      const result = {
        ok: true,
        model: modelName,
        displayName: data.displayName || modelName,
        message: `Gemini AI service verified and ready (${data.displayName || modelName}).`
      };
      cachedVerification = { timestamp: now, ttlMs: 60000, data: result };
      return result;
    }

    // Handle HTTP error responses
    const status = response.status;
    let errJson = null;
    try {
      errJson = await response.json();
    } catch {
      // ignore json parse error
    }

    const apiMessage = errJson?.error?.message || response.statusText;

    if (status === 404) {
      const result = {
        ok: false,
        model: modelName,
        error: 'MODEL_NOT_FOUND',
        message: `Model "${modelName}" was not found or is not supported for API version v1beta.`
      };
      cachedVerification = { timestamp: now, ttlMs: 30000, data: result };
      return result;
    }

    if (status === 400 || status === 401 || status === 403) {
      const result = {
        ok: false,
        model: modelName,
        error: 'AUTH_FAILED',
        message: `Gemini API authentication failed: ${apiMessage}`
      };
      cachedVerification = { timestamp: now, ttlMs: 15000, data: result };
      return result;
    }

    const result = {
      ok: false,
      model: modelName,
      error: `HTTP_${status}`,
      message: `Gemini API returned error (${status}): ${apiMessage}`
    };
    cachedVerification = { timestamp: now, ttlMs: 15000, data: result };
    return result;

  } catch (fetchErr) {
    const isTimeout = fetchErr.name === 'AbortError';
    const result = {
      ok: false,
      model: modelName,
      error: isTimeout ? 'TIMEOUT' : 'NETWORK_ERROR',
      message: isTimeout
        ? 'Gemini API verification timed out. Please check your network connection.'
        : `Network connection to Gemini API failed: ${fetchErr.message}`
    };
    cachedVerification = { timestamp: now, ttlMs: 10000, data: result };
    return result;
  }
}

/**
 * Returns an initialized Gemini Generative Model instance
 * Configured with JSON response enforcement for reliable structured data
 * @param {string} [modelName] 
 * @param {string} [systemInstruction]
 * @returns {object} GoogleGenerativeAI model instance
 */
export function getGeminiModel(modelName = getActiveModel(), systemInstruction = '') {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!isGeminiConfigured()) {
    throw new Error(
      'GEMINI_API_KEY is not configured in backend/.env. Please add a valid API key from Google AI Studio (https://aistudio.google.com/).'
    );
  }

  const genAI = new GoogleGenerativeAI(apiKey.trim());

  const modelOptions = {
    model: modelName,
    generationConfig: {
      temperature: 0.7,
      topP: 0.95,
      responseMimeType: 'application/json'
    }
  };

  if (systemInstruction) {
    modelOptions.systemInstruction = systemInstruction;
  }

  return genAI.getGenerativeModel(modelOptions);
}
