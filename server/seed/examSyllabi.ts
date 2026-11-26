import type { ExamHub, ExamUnit } from '../../src/types/esphere.ts';
import { DETAILED_EXAM_NOTES } from './examDetailedNotes.ts';
import { VERIFIED_YOUTUBE_VIDEOS } from './verifiedVideos.ts';

type RawExamUnit = Omit<ExamUnit, 'detailedNotes'>;
type RawExamHub = Omit<ExamHub, 'papers'> & {
  papers: (Omit<ExamHub['papers'][number], 'units'> & { units: RawExamUnit[] })[];
};

const RAW_SEED_EXAMS: RawExamHub[] = [
  {
    id: 'ugc-net',
    name: 'UGC NET CS',
    fullName: 'NTA UGC NET Computer Science & Applications (Code 87)',
    authority: 'National Testing Agency (NTA)',
    description:
      'Complete official syllabus coverage across all 10 units of Paper 1 (Teaching & Research Aptitude) and all 10 units of Paper 2 (Computer Science & Applications — Code 87).',
    patternSummary: 'Paper 1: 50 Qs (100 Marks) · Paper 2: 100 Qs (200 Marks) · 3 Hours · No Negative Marking',
    papers: [
      {
        id: 'net-paper-1',
        examId: 'ugc-net',
        name: 'Paper 1 — General Teaching & Research Aptitude',
        code: 'Paper 1 (Common)',
        description: 'All 10 mandatory units testing pedagogy, research methodology, comprehension, communication, reasoning, ICT, environment, and Indian higher education.',
        units: [
          {
            id: 'net-p1-u1',
            paperId: 'net-paper-1',
            unitNumber: 'Unit I',
            title: 'Teaching Aptitude',
            weightageHint: '5 Qs · 10 Marks',
            syllabusTopics: [
              'Teaching: Concept, Objectives, Levels of teaching (Memory, Understanding, Reflective)',
              'Learner characteristics: Adolescent and adult learners (academic, social, emotional, cognitive)',
              'Factors affecting teaching related to Teacher, Learner, Support material, Instructional facilities',
              'Methods of teaching: Teacher-centred vs Learner-centred; Offline vs Online (SWAYAM, SWAYAMPRABHA, MOOCs)',
              'Evaluation Systems: Formative, Summative, Diagnostic, Choice Based Credit System (CBCS), CBT',
            ],
            tutorialSummary:
              'Teaching Aptitude focuses on Bloom taxonomy domains (Cognitive, Affective, Psychomotor), Herbart/Morrison/Hunt levels of teaching, and modern learner-centric digital platforms like SWAYAM (4 quadrants).',
            shortNotes: [
              'Memory Level (Herbart): rote recall; Understanding Level (Morrison): mastery of concepts; Reflective Level (Hunt): problem-solving & critical inquiry.',
              'SWAYAM 4 Quadrants: Video lectures, Specially prepared downloadable reading material, Self-assessment tests/quizzes, Online discussion forum.',
              'Formative evaluation occurs DURING instruction for feedback; Summative occurs AT THE END for grading.',
            ],
            importantExamNotes: [
              'Maxims of Teaching: Known to Unknown, Simple to Complex, Concrete to Abstract, Inductive to Deductive.',
              'Norm-Referenced Test compares students against peers; Criterion-Referenced Test measures mastery against fixed standards.',
            ],
            video: {
              title: 'UGC NET Paper 1 Teaching Aptitude Complete Revision',
              youtubeUrl: 'https://www.youtube.com/watch?v=A03oI0znAoc',
              videoId: 'A03oI0znAoc',
              channel: 'Academic Revision Series',
              duration: '42:10',
              rationale: 'Covers levels of teaching, Bloom taxonomy verbs, SWAYAM quadrants, and CBCS evaluation distinctions concisely.',
            },
            selfCheck: [
              {
                id: 'q-p1-u1-1',
                prompt: 'Which level of teaching emphasizes independent problem-solving and critical inquiry?',
                options: ['Memory Level (Herbart)', 'Understanding Level (Morrison)', 'Reflective Level (Hunt)', 'Autonomous Development Level'],
                correctIndex: 2,
                explanation: 'Hunt Reflective Level is the highest cognitive level of teaching, focusing on hypothesis testing and independent problem solving.',
              },
            ],
          },
          {
            id: 'net-p1-u2',
            paperId: 'net-paper-1',
            unitNumber: 'Unit II',
            title: 'Research Aptitude',
            weightageHint: '5 Qs · 10 Marks',
            syllabusTopics: [
              'Research: Meaning, Types (Fundamental, Applied, Action, Ex-post facto, Experimental), Positivism & Post-positivism',
              'Methods of Research: Experimental, Descriptive, Historical, Qualitative and Quantitative',
              'Steps of Research, Thesis and Article writing (APA, MLA, Chicago referencing formats)',
              'Sampling techniques: Probability (Random, Stratified, Cluster) vs Non-Probability (Snowball, Purposive, Quota)',
              'Research Ethics, Plagiarism rules (UGC levels 0–3), and ICT in research',
            ],
            tutorialSummary:
              'Research Aptitude tests hypothesis formulation, experimental variable control (independent, dependent, extraneous), statistical error types (Type I α vs Type II β), and ethical academic citation.',
            shortNotes: [
              'Action Research follows the cyclic Plan -> Act -> Observe -> Reflect loop for immediate local classroom improvement.',
              'Type I Error (α): Rejecting a true Null Hypothesis (False Positive). Type II Error (β): Failing to reject a false Null Hypothesis.',
              'Ex-post facto research studies cause-effect after the event has already occurred without manipulating independent variables.',
            ],
            importantExamNotes: [
              'UGC Plagiarism Levels: Level 0 (≤10% no penalty), Level 1 (10–40% revise), Level 2 (40–60% 1-yr debar), Level 3 (>60% cancel registration).',
              'Null Hypothesis (H0) is always what statistical tests directly attempt to reject.',
            ],
            video: {
              title: 'Research Aptitude, Sampling & Hypothesis Testing Marathon',
              youtubeUrl: 'https://www.youtube.com/watch?v=mB5HXBb_HY8',
              videoId: 'mB5HXBb_HY8',
              channel: 'Research Methodology Lab',
              duration: '38:45',
              rationale: 'Clearly separates probability vs non-probability sampling and walks through Type I/II errors with PYQ examples.',
            },
            selfCheck: [
              {
                id: 'q-p1-u2-1',
                prompt: 'Rejecting a true Null Hypothesis (H0) is classified as which statistical error?',
                options: ['Type I Error (Alpha)', 'Type II Error (Beta)', 'Sampling Bias', 'Standard Error'],
                correctIndex: 0,
                explanation: 'Type I error (false positive, probability α) occurs when a true null hypothesis is erroneously rejected.',
              },
            ],
          },
          {
            id: 'net-p1-u3',
            paperId: 'net-paper-1',
            unitNumber: 'Unit III',
            title: 'Comprehension',
            weightageHint: '5 Qs · 10 Marks',
            syllabusTopics: [
              'Reading Comprehension passage analysis (academic, philosophical, policy, or scientific prose)',
              'Identifying central thesis, author tone, and implicit inference vs explicit statement',
              'Contextual vocabulary and logical coherence across paragraphs',
            ],
            tutorialSummary:
              'Comprehension carries 10 guaranteed marks when approached with disciplined question-first scanning: locate anchor keywords, eliminate extreme distractors, and rely strictly on passage evidence rather than outside assumptions.',
            shortNotes: [
              'Read the 5 question stems first to map target keywords before scanning the passage.',
              'Avoid answer choices containing extreme absolute quantifiers ("always", "never", "solely") unless explicitly stated in the text.',
              'Tone questions distinguish objective/analytical vs critical/skeptical vs laudatory prose.',
            ],
            importantExamNotes: [
              'Never inject external domain knowledge that contradicts the author premises inside the passage.',
              'Allocate at most 6–7 minutes to the comprehension set to protect time for Data Interpretation.',
            ],
            video: {
              title: 'High-Accuracy Reading Comprehension Strategy for UGC NET',
              youtubeUrl: 'https://www.youtube.com/watch?v=XB4MIexjvY0',
              videoId: 'XB4MIexjvY0',
              channel: 'Verbal Strategy Desk',
              duration: '24:15',
              rationale: 'Shows elimination heuristics for inference and author-tone questions on actual NTA passages.',
            },
            selfCheck: [
              {
                id: 'q-p1-u3-1',
                prompt: 'When an inference question asks what the passage implies, which option is always correct?',
                options: [
                  'An external fact you know is scientifically true',
                  'A claim directly necessitated by evidence in the passage',
                  'The boldest generalization using words like "all" or "never"',
                  'A restatement of only the first sentence',
                ],
                correctIndex: 1,
                explanation: 'Valid reading comprehension inferences must follow logically from facts stated inside the passage without external leaps.',
              },
            ],
          },
          {
            id: 'net-p1-u4',
            paperId: 'net-paper-1',
            unitNumber: 'Unit IV',
            title: 'Communication',
            weightageHint: '5 Qs · 10 Marks',
            syllabusTopics: [
              'Communication: Meaning, types (Intrapersonal, Interpersonal, Group, Mass) and characteristics',
              'Effective communication: Verbal and Non-verbal (Kinesics, Proxemics, Paralanguage, Chronemics)',
              'Classroom communication models (Shannon-Weaver, Berlo SMCR, Schramm, Barnlund transactional)',
              'Barriers to effective communication (Semantic, Psychological, Physical, Cultural) & Mass-Media and Society',
            ],
            tutorialSummary:
              'Communication models progress from linear transmission (Shannon-Weaver) to interactive feedback loops (Schramm) and simultaneous transactional exchange (Barnlund). Classroom communication succeeds when semantic noise is minimized and immediate feedback is active.',
            shortNotes: [
              'Kinesics = body language/gestures; Proxemics = personal space; Chronemics = use of time; Haptics = touch; Paralanguage = pitch/tone/pace.',
              'Shannon-Weaver Model (1949): Information Source -> Transmitter -> Channel (Noise) -> Receiver -> Destination (Linear, no original feedback).',
              'Synchronous communication happens in real time (live class, phone); Asynchronous has time delay (email, forum).',
            ],
            importantExamNotes: [
              'Berlo SMCR stands for Source, Message, Channel, Receiver.',
              'Grapevine communication is informal organizational networking—fast, multi-directional, but prone to rumor distortion.',
            ],
            video: {
              title: 'Communication Models, Non-Verbal Cues & Barriers',
              youtubeUrl: 'https://www.youtube.com/watch?v=zFnrUVqtiw0',
              videoId: 'zFnrUVqtiw0',
              channel: 'Communication Studies Hub',
              duration: '31:00',
              rationale: 'Summarizes all classical communication models and non-verbal terminology frequently tested in match-the-following NTA questions.',
            },
            selfCheck: [
              {
                id: 'q-p1-u4-1',
                prompt: 'Which non-verbal study examines how physical distance and spatial territory shape communication?',
                options: ['Kinesics', 'Chronemics', 'Proxemics', 'Paralanguage'],
                correctIndex: 2,
                explanation: 'Proxemics (Edward T. Hall) studies spatial zones (intimate, personal, social, public) in communication.',
              },
            ],
          },
          {
            id: 'net-p1-u5',
            paperId: 'net-paper-1',
            unitNumber: 'Unit V',
            title: 'Mathematical Reasoning & Aptitude',
            weightageHint: '5 Qs · 10 Marks',
            syllabusTopics: [
              'Types of reasoning: Number series, Letter series, Coding-Decoding, Blood Relations',
              'Mathematical Aptitude: Fractions, Time & Distance, Ratio & Proportion, Percentages',
              'Profit & Loss, Simple & Compound Interest, Discounting, and Averages',
            ],
            tutorialSummary:
              'Tests rapid arithmetic accuracy and pattern spotting. Mastering percentage-to-fraction equivalents, weighted averages, and difference-of-differences series patterns cuts solving time in half.',
            shortNotes: [
              'Successive percentage change of +a% and +b% equals (a + b + ab/100)%.',
              'Average speed over equal distances at speeds u and v is the Harmonic Mean: 2uv / (u + v).',
              'Compound Interest − Simple Interest for 2 years = P · (r / 100)².',
            ],
            importantExamNotes: [
              'Memorize fraction-percent pairs: 1/6 = 16.67%, 1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%, 1/12 = 8.33%.',
              'Check alternating sub-series and prime/square±1 rules immediately on tricky number series.',
            ],
            video: {
              title: 'Quantitative & Number Series Shortcuts for UGC NET',
              youtubeUrl: 'https://www.youtube.com/watch?v=rWFH6PLOIEI',
              videoId: 'rWFH6PLOIEI',
              channel: 'Quant Aptitude Desk',
              duration: '35:20',
              rationale: 'Focuses strictly on the exact arithmetic and series archetypes recurring across recent NTA shifts.',
            },
            selfCheck: [
              {
                id: 'q-p1-u5-1',
                prompt: 'A cyclist travels from A to B at 20 km/h and returns from B to A at 30 km/h. What is the average speed?',
                options: ['25 km/h', '24 km/h', '26 km/h', '22.5 km/h'],
                correctIndex: 1,
                explanation: 'For equal distances, Average Speed = 2uv / (u + v) = (2 × 20 × 30) / (20 + 30) = 1200 / 50 = 24 km/h.',
              },
            ],
          },
          {
            id: 'net-p1-u6',
            paperId: 'net-paper-1',
            unitNumber: 'Unit VI',
            title: 'Logical Reasoning',
            weightageHint: '5 Qs · 10 Marks',
            syllabusTopics: [
              'Structure of arguments, categorical propositions, Mood and Figure, Formal & Informal Fallacies',
              'Classical Square of Opposition (Contradictory, Contrary, Subcontrary, Subalternation)',
              'Deductive vs Inductive reasoning, Analogies, and Venn Diagrams',
              'Indian Logic (Pramanas): Pratyaksha, Anumana, Upamana, Shabda, Arthapatti, Anupalabdhi; Hetvabhasa (Fallacies of Inference)',
            ],
            tutorialSummary:
              'Combines Aristotelian categorical logic (A, E, I, O propositions & Square of Opposition) with Classical Indian Nyaya epistemology (Pramanas, Vyapti invariable concomitance, and Hetvabhasa fallacies).',
            shortNotes: [
              'Square of Opposition: A↔O and E↔I are Contradictories (opposite truth values). A↔E are Contraries (cannot both be true, can both be false).',
              'Nyaya 5-step Anumana syllogism: Pratijna (Proposition), Hetu (Reason), Udaharana (Example with Vyapti), Upanaya (Application), Nigamana (Conclusion).',
              'Arthapatti = postulation/implication (e.g., fat Devadatta does not eat by day -> must eat at night).',
            ],
            importantExamNotes: [
              'Common Informal Fallacies: Ad Hominem (attacking person), Straw Man, Slippery Slope, Red Herring, Hasty Generalization, Appeal to Ignorance.',
              'Five Hetvabhasas: Savyabhichara, Viruddha, Satpratipaksha, Asiddha, Badhita.',
            ],
            video: {
              title: 'Square of Opposition & Indian Logic (Pramanas) Complete Guide',
              youtubeUrl: 'https://www.youtube.com/watch?v=qlH4-oHnBb8',
              videoId: 'qlH4-oHnBb8',
              channel: 'Logic & Philosophy Prep',
              duration: '44:10',
              rationale: 'Demystifies Aristotelian distribution rules alongside Nyaya Pramanas and Hetvabhasas with clean comparison charts.',
            },
            selfCheck: [
              {
                id: 'q-p1-u6-1',
                prompt: 'In the Classical Square of Opposition, if "All S are P" (A) is True, what is the truth value of "Some S are not P" (O)?',
                options: ['True', 'False', 'Undetermined', 'Doubtful'],
                correctIndex: 1,
                explanation: 'A and O are Contradictories, so they must always hold strictly opposite truth values.',
              },
            ],
          },
          {
            id: 'net-p1-u7',
            paperId: 'net-paper-1',
            unitNumber: 'Unit VII',
            title: 'Data Interpretation',
            weightageHint: '5 Qs · 10 Marks',
            syllabusTopics: [
              'Sources, acquisition and classification of Quantitative and Qualitative data',
              'Graphical representation: Bar-chart, Histograms, Pie-chart, Table-chart, Line-chart',
              'Ratio comparisons, percentage growth rate, missing-value table deduction, and data governance',
            ],
            tutorialSummary:
              'Every UGC NET Paper 1 includes one 5-question Data Interpretation set (usually a multi-column percentage/ratio table). Precision approximation and checking denominator bases prevent costly careless errors.',
            shortNotes: [
              'Percentage Change = ((New − Old) / Old) × 100. Always anchor the denominator to the baseline ("than X" or "of X").',
              'Pie chart angle conversion: 1% = 3.6°, 10% = 36°, 25% = 90°.',
              'Compute totals once on scratch paper so all 5 sub-questions reuse the same verified column sums.',
            ],
            importantExamNotes: [
              'Watch for "percentage points" vs "percentage increase": moving from 20% to 30% is +10 percentage points but a +50% relative increase.',
            ],
            video: {
              title: 'Fast Table & Percentage Data Interpretation Techniques',
              youtubeUrl: 'https://www.youtube.com/watch?v=ABwD8IYByfk',
              videoId: 'ABwD8IYByfk',
              channel: 'DI Mastery Lab',
              duration: '29:30',
              rationale: 'Demonstrates 30-second approximation ratios on authentic NTA percentage distribution tables.',
            },
            selfCheck: [
              {
                id: 'q-p1-u7-1',
                prompt: 'In a pie chart representing total expenditure, what central angle corresponds to a 15% budget sector?',
                options: ['45°', '54°', '60°', '36°'],
                correctIndex: 1,
                explanation: 'Since 100% = 360°, 1% = 3.6°, so 15% = 15 × 3.6° = 54°.',
              },
            ],
          },
          {
            id: 'net-p1-u8',
            paperId: 'net-paper-1',
            unitNumber: 'Unit VIII',
            title: 'Information & Communication Technology (ICT)',
            weightageHint: '5 Qs · 10 Marks',
            syllabusTopics: [
              'ICT: General abbreviations and terminology (HTTP, DNS, BIOS, SSD, VoIP, URL, HTML)',
              'Basics of Internet, Intranet, E-mail, Audio and Video-conferencing',
              'Memory hierarchy (Register, Cache, RAM, ROM, SSD) & Binary/Octal/Hexadecimal conversions',
              'Digital initiatives in higher education (SWAYAM, NAD, Shodhganga, e-PG Pathshala, DigiLocker) & ICT Governance',
            ],
            tutorialSummary:
              'For CS candidates, ICT is a scoring stronghold—combining foundational computer hardware, memory units, networking abbreviations, malware taxonomy, and Indian national e-governance education portals.',
            shortNotes: [
              'Storage units: 1 KB = 1024 B (KiB), MB (2^20), GB (2^30), TB (2^40), PB (2^50). Speed: Register > L1/L2/L3 Cache > RAM > SSD > HDD.',
              'SRAM (flip-flops, fast, used in CPU cache) vs DRAM (capacitors, needs periodic refresh, main RAM).',
              'Shodhganga = Indian electronic theses repository; Shodhgangotri = research synopses; Vidwan = expert researcher database.',
            ],
            importantExamNotes: [
              'Phishing = fraudulent credential lure; Spoofing = forging sender/IP identity; Ransomware = encrypting files for extortion.',
              'CC reveals recipient addresses to all; BCC hides recipient addresses from other recipients.',
            ],
            video: {
              title: 'ICT Abbreviations, Memory Hierarchy & Digital Initiatives',
              youtubeUrl: 'https://www.youtube.com/watch?v=aZjYr87r1b8',
              videoId: 'aZjYr87r1b8',
              channel: 'CS & ICT Revision',
              duration: '33:15',
              rationale: 'Packs memory hierarchy, number conversions, and Indian digital education platforms into one high-yield checklist.',
            },
            selfCheck: [
              {
                id: 'q-p1-u8-1',
                prompt: 'Which memory type is fastest and sits closest to the CPU ALU?',
                options: ['DRAM', 'CPU Registers', 'L3 Cache', 'NVMe SSD'],
                correctIndex: 1,
                explanation: 'CPU registers operate at processor clock speed inside the core, making them faster than L1–L3 caches and main RAM.',
              },
            ],
          },
          {
            id: 'net-p1-u9',
            paperId: 'net-paper-1',
            unitNumber: 'Unit IX',
            title: 'People, Development & Environment',
            weightageHint: '5 Qs · 10 Marks',
            syllabusTopics: [
              'Millennium Development Goals (MDGs: 8 goals, 2000–2015) and Sustainable Development Goals (SDGs: 17 goals, 2015–2030)',
              'Air, Water, Soil, Noise pollution, AQI pollutants, BOD/COD water indicators, and Climate Change',
              'Natural Energy resources: Solar, Wind, Hydro, Geothermal, Biomass, Nuclear',
              'Environmental Protection Act (1986), National Action Plan on Climate Change (NAPCC — 8 Missions)',
              'International agreements: Montreal Protocol, Rio Summit, Kyoto Protocol, Paris Agreement, International Solar Alliance (ISA)',
            ],
            tutorialSummary:
              'High-yield environmental treaties, pollutant health effects, and international sustainability frameworks appear reliably in every NTA exam cycle.',
            shortNotes: [
              'Montreal Protocol (1987): phasing out ozone-depleting CFCs/HCFCs. Kigali Amendment targets HFCs.',
              'Kyoto Protocol (1997): legally binding GHG reduction targets (CO2, CH4, N2O, HFCs, PFCs, SF6). Paris Agreement (2015): limit warming well below 2°C (aim 1.5°C).',
              'Primary pollutants (CO, SO2, NOx, PM2.5) emitted directly; Secondary pollutants (Tropospheric Ozone O3, PAN, Photochemical Smog) form via atmospheric reactions.',
            ],
            importantExamNotes: [
              'High BOD (Biochemical Oxygen Demand) indicates heavy organic water pollution and low Dissolved Oxygen (DO).',
              'ISA (International Solar Alliance) headquarters is in Gurugram, India.',
            ],
            video: {
              title: 'SDGs, International Protocols & Environment High-Yield Notes',
              youtubeUrl: 'https://www.youtube.com/watch?v=s8tSkHAfqhk',
              videoId: 's8tSkHAfqhk',
              channel: 'Environment & Policy Prep',
              duration: '36:50',
              rationale: 'Maps every treaty year, target gas, and SDG number cleanly for quick recall.',
            },
            selfCheck: [
              {
                id: 'q-p1-u9-1',
                prompt: 'Which international treaty was specifically signed in 1987 to phase out ozone-depleting substances like CFCs?',
                options: ['Kyoto Protocol', 'Montreal Protocol', 'Paris Agreement', 'Basel Convention'],
                correctIndex: 1,
                explanation: 'The Montreal Protocol (1987) targets ozone-depleting substances (CFCs, halons) to protect the stratospheric ozone layer.',
              },
            ],
          },
          {
            id: 'net-p1-u10',
            paperId: 'net-paper-1',
            unitNumber: 'Unit X',
            title: 'Higher Education System',
            weightageHint: '5 Qs · 10 Marks',
            syllabusTopics: [
              'Institutions of higher learning in ancient India (Takshashila, Nalanda, Vikramshila, Vallabhi)',
              'Evolution of higher learning post-independence: Radhakrishnan (1948), Mudaliar (1952), Kothari (1964) Commissions',
              'Regulatory bodies: UGC, AICTE, NAAC, NIRF, NCTE, BCI, MCI/NMC',
              'National Education Policy (NEP) 2020: GER target 50% by 2035, HECI 4 verticals, Academic Bank of Credits (ABC)',
              'Value education, Professional & Skill-based education, Governance & Polity basics',
            ],
            tutorialSummary:
              'Covers ancient Indian universities, colonial & post-independence education commissions, statutory regulators, and the structural reforms introduced by NEP 2020.',
            shortNotes: [
              'Radhakrishnan Commission (1948–49) recommended establishing UGC; UGC became a statutory body in 1956.',
              'NEP 2020 targets 50% Gross Enrolment Ratio (GER) in higher education by 2035 and proposes HECI with 4 verticals: NHERC, NAC, HEGC, GEC.',
              'NIRF 5 Parameters: Teaching Learning & Resources (TLR), Research & Professional Practice (RP), Graduation Outcomes (GO), Outreach & Inclusivity (OI), Perception (PR).',
            ],
            importantExamNotes: [
              'Takshashila (UNESCO site) = Panini, Kautilya/Chanakya, Charaka. Nalanda = Kumaragupta I, Xuanzang visited.',
              'Wood Despatch (1854) is known as the "Magna Carta of English Education in India".',
            ],
            video: {
              title: 'Ancient Universities, Commissions & NEP 2020 Complete Overview',
              youtubeUrl: 'https://www.youtube.com/watch?v=F27PLin3mq0',
              videoId: 'F27PLin3mq0',
              channel: 'Higher Education Desk',
              duration: '40:15',
              rationale: 'Organizes commissions chronologically and breaks down every NEP 2020 target and acronym.',
            },
            selfCheck: [
              {
                id: 'q-p1-u10-1',
                prompt: 'Under NEP 2020, what is the target Gross Enrolment Ratio (GER) for Higher Education by 2035?',
                options: ['35%', '40%', '50%', '65%'],
                correctIndex: 2,
                explanation: 'NEP 2020 aims to raise the Gross Enrolment Ratio in higher education (including vocational education) to 50% by 2035.',
              },
            ],
          },
        ],
      },
      {
        id: 'net-paper-2',
        examId: 'ugc-net',
        name: 'Paper 2 — Computer Science & Applications (Code 87)',
        code: 'Code 87 (10 Units)',
        description: 'All 10 official UGC NET Computer Science units from Discrete Mathematics and Architecture to Algorithms, TOC/Compilers, Networks, and AI.',
        units: [
          {
            id: 'net-p2-u1',
            paperId: 'net-paper-2',
            unitNumber: 'Unit 1',
            title: 'Discrete Structures & Optimization',
            weightageHint: '10 Qs · 20 Marks',
            syllabusTopics: [
              'Mathematical Logic: Propositional & Predicate logic, Normal forms (CNF/DNF), Rules of Inference',
              'Sets, Relations, Posets, Hasse Diagrams, Lattices, Boolean Algebra, and Groups/Monoids',
              'Counting: Pigeonhole Principle, Inclusion-Exclusion, Generating Functions, Recurrence Relations',
              'Graph Theory: Isomorphism, Eulerian & Hamiltonian paths, Planar graphs, Chromatic number, Trees',
              'Optimization: Linear Programming (Simplex), Transportation & Assignment Problems, PERT/CPM',
            ],
            tutorialSummary:
              'Discrete Structures and Optimization supplies 10–12 numerical questions in UGC NET Paper 2, spanning logic equivalences, Hasse diagrams, graph coloring, and Operations Research (LPP/PERT).',
            shortNotes: [
              'Euler formula for connected planar graphs: V − E + F = 2, and E ≤ 3V − 6 (for V ≥ 3).',
              'Connected graph has an Euler circuit iff every vertex has even degree; Euler path iff 0 or 2 vertices have odd degree.',
              'PERT Expected Time t_e = (t_o + 4·t_m + t_p) / 6; Variance σ² = ((t_p − t_o) / 6)².',
            ],
            importantExamNotes: [
              'Number of equivalence relations on n elements = Bell number B_n (B_3 = 5, B_4 = 15).',
              'A Boolean algebra always has 2^k elements (finite Boolean algebras exist only for powers of 2).',
            ],
            video: {
              title: 'Discrete Mathematics & Graph Theory Revision for UGC NET',
              youtubeUrl: 'https://www.youtube.com/watch?v=A03oI0znAoc',
              videoId: 'A03oI0znAoc',
              channel: 'Discrete CS Academy',
              duration: '48:10',
              rationale: 'Pairs Hasse diagrams, chromatic bounds, and PERT/CPM critical path calculations cleanly.',
            },
            selfCheck: [
              {
                id: 'q-p2-u1-1',
                prompt: 'For a connected planar simple graph with 8 vertices and 13 edges, how many regions (faces) exist?',
                options: ['5', '6', '7', '8'],
                correctIndex: 2,
                explanation: 'By Euler formula V − E + F = 2 => 8 − 13 + F = 2 => F = 7.',
              },
            ],
          },
          {
            id: 'net-p2-u2',
            paperId: 'net-paper-2',
            unitNumber: 'Unit 2',
            title: 'Computer System Architecture',
            weightageHint: '10 Qs · 20 Marks',
            syllabusTopics: [
              'Digital Logic: Logic gates, K-Map minimization, Combinational (Mux, Decoder, Adder) & Sequential (Flip-Flops, Counters)',
              'Data Representation: IEEE 754 Floating Point, 2s Complement, Booth multiplication',
              'CPU Organization: Addressing modes, Microprogrammed vs Hardwired Control, RISC vs CISC',
              'Instruction Pipelining: Hazards (Structural, Data, Control), Speedup formulas',
              'Memory Hierarchy: Cache mapping (Direct, Associative, Set-Associative), DMA, Interrupts & Multiprocessors',
            ],
            tutorialSummary:
              'Unifies digital logic design with processor microarchitecture—specifically K-maps, cache tag bit arithmetic, pipeline speedup with stalls, and IEEE 754 single-precision encoding.',
            shortNotes: [
              'Direct-Mapped Cache address splits into: [Tag bits | Line/Index bits | Block Offset bits].',
              'Ideal k-stage pipeline speedup for n instructions = (n·k) / (k + n − 1); approaches k as n → ∞.',
              'IEEE 754 Single Precision (32-bit): 1 Sign bit + 8 Exponent bits (Bias 127) + 23 Mantissa bits.',
            ],
            importantExamNotes: [
              'NAND and NOR are functionally complete universal gates.',
              'Write-through updates cache & main memory together; Write-back updates memory only on dirty block eviction.',
            ],
            video: {
              title: 'Cache Mapping, Pipelining & IEEE 754 Numericals',
              youtubeUrl: 'https://www.youtube.com/watch?v=qlH4-oHnBb8',
              videoId: 'qlH4-oHnBb8',
              channel: 'Gate Smashers',
              duration: '41:20',
              rationale: 'Walks through cache tag/set/offset formulas and pipeline CPI calculations step-by-step.',
            },
            selfCheck: [
              {
                id: 'q-p2-u2-1',
                prompt: 'In IEEE 754 32-bit single-precision floating point, what is the exponent bias?',
                options: ['63', '127', '128', '1023'],
                correctIndex: 1,
                explanation: 'Single precision uses an 8-bit biased exponent with bias 2^(8−1) − 1 = 127 (double precision uses 1023).',
              },
            ],
          },
          {
            id: 'net-p2-u3',
            paperId: 'net-paper-2',
            unitNumber: 'Unit 3',
            title: 'Programming Languages & Computer Graphics',
            weightageHint: '10 Qs · 20 Marks',
            syllabusTopics: [
              'C / C++ & OOP: Pointers, Storage classes, Virtual functions, Operator overloading, Templates',
              'Web Programming: HTML5, XML, Servlets, JavaScript DOM & Event model',
              '2D Graphics: DDA & Bresenham Line/Circle algorithms, 2D Transformations (Homogeneous Matrices)',
              'Clipping: Cohen-Sutherland Line Clipping (4-bit region outcodes), Sutherland-Hodgman Polygon Clipping',
              '3D Viewing, Bezier & B-Spline curves, Hidden surface removal (Z-buffer, Painter algorithm)',
            ],
            tutorialSummary:
              'Combines core C/C++/OOP semantics with 2D/3D Computer Graphics—homogeneous transformation matrices, Cohen-Sutherland bit-code clipping, and Bezier curve properties are frequent Code 87 fixtures.',
            shortNotes: [
              'Cohen-Sutherland 4-bit outcode (TBRL): Top, Bottom, Right, Left. If (code1 | code2) == 0 => trivially accept; if (code1 & code2) != 0 => trivially reject.',
              'Homogeneous 3×3 matrices allow Translation, Rotation, and Scaling to compose via single matrix multiplication.',
              'Bresenham line algorithm uses integer addition/bit-shifts only—no slow floating-point division.',
            ],
            importantExamNotes: [
              'Bezier curve of degree n requires (n + 1) control points, always passes through P_0 and P_n, and stays inside their convex hull.',
              'Static local variables in C retain values across function invocations and live in the data/BSS segment.',
            ],
            video: {
              title: 'Computer Graphics Transformations & Clipping Algorithms',
              youtubeUrl: 'https://www.youtube.com/watch?v=4NPOIaVuufM',
              videoId: '4NPOIaVuufM',
              channel: 'Graphics & OOP Lectures',
              duration: '39:15',
              rationale: 'Covers homogeneous matrices, Cohen-Sutherland region codes, and C++ virtual dispatch in one structured walkthrough.',
            },
            selfCheck: [
              {
                id: 'q-p2-u3-1',
                prompt: 'In Cohen-Sutherland line clipping, if the bitwise AND of both endpoint outcodes is non-zero, the line segment is:',
                options: ['Completely inside the window', 'Completely outside (trivially rejected)', 'Partially visible and requires clipping', 'Parallel to the X-axis'],
                correctIndex: 1,
                explanation: 'A non-zero bitwise AND means both endpoints share at least one exterior half-plane (e.g., both above Top), so the line can be trivially rejected.',
              },
            ],
          },
          {
            id: 'net-p2-u4',
            paperId: 'net-paper-2',
            unitNumber: 'Unit 4',
            title: 'Database Management Systems',
            weightageHint: '10 Qs · 20 Marks',
            syllabusTopics: [
              'ER Modeling, Enhanced ER, Relational Algebra & Relational Calculus (TRC/DRC)',
              'SQL: DDL, DML, Nested Subqueries, Joins, Views, Triggers, Stored Procedures',
              'Normalization: Functional Dependencies, Candidate Keys, 1NF–BCNF, 4NF (MVD), Lossless & Dependency Preservation',
              'Transaction Management: ACID, Serializability, 2PL, Timestamp Ordering, ARIES Recovery',
              'Indexing (B/B+ Trees), Data Warehousing, OLAP (Roll-up, Drill-down, Slice, Dice), Data Mining & NoSQL/Big Data',
            ],
            tutorialSummary:
              'High-scoring unit anchored by Relational Algebra division, SQL query evaluation, FD closure/BCNF decomposition, B+ tree order calculations, and Data Warehouse star/snowflake schemas.',
            shortNotes: [
              'Relational Algebra Division (R ÷ S) answers "for all" queries (e.g., students enrolled in EVERY CS course).',
              '4NF eliminates non-trivial Multi-Valued Dependencies (X ->-> Y) unless X is a superkey.',
              'OLAP Roll-up aggregates upward along a hierarchy; Drill-down navigates to finer granularity.',
            ],
            importantExamNotes: [
              'Apriori property in Association Rule Mining: every subset of a frequent itemset must also be frequent.',
              'Cross-reference the interactive Normalization Sandbox in E-Sphere for hands-on 1NF–BCNF decompositions.',
            ],
            video: {
              title: 'DBMS Complete Revision: Normalization, SQL & Transactions',
              youtubeUrl: 'https://www.youtube.com/watch?v=ABwD8IYByfk',
              videoId: 'ABwD8IYByfk',
              channel: 'Gate Smashers',
              duration: '45:00',
              rationale: 'Walks through relational algebra, normalization anomalies, and precedence graphs directly matching NTA Code 87 style.',
            },
            selfCheck: [
              {
                id: 'q-p2-u4-1',
                prompt: 'Which normal form specifically eliminates non-trivial Multi-Valued Dependencies (MVDs)?',
                options: ['2NF', '3NF', 'BCNF', '4NF'],
                correctIndex: 3,
                explanation: 'Fourth Normal Form (4NF) addresses multi-valued dependencies (X →→ Y) where X is not a superkey.',
              },
            ],
          },
          {
            id: 'net-p2-u5',
            paperId: 'net-paper-2',
            unitNumber: 'Unit 5',
            title: 'System Software & Operating System',
            weightageHint: '10 Qs · 20 Marks',
            syllabusTopics: [
              'System Software: Assemblers (1-pass & 2-pass), Linkers, Loaders, Macro Processors',
              'OS Structure, Process States, Threads (User vs Kernel), CPU Scheduling (FCFS, SJF, RR, MLFQ)',
              'Synchronization: Critical Section, Semaphores, Monitors, Classical IPC Problems & Deadlocks (Banker)',
              'Memory Management: Paging, Segmentation, Virtual Memory, Page Replacement & Thrashing',
              'Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN, LOOK), File Allocation (Contiguous, Linked, Indexed/Inodes)',
            ],
            tutorialSummary:
              'Blends system software (assemblers/linkers/loaders) with core OS numericals—CPU scheduling Gantt charts, disk head seek distances (SCAN/C-SCAN), Unix inode max file sizes, and paging math.',
            shortNotes: [
              '2-Pass Assembler: Pass 1 builds Symbol Table (SYMTAB) and assigns addresses; Pass 2 resolves forward references and generates machine code.',
              'Disk Scheduling: SCAN (Elevator) sweeps to disk end then reverses; LOOK reverses at the furthest pending request.',
              'Unix Inode structure: Direct blocks + Single Indirect + Double Indirect + Triple Indirect pointers.',
            ],
            importantExamNotes: [
              'Relocating loader adjusts address-sensitive instructions using relocation bits; Dynamic linking resolves shared libraries at runtime.',
              'Use the E-Sphere CPU Scheduling Sandbox to test FCFS, SJF, Priority, and Round Robin Gantt charts.',
            ],
            video: {
              title: 'Operating System Scheduling, Deadlock & Disk Head Numericals',
              youtubeUrl: 'https://www.youtube.com/watch?v=zFnrUVqtiw0',
              videoId: 'zFnrUVqtiw0',
              channel: 'Gate Smashers',
              duration: '44:30',
              rationale: 'Focuses directly on Gantt scheduling, page fault counting, and disk scheduling seek calculations.',
            },
            selfCheck: [
              {
                id: 'q-p2-u5-1',
                prompt: 'Which disk scheduling algorithm services requests in one direction up to the last request and reverses without touching the physical cylinder boundary?',
                options: ['SCAN', 'C-SCAN', 'LOOK', 'SSTF'],
                correctIndex: 2,
                explanation: 'LOOK behaves like SCAN but turns around immediately after servicing the last pending request in the current direction.',
              },
            ],
          },
          {
            id: 'net-p2-u6',
            paperId: 'net-paper-2',
            unitNumber: 'Unit 6',
            title: 'Software Engineering',
            weightageHint: '10 Qs · 20 Marks',
            syllabusTopics: [
              'SDLC Models: Waterfall, Iterative, Spiral (Boehm risk-driven), Prototyping, Agile/Scrum/XP',
              'Requirements Engineering (SRS IEEE 830), Cohesion (Functional best -> Coincidental worst) & Coupling (Data best -> Content worst)',
              'Software Metrics: Function Point (FP), COCOMO (Organic, Semi-Detached, Embedded), Halstead Complexity',
              'Testing: Black-Box (Equivalence Partitioning, BVA), White-Box (Cyclomatic Complexity V(G) = E − N + 2P)',
              'Software Reliability (MTBF = MTTF + MTTR), CMMI Maturity Levels (1–5), Maintenance & Configuration Management',
            ],
            tutorialSummary:
              'Software Engineering in UGC NET heavily favors quantitative formulas (Cyclomatic Complexity, COCOMO effort, Function Points) and ordered rankings of Cohesion, Coupling, and CMMI levels.',
            shortNotes: [
              'Cohesion (Best to Worst): Functional > Sequential > Communicational > Procedural > Temporal > Logical > Coincidental.',
              'Coupling (Best to Worst): Data > Stamp > Control > External > Common > Content.',
              'McCabe Cyclomatic Complexity: V(G) = E − N + 2 = Predicate Nodes (P) + 1 = Number of enclosed regions + 1.',
            ],
            importantExamNotes: [
              'CMMI 5 Maturity Levels: 1 Initial, 2 Managed, 3 Defined, 4 Quantitatively Managed, 5 Optimizing.',
              'Availability = MTTF / (MTTF + MTTR) = MTTF / MTBF.',
            ],
            video: {
              title: 'Software Engineering: COCOMO, Cohesion/Coupling & Cyclomatic Complexity',
              youtubeUrl: 'https://www.youtube.com/watch?v=pTB30aXS77U',
              videoId: 'pTB30aXS77U',
              channel: 'Software Engineering Prep',
              duration: '37:45',
              rationale: 'Consolidates all quantitative SE formulas and conceptual rankings needed for rapid exam scoring.',
            },
            selfCheck: [
              {
                id: 'q-p2-u6-1',
                prompt: 'A control flow graph has 12 edges, 9 nodes, and 1 connected component. What is its McCabe Cyclomatic Complexity V(G)?',
                options: ['3', '4', '5', '6'],
                correctIndex: 2,
                explanation: 'V(G) = E − N + 2P = 12 − 9 + 2(1) = 5 independent basis paths.',
              },
            ],
          },
          {
            id: 'net-p2-u7',
            paperId: 'net-paper-2',
            unitNumber: 'Unit 7',
            title: 'Data Structures & Algorithms',
            weightageHint: '10 Qs · 20 Marks',
            syllabusTopics: [
              'Arrays, Linked Lists, Stacks, Queues, Infix-to-Postfix evaluation',
              'Trees: Binary Trees, BST, AVL rotations, Red-Black Trees, B/B+ Trees, Binary Heaps',
              'Sorting & Searching: Quick, Merge, Heap, Counting, Radix, Hashing & Collision Resolution',
              'Algorithm Design Paradigms: Divide & Conquer, Greedy (Huffman, Prim, Kruskal, Dijkstra), Dynamic Programming (LCS, Matrix Chain, 0/1 Knapsack)',
              'Complexity Classes: P, NP, NP-Complete (SAT, 3-SAT, Clique, Vertex Cover, TSP) & Approximation Algorithms',
            ],
            tutorialSummary:
              'Core algorithmic mastery covering recurrence solving, tree rotations, DP state transitions, greedy optimality proofs, and polynomial-time reductions for NP-completeness.',
            shortNotes: [
              '0/1 Knapsack requires DP O(nW) (pseudo-polynomial); Fractional Knapsack is solved optimally by Greedy O(n log n).',
              'Huffman Coding constructs an optimal prefix-free binary code in O(n log n) using a min-heap.',
              'NP-Complete = in NP AND NP-Hard (every problem in NP reduces to it in polynomial time).',
            ],
            importantExamNotes: [
              'Minimum nodes in an AVL tree of height h: N(h) = N(h−1) + N(h−2) + 1 (Fibonacci-like growth).',
              'Practice Big-O curves and sorting traces inside E-Sphere interactive sandboxes.',
            ],
            video: {
              title: 'DSA, Dynamic Programming & NP-Completeness Summary',
              youtubeUrl: 'https://www.youtube.com/watch?v=mB5HXBb_HY8',
              videoId: 'mB5HXBb_HY8',
              channel: 'Abdul Bari',
              duration: '46:20',
              rationale: 'Connects Master Theorem, DP recurrences, and NP-Completeness reduction hierarchies clearly.',
            },
            selfCheck: [
              {
                id: 'q-p2-u7-1',
                prompt: 'Which paradigm guarantees an optimal solution to the 0/1 Knapsack problem?',
                options: ['Greedy by value/weight ratio', 'Dynamic Programming', 'Breadth-First Search', 'Divide and Conquer without memoization'],
                correctIndex: 1,
                explanation: 'Greedy works for Fractional Knapsack, but 0/1 Knapsack exhibits overlapping subproblems requiring Dynamic Programming.',
              },
            ],
          },
          {
            id: 'net-p2-u8',
            paperId: 'net-paper-2',
            unitNumber: 'Unit 8',
            title: 'Theory of Computation & Compilers',
            weightageHint: '10 Qs · 20 Marks',
            syllabusTopics: [
              'Regular Languages: DFA, NFA, ε-NFA, Regular Expressions, Pumping Lemma, Myhill-Nerode Theorem',
              'Context-Free Languages: CFG, Ambiguity, CNF/GNF, Pushdown Automata (DPDA vs NPDA)',
              'Turing Machines, Chomsky Hierarchy (Type 0–3), Decidability, Halting Problem, Rice Theorem',
              'Compiler Phases: Lexical Analysis, Top-Down Parsing (LL(1), FIRST/FOLLOW), Bottom-Up Parsing (SLR, CLR, LALR)',
              'Syntax-Directed Translation (S-attributed & L-attributed), Intermediate Code (3-Address, DAG), Code Optimization & Live Variable Analysis',
            ],
            tutorialSummary:
              'Covers the Chomsky hierarchy closure/decidability matrix alongside compiler parser power hierarchies (LL(1) vs SLR(1) vs LALR(1) vs CLR(1)) and SDT attribute evaluation.',
            shortNotes: [
              'Parser Power Hierarchy: LL(1) ⊂ LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1).',
              'Regular languages are closed under ALL standard operations (Union, Intersection, Complement, Concatenation, Kleene Star). CFLs are NOT closed under Intersection or Complement.',
              'Rice Theorem: Every non-trivial semantic property of the language recognized by a Turing Machine is undecidable.',
            ],
            importantExamNotes: [
              'Every S-attributed SDT is also L-attributed (synthesized attributes only, evaluated bottom-up).',
              'Left recursion and non-left-factored grammars can NEVER be LL(1).',
            ],
            video: {
              title: 'TOC Closure Properties, Decidability & LR Parsing Hierarchy',
              youtubeUrl: 'https://www.youtube.com/watch?v=XB4MIexjvY0',
              videoId: 'XB4MIexjvY0',
              channel: 'TOC & Compilers Hub',
              duration: '49:10',
              rationale: 'Presents complete closure and decidability lookup tables plus FIRST/FOLLOW and LR conflict identification.',
            },
            selfCheck: [
              {
                id: 'q-p2-u8-1',
                prompt: 'Context-Free Languages (CFLs) are NOT closed under which of the following operations?',
                options: ['Union', 'Concatenation', 'Kleene Star', 'Intersection'],
                correctIndex: 3,
                explanation: 'The intersection of two CFLs (e.g., {a^n b^n c^m} ∩ {a^m b^n c^n} = {a^n b^n c^n}) can be context-sensitive, not context-free.',
              },
            ],
          },
          {
            id: 'net-p2-u9',
            paperId: 'net-paper-2',
            unitNumber: 'Unit 9',
            title: 'Data Communication & Computer Networks',
            weightageHint: '10 Qs · 20 Marks',
            syllabusTopics: [
              'OSI & TCP/IP Layers, Bandwidth, Nyquist & Shannon Channel Capacity Theorems, Encoding (Manchester, NRZ)',
              'Data Link Layer: Framing, Error Detection (CRC, Hamming Distance), MAC (CSMA/CD, CSMA/CA, Token Ring, ALOHA)',
              'Network Layer: IPv4/IPv6, CIDR Subnetting, Fragmentation, Distance Vector & Link State Routing',
              'Transport Layer: TCP 3-Way Handshake, Sliding Window, Flow & Congestion Control, UDP',
              'Application Layer & Security: DNS, HTTP, SMTP, RSA, Diffie-Hellman, Digital Signatures, Firewalls & Cloud Computing',
            ],
            tutorialSummary:
              'High-yield numerical unit covering Shannon capacity, Pure/Slotted ALOHA efficiency, CSMA/CD minimum frame length, CIDR subnetting, TCP windows, and RSA modular exponentiation.',
            shortNotes: [
              'Shannon Capacity C = B · log2(1 + SNR). Nyquist noiseless max bit rate = 2B · log2(L).',
              'Max throughput: Pure ALOHA = 18.4% (1/2e at G=0.5); Slotted ALOHA = 36.8% (1/e at G=1).',
              'CSMA/CD minimum frame size = 2 × Propagation Delay × Bandwidth (ensures collision detection before transmission finishes).',
            ],
            importantExamNotes: [
              'Hamming Distance d_min: detects up to (d_min − 1) errors; corrects up to floor((d_min − 1) / 2) errors.',
              'Explore the TCP 3-Way Handshake Sandbox in E-Sphere for live state and ISN tracing.',
            ],
            video: {
              title: 'Computer Networks: ALOHA, CSMA/CD, Subnetting & RSA',
              youtubeUrl: 'https://www.youtube.com/watch?v=eMamgWllRFY',
              videoId: 'eMamgWllRFY',
              channel: 'Neso Academy',
              duration: '43:05',
              rationale: 'Walks cleanly through Ethernet CSMA/CD frame size formulas, CIDR masks, and RSA key generation.',
            },
            selfCheck: [
              {
                id: 'q-p2-u9-1',
                prompt: 'What is the maximum channel efficiency of Slotted ALOHA?',
                options: ['18.4%', '36.8%', '50.0%', '73.6%'],
                correctIndex: 1,
                explanation: 'Slotted ALOHA achieves peak throughput S = G·e^(−G) at G = 1, giving 1/e ≈ 36.8% (double Pure ALOHA).',
              },
            ],
          },
          {
            id: 'net-p2-u10',
            paperId: 'net-paper-2',
            unitNumber: 'Unit 10',
            title: 'Artificial Intelligence (AI)',
            weightageHint: '10 Qs · 20 Marks',
            syllabusTopics: [
              'State Space Search: Uninformed (BFS, DFS, IDDFS, Uniform Cost) & Informed (Greedy Best-First, A*, IDA*)',
              'Adversarial Search: Minimax algorithm and Alpha-Beta Pruning',
              'Knowledge Representation: Propositional & First-Order Logic, Resolution, Semantic Nets, Frames, Scripts',
              'Reasoning Under Uncertainty: Bayes Theorem, Bayesian Belief Networks, Dempster-Shafer Theory',
              'Fuzzy Logic (Membership Functions, Defuzzification), Artificial Neural Networks (Perceptron, Backprop) & Genetic Algorithms',
            ],
            tutorialSummary:
              'Tests heuristic admissibility in A* search, Alpha-Beta pruning cutoffs, Fuzzy set union/intersection/complement arithmetic, and neural/genetic optimization concepts.',
            shortNotes: [
              'A* Search f(n) = g(n) + h(n) is optimal if heuristic h(n) is admissible (never overestimates true cost h*(n)) and consistent.',
              'Fuzzy Operations: μ_(A∪B)(x) = max(μ_A, μ_B); μ_(A∩B)(x) = min(μ_A, μ_B); μ_(A\')(x) = 1 − μ_A(x).',
              'Alpha-Beta Pruning cuts branches whenever α ≥ β without changing the exact Minimax root value.',
            ],
            importantExamNotes: [
              'Single-layer Perceptron can represent AND/OR/NOT, but CANNOT learn XOR (not linearly separable).',
              'IDDFS combines BFS optimal completeness with DFS linear O(bd) memory footprint.',
            ],
            video: {
              title: 'A* Search, Alpha-Beta Pruning & Fuzzy Logic for UGC NET',
              youtubeUrl: 'https://www.youtube.com/watch?v=j9QmMEWmcfo',
              videoId: 'j9QmMEWmcfo',
              channel: 'AI Foundations Studio',
              duration: '38:20',
              rationale: 'Covers A* admissibility proofs, alpha-beta tree pruning traces, and fuzzy membership operations clearly.',
            },
            selfCheck: [
              {
                id: 'q-p2-u10-1',
                prompt: 'For A* tree search to guarantee an optimal shortest path, its heuristic h(n) must be:',
                options: ['Always greater than true cost h*(n)', 'Admissible (0 ≤ h(n) ≤ h*(n))', 'Constant zero only', 'Exponentially growing'],
                correctIndex: 1,
                explanation: 'An admissible heuristic never overestimates the actual remaining cost to the goal, ensuring A* expands the optimal goal first.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'gate-cs',
    name: 'GATE CS & IT',
    fullName: 'GATE Computer Science & Information Technology (CS)',
    authority: 'IIT / IISc GATE Organizing Committee',
    description:
      'Complete official GATE CS syllabus across General Aptitude (15 Marks), Engineering Mathematics (13 Marks), and all 9 Core Computer Science sections (72 Marks).',
    patternSummary: '65 Qs · 100 Marks · 3 Hours · MCQ (Negative Marking), MSQ & NAT (No Negative Marking)',
    papers: [
      {
        id: 'gate-ga-math',
        examId: 'gate-cs',
        name: 'General Aptitude & Engineering Mathematics',
        code: 'GA + Section 1 (28 Marks)',
        description: 'High-ROI foundation accounting for ~28% of the total GATE CS score across Verbal/Quantitative/Spatial Aptitude and Discrete Math, Linear Algebra, Calculus & Probability.',
        units: [
          {
            id: 'gate-ga',
            paperId: 'gate-ga-math',
            unitNumber: 'GA',
            title: 'General Aptitude (Verbal, Quantitative, Analytical & Spatial)',
            weightageHint: '10 Qs · 15 Marks',
            syllabusTopics: [
              'Verbal Aptitude: Basic English grammar, Vocabulary, Reading & Comprehension, Narrative sequencing',
              'Quantitative Aptitude: Data interpretation, Ratios, Percentages, Powers/Logarithms, Permutations & Probability, Mensuration',
              'Analytical Aptitude: Logic deduction/induction, Analogy, Numerical relations and reasoning',
              'Spatial Aptitude: 2D/3D Transformations, Paper folding/cutting, Rotation, Mirroring, Assembling & Grouping',
            ],
            tutorialSummary:
              'General Aptitude is the highest marks-per-minute section in GATE CS. Consistent practice on spatial folding, logarithmic identities, and conditional probability reliably secures 13–15 out of 15 marks.',
            shortNotes: [
              'Spatial paper-folding: unfold one crease at a time, mirroring punch holes symmetrically across the crease axis.',
              'Permutations of n items with repeats = n! / (p! q! ...); Circular permutations = (n − 1)!. ',
              'Quick divisibility & remainder rules (mod 3, 4, 8, 9, 11) solve NAT arithmetic rapidly.',
            ],
            importantExamNotes: [
              'Always verify MSQ vs MCQ vs NAT question type before answering—NAT and MSQ carry ZERO negative marking.',
            ],
            video: {
              title: 'GATE General Aptitude Complete Formula & Spatial Reasoning Pack',
              youtubeUrl: 'https://www.youtube.com/watch?v=A03oI0znAoc',
              videoId: 'A03oI0znAoc',
              channel: 'GATE CS Mentors',
              duration: '34:40',
              rationale: 'Targets spatial transformations, combinatorics, and quantitative NAT speed techniques.',
            },
            selfCheck: [
              {
                id: 'q-gate-ga-1',
                prompt: 'In how many distinct ways can 6 engineers sit around a circular conference table?',
                options: ['720', '120', '60', '360'],
                correctIndex: 1,
                explanation: 'Circular permutations of n distinct items equal (n − 1)! = 5! = 120.',
              },
            ],
          },
          {
            id: 'gate-eng-math',
            paperId: 'gate-ga-math',
            unitNumber: 'Section 1',
            title: 'Engineering Mathematics (Discrete Math, Linear Algebra, Calculus, Probability)',
            weightageHint: '8–10 Qs · 13 Marks',
            syllabusTopics: [
              'Discrete Mathematics: Propositional & First-Order Logic, Sets, Relations, Functions, Posets, Lattices, Monoids/Groups, Graphs, Combinatorics',
              'Linear Algebra: Matrices, Determinants, System of Linear Equations (Rank/Consistency), Eigenvalues & Eigenvectors, LU Decomposition',
              'Calculus: Limits, Continuity, Differentiability, Maxima & Minima, Mean Value Theorem, Definite Integrals',
              'Probability & Statistics: Random Variables, Uniform/Normal/Exponential/Poisson/Binomial Distributions, Conditional Probability, Bayes Theorem, Mean/Median/Mode/Variance',
            ],
            tutorialSummary:
              'Engineering Mathematics underpins both theoretical CS and modern ML. Eigenvalue trace/determinant shortcuts, Bayes theorem, and matrix rank consistency solve GATE math questions cleanly without heavy calculation.',
            shortNotes: [
              'Eigenvalue shortcuts: Sum of eigenvalues = Trace(A); Product of eigenvalues = det(A). Eigenvalues of A^k are λ^k.',
              'System AX = B is consistent iff rank(A) == rank([A|B]); unique solution iff rank == number of unknowns n.',
              'Expectation is ALWAYS linear: E[X + Y] = E[X] + E[Y] even when X and Y are NOT independent.',
            ],
            importantExamNotes: [
              'Poisson distribution P(X=k) = (λ^k · e^(−λ)) / k!, with Mean = Variance = λ.',
              'Exponential distribution is the ONLY continuous memoryless distribution: P(X > s + t | X > s) = P(X > t).',
            ],
            video: {
              title: 'GATE Engineering Math: Eigenvalues, Rank & Probability Tricks',
              youtubeUrl: 'https://www.youtube.com/watch?v=mB5HXBb_HY8',
              videoId: 'mB5HXBb_HY8',
              channel: 'Engineering Math Desk',
              duration: '52:10',
              rationale: 'Distills trace/determinant identities, Cayley-Hamilton, and Bayes/Poisson distributions into exam-ready workflows.',
            },
            selfCheck: [
              {
                id: 'q-gate-math-1',
                prompt: 'A 3×3 matrix A has eigenvalues 2, 3, and −1. What is the determinant of A²?',
                options: ['−6', '6', '36', '12'],
                correctIndex: 2,
                explanation: 'det(A) = 2 × 3 × (−1) = −6, so det(A²) = (det(A))² = (−6)² = 36.',
              },
            ],
          },
        ],
      },
      {
        id: 'gate-core-cs',
        examId: 'gate-cs',
        name: 'Core Computer Science (Sections 2–10)',
        code: 'Sections 2–10 (72 Marks)',
        description: 'All nine core GATE CS engineering sections covering Digital Logic, COA, Programming & DS, Algorithms, TOC, Compilers, OS, Databases, and Networks.',
        units: [
          {
            id: 'gate-s2-dl',
            paperId: 'gate-core-cs',
            unitNumber: 'Section 2',
            title: 'Digital Logic',
            weightageHint: '4–6 Marks',
            syllabusTopics: [
              'Boolean Algebra & Minimization (K-Maps, Prime & Essential Prime Implicants)',
              'Combinational Circuits: Multiplexers, Demultiplexers, Decoders, Encoders, Half/Full Adders, Carry Look-Ahead',
              'Sequential Circuits: Latches, SR/JK/D/T Flip-Flops, Characteristic Equations, Ripple & Synchronous Counters',
              'Number Representations: Fixed & Floating Point (IEEE 754), 1s & 2s Complement Arithmetic & Overflow',
            ],
            tutorialSummary:
              'Focuses on minimal SOP/POS synthesis, implementing arbitrary Boolean functions with multiplexers, sequential counter modulus analysis, and signed overflow detection.',
            shortNotes: [
              'Number of distinct Boolean functions of n variables = 2^(2^n). Self-dual functions = 2^(2^(n−1)).',
              '2s complement signed n-bit range: [−2^(n−1), +2^(n−1) − 1]. Overflow occurs iff Carry_in(MSB) ⊕ Carry_out(MSB) == 1.',
              'An n-bit ripple counter has worst-case propagation delay n × t_pd(FF), limiting max clock frequency.',
            ],
            importantExamNotes: [
              'A 2^n : 1 MUX can implement any (n + 1)-variable Boolean function using 1 variable on data lines.',
            ],
            video: {
              title: 'Digital Logic: K-Maps, MUX Synthesis & Sequential Counters',
              youtubeUrl: 'https://www.youtube.com/watch?v=qlH4-oHnBb8',
              videoId: 'qlH4-oHnBb8',
              channel: 'Neso Academy',
              duration: '36:15',
              rationale: 'Walks directly through GATE-level essential prime implicants and JK/D flip-flop state tables.',
            },
            selfCheck: [
              {
                id: 'q-gate-s2-1',
                prompt: 'How many distinct Boolean functions exist over 3 Boolean variables?',
                options: ['8', '64', '256', '512'],
                correctIndex: 2,
                explanation: 'For n = 3 variables, there are 2^3 = 8 minterms, yielding 2^8 = 256 distinct Boolean functions.',
              },
            ],
          },
          {
            id: 'gate-s3-coa',
            paperId: 'gate-core-cs',
            unitNumber: 'Section 3',
            title: 'Computer Organization & Architecture (COA)',
            weightageHint: '7–9 Marks',
            syllabusTopics: [
              'Machine instructions & addressing modes, ALU, Data-path and Control Unit',
              'Instruction Pipelining & Pipeline Hazards (RAW, WAR, WAW, operand forwarding, branch stalls)',
              'Memory Hierarchy: Cache organization (Direct, Set-Associative, Fully Associative), Write policies, Main & Secondary storage',
              'I/O Interface: Interrupt-driven I/O, Programmed I/O, and DMA (Cycle Stealing vs Burst Mode)',
            ],
            tutorialSummary:
              'High-weightage hardware section centered on exact cache tag-directory sizing, pipelined CPI with forwarding vs stalls, and DMA bus utilization math.',
            shortNotes: [
              'Effective CPI = Base CPI + Stall Cycles per Instruction. Speedup = (CPI_nonpipe × T_nonpipe) / (CPI_pipe × T_pipe).',
              'k-way set associative cache: Number of sets = Total Cache Lines / k. Tag bits = Physical Address bits − log2(Sets) − log2(Block Size).',
              'RAW (Read-After-Write) is a true data dependency; WAR and WAW are false name dependencies solved by register renaming.',
            ],
            importantExamNotes: [
              'For 2-level hierarchical cache AMAT = T_L1 + (1 − h1)·T_L2 + (1 − h1)(1 − h2)·T_mem (for serial lookup).',
            ],
            video: {
              title: 'GATE COA: Cache Tag Directory & Pipeline Forwarding',
              youtubeUrl: 'https://www.youtube.com/watch?v=rWFH6PLOIEI',
              videoId: 'rWFH6PLOIEI',
              channel: 'Gate Smashers',
              duration: '44:00',
              rationale: 'Covers exact cache bit breakdowns and pipeline hazard stall cycle tables.',
            },
            selfCheck: [
              {
                id: 'q-gate-s3-1',
                prompt: 'A 32-bit physical address space has a 64 KB 4-way set-associative cache with 64-byte blocks. How many Tag bits are needed?',
                options: ['16', '18', '20', '14'],
                correctIndex: 1,
                explanation: 'Block offset = log2(64) = 6 bits. Total blocks = 64KB/64B = 1024. Sets = 1024/4 = 256 => 8 index bits. Tag = 32 − 8 − 6 = 18 bits.',
              },
            ],
          },
          {
            id: 'gate-s4-pds',
            paperId: 'gate-core-cs',
            unitNumber: 'Section 4',
            title: 'Programming & Data Structures',
            weightageHint: '9–11 Marks',
            syllabusTopics: [
              'Programming in C: Recursion, Pointers, Arrays, Structs, Dynamic Memory, Static/Dynamic Scoping',
              'Linear DS: Stacks, Queues, Linked Lists, Prefix/Postfix conversion',
              'Non-Linear DS: Trees, Binary Search Trees, Binary Heaps, Graphs (Adjacency List/Matrix)',
            ],
            tutorialSummary:
              'Predictably tests C pointer arithmetic, recursive call-tree tracing, BST traversals (reconstructing a unique tree from Inorder + Preorder/Postorder), and binary heap operations.',
            shortNotes: [
              'Inorder + Preorder OR Inorder + Postorder uniquely determines a binary tree; Preorder + Postorder alone does NOT (unless full binary tree).',
              'In any non-empty binary tree, leaf nodes L = nodes of degree 2 (N_2) + 1.',
              'Pointer arithmetic scales by sizeof(*ptr): `p + 1` advances by sizeof(element) bytes.',
            ],
            importantExamNotes: [
              'Static (lexical) scoping resolves free variables from the enclosing textual block; Dynamic scoping walks the runtime call stack.',
            ],
            video: {
              title: 'C Pointers, Recursion & Binary Tree Properties for GATE',
              youtubeUrl: 'https://www.youtube.com/watch?v=4NPOIaVuufM',
              videoId: '4NPOIaVuufM',
              channel: 'CS Core Lectures',
              duration: '40:10',
              rationale: 'Traces subtle pointer indirection, stack frames, and heap height formulas step-by-step.',
            },
            selfCheck: [
              {
                id: 'q-gate-s4-1',
                prompt: 'In a binary tree with 15 nodes having exactly two children, how many leaf nodes exist?',
                options: ['14', '15', '16', '30'],
                correctIndex: 2,
                explanation: 'By the binary tree handshake identity, L = N_2 + 1 = 15 + 1 = 16 leaf nodes.',
              },
            ],
          },
          {
            id: 'gate-s5-algo',
            paperId: 'gate-core-cs',
            unitNumber: 'Section 5',
            title: 'Algorithms',
            weightageHint: '8–10 Marks',
            syllabusTopics: [
              'Asymptotic worst-case time & space complexity, Recurrence relations & Master Theorem',
              'Searching, Sorting, Hashing & Collision Resolution',
              'Greedy Algorithms (Activity Selection, Huffman, Prim, Kruskal, Dijkstra)',
              'Dynamic Programming (LCS, Matrix Chain, Edit Distance, Floyd-Warshall, Bellman-Ford)',
              'Divide-and-Conquer & Graph Traversals (BFS, DFS, Topological Sort, SCCs)',
            ],
            tutorialSummary:
              'Algorithms blends formal asymptotic proof questions with trace problems on Dijkstra, MST cut properties, QuickSort partition counts, and DP table dimensions.',
            shortNotes: [
              'Cut Property: The minimum-weight edge crossing any cut of a weighted graph with distinct weights ALWAYS belongs to its unique MST.',
              'DFS Edge Types on directed graphs: Tree, Back (indicates cycle!), Forward, Cross.',
              'Linear-time worst-case median selection uses Median-of-Medians (BFPRT): T(n) = T(n/5) + T(7n/10) + O(n) = O(n).',
            ],
            importantExamNotes: [
              'Explore both the Big-O Explorer and Sorting Stepper sandboxes in E-Sphere to reinforce visual intuition.',
            ],
            video: {
              title: 'GATE Algorithms: Recurrences, MST Cut Property & Shortest Paths',
              youtubeUrl: 'https://www.youtube.com/watch?v=XB4MIexjvY0',
              videoId: 'XB4MIexjvY0',
              channel: 'Abdul Bari',
              duration: '47:30',
              rationale: 'Focuses on GATE-favorite graph invariants, Master theorem edge cases, and DP recurrences.',
            },
            selfCheck: [
              {
                id: 'q-gate-s5-1',
                prompt: 'A directed graph is a DAG (Directed Acyclic Graph) if and only if a DFS traversal produces NO:',
                options: ['Forward edges', 'Cross edges', 'Back edges', 'Tree edges'],
                correctIndex: 2,
                explanation: 'A back edge connects a vertex to one of its active ancestors on the DFS recursion stack, closing a directed cycle.',
              },
            ],
          },
          {
            id: 'gate-s6-toc',
            paperId: 'gate-core-cs',
            unitNumber: 'Section 6',
            title: 'Theory of Computation (TOC)',
            weightageHint: '7–9 Marks',
            syllabusTopics: [
              'Regular Expressions and Finite Automata (DFA minimization, Myhill-Nerode equivalence classes)',
              'Context-Free Grammars and Push-Down Automata (DPDA vs NPDA, DCFL closure)',
              'Regular and Context-Free Languages, Pumping Lemma',
              'Turing Machines, Recursive & Recursively Enumerable languages, Undecidability & Reductions',
            ],
            tutorialSummary:
              'TOC rewards conceptual rigor: knowing minimal DFA state counts via Myhill-Nerode, separating DCFL from CFL, and mapping undecidable reductions (ATM, HALT, PCP) wins rapid GATE marks.',
            shortNotes: [
              'Minimal DFA states = number of Myhill-Nerode equivalence classes of L.',
              'A language L is Recursive (Decidable) iff BOTH L and its complement L\' are Recursively Enumerable.',
              'DCFLs are closed under Complement (unlike general CFLs), but NOT under Union or Intersection.',
            ],
            importantExamNotes: [
              'Regular ⊂ DCFL ⊂ CFL ⊂ CSL ⊂ Recursive ⊂ Recursively Enumerable.',
              'Emptiness & Membership are decidable for Regular and CFL; Equivalence is decidable ONLY for Regular (undecidable for CFL).',
            ],
            video: {
              title: 'Myhill-Nerode, Chomsky Closure & Decidability Matrix',
              youtubeUrl: 'https://www.youtube.com/watch?v=s8tSkHAfqhk',
              videoId: 's8tSkHAfqhk',
              channel: 'TOC Deep Dive',
              duration: '42:15',
              rationale: 'Covers exact minimal-DFA state counting and Turing decidability reductions.',
            },
            selfCheck: [
              {
                id: 'q-gate-s6-1',
                prompt: 'What is the minimum number of states in a DFA accepting all binary strings divisible by 5?',
                options: ['4', '5', '6', '10'],
                correctIndex: 1,
                explanation: 'Remainders modulo 5 are {0, 1, 2, 3, 4}, forming 5 Myhill-Nerode equivalence classes (state 0 accepting).',
              },
            ],
          },
          {
            id: 'gate-s7-cd',
            paperId: 'gate-core-cs',
            unitNumber: 'Section 7',
            title: 'Compiler Design',
            weightageHint: '4–6 Marks',
            syllabusTopics: [
              'Lexical Analysis (Tokens, Lexemes, Regular definitions)',
              'Parsing: Top-down (LL(1), FIRST & FOLLOW) and Bottom-up (LR(0), SLR(1), LALR(1), CLR(1))',
              'Syntax-Directed Translation (Synthesized vs Inherited attributes, S-attributed & L-attributed)',
              'Runtime Environments (Activation Records, Static/Access Links), Intermediate Code (3-Address, SSA) & Local Optimizations (Liveness, Constant Propagation)',
            ],
            tutorialSummary:
              'Compact, high-accuracy GATE section. Computing FIRST/FOLLOW sets, spotting Shift-Reduce vs Reduce-Reduce conflicts, and counting minimum registers/temporaries in 3-address DAGs yield near-100% accuracy.',
            shortNotes: [
              'In LL(1), if A -> α | β, then FIRST(α) ∩ FIRST(β) must be empty, and if ε ∈ FIRST(α), then FIRST(β) ∩ FOLLOW(A) must be empty.',
              'LALR(1) merges CLR(1) states sharing the same LR(0) core items—can NEVER introduce a new Shift-Reduce conflict, only Reduce-Reduce conflicts.',
              'Activation Record holds: Return value, Actual params, Control link (caller frame), Access link (lexical parent), Saved registers, Locals.',
            ],
            importantExamNotes: [
              'Basic block has one entry point (leader) and one exit point with no internal jumps.',
            ],
            video: {
              title: 'Compiler Design: FIRST/FOLLOW, LR Conflicts & SDT Rules',
              youtubeUrl: 'https://www.youtube.com/watch?v=pTB30aXS77U',
              videoId: 'pTB30aXS77U',
              channel: 'Compiler Craft Series',
              duration: '35:40',
              rationale: 'Focuses strictly on GATE parser conflict questions and live-variable dataflow analysis.',
            },
            selfCheck: [
              {
                id: 'q-gate-s7-1',
                prompt: 'Merging CLR(1) states with identical LR(0) cores to build an LALR(1) parser can introduce which conflict?',
                options: ['Shift-Shift conflict', 'Shift-Reduce conflict', 'Reduce-Reduce conflict', 'Lexical conflict'],
                correctIndex: 2,
                explanation: 'Merging lookahead sets in LALR(1) preserves all shift conditions without new Shift-Reduce conflicts, but can combine conflicting reductions into a Reduce-Reduce conflict.',
              },
            ],
          },
          {
            id: 'gate-s8-os',
            paperId: 'gate-core-cs',
            unitNumber: 'Section 8',
            title: 'Operating System',
            weightageHint: '8–10 Marks',
            syllabusTopics: [
              'System Calls, Processes, Threads, Inter-Process Communication, Concurrency & Synchronization',
              'Deadlock prevention, avoidance (Banker), detection & recovery',
              'CPU and I/O Scheduling (FCFS, SJF, SRTF, RR, Priority)',
              'Memory Management, Virtual Memory (Multi-level Paging, Inverted Page Tables, TLB) & File Systems',
            ],
            tutorialSummary:
              'Heavily numerical GATE section testing fork() process counting, semaphore interleaving bugs, multi-level page table sizing, and CPU scheduling turnaround metrics.',
            shortNotes: [
              'n consecutive fork() calls create 2^n total processes (2^n − 1 child processes).',
              'Inverted Page Table has one entry per PHYSICAL frame (size proportional to RAM, not virtual space).',
              'Multi-level paging inner page table size must fit inside a single page frame to stay contiguous.',
            ],
            importantExamNotes: [
              'Practice scheduling timelines interactively in the E-Sphere CPU Scheduling Gantt Simulator.',
            ],
            video: {
              title: 'GATE OS: fork(), Semaphores, Paging & Scheduling Numericals',
              youtubeUrl: 'https://www.youtube.com/watch?v=zFnrUVqtiw0',
              videoId: 'zFnrUVqtiw0',
              channel: 'Gate Smashers',
              duration: '48:00',
              rationale: 'Covers all recurring GATE OS numerical archetypes with clean step-by-step verification.',
            },
            selfCheck: [
              {
                id: 'q-gate-s8-1',
                prompt: 'How many child processes are created when a parent executes 4 consecutive fork() calls inside a loop?',
                options: ['4', '8', '15', '16'],
                correctIndex: 2,
                explanation: 'Total processes = 2^4 = 16; subtracting the original parent leaves 16 − 1 = 15 child processes.',
              },
            ],
          },
          {
            id: 'gate-s9-dbms',
            paperId: 'gate-core-cs',
            unitNumber: 'Section 9',
            title: 'Databases',
            weightageHint: '7–9 Marks',
            syllabusTopics: [
              'ER-Model & Relational Model (Relational Algebra, Tuple Calculus, SQL)',
              'Integrity Constraints, Functional Dependencies & Normal Forms (1NF–BCNF)',
              'File Organization, Indexing (B and B+ Trees) & Hashing',
              'Transactions & Concurrency Control (Conflict/View Serializability, 2PL, Timestamp Ordering)',
            ],
            tutorialSummary:
              'Predictable, high-accuracy GATE core section driven by SQL nested correlated subqueries, candidate key enumeration, B+ tree maximum order math, and conflict-serializability graphs.',
            shortNotes: [
              'Correlated SQL subquery executes once per outer row; `NOT IN` returns empty if subquery emits ANY NULL!',
              'B+ tree internal node order p satisfies: p·P_block + (p − 1)·K_size ≤ Block_Size.',
              'Every 2-attribute table is in BCNF; every all-key table is in BCNF.',
            ],
            importantExamNotes: [
              'Use the E-Sphere Database Normalization Stepper to inspect FDs, anomalies, and generated SQL DDL.',
            ],
            video: {
              title: 'GATE DBMS: B+ Tree Order Math, SQL NULL Traps & Normalization',
              youtubeUrl: 'https://www.youtube.com/watch?v=aZjYr87r1b8',
              videoId: 'aZjYr87r1b8',
              channel: 'Abdul Bari',
              duration: '45:10',
              rationale: 'Walks through B+ tree node capacity equations and tricky SQL correlated queries.',
            },
            selfCheck: [
              {
                id: 'q-gate-s9-1',
                prompt: 'What does `SELECT * FROM emp WHERE dept_id NOT IN (10, 20, NULL)` return in standard SQL?',
                options: ['All employees not in dept 10 or 20', 'Zero rows (empty set)', 'All employees with NULL dept_id', 'Syntax error'],
                correctIndex: 1,
                explanation: '`x NOT IN (10, 20, NULL)` expands to `x != 10 AND x != 20 AND x != NULL`, which evaluates to UNKNOWN for every row, returning 0 rows.',
              },
            ],
          },
          {
            id: 'gate-s10-cn',
            paperId: 'gate-core-cs',
            unitNumber: 'Section 10',
            title: 'Computer Networks',
            weightageHint: '7–9 Marks',
            syllabusTopics: [
              'Concept of Layering (OSI & TCP/IP), Packet vs Circuit Switching',
              'Data Link Layer: Framing, Error Detection (CRC), MAC (Ethernet CSMA/CD), Bridges & Spanning Tree',
              'Routing Protocols (Distance Vector, Link State), Fragmentation, IPv4/CIDR, ARP, DHCP, NAT',
              'Transport Layer: Flow & Congestion Control (TCP Slow Start, AIMD, Sliding Window), UDP, Sockets',
              'Application Layer Protocols: DNS, SMTP, HTTP, FTP, Email',
            ],
            tutorialSummary:
              'GATE Computer Networks emphasizes quantitative precision: Stop-and-Wait / Go-Back-N efficiency, Ethernet backoff/frame size, IPv4 fragmentation offsets, and TCP congestion window evolution across RTT rounds.',
            shortNotes: [
              'Bandwidth-Delay Product (BDP) = Bandwidth × RTT determines optimal TCP window size for 100% pipe utilization.',
              'Sliding window max throughput = min(1, W / (1 + 2a)), where a = T_prop / T_trans.',
              'CRC generator of degree r appends r zero bits and produces an r-bit remainder.',
            ],
            importantExamNotes: [
              'Run the E-Sphere TCP 3-Way Handshake State Machine to inspect SYN/ACK sequence numbers and packet loss recovery.',
            ],
            video: {
              title: 'GATE Networks: Sliding Window, TCP Congestion & IPv4 Fragmentation',
              youtubeUrl: 'https://www.youtube.com/watch?v=F27PLin3mq0',
              videoId: 'F27PLin3mq0',
              channel: 'Hussein Nasser',
              duration: '46:25',
              rationale: 'Connects TCP state mechanics, congestion control rounds, and packet header arithmetic cleanly.',
            },
            selfCheck: [
              {
                id: 'q-gate-s10-1',
                prompt: 'In TCP congestion control, if cwnd = 32 MSS and a Timeout occurs, what are the new values of ssthresh and cwnd?',
                options: [
                  'ssthresh = 16 MSS, cwnd = 16 MSS',
                  'ssthresh = 16 MSS, cwnd = 1 MSS',
                  'ssthresh = 32 MSS, cwnd = 1 MSS',
                  'ssthresh = 8 MSS, cwnd = 8 MSS',
                ],
                correctIndex: 1,
                explanation: 'On a Timeout, TCP sets ssthresh = cwnd / 2 = 16 MSS and drops cwnd back to 1 MSS to re-enter Slow Start.',
              },
            ],
          },
        ],
      },
    ],
  },
];

export const SEED_EXAMS: ExamHub[] = RAW_SEED_EXAMS.map((exam) => ({
  ...exam,
  papers: exam.papers.map((paper) => ({
    ...paper,
    units: paper.units.map((unit) => {
      const verified = VERIFIED_YOUTUBE_VIDEOS[unit.id];
      return {
        ...unit,
        video: verified
          ? {
              ...unit.video,
              videoId: verified.videoId,
              youtubeUrl: verified.youtubeUrl,
              title: verified.title,
              channel: verified.channel,
              duration: verified.duration,
            }
          : unit.video,
        detailedNotes: DETAILED_EXAM_NOTES[unit.id] ?? [],
      };
    }),
  })),
}));

