import type { VercelRequest, VercelResponse } from '@vercel/node';
import emailjs from '@emailjs/nodejs';
import { getDb } from '../_lib/db.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const authHeader = req.headers.authorization;
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const db = await getDb();
    const leads = await db.collection('leads').find({}).toArray();

    const today = new Date();
    const followUpDays = 7;

    const dueFollowups = leads.filter((l) => {
      if (l.status !== 'Applied' || !l.applied) return false;
      const dueDate = new Date(new Date(l.applied).getTime() + followUpDays * 86400000);
      return dueDate <= today;
    });

    const waitingToApply = leads.filter(
      (l) => !l.status || l.status === 'New' || l.status === 'Saved'
    );

    const interviews = leads.filter((l) => l.status === 'Interview');

    const followupList =
      dueFollowups
        .map((l) => `• ${l.company} — ${l.role} (applied ${l.applied})`)
        .join('\n') || 'None';

    const waitingList =
      waitingToApply
        .slice(0, 5)
        .map((l) => `• ${l.company} — ${l.role}`)
        .join('\n') || 'None';

    const interviewList =
      interviews
        .map((l) => `• ${l.company} — ${l.role}`)
        .join('\n') || 'None';

    const message = `Good morning Samiha! Here is your daily job hunt digest.

FOLLOW-UPS DUE (${dueFollowups.length}):
${followupList}

WAITING TO APPLY (${waitingToApply.length}):
${waitingList}

INTERVIEWS (${interviews.length}):
${interviewList}

Open your dashboard: https://samiha-portfolio-six.vercel.app/admin

Stay consistent. You got this!`;

    const serviceId = process.env.EMAILJS_DIGEST_SERVICE_ID;
    const templateId = process.env.EMAILJS_DIGEST_TEMPLATE_ID;
    const publicKey = process.env.EMAILJS_DIGEST_PUBLIC_KEY;
    const privateKey = process.env.EMAILJS_DIGEST_PRIVATE_KEY;

    if (!serviceId || !templateId || !publicKey || !privateKey) {
      return res.status(500).json({
        error: 'Digest EmailJS env vars not configured',
        detail: {
          hasServiceId: !!serviceId,
          hasTemplateId: !!templateId,
          hasPublicKey: !!publicKey,
          hasPrivateKey: !!privateKey,
        },
      });
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          to_name: 'Samiha',
          to_email: process.env.ADMIN_EMAIL || 'samihakhan569@gmail.com',
          subject: 'Daily Job Hunt Digest',
          message,
        },
        { publicKey, privateKey }
      );
    } catch (emailErr: any) {
      console.error('EmailJS send error:', emailErr);
      let emailDetail = 'EmailJS send failed';
      if (emailErr instanceof Error) emailDetail = emailErr.message;
      else if (emailErr && typeof emailErr === 'object')
        emailDetail = JSON.stringify(emailErr, Object.getOwnPropertyNames(emailErr));
      else emailDetail = String(emailErr);
      throw new Error(`EmailJS: ${emailDetail}`);
    }

    return res.status(200).json({
      ok: true,
      dueFollowups: dueFollowups.length,
      waitingToApply: waitingToApply.length,
      interviews: interviews.length,
    });
  } catch (err: any) {
    console.error('Cron digest error:', err);
    let detail = 'Unknown error';
    if (err instanceof Error) detail = err.message;
    else if (err && typeof err === 'object') {
      try {
        detail = JSON.stringify(err, Object.getOwnPropertyNames(err));
      } catch {
        detail = String(err);
      }
    } else detail = String(err);
    return res.status(500).json({ error: 'Digest failed', detail });
  }
}