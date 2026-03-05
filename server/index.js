/**
 * MigraOps Backend — Anthropic API Proxy
 * 
 * This server:
 * 1. Proxies requests to the Anthropic API (keeps API key secure on server)
 * 2. Applies rate limiting to prevent abuse
 * 3. Serves the built React frontend in production
 * 4. Logs API usage for monitoring
 */

require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });

const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';
const ANTHROPIC_VERSION = '2023-06-01';

// ═══════════════════════════════════════════════
// Validation
// ═══════════════════════════════════════════════

if (!ANTHROPIC_API_KEY) {
  console.error('\n╔══════════════════════════════════════════════════╗');
  console.error('║  ❌  ANTHROPIC_API_KEY not found in .env file     ║');
  console.error('║                                                  ║');
  console.error('║  1. Copy .env.example to .env                    ║');
  console.error('║  2. Add your API key from console.anthropic.com  ║');
  console.error('║  3. Restart the server                           ║');
  console.error('╚══════════════════════════════════════════════════╝\n');
  process.exit(1);
}

// ═══════════════════════════════════════════════
// Middleware
// ═══════════════════════════════════════════════

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  methods: ['POST', 'GET'],
  allowedHeaders: ['Content-Type']
}));

app.use(express.json({ limit: '2mb' }));

// Rate limiting: max 30 requests per minute per IP
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_RPM || '30'),
  message: { error: 'Too many requests. Please wait a moment and try again.' },
  standardHeaders: true,
  legacyHeaders: false
});

// ═══════════════════════════════════════════════
// API Usage Tracking
// ═══════════════════════════════════════════════

let apiStats = {
  totalCalls: 0,
  totalInputTokens: 0,
  totalOutputTokens: 0,
  errors: 0,
  startedAt: new Date().toISOString()
};

// ═══════════════════════════════════════════════
// Routes
// ═══════════════════════════════════════════════

/**
 * POST /api/claude — Proxy to Anthropic Messages API
 * 
 * Accepts the same body as the Anthropic API:
 * { model, max_tokens, system, messages }
 * 
 * Adds authentication and forwards the request.
 */
app.post('/api/claude', apiLimiter, async (req, res) => {
  const startTime = Date.now();
  const { model, max_tokens, system, messages } = req.body;

  // Basic validation
  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages array is required' });
  }

  if (!model) {
    return res.status(400).json({ error: 'model is required' });
  }

  try {
    const response = await fetch(ANTHROPIC_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': ANTHROPIC_VERSION
      },
      body: JSON.stringify({
        model,
        max_tokens: max_tokens || 4000,
        system: system || undefined,
        messages
      })
    });

    const data = await response.json();
    const elapsed = Date.now() - startTime;

    // Track usage
    apiStats.totalCalls++;
    if (data.usage) {
      apiStats.totalInputTokens += data.usage.input_tokens || 0;
      apiStats.totalOutputTokens += data.usage.output_tokens || 0;
    }

    if (!response.ok) {
      apiStats.errors++;
      console.error(`[API ERROR] ${response.status} | ${elapsed}ms | ${data.error?.message || 'Unknown error'}`);
      return res.status(response.status).json(data);
    }

    // Log successful call (compact)
    const inputTk = data.usage?.input_tokens || 0;
    const outputTk = data.usage?.output_tokens || 0;
    console.log(`[API] ${model} | ${inputTk}→${outputTk} tokens | ${elapsed}ms`);

    res.json(data);
  } catch (err) {
    apiStats.errors++;
    console.error(`[PROXY ERROR] ${err.message}`);
    res.status(502).json({
      error: 'Failed to reach Anthropic API',
      detail: err.message
    });
  }
});

/**
 * GET /api/health — Server health check
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    version: '4.4.0',
    uptime: process.uptime(),
    apiKeyConfigured: !!ANTHROPIC_API_KEY,
    stats: apiStats
  });
});

/**
 * GET /api/stats — API usage statistics
 */
app.get('/api/stats', (req, res) => {
  res.json({
    ...apiStats,
    uptimeSeconds: Math.round(process.uptime()),
    estimatedCostUSD: (
      (apiStats.totalInputTokens / 1_000_000) * 3 +
      (apiStats.totalOutputTokens / 1_000_000) * 15
    ).toFixed(4)
  });
});

// ═══════════════════════════════════════════════
// Static Files (Production)
// ═══════════════════════════════════════════════

const clientBuildPath = path.join(__dirname, '../client/dist');

app.use(express.static(clientBuildPath));

// SPA fallback — serve index.html for all non-API routes
app.get('*', (req, res) => {
  const indexPath = path.join(clientBuildPath, 'index.html');
  const fs = require('fs');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).json({
      error: 'Frontend not built yet',
      hint: 'Run: npm run build'
    });
  }
});

// ═══════════════════════════════════════════════
// Start
// ═══════════════════════════════════════════════

app.listen(PORT, () => {
  console.log('');
  console.log('╔══════════════════════════════════════════════════╗');
  console.log('║                                                  ║');
  console.log('║   🚀  MigraOps Server v4.4                      ║');
  console.log(`║   📡  http://localhost:${PORT}                      ║`);
  console.log('║   🔑  API Key: ✅ Configured                     ║');
  console.log('║                                                  ║');
  console.log('╚══════════════════════════════════════════════════╝');
  console.log('');
  console.log(`  Mode:       ${process.env.NODE_ENV || 'development'}`);
  console.log(`  Rate limit: ${process.env.RATE_LIMIT_RPM || 30} req/min`);
  console.log(`  CORS:       ${process.env.CORS_ORIGIN || 'http://localhost:5173'}`);
  console.log('');
});
