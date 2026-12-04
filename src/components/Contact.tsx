import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Github, Linkedin, CheckCircle2, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import emailjs from '@emailjs/browser';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO, EMAILJS_CONFIG } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [currency, setCurrency] = useState<'USD' | 'PKR'>('USD');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const usdOptions = [
    'Under $100',
    '$100–$300',
    '$300–$500',
    '$500+',
    'Not sure yet',
  ];

  const pkrOptions = [
    'Under 30,000 PKR',
    '30,000 – 90,000 PKR',
    '90,000 – 150,000 PKR',
    '150,000+ PKR',
    'Not sure yet',
  ];

  const budgetOptions = currency === 'USD' ? usdOptions : pkrOptions;

  // Build a friendly subject line from the form data
  const buildSubject = (form: HTMLFormElement): string => {
    const data = new FormData(form);
    const projectType = (data.get('projectType') as string) || 'New Project Inquiry';
    const name = (data.get('name') as string) || 'Website Visitor';
    return `${projectType} — from ${name}`;
  };

  // Save submission to MongoDB via /api/contact
  const saveToDatabase = async (form: HTMLFormElement): Promise<boolean> => {
    const data = new FormData(form);
    const payload = {
      name: ((data.get('name') as string) || '').trim(),
      email: ((data.get('email') as string) || '').trim().toLowerCase(),
      subject: buildSubject(form),
      message: ((data.get('message') as string) || '').trim(),
      // Extra metadata — optional, sent along for context
      projectType: (data.get('projectType') as string) || '',
      budget: (data.get('budget') as string) || '',
      currency,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        console.warn('DB save failed:', errData.error || res.statusText);
        return false;
      }
      return true;
    } catch (err) {
      console.warn('DB save network error:', err);
      return false;
    }
  };

  // Send the message via EmailJS (existing flow)
  const sendViaEmailJS = async (form: HTMLFormElement): Promise<boolean> => {
    try {
      await emailjs.sendForm(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        form,
        EMAILJS_CONFIG.publicKey
      );
      return true;
    } catch (err) {
      console.error('EmailJS error:', err);
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setLoading(true);
    setStatus('idle');
    setStatusMessage('');

    // Snapshot the form before reset so both services use the same data
    const formSnapshot = formRef.current;
    const formCopy = formSnapshot.cloneNode(true) as HTMLFormElement;
    // Ensure cloned copy has the same values (some browsers don't clone input state)
    const originalData = new FormData(formSnapshot);
    Array.from(formCopy.elements).forEach((el) => {
      const input = el as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
      if (input.name && originalData.has(input.name)) {
        input.value = originalData.get(input.name) as string;
      }
    });

    // Run both in parallel — don't let one failure block the other
    const [dbOk, emailOk] = await Promise.all([
      saveToDatabase(formSnapshot),
      sendViaEmailJS(formCopy),
    ]);

    // Decide what to tell the user
    if (emailOk || dbOk) {
      setStatus('success');
      setStatusMessage(
        "Message sent successfully! I'll get back to you within 24 hours."
      );
      formRef.current.reset();

      // Confetti burst
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#F43F5E', '#FDA4AF', '#38BDF8', '#FFFFFF'],
      });

      // Warn in console if one channel failed
      if (!dbOk) console.warn('⚠️ Message was emailed but NOT saved to database.');
      if (!emailOk) console.warn('⚠️ Message was saved to database but NOT emailed.');
    } else {
      setStatus('error');
      setStatusMessage(
        "Oops! Something went wrong. Please try again or email directly at samihakhan569@gmail.com"
      );
    }

    setLoading(false);
  };

  return (
    <section id="contact" className="py-28 bg-dark-900 relative overflow-hidden">
      {/* Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-blush-500/10 via-fuchsia-600/5 to-cyan-500/5 blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-blush-400"></span>
            <span className="text-xs font-mono font-medium text-silver-200 uppercase tracking-widest">
              // 06 — Direct Inquiry
            </span>
          </div>

          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white uppercase tracking-tight mb-4">
            Let's Build Something <span className="text-gradient-blush">Great.</span>
          </h2>

          <p className="text-sm sm:text-base text-silver-400 max-w-xl mx-auto font-normal leading-relaxed">
            Have a project in mind, an existing system to revamp, or a technical inquiry? Send a message below and let's get started.
          </p>
        </div>

        {/* Form Container */}
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl bg-dark-850/80">
          
          {/* Currency Toggle */}
          <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/[0.08] flex-wrap gap-4">
            <div className="flex items-center gap-2 text-xs font-mono text-silver-400">
              <Sparkles className="w-3.5 h-3.5 text-blush-400" />
              <span>Select currency for budget estimate:</span>
            </div>

            <div className="inline-flex items-center p-1 rounded-xl bg-white/[0.05] border border-white/10">
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                  currency === 'USD'
                    ? 'bg-blush-500 text-white shadow-glow-pink'
                    : 'text-silver-400 hover:text-white'
                }`}
              >
                USD ($)
              </button>
              <button
                type="button"
                onClick={() => setCurrency('PKR')}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                  currency === 'PKR'
                    ? 'bg-blush-500 text-white shadow-glow-pink'
                    : 'text-silver-400 hover:text-white'
                }`}
              >
                PKR (Rs)
              </button>
            </div>
          </div>

          {/* Form */}
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-xs font-mono font-semibold text-silver-300 uppercase tracking-wider mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-blush-500 focus:bg-white/[0.07] text-white text-sm placeholder:text-silver-400/40 outline-none transition-all"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-xs font-mono font-semibold text-silver-300 uppercase tracking-wider mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="e.g. sarah@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-blush-500 focus:bg-white/[0.07] text-white text-sm placeholder:text-silver-400/40 outline-none transition-all"
                />
              </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Project Type */}
              <div>
                <label htmlFor="projectType" className="block text-xs font-mono font-semibold text-silver-300 uppercase tracking-wider mb-2">
                  Project Type
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  className="w-full px-4 py-3 rounded-xl bg-dark-900 border border-white/10 focus:border-blush-500 text-white text-sm outline-none transition-all"
                >
                  <option value="Full-Stack Web Application">Full-Stack Web Application</option>
                  <option value="Custom Business Dashboard">Custom Business Dashboard</option>
                  <option value="ERP / Management System">ERP / Management System</option>
                  <option value="Mobile App (Flutter)">Mobile App (Flutter)</option>
                  <option value="Website Redesign & Modernization">Website Redesign & Modernization</option>
                  <option value="API Integration & Architecture">API Integration & Architecture</option>
                  <option value="Other Inquiries">Other Inquiries</option>
                </select>
              </div>

              {/* Budget Range */}
              <div>
                <label htmlFor="budget" className="block text-xs font-mono font-semibold text-silver-300 uppercase tracking-wider mb-2">
                  Estimated Budget ({currency})
                </label>
                <select
                  id="budget"
                  name="budget"
                  className="w-full px-4 py-3 rounded-xl bg-dark-900 border border-white/10 focus:border-blush-500 text-white text-sm outline-none transition-all"
                >
                  {budgetOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-xs font-mono font-semibold text-silver-300 uppercase tracking-wider mb-2">
                Project Details & Requirements *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="Describe what you want to build, any key features, timeline, and goals..."
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-blush-500 focus:bg-white/[0.07] text-white text-sm placeholder:text-silver-400/40 outline-none transition-all resize-y"
              ></textarea>
            </div>

            {/* Status Feedback */}
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm flex items-center gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>{statusMessage}</span>
              </motion.div>
            )}

            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm flex items-center gap-3"
              >
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
                <span>{statusMessage}</span>
              </motion.div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl text-xs sm:text-sm font-display font-bold tracking-wider uppercase bg-gradient-to-r from-blush-500 via-blush-600 to-rose-600 hover:from-blush-400 hover:to-rose-500 text-white shadow-glow-pink transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Transmitting Message...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry</span>
                </>
              )}
            </button>
          </form>

          {/* Social Strip Inside Contact */}
          <div className="mt-10 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-mono text-silver-400">
              Prefer direct email? Write to{' '}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-white hover:text-blush-400 underline underline-offset-4"
              >
                {PERSONAL_INFO.email}
              </a>
            </span>

            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 flex items-center justify-center text-silver-300 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 flex items-center justify-center text-silver-300 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 flex items-center justify-center text-silver-300 hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};