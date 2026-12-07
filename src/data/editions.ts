/* ---------------- Daily editions (titles/dates as published on vedavedya.com) ---------------- */

export interface ThoughtEdition {
  id: string;
  date: string; // ISO
  displayDate: string;
  title: string;
  /** The one disciplined idea. */
  idea: string;
  body: string;
  practice: string;
  latest?: boolean;
}

const d = (date: string, displayDate: string) => ({ date, displayDate });

export const TODAY = d('2026-12-07', '7 December 2026');

export const THOUGHT_EDITIONS: ThoughtEdition[] = [
  {
    id: 'the-student-who-read-everything',
    ...TODAY,
    title: 'The student who read everything',
    latest: true,
    idea: 'Coverage is not preparation. The student who read everything still answers like someone who read everything — sequentially, without judgment.',
    body: 'There is a type of aspirant the exam was designed for: the one who read everything. Every standard book, every compilation, every year\'s PYQ. And yet, in the hall, when four options all look correct, reading everything offers no protection — because the question was never testing recall. It was testing what you do when recall runs out. UPSC does not ask what you read. It asks how you think when the reading ends. The mind that converts is not the one with the largest library; it is the one that can audit its own uncertainty — see the trap, weigh the elimination, and commit to the most defensible judgment with incomplete information.',
    practice:
      'Today, pick one topic you have read thrice. Write, in three lines, what UPSC would do with it — not what it says.',
  },
  {
    id: 'two-sides-is-the-middle-mains-answer-writing',
    ...d('2026-12-06', '6 December 2026'),
    title: 'Two sides is the middle — mains answer writing',
    idea: '"Both sides" is where marks go to die. The examiner rewards a judgment, not a compromise.',
    body: 'The safest mains answer is the one that walks both sides of an issue — one paragraph for, one against, and a timid conclusion that agrees with everyone. It feels balanced. It scores like a fence. UPSC\'s evaluation rubric rewards direction: a position taken, defended with evidence, with counter-views acknowledged but subordinated. Balance is a method, not a conclusion. The administrative officer writing a note to the secretary does not conclude "there are merits on both sides" — they recommend an option and defend it. Train your answers the same way: acknowledge the tension in one line, spend your words on the judgment, and end where a decision-maker would end.',
    practice: 'Rewrite one old answer\'s conclusion as a recommendation, not a summary.',
  },
  {
    id: 'the-law-and-the-women',
    ...d('2026-12-05', '5 December 2026'),
    title: 'The law and the women',
    idea: 'A statute can be equal on paper and unequal in effect. The gap between de jure and de facto is where UPSC hides its best questions.',
    body: 'Every law declares equality; every implementation reveals friction. The examiners know this. That is why the sharp questions are never "what does the Act say" but "where does the Act meet the household, the workplace, the panchayat". When you study any welfare or rights legislation, train a second reading: who is the beneficiary on paper, who accesses it in practice, and what administrative layer eats the difference? The GS-II answer that cites the Act gets a baseline; the one that traces the gap between entitlement and access gets the mark. Judgment is seeing the distance between the statute and the street.',
    practice: 'Take one rights-based Act. Name the two administrative layers where its promise weakens.',
  },
  {
    id: 'the-midnight-note',
    ...d('2026-12-04', '4 December 2026'),
    title: 'The midnight note',
    idea: 'Emergencies are decided in minutes but judged for decades. Administrative judgment under pressure is a trainable habit, not a temperament.',
    body: 'The files that change history are often decided late at night, with incomplete information and no option to wait. From the 1971 war cabinet to the 1991 devaluation weekend, the pattern repeats: signal reading, elimination, commitment. You cannot rehearse the pressure of those rooms, but you can rehearse the method. Under exam pressure — 90 seconds a Prelims question, 7 minutes a mains answer — the same discipline applies: read the available signals, eliminate what does not fit, commit to the most defensible judgment. Train the method on small questions daily so the hall never meets an untrained mind.',
    practice: 'In today\'s mock, log every decision you made on instinct vs. method. Compare accuracy.',
  },
  {
    id: 'the-report-in-the-cupboard',
    ...d('2026-12-01', '1 December 2026'),
    title: 'The report in the cupboard',
    idea: 'Committee reports are not trivia to store — they are the state\'s self-diagnosis. Read them as administrative reasoning, not as data.',
    body: 'Every major commission and committee report is the state thinking out loud about its own failure. Aspirants shelve them as fact-piles: recommendations, chairs, years. But the exam\'s interest is different — why did the diagnosis look the way it did, what did it choose to see, and which recommendation died in the cupboard? When a question asks why implementation lags, the answer is usually lying in a report that was right and unread. Treat each report as a case study in how the state reasons: its premises, its priorities, its blind spots. That is how a factual source becomes a thinking source.',
    practice: 'Pick one recent committee report. Write its one blind spot — not its recommendations.',
  },
  {
    id: 'who-can-stop-the-prime-minister',
    ...d('2026-11-30', '30 November 2026'),
    title: 'Who can stop the prime minister',
    idea: 'Constitutional checks are rarely dramatic — they are procedural, quiet, and precisely worded. Precision is the mark.',
    body: 'The dramatic answer to "who can stop the prime minister" is the opposition, the court, the press. The precise answer is quieter: the Constitution\'s procedures — collective responsibility, judicial review, the Comptroller and Auditor General\'s audit, the Election Commission\'s schedule. UPSC\'s polity questions reward procedural precision over dramatic narrative. When you read a political development, train the second question: which specific institution, under which specific provision, is the lawful checkpoint here? General indignation scores nothing; the exact article, the exact office, the exact procedure scores the mark.',
    practice: 'For one current political event, name the exact constitutional checkpoint and its provision.',
  },
  {
    id: 'the-line-we-did-not-cross',
    ...d('2026-11-29', '29 November 2026'),
    title: 'The line we did not cross',
    idea: 'Restraint is a policy choice with costs and defenders. The questions live at the line, not beyond it.',
    body: 'In foreign policy, the most revealing decisions are not the interventions but the refusals — the border not escalated, the alliance not joined, the conflict not entered. Aspirants study what the state did; UPSC increasingly asks about what it chose not to do, and why. Every non-intervention carries a reasoning: capability, precedent, coalition, doctrine. When you read a standoff, train to map the options the state did not take, and reconstruct why. Elimination pathways are not just an exam skill — they are how doctrine itself is written.',
    practice: 'Take one current geopolitical standoff. List one option India visibly did not take, and its reasoning.',
  },
  {
    id: 'wait-or-act-1971',
    ...d('2026-11-28', '28 November 2026'),
    title: 'Wait or act: 1971',
    idea: 'Timing is a variable, not a backdrop. The same decision, moved a month, changes everything.',
    body: 'By the winter of 1971, the refugee burden, the border skirmishes, and the international window all pointed the same direction — and still, the decision to act had to be timed against the Himalayan passes and the monsoon seas. History\'s judgment on a decision is inseparable from its timing. Train this as an exam skill: when a question presents a policy, ask not only "what was done" but "why then". The option that is correct in one window is wrong in another. Judgment is knowing which clock is running.',
    practice: 'Take one policy shift in the news. Name the clock that made its timing necessary.',
  },
  {
    id: 'the-gold-nobody-was-told-about',
    ...d('2026-11-27', '27 November 2026'),
    title: 'The gold nobody was told about',
    idea: 'Opacity is a policy variable. Governance questions increasingly test what is not published, not what is.',
    body: 'Reserve estimates, electoral bonds, defence procurement lines — the state\'s most consequential numbers are often its least published. The aspirant who reads only what is announced misses the actual test: what the RTI regime, the audit institutions, and the disclosure norms permit to remain dark. GS-II questions on transparency are not about the Right to Information Act\'s sections alone; they are about its exemptions, its delays, its defanged commissions. Train to ask of any file: what is visible, what is dimmed, and under what provision.',
    practice: 'Pick one policy domain. Name its single most consequential unpublished number.',
  },
  {
    id: 'write-the-third-letter',
    ...d('2026-11-26', '26 November 2026'),
    title: 'Write the third letter',
    idea: 'The exam rewards the idea you had to build, not the one you had to recall.',
    body: 'In the mains copy, the first two points of any answer are what everyone wrote — the definition, the obvious cause, the standard example. The marks live in the third letter: the second-order consequence, the administrative friction, the connection the question implied but never stated. Building it takes one trained habit: after your first two points, ask "so what does this do to the system next?" — and write that. Preparation that stops at coverage produces first-two-point students forever. Preparation that trains construction produces answers the examiner remembers.',
    practice: 'In today\'s answer, make the third point one the question never mentioned.',
  },
];

/* ---------------- Dhatu of the Week ---------------- */

export interface DhatuEntry {
  root: string; // IAST
  deva: string; // Devanagari
  meaning: string;
  derivations: string;
  link: string;
}

export interface DhatuEdition {
  id: string;
  week: string;
  theme: string;
  intro: string;
  entries: DhatuEntry[];
  latest?: boolean;
}

export const DHATU_EDITIONS: DhatuEdition[] = [
  {
    id: 'dhatu-economy-3',
    week: 'Second week of December 2026',
    theme: 'Economy 3',
    latest: true,
    intro:
      'When a word is only memorised, it fails under pressure. Dhātu trains the root so reading becomes judgment. This week: the roots behind trade, value and growth.',
    entries: [
      {
        root: '√krī',
        deva: 'क्री',
        meaning: 'to buy',
        derivations: 'kraya (purchase), vikraya (sale), vikrayī (vendor)',
        link: 'Prelims word-link: vikraya appears in trade and taxation contexts; knowing the root separates buying from selling without guesswork.',
      },
      {
        root: '√arh',
        deva: 'अर्ह्',
        meaning: 'to deserve, to be worth',
        derivations: 'argha (price, honour), arhati (deserves)',
        link: 'The same root gives both "price" and "honour" — value in Sanskrit is always earned. Mains usage: describe entitlement as desert, not charity.',
      },
      {
        root: '√vṛdh',
        deva: 'वृध्',
        meaning: 'to grow, to increase',
        derivations: 'vṛddhi (growth, increase), vi-vṛdh (to multiply)',
        link: 'vṛddhi is the standard compound for growth — ārthik vṛddhi. Root knowledge anchors the word in "increase", not in GDP jargon.',
      },
    ],
  },
  {
    id: 'dhatu-polity-3',
    week: 'First week of December 2026',
    theme: 'Polity 3',
    intro:
      'Three roots this week from the vocabulary of rule and office — where constitutional terms take their shape.',
    entries: [
      {
        root: '√rāj',
        deva: 'राज्',
        meaning: 'to rule, to shine',
        derivations: 'rājya (kingdom/state), rājā, svārājya (self-rule)',
        link: 'sva-rājya is the exact architecture of Swaraj: self + ruling. The root explains why the term carried both political and spiritual weight.',
      },
      {
        root: '√śās',
        deva: 'शास्',
        meaning: 'to govern, to correct, to punish',
        derivations: 'śāsana (order, edict, governance), śāstra (discipline-text), dur-śāsan (misrule)',
        link: 'śāsana bridges edict and governance. Reading an ancient inscription\'s "śāsana" as "charter of governance" — not just "order" — is a Mains-grade distinction.',
      },
      {
        root: '√nī',
        deva: 'नी',
        meaning: 'to lead, to carry',
        derivations: 'nāyaka (leader), netṛtva (leadership), anu-nayana (following, guidance)',
        link: 'One root splits the political family: netā leads, anu-netā follows. Root precision beats vocabulary lists.',
      },
    ],
  },
  {
    id: 'dhatu-ethics',
    week: 'Fifth week of November 2026',
    theme: 'Ethics',
    intro:
      'Ethics terms are not slogans — each is built on a root that names a mental act. Three roots that hold the GS-IV vocabulary together.',
    entries: [
      {
        root: '√dhṛ',
        deva: 'धृ',
        meaning: 'to hold, to support',
        derivations: 'dharma (that which holds), dhṛti (fortitude)',
        link: 'Dharma is literally "the holding" — the upholding order. GS-IV answers that use dharma as holding-together read deeper than ones that use it as "religion".',
      },
      {
        root: '√car',
        deva: 'चर्',
        meaning: 'to move, to practise',
        derivations: 'ācāra (conduct), carita (deeds, character), caraṇa (practice)',
        link: 'Character (carita) is what has moved — repeated. Ethics as practice, not profession: the root makes the argument for you.',
      },
      {
        root: '√sat',
        deva: 'सत्',
        meaning: 'to be, to exist truly',
        derivations: 'satya (truth), sat (the real), sattva (being, essence)',
        link: 'Satya is "what is" — truth as reality, not merely statement. Integrity questions gain depth when truth is framed as alignment with what is.',
      },
    ],
  },
  {
    id: 'dhatu-modern-history',
    week: 'Fourth week of November 2026',
    theme: 'Modern Indian History',
    intro: 'The vocabulary of the freedom movement is built on motion and refusal. Three roots behind its key terms.',
    entries: [
      {
        root: '√gam',
        deva: 'गम्',
        meaning: 'to go, to move',
        derivations: 'gati (movement, course), āgamana (arrival), pragati (progress)',
        link: 'Gati names both motion and policy course. "Gati Shakti" in the news carries the same root — the plan is literally "power of movement".',
      },
      {
        root: '√śru',
        deva: 'श्रु',
        meaning: 'to hear',
        derivations: 'śruti (that which is heard — the Vedas), śravaṇa (listening)',
        link: 'Śruti vs. smṛti: heard vs. remembered. The root pair is the single most repeated classification in ancient-to-modern continuity questions.',
      },
      {
        root: '√bhañj',
        deva: 'भञ्ज्',
        meaning: 'to break',
        derivations: 'bhaṅga (rupture, breaking), bhagnatā (brokenness)',
        link: 'Bhaṅga names rupture — of polity, of movement, of consensus. The 1905 Bhaṅga (Partition of Bengal) is literally "the breaking".',
      },
    ],
  },
  {
    id: 'dhatu-science-tech',
    week: 'Third week of November 2026',
    theme: 'Science and Technology',
    intro: 'Sanskrit named machines and minds centuries ago. Three roots behind the S&T vocabulary the exam keeps testing.',
    entries: [
      {
        root: '√yan',
        deva: 'यम् — √yan (to join/restrain)',
        meaning: 'to restrain, to control',
        derivations: 'yantra (that which controls — machine), yoga (disciplined joining)',
        link: 'A yantra is "the controller". Ancient yantras to modern machines — the root keeps the concept of controlled motion at the centre.',
      },
      {
        root: '√jñā',
        deva: 'ज्ञा',
        meaning: 'to know',
        derivations: 'jñāna (knowledge), vijñāna (science), saṃjñā (signal, name)',
        link: 'Vijñāna is "thorough knowing" — the Sanskrit word for science. Saṃjñā as "signal" makes ISRO-era compounds instantly readable.',
      },
      {
        root: '√dhī',
        deva: 'धी',
        meaning: 'to think, to perceive',
        derivations: 'dhī (intellect), prajñā-dhī (discernment), medhā (retentive intellect)',
        link: 'AI policy documents use "kṛtrimā budhi" — but dhī is the classical intellect-root. Root knowledge lets you read S&T Sanskrit compounds without a glossary.',
      },
    ],
  },
  {
    id: 'dhatu-international-relations',
    week: 'Second week of November 2026',
    theme: 'International Relations',
    intro: 'Alliance and diplomacy vocabulary is built on binding and bridging. Three roots behind IR terms.',
    entries: [
      {
        root: '√bandh',
        deva: 'बन्ध्',
        meaning: 'to bind',
        derivations: 'bandhu (relative, ally), bandhana (bond, treaty), saṃbandha (relation)',
        link: 'Treaty vocabulary is binding vocabulary. A "saṃbandha" is a with-binding — relations as structure, not sentiment.',
      },
      {
        root: '√mit',
        deva: 'मित्',
        meaning: 'to bind by trust',
        derivations: 'mitra (friend, ally), mitratā (friendship)',
        link: 'Mitra-bhāva in state documents names amity. Knowing the root separates declared friendship from structural alliance.',
      },
      {
        root: '√sandhā',
        deva: 'सन्धा',
        meaning: 'to join together, to place together',
        derivations: 'sandhi (treaty, junction, concord), sandhāna (union)',
        link: 'Sandhi is both grammar\'s junction and diplomacy\'s treaty. One root, two syllabi — exactly the economy of memory Veda Vedya trains.',
      },
    ],
  },
  {
    id: 'dhatu-society-social-justice',
    week: 'First week of November 2026',
    theme: 'Society and Social Justice',
    intro: 'Caste, people, and welfare vocabulary — three roots that structure GS-I society terms.',
    entries: [
      {
        root: '√jan',
        deva: 'जन्',
        meaning: 'to be born, to produce',
        derivations: 'jana (people), janapada (territory of a people), janatā (populace)',
        link: 'Jana → janapada → janatā: birth-root builds the political people. Ancient janapadas to modern janasabha — one root threads them.',
      },
      {
        root: '√śri',
        deva: 'श्रि',
        meaning: 'to lean upon, to spread in a line',
        derivations: 'śreṇī (guild, row), śreṇī-vyavasthā (graded hierarchy)',
        link: 'Śreṇī named the guilds — the proto-associations of the economy. The same root now names social hierarchy: layered, not accidental.',
      },
      {
        root: '√kḷp',
        deva: 'कॢप्',
        meaning: 'to arrange, to fit',
        derivations: 'kalpanā (arrangement, design), kalā (art, proportion)',
        link: 'Kḷp names fitting and arranging — the root inside "scheme". Welfare design is kalpanā: the state arranging fit.',
      },
    ],
  },
  {
    id: 'dhatu-polity-2',
    week: 'Fourth week of October 2026',
    theme: 'Polity 2',
    intro: 'Rights, order and office — three roots behind the constitutional vocabulary.',
    entries: [
      {
        root: '√adhikṛ',
        deva: 'अधिकृ',
        meaning: 'to authorise, to place over',
        derivations: 'adhikāra (authority, right), adhikārī (official)',
        link: 'Adhikāra is placed-over-ness: both "right" and "office". The root shows why rights and authority share one word-family.',
      },
      {
        root: '√yuj',
        deva: 'युज्',
        meaning: 'to join, to yoke',
        derivations: 'yukti (reasoning), yoga, yukta (fit, proper)',
        link: 'Yukti is joined-ness — reasoning as fitting parts together. Administrative reasoning is yukti: joining provision to situation.',
      },
      {
        root: '√pāl',
        deva: 'पाल्',
        meaning: 'to protect, to observe',
        derivations: 'pālana (protection, observance), go-pāla (protector of kine), rakṣā-pālana',
        link: 'Pālana pairs protection with observance — the state protects by keeping. Constitutional "pālana" is active keeping, not passive guarding.',
      },
    ],
  },
  {
    id: 'dhatu-geography-2',
    week: 'Third week of October 2026',
    theme: 'Geography 2',
    intro: 'Landforms and motion — three roots behind the geography vocabulary.',
    entries: [
      {
        root: '√vah',
        deva: 'वह्',
        meaning: 'to carry, to flow',
        derivations: 'vāhana (vehicle), pravāha (flow), vāhikā (channel)',
        link: 'Rivers, winds, trade — one carry-root. Pravāha in monsoon studies is literally "forward-carry".',
      },
      {
        root: '√sthā',
        deva: 'स्था',
        meaning: 'to stand, to stay',
        derivations: 'sthala (place), sthiti (stability), sthāna (location)',
        link: 'The stand-root names every fixed thing: place, stability, station. Stāpit (established) institutions share it.',
      },
      {
        root: '√cal',
        deva: 'चल्',
        meaning: 'to move, to shake',
        derivations: 'calan (movement), sacala (movable), bhūcalan (earthquake)',
        link: 'Bhū-calan is earth-moving. The cal-root separates the movable (sacala) from the fixed (sthira) — the core geographic distinction.',
      },
    ],
  },
  {
    id: 'dhatu-governance',
    week: 'Second week of October 2026',
    theme: 'Governance',
    intro: 'The machinery of administration — three roots behind governance terms.',
    entries: [
      {
        root: '√śās',
        deva: 'शास्',
        meaning: 'to govern, to discipline',
        derivations: 'śāsana (governance), pra-śāsana (administration), śāsanīya (official)',
        link: 'pra-śāsana adds "forward" to governing — administration as projected order. Praśāsana is the precise word for administration.',
      },
      {
        root: '√kṣi',
        deva: 'क्षि',
        meaning: 'to dwell — kṣema (well-being) is its gift',
        derivations: 'kṣema (welfare, security), yogakṣema (well-acquired and well-kept)',
        link: 'Yoga-kṣema: the state that acquires well and keeps well. The Gita\'s phrase became the welfare-state formula — the root explains why.',
      },
      {
        root: '√loka-√pāl',
        deva: 'लोकपाल',
        meaning: 'people-protector',
        derivations: 'loka (people/world), pāla (protector), lokapāla (guardian)',
        link: 'Lokpāl names the ombudsman ideal — the people\'s keeper. Root transparency in institutional names is a recurring Prelims trap-area.',
      },
    ],
  },
];

/* ---------------- Daily News Analysis (Decode the Day) ---------------- */

export interface DNAItem {
  title: string;
  gsMap: string;
  theState: string;
  gsFacts: string[];
  editorial: string;
}

export interface DNAEdition {
  id: string;
  date: string;
  displayDate: string;
  theme: string;
  intro: string;
  items: DNAItem[];
  parikshana: {
    question: string;
    options: string[];
    answer: number;
    explanation: string;
  };
  latest?: boolean;
}

export const DNA_EDITIONS: DNAEdition[] = [
  {
    id: 'dna-2026-12-07',
    ...TODAY,
    theme: 'Movement of the State',
    intro:
      "Every story from today's paper, mapped to the part of the state that acted, with GS facts, analysis of The Hindu's editorials and a Prelims Parikshana to test yourself.",
    latest: true,
    items: [
      {
        title: 'Parliament clears the winter session agenda on cooperative federalism row',
        gsMap: 'GS-II · Parliament · Centre-State Relations',
        theState:
          'Lok Sabha Secretariat published the winter session bulletin; presiding officers signal floor tests on revenue-devolution questions raised by opposition-ruled states.',
        gsFacts: [
          'Article 280 — Finance Commission constituted every fifth year; recommendations advisory, not binding.',
          'Article 356/365 — the constitutional checkpoints on state failures under President\'s Rule discourse.',
          'The GST Council\'s weighted voting (Centre 1/3, states 2/3) remains the working model of fiscal bargaining.',
        ],
        editorial:
          'The editorial\'s core argument: devolution disputes are becoming the primary axis of federal friction this decade — beyond party lines, between fiscal capacity and welfare obligation. For Mains, the administratively precise frame is "vertical devolution vs. horizontal equity", not "Centre vs. states". A readable answer cites the XV/XVI FC terms of reference shift from population to demographic-performance criteria.',
      },
      {
        title: 'Cabinet approves next phase of the urban climate resilience programme',
        gsMap: 'GS-III · Environment · Urban Governance',
        theState:
          'The Cabinet cleared funding for the second phase of the climate-resilient cities initiative, with heat-action planning mandated for 100+ tier-2 urban local bodies.',
        gsFacts: [
          'Heat Action Plans originated in Ahmedabad (2013) — the first South Asian city-level HAP.',
          'Urban local bodies are constitutional creations — 74th Amendment, Twelfth Schedule items include urban planning and regulation.',
          'India\'s NDCs and the net-zero-by-2070 pledge frame adaptation finance against mitigation headlines.',
        ],
        editorial:
          'The analysis pushes past announcement politics: heat mortality is a data-governance problem before it is a climate problem — morbidity registration in most ULBs cannot yet separate heat-attributable deaths. For Prelims, anchor Ahmedabad HAP; for Mains, argue the missing institutional home of climate data (NDMA vs. MoHUA vs. state urban departments).',
      },
      {
        title: 'RBI flags household financial savings dip; direct-tax collections hold',
        gsMap: 'GS-III · Economy · Fiscal Policy',
        theState:
          'The central bank\'s bulletin series shows household net financial savings at a multi-year low as credit-backed consumption rises; direct tax mop-up remains on track for the budget arithmetic.',
        gsFacts: [
          'Monetary Policy Framework: CPI target 4% ±2%, set by Government in consultation with RBI (2015 agreement, amended framework).',
          'Household savings divide: financial savings (deposits, shares) vs. physical savings (housing, gold) — the ratio is the macro signal.',
          'Direct-to-indirect tax ratio is the structural progress metric in budget documents.',
        ],
        editorial:
          'The editorial reads the savings dip as a distribution story, not a consumption boom: credit is reaching formal-sector salaried households while small-saver deposits migrate to markets. The exam-grade judgment: household leverage is now a monetary-transmission variable — a line the RBI itself has not fully operationalised. Prelims anchor: who sets the inflation target — and with whom in consultation.',
      },
    ],
    parikshana: {
      question:
        'With reference to India\'s inflation targeting framework, consider the following statements: (1) The inflation target is set by the Reserve Bank of India unilaterally. (2) The current target applies to changes in the Consumer Price Index. Which of the statements is/are correct?',
      options: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'],
      answer: 1,
      explanation:
        'Statement (1) is false — the target is set by the Government of India in consultation with the RBI. Statement (2) is true — the 4% ±2% band applies to CPI (combined), not WPI. The agency-reversal trap in (1) is one of the most repeated in economy questions: audit who sets, who operates.',
    },
  },
  {
    id: 'dna-2026-12-06',
    ...d('2026-12-06', '6 December 2026'),
    theme: 'Movement of the State',
    intro:
      "Every story from yesterday's paper, mapped to the part of the state that acted — with GS facts and a Prelims Parikshana.",
    items: [
      {
        title: 'SC bench frames reference on Governor\'s assent timelines',
        gsMap: 'GS-II · Polity · Constitutional Offices',
        theState:
          'A Constitution Bench took up the question of judicially reviewable timelines for Governors withholding assent to state bills, following the presidential reference.',
        gsFacts: [
          'Article 200/201 — Governor\'s options on a bill: assent, withhold, reserve for President, return (non-money bills).',
          'Article 361 — Governor\'s personal immunity; office conduct remains judicially reviewable.',
          'The "pocket veto" debate traces to State of Punjab v. Principal Secretary (2023) and the TN Governor ruling.',
        ],
        editorial:
          'The editorial\'s administrative frame: the dispute is not federal defiance but calendar lawlessness — bills without closure break the state\'s legislative accounting. The Mains-grade line: timelines must be procedural (rules under Art. 200) rather than judicially minted; a court-set clock risks converting one discretion into another.',
      },
      {
        title: 'New rare-earth block auctions announced under critical minerals mission',
        gsMap: 'GS-III · Economy · Resources & Security',
        theState:
          'The mines ministry put additional rare-earth and critical-mineral blocks to auction, pairing domestic supply-chain goals with processing-capacity conditions for winners.',
        gsFacts: [
          'Critical Minerals List (30 minerals) — first released 2023, periodically revised; lithium, REEs, nickel among them.',
          'National Critical Mineral Mission (2025) — exploration-to-processing chain mandate.',
          'China processes ~85-90% of global rare-earth refining — the strategic denominator of every REE headline.',
        ],
        editorial:
          'The analysis separates ownership from capability: auctioning blocks solves title, not refining. The exam-grade judgment: India\'s REE bottleneck is midstream chemistry, not geology — a processing PPP and skill pipeline is the binding constraint, and the auction\'s processing conditions are the first administrative admission of it.',
      },
    ],
    parikshana: {
      question:
        'Under Article 200 of the Constitution, a Governor may do which of the following with a bill passed by the state legislature? (1) Withhold assent. (2) Reserve the bill for the consideration of the President.',
      options: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'],
      answer: 2,
      explanation:
        'Article 200 gives the Governor all four options — assent, withhold, return (non-money bills), reserve for the President. Both statements are correct. The trap here is the return option\'s exclusion for money bills, frequently embedded in "both" options.',
    },
  },
];

export function dateBadge(iso: string): string {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
