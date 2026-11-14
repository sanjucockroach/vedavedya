import type { CaArticle } from '../types';

// Current Affairs Briefing for Saturday, 14 November 2026.
// The PIB items are grounded in Ministry of Education Children's Day material
// and the nation-wide Digital Life Certificate (Jeevan Pramaan) launch; other
// items are prepared from Indian Express and Sports Authority coverage of the
// Dakar Youth Olympics and the 45th India International Trade Fair.

export const NEWS_2026_11_14: CaArticle[] = [
  {
    id: 'childrens-day-bal-diwas-2026',
    date: '2026-11-14',
    title: 'Children\u2019s Day Marks Nehru\u2019s Legacy as India Tracks the NEP Promise to Its Youngest Learners',
    category: 'Society & Culture',
    source: 'PIB',
    isPib: true,
    hook: 'Born 14 November 1889: \u2018Chacha Nehru\u2019 \u2014 the prime minister who put schools, IITs and children at the centre of the Republic.',
    overview:
      'Children\u2019s Day (Bal Diwas) is observed across India today on the birth anniversary of Pandit Jawaharlal Nehru, independent India\u2019s first Prime Minister. The 2026 observance lands mid-way through NEP 2020\u2019s implementation decade \u2014 with foundational literacy missions, PARAKH\u2019s national assessments and the expansion of early-childhood education under the 5+3+3+4 structure \u2014 making Nehru\u2019s conviction that children are \u201cthe greatest asset of a nation\u201d a live policy agenda rather than a ceremonial phrase.',
    prelimsPoints: [
      'Children\u2019s Day is observed on 14 November, the birth anniversary of Jawaharlal Nehru (1889\u20131964), India\u2019s first Prime Minister (1947\u201364); the day is popularly known as Bal Diwas.',
      'Nehru\u2019s institutional legacy includes the University Grants Commission (1953), the first IIT at Kharagpur (1951), the All India Institute of Medical Sciences (1956) and the National Bal Bhavan (1957).',
      'NEP 2020 anchors for young learners: the 5+3+3+4 curricular stages, the NIPUN Bharat mission for foundational literacy and numeracy by Grade 3, and a 10% reservation of seats under the EWS/DG category is distinct \u2014 the relevant equity instruments here are samagra Shiksha and PM POSHAN.',
      'World Children\u2019s Day is observed on 20 November, marking the UN adoption of the Declaration (1959) and Convention on the Rights of the Child (1989) \u2014 India ratified the CRC in 1992.',
      'The National Commission for Protection of Child Rights (NCPCR), created under the Commissions for Protection of Child Rights Act, 2005, audits rights delivery including under the RTE Act, 2009.',
    ],
    mainsPoints: [
      'Nehru\u2019s scientific temper and institution-building prefigure NEP 2020\u2019s trilogy of access, equity and quality; the learning-outcome data on foundational literacy show the binding gap is now quality, not enrolment.',
      'Early-childhood years have moved from welfare to education: ECCE under NEP 2020 and NIPUN Bharat shift Anganwadi-school convergence into a structural reform, testing federal coordination between the Ministries of Education and WCD.',
      'Child-rights delivery is fragmented across NCPCR, state commissions and schemes \u2014 a unified outcomes framework (health, nutrition, learning, protection) is the credible metric of Bal Diwas promises rather than event-day launches.',
      'The demographic window is closing: with the working-age bulge peaking over the next two decades, under-investment in foundational learning converts directly into employability losses \u2014 the fiscal case for the child budget is strategic, not sentimental.',
    ],
    additionalPoints: [
      'Nehru served as Congress President in 1929 (Lahore session \u2014 Purna Swaraj resolution) and again in 1936, 1937 and 1946; he wrote \u2018Letters from a Father to His Daughter\u2019 to young Indira in 1928.',
      'The Bharat Ratna, conferred on Nehru in 1955, sits alongside his posthumous association with the Planning Commission era \u2014 the Five-Year Plans carried his development philosophy.',
      'Bal Bhavans and Balvatikas \u2014 the latter formalised by NEP 2020 as preparatory classes for 3\u20136 year-olds \u2014 extend Nehru\u2019s child-education idea into the current policy frame.',
    ],
    keyTerms: [
      { term: 'Bal Diwas', meaning: 'Children\u2019s Day in India, observed on 14 November on Jawaharlal Nehru\u2019s birth anniversary; distinct from World Children\u2019s Day (20 November).' },
      { term: 'NIPUN Bharat', meaning: 'The National Initiative for Proficiency in Reading with Understanding and Numeracy, targeting foundational literacy and numeracy by Grade 3 under NEP 2020.' },
      { term: 'Balvatika', meaning: 'The preparatory class for children aged 3\u20136 before Grade 1, introduced by NEP 2020\u2019s 5+3+3+4 curricular and pedagogical restructuring.' },
    ],
    practice: [
      {
        kind: 'prelims',
        question:
          'With reference to Jawaharlal Nehru and children\u2019s education in India, consider the following statements: 1) Children\u2019s Day in India is observed on 14 November. 2) The first Indian Institute of Technology was established during Nehru\u2019s tenure. 3) India\u2019s World Children\u2019s Day counterpart is observed on 20 November. Which of the statements given above are correct?',
        options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
        answerIndex: 3,
        explanation:
          'All three are correct: Bal Diwas falls on 14 November (Nehru\u2019s birth anniversary); IIT Kharagpur was established in 1951 under his stewardship; and World Children\u2019s Day is observed on 20 November.',
        gs: 'GS1',
      },
      {
        kind: 'mains',
        question:
          '\u201cNehru built institutions for children; NEP 2020 is rewriting their rules.\u201d Examine how far foundational literacy and early-childhood education reforms deliver on the access\u2013equity\u2013quality triangle, and identify the federal frictions involved. (150 words)',
        explanation:
          'Structure: open with Nehru\u2019s institutional legacy (UGC, IITs, Bal Bhavan); map the NEP 2020 early-years architecture (5+3+3+4, NIPUN Bharat, Balvatika); assess learning-outcome evidence on foundational literacy; bring in Anganwadi\u2013school convergence as the federal friction; conclude with outcomes-based child-budgeting.',
        gs: 'GS2',
      },
    ],
    gsTags: ['GS1', 'GS2'],
    syllabusTags: ['Modern India', 'Governance', 'Education'],
  },
  {
    id: 'youth-olympics-dakar-2026-boxing-gold',
    date: '2026-11-14',
    title: 'India\u2019s First Youth Olympic Boxing Golds: Ambekar Meetei and Gunjan Script Dakar History',
    category: 'Society & Culture',
    source: 'Indian Express',
    isPib: false,
    hook: 'Two boxers, two golds \u2014 India\u2019s first-ever Youth Olympic boxing golds come from the same Thursday in Dakar.',
    overview:
      'Indian boxers Ambekar Lairenlakpam Meetei and Gunjan won gold medals at the Dakar 2026 Youth Olympic Games in Senegal \u2014 India\u2019s first boxing golds in Youth Olympic Games history \u2014 as the country closed its campaign with ten medals: two gold, three silver and five bronze. The Thursday session also made India 100% successful in boxing, with both of its boxers on the podium, underlining the Boxing Federation of India\u2019s grassroots-to-elite pipeline and the Sports Authority of India\u2019s Khelo India feeder system.',
    prelimsPoints: [
      'The Youth Olympic Games (YOG) are held every four years by the IOC for athletes aged roughly 14\u201318; Dakar, Senegal, hosts the 2026 summer edition \u2014 the first YOG on African soil.',
      'India\u2019s Dakar 2026 tally: 10 medals \u2014 2 gold (boxing: Ambekar Lairenlakpam Meetei and Gunjan), 3 silver, 5 bronze.',
      'Both gold medals are India\u2019s first in boxing at any Youth Olympics; previous Indian YOG highlights include Jeremy Lalrinnunga\u2019s weightlifting gold (Buenos Aires 2018).',
      'YOG 2026 sports feature boxing among 30+ disciplines; the programme mixes Olympic sports with urban formats and culture-education sessions.',
      'India\u2019s elite boxing ecosystem runs through SAI\u2019s Khelo India centres, the BFI\u2019s national championships and TOPS support for seniors \u2014 the YOG medalists graduate through this ladder.',
    ],
    mainsPoints: [
      'Sport as soft power: a first-ever boxing gold from Manipur\u2019s talent pipeline reaffirms that India\u2019s Olympic future runs through the North-East \u2014 regional talent maps must translate into regional infrastructure budgets.',
      'The YOG functions as an Olympic feeder experiment \u2014 evaluating what works (age-group exposure, international travel, technology-assisted scoring) matters more than the medal count for LA 2028 planning.',
      'Sports governance: federations\u2019 age-group pathways, coach certification and anti-doping education at the junior level determine whether a historic medal converts into a sustainable pipeline.',
    ],
    additionalPoints: [
      'Dakar 2026 marks the first Olympic-scale event hosted in Africa \u2014 the IOC\u2019s continental-rotation logic complements India\u2019s own 2036 hosting bid narrative.',
      'India\u2019s earlier YOG medals \u2014 Singapore 2010, Nanjing 2014, Buenos Aires 2018, Dakar 2026 \u2014 show a steadily broadening medal base beyond weightlifting and wrestling.',
    ],
    keyTerms: [
      { term: 'Youth Olympic Games', meaning: 'The IOC\u2019s four-yearly multi-sport event for athletes aged ~14\u201318; Dakar 2026 is the first edition hosted in Africa.' },
      { term: 'Khelo India', meaning: 'The flagship central scheme for grassroots sports infrastructure, talent identification and school-college competition feeding elite programmes.' },
      { term: 'TOPS', meaning: 'The Target Olympic Podium Scheme \u2014 the Ministry of Sports\u2019 individual support programme for elite athletes targeting Olympic medals.' },
    ],
    practice: [
      {
        kind: 'prelims',
        question:
          'With reference to the Youth Olympic Games (YOG), consider the following statements: 1) Dakar 2026 is the first YOG edition hosted in Africa. 2) The YOG are organised every two years by the International Olympic Committee. 3) India won its first-ever YOG boxing gold medals at Dakar 2026. Which of the statements given above are correct?',
        options: ['1 and 2 only', '1 and 3 only', '2 and 3 only', '1, 2 and 3'],
        answerIndex: 1,
        explanation:
          'Dakar 2026 is indeed the first African YOG, and India\u2019s first YOG boxing golds came there. The YOG are held every four years, not two.',
        gs: 'GS1',
      },
      {
        kind: 'mains',
        question:
          'A historic Youth Olympic medal is only as valuable as the pipeline behind it. Discuss how India can convert age-group success into sustained Olympic performance, with reference to sports governance and regional talent development. (250 words)',
        explanation:
          'Structure: open with the Dakar 2026 result; analyse the feeder chain (Khelo India \u2192 SAI centres \u2192 federations \u2192 TOPS); assess governance weaknesses (coach certification, anti-doping education, federation capacity); argue the regional-infra case using the North-East boxing example; conclude with LA 2028 and 2036-bid planning horizons.',
        gs: 'GS2',
      },
    ],
    gsTags: ['GS1', 'GS2'],
    syllabusTags: ['Sports', 'Society'],
  },
  {
    id: 'digital-life-certificate-nationwide-2026',
    date: '2026-11-14',
    title: 'Nation-wide Digital Life Certificate Drive Pushes Face-Authentication Pension Verification to Every District',
    category: 'Polity & Governance',
    source: 'PIB',
    isPib: true,
    hook: 'No queue, no physical appearance \u2014 the pensioner\u2019s life certificate now verifies by face from any smartphone.',
    overview:
      'The Government has rolled out a nation-wide campaign for Digital Life Certificates (DLC), letting pensioners submit their annual proof-of-life through the Jeevan Pramaan platform using face-authentication technology on a smartphone or at Common Service Centres, bank branches and door-step camps. The drive removes the November queue at bank counters for crores of Central and State pensioners \u2014 particularly those who are ill, mobile-less or living far from their disbursing bank \u2014 and continues the shift of India\u2019s pension administration onto Aadhaar-based digital public infrastructure.',
    prelimsPoints: [
      'Jeevan Pramaan is the Digital Life Certificate platform for pensioners, launched in November 2014; the certificate is generated through Aadhaar-based biometric (iris/fingerprint) or face authentication.',
      'Face Authentication Technology was enabled for DLC in 2021 in collaboration with UIDAI and NIC, using a Google Play-hosted mobile app that works on standard Android phones.',
      'DLCs generated are digitally pushed to the Pension Disbursing Agency and available to the pensioner over SMS and email; the service is free of charge.',
      'Submission windows are typically November\u2013December each year; pensioners aged 80+ enjoy a longer annual window under DoPPW rules.',
      'Complementary rails: the UMANG app hosts Jeevan Pramaan, door-step banking by PSU banks and Common Service Centres (CSCs) extend reach to rural pensioners.',
    ],
    mainsPoints: [
      'DLC is a case study in digital public infrastructure: identity (Aadhaar) + mobile + open APIs replaced an in-person bureaucratic ritual \u2014 the governance lesson is process redesign, not digitisation of the old queue.',
      'Last-mile asymmetry remains: smartphone ownership, biometric failures among elderly fingers, and connectivity gaps mean assisted modes (CSCs, door-step camps) are not optional extras but the equity core of the programme.',
      'Pension administration is a concurrent burden \u2014 DoPPW\u2019s Central reforms matter only if State disbursing agencies adopt the same rails; interoperable standards are the federal ask.',
    ],
    additionalPoints: [
      'The pensioner base in India runs into crores across Central Government, State Governments and PSUs \u2014 the DoPPW\u2019s Anubhav and Bhavishya platforms sit alongside Jeevan Pramaan in the digital-pension stack.',
      'Face-authentication DLCs also reduce fraud: liveness detection and Aadhaar de-duplication close the \u201cdead pensioner\u201d leakage that manual verification occasionally missed.',
    ],
    keyTerms: [
      { term: 'Jeevan Pramaan', meaning: 'The Aadhaar-authenticated Digital Life Certificate platform for pensioners, launched 2014 by the Department of Pension & Pensioners\u2019 Welfare.' },
      { term: 'Face Authentication Technology', meaning: 'UIDAI-enabled liveness-checked face match on the DLC mobile app, allowing life certificates without fingerprints or office visits.' },
      { term: 'Common Service Centres', meaning: 'Village-level e-governance access points under the Digital India programme that assist pensioners in generating DLCs.' },
    ],
    practice: [
      {
        kind: 'prelims',
        question:
          'With reference to the Digital Life Certificate (Jeevan Pramaan) initiative, consider the following statements: 1) It was launched in 2014. 2) Life certificates can now be submitted using face authentication on a smartphone. 3) The service is available only at bank branches. Which of the statements given above are correct?',
        options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
        answerIndex: 0,
        explanation:
          'Jeevan Pramaan launched in November 2014 and face authentication was added in 2021. It is available through multiple channels \u2014 the mobile app, UMANG, CSCs and bank branches \u2014 not only banks.',
        gs: 'GS2',
      },
      {
        kind: 'mains',
        question:
          'Digital Life Certificates replace a physical ritual with an identity-based digital transaction. Evaluate what this reveals about India\u2019s digital public infrastructure model \u2014 and where the last-mile equity risks lie for elderly pensioners. (150 words)',
        explanation:
          'Structure: open with the DLC process shift; frame DPI as identity+mobile+APIs; assess assisted-mode channels (CSCs, door-step banking, UMANG) as the equity layer; note biometric failure and connectivity risks; conclude with interoperability between Central and State pension systems.',
        gs: 'GS2',
      },
    ],
    gsTags: ['GS2', 'GS3'],
    syllabusTags: ['Governance', 'E-Governance', 'Welfare Schemes'],
  },
  {
    id: 'iitf-2026-pragati-maidan-45th',
    date: '2026-11-14',
    title: '45th India International Trade Fair Opens at Pragati Maidan as MSMEs and State Pavilions Anchor the Show',
    category: 'Economy',
    source: 'Indian Express',
    isPib: false,
    hook: 'Pragati Maidan\u2019s biggest annual business-to-consumer stage returns \u2014 states sell their industrial story one pavilion at a time.',
    overview:
      'The 45th edition of the India International Trade Fair (IITF) has opened at the International Exhibition-cum-Convention Centre (IECC) complex, Pragati Maidan, New Delhi \u2014 the country\u2019s largest integrated trade fair, organised by the India Trade Promotion Organisation (ITPO). State pavilions, central ministries, MSMEs, handicrafts and food-processing exhibitors dominate the halls, with the fair doubling as a consumer-market test bed for Mission MSME schemes, ODOP products and export-ready clusters in the run-up to the festive season.',
    prelimsPoints: [
      'IITF is organised annually by the India Trade Promotion Organisation (ITPO), a Ministry of Commerce and Industry enterprise, at Pragati Maidan, New Delhi.',
      'The 2026 edition is the 45th IITF; the fair typically runs mid-November into late November with business days first, followed by public days.',
      'Pragati Maidan\u2019s IECC complex \u2014 inaugurated 2022 with the Bharat Mandapam convention centre \u2014 hosts the G20-era flagship venues and the fair\u2019s permanent halls.',
      'Exhibitor mix: State pavilions (industrial policy showcases), central ministries, MSME/DICs, handicrafts (EMPC), ODOP and GI-tagged products, food processing and startup pavilions.',
      'ITPO also runs regional trade fairs (e.g., IITM Chennai) and manages the venue-booking and export-promotion mandate under the Commerce Ministry.',
    ],
    mainsPoints: [
      'Trade fairs are demand-side policy: for MSMEs, a stall at IITF is the cheapest national market test \u2014 converting footfall into orders requires credit access (MUDRA), logistics and e-commerce onboarding to work together.',
      'State pavilions make competitive federalism visible: ODOP narratives, single-window pitches and investor desks at a Delhi venue quietly test which states can market their industrial story.',
      'The festive-season timing links fair sales to PM Vishwakarma and handicraft exports \u2014 artisan incomes depend on design intervention and GI branding, not just display space.',
    ],
    additionalPoints: [
      'Pragati Maidan sits beside the Delhi\u2013Meerut RRTS and Blue Line metro \u2014 the venue\u2019s accessibility is part of its consumer-fair economics.',
      'IITF\u2019s sector themes have tracked national missions year on year \u2014 from Make in India to Viksit Bharat \u2014 making the pavilion mix a quick read of policy priorities.',
    ],
    keyTerms: [
      { term: 'ITPO', meaning: 'India Trade Promotion Organisation \u2014 the Commerce Ministry\u2019s trade-fair agency that organises IITF and manages Pragati Maidan.' },
      { term: 'ODOP', meaning: 'One District One Product \u2014 the initiative identifying a signature product per district to build clusters, branding and export readiness.' },
      { term: 'Bharat Mandapam', meaning: 'The International Exhibition-cum-Convention Centre at Pragati Maidan, inaugurated in 2022 and host of the G20 Leaders\u2019 Summit.' },
    ],
    practice: [
      {
        kind: 'prelims',
        question:
          'The India International Trade Fair (IITF) is organised annually by: (a) FICCI (b) Confederation of Indian Industry (c) India Trade Promotion Organisation (d) Ministry of MSME',
        options: ['(a)', '(b)', '(c)', '(d)'],
        answerIndex: 2,
        explanation:
          'IITF is organised by ITPO, an enterprise of the Ministry of Commerce and Industry, at Pragati Maidan, New Delhi.',
        gs: 'GS3',
      },
      {
        kind: 'mains',
        question:
          'Trade fairs are often dismissed as ritual exhibitions. Argue how a national consumer fair like IITF can function as demand-side policy for MSMEs and artisan clusters, and what complementary reforms decide whether footfall converts into sustainable orders. (150 words)',
        explanation:
          'Structure: open with IITF\u2019s scale and organiser; frame demand-side policy (market access, buyer discovery); link to credit (MUDRA), logistics, e-commerce onboarding and GI/ODOP branding; conclude with design intervention and cluster-level competitiveness.',
        gs: 'GS3',
      },
    ],
    gsTags: ['GS3'],
    syllabusTags: ['Economy', 'MSMEs', 'Trade'],
  },
];
