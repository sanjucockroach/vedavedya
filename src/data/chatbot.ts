import { BRAND, FOUNDER } from './site';
import { COURSES, courseById, inr } from './courses';

export const MENTOR_NAME = 'Veda Vedya Mentor';

export const CHAT_STARTERS = [
  'What is Veda Vedya?',
  'Show me the courses',
  'Open the 3D Atlas',
  'What is the free kit?',
  'Fees and offers',
  'The five-layer method',
  'Who is the founder?',
];

export const WELCOME = `Namaste! I am the ${BRAND.displayName} mentor. Ask me about courses, the free kit, the five-layer method, daily news analysis, the thought archive or dhātu — every answer comes from the platform's own published information. For enrollment, our desk replies fastest on WhatsApp.`;

export const FALLBACK_TEXT = `I answer from the platform's own published information — courses, fees, the free kit, the method, and daily learning. For enrollment or account help, our team replies fastest on WhatsApp.`;

export interface Intent {
  id: string;
  patterns: string[];
  answer: string;
  action?: 'whatsapp' | 'courses' | 'demo' | 'dna' | 'thought' | 'dhatu' | 'atlas';
}

const FREE_KIT = courseById('free-kit');

export const INTENTS: Intent[] = [
  {
    id: 'greeting',
    patterns: ['hello', 'hi', 'hey', 'namaste', 'good morning', 'good evening'],
    answer: `Namaste! Ask me about programmes, fees, the free kit, the five-layer method, daily news analysis or the dhātu archive. I answer from ${BRAND.displayName}'s published information only.`,
  },
  {
    id: 'what-is',
    patterns: [
      'what is veda vedya',
      'about the platform',
      'about veda vedya',
      'who are you',
      'what does veda vedya do',
    ],
    answer: `${BRAND.name} — ${BRAND.motto} — is an UPSC CSE preparation platform built on administrative thinking, not memorisation. ${BRAND.tagline}. It trains judgment under uncertainty: trap recognition, elimination pathways and decision audit — the mind UPSC actually searches for.`,
  },
  {
    id: 'founder',
    patterns: ['founder', 'who founded', 'sandeep', 'kumar', 'doctor', 'dr'],
    answer: `${FOUNDER.name} — ${FOUNDER.role}. ${FOUNDER.credentials}. Clinical medicine and civil services preparation share a core demand: judgment with incomplete information. ${FOUNDER.approach}`,
  },
  {
    id: 'method',
    patterns: ['method', 'approach', 'layers', 'five layer', 'framework', 'how do you teach', 'cognitive'],
    answer: `The five-layer framework: (1) Conceptual Foundation — root logic of concepts; (2) Administrative Application — ASU-based reasoning across subjects; (3) Simulation & Scenario Training — real administrative situations; (4) Conversion & Assessment Engine — measuring knowledge-to-marks conversion; (5) Trap Architecture & Decision Audit — so mistakes become teachable events. We don't just teach subjects; we build decision-making architecture.`,
  },
  {
    id: 'courses',
    patterns: ['course', 'courses', 'programme', 'program', 'programs', 'catalogue', 'what can i study', 'list of courses'],
    answer: `Eight published programmes: Vedya-Self Study Ecosystem (${inr(15999)}), Rudvedam-Complete GS (${inr(34999)}), Mains Mind (${inr(9999)}), Uncertainty Training for Prelims 2027 — interactive units only (${inr(4560)}) or with video classes (${inr(8860)}), Anthropology Notes (${inr(2360)}), Prelims Test Series (${inr(1999)}) — and the Free Kit, which costs nothing. Ask me about any one by name.`,
    action: 'courses',
  },
  {
    id: 'fees',
    patterns: ['fee', 'fees', 'price', 'cost', 'how much', 'discount', 'offer', 'cheapest'],
    answer: `Published prices: Rudvedam-Complete GS ${inr(34999)} (listed ${inr(74999)}), Vedya-Self Study Ecosystem ${inr(15999)} (listed ${inr(34999)}, later ${inr(19999)}), Mains Mind ${inr(9999)}, Uncertainty Training units-only ${inr(4560)} / with videos ${inr(8860)} (later ${inr(9999)}), Anthropology Notes ${inr(2360)}, Prelims Test Series ${inr(1999)}. The Free Kit is free for life.`,
  },
  {
    id: 'free-kit',
    patterns: ['free kit', 'free', 'demo', 'trial', 'depth demonstration', 'free course', 'preview'],
    answer: `${FREE_KIT ? FREE_KIT.blurb : ''} It carries lifetime free access — the easiest way to experience the method before any enrolment.`,
    action: 'demo',
  },
  {
    id: 'rudvedam',
    patterns: ['rudvedam', 'complete gs', 'flagship', 'main course', 'full course'],
    answer: `Rudvedam-Complete GS — the flagship. Layer 1 GS Foundation with video classes, Layer 2 Cognitive Development Training, Layer 3 ASU, Layer 6 Mains Test Series. ${inr(34999)} (listed ${inr(74999)}), access valid 1 year. It is the complete architecture: knowledge, cognitive training and assessment in one sequence.`,
    action: 'courses',
  },
  {
    id: 'mains-mind',
    patterns: ['mains mind', 'mains', 'answer writing', 'ethics', 'essay'],
    answer: `Mains Mind — Cognitive Intelligence Exercises, Administration Simulation Units, the Mains Test Series, and Ethics and Essay. ${inr(9999)} (listed ${inr(19999)}), access 1 year. It trains the judgment side of Mains: structure, direction and decisions the examiner rewards.`,
    action: 'courses',
  },
  {
    id: 'uncertainty-training',
    patterns: ['uncertainty', 'prelims 2027', 'uncertainty training', 'prelims course'],
    answer: `Uncertainty Training for Prelims 2027 runs in two editions: interactive learning units only at ${inr(4560)} (listed ${inr(19999)}), and with video classes at ${inr(8860)}. Both cover Prelims GS syllabus, CSAT, the Prelims test series and current affairs. Video classes are excluded from the units-only edition.`,
    action: 'courses',
  },
  {
    id: 'anthropology',
    patterns: ['anthropology', 'optional'],
    answer: `Anthropology Notes — the UPSC Optional. Complete notes with interactive learning, at ${inr(2360)} (listed ${inr(4780)}, special offer) with lifetime access. Recommended for aspirants who have chosen or are considering Anthropology.`,
    action: 'courses',
  },
  {
    id: 'test-series',
    patterns: ['test series', 'tests', 'mock', 'prelims test'],
    answer: `The Prelims Test Series is ${inr(1999)} (listed ${inr(3999)}), access 1 year — full-length tests with trap-pattern analysis and a decision audit after every test, so mistakes become teachable events. It is also included inside the larger programmes.`,
    action: 'courses',
  },
  {
    id: 'dna',
    patterns: ['daily news', 'news analysis', 'current affairs', 'dna', 'decode the day', 'today news', 'the hindu', 'editorial'],
    answer: `Decode the Day — Daily News Analysis. Every story from the day's paper, mapped to the part of the state that acted, with GS facts, editorial analysis and a Prelims Parikshana to test yourself. It lives in the Daily News Analysis section.`,
    action: 'dna',
  },
  {
    id: 'thought',
    patterns: ['thought of the day', 'thought', 'daily idea', 'totd'],
    answer: `Thought of the Day — one disciplined idea each day, to train how you think when options look equally plausible. The archive holds 90+ editions, free to browse by date or search.`,
    action: 'thought',
  },
  {
    id: 'dhatu',
    patterns: ['dhatu', 'dhātu', 'sanskrit', 'root', 'roots', 'word origin'],
    answer: `Dhātu of the Week — three Sanskrit dhātu each week, so meaning is built from the root, not guessed from the surface under exam pressure. Themes rotate across polity, economy, ethics, history, S&T, IR, society, geography and governance.`,
    action: 'dhatu',
  },
  {
    id: 'atlas',
    patterns: ['atlas', '3d', 'globe', 'map quiz', 'ai map', 'geo', 'geography map', 'interactive map', 'location on map'],
    answer: `The 3D Atlas — a fully interactive globe with 168 exam-relevant locations across 8 layers: places in news, rivers, mountain ranges, straits, ports, dams, UNESCO heritage and ecology sites. Every entry carries its news context and exam facts, and the AI Map Quiz asks you to answer by clicking the globe itself.`,
    action: 'atlas',
  },
  {
    id: 'enrollment',
    patterns: ['enroll', 'enrol', 'admission', 'join', 'sign up', 'register', 'buy', 'purchase', 'payment'],
    answer: `Enrollment is institute-managed: create your account, and an administrator enrolls you after registration. Add programmes to your enrolment list here and send it to our desk on WhatsApp — or write to ${BRAND.email}. The free kit needs no payment at all.`,
    action: 'whatsapp',
  },
  {
    id: 'account',
    patterns: ['login', 'account', 'dashboard', 'password', 'sign in'],
    answer: `Accounts are institute-managed. Enrolled students see My Learning on the dashboard, free previews open without enrollment, and locked units unlock once an administrator completes your enrollment. For access trouble, contact the desk — never share your password with anyone.`,
  },
  {
    id: 'contact',
    patterns: ['contact', 'email', 'phone', 'whatsapp', 'support', 'help', 'talk to', 'number'],
    answer: `Email ${BRAND.email} or ${BRAND.supportEmail}; WhatsApp ${BRAND.phone}. Support hours: ${BRAND.hours}. Email is the preferred mode for detailed queries.`,
    action: 'whatsapp',
  },
  {
    id: 'upsc',
    patterns: ['upsc', 'cse', 'civil services', 'ias', 'ips', 'exam', 'syllabus'],
    answer: `UPSC CSE is the examination Veda Vedya is built for: Prelims (GS Paper I + CSAT) and Mains (Essay, GS I–IV) with one optional. The syllabus browser maps every paper and subject, and the platform trains the judgment layer the exam actually tests.`,
    action: 'courses',
  },
];

export function matchIntent(input: string): Intent | null {
  const q = input.toLowerCase().trim();
  if (!q) return null;
  for (const intent of INTENTS) {
    for (const p of intent.patterns) {
      if (q.includes(p)) return intent;
    }
  }
  // course-name direct match
  const course = COURSES.find((c) => q.includes(c.name.toLowerCase().split('—')[0].trim()) && c.name.length > 4);
  if (course) {
    return {
      id: `course-${course.id}`,
      patterns: [],
      answer: `${course.name} — ${course.blurb} ${course.originalPrice ? `Listed ${inr(course.originalPrice)}, now ${inr(course.price)}.` : course.price === 0 ? 'Free, lifetime access.' : `${inr(course.price)}.`} ${course.access}.`,
      action: 'courses',
    };
  }
  return null;
}
