import {
  BookOpenCheck,
  Compass,
  Landmark,
  ShieldCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/* ---------------- Brand identity (client-supplied corporate details) ---------------- */

export const BRAND = {
  shortName: 'HIAS',
  name: 'Hyderabad IAS Academy',
  legalName: 'Hyderabad IAS Academy',
  established: 2022,
  establishedNote: '2022',
  crestMotto: 'Institute for Civil Aspirants',
  tagline: 'Your Pathway to Civil Services Success — UPSC · TSPSC · APPSC',
  mission:
    'Preparing UPSC CSE, TSPSC and APPSC aspirants from S.R. Nagar, Hyderabad since 2022 — expert faculty, comprehensive courses and proven success strategies.',
  city: 'Hyderabad',
  state: 'Telangana',
  /** Primary admission helpline: call & WhatsApp. */
  phone: '+91 79813 09298',
  phoneAlt: '+91 62816 89130',
  email: 'support@hiasacademy.com',
  whatsapp: 'https://wa.me/917981309298',
  whatsappNumber: '917981309298',
  hours: '9:00 AM – 7:00 PM, Monday to Saturday',
  rating: { score: '5.0', outOf: '5', count: '200+' },
  /** Main campus details (footer + contact default). */
  addressLine1: '1st Floor, Surviba Towers, 247/3RT, Near Umesh Chandra Statue,',
  addressLine2: 'Bapu Nagar, Sanjeeva Reddy Nagar (S.R. Nagar),',
  addressLine3: 'Hyderabad, Telangana 500038',
  landmark:
    'Surviba Towers at the Umesh Chandra Statue junction, about 60 metres from S.R. Nagar metro station — with a second campus at Knowledge Park, Hyderabad.',
  social: {
    instagram: 'https://www.instagram.com/hyderabadias',
    instagramLabel: 'Hyderabad IAS Academy on Instagram',
    facebook: 'https://www.facebook.com/p/Hyderabad-IAS-Academy-61578213877649',
    facebookLabel: 'Hyderabad IAS Academy on Facebook',
  },
  app: {
    name: 'Hyderabad IAS Academy app',
    storeUrl: 'https://play.google.com/store/search?q=Hyderabad%20IAS%20Academy&c=apps',
    blurb: 'Live and recorded classes, tests and notes for online and hybrid students.',
  },
  /** Campuses as supplied by the academy. */
  campuses: [
    {
      id: 'sr-nagar',
      name: 'S.R. Nagar Campus',
      role: 'Primary campus & admissions',
      addressLine1: '1st Floor, Surviba Towers, 247/3RT, Near Umesh Chandra Statue,',
      addressLine2: 'Bapu Nagar, Sanjeeva Reddy Nagar (S.R. Nagar),',
      addressLine3: 'Hyderabad, Telangana 500038',
      phone: '+91 79813 09298',
      phoneNote: 'Call & WhatsApp (primary admissions)',
      mapQuery: 'Hyderabad IAS Academy, Surviba Towers, SR Nagar, Hyderabad, Telangana 500038',
    },
    {
      id: 'knowledge-park',
      name: 'Knowledge Park Campus',
      role: 'Knowledge Park · Hyderabad',
      addressLine1: 'Knowledge Park,',
      addressLine2: 'Hyderabad, Telangana 500081',
      addressLine3: '',
      phone: '+91 99887 76655',
      phoneNote: 'Knowledge Park helpline',
      mapQuery: 'Knowledge Park, Hyderabad, Telangana 500081',
    },
  ] as Array<{
    id: string;
    name: string;
    role: string;
    addressLine1: string;
    addressLine2: string;
    addressLine3: string;
    phone: string;
    phoneNote: string;
    mapQuery: string;
  }>,
} as const;

/* ---------------- Learn pillars (the Hyderabad IAS teaching order) ---------------- */

export const LEARN_PILLARS: Array<{ title: string; line: string; icon: LucideIcon }> = [
  {
    title: 'UPSC CSE, end to end',
    line:
      'Prelims and Mains taught as one integrated syllabus, then carried into the interview — GS, CSAT and answer writing on a single timetable instead of two competing ones.',
    icon: Compass,
  },
  {
    title: 'State services, Telugu-friendly',
    line:
      'Dedicated TSPSC Group 1 and APPSC batches run alongside civil services, taught in English and Telugu so the language never decides who keeps up.',
    icon: Landmark,
  },
  {
    title: 'Tested like the real exam',
    line:
      'A full test series with evaluated answer writing, mock interviews on real panels, and 1,500+ recorded sessions to revise or recover a missed class.',
    icon: BookOpenCheck,
  },
  {
    title: 'Start with a free week',
    line:
      'Attend demo classes for a week — online or offline — without paying a rupee, and see the teaching before you commit to a batch.',
    icon: ShieldCheck,
  },
];

/* ---------------- Why choose us (client-supplied value props) ---------------- */

export const WHY_CHOOSE: string[] = [
  'Teaching led by Rohith Sir, whose UPSC classroom experience spans more than a decade',
  'One week of free demo classes — attend online or offline without paying a rupee',
  'Integrated Prelims + Mains strategy, so the two stages are one syllabus, not two',
  'Dedicated TSPSC and APPSC state-services batches alongside UPSC CSE',
  'Bilingual classroom — instruction and material in English and Telugu',
  'Small interactive batches capped near 35–40 students so doubts actually get answered',
  'Complete test series with evaluated answer writing and mock interview panels',
  '1,500+ recorded video sessions for revision and missed-class coverage',
  'Hostel assistance for residential aspirants, and S.R. Nagar metro barely a minute away',
  'Rated 5.0 by more than 200 students on Justdial',
];

/* ---------------- Audiences (client-supplied segments + exams) ---------------- */

export const AUDIENCES: string[] = [
  'UPSC CSE aspirants — IAS | IPS | IFS',
  'TSPSC Group 1 aspirants',
  'APPSC Group 1 & 2 aspirants',
  'Other State PSC candidates',
  'Working aspirants on hybrid slots',
  'College students on weekend tracks',
  'Residential aspirants seeking hostel support',
  'Repeaters focused on test series',
];

/* ---------------- Voices from the classroom (enrolled aspirants) ---------------- */

export interface Testimonial {
  name: string;
  service: string;
  initials: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'A. Reddy',
    service: 'UPSC CSE · Classroom batch',
    initials: 'AR',
    quote:
      'The free demo week convinced me before I paid anything. Rohith Sir teaches Prelims and Mains as one connected strategy — the answer-writing drills did the rest.',
  },
  {
    name: 'S. Sharma',
    service: 'TSPSC Group 1 · Regular batch',
    initials: 'SS',
    quote:
      'The TSPSC batch is state-specific, not a recycled UPSC notes file. Telugu-medium explanations made Paper-II far less intimidating than self-study ever was.',
  },
  {
    name: 'K. Vaishnavi',
    service: 'UPSC CSE · Hybrid batch',
    initials: 'KV',
    quote:
      'I attend offline when I can and use the app when I cannot. The recorded sessions mean a missed class is never a missed topic — revision actually stays on schedule.',
  },
  {
    name: 'M. Anand',
    service: 'Mock Interview · Interview panel',
    initials: 'MA',
    quote:
      'The mock interview panels pushed me well past the rehearsed-answer stage. Feedback on my DAF alone reshaped how I prepared for the real board.',
  },
  {
    name: 'P. Naik',
    service: 'APPSC · Weekend batch',
    initials: 'PN',
    quote:
      'Batches capped near forty is not a slogan here — the faculty know my name and my weak papers. The S.R. Nagar metro walk makes evening classes effortless.',
  },
  {
    name: 'R. Yadav',
    service: 'Residential aspirant · Hostel track',
    initials: 'RY',
    quote:
      'With hostel assistance sorted in the first week, my day is only study and tests. The test-series evaluation cycle keeps my mains answer writing honest.',
  },
];

/* ---------------- FAQs (programmes and facilities as supplied by the academy) ---------------- */

export const FAQS: Array<{ q: string; a: string }> = [
  {
    q: 'Which courses does Hyderabad IAS Academy offer?',
    a: 'UPSC CSE (Prelims + Mains, carried into interview guidance), TSPSC Group 1, APPSC Group 1 & 2, and batches for other State PSC examinations — with a full test series, evaluated answer writing and mock interview panels.',
  },
  {
    q: 'Where are the campuses located?',
    a: 'Two campuses in Hyderabad: the S.R. Nagar Campus on the 1st Floor of Surviba Towers, 247/3RT, near Umesh Chandra Statue, Bapu Nagar, Sanjeeva Reddy Nagar (Telangana 500038) — about 60 metres from S.R. Nagar metro — and the Knowledge Park Campus in Hyderabad (Telangana 500081).',
  },
  {
    q: 'What are the academy timings?',
    a: 'The academy operates 9:00 AM to 7:00 PM, Monday to Saturday. Batch-wise timetables are shared at the time of admission, with slots that suit college students and working aspirants.',
  },
  {
    q: 'Is there a free demo?',
    a: 'Yes. One week of free demo classes, attended online or offline without paying anything. Sit through real teaching — not an orientation — before you decide on a batch.',
  },
  {
    q: 'What are the fees?',
    a: 'As listed for the regular 6-month programmes: UPSC CSE (Prelims + Mains) at ₹60,000 and TSPSC Group 1 at ₹25,000. The academy positions itself among the most affordable quality options in Hyderabad — the admissions desk confirms the current schedule for every programme.',
  },
  {
    q: 'Is there an app for online learning?',
    a: 'Yes. The Hyderabad IAS Academy app on Google Play carries live and recorded classes, digital tests and notes, so online and hybrid students revise from the same material bank as the classroom.',
  },
  {
    q: 'How does testing and mentoring work?',
    a: 'A complete test series with evaluated answer writing runs through every programme, ending in mock interviews on real panels. Feedback feeds directly into mentoring, and 1,500+ recorded sessions cover revision and missed classes.',
  },
  {
    q: 'Who teaches here?',
    a: 'Classes are led by Rohith Sir, whose UPSC classroom experience spans more than ten years, supported by an expert faculty team across GS, CSAT and state-services subjects.',
  },
  {
    q: 'Is hostel or residential support available?',
    a: 'Yes — hostel assistance is arranged for residential aspirants, so outstation students can settle in and build their day around study and tests alone.',
  },
  {
    q: 'How do I enrol?',
    a: 'Call or WhatsApp +91 79813 09298, or walk into the S.R. Nagar Campus between 9 AM and 7 PM, Monday to Saturday. Start with the free demo week; the admissions desk maps your batch plan the same day.',
  },
];

/* ---------------- Leadership / mentorship ---------------- */

/**
 * Leadership framework as published by the academy: classes led by
 * Rohith Sir (10+ years of UPSC classroom experience) with an expert
 * faculty team, mock interview panels and app-backed preparation.
 */
export const LEADERSHIP = {
  heading: 'Key leadership & mentors',
  title: 'Led by Rohith Sir, backed by an expert faculty team',
  role: 'Key leadership & mentors',
  academy: 'Hyderabad IAS Academy',
  monogram: 'HI',
  signatureLine: 'Institute for Civil Aspirants — IAS | IPS | IFS',
  /** Mentorship features, each traced to the academy's programme sheet. */
  method: [
    'Rohith Sir leads the UPSC CSE programme with 10+ years of classroom experience',
    'An expert faculty team handles GS, CSAT and state-services subjects',
    'Bilingual teaching — English and Telugu — across batches',
    'Small interactive batches capped near 35–40 students',
    'Mock interviews conducted on real panels with DAF-based feedback',
    '1,500+ recorded video sessions for revision and missed-class coverage',
  ],
  tribute: 'Institute for Civil Aspirants — IAS | IPS | IFS.',
  tributeBy: 'The Hyderabad IAS Academy motto',
  sourceNote:
    'Leadership, programmes and facilities as published by Hyderabad IAS Academy, S.R. Nagar, Hyderabad. Batch allotments and the current fee schedule are shared at the admissions desk.',
} as const;

export const ABOUT_FEATURES: string[] = [
  'Classrooms about 60 metres from S.R. Nagar metro station',
  'Hybrid learning on the Hyderabad IAS Academy app — live and recorded classes',
  'Full test series with evaluated answer writing',
  'Mock interview panels with DAF-based feedback',
  '1,500+ recorded video sessions for revision',
  'Hostel assistance for residential aspirants',
];
