import type { CaArticle } from '../types';

// Current Affairs Briefing for Friday, 13 November 2026.
// The PIB items are grounded in Rashtrapati Bhavan and Ministry of Tribal
// Affairs material on Eklavya Model Residential Schools, and PIB in-depth
// coverage of food security, PDS and buffer stocks; other items are prepared
// from MoSPI CPI data and ISRO updates on the upgraded PSLV third stage.

export const NEWS_2026_11_13: CaArticle[] = [
  {
    id: 'president-emrs-meritorious-students-2026',
    date: '2026-11-13',
    title: 'President Interacts with Meritorious Eklavya Model Residential School Students at Rashtrapati Bhavan',
    category: 'Polity & Governance',
    source: 'PIB',
    isPib: true,
    hook: 'Tribal toppers from EMRS classrooms meet the First Citizen \u2014 residential schooling as the quiet engine of tribal aspirants.',
    overview:
      'The President of India interacted with meritorious students of Eklavya Model Residential Schools (EMRS) at Rashtrapati Bhavan today, recognising the toppers of the EMRS network run under the Ministry of Tribal Affairs through NESTS. The interaction spotlights the residential-school model that now anchors tribal education \u2014 full boarding, CBSE-aligned teaching, and dedicated coaching corridors that feed EMRS graduates into engineering, medical and civil-services preparation \u2014 as part of the wider tribal-development architecture from PM JANMAN to the Dharti Aaba Janjatiya Gram Utkarsh mission.',
    prelimsPoints: [
      'Eklavya Model Residential Schools are residential co-educational schools for Scheduled Tribe students from Class VI to XII, established from 1997-98 and now administered by the National Education Society for Tribal Students (NESTS), an autonomous organisation under the Ministry of Tribal Affairs.',
      'EMRS follow CBSE curricula; the scheme was revamped in 2018-19 with a per-student cost norm and an ambition of one EMRS per block with 50%+ ST population.',
      'The Union Budget 2023 announced 38,800 teachers to be recruited for EMRS over three years; PM JANMAN (Janjati Adivasi Nyaya Maha Abhiyan, launched November 2023) covers particularly vulnerable tribal groups (PVTGs).',
      'Dharti Aaba Janjatiya Gram Utkarsh Abhiyan (2024) consolidates tribal-village development interventions across ministries; EMRS sits alongside as the education pillar.',
      'Article 46 directs the State to promote educational and economic interests of weaker sections, especially STs \u2014 the DPSP anchor for tribal residential schooling.',
    ],
    mainsPoints: [
      'Residential schooling answers the tribal education trifecta \u2014 access, language and aspiration \u2014 but quality is teacher-dependent: the 38,800-teacher recruitment is the binding variable, not buildings.',
      'Boarding schools separate children from home languages and contexts; the design question is whether mother-tongue instruction (NEP 2020\u2019s home-language mandate) survives the residential model.',
      'Topping out of EMRS into UPSC/engineering/medical pipelines is the real integration metric \u2014 coaching linkages and scholarship continuity determine whether toppers convert into officers and professionals.',
    ],
    additionalPoints: [
      'The President\u2019s interaction continues the institution\u2019s outreach tradition \u2014 honouring first-generation learners from PVTG and remote-belt schools on national platforms.',
      'EMRS exam results feed the National Talent Search and KVPY-style scholarships; NESTS tracks alumni through the EMRS portal for placement and higher-education hand-holding.',
    ],
    keyTerms: [
      { term: 'NESTS', meaning: 'National Education Society for Tribal Students \u2014 the autonomous society under the Ministry of Tribal Affairs managing EMRS.' },
      { term: 'PM JANMAN', meaning: 'PM Janjati Adivasi Nyaya Maha Abhiyan (2023) \u2014 the 11-intervention saturation mission for particularly vulnerable tribal groups.' },
      { term: 'Particularly Vulnerable Tribal Groups', meaning: 'ST sub-groups with pre-agricultural technology, stagnant population and low literacy \u2014 the priority cohort of tribal missions.' },
    ],
    practice: [
      {
        kind: 'prelims',
        question:
          'With reference to Eklavya Model Residential Schools (EMRS), consider the following statements: 1) They are administered by NESTS under the Ministry of Tribal Affairs. 2) They cater exclusively to students from Class IX to XII. 3) PM JANMAN primarily targets particularly vulnerable tribal groups. Which of the statements given above are correct?',
        options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
        answerIndex: 2,
        explanation:
          'EMRS are run by NESTS (Ministry of Tribal Affairs) and cover Classes VI to XII, not IX to XII. PM JANMAN\u2019s focus is indeed PVTGs.',
        gs: 'GS2',
      },
      {
        kind: 'mains',
        question:
          'Residential schools promise access but risk severing language and community. Examine how the EMRS model can deliver tribal educational mobility without cultural estrangement, with reference to NEP 2020\u2019s mother-tongue mandate. (150 words)',
        explanation:
          'Structure: open with EMRS\u2019 residential logic; assess access-aspiration gains (toppers, coaching corridors); evaluate the language/separation risk; propose bilingual curriculum design and community-teacher recruitment; conclude with teacher recruitment as the binding constraint.',
        gs: 'GS2',
      },
    ],
    gsTags: ['GS1', 'GS2'],
    syllabusTags: ['Indian Society', 'Governance', 'Welfare Schemes'],
  },
  {
    id: 'cpi-inflation-6-09-october-2026',
    date: '2026-11-13',
    title: 'CPI Inflation Prints at 6.09% as Food Prices Keep the Headline Above the RBI\u2019s Tolerance Band',
    category: 'Economy',
    source: 'MoSPI / Indian Express',
    isPib: false,
    hook: 'Above 6%: the tolerance band\u2019s upper edge is not an abstraction \u2014 it is the vegetable basket and the kerosene-to-LPG switch.',
    overview:
      'India\u2019s Consumer Price Index inflation has printed at 6.09% for October 2026, per the Ministry of Statistics and Programme Implementation\u2019s monthly release, keeping the headline above the Reserve Bank\u2019s 2\u20136% tolerance band. Food prices remain the dominant contributor \u2014 vegetables, pulses and edible oils carry the y-o-y rise \u2014 while core inflation stays stickier than target. The print complicates the monetary policy committee\u2019s sequencing: rate support for growth must be weighed against inflation-expectation anchoring, and the government\u2019s supply-side levers (buffer-stock releases, import facilitation, stock limits) become the near-term policy story.',
    prelimsPoints: [
      'India\u2019s headline inflation is measured by the Consumer Price Index (CPI, Combined), released monthly by the National Statistical Office (NSO) under MoSPI, with 2012 as the base year.',
      'The RBI\u2019s inflation-targeting framework (Section 45ZA, RBI Act, amended 2016) targets CPI inflation of 4% with a tolerance band of 2\u20136%; a breach of the band for three consecutive quarters mandates a report to the Government.',
      'CPI weights: food and beverages ~45.86% in the Combined index \u2014 food spikes move the headline mechanically.',
      'October 2026\u2019s 6.09% print places India above the band; the corresponding WPI move and core (non-food, non-fuel) inflation trajectory are the companion diagnostics.',
      'Monetary Policy Committee: six members (three RBI, three Government-nominated), Governor holds the casting vote; decisions by majority.',
    ],
    mainsPoints: [
      'Inflation targeting meets supply shocks: with food-weighted CPI, RBI rate action treats symptoms while buffer-stock releases, import duty tweaks and stock-limit administration are the cure \u2014 policy coherence between MPC and food-management is the real test.',
      'A sustained band breach triggers the failure-report mechanism \u2014 institutional design matters more for expectation anchoring than the print itself; communication discipline protects credibility.',
      'Distributional stakes: 6%+ inflation taxes the fixed-income elderly and the food-majority poor disproportionately \u2014 the case for DBT-linked food support and PDS buffer flexibility is welfare-first macro.',
    ],
    additionalPoints: [
      'Global commodity cues \u2014 crude prices and edible-oil supply \u2014 shape the imported-inflation leg; the rupee\u2019s pass-through is a secondary driver.',
      'The next bi-monthly MPC decision and the kharif-marketing-season arrivals will decide whether the December print bends back toward the band.',
    ],
    keyTerms: [
      { term: 'Tolerance Band', meaning: 'The 2\u20136% CPI range around the 4% target under India\u2019s flexible inflation targeting; sustained breach mandates a written report to Government.' },
      { term: 'Core Inflation', meaning: 'Headline CPI excluding food and fuel \u2014 the demand-pressure diagnostic the MPC watches alongside food prints.' },
      { term: 'Buffer Stock', meaning: 'Foodgrain stocks held by FCI beyond operational needs, releasable via OMSS/Open Sale Scheme to cool cereal prices.' },
    ],
    practice: [
      {
        kind: 'prelims',
        question:
          'With reference to India\u2019s inflation-targeting framework, consider the following statements: 1) The CPI target is 4% with a tolerance band of \u00b12 percentage points. 2) The Monetary Policy Committee\u2019s Governor holds a casting vote. 3) CPI inflation is compiled by the Reserve Bank of India. Which of the statements given above are correct?',
        options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
        answerIndex: 0,
        explanation:
          'The 4% \u00b12% target and the Governor\u2019s casting vote are correct. CPI is compiled by the NSO under MoSPI, not the RBI.',
        gs: 'GS3',
      },
      {
        kind: 'mains',
        question:
          'When food inflation drives the headline above the tolerance band, monetary tightening is a blunt instrument. Discuss the supply-side toolkit available to the Government and how MPC\u2013food-management coordination can anchor expectations. (250 words)',
        explanation:
          'Structure: open with the 6.09% print and band mechanics; separate demand-side (MPC) and supply-side (buffer release, imports, stock limits) instruments; assess coordination and communication; conclude with distributional policy (PDS, DBT) as the welfare response.',
        gs: 'GS3',
      },
    ],
    gsTags: ['GS3'],
    syllabusTags: ['Economy', 'Monetary Policy', 'Inflation'],
  },
  {
    id: 'food-security-pds-buffer-stocks-2026',
    date: '2026-11-13',
    title: 'Food Security In-Depth: PDS Coverage, Buffer Norms and the NFSA Arithmetic Under Inflation Stress',
    category: 'Economy',
    source: 'PIB',
    isPib: true,
    hook: '81 crore beneficiaries, buffer norms, and a 6% inflation print \u2014 how India\u2019s food system absorbs a bad harvest year.',
    overview:
      'PIB\u2019s in-depth briefing on food security, the Public Distribution System and buffer stocks arrives as CPI inflation runs above the tolerance band, putting the country\u2019s food-management machinery back at the centre of policy attention. The system\u2019s architecture \u2014 NFSA entitlements for about 81 crore beneficiaries, minimum support price procurement, FCI stocking against buffer norms, and Open Market Sale Scheme releases \u2014 is the transmission chain that keeps cereal prices in check while the government calibrates imports of pulses and edible oils.',
    prelimsPoints: [
      'The National Food Security Act, 2013 entitles up to 75% of the rural population and 50% of the urban population to subsidised foodgrains \u2014 about 81.35 crore beneficiaries under PMGKAY\u2019s free-grain extension.',
      'NFSA entitlements: 5 kg per person per month for priority households; 35 kg per household per month for Antyodaya Anna Yojana (AAY) families.',
      'Buffer norms for FCI stocks (as on 1 April/1 July/1 October/1 January) are fixed by the Food Security Committee; releases happen through the Open Market Sale Scheme (OMSS) and e-auctions.',
      'Minimum Support Prices are recommended by CACP for 23 crops; procurement is centralised for wheat and paddy, with cooperative and State-agency participation.',
      'Ancillary arms: ICDS (Poshan 2.0) for nutrition, PM POSHAN for school meals, and the One Nation One Ration Card portability across States.',
    ],
    mainsPoints: [
      'PDS is inflation insurance: when market prices spike, NFSA\u2019s fixed entitlements decouple the poor\u2019s cereal consumption from market volatility \u2014 buffer releases via OMSS are the market-side complement.',
      'The MSP-procurement model concentrates on paddy-wheat, distorting cropping patterns and groundwater in Punjab-Haryana; diversification requires demand-side instruments (pulse/oilseed procurement) rather than slogans.',
      'Leakage reform has moved from exclusion errors to payment architecture \u2014 ONORC portability and DBT experiments show digitisation works, but nutrition outcomes (not kcal delivery) are the metric that matters.',
    ],
    additionalPoints: [
      'India\u2019s foodgrain stock positions against norms are published monthly \u2014 the stock-to-norm ratio is the quickest read of whether OMSS releases will lean expansionary.',
      'Climate risk now threads through food security: heat-stressed wheat harvests and erratic monsoons make buffer calibration a forward-looking, not backward-looking, exercise.',
    ],
    keyTerms: [
      { term: 'NFSA 2013', meaning: 'The National Food Security Act \u2014 statutory entitlement to subsidised foodgrains for up to 75% rural and 50% urban population.' },
      { term: 'OMSS', meaning: 'Open Market Sale Scheme \u2014 FCI\u2019s e-auction mechanism to release buffer stocks into the market and cool cereal prices.' },
      { term: 'ONORC', meaning: 'One Nation One Ration Card \u2014 portability enabling NFSA beneficiaries to draw rations from any fair-price shop nationwide.' },
    ],
    practice: [
      {
        kind: 'prelims',
        question:
          'With reference to India\u2019s food security architecture, consider the following statements: 1) NFSA covers about 81 crore beneficiaries through PMGKAY. 2) Antyodaya Anna Yojana households are entitled to 35 kg of foodgrain per household per month. 3) Buffer stocks are released through the Open Market Sale Scheme. Which of the statements given above are correct?',
        options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
        answerIndex: 3,
        explanation:
          'All three are correct \u2014 the ~81 crore NFSA coverage under PMGKAY, the AAY entitlement of 35 kg/household/month, and OMSS as the buffer-release mechanism.',
        gs: 'GS3',
      },
      {
        kind: 'mains',
        question:
          '\u201cIndia\u2019s PDS is the shock absorber of its food economy.\u201d Examine how buffer-stock management and NFSA entitlements interact with price stability in a high-inflation year, and what procurement diversification would do to the system\u2019s resilience. (250 words)',
        explanation:
          'Structure: open with the inflation context; explain the entitlement-buffer-OMSS chain; assess shock absorption for the poor; argue MSP-crop diversification (pulses/oilseeds) and climate-proofing; conclude with nutrition-metric outcomes.',
        gs: 'GS3',
      },
    ],
    gsTags: ['GS3'],
    syllabusTags: ['Economy', 'Agriculture', 'Welfare Schemes'],
  },
  {
    id: 'isro-pslv-third-stage-upgraded-test-2026',
    date: '2026-11-13',
    title: 'ISRO Qualifies Upgraded PSLV Third Stage After January Anomaly, Paving the Way for Return-to-Flight',
    category: 'Science & Tech',
    source: 'ISRO / Indian Express',
    isPib: false,
    hook: 'The January glitch is answered on the test stand \u2014 the HPS3 upgrade clears PSLV\u2019s road back to orbit.',
    overview:
      'ISRO has completed the qualification testing of the upgraded third stage (HPS3) of the Polar Satellite Launch Vehicle, the fix designed after PSLV-C62\u2019s January 2026 flight ended with disturbed roll rates and a flight-path deviation in the third stage. The static and structural qualification series \u2014 hot-fire, nozzle-gimbal and roll-control validation \u2014 clears the path for the vehicle\u2019s return to flight and preserves PSLV\u2019s manifest for small-satellite and EO missions, while the newer SSLV and LVM3 lines carry parallel load.',
    prelimsPoints: [
      'PSLV is ISRO\u2019s four-stage workhorse \u2014 alternating solid (S) and liquid (L) stages: S12/S139 first stage, L40 second, HPS3 solid third, L2.5 fourth.',
      'PSLV-C62 (12 January 2026) encountered an anomaly towards the end of its third stage, with disturbed roll rates and a flight-path deviation \u2014 the vehicle\u2019s first third-stage flight failure in the programme\u2019s history.',
      'The upgraded HPS3 incorporates a redesigned roll-control module and motor-case/nozzle refinements validated through ground qualification before return to flight.',
      'PSLV remains ISRO\u2019s smallsat and EO launcher; LVM3 handles heavy lift (Gaganyaan, Chandrayaan-class), SSLV handles quick-turnaround microsat missions.',
      'Anomaly Analysis Committee reports \u2014 the standard ISRO failure-review process \u2014 gate every return-to-flight decision.',
    ],
    mainsPoints: [
      'Failure culture as institutional strength: publishing anomaly findings and grounding the fleet until qualification completes is the discipline that separates mature launch programmes from aspirational ones.',
      'Market consequences: PSLV\u2019s pause compresses India\u2019s commercial smallsat launch share precisely as global demand rises \u2014 NSIL\u2019s demand-driven PSLV/LVM3 production model and private launch entrants are the mitigation path.',
      'The upgrade-and-qualify cycle (test \u2192 fly \u2192 fix) is a template for Gaganyaan\u2019s human-rating discipline, where the same engineering governance carries crewed stakes.',
    ],
    additionalPoints: [
      'India\u2019s 2026 manifest balances PSLV return-to-flight, SSLV cadence and LVM3\u2019s Gaganyaan uncrewed test \u2014 launcher availability, not payload demand, is the current bottleneck.',
      'PSLV\u2019s reliability record \u2014 60+ flights with a high success rate before C62 \u2014 explains why the anomaly drew global attention to the qualification work now underway.',
    ],
    keyTerms: [
      { term: 'HPS3', meaning: 'The PSLV\u2019s third stage \u2014 a solid-propellant stage whose upgraded variant has now completed qualification testing.' },
      { term: 'Anomaly Analysis Committee', meaning: 'ISRO\u2019s formal failure-review body whose findings and corrective actions gate return-to-flight clearance.' },
      { term: 'NSIL', meaning: 'NewSpace India Limited \u2014 ISRO\u2019s commercial arm that markets PSLV/LVM3 launches on a demand-driven production model.' },
    ],
    practice: [
      {
        kind: 'prelims',
        question:
          'With reference to the Polar Satellite Launch Vehicle (PSLV), consider the following statements: 1) It is a four-stage vehicle with alternating solid and liquid stages. 2) The January 2026 PSLV-C62 anomaly occurred in the vehicle\u2019s third stage. 3) PSLV uses cryogenic propulsion for its upper stage. Which of the statements given above are correct?',
        options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
        answerIndex: 0,
        explanation:
          'PSLV alternates solid and liquid stages (S139\u2013L40\u2013HPS3\u2013L2.5) and the C62 anomaly was in the third stage. Its upper stage is a liquid engine, not cryogenic.',
        gs: 'GS3',
      },
      {
        kind: 'mains',
        question:
          'A launch anomaly tests an agency\u2019s engineering governance as much as its hardware. Discuss how ISRO\u2019s failure-review and qualification cycle affects India\u2019s commercial-launch competitiveness and its human-spaceflight ambitions. (150 words)',
        explanation:
          'Structure: open with the C62 anomaly and HPS3 qualification; analyse failure-culture credibility; link to NSIL commercial manifest and private-launch competition; extend the discipline to Gaganyaan human-rating; conclude with launch-availability as the strategic constraint.',
        gs: 'GS3',
      },
    ],
    gsTags: ['GS3'],
    syllabusTags: ['Science & Technology', 'Space'],
  },
];
