/* ---------------- Programmes (as published on vedavedya.com) ---------------- */

export interface Course {
  id: string;
  badge?: string;
  name: string;
  layers: string;
  blurb: string;
  features: string[];
  price: number;
  originalPrice?: number;
  laterPrice?: number;
  priceNote?: string;
  access: string;
  theme: 'navy' | 'teal' | 'brown' | 'gold';
}

export const COURSES: Course[] = [
  {
    id: 'vedya-self-study-ecosystem',
    name: 'Vedya-Self Study Ecosystem',
    layers:
      'Layer 1 — GS Foundation / Interactive learning units · Layer 2 — Cognitive Development Training · Layer 3 — ASU · Layer 5 — Prelims Test Series',
    blurb:
      'The complete self-study arc: interactive GS learning, cognitive development, administrative simulation and a full Prelims test series.',
    features: [
      'GS Foundation — interactive learning units',
      'Cognitive Development Training (CDT)',
      'Administrative Simulation Units (ASU)',
      'Prelims Test Series included',
    ],
    price: 15999,
    originalPrice: 34999,
    laterPrice: 19999,
    access: 'Access valid for 1 Year',
    theme: 'navy',
  },
  {
    id: 'rudvedam-complete-gs',
    badge: 'PROGRAMME',
    name: 'Rudvedam-Complete GS',
    layers:
      'Layer 1 — GS Foundation / Video classes · Layer 2 — Cognitive Development Training · Layer 3 — ASU · Layer 6 — Mains Test Series',
    blurb:
      'The flagship complete GS programme — video classes built on interactive units, cognitive training, ASU and the Mains test series.',
    features: [
      'GS Foundation — video classes',
      'Cognitive Development Training (CDT)',
      'Administrative Simulation Units (ASU)',
      'Mains Test Series included',
    ],
    price: 34999,
    originalPrice: 74999,
    access: 'Access valid for 1 Year',
    theme: 'gold',
  },
  {
    id: 'free-kit',
    badge: 'FREE LEARNING KIT',
    name: 'Depth Demonstration',
    layers: 'Free access to the Free Kit',
    blurb:
      'Login and enroll free. Explore GS Depth Demonstration, CDE Training, ASU Training, Strategy for 2028, Prelims Test Series, Answer Construction Lab, and Prelims Uncertainty Management.',
    features: [
      'GS Depth Demonstration',
      'CDE Training',
      'ASU Training',
      'Strategy for 2028',
      'Prelims Test Series sample',
      'Answer Construction Lab',
      'Prelims Uncertainty Management',
    ],
    price: 0,
    priceNote: 'Free',
    access: 'Lifetime access',
    theme: 'teal',
  },
  {
    id: 'mains-mind',
    badge: 'FOCUSED LEARNING',
    name: 'Mains Mind',
    layers:
      'Layer 2 — Cognitive Development Training · Layer 3 — Administrative Simulation Units · Layer 6 — Mains Test Series',
    blurb: 'Cognitive Intelligence Exercises, Administration Simulation Units, Mains Test Series, Ethics and Essay.',
    features: [
      'Cognitive Intelligence Exercises',
      'Administration Simulation Units',
      'Mains Test Series',
      'Ethics and Essay',
    ],
    price: 9999,
    originalPrice: 19999,
    access: 'Access valid for 1 Year',
    theme: 'navy',
  },
  {
    id: 'uncertainty-training-prelims-2027',
    badge: 'INTERACTIVE UNITS ONLY',
    name: 'Uncertainty Training — Prelims 2027',
    layers: 'Layer 1 — GS Foundation / Interactive learning units · Layer 5 — Prelims Test Series',
    blurb:
      'Uncertainty Training for Prelims — interactive learning units, CSAT, Prelims test series, and current affairs. Video classes are not included.',
    features: [
      'Prelims complete GS syllabus',
      'CSAT',
      'Prelims test series',
      'Current affairs',
    ],
    price: 4560,
    originalPrice: 19999,
    laterPrice: 9999,
    access: 'Access valid for 1 Year',
    theme: 'teal',
  },
  {
    id: 'uncertainty-training-prelims-2027-with-videos',
    badge: 'WITH VIDEO CLASSES',
    name: 'Uncertainty Training — Prelims 2027 (with videos)',
    layers: 'Layer 1 — GS Foundation / Interactive learning units + Video classes · Layer 5 — Prelims Test Series',
    blurb:
      'Uncertainty Training for Prelims — interactive learning units and video classes, CSAT, Prelims test series, and current affairs.',
    features: [
      'Prelims complete GS syllabus',
      'CSAT',
      'Prelims test series',
      'Current affairs',
      'Video classes included',
    ],
    price: 8860,
    originalPrice: 19999,
    laterPrice: 9999,
    access: 'Access valid for 1 Year',
    theme: 'teal',
  },
  {
    id: 'anthropology-notes',
    badge: 'RECOMMENDED',
    name: 'Anthropology Notes',
    layers: 'UPSC Optional — Anthropology',
    blurb:
      'UPSC Optional Anthropology — notes and interactive learning for Civil Services preparation.',
    features: ['Complete optional notes', 'Interactive learning units'],
    price: 2360,
    originalPrice: 4780,
    priceNote: 'Special offer',
    access: 'Lifetime access',
    theme: 'brown',
  },
  {
    id: 'prelims-test-series',
    badge: 'PRELIMS TEST SERIES',
    name: 'Prelims Test Series',
    layers: 'Layer 5 — Prelims Test Series',
    blurb: 'Get Access to Prelims Test Series — trap design, reasoning demand and elimination pathways audited.',
    features: [
      'Full-length Prelims tests',
      'Trap-pattern analysis',
      'Decision audit after every test',
    ],
    price: 1999,
    originalPrice: 3999,
    access: 'Access valid for 1 Year',
    theme: 'gold',
  },
];

export function courseById(id: string): Course | undefined {
  return COURSES.find((c) => c.id === id);
}

export function inr(n: number): string {
  return `₹${n.toLocaleString('en-IN')}`;
}
