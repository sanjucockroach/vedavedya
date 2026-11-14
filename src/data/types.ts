// Shared data contracts for the Hyderabad IAS Academy platform.
// All data agents MUST follow these exact shapes.

export type GeoLayerId =
  | 'places'
  | 'rivers'
  | 'mountains'
  | 'straits'
  | 'ports'
  | 'dams'
  | 'unesco'
  | 'ecology';

export interface GeoLayerMeta {
  id: GeoLayerId;
  label: string;
  short: string;
  color: string; // hex used for globe dots/lines
  description: string;
  syllabus: string;
}

export interface GeoBase {
  id: string; // kebab-case, stable
  name: string;
  layer: GeoLayerId;
  country?: string;
  region?: string; // state/sea/continent context
  whyInNews: string; // 1-2 sentences, exam-relevant, why it is in news 2025-26
  examFacts: string[]; // 3-5 crisp facts (numbers, treaties, tributaries, years)
  syllabusTags: string[]; // e.g. "Prelims", "GS1 Geography", "GS2 IR", "GS3 Environment"
  sourceHint?: string; // e.g. "PIB", "The Hindu", "Survey of India"
}

/** A point location on the globe. */
export interface GeoPoint extends GeoBase {
  layer: Exclude<GeoLayerId, 'rivers'>;
  lat: number; // decimal degrees, south negative
  lng: number; // decimal degrees, west negative
  /** Optional real-world footprint radius in km, for nicer visuals */
  sizeKm?: number;
}

/** A river rendered as a polyline through [lat, lng] vertices, source -> mouth. */
export interface GeoRiver extends GeoBase {
  layer: 'rivers';
  path: Array<[number, number]>; // 8-20 vertices, ordered source to mouth
  lengthKm?: number;
  origin?: string;
  outfall?: string;
}

/** Union used by the globe. */
export type GeoEntry = GeoPoint | GeoRiver;

export function isRiver(entry: GeoEntry): entry is GeoRiver {
  return entry.layer === 'rivers';
}

/* ---------------- Current affairs contracts ---------------- */

export type CaCategory =
  | 'Polity & Governance'
  | 'Economy'
  | 'International Relations'
  | 'Environment'
  | 'Science & Tech'
  | 'Defence & Security'
  | 'Society & Culture'
  | 'Agriculture';

export interface CaPracticeQuestion {
  /** "prelims" = objective MCQ, "mains" = descriptive question */
  kind: 'prelims' | 'mains';
  question: string;
  /** MCQ options (prelims only) */
  options?: string[];
  /** index of correct option (prelims only) */
  answerIndex?: number;
  /** explanation for prelims / pointer structure for mains */
  explanation: string;
  /** e.g. "GS2", "GS3", "Essay" */
  gs?: string;
}

export interface CaArticle {
  id: string; // kebab-case, stable
  date: string; // ISO date "2026-10-11"
  title: string;
  category: CaCategory;
  source: string; // "PIB", "The Hindu", "Indian Express", "Down To Earth"...
  isPib: boolean; // true when sourced from PIB analysis
  hook: string; // one-line memory hook for fast revision
  overview: string; // 2-4 sentence plain-language summary
  prelimsPoints: string[]; // 3-6 crisp factual bullets
  mainsPoints: string[]; // 3-6 analytical bullets
  additionalPoints: string[]; // 2-5 context/extra-angle bullets
  keyTerms: Array<{ term: string; meaning: string }>;
  practice: CaPracticeQuestion[]; // 1-3 questions
  gsTags: string[]; // e.g. ["GS2", "GS3"]
  syllabusTags: string[]; // e.g. ["Governance", "Welfare Schemes"]
}

/* ---------------- Commerce contracts (programmes & listed fees as supplied by the academy) ---------------- */

export interface CourseItem {
  id: string;
  name: string;
  kind: 'course' | 'membership' | 'test-series' | 'book' | 'webinar';
  mode?: string; // e.g. "Offline (Classroom)", "Online", "Hybrid"
  blurb: string;
  price: string; // formatted fee, e.g. "₹1,00,300", or "Contact Admissions Desk"
  period?: string; // e.g. "one-time · 2-year validity"
  highlights: string[];
  badge?: string;
}

export const COURSE_CATALOG: CourseItem[] = [
  {
    id: 'upsc-pre-mains',
    name: 'UPSC CSE — Prelims + Mains',
    kind: 'course',
    mode: 'Offline (Classroom) & Online',
    blurb:
      'The flagship civil services programme for IAS, IPS and IFS aspirants — Prelims and Mains taught as one integrated strategy by Rohith Sir and the expert faculty team.',
    price: '₹60,000',
    period: '6-month regular batch (as listed)',
    highlights: [
      'Integrated Prelims + Mains strategy on one timetable',
      'GS and CSAT coverage with evaluated answer writing',
      'English and Telugu instruction in capped batches',
      'Test series and app-based digital notes included',
    ],
    badge: 'Flagship',
  },
  {
    id: 'tspsc-group-1',
    name: 'TSPSC Group 1 Programme',
    kind: 'course',
    mode: 'Offline & Online',
    blurb:
      'A dedicated Telangana state-services batch — TSPSC Group 1 syllabus mapped paper by paper, with state-specific current affairs and bilingual teaching.',
    price: '₹25,000',
    period: '6-month regular batch (as listed)',
    highlights: [
      'Paper-wise TSPSC Group 1 syllabus coverage',
      'Telugu-medium explanations alongside English',
      'State-specific current affairs and answer writing',
      'Regular test series with evaluation feedback',
    ],
  },
  {
    id: 'appsc-groups',
    name: 'APPSC Group 1 & 2 Batches',
    kind: 'course',
    mode: 'Offline & Online',
    blurb:
      'Andhra Pradesh state-services preparation with the same integrated discipline — screening, mains and interview readiness on a planned academic calendar.',
    price: 'Fee on enquiry',
    period: 'batch-wise schedules',
    highlights: [
      'Group 1 screening and mains modules',
      'Group 2 concentrated papers covered',
      'AP-specific current affairs track',
      'App-based revision between classes',
    ],
  },
  {
    id: 'state-psc-other',
    name: 'Other State PSC Batches',
    kind: 'course',
    mode: 'Online & Hybrid',
    blurb:
      'State PSC examinations beyond Telangana and Andhra Pradesh, taught with the same expert faculty and the Hyderabad IAS Academy app carrying tests and notes.',
    price: 'Fee on enquiry',
    period: 'cycle-wise batches',
    highlights: [
      'Syllabus-mapped classes for your state',
      'Hybrid slots for working aspirants',
      'Recorded sessions for missed-class coverage',
      'Doubt-clearing built into the week',
    ],
  },
  {
    id: 'free-demo-week',
    name: 'One-Week Free Demo Classes',
    kind: 'webinar',
    mode: 'Online & Offline',
    blurb:
      'Sit through a week of real teaching — online or offline at the S.R. Nagar campus — without paying a rupee, and decide on the batch with full information.',
    price: 'Free',
    period: 'roll-on, every week',
    highlights: [
      'Real classes, not an orientation slideshow',
      'Attend online or walk into Surviba Towers',
      'Meet the faculty and see the batch rhythm',
      'Admissions desk maps your plan the same day',
    ],
    badge: 'Start free',
  },
  {
    id: 'test-series-answer-writing',
    name: 'Test Series & Answer Writing',
    kind: 'test-series',
    mode: 'Offline & Online',
    blurb:
      'Exam-hall simulation for Prelims and Mains — evaluated copies with written feedback that feed straight into your mentoring plan.',
    price: 'Fee on enquiry',
    period: 'series-wise enrolment',
    highlights: [
      'UPSC-pattern GS papers under exam timing',
      'Evaluated mains copies with written feedback',
      'Performance tracking and rank positioning',
      'Post-test mentoring conversation',
    ],
  },
  {
    id: 'mock-interview-panel',
    name: 'Mock Interview Guidance',
    kind: 'course',
    mode: 'Offline (Panel)',
    blurb:
      'DAF-based mock interviews on real panels — the board-simulation round that turns a qualified mains candidate into a composed officer candidate.',
    price: 'Fee on enquiry',
    period: 'interview-cycle enrolment',
    highlights: [
      'Detailed DAF analysis before the mock',
      'Real-panel simulation with recorded sessions',
      'Question-trend briefing on current affairs',
      'One-on-one feedback on delivery and content',
    ],
    badge: 'Interview edge',
  },
  {
    id: 'hostel-residential-track',
    name: 'Hostel & Residential Support',
    kind: 'membership',
    mode: 'Campus + Hostel',
    blurb:
      'For outstation aspirants: hostel assistance arranged near the S.R. Nagar campus so the day reduces to study, tests and mentoring.',
    price: 'Arranged at actuals',
    period: 'session-wise stay',
    highlights: [
      'Hostel options near the S.R. Nagar campus',
      'Structured day built around class and test slots',
      'Peer study groups among residential aspirants',
      'Desk assists with settling in during week one',
    ],
  },
];
