import type { CaArticle } from '../types';

// Current Affairs Briefing for Thursday, 12 November 2026.
// The PIB items are grounded in Cabinet approvals of the day (Nutrient Based
// Subsidy for Rabi 2026, the critical-minerals capex support scheme, and the
// energy-storage viability gap funding); the defence item is prepared from
// Indian Express coverage of the Indian Air Force commanders' conference.

export const NEWS_2026_11_12: CaArticle[] = [
  {
    id: 'cabinet-nbs-rabi-2026',
    date: '2026-11-12',
    title: 'Cabinet Approves Nutrient Based Subsidy Rates for Rabi 2026 \u2014 Balanced Fertilisation on the Sowing Clock',
    category: 'Agriculture',
    source: 'PIB',
    isPib: true,
    hook: 'Subsidy per nutrient, not per bag: the Rabi NBS decision prices soil health into the sowing season.',
    overview:
      'The Union Cabinet has approved the Nutrient Based Subsidy (NBS) rates for Phosphatic and Potassic (P&K) fertilisers for the Rabi 2026 season, continuing the subsidy regime that prices nitrogen, phosphorus, potash and sulphur per kilogram rather than subsidising the finished bag. The decision arrives mid-sowing \u2014 wheat, mustard, gram and the rabi pulse complex are in the ground across the northern plains \u2014 and the NBS arithmetic decides how far secondary and micronutrients (sulphur, zinc) travel into farmer choice, the quiet policy lever for India\u2019s unbalanced soil-nutrient profile.',
    prelimsPoints: [
      'NBS, implemented from April 2010, covers Phosphatic and Potassic fertilisers (DAP, MOP, NPK complexes); subsidy is notified per kg of N, P, K and S instead of an MRP-based blanket.',
      'Urea remains outside NBS: it is subsidised under the New Pricing Scheme with a statutorily fixed MRP \u2014 the price distortion that skews nitrogen overuse.',
      'Rabi season: October\u2013March cropping window \u2014 wheat, mustard, gram, barley, rabi maize and the rabi pulses; NBS rates for the season guide the Kharif-Rabi subsidy cycle.',
      'PM-PRANAM (2023) incentivises States to reduce chemical fertiliser use by subsidising alternative city-compost and bio-fertiliser promotion from the savings of fertiliser subsidy.',
      'Soil Health Card scheme (2015) provides crop-wise nutrient recommendations \u2014 the demand-side signal NBS rates are designed to nudge.',
    ],
    mainsPoints: [
      'The NBS-versus-urea asymmetry is the design flaw: nutrient-balanced fertilisation requires either bringing urea under nutrient pricing (the Neem-coated and direct-benefit experiments) or strengthening soil-test-driven advisory.',
      'Fiscal weight: fertiliser subsidy is among the largest non-merit subsidies \u2014 NBS rates are re-notified annually with international price volatility, making the phosphoric-acid and potash import bill a macro variable.',
      'Micronutrient blindness: India\u2019s soils show widespread sulphur, zinc and boron deficiency \u2014 NBS\u2019s inclusion of sulphur and the fortified-fertiliser push is the corrective lever if extension actually reaches the farm gate.',
    ],
    additionalPoints: [
      'Direct Benefit Transfer for fertilisers \u2014 sale recorded at the POS device linked to Aadhaar \u2014 has cleaned the leak channel, shifting the policy problem from diversion to imbalance.',
      'Rabi 2026\u2019s rate sheet lands amid global potash price swings and energy-linked ammonia costs \u2014 import dependency for MOP nears 100%, a strategic vulnerability.',
    ],
    keyTerms: [
      { term: 'Nutrient Based Subsidy', meaning: 'The 2010 regime subsidising P&K fertilisers per kilogram of nutrient (N/P/K/S), with rates notified annually before Kharif and Rabi.' },
      { term: 'PM-PRANAM', meaning: 'PM Promotion of Alternate Nutrients and Agriculture Management \u2014 the scheme rewarding States that cut chemical fertiliser consumption.' },
      { term: 'Soil Health Card', meaning: 'The scheme issuing farm-wise soil-test reports with nutrient recommendations to correct over-application of nitrogen.' },
    ],
    practice: [
      {
        kind: 'prelims',
        question:
          'With reference to the Nutrient Based Subsidy (NBS) scheme, consider the following statements: 1) It covers phosphatic and potassic fertilisers with subsidy notified per kilogram of nutrient. 2) Urea is also marketed under the NBS regime. 3) NBS was implemented from April 2010. Which of the statements given above are correct?',
        options: ['1 and 2 only', '1 and 3 only', '2 and 3 only', '1, 2 and 3'],
        answerIndex: 1,
        explanation:
          'NBS covers P&K fertilisers since 2010; urea remains outside it under a fixed-MRP regime, which is precisely the imbalance critics cite.',
        gs: 'GS3',
      },
      {
        kind: 'mains',
        question:
          'Fertiliser subsidy buys votes and imbalances alike. Examine how the NBS\u2013urea asymmetry distorts soil nutrient use, and evaluate the reform options \u2014 urea under nutrient pricing, DBT, and PM-PRANAM-style incentives. (250 words)',
        explanation:
          'Structure: open with the Rabi NBS approval; explain the per-nutrient logic; diagnose the urea exception\u2019s nitrogen overuse and groundwater cost; assess DBT, neem-coating and direct nutrient pricing; conclude with soil-health extension as the demand-side fix.',
        gs: 'GS3',
      },
    ],
    gsTags: ['GS3'],
    syllabusTags: ['Agriculture', 'Subsidies', 'Economy'],
  },
  {
    id: 'cabinet-critical-minerals-capex-2026',
    date: '2026-11-12',
    title: 'Cabinet Clears \u20b92,814 Crore Capex Support Scheme to Build the Critical-Minerals Value Chain',
    category: 'Economy',
    source: 'PIB',
    isPib: true,
    hook: 'From mineral to magnet: the capex scheme underwrites the middle of the critical-minerals chain \u2014 where India has none.',
    overview:
      'The Union Cabinet has approved a Capital Expenditure Support Scheme with an outlay of \u20b92,814 crore to promote the critical-minerals value chain \u2014 targeting refining, processing and downstream manufacturing stages that turn mined ore into battery-grade chemicals, magnets and components. The scheme complements the auction pipeline of critical-mineral blocks under the Mines and Minerals Act amendments and KABIL\u2019s overseas asset push, aiming to compress India\u2019s import dependence on lithium, cobalt, rare earths and the EV-and-defence components built from them.',
    prelimsPoints: [
      'The Cabinet-approved capex support scheme carries an outlay of \u20b92,814 crore to incentivise domestic refining, processing and downstream capacity across the critical-minerals value chain.',
      'The National Critical Mineral Mission (NCMM), approved in 2024, coordinates the full-chain push \u2014 exploration, auction, processing, recycling and overseas acquisition.',
      'Critical minerals list: India notified 30 critical minerals (2023) \u2014 lithium, cobalt, nickel, rare earths among them; 24 of these were opened for auction under the MMDR amendment, 2023.',
      'KABIL (Khanij Bidesh India Ltd) \u2014 a joint venture of NALCO, HCL and MECL \u2014 acquires overseas critical-mineral assets; recent agreements cover lithium blocks in Argentina and critical minerals in Australia and Africa.',
      'Demand drivers: EV transition (FAME/PM E-DRIVE), battery storage tenders, electronics manufacturing (PLI), defence systems and solar modules \u2014 the minerals are the input chokepoints.',
    ],
    mainsPoints: [
      'Mid-chain, not mining, is India\u2019s gap: ore auctions without refining capacity export value-added jobs to China \u2014 capex support targets exactly the missing conversion stage where policy must build domestic capability.',
      'Critical minerals are now a security variable: defence magnets, guidance systems and energy storage depend on imported lithium and rare earths \u2014 the scheme reads as supply-chain de-risking, not industrial policy alone.',
      'Recycling is the fastest domestic \u201cmine\u201d: battery-recycling capacity for cobalt, lithium and nickel can substitute imports at lower capital intensity \u2014 the scheme\u2019s downstream incentives should privilege circularity.',
    ],
    additionalPoints: [
      'India\u2019s mineral-security cooperation now includes the Minerals Security Partnership (joined 2023) \u2014 the capex scheme aligns domestic incentives with allied-supply-chain standards.',
      'Rare-earth processing is dominated globally by China \u2014 India\u2019s monazite beach-sand reserves give a mining base, but separation technology is the bottleneck the scheme\u2019s capex support addresses.',
    ],
    keyTerms: [
      { term: 'National Critical Mineral Mission', meaning: 'The 2024 whole-of-government mission covering exploration, auctions, processing, recycling and overseas acquisition of critical minerals.' },
      { term: 'KABIL', meaning: 'Khanij Bidesh India Limited \u2014 the PSU joint venture acquiring and developing critical-mineral assets abroad.' },
      { term: 'Minerals Security Partnership', meaning: 'The 14-country coalition (India joined 2023) building resilient critical-mineral supply chains among partner nations.' },
    ],
    practice: [
      {
        kind: 'prelims',
        question:
          'With reference to India\u2019s critical-minerals policy, consider the following statements: 1) The National Critical Mineral Mission was approved in 2024. 2) KABIL was formed to acquire critical-mineral assets abroad. 3) The MMDR amendment, 2023 opened lithium and cobalt blocks for private auction. Which of the statements given above are correct?',
        options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
        answerIndex: 3,
        explanation:
          'All three are correct \u2014 the NCMM (2024), KABIL\u2019s overseas mandate, and the MMDR (Amendment) Act 2023 that de-listed six minerals and enabled critical-mineral block auctions.',
        gs: 'GS3',
      },
      {
        kind: 'mains',
        question:
          '\u201cIndia has the ore but not the chain.\u201d Examine the strategic significance of capex support for the critical-minerals value chain in the context of energy transition, defence manufacturing and China\u2019s mid-chain dominance. (250 words)',
        explanation:
          'Structure: open with the \u20b92,814 crore approval; map the value chain (mining\u2013refining\u2013components); diagnose the mid-chain gap; assess EV/defence/electronics demand pull; argue recycling and MSP-style alliances as complements; conclude with supply-chain security framing.',
        gs: 'GS3',
      },
    ],
    gsTags: ['GS3'],
    syllabusTags: ['Economy', 'Industry', 'Internal Security'],
  },
  {
    id: 'cabinet-vgf-energy-storage-2026',
    date: '2026-11-12',
    title: 'Cabinet Approves \u20b914,500 Crore Viability Gap Funding for 92 GWh of Battery Energy Storage',
    category: 'Economy',
    source: 'PIB',
    isPib: true,
    hook: 'Storage at grid scale: 92 GWh of BESS gets viability money \u2014 the missing stabiliser of a 500-GW renewables target.',
    overview:
      'The Union Cabinet has approved a Viability Gap Funding (VGF) scheme of \u20b914,500 crore to support the installation of 92 GWh of Battery Energy Storage Systems (BESS) across the country. The scheme underwrites the capital cost of grid-connected storage projects that absorb daytime solar surpluses and discharge into the evening peak \u2014 the technical keystone for integrating India\u2019s expanding renewable fleet toward the 500 GW non-fossil capacity target for 2030, and a direct jobs-and-manufacturing signal for the domestic cell industry under PLI.',
    prelimsPoints: [
      'The Cabinet approved \u20b914,500 crore of Viability Gap Funding to support 92 GWh of Battery Energy Storage Systems (BESS) grid-wide.',
      'VGF is a capital-cost grant mechanism under the Scheme for Financial Support to PPP Infrastructure (2004), typically covering up to 40% of project capital cost \u2014 here adapted for storage tenders.',
      'BESS discharges shift solar generation into the evening peak \u2014 the mechanism that converts variable renewable energy into dispatchable supply.',
      'India\u2019s 2030 target: 500 GW of non-fossil capacity under the updated NDC; storage alongside pumped hydro and grid upgrades is the integration backbone.',
      'The National Electricity Plan (Transmission) projects ~47 GW/210 GWh of BESS requirement by 2031-32 \u2014 the VGF tranches are the demand-pull instrument.',
    ],
    mainsPoints: [
      'Storage is the new peaking capacity: VGF monetises the evening-peak stabiliser that gas peakers once provided \u2014 the tariff design (levelised storage cost vs peak coal) decides the transition\u2019s economics.',
      'Domestic value capture: VGF tenders with local-content conditions pull the PLI-anchored cell industry into grid-scale demand \u2014 without manufacturing linkage, the subsidy imports batteries and exports jobs.',
      'Distribution utilities are the pivot: storage sits in the generation-transmission mix, but its tariff recovery runs through DISCOM balance sheets already stressed \u2014 billing and ancillary-service market design is the governance test.',
    ],
    additionalPoints: [
      'The \u20b914,500 crore outlay follows earlier VGF tranches for storage announced in 2023-24, scaling the mechanism as renewable penetration deepens.',
      'Ancillary-market reforms \u2014 frequency regulation payments and deviant-discharge settlement \u2014 make BESS revenue models bankable beyond the VGF grant.',
    ],
    keyTerms: [
      { term: 'Viability Gap Funding', meaning: 'Central capital grant support (up to 40% of project cost under the PPP scheme) to make infrastructure projects financially viable \u2014 here applied to BESS tenders.' },
      { term: 'Battery Energy Storage System', meaning: 'Grid-connected battery plants that store surplus generation and discharge on demand, enabling renewable-energy integration.' },
      { term: 'Non-Fossil Capacity Target', meaning: 'India\u2019s NDC commitment of 500 GW non-fossil installed capacity by 2030, half of the projected electricity mix.' },
    ],
    practice: [
      {
        kind: 'prelims',
        question:
          'With reference to the Viability Gap Funding (VGF) scheme for battery energy storage, consider the following statements: 1) VGF is a capital-cost support mechanism for infrastructure projects. 2) Battery storage helps integrate variable renewable energy by shifting solar surpluses to evening peaks. 3) India\u2019s updated NDC targets 500 GW of non-fossil capacity by 2030. Which of the statements given above are correct?',
        options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
        answerIndex: 3,
        explanation:
          'All three are correct \u2014 VGF as capital support, BESS as the renewable-integration mechanism, and the 500 GW NDC target.',
        gs: 'GS3',
      },
      {
        kind: 'mains',
        question:
          'Energy storage is described as the keystone of India\u2019s renewable transition. Evaluate how VGF-backed BESS deployment alters the economics of peaking power, and what market and DISCOM reforms determine whether the subsidy buys durable capacity. (250 words)',
        explanation:
          'Structure: open with the \u20b914,500 crore/92 GWh approval; explain the storage-peaking substitution logic; assess manufacturing linkage via PLI; discuss ancillary markets and DISCOM tariff recovery; conclude with storage as transition infrastructure.',
        gs: 'GS3',
      },
    ],
    gsTags: ['GS3'],
    syllabusTags: ['Economy', 'Energy', 'Environment'],
  },
  {
    id: 'iaf-commanders-conference-2026',
    date: '2026-11-12',
    title: 'IAF Commanders\u2019 Conference: Raksha Mantri Calls for Sharper Offensive and Defensive Edge',
    category: 'Defence & Security',
    source: 'Indian Express',
    isPib: false,
    hook: 'One airpower, two directions: the commanders\u2019 meet briefs offence and defence in the same breath.',
    overview:
      'Addressing the Indian Air Force commanders\u2019 conference in New Delhi on 12 November, Raksha Mantri Rajnath Singh urged the force to strengthen both the offensive and defensive aspects of its airpower \u2014 pairing strike capability with layered air defence \u2014 as the force absorbs the lessons of recent global air campaigns and accelerates indigenous induction under Atmanirbhar Bharat. The conference reviewed force structuring toward the integrated Air Defence network, 4.5-generation fleet consolidation, drone and counter-drone integration, and the joint-theatre command architecture in progress.',
    prelimsPoints: [
      'The Indian Air Force\u2019s semi-annual Commanders\u2019 Conference reviews operations, force planning and capability roadmaps; the Raksha Mantri traditionally addresses the closing session.',
      'IAF\u2019s offensive-defensive duality: deep-strike and air-combat capability on one side; integrated air-defence layers (S-400 squadrons, SAMs, AWACS, ground radars) on the other.',
      'Atmanirbhar induction lines: Tejas Mk1A orders (83+ additional aircraft), LCA Mk2 development, HTT-40 trainers, and the joint C-295 transport programme with Tata.',
      'The Integrated Air Command and Control System (IACCS) links radars, AWACS and weapon systems into a common air picture across commands.',
      'Theaterisation: the integrated theatre command architecture \u2014 an Air Defence Command among the proposed structures \u2014 remains under joint doctrine development.',
    ],
    mainsPoints: [
      'Airpower doctrine is converging on attrition-averse precision: the lessons of recent conflicts (drone-heavy saturations, integrated air defence) push IAF toward magazine depth \u2014 more stand-off weapons, more interception layers, faster replenishment.',
      'Indigenous capability is a readiness variable: Tejas Mk1A deliveries and engine timelines (Kaveri programme, F404 import dependency) determine fleet numbers \u2014 Atmanirbhar Bharat must be measured in squadrons, not slogans.',
      'Theatreisation tension: airpower is inherently joint but indivisible \u2014 the commanders\u2019 debate over an Air Defence Command versus functional air commands tests India\u2019s civil-military integration model.',
    ],
    additionalPoints: [
      'Counter-UAS is the fastest-growing layer: drone incursions on borders and critical infrastructure have pushed radar coverage, jamming and hard-kill systems to acquisition priority.',
      'The conference\u2019s focus on offensive-defensive balance aligns with the Air Defence network expansion \u2014 S-400 deliveries, MR-SAM squadrons and Akash regiments building the mid-tier.',
    ],
    keyTerms: [
      { term: 'IACCS', meaning: 'Integrated Air Command and Control System \u2014 the IAF\u2019s networked air-picture and weapon-control backbone.' },
      { term: 'Theaterisation', meaning: 'The ongoing reorganisation of the Armed Forces into integrated theatre commands for joint operations.' },
      { term: 'Atmanirbhar Bharat (Defence)', meaning: 'The indigenisation drive \u2014 positive-indemnity lists, iDEX innovation and domestic manufacture of aircraft, missiles and sensors.' },
    ],
    practice: [
      {
        kind: 'prelims',
        question:
          'With reference to India\u2019s air-defence and airpower modernisation, consider the following statements: 1) The Integrated Air Command and Control System networks IAF sensors and weapons. 2) The S-400 system is an Indian Army air-defence procurement. 3) Tejas Mk1A is an indigenous light combat aircraft variant in IAF service. Which of the statements given above are correct?',
        options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
        answerIndex: 2,
        explanation:
          'IACCS and Tejas Mk1A are correct. The S-400 squadrons were procured for the Indian Air Force, not the Army.',
        gs: 'GS3',
      },
      {
        kind: 'mains',
        question:
          'Modern airpower must be built in two directions at once \u2014 offensive depth and defensive density. Discuss how India\u2019s doctrine, force structure and indigenisation programme answer this dual requirement, and where the theatre-command reform fits in. (250 words)',
        explanation:
          'Structure: open with the commanders\u2019 conference call; map the offensive layer (Tejas, stand-off weapons) and defensive layer (IACCS, S-400/MR-SAM, counter-UAS); assess Atmanirbhar readiness variables; evaluate theatreisation models; conclude with jointness as doctrine.',
        gs: 'GS3',
      },
    ],
    gsTags: ['GS3'],
    syllabusTags: ['Internal Security', 'Defence'],
  },
];
