/* ---------------- UPSC CSE syllabus browser (papers & subjects) ---------------- */

export interface Subject {
  name: string;
  note: string;
}

export interface Paper {
  id: string;
  stage: 'Prelims' | 'Mains';
  name: string;
  code: string;
  marks: string;
  blurb: string;
  subjects: Subject[];
}

export const PAPERS: Paper[] = [
  {
    id: 'prelims-gs',
    stage: 'Prelims',
    name: 'General Studies Paper I',
    code: 'GS Paper I',
    marks: '200 marks · 100 questions · 2 hours',
    blurb:
      'The knowledge layer — where trap architecture decides whether what you know converts into what you mark.',
    subjects: [
      { name: 'Current events of national and international importance', note: 'Mapped daily through Decode the Day.' },
      { name: 'History of India and Indian National Movement', note: 'Root-anchored reading of movement vocabulary.' },
      { name: 'Indian and World Geography — Physical, Social, Economic', note: 'Motion and structure vocabulary via dhātu.' },
      { name: 'Indian Polity and Governance — Constitution, Policy, Rights', note: 'Procedural precision over dramatic narrative.' },
      { name: 'Economic and Social Development — Sustainable Development, Demographics', note: 'Agency audit: who sets, who operates.' },
      { name: 'Environmental Ecology, Biodiversity and Climate Change — no specialization required', note: 'Institution mapping: who administers, who adjudicates.' },
      { name: 'General Science', note: 'Root-transparent scientific compounds.' },
    ],
  },
  {
    id: 'prelims-csat',
    stage: 'Prelims',
    name: 'CSAT — General Studies Paper II',
    code: 'GS Paper II (CSAT)',
    marks: '200 marks · 80 questions · 2 hours · qualifying (33%)',
    blurb:
      'The decision layer — comprehension, reasoning and decision-making under time pressure. This is where uncertainty is trained, not memorised.',
    subjects: [
      { name: 'Comprehension', note: 'Passage judgment, not passage recall.' },
      { name: 'Interpersonal skills including communication skills', note: '' },
      { name: 'Logical reasoning and analytical ability', note: 'Elimination pathways trained in the Decision Lab.' },
      { name: 'Decision making and problem solving', note: 'The core Veda Vedya discipline.' },
      { name: 'General mental ability', note: '' },
      { name: 'Basic numeracy (Class X level) and data interpretation', note: 'Charts, ratios and inference under a clock.' },
    ],
  },
  {
    id: 'mains-essay',
    stage: 'Mains',
    name: 'Essay',
    code: 'Paper I',
    marks: '250 marks · 2 essays',
    blurb: 'Judgment in long form — a position taken, structured, and defended to the last paragraph.',
    subjects: [
      { name: 'One essay from each section (A and B)', note: '1000–1200 words each; topics of philosophical, social and administrative import.' },
    ],
  },
  {
    id: 'mains-gs1',
    stage: 'Mains',
    name: 'General Studies I',
    code: 'GS Paper I (Mains)',
    marks: '250 marks',
    blurb: 'Heritage, history, geography and society — the civilisational layer.',
    subjects: [
      { name: 'Indian culture — art forms, literature, architecture from ancient to modern times', note: '' },
      { name: 'Modern Indian history — mid-18th century to present; freedom struggle, post-independence consolidation', note: 'Continuous cause vs. proximate trigger discipline.' },
      { name: 'History of the world — 18th century onwards: industrial revolution, redrawn boundaries, colonization', note: '' },
      { name: 'Salient features of Indian society; diversity; role of women; population and globalization', note: 'Root-anchored society vocabulary.' },
      { name: 'Physical geography; distribution of key natural resources; geophysical phenomena', note: '' },
      { name: 'Urbanization, poverty, developmental issues; regionalism; communalism; secularism', note: '' },
    ],
  },
  {
    id: 'mains-gs2',
    stage: 'Mains',
    name: 'General Studies II',
    code: 'GS Paper II (Mains)',
    marks: '250 marks',
    blurb: 'Governance, constitution, polity, social justice and international relations — the checkpoint layer.',
    subjects: [
      { name: 'Indian Constitution — historical underpinnings, evolution, features, amendments, significant provisions', note: '' },
      { name: 'Functions and responsibilities of the Union and the States; federal issues; devolution of powers and finances', note: 'The federal-friction frame used in Decode the Day.' },
      { name: 'Separation of powers; dispute redressal mechanisms; comparison of the Indian constitutional scheme with other countries', note: '' },
      { name: 'Parliament and State legislatures — structure, functioning, conduct of business', note: '' },
      { name: 'Executive and Judiciary; ministries and departments; pressure groups and associations', note: '' },
      { name: 'RPA — salient features; constitutional bodies, statutory bodies, regulatory bodies; quasi-judicial bodies', note: 'Adjacent-institution traps live here.' },
      { name: 'Government policies and interventions; development processes; development industry; NGOs, SHGs, donors, charities', note: '' },
      { name: 'Welfare schemes for vulnerable sections; social sector services for health, education, human resources', note: '' },
      { name: 'Governance and transparency — e-governance, citizens charters; accountability and ethical governance', note: 'The published-vs-dimmed file discipline.' },
      { name: 'International relations — India and its neighbourhood; bilateral, regional and global groupings', note: 'Refusal-mapping: options the state did not take.' },
    ],
  },
  {
    id: 'mains-gs3',
    stage: 'Mains',
    name: 'General Studies III',
    code: 'GS Paper III (Mains)',
    marks: '250 marks',
    blurb: 'Technology, economic development, biodiversity, environment, security and disaster management — the engine room.',
    subjects: [
      { name: 'Indian economy — growth, development, employment; inclusive growth; budgeting; major crops; irrigation; storage; farm economics', note: '' },
      { name: 'Liberalization, privatization, globalization; infrastructure — energy, ports, roads, airports, railways', note: 'Ownership vs. capability audits.' },
      { name: 'Science and technology — developments and applications; indigenization; awareness in IT, space, biotech, nanotech', note: 'Root-transparent S&T compounds.' },
      { name: 'Achievements of Indians in science and technology; E-governance applications', note: '' },
      { name: 'Conservation, environmental pollution and degradation, environmental impact assessment', note: '' },
      { name: 'Internal security — challenges in border areas, linkages of organized crime with terrorism; role of external state and non-state actors', note: '' },
      { name: 'Security forces and agencies and their mandate; disaster and disaster management', note: '' },
    ],
  },
  {
    id: 'mains-gs4',
    stage: 'Mains',
    name: 'General Studies IV',
    code: 'GS Paper IV (Mains)',
    marks: '250 marks',
    blurb: 'Ethics, integrity and aptitude — the judgment layer, examined directly.',
    subjects: [
      { name: 'Ethics and Human Interface — essence, determinants and consequences of ethics in human actions', note: 'Root-anchored ethics vocabulary: dharma, ācāra, satya.' },
      { name: 'Attitude — content, structure, function; its influence and relation with thought and behaviour; moral and political attitudes', note: '' },
      { name: 'Aptitude and foundational values for Civil Service — integrity, impartiality, non-partisanship, objectivity, empathy, tolerance', note: 'The public-values strip: Impartiality, Justice, Honesty, Fairness, Probity, Accountability, Transparency.' },
      { name: 'Emotional intelligence — concepts and their utilities in administration and governance', note: '' },
      { name: 'Contributions of moral thinkers and philosophers from India and the world', note: '' },
      { name: 'Public/Civil service values and Ethics in Public administration — status, issues, ethical concerns; dilemmas in government and private institutions', note: '' },
      { name: 'Case Studies on the above issues', note: 'Administrative Simulation Units train exactly this under time pressure.' },
    ],
  },
];

export const OPTIONAL_NOTE = {
  title: 'Optional — Anthropology',
  line: 'UPSC allows one optional subject; Veda Vedya publishes complete Anthropology notes with interactive learning.',
};
