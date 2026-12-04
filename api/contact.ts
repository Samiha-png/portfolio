import type { VercelRequest, VercelResponse } from '@vercel/node';
import emailjs from '@emailjs/nodejs';
import { getDb, COLLECTIONS } from './_lib/db.js'; // 👈 Added .js

const rateLimit = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimit.get(ip);
  if (!entry || now > entry.reset) {
    rateLimit.set(ip, { count: 1, reset: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_REQUESTS) return false;
  entry.count++;
  return true;
}

const ALLOWED_ORIGINS = [
  'https://portfolio-iota-ten-72.vercel.app', 
  'https://samihakhan.com',                   
  'http://localhost:5173',                    
  'http://localhost:3000',                    
  'https://samiha-portfolio-six.vercel.app', // 👈 Added your new live URL just in case
];

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const origin = req.headers.origin || '';
  if (ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Vary', 'Origin');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || 'unknown';
  if (!checkRateLimit(ip)) {
    return res.status(429).json({ error: 'Too many requests. Try again in a minute.' });
  }

  try {
    const { name, email, subject, message, projectType, budget, currency } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }

    const db = await getDb();
    const result = await db.collection(COLLECTIONS.CONTACTS).insertOne({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: (subject || 'No subject').trim(),
      message: message.trim(),
      projectType: projectType || null,
      budget: budget || null,
      currency: currency || 'USD',
      status: 'new',
      createdAt: new Date(),
      updatedAt: new Date(),
      ip,
      userAgent: req.headers['user-agent'] || 'unknown',
    });

    try {
      const serviceId = process.env.EMAILJS_SERVICE_ID;
      const templateId = process.env.EMAILJS_AUTO_REPLY_TEMPLATE_ID;
      const publicKey = process.env.EMAILJS_PUBLIC_KEY;

      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          { to_name: name, to_email: email, project_type: projectType || 'your project' },
          { publicKey }
        );
        console.log('Auto-reply sent successfully to:', email);
      }
    } catch (emailErr) {
      console.error('Failed to send auto-reply:', emailErr);
    }

    return res.status(201).json({
      success: true,
      id: result.insertedId.toString(),
      message: 'Message received. I\u2019ll get back to you soon!',
    });
  } catch (err) {
    console.error('Contact API error:', err);
    return res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
}