/* ---------------- Brand identity (as published on vedavedya.com) ---------------- */

export const BRAND = {
  shortName: 'VV',
  name: 'VEDA VEDYA',
  displayName: 'Veda Vedya',
  motto: 'Knowledge Worth Knowing',
  tagline: 'It is Judgment, Not Just Knowledge',
  mission:
    'UPSC preparation built on administrative thinking — not memorisation. Train judgment that converts knowledge into marks.',
  heroKicker: 'Thinking Ecosystem for UPSC CSE',
  heroLine:
    'Information is everywhere. Governance thinking is rare. Veda Vedya trains the mind UPSC is searching for.',
  vivekanandaQuote: 'Education is the manifestation of perfection already in man.',
  vivekanandaBy: 'Swami Vivekananda',
  established: 2026,
  /** Public contact points (as published on the Contact page). */
  email: 'contact@vedavedya.com',
  supportEmail: 'support@vedavedya.com',
  phone: '+91 90307 97908',
  whatsappNumber: '919030797908',
  whatsappUrl: 'https://wa.me/919030797908?text=I%20want%20to%20contact%20Veda%20Vedya%20team',
  hours: '10:00 AM – 6:00 PM, Monday to Saturday (IST)',
  website: 'www.vedavedya.com',
  liveSite: 'https://vedavedya.com',
  social: {
    telegram: 'https://t.me/Veda_vedya',
    telegramLabel: 'Veda Vedya on Telegram',
    youtube: 'https://www.youtube.com/@VedaVedya-ias',
    youtubeLabel: 'Veda Vedya on YouTube',
    instagram: 'https://www.instagram.com/veda_vedhya',
    instagramLabel: 'Veda Vedya on Instagram',
  },
  disclaimer: 'Veda Vedya is an independent preparation platform. Content is published by the institute.',
  /** Colour anchors of the identity (used by charting/badges only; layout uses CSS tokens). */
  palette: {
    cream: '#FBF7F0',
    navy: '#0D1B2A',
    navyDeep: '#0E2233',
    gold: '#C9A227',
    teal: '#0E3B33',
    brown: '#4A3520',
  },
} as const;

/* ---------------- Founder (as published on the About page) ---------------- */

export const FOUNDER = {
  name: 'Dr. P Sandeep Kumar',
  role: 'Founder, Veda Vedya | Cognitive Development Trainer',
  credentials: 'MBBS | 16+ Years Clinical Experience | UPSC Interview Cleared',
  initials: 'SK',
  why: `Every day in clinical medicine, decisions must be made with incomplete information, time pressure, and real consequences. There is no option to wait for certainty. You read the available signals, eliminate what does not fit, and commit to the most defensible judgment.`,
  bridge:
    'That is exactly what UPSC demands. Dr. Sandeep Kumar has spent 16+ years practicing that discipline in medicine — and reached the UPSC interview stage by applying it to civil services preparation. Veda Vedya was built from that intersection: the cognitive training that clinical medicine demands, translated into a preparation system that trains how you think, not only what you read.',
  approach:
    'As a Cognitive Development Trainer, his approach does not start with the syllabus. It starts with the question: what kind of mind does this examination actually reward? Veda Vedya is the answer he built.',
} as const;

/* ---------------- Problem voices (homepage) ---------------- */

export const PROBLEM_QUOTES: Array<{ quote: string; line: string }> = [
  {
    quote: 'You keep collecting, never converting.',
    line: 'More books, more videos, more notes. No system to turn any of it into marks.',
  },
  {
    quote: 'Every option looks right.',
    line: "You couldn't spot the hidden trap because you weren't trained to see it.",
  },
  {
    quote: 'I guessed, and I felt sure.',
    line: 'UPSC rewards reasoning in unfamiliar, high-stakes situations, not common sense.',
  },
];

export const KNOW_HOW = {
  kicker: 'Know How',
  title: 'Your issue was not about knowing, but applying.',
  body: 'UPSC increasingly tests your ability to connect ideas and reason under pressure rather than just recalling facts, leaving most traditional coaching unprepared to train you for what actually determines your rank.',
} as const;

export const TRIANGLE = {
  title: 'Knowledge and Rank still collapse under uncertainty.',
  knowledge: { label: 'Knowledge', note: 'What you know' },
  rank: { label: 'Rank', note: 'What you chase' },
  uncertainty: {
    label: 'Uncertainty',
    note: 'Unfamiliar questions. Pressure. Ambiguous choices.',
  },
  close: 'Veda Vedya trains you for that uncertainty.',
} as const;

/* ---------------- Real learning system (homepage grid) ---------------- */

export const LEARNING_SYSTEM: Array<{ n: string; title: string; line: string }> = [
  {
    n: '01',
    title: 'Structured courses',
    line: 'Modules, lessons, and assessments organised for serious preparation.',
  },
  {
    n: '02',
    title: 'Secure learner access',
    line: 'Enrolled students access content through authenticated accounts.',
  },
  {
    n: '03',
    title: 'Notes & PDF reader',
    line: 'Study materials delivered securely within the platform.',
  },
  {
    n: '04',
    title: 'ASU simulations',
    line: 'Administrative scenarios that train judgment beyond passive video watching.',
  },
  {
    n: '05',
    title: 'Progress dashboard',
    line: 'Track enrolled courses and return to learning from one place.',
  },
  {
    n: '06',
    title: 'Free preview lessons',
    line: 'Explore course structure before paying for enrollment.',
  },
];

/* ---------------- About mission ---------------- */

export const ABOUT_MISSION = {
  kicker: 'About',
  title: 'The cognitive architecture behind UPSC preparation',
  line: 'Most preparation platforms give you content. We give you the cognitive architecture to use that content under pressure, in uncertainty, when four options all look correct.',
} as const;

/* ---------------- How we work (About page) ---------------- */

export const HOW_WE_WORK = {
  intro:
    'Veda Vedya organizes preparation into clear, sequenced learning pathways. Every course, module, and learning unit is structured with a purpose — not to cover the syllabus, but to build the judgment the exam actually demands.',
  body: 'Students access enrolled courses from their dashboard, move through guided learning sequences, track their progress, and know exactly where they are and what to study next. Content is published and managed by the institute. The learning experience is professional, distraction-free, and built for serious aspirants.',
  focus:
    'Our focus is simple: structured content, accountable progress, and a preparation experience that respects both your time and your intelligence.',
} as const;

/* ---------------- Learning approach (4 steps) ---------------- */

export const LEARNING_APPROACH: Array<{ n: string; title: string; line: string }> = [
  {
    n: '01',
    title: 'Browse published courses',
    line: 'View programs published by the institute. Each course lists its modules and lessons as they are made available.',
  },
  {
    n: '02',
    title: 'Work through modules',
    line: 'Open a course and follow its modules in order. Lesson content is delivered through the platform as your mentors publish it.',
  },
  {
    n: '03',
    title: 'Access lessons',
    line: 'Free lessons are open for preview. Enrolled students unlock paid lessons within their registered courses.',
  },
  {
    n: '04',
    title: 'Use your dashboard',
    line: 'Signed-in students see enrolled courses in the dashboard and can return to learning from there.',
  },
];
