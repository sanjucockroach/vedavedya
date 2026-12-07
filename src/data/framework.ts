/* ---------------- The five-layer framework (as published on why-veda-vedya) ---------------- */

export const FRAMEWORK: Array<{ n: string; title: string; line: string }> = [
  {
    n: '1',
    title: 'Conceptual Foundation',
    line: 'Root logic of concepts — why they exist, how they connect to governance, and what UPSC does with them.',
  },
  {
    n: '2',
    title: 'Administrative Application',
    line: 'ASU-based application that demands simultaneous reasoning across subjects under administrative pressure.',
  },
  {
    n: '3',
    title: 'Simulation & Scenario Training',
    line: 'Real administrative situations that expose gaps between knowing content and applying it.',
  },
  {
    n: '4',
    title: 'Conversion & Assessment Engine',
    line: 'Structured assessments that measure conversion from knowledge to marks — not recall alone.',
  },
  {
    n: '5',
    title: 'Trap Architecture & Decision Audit',
    line: 'Trap recognition, elimination pathways, and decision audit so mistakes become teachable events.',
  },
];

/* ---------------- What we framed (homepage) ---------------- */

export const FRAMED: Array<{ n: string; title: string; line: string }> = [
  { n: '1', title: 'Knowledge', line: 'GS-Foundation with interactive learning' },
  { n: '2', title: 'Cognitive Training', line: 'Training Judgement' },
  { n: '3', title: 'Assess', line: 'Test Your Self' },
  { n: '4', title: 'Assessment and Growth Mapping', line: 'Know Where You Stand' },
];

/* ---------------- What changes in the student ---------------- */

export const WHAT_CHANGES: string[] = [
  'Reads questions with administrative logic',
  'Recognizes trap patterns before choosing',
  'Converts static knowledge into exam decisions',
  'Audits mistakes instead of repeating them',
  'Builds confidence under uncertainty',
];

/* ---------------- Trap analysis pillars ---------------- */

export const TRAP_PILLARS: string[] = [
  'Trap Design',
  'Administrative Reasoning',
  'Elimination Pathway',
  'Decision Audit',
];

export const TRAP_INTRO = {
  title: 'Our framework is built around how UPSC actually traps students',
  body: 'Veda Vedya studies questions not only for syllabus coverage, but for trap design, reasoning demand, administrative logic, and elimination pathway. This allows students to understand why they make mistakes and how to avoid repeating them.',
  close:
    'By the time a student moves through Veda Vedya, the goal is not only syllabus completion. The goal is better judgment under uncertainty — knowing how to read a question, identify traps, eliminate weak options, and choose with administrative logic.',
} as const;

/* ---------------- Why-different closing ---------------- */

export const WHY_DIFFERENT = {
  title: 'Why Veda Vedya Is Different?',
  body: 'Most aspirants fail not because they studied less. They fail because they processed information the wrong way at the critical moment.',
  line: 'Knowledge gives you material. Judgment gives you marks.',
  close:
    'Veda Vedya is built for the aspirant who is done collecting notes and ready to develop the thinking that converts preparation into selection.',
  signature: 'Built by someone who decides under uncertainty every day.',
} as const;

/* ---------------- How we work (About page) ---------------- */

export const HOW_WE_WORK = {
  intro:
    'Veda Vedya organizes preparation into clear, sequenced learning pathways. Every course, module, and learning unit is structured with a purpose — not to cover the syllabus, but to build the judgment the exam actually demands.',
  body: 'Students access enrolled courses from their dashboard, move through guided learning sequences, track their progress, and know exactly where they are and what to study next. Content is published and managed by the institute. The learning experience is professional, distraction-free, and built for serious aspirants.',
  focus:
    'Our focus is simple: structured content, accountable progress, and a preparation experience that respects both your time and your intelligence.',
} as const;

/* ---------------- About mission ---------------- */

export const ABOUT_MISSION = {
  kicker: 'About',
  title: 'The cognitive architecture behind UPSC preparation',
  line: 'Most preparation platforms give you content. We give you the cognitive architecture to use that content under pressure, in uncertainty, when four options all look correct.',
} as const;

/* ---------------- Interactive trap lab (demo tour) ---------------- */

export interface LabOption {
  text: string;
  /** Why this option behaves the way it does under elimination. */
  audit: string;
  trap?: string;
  correct?: boolean;
}

export interface LabQuestion {
  id: string;
  zone: string;
  question: string;
  options: LabOption[];
  lesson: string;
}

export const LAB_QUESTIONS: LabQuestion[] = [
  {
    id: 'q1',
    zone: 'Polity · Trap Design',
    question:
      'Which of the following statements about the Finance Commission of India is/are correct? (1) It is constituted every five years under Article 280. (2) Its recommendations are binding on the Parliament.',
    options: [
      {
        text: '1 only',
        audit:
          'Close but incomplete — statement (2) is the trap half. FC recommendations are advisory, not binding.',
        trap: 'Half-true bundle',
      },
      {
        text: '2 only',
        audit: 'Statement (2) is false — advisory body. Eliminate on administrative logic alone.',
        trap: 'Advisory-vs-binding trap',
      },
      {
        text: 'Both 1 and 2',
        audit: 'The confident trap. One false half poisons the whole bundle — a classic UPSC design.',
        trap: 'Poisoned bundle',
      },
      {
        text: 'Neither 1 nor 2',
        audit:
          'Statement (1) is correct — Article 280, ordinarily every fifth year. Over-elimination loses the mark.',
        trap: 'Over-elimination',
        correct: true,
      },
    ],
    lesson:
      'When statements come in pairs, audit each half independently before judging the pair. "Neither" survives only when every half fails.',
  },
  {
    id: 'q2',
    zone: 'Economy · Elimination Pathway',
    question:
      'Consider the statements about inflation targeting in India: (1) The RBI targets CPI inflation at 4% with a band of ±2%. (2) The target is set by the RBI alone without government consultation.',
    options: [
      {
        text: '1 only',
        audit:
          'Statement (1) is exactly right — 4% ±2% under the Monetary Policy Framework Agreement. Statement (2) is false: the target is set by the Government in consultation with RBI.',
        correct: true,
      },
      {
        text: '2 only',
        audit: 'Reversed agency — a favourite trap. The Government sets the target, RBI operates it.',
        trap: 'Agency reversal',
      },
      {
        text: 'Both',
        audit: 'Statement (2) is false. The flexible-inflation-targeting framework is joint, not unilateral.',
        trap: 'Agency reversal',
      },
      {
        text: 'Neither',
        audit: 'Over-elimination again — (1) is a factual anchor you already know. Trust it.',
        trap: 'Over-elimination',
      },
    ],
    lesson:
      'Anchor the fact you are certain of first. One verified anchor eliminates half the options instantly.',
  },
  {
    id: 'q3',
    zone: 'Environment · Administrative Reasoning',
    question:
      'A wetland is designated under the Ramsar Convention. Which authority in India is responsible for its protection framework?',
    options: [
      {
        text: 'National Green Tribunal',
        audit: 'NGT adjudicates environmental disputes — it does not own the designation framework.',
        trap: 'Adjacent-institution trap',
      },
      {
        text: 'Ministry of Environment, Forest and Climate Change',
        audit:
          'Correct — MoEFCC administers the Wetlands (Conservation and Management) Rules under the Ramsar framework.',
        correct: true,
      },
      {
        text: 'Central Pollution Control Board',
        audit: 'CPCB monitors pollution; designation of Ramsar sites is a policy ministry function.',
        trap: 'Adjacent-institution trap',
      },
      {
        text: 'Supreme Court',
        audit: 'The Court may intervene in PILs but does not administer treaty frameworks.',
        trap: 'Adjacent-institution trap',
      },
    ],
    lesson:
      'UPSC loves placing a neighbouring institution in the right seat. Ask: who administers, who adjudicates, who monitors?',
  },
  {
    id: 'q4',
    zone: 'History · Decision Audit',
    question:
      'The Non-Cooperation Movement was withdrawn by Gandhiji primarily because of:',
    options: [
      {
        text: 'Government repression alone',
        audit: 'Repression was continuous since 1919 — it cannot be the proximate cause of withdrawal in Feb 1922.',
        trap: 'Continuous-cause trap',
      },
      {
        text: 'The Chauri Chaura incident',
        audit:
          'Correct as the proximate trigger — violence at Chauri Chaura (Feb 1922) violated the movement\'s non-violent discipline.',
        correct: true,
      },
      {
        text: 'Lack of Muslim participation',
        audit: 'The Khilafat alliance had weakened, but this is background — not the trigger.',
        trap: 'Background-as-trigger trap',
      },
      {
        text: 'Round Table Conference offer',
        audit: 'The first RTC came in 1930 — a decade after the withdrawal. Timeline check kills this option.',
        trap: 'Timeline trap',
      },
    ],
    lesson:
      'Separate the continuous cause from the proximate trigger, and always run the timeline before choosing.',
  },
];
