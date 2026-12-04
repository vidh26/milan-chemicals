import 'dotenv/config';
import express from 'express';
import { rateLimit } from 'express-rate-limit';
import nodemailer from 'nodemailer';
import { products } from '../src/data/products.js';

const requiredEnvironment = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'RFQ_TO_EMAIL'];
const missingEnvironment = requiredEnvironment.filter((key) => !process.env[key]);

if (missingEnvironment.length > 0) {
  console.error(`Missing required environment variables: ${missingEnvironment.join(', ')}`);
  process.exit(1);
}

const smtpPort = Number(process.env.SMTP_PORT);
if (!Number.isInteger(smtpPort) || smtpPort < 1 || smtpPort > 65535) {
  console.error('SMTP_PORT must be a valid port number.');
  process.exit(1);
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: smtpPort,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const developmentOrigins =
  process.env.NODE_ENV === 'production' ? [] : ['http://localhost:5173', 'http://127.0.0.1:5173'];
const allowedOrigins = [
  ...developmentOrigins,
  ...(process.env.RFQ_ALLOWED_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean),
];

const app = express();

app.use((request, response, next) => {
  const origin = request.get('origin');

  if (origin) {
    let sameHost = false;
    try {
      sameHost = new URL(origin).host === request.get('host');
    } catch {
      return response.status(403).json({ error: 'Request origin is not allowed.' });
    }

    if (!sameHost && !allowedOrigins.includes(origin)) {
      return response.status(403).json({ error: 'Request origin is not allowed.' });
    }

    response.setHeader('Access-Control-Allow-Origin', origin);
    response.setHeader('Vary', 'Origin');
    response.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }

  if (request.method === 'OPTIONS') return response.sendStatus(204);
  return next();
});

app.use(express.json({ limit: '10kb' }));

const rfqLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many quote requests. Please try again later.' },
});

app.post('/api/rfq', rfqLimiter, async (request, response) => {
  const body = request.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return response.status(400).json({ error: 'Please provide valid quote request details.' });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const product = products.find((item) => item.id === body.productId);
  const quantityKg = Number(body.quantityKg);
  const digitCount = phone.replace(/\D/g, '').length;

  if (
    !name ||
    name.length > 100 ||
    !email ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    digitCount < 7 ||
    digitCount > 15 ||
    !product ||
    !Number.isFinite(quantityKg) ||
    quantityKg < 0.1 ||
    quantityKg > 1000000
  ) {
    return response.status(400).json({ error: 'Please check the details in your quote request.' });
  }

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.RFQ_TO_EMAIL,
      replyTo: email,
      subject: `RFQ: ${product.name}`,
      text: [
        'A new request for quotation was submitted.',
        '',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Chemical: ${product.name} (${product.abbr})`,
        `Quantity requested: ${quantityKg} kg`,
      ].join('\n'),
    });

    return response.status(200).json({ message: 'Quote request sent successfully.' });
  } catch (error) {
    console.error('Unable to send RFQ email:', error);
    return response.status(500).json({ error: 'Unable to send your request right now. Please try again later.' });
  }
});

app.use((error, request, response, next) => {
  if (response.headersSent) return next(error);

  const status = error.status >= 400 && error.status < 500 ? error.status : 500;
  if (status >= 500) console.error('RFQ API error:', error);
  return response.status(status).json({
    error: status === 413 ? 'Request is too large.' : 'Invalid quote request.',
  });
});

const port = Number(process.env.PORT || 3001);
app.listen(port, () => {
  console.log(`RFQ API listening on port ${port}`);
});
