import type { DetailedNoteSection } from '../../src/types/esphere.ts';

export const DETAILED_EXAM_NOTES: Record<string, DetailedNoteSection[]> = {
  // ================= UGC NET PAPER 1 (UNITS I - X) =================
  'net-p1-u1': [
    {
      heading: '1. Levels of Teaching (Herbart, Morrison & Hunt)',
      content:
        'Effective pedagogy progresses through three distinct cognitive tiers. At the Memory Level (Herbart), instruction prioritizes factual retention, stimulus-response conditioning, and structured drill; the teacher dominates while learners memorize foundational vocabulary and rules. At the Understanding Level (Morrison), learners grasp underlying principles, compare relationships, and apply generalizations to unfamiliar cases. At the Reflective Level (Hunt), instruction shifts to inquiry-driven problem solving where learners formulate hypotheses, test assumptions, and critique evidence independently.',
      keyPoints: [
        'Memory Level (Herbartian 5 steps): Preparation -> Presentation -> Comparison -> Generalization -> Application.',
        'Understanding Level (Morrison mastery model): Exploration -> Presentation -> Assimilation -> Organization -> Recitation.',
        'Reflective Level (Hunt): Problematic situation -> Hypothesis generation -> Data testing -> Verification.',
      ],
    },
    {
      heading: '2. Bloom Taxonomy & Instructional Objectives',
      content:
        'Benjamin Bloom and colleagues organized learning objectives into three domains: Cognitive (mental skills), Affective (attitudes and values — Krathwohl), and Psychomotor (physical coordination — Simpson/Dave). Anderson and Krathwohl (2001) revised the cognitive hierarchy into six active verb tiers: Remember -> Understand -> Apply -> Analyze -> Evaluate -> Create.',
      keyPoints: [
        'Affective hierarchy: Receiving -> Responding -> Valuing -> Organizing -> Characterizing.',
        'Gagne Nine Events of Instruction bridge cognitive psychology with lesson structure (Gain attention -> Inform objectives -> Recall prior learning -> Present stimulus -> Provide guidance -> Elicit performance -> Feedback -> Assess -> Enhance retention).',
      ],
    },
    {
      heading: '3. Digital Teaching Platforms & Evaluation Systems',
      content:
        'India national digital education stack centers on SWAYAM (Study Webs of Active-Learning for Young Aspiring Minds) hosted via 9 National Coordinators (AICTE, NPTEL, UGC, CEC, NCERT, NIOS, IGNOU, IIMB, NITTTR) and SWAYAMPRABHA (24x7 DTH educational TV channels via GSAT-15). Evaluation distinguishes Formative (ongoing diagnostic feedback during learning), Summative (terminal certification), Diagnostic (pinpointing learning gaps), Placement (entry readiness), and Choice Based Credit System (CBCS) grading.',
      keyPoints: [
        'Norm-Referenced Evaluation ranks a learner against a peer group (percentile); Criterion-Referenced checks mastery against absolute learning standards.',
        'Reliability = consistency of scores across repeated trials; Validity = whether the test genuinely measures what it claims to measure.',
      ],
    },
  ],
  'net-p1-u2': [
    {
      heading: '1. Research Paradigms & Typology',
      content:
        'Positivism asserts that objective reality can be measured empirically through quantitative observation and deductive hypothesis testing. Post-positivism acknowledges researcher bias and probabilistic truth, blending quantitative rigor with qualitative triangulation. Fundamental (basic) research expands theoretical knowledge; Applied research solves practical industry or policy problems; Action research empowers practitioners (such as teachers) to iteratively improve local practice.',
      keyPoints: [
        'Experimental research manipulates Independent Variables (IV) under random assignment to measure causal change in Dependent Variables (DV).',
        'Ex-post facto (causal-comparative) studies investigate causes retrospectively when ethical or practical barriers prevent random manipulation.',
        'Ethnography studies cultural groups in natural settings; Phenomenology explores lived human experiences; Grounded Theory builds theory inductively from field data.',
      ],
    },
    {
      heading: '2. Sampling Methods & Measurement Scales',
      content:
        'Probability sampling gives every population member a known non-zero selection chance, enabling statistical generalization (Simple Random, Systematic, Stratified for heterogeneous subgroups, Cluster for geographically dispersed groups). Non-probability sampling is used in exploratory or qualitative work (Convenience, Purposive/Judgmental, Quota, Snowball for hard-to-reach populations).',
      keyPoints: [
        'NOIR Measurement Scales: Nominal (categories only, Mode), Ordinal (ranked order, Median), Interval (equal intervals, arbitrary zero e.g. Celsius, Mean), Ratio (true absolute zero e.g. height/income, Geometric Mean).',
        'Standard Error of Mean (SEM) = σ / √n; quadrupling sample size n cuts sampling error in half.',
      ],
    },
    {
      heading: '3. Hypothesis Testing, Errors & Academic Ethics',
      content:
        'Statistical testing starts by assuming the Null Hypothesis (H0: no effect or no difference). Researchers choose a significance threshold α (typically 0.05 or 0.01). If p-value < α, H0 is rejected. Failing to safeguard research integrity introduces fabrication, falsification, or plagiarism (governed in India by UGC 2018 Academic Integrity Regulations).',
      keyPoints: [
        'Type I Error (α): Rejecting true H0 (False Positive). Type II Error (β): Retaining false H0 (False Negative). Statistical Power = 1 − β.',
        'Parametric tests (t-test, ANOVA, Pearson r) assume normal distribution & interval/ratio data; Non-parametric tests (Chi-Square, Mann-Whitney U, Kruskal-Wallis, Spearman rho) relax normality assumptions.',
      ],
    },
  ],
  'net-p1-u3': [
    {
      heading: '1. Systematic Passage Deconstruction',
      content:
        'UGC NET Paper 1 passages typically span 300–450 words drawn from humanities, economics, science policy, or educational philosophy. Every paragraph carries one structural role: introducing the thesis, presenting supporting evidence, raising a counter-argument, or synthesizing a conclusion. Identifying pivot words ("however", "nevertheless", "consequently", "in contrast") immediately locates the author primary claim.',
      keyPoints: [
        'Step 1: Skim the 5 question stems in 20 seconds to tag factual vs inference vs vocabulary questions.',
        'Step 2: Read paragraph opening and closing sentences carefully to map where each argument lives.',
        'Step 3: Eliminate options that distort scope (too broad, too narrow, reversed cause-effect, or imported external facts).',
      ],
    },
    {
      heading: '2. Distinguishing Inference, Assumption & Author Tone',
      content:
        'A valid Inference must be strictly true given the statements in the passage. An Assumption is an unstated premise the author relies upon for the argument to hold. Tone questions evaluate emotional polarity and neutrality: academic passages most frequently exhibit analytical, objective, cautiously optimistic, or constructively critical tones rather than extreme hostility or blind praise.',
      keyPoints: [
        'Beware of "true in real life, unsupported in text" distractors—NTA evaluates text fidelity strictly.',
        'For title/central-idea questions, select the option that encompasses the full arc of the passage rather than a single supporting example.',
      ],
    },
  ],
  'net-p1-u4': [
    {
      heading: '1. Classical & Modern Communication Models',
      content:
        'Communication theory evolved across three stages. Linear models (Aristotle rhetorical model; Lasswell 5Ws: Who says What in Which channel to Whom with What effect; Shannon-Weaver 1949 mathematical model; Berlo SMCR) treat messaging as one-way transmission affected by channel noise. Interactive models (Osgood-Schramm) add circular feedback and overlapping Fields of Experience. Transactional models (Barnlund, Dance Helical) recognize that communicators simultaneously encode and decode verbal and non-verbal cues in evolving contexts.',
      keyPoints: [
        'Entropy in information theory measures message unpredictability; Redundancy protects accuracy against noise.',
        'Classroom communication is most effective when teacher and student fields of experience overlap and immediate formative feedback closes semantic gaps.',
      ],
    },
    {
      heading: '2. Non-Verbal Taxonomy & Communication Barriers',
      content:
        'Non-verbal channels often carry greater emotional weight than spoken words. Kinesics covers posture, eye contact (Oculesics), and gestures; Proxemics analyzes spatial zones (Intimate 0–1.5 ft, Personal 1.5–4 ft, Social 4–12 ft, Public >12 ft); Paralanguage encompasses pitch, tempo, volume, and pauses; Chronemics studies punctuality and time perception.',
      keyPoints: [
        'Semantic Barriers: jargon, denotative vs connotative ambiguity, poor translation.',
        'Psychological Barriers: premature evaluation, cognitive dissonance, selective perception, information overload.',
        'Mass Media Theories: Magic Bullet/Hypodermic Needle (direct strong effect), Two-Step Flow (opinion leaders mediate impact), Uses & Gratifications (active audience).',
      ],
    },
  ],
  'net-p1-u5': [
    {
      heading: '1. Arithmetic Core: Percentages, Ratios & Financial Math',
      content:
        'Quantitative questions in UGC NET reward structural shortcuts over brute-force multiplication. Treat percentages as multiplicative scale factors (a 20% increase multiplies by 6/5; reversing it requires a 1/6 = 16.67% reduction). Profit and Loss always anchor percentage gain/loss on Cost Price (CP), while Discount always anchors on Marked Price (MP).',
      keyPoints: [
        'Markup + Discount combined relation: MP × (1 − d/100) = CP × (1 + p/100).',
        'Simple Interest = (P × R × T) / 100; Compound Interest Amount = P(1 + R/100)^T.',
        'Alligation / Weighted Average quickly solves mixture and combined-class average problems.',
      ],
    },
    {
      heading: '2. Number Series, Coding-Decoding & Time-Speed-Distance',
      content:
        'When solving number series, test four canonical families in order: (1) constant or second-order arithmetic differences, (2) geometric ratios or alternating ×k ± c rules, (3) squares/cubes ± offset (n² ± 1, n³ − n), and (4) interleaved odd/even sub-sequences. For alphabet coding, memorize the EJOTY anchor positions (E=5, J=10, O=15, T=20, Y=25) and opposite letter pairs summing to 27 (A↔Z, B↔Y).',
      keyPoints: [
        'Convert km/h to m/s by multiplying by 5/18; m/s to km/h by multiplying by 18/5.',
        'Relative speed: subtract speeds for same direction; add speeds for opposite directions.',
      ],
    },
  ],
  'net-p1-u6': [
    {
      heading: '1. Categorical Logic & Classical Square of Opposition',
      content:
        'Categorical propositions fall into four standard forms: A (Universal Affirmative: All S are P), E (Universal Negative: No S are P), I (Particular Affirmative: Some S are P), and O (Particular Negative: Some S are not P). Term distribution follows ASEBINOP: A distributes Subject, E distributes Both, I distributes Neither, O distributes Predicate.',
      keyPoints: [
        'Contradictories (A↔O, E↔I): strictly opposite truth values—cannot both be true and cannot both be false.',
        'Contraries (A↔E): cannot both be true, CAN both be false.',
        'Subcontraries (I↔O): cannot both be false, CAN both be true.',
        'Subalternation (A→I, E→O): truth flows downward (All true => Some true); falsity flows upward (Some false => All false).',
      ],
    },
    {
      heading: '2. Indian Logic (Nyaya Epistemology, Pramanas & Hetvabhasa)',
      content:
        'Classical Indian schools recognize up to six valid sources of knowledge (Pramanas): Pratyaksha (direct perception), Anumana (inference grounded in Vyapti — invariable concomitance between Hetu/middle term and Sadhya/major term), Upamana (comparison/analogy), Shabda (verbal testimony), Arthapatti (postulation/implication), and Anupalabdhi (non-apprehension of absence).',
      keyPoints: [
        'Charvaka accepts only Pratyaksha; Buddhism/Vaisheshika accept 2; Samkhya/Yoga accept 3; Nyaya accepts 4; Prabhakara Mimamsa accepts 5; Bhatta Mimamsa & Advaita Vedanta accept all 6.',
        'Hetvabhasa (Fallacies of the Middle Term): Savyabhichara (irregular), Viruddha (contradictory), Satpratipaksha (inferentially contradicted), Asiddha (unproved), Badhita (non-inferentially contradicted by perception).',
      ],
    },
  ],
  'net-p1-u7': [
    {
      heading: '1. Structured Table & Ratio Analysis Workflow',
      content:
        'NTA Data Interpretation sets usually present a 5×5 or 6×5 table combining absolute counts with percentage distributions or male/female ratios. Before answering Q1, scan column headers, row units (thousands, lakhs, percentages), and footnotes carefully—many mistakes come from missing a "figures in hundreds" multiplier.',
      keyPoints: [
        'Ratio of A to B when both share the same percentage base equals the ratio of their percentages directly—no need to multiply out the total base.',
        'Use fraction benchmarks (1/3 ≈ 33.3%, 1/7 ≈ 14.28%, 1/8 = 12.5%, 1/11 ≈ 9.09%) to inspect answer options without long division.',
      ],
    },
    {
      heading: '2. Growth Rates, Missing-Value Deduction & Data Governance',
      content:
        'When a table includes missing cells ("—") alongside row/column totals or averages, reconstruct only the cells explicitly needed by the question using Sum = Average × Count. Distinguish simple total growth over k years from Compound Annual Growth Rate (CAGR).',
      keyPoints: [
        'Average of percentages is NOT the overall percentage unless all denominators are equal—always sum numerators and divide by summed denominators.',
        'Histogram bars touch (continuous grouped intervals); Bar charts have gaps (discrete categories).',
      ],
    },
  ],
  'net-p1-u8': [
    {
      heading: '1. Computer Architecture, Memory Hierarchy & Number Systems',
      content:
        'Digital computers execute instructions through the Fetch-Decode-Execute cycle across CPU registers, L1/L2/L3 static RAM caches (fast flip-flops), dynamic RAM main memory (capacitors requiring refresh), and non-volatile storage (ROM/BIOS, SSD flash, magnetic HDD). Converting between Binary (base 2), Octal (base 8, 3-bit groups), and Hexadecimal (base 16, 4-bit groups) is fast when grouped directly from the radix point.',
      keyPoints: [
        'Volatile memory loses data on power off (Registers, SRAM Cache, DRAM); Non-volatile retains data (ROM, PROM, EPROM, EEPROM, Flash SSD).',
        'ASCII uses 7 bits (128 chars); Extended ASCII uses 8 bits; UTF-8 encodes all Unicode code points backward-compatibly with ASCII.',
      ],
    },
    {
      heading: '2. Internet Protocols, Cybersecurity & National Digital Portals',
      content:
        'Web communication relies on DNS (hostname to IP), HTTP/HTTPS (TLS encrypted web transport), SMTP (outgoing mail), POP3/IMAP (incoming mail retrieval), and VoIP (packetized voice). Cybersecurity threats include Malware (Virus, Worm, Trojan, Ransomware, Spyware), Phishing, Man-in-the-Middle, and DDoS.',
      keyPoints: [
        'Key Indian Higher-Ed ICT Platforms: SWAYAM (MOOCs), NAD / DigiLocker (verified digital certificates), Shodhganga (PhD theses), e-ShodhSindhu (consortium journals), NDL (National Digital Library of India), FOSSEE & Spoken Tutorial (IIT Bombay open-source tools).',
      ],
    },
  ],
  'net-p1-u9': [
    {
      heading: '1. MDGs vs SDGs & Climate Treaties',
      content:
        'The UN Millennium Development Goals (2000–2015) comprised 8 goals primarily targeting developing nations. They were succeeded by the 2030 Agenda Sustainable Development Goals (SDGs, 2015–2030): 17 universal goals and 169 targets balancing economic, social, and environmental sustainability (SDG 4 Quality Education, SDG 6 Clean Water, SDG 7 Clean Energy, SDG 13 Climate Action).',
      keyPoints: [
        'Rio Earth Summit (1992): birthed UNFCCC, Convention on Biological Diversity (CBD), and Agenda 21.',
        'Montreal Protocol (1987) + Kigali Amendment (2016): ozone protection (CFCs -> HCFCs -> HFC phasedown).',
        'Kyoto Protocol (1997, entered 2005): Clean Development Mechanism (CDM), Joint Implementation, Emissions Trading.',
        'Paris Agreement (COP21, 2015): Nationally Determined Contributions (NDCs) aiming for well below 2°C / 1.5°C.',
      ],
    },
    {
      heading: '2. Pollution Metrics, Renewable Energy & NAPCC Missions',
      content:
        'India Air Quality Index (AQI) tracks 8 pollutants: PM10, PM2.5, NO2, SO2, CO, O3, NH3, and Pb (CO2 is NOT in AQI!). Water quality relies on Dissolved Oxygen (DO — higher is healthier) and Biochemical Oxygen Demand (BOD — higher indicates organic sewage load). India NAPCC (2008) defines 8 National Missions including Solar, Enhanced Energy Efficiency, Sustainable Habitat, Water, Sustaining Himalayan Ecosystem, Green India, Sustainable Agriculture, and Strategic Knowledge.',
      keyPoints: [
        'Minamata disease = Mercury poisoning; Itai-Itai = Cadmium poisoning; Blue Baby Syndrome (Methemoglobinemia) = Nitrate contamination; Fluorosis = Excess Fluoride.',
        'India renewable capacity order (largest installed): Solar > Wind > Large Hydro > Bio-power.',
      ],
    },
  ],
  'net-p1-u10': [
    {
      heading: '1. Ancient Learning Centers & Post-Independence Commissions',
      content:
        'Ancient India pioneered residential multidisciplinary universities: Takshashila (oldest, famed for Panini grammar, Kautilya Arthashastra, Charaka medicine), Nalanda (Bihar, founded by Kumaragupta I, huge library Ratnasagara/Ratnodadhi/Ratnaranjaka), Vikramshila (Dharmapala, Vajrayana studies), and Vallabhi (Gujarat). Post-independence reform began with the University Education Commission (Radhakrishnan, 1948–49), Secondary Education Commission (Mudaliar, 1952–53), and Education Commission (Kothari, 1964–66, recommending the 10+2+3 pattern and 6% GDP expenditure).',
      keyPoints: [
        'Macaulay Minute (1835) promoted English instruction; Wood Despatch (1854) recommended establishing universities in Calcutta, Bombay, and Madras (founded 1857).',
        'UGC became a statutory body under the UGC Act of 1956; NAAC (1994, Bengaluru) handles institutional accreditation.',
      ],
    },
    {
      heading: '2. NEP 2020 Structural Architecture & Governance',
      content:
        'The National Education Policy 2020 (chaired by Dr. K. Kasturirangan) replaces the 10+2 school model with 5+3+3+4 and transforms higher education through multidisciplinary institutions, multiple entry-exit pathways (1-yr Certificate, 2-yr Diploma, 3-yr Bachelor, 4-yr Bachelor with Research), and the Academic Bank of Credits (ABC).',
      keyPoints: [
        'HECI (Higher Education Commission of India) single umbrella regulator (excluding medical & legal) with 4 verticals: NHERC (Regulation), NAC (Accreditation), HEGC (Funding/Grants), GEC (Academic Standards).',
        'National Research Foundation (NRF) funds peer-reviewed multidisciplinary research across universities.',
      ],
    },
  ],

  // ================= UGC NET PAPER 2 — CODE 87 (UNITS 1 - 10) =================
  'net-p2-u1': [
    {
      heading: '1. Propositional Logic, Quantifiers & Algebraic Structures',
      content:
        'Propositional logic verifies validity via truth tables, semantic equivalences (De Morgan laws, implication elimination P→Q ≡ ¬P∨Q), and Normal Forms (CNF/DNF). Predicate logic introduces ∀ and ∃ quantifiers where ¬(∀x P(x)) ≡ ∃x ¬P(x). Algebraic structures form a strict hierarchy by axioms satisfied: Semigroup (Closure + Associativity) -> Monoid (+ Identity) -> Group (+ Inverse) -> Abelian Group (+ Commutativity).',
      keyPoints: [
        'Lagrange Theorem: Order of every subgroup H divides the order of finite group G.',
        'A Lattice is a poset where every pair {a, b} has a unique LUB (join ∨) and GLB (meet ∧). A Boolean Algebra is a complemented, distributive lattice.',
      ],
    },
    {
      heading: '2. Graph Theory, Combinatorics & Operations Research',
      content:
        'Handshake Lemma states Σ deg(v) = 2|E|, implying the number of odd-degree vertices is always even. Chromatic number χ(G) is the minimum colors for proper vertex coloring (Bipartite graphs have χ = 2 and contain no odd cycles; Planar graphs satisfy χ ≤ 4 by Four-Color Theorem). In Operations Research, Linear Programming (Simplex) moves along extreme vertices of the convex feasible polytope, while PERT/CPM finds critical paths with zero slack.',
      keyPoints: [
        'Kuratowski Theorem: A graph is planar iff it contains no subgraph homeomorphic to K_5 or K_(3,3).',
        'Inclusion-Exclusion Principle: |A ∪ B ∪ C| = Σ|A| − Σ|A∩B| + |A∩B∩C|; Derangements D_n = n! Σ (−1)^k / k!.',
        'Transportation problem initial basic feasible solutions: Northwest Corner, Least Cost, Vogel Approximation (VAM — closest to optimal).',
      ],
    },
  ],
  'net-p2-u2': [
    {
      heading: '1. Digital Logic Synthesis & Sequential Design',
      content:
        'Boolean minimization via Karnaugh Maps groups adjacent 2^k minterms to eliminate k literals. Essential Prime Implicants cover at least one minterm covered by no other prime implicant and must appear in every minimal SOP. Sequential circuits depend on both current inputs and stored flip-flop states (SR, JK avoiding S=R=1 race, D delay latch, T toggle).',
      keyPoints: [
        'JK Flip-Flop characteristic equation: Q(t+1) = J·Q\' + K\'·Q; Master-Slave or Edge-Triggering eliminates race-around condition.',
        'Booth Algorithm multiplies signed 2s-complement numbers efficiently by collapsing runs of 1s into one subtraction and one addition.',
      ],
    },
    {
      heading: '2. Pipelining, Cache Organization & I/O Transfer Modes',
      content:
        'Instruction pipelining overlaps IF, ID, EX, MEM, and WB stages across sequential instructions. Structural hazards (hardware contention), Data hazards (RAW solved by forwarding/stalls, WAR/WAW solved by register renaming), and Control hazards (branches mitigated via branch prediction & delayed slots) reduce ideal throughput.',
      keyPoints: [
        'Cache Bit Formula: Address Bits = Tag + Set Index + Block Offset. Fully associative has 0 index bits; Direct-mapped has 1 line per set.',
        'DMA (Direct Memory Access) transfers bulk blocks directly between I/O controller and RAM without CPU involvement per word (Burst mode halts CPU; Cycle stealing interleaves single bus cycles).',
      ],
    },
  ],
  'net-p2-u3': [
    {
      heading: '1. Programming Language Semantics, Memory & OOP Internals',
      content:
        'A compiled C/C++ process divides virtual memory into Text (code), Initialized Data, BSS (zero-initialized globals/statics), Heap (dynamic malloc/new growing upward), and Stack (activation frames growing downward). Parameter passing modes behave differently under aliasing: Call-by-Value copies arguments, Call-by-Reference passes l-value addresses, and Call-by-Name (Algol) performs textual macro-like substitution.',
      keyPoints: [
        'Virtual functions enable runtime polymorphism via per-class VTables and per-instance hidden vptr pointers.',
        'Friend functions in C++ access private members without breaking encapsulation via inheritance; Virtual base classes solve diamond ambiguity.',
      ],
    },
    {
      heading: '2. 2D/3D Computer Graphics Pipelines & Curves',
      content:
        'Rasterization converts mathematical primitives into pixel coordinates. DDA increments floating-point slopes, while Bresenham Line and Midpoint Circle algorithms rely exclusively on integer decision parameters. Homogeneous coordinates [x, y, 1]^T unify translation, rotation, scaling, reflection, and shear into composable 3×3 matrix products.',
      keyPoints: [
        'Composite rotation about pivot (x_p, y_p): Translate(−x_p, −y_p) -> Rotate(θ) -> Translate(+x_p, +y_p).',
        '3D Projection: Parallel (Orthographic/Oblique, preserves proportions) vs Perspective (lines converge to vanishing points, realistic depth foreshortening).',
        'Z-Buffer (Depth Buffer) performs O(1) per-pixel hidden-surface resolution in image space without sorting polygons.',
      ],
    },
  ],
  'net-p2-u4': [
    {
      heading: '1. Relational Algebra, SQL Evaluation & Normal Forms',
      content:
        'Relational Algebra defines 5 core primitive operators: Selection (σ), Projection (π), Cartesian Product (×), Union (∪), and Set Difference (−), from which Joins (⋈), Intersection (∩), and Division (÷) derive. Normalization decomposes schemas using Functional Dependencies (Armstrong Axioms: Reflexivity, Augmentation, Transitivity) to guarantee Lossless Joins and eliminate anomalies.',
      keyPoints: [
        'Candidate Key Closure Test: Attribute set K is a superkey iff K+ contains all attributes of R; it is a candidate key iff no proper subset of K is a superkey.',
        '3NF Synthesis Algorithm (Bernstein) guarantees BOTH Lossless Join and Dependency Preservation; BCNF Decomposition guarantees Lossless Join but may drop a dependency.',
      ],
    },
    {
      heading: '2. Transactions, B+ Tree Indexing & Data Warehousing',
      content:
        'Concurrent schedules are Conflict-Serializable iff their precedence graph (edges drawn for RW, WR, WW conflicts on the same item) contains no cycles. Strict 2PL guarantees serializability and prevents cascading rollbacks. Beyond OLTP, Data Warehouses organize historical subject-oriented, integrated, time-variant, non-volatile data in Star or Snowflake schemas powering OLAP cubes and Association Rule Mining (Support & Confidence in Apriori).',
      keyPoints: [
        'Support(X -> Y) = P(X ∪ Y); Confidence(X -> Y) = Support(X ∪ Y) / Support(X).',
        'NoSQL families: Key-Value (Redis), Document (MongoDB), Column-Family (Cassandra), Graph (Neo4j).',
      ],
    },
  ],
  'net-p2-u5': [
    {
      heading: '1. System Software: Assemblers, Macros, Linkers & Loaders',
      content:
        'System software bridges human-readable programs and bare hardware. A 2-Pass Assembler resolves forward label references by recording all symbol addresses in SYMTAB during Pass 1 and emitting object opcodes during Pass 2. Macro processors perform compile-time textual expansion using MNT (Macro Name Table) and MDT (Macro Definition Table). Linkers combine separately compiled object modules and resolve external symbols, while Loaders place executable images into RAM and apply address relocation.',
      keyPoints: [
        'Absolute Loader places code at fixed compile-time addresses; Relocating Loader adjusts address constants at load time; Dynamic Linker binds shared libraries (.so/.dll) at runtime.',
      ],
    },
    {
      heading: '2. Process Scheduling, Synchronization, Memory & Storage',
      content:
        'OS kernels virtualize CPU, memory, and storage. CPU scheduling policies balance turnaround time (SJF/SRTF optimal) against interactive responsiveness (Round Robin). Synchronization enforces critical section invariants via atomic hardware test-and-set / compare-and-swap, semaphores, and monitors. Virtual memory maps logical pages to physical frames via TLB-cached page tables, while disk schedulers (SSTF, SCAN, C-SCAN, LOOK) minimize mechanical seek movement.',
      keyPoints: [
        'Thrashing occurs when total working sets exceed physical RAM frames, driving page-fault rates sky-high and CPU utilization near zero.',
        'Indexed File Allocation (Unix Inodes) supports fast direct random access without external fragmentation.',
      ],
    },
  ],
  'net-p2-u6': [
    {
      heading: '1. SDLC Models, Design Modularity & Estimation Metrics',
      content:
        'Process models match project uncertainty: Waterfall fits frozen requirements; Boehm Spiral explicitly evaluates risk every iteration; Agile/Scrum delivers incremental working software in 1–4 week sprints. High-quality modular architecture maximizes intra-module Cohesion (Functional best) while minimizing inter-module Coupling (Data best).',
      keyPoints: [
        'Basic COCOMO Effort E = a · (KLOC)^b person-months: Organic (a=2.4, b=1.05), Semi-Detached (a=3.0, b=1.12), Embedded (a=3.6, b=1.20).',
        'Function Point (FP) = UFP × CAF, where UFP weights External Inputs, Outputs, Inquiries, Internal Logical Files, and External Interface Files.',
      ],
    },
    {
      heading: '2. Verification, White/Black-Box Testing & Quality Models',
      content:
        'Verification checks "Are we building the product right?" (reviews, static analysis); Validation checks "Are we building the right product?" (dynamic testing against user needs). White-box structural testing ensures statement, branch, and basis-path coverage bounded by McCabe Cyclomatic Complexity V(G) = E − N + 2P. Black-box functional testing uses Equivalence Partitioning and Boundary Value Analysis (BVA).',
      keyPoints: [
        'Maintenance breakdown: Adaptive (new OS/env), Corrective (bug fixes), Perfective (new features/perf — ~60% of lifecycle cost), Preventive (refactoring).',
        'ISO 9126 / 25010 quality attributes: Functionality, Reliability, Usability, Efficiency, Maintainability, Portability.',
      ],
    },
  ],
  'net-p2-u7': [
    {
      heading: '1. Balanced Search Trees, Heaps & Hashing',
      content:
        'Unbalanced BSTs degrade to O(n) linked lists on sorted inserts. AVL trees maintain strict balance factors in {−1, 0, +1} via single (LL, RR) and double (LR, RL) rotations. Red-Black trees enforce 5 coloring invariants guaranteeing height ≤ 2 log2(n + 1). Hash tables deliver O(1) expected lookups using chaining or open addressing (Linear Probing suffers primary clustering; Quadratic Probing suffers secondary clustering; Double Hashing eliminates both).',
      keyPoints: [
        'Load factor α = n / m. In chaining, unsuccessful search takes Θ(1 + α); successful takes Θ(1 + α/2).',
        'B-Tree of minimum degree t holds between (t − 1) and (2t − 1) keys per non-root node.',
      ],
    },
    {
      heading: '2. Greedy, Dynamic Programming & NP-Completeness',
      content:
        'Greedy algorithms commit to locally optimal choices when a problem exhibits Greedy-Choice Property and Optimal Substructure (Huffman, Fractional Knapsack, Activity Selection, Kruskal/Prim MST, Dijkstra). Dynamic Programming memoizes overlapping subproblems bottom-up or top-down (LCS O(mn), Matrix Chain Multiplication O(n³), 0/1 Knapsack O(nW), Floyd-Warshall O(V³)).',
      keyPoints: [
        'Cook-Levin Theorem proved Boolean Satisfiability (SAT) is the first NP-Complete problem.',
        'Standard NP-Complete reduction chain: SAT -> 3-SAT -> Clique -> Independent Set -> Vertex Cover -> Hamiltonian Cycle -> TSP.',
      ],
    },
  ],
  'net-p2-u8': [
    {
      heading: '1. Chomsky Hierarchy, Closure & Decidability',
      content:
        'Formal languages form four nested Chomsky classes: Type-3 Regular (Finite Automata, right/left-linear grammars), Type-2 Context-Free (Pushdown Automata, A -> α), Type-1 Context-Sensitive (Linear Bounded Automata, |α| ≤ |β|), and Type-0 Recursively Enumerable (Turing Machines). Every NFA has an equivalent DFA via subset construction (up to 2^n states), whereas NPDA is strictly more powerful than DPDA (e.g., even palindromes {ww^R} require non-determinism).',
      keyPoints: [
        'Closure traps: Regular = closed under everything; DCFL = closed under Complement & Regular Intersection, NOT Union/Intersection; CFL = closed under Union, Concat, Star, Regular Intersection, NOT Complement or CFL Intersection.',
        'Undecidable problems: Halting Problem, Post Correspondence Problem (PCP), CFL Equivalence, CFG Ambiguity, TM Emptiness.',
      ],
    },
    {
      heading: '2. Compiler Front-End Parsing & Back-End Optimization',
      content:
        'A compiler runs six phases: Lexical Analysis (DFA tokens) -> Syntax Analysis (parse tree) -> Semantic Analysis (type checking, symbol table) -> Intermediate Code Generation (3-Address Code / Quadruples / Triples) -> Machine-Independent Optimization (dead-code elimination, common subexpression elimination, loop-invariant code motion) -> Code Generation & Register Allocation (graph coloring).',
      keyPoints: [
        'Top-down LL(1) parses leftmost derivation; Bottom-up LR parses rightmost derivation in reverse.',
        'Peephole optimization scans a small sliding window of target instructions to fold redundant loads/stores and algebraic identities.',
      ],
    },
  ],
  'net-p2-u9': [
    {
      heading: '1. Physical, Data Link & Network Layer Mechanics',
      content:
        'The Physical Layer governs modulation, multiplexing (FDM, TDM, WDM), and Shannon/Nyquist channel bounds. Data Link handles framing, CRC polynomial division, ARQ flow control (Stop-and-Wait, Go-Back-N, Selective Repeat), and shared medium access (ALOHA, Ethernet CSMA/CD with binary exponential backoff, Wi-Fi CSMA/CA with RTS/CTS). The Network Layer handles IPv4/IPv6 addressing, CIDR supernetting, fragmentation, ARP/ICMP, and routing (RIP, OSPF, BGP).',
      keyPoints: [
        'Token Bucket allows controlled traffic bursts up to bucket capacity; Leaky Bucket enforces a rigid constant output rate.',
        'NAT translates private RFC 1918 IPv4 spaces (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) onto public IPs via port mapping.',
      ],
    },
    {
      heading: '2. Transport Reliability, Network Security & Cryptography',
      content:
        'TCP guarantees reliable byte streams via 3-way handshakes, cumulative ACKs, sliding windows, and AIMD congestion control. Modern security combines Symmetric Ciphers (AES, DES — fast bulk encryption), Asymmetric Ciphers (RSA based on prime factorization: n = p·q, φ(n) = (p−1)(q−1), e·d ≡ 1 mod φ(n); Diffie-Hellman key exchange based on discrete logarithms), and Cryptographic Hash Functions (SHA-256) for integrity and digital signatures.',
      keyPoints: [
        'Digital Signature signs a message hash with the sender PRIVATE key (provides authentication, integrity, and non-repudiation); anyone verifies with the sender PUBLIC key.',
        'Confidentiality encrypts with the receiver PUBLIC key; only the receiver PRIVATE key can decrypt.',
      ],
    },
  ],
  'net-p2-u10': [
    {
      heading: '1. Heuristic Search, Adversarial Games & Logic Resolution',
      content:
        'Uninformed search explores state spaces blindly: BFS is complete and optimal for unit edge costs (O(b^d) time & space); DFS uses linear O(bm) space but is incomplete on infinite paths; IDDFS merges both strengths. Informed A* evaluates f(n) = g(n) + h(n) and expands the fewest nodes among optimal searchers when h(n) is consistent. Adversarial games use Minimax with Alpha-Beta Pruning, cutting best-case branching from O(b^d) down to O(b^(d/2)).',
      keyPoints: [
        'Resolution refutation proves a First-Order Logic query by converting premises + negated goal to Clause Form (Skolemizing ∃ quantifiers) and deriving the empty clause □.',
        'Unification finds the Most General Unifier (MGU) substitution making two logical predicates identical.',
      ],
    },
    {
      heading: '2. Uncertainty, Fuzzy Logic, Neural Nets & Genetic Algorithms',
      content:
        'Real-world AI agents reason under incomplete data via Bayesian Networks (Directed Acyclic Graphs encoding conditional independence) and Fuzzy Logic (Zadeh graded membership μ(x) ∈ [0, 1], Mamdani inference, Centroid defuzzification). Multi-Layer Perceptrons overcome linear separability limits using non-linear activations (Sigmoid, ReLU) trained via Backpropagation gradient descent.',
      keyPoints: [
        'Genetic Algorithm cycle: Initialization -> Fitness Evaluation -> Selection (Roulette/Tournament) -> Crossover -> Mutation -> Termination.',
        'Hopfield Networks act as associative memory; Kohonen SOMs perform unsupervised competitive clustering.',
      ],
    },
  ],

  // ================= GATE CS UNITS =================
  'gate-ga': [
    {
      heading: '1. Quantitative, Analytical & Spatial Mastery',
      content:
        'GATE General Aptitude contributes 15 marks (five 1-mark and five 2-mark questions). Verbal questions evaluate idiomatic grammar, inference, and sentence ordering; Quantitative tests combinatorics, logarithms, geometry, and probability; Spatial Aptitude evaluates mental 2D/3D folding, rotation, and mirror symmetry.',
      keyPoints: [
        'Attempt GA in the first 20–25 minutes while mental focus is sharpest—high accuracy here sets a strong score floor.',
        'For spatial folding, track one asymmetric corner punch across each reflection line step by step.',
      ],
    },
  ],
  'gate-eng-math': [
    {
      heading: '1. Linear Algebra, Calculus & Probability Essentials',
      content:
        'Engineering Mathematics connects discrete logic with continuous tools. In Linear Algebra, understand rank-nullity (rank(A) + nullity(A) = n), determinant invariance under row additions, and diagonalizability of symmetric matrices. In Calculus, apply L-Hospital rule for 0/0 or ∞/∞ limits and second-derivative extrema tests. In Probability, master Bayes theorem, total probability, and continuous PDFs/CDFs.',
      keyPoints: [
        'Variance Identity: Var(X) = E[X²] − (E[X])²; Var(aX + b) = a²·Var(X).',
        'Cayley-Hamilton Theorem: Every square matrix satisfies its own characteristic polynomial det(A − λI) = 0.',
      ],
    },
  ],
  'gate-s2-dl': [
    {
      heading: '1. Combinational Minimization & Sequential Timing',
      content:
        'Digital Logic GATE problems test minimal gate realizations using NAND/NOR, 2-level SOP/POS equivalence, carry look-ahead adder delay reduction, and state-table deduction for synchronous/asynchronous counters.',
      keyPoints: [
        'Look-Ahead Carry generator computes C_(i+1) = G_i + P_i·C_i in constant 2-gate delay rather than linear ripple delay.',
        'Mod-N counter requires ceil(log2(N)) flip-flops.',
      ],
    },
  ],
  'gate-s3-coa': [
    {
      heading: '1. Pipeline Throughput & Multi-Level Cache Math',
      content:
        'COA numericals reward systematic unit tracking (bytes vs words, bits vs bytes). Always confirm whether memory is byte-addressable or word-addressable before splitting address bits into Tag, Index, and Offset.',
      keyPoints: [
        'Average Memory Access Time (AMAT) = Hit Time + Miss Rate × Miss Penalty.',
        'Pipeline cycle time = max(stage delays) + inter-stage latch register delay.',
      ],
    },
  ],
  'gate-s4-pds': [
    {
      heading: '1. C Pointer Mechanics, Stack Frames & Tree Invariants',
      content:
        'Trace C programs by drawing explicit memory boxes for stack activation frames, pointer addresses, and static variables. Remember that array names decay to pointers to their first element in expressions (except inside `sizeof` and `&arr`).',
      keyPoints: [
        'Full binary tree with n internal nodes has n + 1 leaves and 2n + 1 total nodes.',
        'Postfix evaluation uses a single operand stack; Infix-to-Postfix uses an operator precedence stack.',
      ],
    },
  ],
  'gate-s5-algo': [
    {
      heading: '1. Recurrence Solving, Greedy Proofs & Graph Algorithms',
      content:
        'When Master Theorem does not apply directly (e.g., T(n) = 2T(n/2) + n/log n or unequal splits T(n) = T(n/3) + T(2n/3) + n), use the Recursion Tree method or Akra-Bazzi intuition to sum work per level.',
      keyPoints: [
        'Number of distinct MSTs is 1 whenever all edge weights are distinct.',
        'Shortest path tree from Dijkstra does NOT necessarily equal an MST.',
      ],
    },
  ],
  'gate-s6-toc': [
    {
      heading: '1. Automata Minimization & Undecidability Reductions',
      content:
        'Prove undecidability of a new problem B by reducing a known undecidable problem A (such as A_TM or HALT_TM) to B (A ≤_m B). Always verify reduction direction: reducing B to A proves nothing about B being undecidable.',
      keyPoints: [
        'Every finite language is Regular; every subset of a Regular language is NOT necessarily Regular.',
      ],
    },
  ],
  'gate-s7-cd': [
    {
      heading: '1. Grammar Transformations & Bottom-Up LR Tables',
      content:
        'Eliminate left recursion (`A -> Aα | β` becomes `A -> βA\'`, `A\' -> αA\' | ε`) before computing FIRST and FOLLOW sets for LL(1). For LR parsers, draw the canonical LR(0)/LR(1) automaton states and inspect reduce items for lookahead collisions.',
      keyPoints: [
        'DAG representation of basic blocks automatically detects common subexpressions and dead assignments.',
      ],
    },
  ],
  'gate-s8-os': [
    {
      heading: '1. Concurrency Interleavings, Paging & File Systems',
      content:
        'GATE OS synchronization problems test adversarial thread interleavings on semaphores to check mutual exclusion, deadlock, or minimum/maximum shared variable values. For paging, verify whether outer/inner page tables fit cleanly into single frames.',
      keyPoints: [
        'With p levels of paging and TLB miss, memory accesses per instruction = (p + 1) reads.',
      ],
    },
  ],
  'gate-s9-dbms': [
    {
      heading: '1. Relational Calculus, Indexing & Schedule Hierarchy',
      content:
        'Master translating English universal quantifiers ("students who took ALL courses") into both Relational Algebra division and double-negated SQL `NOT EXISTS (... NOT EXISTS ...)`. Check precedence graphs carefully for conflict serializability.',
      keyPoints: [
        'Dense index has one entry per search-key value; Sparse index has one entry per data block (requires sorted file).',
      ],
    },
  ],
  'gate-s10-cn': [
    {
      heading: '1. Link Utilization, Subnetting & TCP Congestion Traces',
      content:
        'Track propagation delay (Distance / Speed) separately from transmission delay (Frame Size / Bandwidth). Keep units consistent (bits vs bytes, ms vs µs, 10^6 vs 2^20 for network bandwidth—networking ALWAYS uses base-10: 1 Mbps = 10^6 bps).',
      keyPoints: [
        'TCP header minimum size = 20 bytes (max 60 bytes with options); IPv4 header minimum = 20 bytes; UDP header fixed = 8 bytes.',
      ],
    },
  ],
};
