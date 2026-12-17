export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const { name, email, subject, message } = req.body || {};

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
  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({
      success: false,
      error: 'Please provide a valid email address.'
    });
  }

  const sanitizeForSheet = (value) => {
    const cleaned = value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim();
    return /^[=+\-@]/.test(cleaned) ? `'${cleaned}` : cleaned;
  };

  const payload = {
    timestamp: new Date().toISOString(),
    name: sanitizeForSheet(name),
    email: sanitizeForSheet(email),
    subject: sanitizeForSheet(subject),
    message: sanitizeForSheet(message),
    ip: req.headers['x-forwarded-for'] || 'unknown'
  };

  const googleScriptUrl =
    process.env.GOOGLE_SCRIPT_URL || process.env.GOOGLE_SCRIPT_WEBHOOK_URL;

  if (googleScriptUrl && googleScriptUrl.startsWith('https://script.google.com')) {
    try {
      const response = await fetch(googleScriptUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Apps Script returned status ${response.status}`);
      }

      return res.status(200).json({
        success: true,
        message: 'Message dispatched and logged in Google Sheets successfully.',
        data: { name: payload.name, subject: payload.subject }
      });
    } catch (err) {
      console.error('[Google Sheets Forwarding Error]:', err);
      return res.status(502).json({
        success: false,
        error: 'Unable to forward message to Google Sheets right now.'
      });
    }
  }

  return res.status(200).json({
    success: true,
    message: 'Message received (GOOGLE_SCRIPT_URL not configured in Vercel yet).',
    data: { name: payload.name, subject: payload.subject }
  });
}
