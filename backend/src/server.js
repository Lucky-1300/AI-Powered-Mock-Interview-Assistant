import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import interviewRoutes from './routes/interviewRoutes.js';
import { getHealth } from './controllers/interviewController.js';
import { isGeminiConfigured, getActiveModel, verifyGeminiService } from './config/gemini.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security & Parsing Middleware
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Root Information Route
app.get('/', (req, res) => {
  res.json({
    project: 'InterviewAce AI Backend API',
    course: 'BCA 303 Prompt Engineering',
    status: 'online',
    endpoints: {
      health: 'GET /api/health',
      generateQuestion: 'POST /api/interview/question',
      evaluateAnswer: 'POST /api/interview/evaluate',
      generateReport: 'POST /api/interview/report'
    }
  });
});

// Health-Check Route
app.get('/api/health', getHealth);

// Mount Interview AI API Endpoints
app.use('/api/interview', interviewRoutes);

// 404 Handler for Unrecognized Routes
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Cannot ${req.method} ${req.originalUrl}. Please refer to GET / for available endpoints.`
  });
});

// Global Centralized Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(`[Error] ${req.method} ${req.url}:`, err.message);

  const statusCode = err.status || 500;
  return res.status(statusCode).json({
    error: err.code || 'InternalServerError',
    message: err.message || 'An unexpected error occurred while communicating with the AI service.',
    timestamp: new Date().toISOString()
  });
});

// Start Server
app.listen(PORT, async () => {
  const model = getActiveModel();
  console.log(`===============================================`);
  console.log(`🚀 InterviewAce AI Backend Server Started`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`🩺 Health: http://localhost:${PORT}/api/health`);
  console.log(`🧠 Gemini Model: ${model}`);
  console.log(`🤖 Gemini Configured: ${isGeminiConfigured() ? '✅ YES' : '⚠️ NO (Set GEMINI_API_KEY in .env)'}`);
  console.log(`===============================================`);

  // Verify service on startup
  try {
    const v = await verifyGeminiService(true);
    if (v.ok) {
      console.log(`✅ [Gemini Service] Verified & Ready: ${v.displayName || v.model}`);
    } else {
      console.warn(`⚠️ [Gemini Service] Warning: ${v.message}`);
    }
  } catch (err) {
    console.error(`❌ [Gemini Service] Verification Error:`, err.message);
  }
});
