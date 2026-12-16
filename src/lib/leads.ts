// Lead scoring, search-link building and outreach text for the admin "Leads" tab.
// Pure functions only, so they are easy to test and reuse.

export const STATUSES = ['New', 'Saved', 'Applied', 'Follow-up Sent', 'Interview', 'Offer', 'Rejected', 'Ghosted'] as const;
export const TYPES = ['Job', 'Freelance', 'Internship', 'Company (cold outreach)', 'Referral'] as const;
export const SOURCES = ['LinkedIn', 'Indeed', 'Rozee.pk', 'Google Jobs', 'Upwork', 'Freelancer', 'X/Twitter', 'Company Website', 'Referral', 'Other'] as const;
export const MODES = ['Remote', 'Hybrid', 'Onsite'] as const;
export type Track = 'Flutter' | 'Laravel' | 'MERN' | 'Other';

export interface Lead {
  _id?: string;
  company: string;
  role: string;
  type: string;
  source: string;
  link: string;
  location: string;
  mode: string;
  skills: string;
  salary: string;
  contact: string;
  contactLink: string;
  status: string;
  added: string; // YYYY-MM-DD
  applied: string; // YYYY-MM-DD or ''
  notes: string;
}

export interface LeadSettings {
  location: string;
  followDays: number;
  goal: number;
  threshold: number;
  hi: number;
  med: number;
  skills: string; // "name:weight" per line
  name: string;
  phone: string;
  portfolio: string;
  github: string;
  linkedin: string;
}

export const DEFAULT_SKILLS = [
  'Flutter:5', 'Dart:4', 'Firebase:3', 'Android:3', 'Mobile:2', 'Laravel:5', 'PHP:3', 'MySQL:2',
  'React:4', 'Node:4', 'Express:3', 'MongoDB:3', 'MERN:4', 'Full Stack:3', 'REST API:3',
  'JavaScript:2', 'TypeScript:2', 'JWT:1', 'ERP:2', 'Git:1', 'Postman:1', '.NET:1', 'C#:1', 'SQL Server:1', 'HTML:1', 'CSS:1',
].join('\n');

export const DEFAULT_SETTINGS: LeadSettings = {
  location: 'Karachi', followDays: 7, goal: 10, threshold: 12, hi: 70, med: 45,
  skills: DEFAULT_SKILLS,
  name: 'Samiha Khan', phone: '+92 319 8397696', portfolio: 'https://samiha-portfolio-six.vercel.app/', github: '', linkedin: '',
};

export const EMPTY_LEAD = (location: string): Lead => ({
  company: '', role: '', type: 'Job', source: 'LinkedIn', link: '', location, mode: 'Hybrid', skills: '',
  salary: '', contact: '', contactLink: '', status: 'New', added: todayStr(), applied: '', notes: '',
});

/* ---------- dates (local, YYYY-MM-DD) ---------- */
const pad = (n: number) => String(n).padStart(2, '0');
export const isoDate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const parseDate = (s: string): Date | null => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
  return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
};
const startOfToday = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
export function todayStr() { return isoDate(startOfToday()); }
export function daysAgo(s: string): number | null {
  const d = parseDate(s);
  return d ? Math.round((startOfToday().getTime() - d.getTime()) / 864e5) : null;
}
export function addDays(s: string, n: number): string {
  const d = parseDate(s) || startOfToday();
  d.setDate(d.getDate() + n);
  return isoDate(d);
}
export function shortDate(s: string): string {
  const d = parseDate(s);
  return d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '-';
}

/* ---------- scoring ---------- */
const MODE_POINTS: Record<string, number> = { Remote: 25, Hybrid: 20, Onsite: 15 };

export function skillList(settings: LeadSettings) {
  return settings.skills
    .split('\n')
    .map((line) => {
      const [n, w] = line.split(':');
      return { n: (n || '').trim().toLowerCase(), w: Math.max(0, parseFloat(w) || 1) };
    })
    .filter((x) => x.n);
}

export function trackOf(l: Pick<Lead, 'role' | 'skills'>): Track {
  const t = `${l.role || ''} ${l.skills || ''}`.toLowerCase();
  if (/flutter|dart|android|mobile/.test(t)) return 'Flutter';
  if (/laravel|php/.test(t)) return 'Laravel';
  if (/react|node|mongo|mern|express|full.?stack|javascript|typescript/.test(t)) return 'MERN';
  return 'Other';
}

export type Priority = 'hi' | 'med' | 'lo' | 'na';
export interface Analysis {
  pct: number; score: number; priority: Priority; hits: string[]; scored: boolean;
  due: string; action: string; track: Track;
}

export function analyse(l: Lead, s: LeadSettings): Analysis {
  const text = `${l.role || ''} ${l.skills || ''}`.toLowerCase();
  const scored = !!(l.skills || '').trim();
  let w = 0;
  const hits: string[] = [];
  skillList(s).forEach((k) => { if (text.includes(k.n)) { w += k.w; hits.push(k.n); } });
  const pct = scored ? Math.min(1, w / (s.threshold || 12)) : 0;
  const age = daysAgo(l.added);
  const fresh = age == null ? 0 : age <= 7 ? 15 : age <= 14 ? 8 : 0;
  const score = Math.round(pct * 60 + (MODE_POINTS[l.mode] || 0) + fresh);
  const priority: Priority = !scored ? 'na' : score >= s.hi ? 'hi' : score >= s.med ? 'med' : 'lo';
  const follow = s.followDays || 7;
  const due = l.applied ? addDays(l.applied, follow) : '';
  let action: string;
  switch (l.status) {
    case 'Applied': action = !l.applied ? 'Add applied date' : todayStr() >= due ? 'Send follow-up' : 'Wait for reply'; break;
    case 'Follow-up Sent': action = !l.applied ? 'Add applied date' : (daysAgo(l.applied) || 0) >= 2 * follow ? 'Close out' : 'Wait for reply'; break;
    case 'Interview': action = 'Prepare for interview'; break;
    case 'Offer': action = 'Review offer'; break;
    case 'Rejected': case 'Ghosted': action = 'Archive'; break;
    default: action = 'Review & apply';
  }
  return { pct, score, priority, hits, scored, due, action, track: trackOf(l) };
}

/* ---------- search links ---------- */
export const PLATFORMS: [string, string][] = [
  ['LinkedIn', 'https://www.linkedin.com/jobs/search/?keywords={K}&location={L}&f_TPR=r604800'],
  ['Indeed PK', 'https://pk.indeed.com/jobs?q={K}&l={L}&fromage=7'],
  ['Rozee.pk', 'https://www.rozee.pk/job/jsearch/q/{K}'],
  ['Google Jobs', 'https://www.google.com/search?q={K}+jobs+{L}&ibp=htl;jobs'],
  ['Remote (7d)', 'https://www.google.com/search?q={K}+remote+job&tbs=qdr:w'],
  ['Hiring posts', 'https://www.linkedin.com/search/results/content/?keywords=hiring%20{K}&datePosted=%22past-week%22'],
  ['Recruiters', 'https://www.linkedin.com/search/results/people/?keywords=recruiter%20{K}%20{L}'],
  ['X', 'https://x.com/search?q=hiring%20{K}&f=live'],
  ['Upwork', 'https://www.upwork.com/nx/search/jobs/?q={K}&sort=recency'],
  ['Freelancer', 'https://www.freelancer.com/jobs/?keywords={K}'],
];
export const COMPANY_PLATFORMS: [string, string][] = [
  ['Google Maps', 'https://www.google.com/maps/search/{K}+{L}'],
  ['LinkedIn companies', 'https://www.linkedin.com/search/results/companies/?keywords={K}%20{L}'],
  ['Careers pages', 'https://www.google.com/search?q={K}+{L}+careers+OR+hiring'],
];
export const KEYWORDS: Record<string, string[]> = {
  Flutter: ['Flutter Developer', 'Junior Flutter Developer', 'Flutter Intern', 'Mobile App Developer', 'Flutter Firebase', 'Dart Developer'],
  Laravel: ['Laravel Developer', 'PHP Laravel Developer', 'Laravel Intern', 'Laravel Full Stack', 'PHP Developer'],
  MERN: ['MERN Stack Developer', 'React Node.js Developer', 'Full Stack Developer', 'Node.js Developer', 'React Developer Intern'],
};
export const COMPANY_QUERIES = ['software house', 'mobile app development company', 'web development agency', 'ERP software company', 'startup'];

export function buildUrl(template: string, keyword: string, location: string) {
  return template.replace(/\{K\}/g, encodeURIComponent(keyword)).replace(/\{L\}/g, encodeURIComponent(location || ''));
}

/* ---------- outreach ---------- */
export function buildMessages(l: Lead, s: LeadSettings): { title: string; body: string }[] {
  const a = analyse(l, s);
  const first = (l.contact || '').trim().split(/\s+/)[0] || '';
  const greet = first ? `Hi ${first},` : 'Hello Hiring Team,';
  const rp = l.role ? `the ${l.role} role${l.company ? ` at ${l.company}` : ''}` : 'a developer opportunity';
  const work = "I currently work as a Flutter developer at SoftSmart Labs. My projects include five business ERP applications, a bookstore app and a women's safety app, built with Flutter and Firebase.";
  const about: Record<Track, string> = {
    Flutter: `I build Android and cross-platform apps with Flutter, Dart and Firebase. ${work}`,
    Laravel: `I have completed Laravel full-stack training and I also build mobile apps with Flutter and Firebase. ${work}`,
    MERN: `I have completed MERN stack training (MongoDB, Express, React, Node.js) and I also build mobile apps with Flutter and Firebase. ${work}`,
    Other: `I am a Flutter and full-stack developer (Laravel and the MERN stack). ${work}`,
  };
  const links = [
    s.portfolio && `Portfolio: ${s.portfolio}`, s.github && `GitHub: ${s.github}`, s.linkedin && `LinkedIn: ${s.linkedin}`,
  ].filter(Boolean).join('\n');
  const sig = `${s.name}${s.phone ? `\n${s.phone}` : ''}`;
  const roleName = l.role || 'Developer';
  const appliedOn = parseDate(l.applied)?.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  return [
    {
      title: 'Cold email',
      body: `Subject: Application: ${roleName} - ${s.name}\n\n${greet}\n\nI'm ${s.name}, a developer based in Karachi. I came across ${rp} and would love to be considered.\n\n${about[a.track]}\n\n${links ? `${links}\n\n` : ''}I would be glad to share more details or walk you through a project. Thank you for your time.\n\nBest regards,\n${sig}`,
    },
    {
      title: 'LinkedIn connection note',
      body: `${first ? `Hi ${first}` : 'Hi'}, I'm ${s.name}, a Flutter and full-stack (Laravel/MERN) developer in Karachi. I saw ${rp} and would love to connect. Thank you!`,
    },
    {
      title: 'Follow-up email',
      body: `Subject: Following up: ${roleName} application - ${s.name}\n\n${greet}\n\nI'm following up on my application for ${rp}${appliedOn ? `, submitted on ${appliedOn}` : ''}. I remain very interested and would be happy to share anything further, such as project demos or code samples.\n\nThank you for your consideration.\n\nBest regards,\n${sig}`,
    },
  ];
}