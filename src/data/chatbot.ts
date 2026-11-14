import { BRAND } from './site';

/* ---------------- Local intent bank (zero network calls) ---------------- */

export interface ChatIntent {
  id: string;
  patterns: string[];
  answer: string;
  action?: 'whatsapp';
}

export const CHAT_STARTERS: string[] = [
  'Courses offered',
  'Fee structure',
  'Free demo week',
  'Campus locations',
  'TSPSC Group 1',
  'Talk to admissions',
];

const PRIMARY_CAMPUS = BRAND.campuses[0];
const SECOND_CAMPUS = BRAND.campuses[1];

/**
 * Joins a campus's address lines from BRAND, dropping any third-party
 * institute landmark so the assistant never names another coaching brand.
 */
function campusAddress(campus: (typeof BRAND.campuses)[number]): string {
  return [campus.addressLine1, campus.addressLine2, campus.addressLine3]
    .filter((line) => line.length > 0)
    .join(' ')
    .replace(/Near [^,]*,\s*/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

const CHAT_INTENTS: Array<ChatIntent> = [
  {
    id: 'greeting',
    patterns: [
      'hello',
      'hi',
      'hii',
      'hey',
      'namaste',
      'namaskar',
      'greetings',
      'good morning',
      'good afternoon',
      'good evening',
      'who are you',
      'what are you',
    ],
    answer: `Namaste, and welcome to ${BRAND.name}! Ask me about courses, fees, the free demo week, campuses, batch timings, the academy app, test series or mock interviews — every answer comes from the academy's own published information, right here on your device. For anything personal to your preparation, our admissions desk is one message away on WhatsApp.`,
  },
  {
    id: 'courses',
    patterns: [
      'courses offered',
      'course',
      'courses',
      'programme',
      'programmes',
      'program',
      'programs',
      'what do you offer',
      'what do you teach',
      'which exams',
      'exams covered',
      'classes offered',
    ],
    answer: `${BRAND.name} prepares you for the full civil-services arc: UPSC CSE (Prelims + Mains carried into interview guidance), TSPSC Group 1, APPSC Group 1 & 2, and other State PSC examinations — plus a complete test series, evaluated answer writing and DAF-based mock interviews. Start with the one-week free demo, online or offline. Ask about any programme by name and I will brief you on it.`,
  },
  {
    id: 'fees',
    patterns: [
      'fee structure',
      'fees structure',
      'fee',
      'fees',
      'price',
      'prices',
      'cost',
      'costs',
      'how much',
      'payment',
      'instalment',
      'installment',
      'discount',
      'scholarship',
    ],
    answer: `As listed for the regular 6-month programmes: UPSC CSE (Prelims + Mains) is ₹60,000 and TSPSC Group 1 is ₹25,000 — the academy is known for keeping quality coaching among the most affordable in Hyderabad. APPSC, test series and interview guidance are quoted at the desk. Call ${BRAND.phone} (${BRAND.hours}) or ask on WhatsApp for the current schedule of your programme.`,
    action: 'whatsapp',
  },
  {
    id: 'demo',
    patterns: [
      'free demo',
      'demo class',
      'demo classes',
      'free week',
      'free trial',
      'trial class',
      'demo',
      'sample class',
      'attend a class',
    ],
    answer: `Every aspirant gets one week of free demo classes — online or offline, without paying a rupee. These are real sessions with ${BRAND.name}'s faculty, not an orientation slideshow, so you can judge the teaching before you enrol. The admissions desk books your demo seat fastest on WhatsApp.`,
    action: 'whatsapp',
  },
  {
    id: 'campuses',
    patterns: [
      'campus locations',
      'campus',
      'campuses',
      'location',
      'locations',
      'where are you',
      'where is the academy',
      'address',
      'addresses',
      'branch',
      'branches',
      'how to reach',
      'directions',
      'sr nagar',
      's.r. nagar',
      'surviba towers',
      'umesh chandra',
      'knowledge park',
      'metro',
    ],
    answer: `We teach at two campuses in ${BRAND.city}. The ${PRIMARY_CAMPUS.name} (${PRIMARY_CAMPUS.role}) is at ${campusAddress(PRIMARY_CAMPUS)} — about 60 metres from S.R. Nagar metro station — with helpline ${PRIMARY_CAMPUS.phone}. The ${SECOND_CAMPUS.name} runs from ${campusAddress(SECOND_CAMPUS)}, helpline ${SECOND_CAMPUS.phone}. Ask me for directions and the desk will guide you.`,
  },
  {
    id: 'timings',
    patterns: [
      'batch timings',
      'class timings',
      'timing',
      'timings',
      'class time',
      'hours',
      'opening hours',
      'open',
      'opens',
      'what time',
      'schedule',
      'when are classes',
      'closed',
      'sunday',
    ],
    answer: `The academy operates ${BRAND.hours}. Batch-wise timetables are shared at the time of admission, with slots planned so college students and working aspirants both find a workable rhythm. The admissions desk can confirm the current batch calendar that fits your routine.`,
  },
  {
    id: 'contact',
    patterns: [
      'contact number',
      'phone number',
      'mobile number',
      'whatsapp number',
      'contact',
      'phone',
      'number',
      'call',
      'mobile',
      'whatsapp',
      'email',
      'helpline',
    ],
    answer: `Our primary admissions line is ${BRAND.phone} — it doubles as our WhatsApp number, answered ${BRAND.hours}. You can also reach the Knowledge Park helpline at ${SECOND_CAMPUS.phone} or write to ${BRAND.email}. Walk-ins are welcome at either campus — ask me for the campus locations if you need directions.`,
  },
  {
    id: 'admission',
    patterns: [
      'talk to admissions',
      'admission process',
      'take admission',
      'how to join',
      'new batch',
      'admission',
      'admissions',
      'enrol',
      'enroll',
      'enrolment',
      'enrollment',
      'join',
      'register',
      'registration',
      'apply',
      'seat',
      'seats',
    ],
    answer: `Admissions are open across all programmes, and the desk maps your batch plan the same day you visit. Call ${BRAND.phone} or drop in at the ${PRIMARY_CAMPUS.name} (${PRIMARY_CAMPUS.role}) — the free demo week is the easiest way to start. Our team replies fastest on WhatsApp.`,
    action: 'whatsapp',
  },
  {
    id: 'upsc',
    patterns: [
      'upsc cse',
      'civil services exam',
      'ias officer',
      'ips officer',
      'ifs',
      'civil service',
      'civil services',
      'upsc exam',
      'upsc',
      'cse',
      'ias',
      'ips',
      'prelims',
      'mains',
      'optional',
      'csat',
    ],
    answer: `UPSC CSE — the examination for the IAS, IPS and IFS — is our flagship programme, taught as one integrated arc: Prelims and Mains on a single strategy, then interview guidance with DAF-based mock panels. Rohith Sir leads the teaching with more than ten years of classroom experience, backed by a full test series with evaluated answer writing. Prepare offline at our ${BRAND.city} campuses or online through the ${BRAND.app.name}.`,
  },
  {
    id: 'tspsc',
    patterns: [
      'tspsc',
      'telangana',
      'group 1',
      'group one',
      'group i',
      'state services',
      'state pcs',
      'tsp',
    ],
    answer: `TSPSC Group 1 runs as a dedicated Telangana state-services batch — the syllabus mapped paper by paper, with state-specific current affairs and Telugu-medium explanations alongside English. As listed, the regular 6-month programme is ₹25,000, taught with the same test-series and evaluation discipline as the UPSC track. Offline batches run at the ${PRIMARY_CAMPUS.name}, with online support on the ${BRAND.app.name}.`,
  },
  {
    id: 'appsc-state',
    patterns: [
      'appsc',
      'andhra',
      'group 2',
      'other states',
      'state psc',
      'psc exams',
      'kerala psc',
      'karnataka psc',
      'mppsc',
      'bpsc',
      'uppsc',
    ],
    answer: `APPSC Group 1 & 2 run as dedicated Andhra Pradesh batches, and other State PSC examinations are prepared with syllabus-mapped classes for your state — hybrid slots included for working aspirants. Every batch uses the same integrated discipline: structured coverage, app-based digital tests and periodic performance evaluations. Tell me which state you are targeting and the admissions desk will map the current batch for you.`,
  },
  {
    id: 'app',
    patterns: [
      'online classes',
      'mobile app',
      'google play',
      'play store',
      'playstore',
      'digital tests',
      'study material',
      'online batch',
      'app',
      'apps',
      'online',
      'digital',
      'notes',
      'recorded',
      'hybrid',
    ],
    answer: `The ${BRAND.app.name} on Google Play carries live and recorded classes, digital tests and notes, so online and hybrid students revise from the same material bank as the classroom. With 1,500+ recorded sessions, a missed class is never a missed topic. Search for ${BRAND.app.name} on the Play Store, or ask our desk for the direct install link on WhatsApp.`,
  },
  {
    id: 'tests',
    patterns: [
      'mock test',
      'mock tests',
      'practice test',
      'practice tests',
      'test series',
      'answer writing',
      'mock',
      'mocks',
      'test',
      'tests',
      'evaluation',
      'evaluations',
      'mock interview',
      'interview guidance',
    ],
    answer: `Testing is continuous at the academy: a complete test series runs through every programme, with evaluated mains copies and written feedback, and mock interviews conducted on real panels with DAF-based analysis. Digital tests on the ${BRAND.app.name} keep daily practice running between classroom mocks, and the feedback feeds straight into your mentoring plan.`,
  },
  {
    id: 'mentoring',
    patterns: [
      'doubt clearing',
      'one on one',
      'personal attention',
      'mentoring',
      'mentorship',
      'mentor',
      'doubt',
      'doubts',
      'guidance',
      'small batch',
      'batch size',
    ],
    answer: `Batches are deliberately capped near 35–40 students, so the faculty know your name and your weak papers — doubts get answered in class, not queued. Mentors read your test-series evaluations and adjust the plan, whether that means more answer-writing practice, a lighter revision load or a strategy reset. It is the same discipline that has guided ${BRAND.city} aspirants since ${BRAND.established}.`,
  },
  {
    id: 'facilities',
    patterns: [
      'hostel',
      'residential',
      'study environment',
      'metro station',
      'facilities',
      'infrastructure',
      'amenities',
      'facility',
      'classroom',
      'classrooms',
      'stay',
      'accommodation',
      'outstation',
    ],
    answer: `The ${PRIMARY_CAMPUS.name} sits in Surviba Towers, about 60 metres from S.R. Nagar metro station, and hostel assistance is arranged near campus for residential aspirants — outstation students settle in during the first week and build the day around study, tests and mentoring. ${SECOND_CAMPUS.name} extends the same teaching to Knowledge Park.`,
  },
  {
    id: 'rating',
    patterns: [
      'google review',
      'google reviews',
      'justdial',
      'star rating',
      'is it good',
      'rating',
      'ratings',
      'review',
      'reviews',
      'feedback',
      'ranked',
      'stars',
      'reputation',
    ],
    answer: `${BRAND.name} is rated ${BRAND.rating.score} out of ${BRAND.rating.outOf} by more than ${BRAND.rating.count} students on Justdial. Teaching since ${BRAND.establishedNote} from ${BRAND.city}, the academy pairs Rohith Sir's decade of UPSC classroom experience with app-backed preparation and a continuous test cycle. You are welcome to sit the free demo week and see a batch before you decide.`,
  },
  {
    id: 'faculty',
    patterns: [
      'who manages',
      'who runs',
      'who teaches',
      'rohith',
      'rohith sir',
      'teaching staff',
      'faculty',
      'teacher',
      'teachers',
      'leadership',
      'director',
      'management',
      'founder',
      'staff',
      'team',
    ],
    answer: `Classes are led by Rohith Sir, whose UPSC classroom experience spans more than ten years, supported by an expert faculty team across GS, CSAT and state-services subjects. Mock interviews run on real panels with DAF-based feedback. The academy runs ${BRAND.hours}, so you can meet the team at the S.R. Nagar campus on any working day.`,
  },
];

const MATCH_THRESHOLD = 1;
const PHRASE_WEIGHT = 4;
const LONG_WORD_WEIGHT = 2;

/** Lowercase, strip punctuation (keeping `&`), collapse whitespace. */
function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9&\s.]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Deterministic local matcher — no network, no APIs.
 * Phrase hits weigh most; longer single keywords weigh more than short ones;
 * the best-scoring intent above a small threshold wins (ties go to the
 * earlier intent in the bank).
 */
export function matchIntent(input: string): ChatIntent | null {
  const text = normalize(input);
  if (!text) return null;
  const padded = ` ${text} `;

  let best: ChatIntent | null = null;
  let bestScore = 0;

  for (const intent of CHAT_INTENTS) {
    let score = 0;
    for (const pattern of intent.patterns) {
      if (!padded.includes(` ${pattern} `)) continue;
      score += pattern.includes(' ')
        ? PHRASE_WEIGHT
        : pattern.length >= 6
          ? LONG_WORD_WEIGHT
          : 1;
    }
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }

  return bestScore >= MATCH_THRESHOLD ? best : null;
}
