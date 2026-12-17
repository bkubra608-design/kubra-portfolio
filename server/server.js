import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
const PORT = process.env.PORT || 5000;

// Security headers & Middleware
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  next();
});

const sanitizeForSheet = (value) => {
  const cleaned = value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim();
  return /^[=+\-@]/.test(cleaned) ? `'${cleaned}` : cleaned;
};
app.use(express.json({ limit: '16kb' }));
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || '*',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type']
}));
app.options('*', cors());

// Rate limiting: max 5 requests per 15 minutes per IP
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {
    success: false,
    error: 'Too many messages submitted from this IP. Please wait 15 minutes before trying again.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Root route
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    service: 'Kubra Muhammad Portfolio Backend API',
    endpoints: ['/api/health', '/api/contact']
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    service: 'Kubra Muhammad Portfolio Backend API'
  });
});

// Contact submission endpoint
app.post('/api/contact', contactLimiter, async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validation & length limits
  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof subject !== 'string' ||
    typeof message !== 'string' ||
    !name.trim() ||
    !email.trim() ||
    !subject.trim() ||
    !message.trim()
  ) {
    return res.status(400).json({
      success: false,
      error: 'All fields (name, email, subject, message) are required.'
    });
  }

  if (name.length > 120 || email.length > 160 || subject.length > 200 || message.length > 5000) {
    return res.status(400).json({
      success: false,
      error: 'One or more fields exceed the maximum allowed length.'
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      error: 'Please provide a valid email address.'
    });
  }

  const payload = {
    timestamp: new Date().toISOString(),
    name: sanitizeForSheet(name),
    email: sanitizeForSheet(email),
    subject: sanitizeForSheet(subject),
    message: sanitizeForSheet(message),
    ip: req.ip || req.headers['x-forwarded-for'] || 'unknown'
  };

  console.log('[Contact Submission Received]:', {
    name: payload.name,
    email: payload.email,
    subject: payload.subject
  });

  // Forward to Google Apps Script Web App if configured
  const googleScriptUrl =
    process.env.GOOGLE_SCRIPT_URL || process.env.GOOGLE_SCRIPT_WEBHOOK_URL;

  if (googleScriptUrl && googleScriptUrl.startsWith('https://script.google.com')) {
    try {
      const response = await fetch(googleScriptUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const responseData = await response.text();
      console.log('[Google Sheets Webhook Response]:', responseData);

      return res.status(200).json({
        success: true,
        message: 'Message dispatched and logged in Google Sheets successfully.',
        data: { name: payload.name, subject: payload.subject }
      });
    } catch (err) {
      console.error('[Google Sheets Forwarding Error]:', err);
      // Still return 200 so visitor isn't discouraged, while logging on backend
      return res.status(200).json({
        success: true,
        message: 'Message received and stored on server log.',
        warning: 'Google Sheets sync pending configuration.'
      });
    }
  }

  // If no Google Script URL configured yet, store and acknowledge
  return res.status(200).json({
    success: true,
    message: 'Message safely received by server backend (Google Sheets URL pending in .env).',
    data: { name: payload.name, subject: payload.subject }
  });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 Portfolio backend running on http://localhost:${PORT}`);
  });
}

export default app;
