import type { DetailedNoteSection } from '../../src/types/esphere.ts';

export const DETAILED_EXAM_NOTES: Record<string, DetailedNoteSection[]> = {
  // ================= UGC NET PAPER 1 (UNITS I - X) =================
  'net-p1-u1': [
    {
      heading: 'Topic 1.1: What is Teaching? & Nature of Teaching',
      content:
        'Teaching is a process of facilitating learning by imparting knowledge, developing skills, changing attitudes, and promoting intellectual abilities among learners. In simple words, teaching means helping someone learn something. It is not simply transferring information from teacher to student—it is a process of interaction between the teacher, learner, and learning environment. Examples include a teacher explaining a scientific concept, a professor discussing a research paper, a teacher helping students develop critical thinking, and an instructor demonstrating a practical experiment.',
      keyPoints: [
        '1. Interactive process: Teaching involves active interaction between teachers and learners.',
        '2. Purposeful process: Conducted to achieve specific learning objectives.',
        '3. Social process: Involves meaningful social interaction.',
        '4. Continuous process: Learning and teaching continue throughout life.',
        '5. Dynamic process: Teaching methods adapt according to learners and circumstances.',
        '6. Professional activity: Effective teaching requires subject knowledge, skills, and preparation.',
        '7. Both art and science: Combines creativity as well as systematic instructional principles.',
      ],
    },
    {
      heading: 'Topic 1.2: Objectives of Teaching — Three Domains of Learning',
      content:
        'The major objectives of teaching are classified into three domains of learning (Bloom taxonomy framework; Affective refined by Krathwohl, Psychomotor by Simpson/Dave). Together they balance intellectual growth, emotional/ethical attitudes, and hands-on practical abilities. Anderson and Krathwohl (2001) further revised the Cognitive domain into six active verb tiers: Remember -> Understand -> Apply -> Analyse -> Evaluate -> Create.',
      keyPoints: [
        'Cognitive Domain (Knowledge — Thinking & knowledge): Remembering facts, understanding concepts, applying knowledge, analysing information, evaluating ideas, creating new knowledge.',
        'Affective Domain (Attitude — Feelings, values, interests & attitudes): Respecting others, developing positive attitudes, appreciating cultural diversity, developing ethical values. Hierarchy: Receiving -> Responding -> Valuing -> Organizing -> Characterizing.',
        'Psychomotor Domain (Skills — Physical & practical skills): Laboratory experiments, drawing diagrams, operating equipment, performing practical tasks.',
        'Exam Quick Table: Cognitive = Thinking and knowledge | Affective = Feelings and attitudes | Psychomotor = Physical and practical skills.',
      ],
    },
    {
      heading: 'Topic 1.3: Levels of Teaching (Memory, Understanding & Reflective)',
      content:
        'Levels of teaching represent an increasing hierarchy of intellectual involvement: Memory -> Understanding -> Reflective. Each tier changes the main focus, difficulty, learner participation, and role of the teacher.',
      keyPoints: [
        'Level 1 — Memory Level (Associated with Johann Friedrich Herbart): Focuses on memorisation and recall; lowest difficulty; teacher plays a dominant role; learner is mostly receptive. Example: Memorising historical dates or scientific definitions. Herbartian 5 steps: Preparation -> Presentation -> Comparison -> Generalization -> Application.',
        'Level 2 — Understanding Level (Associated with Herbart / H.C. Morrison mastery model): Focuses on understanding concepts, comprehension, interpretation, and relationships; moderate difficulty; teacher guides via explanation, comparison, and discussion; learner is active. Example: Understanding why seasons change instead of memorising their names. Morrison steps: Exploration -> Presentation -> Assimilation -> Organization -> Recitation.',
        'Level 3 — Reflective Level (Associated with John Dewey / M.L. Hunt): Highest level of teaching; focuses on critical thinking, independent judgement, and problem-solving; highest difficulty; teacher acts as facilitator; learner is highly active. Example: Investigating causes of climate change and evaluating possible solutions.',
        'Comparison Matrix — Focus: Recall | Comprehension | Critical thinking — Difficulty: Lowest | Moderate | Highest — Learner Role: Mostly receptive | Active | Highly active — Teacher Role: Dominant | Guiding | Facilitator — Thinking: Recall | Interpretation | Problem-solving.',
        'Remember Sequence (Increasing intellectual involvement): Memory -> Understanding -> Reflective.',
      ],
    },
    {
      heading: 'Topic 2.1: Adolescent vs Adult Learners (Academic, Social, Emotional & Cognitive)',
      content:
        'Adolescence (ages 10–19 years, WHO definition) is the transitional period between childhood and adulthood marked by rapid physical/emotional changes, identity formation, peer influence, abstract thinking, and a desire for independence. Adult learners participate with greater life experience, self-direction, practical orientation, and clearer personal or professional goals. Both groups are evaluated across four categories: Academic, Social, Emotional, and Cognitive.',
      keyPoints: [
        'Adolescent Academic: Developing study habits, needs guidance & motivation, structured instructions, increasing ability for complex subjects, peer competition. Example: needing teacher guidance for a study timetable.',
        'Adolescent Social: Strong peer group influence, desire for social acceptance, interpersonal relationships, group activities, teamwork, awareness of social responsibilities.',
        'Adolescent Emotional: Developing emotional maturity, sensitivity to criticism, desire for recognition, mood shifts, developing self-confidence & emotional regulation.',
        'Adolescent Cognitive: Abstract thinking (e.g., justice, democracy, equality), increasing reasoning, problem-solving, logical thinking, decision-making, critical analysis.',
        'Adult Academic: Self-directed learning, specific educational/professional goals, practical & relevant knowledge, connects new info with prior learning, flexible arrangements, diverse backgrounds. Example: working professional pursuing an MBA.',
        'Adult Social: Family & professional responsibilities, diverse social experiences, relevant collaboration, established social identities, values mutual respect & cooperation.',
        'Adult Emotional: Greater emotional maturity, stronger self-awareness, values respect & recognition, may face anxiety returning to education, goal-motivated.',
        'Adult Cognitive: Accumulated knowledge/experience, connects prior experience to new concepts, problem-centred learning, real-life application, analytical & reflective thinking.',
        'Comparison Tendencies (Adolescent vs Adult) — Experience: Limited vs Extensive | Approach: Structured guidance vs Self-directed | Motivation: Often external vs Goal-oriented | Needs: Foundational vs Practical/relevant | Social influence: Peer groups vs Work & family | Responsibilities: Fewer vs Greater | Orientation: Subject-centred vs Problem-centred.',
      ],
    },
    {
      heading: 'Topic 2.2: Andragogy (Malcolm Knowles) — Pedagogy vs Andragogy',
      content:
        'Andragogy is the art and science of helping adults learn, popularized by Malcolm Knowles. Unlike Pedagogy (traditional teacher-directed model for children), Andragogy views adult learners as self-directed, experienced, and problem-oriented. These are broad theoretical tendencies, not rigid rules for every individual.',
      keyPoints: [
        '1. Need to know: Adults want to understand why they need to learn something.',
        '2. Self-concept: Adults prefer taking responsibility for their own learning.',
        '3. Role of experience: Adults bring prior life and work experiences into learning.',
        '4. Readiness to learn: Readiness grows when learning relates to real life roles.',
        '5. Orientation to learning: Adults prefer problem-centred rather than subject-centred learning.',
        '6. Motivation: Internal motivation is particularly important for adult learning.',
        'Pedagogy vs Andragogy: Pedagogy (Children) = teacher-directed, structured, subject-oriented, limited prior experience assumed. Andragogy (Adults) = self-directed, experience-based, problem-oriented, practical learning.',
        'Exam Memory Trick: Pedagogy -> Children | Andragogy -> Adults | Malcolm Knowles -> Andragogy.',
      ],
    },
    {
      heading: 'Topic 2.3: Individual Differences & Classroom Implications',
      content:
        'Individual differences refer to variations among learners in abilities, interests, attitudes, intelligence, personality, learning styles, background, and learning pace—no two learners are exactly alike. Effective teachers adopt differentiated instruction rather than expecting every student to learn at the same speed or through a single method.',
      keyPoints: [
        '8 Types: Physical (development/abilities), Intellectual (reasoning), Emotional (responses), Social (behaviour), Personality (traits), Interest (preferences), Learning pace (speed of learning), Aptitude (potential to develop specific abilities).',
        '6 Responsible Factors: Heredity (genetic inheritance), Environment (family, school, society), Socio-economic background (access to resources), Culture (values & traditions), Education (prior schooling), Motivation (personal interest & willingness).',
        'Educational Implications: Use varied teaching methods (differentiated instruction), provide individual attention, encourage cooperative learning, give extra support where needed, offer enrichment for advanced learners, use flexible assessment, and build an inclusive classroom.',
      ],
    },
    {
      heading: 'Topic 3.1: Six Factors Affecting Teaching (Teacher, Learner & Support Material)',
      content:
        'Teaching effectiveness never depends on the teacher alone—it is shaped by six interconnected factors: Teacher, Learner, Support Material, Instructional Facilities, Learning Environment, and Institution. Understanding each factor and distinguishing between similar examples is a high-frequency UGC NET Paper 1 question type.',
      keyPoints: [
        'Factor 1 — Teacher: Academic (strong subject knowledge, syllabus understanding, teaching theories, continuous professional development), Professional (lesson planning, classroom management, suitable methods, fair assessment), Personal (patience, confidence, empathy, positive attitude, communication skills), Technological (digital tools, online platforms, ICT integration).',
        'Factor 2 — Learner (centre of teaching-learning): Intelligence, Motivation (willingness to learn), Interest (curiosity), Aptitude (potential for specific skills), Previous knowledge, Learning pace, Attitude, and Health (physical & psychological well-being). Learner-centred teaching recognises individual differences.',
        'Factor 3 — Support Material (resources used to teach): Printed (textbooks, reference books, journals, newspapers, handouts), Visual (charts, maps, diagrams, models, posters), Audio-visual (educational videos, documentaries, recorded lectures, animations), Digital (e-books, online courses, digital presentations, LMS, online databases). Importance: boosts interest, simplifies concepts, improves understanding/retention, supports independent learning & diverse needs.',
      ],
    },
    {
      heading: 'Topic 3.2: Instructional Facilities, Learning Environment & Institution',
      content:
        'Beyond who teaches, who learns, and what materials are used, effective instruction relies on physical/technological infrastructure, the classroom atmosphere, and institutional governance. Watch the classic MCQ distinction: Support material = WHAT we use to teach (e.g., textbook); Instructional facilities = WHERE and with what infrastructure we teach (e.g., library, laboratory).',
      keyPoints: [
        'Factor 4 — Instructional Facilities: Classrooms (regular teaching), Library (reading/research), Laboratory (practical learning), Computer lab (digital learning), Smart board (interactive teaching), Internet, Auditorium (seminars/conferences), Language lab.',
        'Factor 5 — Learning Environment: Physical (size, lighting, ventilation, seating, cleanliness, noise), Psychological (freedom to ask questions, emotional security, encouragement, absence of fear, respect for opinions), Social (teacher-student bond, peer interaction, cooperation, group activities, mutual respect).',
        'Democratic vs Authoritarian Classroom: Democratic promotes participation, cooperation, freedom of expression & critical thinking. Authoritarian emphasises strict teacher control and limited student participation.',
        'Factor 6 — Institution: Administrative (leadership, transparent admin, academic planning, policies), Financial (budget, teaching resources, research funding, infrastructure), Academic (updated curriculum, faculty development, research opportunities, autonomy, quality assurance), Organisational (healthy culture, workload distribution, departmental coordination, student support).',
      ],
    },
    {
      heading: 'Topic 3.3: UGC NET Example-to-Factor Classification Cheat Sheet',
      content:
        'Use this quick mapping to classify scenario-based MCQ statements directly to the right factor out of the six syllabus pillars.',
      keyPoints: [
        'Teacher: Subject knowledge, communication skills, lesson planning, ICT teaching skills.',
        'Learner: Student motivation, previous knowledge, aptitude, learning pace, health.',
        'Support Material: Textbooks, digital notes, 3D models, charts, educational videos.',
        'Instructional Facilities: Science laboratory, library building, computer lab, classroom, smart board.',
        'Learning Environment: Positive classroom atmosphere, freedom to ask questions without fear, peer cooperation.',
        'Institution: University administration, academic policies, budget/research funding, faculty development.',
      ],
    },
    {
      heading: 'Topic 4.1: Teacher-Centred vs Learner-Centred Methods',
      content:
        'Teaching methods in higher education fall broadly into Teacher-Centred (teacher dominates content delivery, pace, and assessment — ideal for covering large syllabi quickly) and Learner-Centred (students actively participate while the teacher acts as facilitator — ideal for critical thinking and problem-solving). Choose the method based on learning objectives, learner profile, and available resources.',
      keyPoints: [
        'Teacher-Centred Methods: (A) Lecture Method (oral delivery, economical for large groups, limited immediate feedback/passive risk), (B) Demonstration Method (shows experiment/process, links theory with practice), (C) Tutorial Method (small-group/individual doubt solving & feedback), (D) Team Teaching (2+ teachers collaboratively plan, teach & evaluate — e.g., interdisciplinary lectures).',
        'Learner-Centred Methods: (A) Discussion Method (idea exchange, communication & multiple views), (B) Project-Based Learning (long-term applied project), (C) Problem-Based Learning / PBL (real-world problem is the starting point), (D) Inquiry-Based Learning (questions & investigation), (E) Cooperative Learning (small groups, positive interdependence & individual accountability), (F) Flipped Classroom (study content BEFORE class; practise/solve problems IN class), (G) Experiential Learning (direct experience & reflection).',
        "Kolb's Experiential Learning Cycle (David Kolb): 1. Concrete Experience (having an experience) -> 2. Reflective Observation (reflecting on it) -> 3. Abstract Conceptualisation (forming concepts/theories) -> 4. Active Experimentation (applying what was learned).",
        'Comparison Matrix (Teacher-Centred vs Learner-Centred) — Focus: Teacher vs Student | Role: Instructor vs Facilitator | Learner: Receiver vs Active participant | Communication: One-way vs Two-way/multidirectional | Assessment: Teacher-directed vs Self/peer included | Objective: Content delivery vs Knowledge construction | Responsibility: Teacher vs Shared.',
      ],
    },
    {
      heading: 'Topic 4.2: Offline, Online (Synchronous vs Asynchronous) & Blended Learning',
      content:
        'Offline teaching operates without internet dependency (lectures, labs, seminars, workshops, field visits, physical tutorials) and provides direct interaction and practical access. Online teaching delivers education via digital platforms and internet connectivity (live classes, webinars, recorded lectures, LMS). Blended learning combines both face-to-face classroom teaching and online learning.',
      keyPoints: [
        'Synchronous Learning (real-time): Teacher & students online simultaneously, immediate interaction, fixed schedule (e.g., live Zoom/Google Meet class, live webinar).',
        'Asynchronous Learning (flexible-time): No simultaneous presence required, self-paced, delayed interaction (e.g., recorded lectures, downloadable notes, e-books, discussion forums).',
        'Online Advantages: Flexibility, geographical reach, digital resources, self-paced & lifelong learning, massive scale. Limitations: Internet issues, digital divide, reduced face-to-face contact, technical glitches, distractions, practical lab constraints.',
        'Key Terms: E-learning (electronic tech), M-learning (mobile devices), Virtual classroom (online room), LMS (Learning Management System), Webinar (internet seminar), Digital library (online educational collection).',
      ],
    },
    {
      heading: 'Topic 4.3: SWAYAM, SWAYAM Prabha & MOOCs (xMOOC vs cMOOC)',
      content:
        'India flagship digital education initiatives expand access, equity, and quality from school to postgraduate levels. SWAYAM (Study Webs of Active-Learning for Young Aspiring Minds, launched 2017) delivers internet-based online courses, whereas SWAYAM Prabha broadcasts educational TV programmes via DTH satellite channels to reach learners with limited internet.',
      keyPoints: [
        'SWAYAM Four Quadrants (Memory Trick: V-R-A-D): Q1 Video lectures (e-tutorials) | Q2 Reading material (downloadable/printable notes) | Q3 Self-assessment (tests, quizzes, assignments) | Q4 Online discussion forum (doubt clearing & peer/instructor interaction).',
        'SWAYAM vs SWAYAM Prabha: SWAYAM = Online internet platform, structured courses & digital materials | SWAYAM Prabha = Satellite-based DTH TV platform, scheduled broadcast programmes (great for low-internet areas).',
        'MOOC = Massive Open Online Course (examples: SWAYAM, Coursera, edX, FutureLearn). Massive (large scale), Open (broad access), Online (internet delivery), Course (structured programme).',
        'xMOOC vs cMOOC: xMOOC = content-centred, structured video lectures/quizzes, more instructor-directed | cMOOC = connectivist/network-centred, collaborative, learner-directed knowledge creation through networks.',
      ],
    },
    {
      heading: 'Topic 5.1: Teaching Support Systems — Traditional, Modern & ICT-Based',
      content:
        'A Teaching Support System comprises all resources, tools, materials, technologies, and facilities that help teachers deliver instruction and learners grasp concepts effectively. The syllabus divides them into three broad (sometimes overlapping) tiers: Traditional, Modern, and ICT-Based.',
      keyPoints: [
        'Traditional: Blackboard & chalk, textbooks, charts/posters, maps/globes, printed handouts & notes. Pros: inexpensive, easy to use, no electricity/internet needed, reusable. Cons: limited multimedia, less interactive, updates require reprinting.',
        'Modern: Overhead Projector (OHP using transparencies, teacher faces class), LCD Projector (PPT, video, animations), 3D Models (e.g., heart, solar system, molecule), Educational TV, Language Laboratory (listening, speaking, pronunciation), Multimedia systems (text + image + audio + video + animation).',
        'ICT-Based (Information and Communication Technology): Computers/laptops, Smart Boards / Interactive Whiteboards, Internet & Online Platforms (SWAYAM, Moodle, Google Classroom), Video Conferencing (Zoom, Google Meet, Microsoft Teams), Learning Management Systems / LMS (Moodle, Canvas, Google Classroom — content, quizzes, tracking, assignments, comms), Digital Libraries (e-books, journals, databases, theses).',
        'Comparison — Tools: Chalk/books | OHP/projectors/models | Computers/internet — Internet: Not required | Not necessarily | Often used — Resources: Printed | Multimedia | Digital — Assessment: Paper | Electronic tools | Online assessments. (Categories can overlap, e.g., networked smart board.)',
      ],
    },
    {
      heading: 'Topic 5.2: Classification of Teaching Aids, Hardware/Software & Selection Factors',
      content:
        'UGC NET frequently tests classifications of teaching aids by sensory channel (Audio, Visual, Audio-Visual), by projection requirement (Projected vs Non-Projected), and by computing layer (Hardware vs Software). Aids should always be chosen to fit learning objectives rather than novelty or cost.',
      keyPoints: [
        'By Senses: Audio (hearing — radio, podcasts, audio recordings, language audio) | Visual (sight — blackboard, charts, maps, posters, photos, models, flashcards) | Audio-Visual (both — educational TV, films, educational videos, narrated multimedia/animations).',
        'Projected vs Non-Projected: Projected (needs projection device — LCD projector, slide projector, film projector, OHP) | Non-Projected (used directly — blackboard, charts, maps, models, posters, flashcards).',
        'Hardware vs Software: Hardware = physical equipment (computer, projector, keyboard, smart board hardware) | Software = programmes & instructions (operating system, PowerPoint, Moodle, interactive teaching app).',
        '9 Selection Factors: Learning objectives, Nature of content, Learner characteristics, Availability, Cost, Accessibility, Technical requirements (power/internet), Reliability, Teacher competence.',
      ],
    },
    {
      heading: "Topic 5.3: Edgar Dale's Cone of Experience (1946)",
      content:
        "Introduced by Edgar Dale in 1946, the Cone of Experience organizes learning experiences along a continuum from concrete (direct purposeful experiences) to abstract (verbal symbols). It is a visual taxonomy of media concreteness rather than a strict retention-percentage formula.",
      keyPoints: [
        'Concrete to Abstract progression: Direct purposeful experiences -> Contrived experiences -> Dramatic participation -> Demonstrations -> Field trips -> Exhibitions -> Motion pictures -> Radio & recordings -> Still pictures -> Visual symbols -> Verbal symbols.',
        'Direct experiences are more concrete; verbal symbols are more abstract.',
        'UGC NET Caution: Fixed retention percentages often circulated online (e.g., "students remember 90% of what they do") were NOT established by Edgar Dale’s original model and should not be treated as scientific facts.',
      ],
    },
    {
      heading: 'Topic 6.1: Measurement, Assessment & Evaluation + Four Core Types',
      content:
        'Evaluation is the systematic process of collecting, analysing, and interpreting information to determine how far educational objectives have been achieved (measuring achievement, finding strengths/weaknesses, improving teaching, giving feedback, and diagnosing difficulties). Remember the progression: Measurement (How much? — numerical score e.g. 75 marks) -> Assessment (What evidence? — test, assignment, observation) -> Evaluation (What does it tell us? — judgement based on evidence).',
      keyPoints: [
        'Formative Evaluation (DURING teaching): Improves learning while it happens (classroom quizzes, assignments, discussions, feedback). Memory: Improve.',
        'Summative Evaluation (AT THE END): Judges overall achievement at end of unit/course (final/semester/annual exams, final projects). Memory: Final result.',
        'Diagnostic Evaluation (USUALLY BEFORE/DURING): Identifies specific learning difficulties & causes so remedial teaching can be provided. Memory: Find the problem.',
        'Placement Evaluation (BEFORE instruction): Determines entry-level knowledge/abilities to place learners at the right starting level. Memory: Decide starting level.',
        'Norm-Referenced vs Criterion-Referenced: Norm-referenced compares against OTHER students (relative position/rank, competition-oriented). Criterion-referenced compares against a FIXED predetermined standard/learning objective (mastery-oriented).',
      ],
    },
    {
      heading: 'Topic 6.2: Choice Based Credit System (CBCS) & Computer-Based Testing (CBT)',
      content:
        'CBCS provides flexibility in choosing courses, earning credits, interdisciplinary study, semester progression, continuous internal assessment, and grading. CBT refers to the digital MODE of conducting exams on computers rather than a type of evaluation.',
      keyPoints: [
        'CBCS Features: Choice of courses, Credit system (academic workload), Semester system, Internal assessment (assignments/presentations/tests), End-semester exam, Grading system (grades & grade points).',
        'SGPA = Semester Grade Point Average (performance in ONE semester) | CGPA = Cumulative Grade Point Average (overall performance ACROSS semesters). Exact credit scales/weightages vary by university.',
        'CBT Features & Pros: Screen display, digital entry, electronic recording, faster processing/results, randomisable question order, reduced paper usage, handles large cohorts. Cons: requires computer infrastructure, technical/power/internet risks, varying computer familiarity.',
      ],
    },
    {
      heading: 'Topic 6.3: Innovations in Evaluation & Assessment For / Of / As Learning',
      content:
        'Modern higher education supplements traditional written exams with authentic, continuous, and student-centred assessment innovations.',
      keyPoints: [
        'CCE (Continuous & Comprehensive Evaluation): Ongoing across the learning process + covers academic and broader developmental dimensions.',
        'Open-Book Exam: Refer to permitted materials; tests understanding, application, analysis & problem-solving—not rote memorisation.',
        'Portfolio Assessment: Purposeful collection of student work over time (essays, projects, drawings, research, reflections) showing growth.',
        'Project-Based & Performance-Based Assessment: Solving real problems via projects, or demonstrating skills via presentations, lab experiments, or micro-teaching.',
        'Rubric-Based Assessment: Scoring guide with criteria and performance level descriptions (transparent & structured).',
        'Peer Assessment (students evaluate each other) | Self-Assessment (students evaluate their own work) | Adaptive Testing (question difficulty/selection adjusts based on prior answers).',
        'Assessment FOR / OF / AS Learning: FOR learning = feedback to improve | OF learning = judge achievement/grades (final exam) | AS learning = students reflect & self-monitor progress.',
      ],
    },
    {
      heading: 'Digital Teaching Support Systems & Evaluation in Higher Education',
      content:
        'India national digital education stack centers on SWAYAM (Study Webs of Active-Learning for Young Aspiring Minds) hosted via 9 National Coordinators (AICTE, NPTEL, UGC, CEC, NCERT, NIOS, IGNOU, IIMB, NITTTR) and SWAYAMPRABHA (24x7 DTH educational TV channels via GSAT-15). Evaluation distinguishes Formative (ongoing diagnostic feedback during learning), Summative (terminal certification), Diagnostic (pinpointing learning gaps), Placement (entry readiness), Computer-Based Testing (CBT), and Choice Based Credit System (CBCS) grading.',
      keyPoints: [
        'Gagne Nine Events of Instruction bridge cognitive psychology with lesson structure (Gain attention -> Inform objectives -> Recall prior learning -> Present stimulus -> Provide guidance -> Elicit performance -> Feedback -> Assess -> Enhance retention).',
        'Norm-Referenced Evaluation ranks a learner against a peer group (percentile); Criterion-Referenced checks mastery against absolute learning standards.',
        'Reliability = consistency of scores across repeated trials; Validity = whether the test genuinely measures what it claims to measure.',
      ],
    },
    {
      heading: 'Unit I Complete Revision — Bloom Taxonomy Ladder & High-Priority Comparison Table',
      content:
        'Master revision sheet combining all 6 lessons of Teaching Aptitude (Levels, Domains, Bloom Revised Cognitive Taxonomy, Andragogy, Six Factors, Methods, Support Systems, Cone of Experience, and Evaluation Systems).',
      keyPoints: [
        'Three Levels of Teaching: Memory (Herbart — Memorisation & recall) | Understanding (Morrison — Relationships & meaning) | Reflective (John Dewey — Critical thinking & problem-solving, highest level).',
        'Three Domains of Learning: Cognitive (Benjamin Bloom — Knowledge & thinking) | Affective (Krathwohl — Attitudes & values) | Psychomotor (Simpson — Physical & practical skills).',
        "Bloom's Revised Cognitive Taxonomy (1 -> 6): 1. Remember (recall facts) -> 2. Understand (explain meaning) -> 3. Apply (use knowledge) -> 4. Analyse (break into parts) -> 5. Evaluate (make judgements) -> 6. Create (produce something new).",
        'High-Priority Comparisons: Memory vs Reflective (Recall vs Problem-solving) | Pedagogy vs Andragogy (Child-focused vs Adult learning) | Teacher-centred vs Learner-centred (Teacher direction vs Learner participation) | Synchronous vs Asynchronous (Same time vs Different times) | Audio vs Audio-visual (Sound only vs Sound + visuals) | Formative vs Summative (During learning vs End of learning) | Norm-referenced vs Criterion-referenced (Peers/rank vs Fixed standard) | SGPA vs CGPA (One semester vs Cumulative).',
      ],
    },
  ],
  'net-p1-u2': [
    {
      heading: 'Lesson 1.1: Meaning, 7-Step Process, Objectives & 8 Characteristics of Research',
      content:
        'Research is a systematic and scientific investigation undertaken to discover new knowledge, verify existing knowledge, or solve a problem (e.g., studying the effect of online education on performance, causes of school dropout, or comparing traditional vs digital teaching). It follows a structured 7-step process: 1. Identify a research problem -> 2. Review existing literature -> 3. Formulate objectives or hypotheses -> 4. Choose research methods -> 5. Collect data -> 6. Analyse and interpret data -> 7. Draw conclusions and report findings.',
      keyPoints: [
        '8 Core Characteristics of Research: Systematic (follows organised steps), Logical (uses clear reasoning), Empirical (based on observable evidence/data), Objective (minimises personal bias), Replicable (can be repeated to check results), Controlled (reduces unwanted outside influences), Critical (examines evidence carefully), and Valid & Reliable.',
        'Validity = accuracy (whether a tool/study genuinely measures what it claims to measure). Reliability = consistency (whether it produces stable results across repeated trials). A reliable tool is NOT necessarily valid (e.g., a consistently miscalibrated weighing scale).',
        '7 Objectives of Research: Discover new facts | Verify existing knowledge | Identify relationships between variables | Develop theories | Solve practical problems | Predict outcomes | Improve practices and policies.',
      ],
    },
    {
      heading: 'Lesson 1.2: Types of Research & the Action Research Cycle',
      content:
        'Research is classified by purpose into Basic/Fundamental (Pure), Applied, and Action research, and by investigative role into Descriptive, Analytical, Exploratory, Explanatory, and Evaluative research. Action research empowers practitioners (such as classroom teachers) to solve immediate local problems through an iterative four-step cycle: Plan -> Act -> Observe -> Reflect.',
      keyPoints: [
        'Purpose-based Types: Basic/Fundamental (Pure) expands theoretical knowledge without immediate application (e.g., how human memory works) | Applied solves a specific practical problem (e.g., designing a new reading comprehension method) | Action solves an immediate local problem by practitioners (Plan -> Act -> Observe -> Reflect).',
        'Role-based Types: Descriptive describes characteristics, conditions, or behaviour ("what/how frequently") without proving cause-effect alone | Analytical critically examines existing data or reports | Exploratory investigates a less-understood topic to build familiarity and generate hypotheses | Explanatory explains why/how phenomena occur via variable relationships | Evaluative assesses effectiveness or impact of a programme or policy.',
        'Exam Trap: Descriptive research answers "what" or "how frequently" (e.g., study habits of university students); Explanatory investigates "why/how" causal links occur; Evaluative judges programme impact.',
      ],
    },
    {
      heading: 'Lesson 1.3: Quantitative, Qualitative, Mixed-Methods, Other Classifications & Key Thinkers',
      content:
        'Based on data and methodology, studies are grouped into Quantitative (numerical data, statistical analysis, structured instruments, larger samples such as test scores and surveys), Qualitative (words, observations, flexible designs, thematic/interpretive analysis, smaller purposive samples such as interviews and focus groups), and Mixed-methods (combining both numerical and qualitative approaches in one study). Additional syllabus classifications span conceptual vs empirical, experimental vs non-experimental, and time-based (cross-sectional, longitudinal, historical) research.',
      keyPoints: [
        'Other Classifications: Conceptual (concepts/abstract theories) vs Empirical (observed evidence) | Experimental (controlled conditions & manipulation) vs Non-experimental (no manipulation) | Cross-sectional (snapshot at one point in time) vs Longitudinal (tracks changes over extended time, e.g., 5 years) vs Historical (studies past events using historical evidence).',
        'Key Thinkers & Associations (UGC NET Match-the-Following): Kurt Lewin (Action research) | John W. Creswell (Research methods & mixed methods) | Donald T. Campbell (Experimental & quasi-experimental research) | Robert K. Yin (Case study research) | Auguste Comte (Positivism).',
      ],
    },
    {
      heading: 'Lesson 2.1: Positivism & Auguste Comte’s Law of Three Stages',
      content:
        'Positivism is a philosophical approach emphasising scientific observation, empirical evidence, and logical reasoning as the foundation of knowledge—holding that knowledge should come from phenomena that can be observed, measured, and systematically investigated (e.g., studying attendance records and exam marks numerically rather than relying on personal beliefs). Auguste Comte (1798–1857), widely known as the father of positivism and a major founder of sociology, argued that society can be studied systematically and introduced the Law of Three Stages describing the progression of human thought.',
      keyPoints: [
        '7 Main Characteristics of Positivism: Empiricism (knowledge from observation/experience), Objectivity (minimise personal bias), Scientific method (systematic procedures), Measurement, Verification (examine claims with evidence), Generalisation (broader patterns), and Cause-and-effect investigation.',
        "Comte's Law of Three Stages (Memory Trick: Theological -> Metaphysical -> Positive): 1. Theological stage (supernatural or religious beliefs explain events) -> 2. Metaphysical stage (abstract concepts, essences, and philosophical forces explain events) -> 3. Positive stage (observation, scientific investigation, evidence, and scientific laws explain events).",
      ],
    },
    {
      heading: 'Lesson 2.2: Post-positivism, Karl Popper’s Falsifiability & Comparison',
      content:
        'Post-positivism emerged as a response to the limitations of strict positivism. It values scientific research and empirical evidence but recognises that human knowledge is imperfect, provisional, and open to revision—accepting confounding factors, measurement error, and interpretive limits. Karl Popper (1902–1994) shaped post-positivist philosophy of science through the principle of Falsifiability: a scientific claim must be testable in a way that could potentially prove it false (e.g., the universal claim "All swans are white" is falsified by observing one black swan), rather than treating repeated confirmation as final proof.',
      keyPoints: [
        '7 Main Characteristics of Post-positivism: Fallibilism (knowledge may be mistaken/incomplete), Critical realism (reality exists independently, known only imperfectly), Objectivity as an ideal (minimise bias, though perfection is difficult), Falsifiability (claims open to testing & rejection), Triangulation (multiple methods/sources), Probabilistic conclusions (probability over absolute certainty), and Critical examination of assumptions/limitations.',
        'Positivism vs Post-positivism: Observable facts vs Observations may be imperfect | Strong objectivity vs Objectivity as an ideal | Regularities & laws vs Uncertainty & complexity | Measurement & experiments vs Critical testing & multiple methods | Evidence & verification vs Provisional & revisable knowledge | Stronger generalisation vs Probabilistic conclusions.',
      ],
    },
    {
      heading: 'Lesson 2.3: Objectivity vs Subjectivity, Triangulation & Core Philosophical Concepts',
      content:
        'Objectivity grounds judgements in evidence using standardised procedures to minimise personal bias (e.g., applying identical scoring criteria to every answer sheet), whereas Subjectivity engages personal experiences, interpretations, feelings, or perspectives (e.g., interviewing students about their lived experiences of online learning). Importantly, qualitative research is not automatically biased, and quantitative research is not automatically bias-free—both require rigorous design. Triangulation strengthens credibility and depth by combining multiple sources, methods, investigators, or theories.',
      keyPoints: [
        '4 Types of Triangulation: Data (different data sources) | Methodological (different research methods) | Investigator (multiple researchers) | Theoretical (different theoretical perspectives). Example: Observing classroom behaviour + interviewing students + analysing attendance records.',
        'Essential Philosophical Concepts (Online Education Example): Ontology (nature of reality — what is the reality of online education?) | Epistemology (study of knowledge & how we know — how can we know if it is effective?) | Methodology (overall approach/logic of research) | Method (specific technique: questionnaire, interview, experiment) | Axiology (role of values in research) | Empiricism (knowledge via observation/experience) | Falsifiability (testable & potentially disprovable) | Fallibilism (knowledge may be mistaken).',
      ],
    },
    {
      heading: 'Lesson 3.1: Research Methods vs Methodology & Experimental Designs',
      content:
        'Research methodology is the overall approach and logic explaining why a research design is suitable (e.g., qualitative methodology), whereas research methods are the specific techniques and procedures used to collect, analyse, and interpret data (e.g., questionnaires, interviews, observation, experiments, document analysis, statistical analysis). Experimental research investigates cause-and-effect relationships by manipulating an Independent Variable (IV — what the researcher changes, e.g., teaching method) and observing the Dependent Variable (DV — what the researcher measures, e.g., examination scores) across an Experimental group (receives treatment) and Control group (comparison/usual condition), while controlling Extraneous variables (e.g., prior knowledge, study time) and Control variables (kept constant, e.g., teaching duration).',
      keyPoints: [
        'Pre-experimental design: Limited control over extraneous variables; often lacks random assignment or a proper control group (e.g., testing one class after a new method). Weaker causal evidence.',
        'True experimental design: Includes manipulation of IV + control/comparison conditions + RANDOM ASSIGNMENT of participants to groups. Strongest causal evidence.',
        'Quasi-experimental design: Investigates an intervention across existing/intact groups (e.g., two existing classrooms) with NO random assignment. Intermediate causal evidence.',
        'UGC NET Tip: Random assignment is the defining feature that separates True experimental from Quasi-experimental designs.',
      ],
    },
    {
      heading: 'Lesson 3.2: Descriptive, Historical & Qualitative Research Approaches',
      content:
        'Descriptive research documents characteristics, behaviours, or conditions ("what?", "how many?", "how frequently?") using surveys, observation, questionnaires, interviews, or records—it does NOT automatically prove cause and effect. Historical research systematically examines past events, developments, or institutions using Primary sources (original first-hand evidence: diaries, letters, official records, government documents, photographs, speeches, manuscripts) and Secondary sources (interpretations/analyses: textbooks, review articles, biographies). Note: a primary source is not automatically unbiased—always verify authenticity, credibility, and context. Qualitative research explores human experiences, beliefs, meanings, and social behaviour in natural settings using small purposive samples and thematic/interpretive analysis.',
      keyPoints: [
        '5 Major Qualitative Approaches (Memory Trick): Phenomenology = Lived experiences (e.g., exam stress) | Ethnography = Culture of a group via extended fieldwork | Grounded theory = Develops theory from data | Case study = In-depth study of one bounded case (person, institution, event) | Narrative research = Personal stories and life accounts.',
        'Primary vs Secondary Sources: Original diary / government document (Primary) vs History textbook / research article analysing the diary (Secondary).',
      ],
    },
    {
      heading: 'Lesson 3.3: Quantitative, Survey, Correlational & Other Research Methods',
      content:
        'Quantitative research uses numerical data, structured collection (questionnaires, standardised tests, experiments), larger samples, and statistical techniques (correlation, regression, hypothesis testing) to measure variables and patterns. Survey research gathers opinions/attitudes efficiently from many respondents (online, postal, face-to-face, telephone), though it faces inaccurate answers, non-response, poorly worded question bias, and limited depth on "why". Correlational research examines whether and how variables relate—Positive (move in the same direction), Negative (move in opposite directions), or Zero (no linear relationship)—but NEVER automatically proves causation (a third variable may explain both).',
      keyPoints: [
        'Qualitative vs Quantitative: Meaning/experience vs Numerical patterns | Interviews/field notes vs Structured questionnaires/tests | Thematic analysis vs Statistical analysis | Often exploratory vs Often hypothesis-testing.',
        'Other High-Yield Methods: Comparative (compares 2+ groups) | Causal-comparative / Ex-post facto (explores possible causes of existing differences without manipulation) | Longitudinal (tracks same population/individuals over time, e.g., 5 yrs) | Cross-sectional (snapshot at one point in time, e.g., one semester) | Evaluation (assesses programme/scholarship effectiveness).',
      ],
    },
    {
      heading: 'Lesson 3.4: Population, Sample, Sampling Types & Variables',
      content:
        'Population is the entire group a researcher wants to study (e.g., all university students in India), and Sample is a selected subset (e.g., 1,000 selected students). Probability sampling gives every population member a known, non-zero chance of selection (Simple random, Systematic, Stratified, Cluster). Non-probability sampling does not assign known selection probabilities (Convenience, Purposive, Quota, Snowball).',
      keyPoints: [
        '4 Key Variable Roles: Independent (potential cause/manipulated) | Dependent (measured outcome) | Extraneous (other factor that may affect results, e.g., prior knowledge) | Control (factor kept constant, e.g., same teaching duration).',
        'Memory Trick: Independent = What the researcher changes | Dependent = What the researcher measures.',
      ],
    },
    {
      heading: 'Lesson 4.1: 11-Step Research Process Flowchart, Problem, Gap & Literature Review',
      content:
        'The research process is a systematic (though iterative, not always strictly linear) sequence of 11 steps: 1. Identify the research problem -> 2. Review related literature -> 3. Define concepts and variables -> 4. Formulate objectives, questions and hypotheses -> 5. Prepare the research design -> 6. Decide the sampling design -> 7. Select tools and conduct a pilot study -> 8. Collect data -> 9. Process and analyse data -> 10. Interpret findings and draw conclusions -> 11. Write and disseminate the research report. A research problem is the specific issue or difficulty investigated (e.g., factors affecting online participation); a research gap is the missing evidence or unanswered question in prior studies (e.g., rural college online learning).',
      keyPoints: [
        '7 Sources of Research Problems: Personal observation/experience, previous studies, literature review, social/educational problems, government policies & reports, theories needing testing, and suggestions from earlier researchers.',
        'Good Research Problem Criteria: Clear & specific, researchable with evidence, relevant & significant, feasible within time/resources, ethically acceptable, and neither too broad nor too narrow.',
        'Literature Review Sources: Primary (original research articles, theses/dissertations, original reports, conference papers) vs Secondary (review articles, textbooks, encyclopedias, literature summaries). Objectives: know what is known, find gaps, avoid duplication, pick methods, build conceptual framework, refine questions/hypotheses.',
      ],
    },
    {
      heading: 'Lesson 4.2: Definitions, Variable Types, Objectives, Questions & Hypotheses',
      content:
        'Before collecting data, terms must be clarified via Conceptual definitions (theoretical meaning — e.g., academic achievement means educational performance) and Operational definitions (practical measurement — e.g., measured through examination scores). Research objectives state the aim ("To examine..."), research questions ask what must be answered ("Is there a relationship...?"), and hypotheses state tentative, testable predictions about relationships or differences (common in quantitative/deductive studies; optional in exploratory/qualitative studies).',
      keyPoints: [
        '6 Variable Roles: Independent (possible cause, e.g., teaching method) | Dependent (outcome, e.g., achievement) | Extraneous (unwanted influence, e.g., prior knowledge) | Control (kept constant, e.g., same syllabus) | Moderator (changes strength/direction of relationship, e.g., age group) | Mediator (explains how/why an effect occurs, e.g., student motivation).',
        '4 Hypothesis Types: Null (H₀ — no significant difference/relationship) | Alternative (H₁/Ha — significant difference/relationship exists) | Directional (specifies direction, e.g., higher/lower) | Non-directional (predicts difference without specifying direction).',
      ],
    },
    {
      heading: 'Lesson 4.3: Research Design, Sampling Distinctions, Tools & Pilot Study',
      content:
        'Research design is the blueprint or overall plan of the entire study (type of research, data needed, methods, sampling, instruments, collection, and analysis). Sampling selects a representative subset from the population. Tools include questionnaires, interview schedules, observation checklists, rating scales, achievement tests, and attitude scales. A Pilot study is a small-scale preliminary trial run before the main study to test instruments, flag unclear questions, check feasibility, estimate time/resources, spot practical issues, and refine procedures.',
      keyPoints: [
        'UGC NET Favourite Sampling Distinctions: Stratified sampling = divide population into strata and sample from EACH stratum | Cluster sampling = divide into clusters and select WHOLE clusters | Systematic sampling = select every kth unit after a starting point.',
        'Primary vs Secondary Data: Primary (first-hand: questionnaire responses, interviews, direct observations, experiments) vs Secondary (pre-existing: census reports, published government statistics, existing research reports, institutional records).',
      ],
    },
    {
      heading: 'Lesson 4.4: Data Processing, Analysis vs Interpretation & Report Structure',
      content:
        'After collection, raw data pass through 4 Data Processing stages: 1. Editing (check for errors/omissions) -> 2. Coding (assign symbols/numbers, e.g., Lecture = 1, Discussion = 2) -> 3. Classification (group into categories) -> 4. Tabulation (arrange systematically in rows and columns). Analysis examines the data (Quantitative: mean, median, mode, SD, correlation, regression, t-test, ANOVA, chi-square; Qualitative: thematic, content, narrative, discourse analysis), whereas Interpretation explains the meaning of the findings in relation to objectives and questions.',
      keyPoints: [
        'Research Report Structure: Preliminary pages (title page, certificate, acknowledgements, Abstract — brief summary of problem/objectives/methods/findings/conclusions) -> Introduction -> Literature Review -> Methodology -> Results -> Discussion -> Conclusion -> References (sources cited) -> Appendices (questionnaires, interview schedules, extra tables/documents).',
        'High-Yield Pairs: Problem vs Gap | Objective (aim) vs Question (asks) vs Hypothesis (predicts) | Design (blueprint) vs Method (procedure) | Pilot study (trial) vs Main study | Analysis (examining data) vs Interpretation (explaining meaning) | Reliability (consistency) vs Validity (measures intended concept).',
      ],
    },
    {
      heading: 'Lesson 5.1: Research Ethics, Belmont Report (1979), Informed Consent & Privacy',
      content:
        'Research ethics comprises the moral principles and professional standards guiding honest, fair, responsible, and harmless inquiry—protecting both participants and research credibility. Core principles include Honesty, Objectivity, Integrity, Transparency, Accountability, Confidentiality, Respect, Justice, Beneficence (promote good), and Non-maleficence (avoid harm). The Belmont Report (1979) anchors three foundational principles: Respect for persons (autonomy & individual rights), Beneficence (maximise possible benefits), and Justice (fair selection and treatment). Informed consent requires voluntary participation after disclosing purpose, procedures, risks/benefits, right to withdraw, data protection, and contacts (for minors: parental/guardian permission plus minor assent).',
      keyPoints: [
        'Confidentiality vs Anonymity: Confidentiality = researcher may know identity, protects information separately/securely | Anonymity = identity is not collected or cannot be linked (e.g., anonymous questionnaire). Autonomy = right to decide; Privacy = control access to personal info.',
        'Academic Integrity vs Research Ethics: Academic integrity broadly covers honesty in exams, assignments & publications (students, teachers, researchers); Research ethics specifically governs participants, data & publication.',
      ],
    },
    {
      heading: 'Lesson 5.2: FFP Research Misconduct, Plagiarism Types & Copyright',
      content:
        'The FFP trio represents severe research misconduct: Fabrication (making up data/results that never existed — e.g., inventing 100 survey responses), Falsification (manipulating materials, processes, data, or results to mislead), and Plagiarism (using another’s words, ideas, findings, images, tables, code, translations, or prior work without proper acknowledgement). Changing a few words does NOT make copied material original.',
      keyPoints: [
        '6 Types of Plagiarism: Direct (exact copy without credit) | Self-plagiarism (reusing own previously submitted/published work without disclosure) | Mosaic (blending copied phrases from sources) | Paraphrasing (rewriting ideas without citation) | Accidental (unintentional citation failure) | Source-based (misrepresenting/incorrectly citing sources).',
        'Plagiarism vs Copyright Infringement: Plagiarism is an ethical/academic issue (occurs even on public-domain works; prevented by citation). Copyright infringement is a legal issue (unauthorised use of protected work; citation alone does NOT grant legal permission).',
        'Common Referencing Styles: APA (education, psychology, social sciences) | MLA (humanities, literature) | Chicago (history & humanities) | IEEE (engineering & technology) | Vancouver (medicine & health sciences).',
      ],
    },
    {
      heading: 'Lesson 5.3: UGC Plagiarism Regulations (2018), DAIP/IAIP & Similarity Index',
      content:
        'India’s UGC Promotion of Academic Integrity and Prevention of Plagiarism in Higher Educational Institutions Regulations (2018) define four percentage-based levels and establish two review bodies: Departmental Academic Integrity Panel (DAIP) and Institutional Academic Integrity Panel (IAIP). Similarity-checking tools (Turnitin, Ouriginal [formerly Urkund], iThenticate, DrillBit) report text matches against databases—similarity is NOT automatically plagiarism because properly quoted/cited text and common phrases trigger matches, and low scores cannot guarantee zero plagiarism. Human interpretation is always required.',
      keyPoints: [
        'UGC 2018 Plagiarism Bands (Student Script Penalties — faculty penalties differ): Level 0 (up to 10% — no penalty) | Level 1 (above 10% to 40% — revised script submission within prescribed period) | Level 2 (above 40% to 60% — debarred from submitting revised script for 1 year) | Level 3 (above 60% — debarred from submitting revised script for 2 years; note: institutional/doctoral thesis provisions apply separately).',
        'Prevention Checklist: Cite every source, use quotation marks for verbatim text, genuinely paraphrase, credit ideas, keep accurate notes, apply consistent referencing, obtain copyright permission when needed, and disclose prior-work reuse.',
      ],
    },
    {
      heading: 'Lesson 5.4: Publication Ethics, Authorship, Peer Review & Key Documents',
      content:
        'Publication ethics governs writing, reviewing, and publishing. True authorship requires genuine intellectual contribution and responsibility for the work. Peer review provides pre-publication expert evaluation in three models: Single-blind (reviewers know authors; authors do not know reviewers), Double-blind (neither knows the other’s identity), and Open peer review (identities disclosed depending on model).',
      keyPoints: [
        'Authorship & Publishing Violations: Gift authorship (undeserved credit) | Ghost authorship (omitting a substantial contributor) | Guest authorship (adding a prestigious name without contribution) | Disputed authorship | Duplicate publication (re-publishing essentially the same study undisclosed) | Salami slicing (unjustifiably splitting one substantial study into smaller papers) | Conflict of interest (undisclosed personal/financial/professional ties).',
        'Key Bodies & Ethical Codes: COPE (Committee on Publication Ethics) | UGC (India higher-ed integrity rules) | ICMJE (medical journal authorship recommendations) | UNESCO | Belmont Report (1979 — Respect, Beneficence, Justice) | Declaration of Helsinki (medical research with humans) | Nuremberg Code (voluntary consent in human experimentation).',
      ],
    },
    {
      heading: 'Lesson 6.1: ICT in Research & Indian Digital Library Initiatives',
      content:
        'ICT (Information and Communication Technology) encompasses digital technologies, computers, networks, and communication systems used to collect, store, process, retrieve, and share information across the full research lifecycle (e.g., Google Scholar to find articles, Google Forms to collect responses, SPSS to analyse data, Zotero to manage references). Digital libraries provide electronic, searchable, remote, simultaneous access to e-books, e-journals, digital theses, and multimedia resources.',
      keyPoints: [
        '6 Major Indian Digital Library Initiatives: INFLIBNET (Information and Library Network Centre, UGC Inter-University Centre, Gandhinagar, Gujarat; supports Shodhganga/Shodhgangotri/e-ShodhSindhu) | Shodhganga (completed Indian theses & dissertations) | Shodhgangotri (research in progress — approved synopses/proposals) | e-ShodhSindhu (consortium for scholarly journals, databases & e-books) | NDLI (National Digital Library of India, developed by IIT Kharagpur, supported by Ministry of Education) | DELNET (Developing Library Network — library resource sharing & union catalogues).',
        'Memory Trick: Shodhganga = Completed theses | Shodhgangotri = Research in progress | e-ShodhSindhu = E-resources consortium | NDLI = Digital learning resources | DELNET = Library networking.',
      ],
    },
    {
      heading: 'Lesson 6.2: Research Databases, Open Access (OA), OER & MOOCs',
      content:
        'Scholarly databases enable literature discovery and citation analysis—neither Scopus nor Web of Science is merely a plagiarism checker. Open Access (OA) removes reader subscription barriers (without automatically eliminating copyright or reuse conditions). OER (Open Educational Resources) are openly licensed teaching/learning/research materials (open textbooks, notes, videos, course materials). MOOCs (Massive Open Online Courses) deliver structured internet-based learning at scale.',
      keyPoints: [
        'Key Databases: Google Scholar (scholarly search engine) | Scopus (abstracting, citation tracking & author profiles) | Web of Science (citation indexing & impact trends) | PubMed (biomedical & life sciences) | ERIC (education research) | JSTOR (journals, books & primary sources) | DOAJ (Directory of Open Access Journals) | Crossref (DOI registration & scholarly metadata).',
        '4 OA Models: Gold OA (open on publisher platform) | Green OA (author deposits allowed version in repository) | Hybrid OA (subscription journal with OA option per article) | Diamond/Platinum OA (no author fee & no reader fee).',
        'Indian Digital Platforms: SWAYAM (Study Webs of Active-Learning for Young Aspiring Minds — 4 Quadrants: Video -> Reading -> Assessment -> Discussion) | SWAYAM PRABHA (educational DTH TV channels) | NPTEL (IITs & IISc initiative) | e-PG Pathshala (postgraduate e-content via UGC/INFLIBNET).',
      ],
    },
    {
      heading: 'Lesson 6.3: Reference Management, Analysis Software & Online Data Collection',
      content:
        'Reference management tools collect, store, organise, and cite references—they are NOT citation databases. Quantitative and qualitative analyses rely on specialised software, while online tools (Google Forms, Microsoft Forms, video-conferencing interviews, online focus groups) accelerate collection and widen geographical reach but carry limitations: digital divide, connectivity issues, privacy/security risks, sampling bias, incomplete responses, and digital-literacy dependence.',
      keyPoints: [
        'Reference Managers: Zotero (collect, organise, cite, collaborate) | Mendeley (reference & PDF annotation, citations, collaboration) | EndNote (references & multi-style bibliographies).',
        'Data Analysis Software: Quantitative (SPSS, R, Python, Microsoft Excel, MATLAB) vs Qualitative (NVivo, ATLAS.ti).',
      ],
    },
    {
      heading: 'Lesson 6.4: Persistent Identifiers, Bibliometrics, Research Metrics & Preprints',
      content:
        'Persistent identifiers uniquely disambiguate scholarly objects, publications, and authors. Quantitative evaluation fields include Bibliometrics (publications & documents), Scientometrics (science & scientific activity), Informetrics (information in general), and Webometrics (web pages, links & online resources). A Preprint is a scholarly manuscript shared publicly before formal peer review or journal publication (not necessarily peer-reviewed).',
      keyPoints: [
        '4 Core Identifiers: DOI (Digital Object Identifier — digital scholarly object, e.g., 10.1000/xyz123) | ISBN (International Standard Book Number — book edition/format) | ISSN (International Standard Serial Number — journals/magazines/serials) | ORCID (Open Researcher and Contributor ID — individual researcher).',
        '3 Key Metrics: Journal Impact Factor (JIF = citations in current year to items from previous 2 years ÷ eligible items published in previous 2 years; journal-level, NOT direct individual quality) | h-index (h papers each cited ≥ h times; productivity + impact) | i10-index (papers with ≥ 10 citations; associated with Google Scholar).',
      ],
    },
    {
      heading: 'Research Paradigms & Typology (Deep Dive)',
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
      heading: 'Lesson 1: Comprehension Fundamentals & 6 Question Types',
      content:
        'Comprehension is the ability to read a passage, understand its meaning, and answer questions based primarily on the text—never on outside knowledge. It tests 8 skills: main idea, supporting details, vocabulary in context, logical inferences, author purpose, tone, fact vs opinion, and drawing conclusions.',
      keyPoints: [
        '6 Core Question Types: Main idea/central theme (covers whole passage, not one sentence) | Supporting details (exact supporting sentence) | Inference (conclusion suggested, not directly stated — never an unsupported guess) | Vocabulary in context (meaning changes by context, e.g., "transformed" = changed significantly) | Author purpose (Inform, Explain, Persuade, Criticise, Compare, Describe) | Tone (author attitude — do not confuse topic with tone).',
        '8 Common Tones: Optimistic (hopeful/positive) | Pessimistic (negative/hopeless) | Critical (examines weaknesses) | Analytical (examines logically) | Objective (neutral/factual) | Persuasive (convinces) | Satirical (humour/irony to criticise) | Concerned (expresses worry).',
      ],
    },
    {
      heading: 'Lesson 2: Fact vs Opinion, Explicit vs Implicit & Connecting Words',
      content:
        'Separating verifiable facts from subjective opinions and explicit statements from implicit inferences is essential for high accuracy. Tracking connecting words (pivot/transition markers) immediately reveals contrast, cause, result, concession, or addition between sentences.',
      keyPoints: [
        'Fact vs Opinion: Fact = verifiable, evidence-based (e.g., "India has 28 states") | Opinion = belief/judgement, may be subjective (e.g., "India has the best education system").',
        'Explicit vs Implicit: Explicit = directly stated (e.g., "The library closes at 6 PM") | Implicit = suggested/implied, requires inference (e.g., visitors must finish before closing time).',
        '10 High-Value Connectors: However / Nevertheless (Contrast) | Therefore / Consequently (Result/Conclusion) | Moreover (Addition) | Although (Concession) | Because (Reason) | For example (Illustration) | In contrast (Difference) | Similarly (Similarity).',
      ],
    },
    {
      heading: 'Lesson 3: 6-Step Solving Process, 7 Mistakes & 7 Final Rules',
      content:
        'Systematic reading prevents careless errors on negative stems ("not", "except", "only") and extreme distractors. Follow this disciplined workflow: 1. Read the passage carefully -> 2. Identify the central idea -> 3. Notice keywords/connectors -> 4. Read the questions (tag fact/inference/vocab/tone) -> 5. Find supporting evidence in the text -> 6. Eliminate unsupported options.',
      keyPoints: [
        '7 Common Mistakes to Avoid: Relying on personal opinion | Choosing partly correct options | Confusing main idea with minor detail | Making assumptions beyond the passage | Ignoring "not", "except", "only" | Misinterpreting tone | Choosing an extreme option for a moderate claim.',
        '7 Final Exam Rules: Read the whole passage before answering | Identify the central idea | Base answers on the passage | Use context for unfamiliar words | Distinguish inference from direct info | Identify tone & purpose | Eliminate unsupported claims.',
      ],
    },
    {
      heading: 'Practice Passage 1: Education and Critical Thinking',
      content:
        'Education is often understood as the process of acquiring knowledge and skills. However, its purpose extends beyond memorising facts and passing examinations. Meaningful education encourages learners to question assumptions, examine evidence and develop independent opinions. In a rapidly changing society, information is easily available through digital platforms. Yet, access to information does not automatically guarantee understanding. Learners must develop the ability to distinguish reliable information from misleading content. Teachers therefore have an important role in creating learning environments that encourage discussion, curiosity and critical thinking. Instead of merely providing answers, they should help students develop the ability to ask meaningful questions. Thus, education should not be viewed only as preparation for employment, but also as a means of developing responsible and informed citizens.',
      keyPoints: [
        'Central Idea: Education should develop knowledge, independent thinking, and responsible citizenship—not merely memorisation or job prep.',
        'Tone: Analytical and constructive | Key pivot words: "However" (contrast), "Yet" (contrast), "therefore" / "Thus" (conclusion).',
      ],
    },
    {
      heading: 'Practice Passage 2: Sustainable Development',
      content:
        'Economic development has improved living standards in many parts of the world. However, rapid industrialisation and uncontrolled use of natural resources have created serious environmental challenges. These include pollution, loss of biodiversity and climate change. Sustainable development seeks to balance economic growth, social progress and environmental protection. It recognises that natural resources are limited and must be used responsibly. Governments, industries and individuals all have a role in promoting sustainability. Governments can develop appropriate policies, industries can adopt cleaner technologies, and individuals can make responsible consumption choices. Sustainable development is therefore not merely an environmental concern; it is also an economic and social responsibility.',
      keyPoints: [
        'Central Idea: Sustainable development balances economic growth, social progress, and environmental protection as a shared responsibility.',
        'Tone: Concerned and informative | Stakeholder roles: Governments (policies), Industries (cleaner technologies), Individuals (responsible consumption).',
      ],
    },
    {
      heading: 'Lesson 2.1: Arguments, Assumptions, Conclusions & Strengthen/Weaken',
      content:
        'An argument presents reasons to support a conclusion via four elements: Claim (what the author wants readers to accept), Evidence (facts/examples), Reasoning (how evidence supports the claim), and Conclusion (final judgement established). An argument is always more specific than the general topic. An Assumption is an unstated idea taken for granted on which the argument depends—unlike a Fact, which is directly verifiable.',
      keyPoints: [
        'Fact vs Assumption: Fact = verifiable ("The library has 500 books") | Assumption = taken for granted, may be unstated ("More books will necessarily improve learning").',
        'Valid Conclusions: Must follow logically from the passage; avoid conclusions that are too broad or extreme.',
        'Strengthening vs Weakening: Strengthen = adds supporting evidence & boosts credibility (e.g., study confirming outdoor learning improves engagement) | Weaken = challenges evidence/reasoning & reduces credibility (e.g., research showing some learners prefer face-to-face classes).',
      ],
    },
    {
      heading: 'Lesson 2.2: Cause & Effect, 6 Paragraph Structures & Connotations',
      content:
        'A cause produces or contributes to an effect (e.g., continuous rainfall -> flooding), but remember: correlation does NOT necessarily mean causation (e.g., ice-cream sales and swimming both rise in summer due to temperature). Recognising paragraph structure and word connotation helps decode reasoning and author tone rapidly.',
      keyPoints: [
        '6 Paragraph Structures: Chronological (First, next, finally) | Cause & effect (Because, therefore) | Compare & contrast (Similarly, however) | Problem & solution (Challenge, solution) | General to specific (For example, specifically) | Specific to general (Thus, overall).',
        'Positive vs Negative Connotations: Confident vs Arrogant | Economical vs Cheap | Persistent vs Stubborn | Curious vs Nosy | Traditional vs Old-fashioned | Assertive vs Aggressive.',
      ],
    },
    {
      heading: 'Lesson 2.3: 15 High-Frequency Comprehension Vocabulary Words',
      content:
        'Key academic vocabulary commonly tested via contextual meaning questions in UGC NET Paper 1 passages.',
      keyPoints: [
        'Ambiguous (multiple meanings) | Coherent (logical & well-organised) | Substantiate (support with evidence) | Inevitable (certain to happen) | Impartial (fair & unbiased) | Contemporary (present-time) | Deteriorate (become worse) | Sustainable (capable of continuing).',
        'Inherent (natural/built-in part) | Pragmatic (practical & realistic) | Empirical (based on observation/experience) | Mitigate (reduce seriousness) | Explicit (clearly stated) | Implicit (suggested/implied) | Contradict (state the opposite).',
      ],
    },
    {
      heading: 'Lesson 2 Practice Passage: Technology and Human Learning',
      content:
        'The increasing use of technology in education has changed the ways in which knowledge is accessed and shared. Digital platforms provide learners with access to a wide range of educational materials, allowing them to study beyond the limitations of traditional classrooms. However, the availability of information does not automatically result in meaningful learning. Effective learning requires the ability to evaluate information, connect ideas and apply knowledge to real-life situations. Without these abilities, learners may simply collect information without developing a deeper understanding of the subject. Technology should therefore be viewed as a tool that supports the educational process rather than as a complete substitute for thoughtful teaching and active learning. Teachers continue to play an important role in guiding learners, encouraging discussion and helping them develop independent thinking. Ultimately, the success of technology in education depends not merely on the availability of digital resources but on how effectively these resources are used.',
      keyPoints: [
        'Central Argument: Technology is useful when combined with meaningful teaching and active learning ("complete substitute" = total replacement).',
        'Tone: Analytical and balanced | Key Conclusion: Educational technology succeeds only when resources are used effectively.',
      ],
    },
    {
      heading: 'Lesson 3 Mock Strategy & Passage 1 (Moderate): Higher Education and Social Change',
      content:
        'Higher education plays an important role in the development of individuals and societies. Universities are not merely institutions that provide professional qualifications; they also encourage intellectual curiosity, scientific thinking and social responsibility. In modern societies, universities are expected to respond to changing economic, technological and social conditions. However, their responsibilities should not be restricted to producing graduates for the labour market. They must also promote democratic values, ethical awareness and respect for diverse perspectives. Research is another important function of higher education. Through research, universities contribute to the creation of new knowledge and help address social and economic challenges. Nevertheless, the value of research should not be measured only through the number of publications. Its contribution to society and its ability to improve human understanding are equally important. Thus, higher education should balance professional development, knowledge creation and the broader responsibilities of citizenship.',
      keyPoints: [
        '7-Step Mock Strategy: 1. Read once for overall meaning -> 2. Identify subject & central argument -> 3. Notice contrast & conclusion words -> 4. Read each question carefully -> 5. Find textual evidence -> 6. Eliminate unsupported options -> 7. Choose the option most strongly supported by the passage (not the most impressive-sounding).',
        'Passage 1 Key Info: Central theme = higher education has academic, professional & social responsibilities | Tone = Analytical and informative | "diverse perspectives" = different viewpoints.',
      ],
    },
    {
      heading: 'Lesson 3 Mock Passage 2 (Higher): Scientific Knowledge and Society',
      content:
        'Scientific knowledge is often regarded as an important foundation for social progress. Through observation, experimentation and systematic analysis, science helps people understand the natural and social worlds. Scientific explanations are generally based on evidence and remain open to revision when new findings emerge. However, the application of scientific knowledge is not always independent of social values. Decisions about which problems deserve research funding, how discoveries should be used and who should benefit from technological developments involve ethical and social considerations. Therefore, scientific progress requires not only technical expertise but also public discussion and responsible decision-making. Scientific literacy among citizens is important because it enables people to evaluate claims, understand evidence and participate meaningfully in decisions that affect society. Science and society are consequently interconnected. Scientific knowledge can influence social development, while social needs and values can shape the direction of scientific research.',
      keyPoints: [
        'Main Argument: Scientific progress requires both empirical evidence and social responsibility.',
        'Underlying Assumption: Scientific decisions carry real consequences for society | "interconnected" = closely related.',
      ],
    },
    {
      heading: 'Lesson 3 Mock Passage 3 (Advanced): Environmental Responsibility and Development',
      content:
        'Economic growth is frequently considered an indicator of national progress. Increased production, infrastructure development and industrial expansion can improve living standards and create employment opportunities. Yet, economic growth that ignores environmental limits may create long-term costs for society. Natural resources such as forests, water and minerals are essential for economic activity. However, excessive exploitation can reduce their availability and damage ecological systems. The resulting environmental problems may affect agriculture, public health and the livelihoods of vulnerable communities. Sustainable development attempts to address this challenge by integrating economic, social and environmental objectives. It does not necessarily oppose economic growth; rather, it argues that development should take place in ways that preserve the ability of future generations to meet their needs. The success of sustainable development depends on informed policies, responsible industries and public participation. It also requires recognising that short-term economic benefits should not automatically take priority over long-term social and environmental well-being.',
      keyPoints: [
        'Central Theme: Economic growth must be balanced with environmental and social responsibility so future generations can meet their needs.',
        'Tone: Analytical and cautionary | Requirements: informed policies, responsible industries, public participation | "short-term economic benefits" = immediate economic advantages.',
      ],
    },
    {
      heading: 'Systematic Passage Deconstruction & Inference Rules (Deep Dive)',
      content:
        'UGC NET Paper 1 passages typically span 300–450 words drawn from humanities, economics, science policy, or educational philosophy. Every paragraph carries one structural role: introducing the thesis, presenting supporting evidence, raising a counter-argument, or synthesizing a conclusion. Identifying pivot words ("however", "nevertheless", "consequently", "in contrast") immediately locates the author primary claim.',
      keyPoints: [
        'Step 1: Skim the 5 question stems in 20 seconds to tag factual vs inference vs vocabulary questions.',
        'Step 2: Read paragraph opening and closing sentences carefully to map where each argument lives.',
        'Step 3: Eliminate options that distort scope (too broad, too narrow, reversed cause-effect, or imported external facts).',
        'A valid Inference must be strictly true given the statements in the passage; beware of "true in real life, unsupported in text" distractors.',
      ],
    },
  ],
  'net-p1-u4': [
    {
      heading: 'Lesson 1.1: Meaning, 8 Characteristics & 7 Elements of Communication',
      content:
        'Communication comes from the Latin word Communicare ("to share" or "to make common"). It is the process of exchanging information, ideas, thoughts, feelings, and messages between two or more people (e.g., Teacher = Sender, Explanation = Message, Spoken language = Channel, Students = Receivers, Student questions = Feedback). Communication succeeds when the receiver understands the intended message. Eight key characteristics: two-way (feedback), continuous, dynamic, goal-oriented, social, contextual, verbal & non-verbal, and interactive.',
      keyPoints: [
        '7 Core Elements: 1. Sender (initiates) -> 2. Encoding (converts ideas into words/symbols) -> 3. Message (information) -> 4. Channel (medium) -> 5. Receiver (gets message) -> 6. Decoding (interprets message) -> 7. Feedback (response).',
        'Noise: Anything interfering with communication (loud sounds, poor internet, unfamiliar language, lack of attention).',
        'One-way vs Two-way: One-way transmits with absent/limited feedback (recorded announcement, traditional lecture without Q&A); Two-way is interactive with active feedback (classroom discussion, interactive lecture).',
      ],
    },
    {
      heading: 'Lesson 1.2: Verbal & Non-Verbal Communication Taxonomy',
      content:
        'Verbal communication uses words in two forms: Oral (spoken — faster, immediate feedback, may lack permanent record, e.g., lectures, meetings, interviews, calls, discussions) and Written (written words — takes more time, delayed feedback, provides permanent record, e.g., letters, emails, reports, notices, texts). Non-verbal communication conveys meaning without spoken or written words.',
      keyPoints: [
        '7 Non-Verbal Forms: Facial expressions (happiness/surprise/concern) | Kinesics (body movements, gestures, facial expressions) | Proxemics (personal space & physical distance) | Paralanguage (voice features: pitch, tone, volume, speed, pauses) | Chronemics (role of time) | Haptics (touch) | Artifacts (objects, clothing & appearance).',
      ],
    },
    {
      heading: 'Lesson 1.3: Formal/Informal, Direction-Based & Participant-Based Types',
      content:
        'Organisational and classroom communication are further classified by official channel (Formal vs Informal), hierarchical direction, and number of participants.',
      keyPoints: [
        'Formal vs Informal: Formal uses official channels (notices, reports, department meetings, circulars). Informal occurs outside official channels (break-room chats) — often called grapevine communication.',
        '4 Direction-Based Types: Downward (Principal -> teacher) | Upward (Teacher -> principal) | Horizontal (Teacher <-> teacher, same level) | Diagonal (teacher <-> administrator in another department/level).',
        '5 Participant-Based Types: Intrapersonal (with oneself — self-reflection) | Interpersonal (between two people — teacher & student) | Group (small group — classroom discussion) | Public (one speaker to audience — public speech) | Mass (large audience via media — TV broadcast).',
      ],
    },
    {
      heading: 'Lesson 1.4: Six Classical & Interactive Communication Models',
      content:
        'Communication models evolved from linear speaker-focused frameworks to interactive and helical models accounting for noise, cultural context, feedback, and continuity over time.',
      keyPoints: [
        "Aristotle's Model (public speaking & persuasion): 5 elements — Speaker, Speech, Audience, Occasion, Effect.",
        "Lasswell's Model (1948, linear/one-way): Who (Communicator) says What (Message), in Which Channel (Medium), to Whom (Receiver), with What Effect (Effect)?",
        'Shannon & Weaver Model (1948 paper / 1949 book, mathematical/technical): Information source -> Transmitter -> Channel -> Receiver -> Destination + NOISE (key contribution: highlights noise, e.g., poor phone network).',
        "Berlo's SMCR Model (1960): Source, Message, Channel, Receiver (factors: communication skills, attitudes, knowledge, social system & culture; message code/content/structure/treatment). Does NOT explicitly include feedback.",
        "Schramm's Interactive Model: Sender & receiver exchange roles, highlights feedback and shared Fields of Experience (knowledge, culture, background).",
        "Dance's Helical Model (Frank Dance): Spiral growing over time — communication is continuous, past experiences shape future communication, and it grows more complex.",
      ],
    },
    {
      heading: 'Lesson 1 Last-Minute Revision Associations (Quick Match Sheet)',
      content:
        'Rapid-fire associations covering meaning, characteristics, elements, verbal/non-verbal types, formal/informal channels, directional & participant-based types, one-way vs two-way, and all six communication models.',
      keyPoints: [
        'Communicare -> Sharing | Encoding -> Converting ideas into symbols | Decoding -> Interpreting messages | Feedback -> Receiver response.',
        'Kinesics -> Body movements | Proxemics -> Space | Chronemics -> Time | Haptics -> Touch | Paralanguage -> Voice features | Grapevine -> Informal communication.',
        'Lasswell -> Five questions | Shannon and Weaver -> Noise | Berlo -> SMCR | Schramm -> Interactive model | Dance -> Helical model.',
      ],
    },
    {
      heading: 'Lesson 2.1: Six Major Communication Barriers & Five Additional Barriers',
      content:
        'Communication barriers are obstacles preventing a message from being transmitted, received, or understood correctly. The six primary barrier families frequently tested via match-the-following are Physical, Psychological, Semantic, Cultural, Organisational, and Physiological. Additional barriers include Information overload, Poor listening, Filtering, Selective perception, and Lack of feedback.',
      keyPoints: [
        '6 Major Barriers (Cause -> Example): Physical (environment — loud noise, poor lighting, distance, faulty mic, poor internet) | Psychological (emotions/attitudes — fear, anxiety, stress, anger, prejudice, distrust) | Semantic (word meanings — difficult jargon, technical terms, ambiguity, poor translation) | Cultural (customs/styles/gestures/values) | Organisational (structure/rules — strict hierarchy, too many levels, delayed notices) | Physiological (biological/physical condition — hearing/speech/visual impairment, fatigue, illness).',
        '5 Additional Barriers: Information overload (more info than processable, e.g., too many instructions at once) | Poor listening (distraction, interrupting, premature judgement) | Filtering (selectively modifying/reporting only positive news upward) | Selective perception (interpreting messages through prior experiences/beliefs) | Lack of feedback (sender cannot verify understanding).',
      ],
    },
    {
      heading: 'Lesson 2.2: Overcoming Barriers & the 7 Cs of Effective Communication',
      content:
        'Each barrier maps to a targeted remedy: reduce noise & improve facilities (Physical), build trust & confidence (Psychological), use simple/clear language (Semantic), respect cultural differences (Cultural), streamline channels (Organisational), provide accessibility support (Physiological), organise information clearly (Information overload), practise active listening (Poor listening), and invite questions (Lack of feedback).',
      keyPoints: [
        'The 7 Cs (Memory Trick: Clear, Concise, Concrete, Correct, Complete, Considerate, Courteous): 1. Clarity (easy to understand) | 2. Conciseness (no unnecessary words/repetition) | 3. Concreteness (specific facts & examples) | 4. Correctness (accurate language & info) | 5. Completeness (all necessary info) | 6. Consideration (receiver needs & perspective) | 7. Courtesy (polite & respectful).',
      ],
    },
    {
      heading: 'Lesson 2.3: Effective Classroom Communication, Active Listening & Feedback',
      content:
        'Classroom communication encompasses the exchange of knowledge, ideas, instructions, questions, feedback, gestures, and digital interactions between teachers and students. Effective classroom communication is clear, interactive, learner-centred, respectful, two-way, feedback-oriented, inclusive, and aligned with learning objectives. Active listening means listening attentively to understand (avoiding interruptions, clarifying doubts, reading verbal & non-verbal cues), unlike passive listening (limited attention, simple hearing, little interaction).',
      keyPoints: [
        '4 Types of Classroom Communication: Teacher-to-student (explaining concepts) | Student-to-teacher (questions/doubts) | Student-to-student (group discussion & peer learning) | Non-verbal (nodding, posture, eye contact, facial expressions).',
        '6 Feedback Types: Positive (recognises correct performance) | Constructive (specific, respectful, suggests improvement) | Immediate (soon after response) | Delayed (later) | Verbal (spoken/written) | Non-verbal (gestures/expressions).',
      ],
    },
    {
      heading: 'Lesson 2 Last-Minute Revision Associations',
      content:
        'High-yield keyword-to-concept sheet for barriers, the 7 Cs, active listening, and classroom feedback.',
      keyPoints: [
        'Noise -> Physical | Fear -> Psychological | Difficult terminology -> Semantic | Cultural differences -> Cultural | Administrative delay -> Organisational | Hearing difficulty -> Physiological.',
        'Information overload -> Excessive info | Filtering -> Selective modification | Selective perception -> Personal interpretation | 7 Cs -> Effective communication | Active listening -> Attention & understanding | Constructive feedback -> Improvement-oriented response.',
      ],
    },
    {
      heading: 'Lesson 3.1: Mass Communication & Types of Mass Media (Print, Electronic, Digital, Folk)',
      content:
        'Mass communication transmits information, ideas, and messages to a large, heterogeneous, and geographically dispersed audience via mass media (limited immediate individual feedback in traditional media, gatekeeping, public nature). Digital media shifts this model toward interactivity, rapid updates, multimedia, user-generated content, and multi-channel feedback. Folk & traditional media use familiar local languages, cultural symbols, and live performance traditions to reach communities effectively.',
      keyPoints: [
        'Print Media (permanent record, detailed reading, requires literacy, slower distribution): Newspapers, magazines, journals, books, pamphlets, brochures, posters.',
        'Electronic Media: Radio (audio-only, reaches remote areas, no visual attention needed) | Television (audio + moving images, demonstrations, large reach) | Films, audio recordings, satellite broadcasting.',
        'Digital / New Media: Websites, social media, podcasts, blogs, online newspapers, video platforms, messaging apps.',
        'Indian Folk & Traditional Media: Street theatre, Puppetry, Folk storytelling, Folk dance, Harikatha, Burrakatha, Yakshagana, Nautanki, Tamasha, Therukoothu.',
      ],
    },
    {
      heading: 'Lesson 3.2: Media Functions, Lasswell, Charles Wright & Positive/Negative Effects',
      content:
        'Mass media performs 8 major functions: Information (news), Education, Entertainment, Interpretation (editorials), Socialisation (values/norms), Surveillance (monitoring society), Correlation (connecting/explaining events), and Cultural transmission (documentaries/folk programmes). Surveillance splits into Warning surveillance (alerts about floods, cyclones, disease outbreaks) and Instrumental surveillance (everyday info: jobs, education, transport).',
      keyPoints: [
        'Harold Lasswell (3 Social Functions): 1. Surveillance of the environment -> 2. Correlation of the parts of society -> 3. Transmission of social heritage. Charles Wright added: Entertainment.',
        'Positive vs Negative Effects: Spreads awareness, education, cultural exchange, emergency alerts, public discussion, community links VS misinformation, info overload, stereotypes, sensationalism/panic, unfair opinion influence, privacy concerns.',
      ],
    },
    {
      heading: 'Lesson 3.3: Gatekeeping & Six High-Yield Mass Media Theories',
      content:
        'Gatekeeping is the selection, filtering, and organisation of information before publication (e.g., an editor choosing front-page stories). UGC NET regularly matches mass communication scholars with their core theories.',
      keyPoints: [
        'Agenda-Setting (Maxwell McCombs & Donald Shaw, 1972; 1968 US election study): Media may not tell people what to think, but influences WHAT they think about (issue importance).',
        'Uses & Gratifications (Katz, Blumler & Gurevitch): Active audience choosing media to satisfy 4 needs — Information, Personal identity, Social interaction, Entertainment ("what people do with media").',
        'Two-Step Flow (Paul Lazarsfeld & Elihu Katz): Mass media -> Opinion leaders -> Other people.',
        'Cultivation Theory (George Gerbner): Long-term TV exposure shapes perceptions of social reality (e.g., exaggerated sense of crime).',
        'Spiral of Silence (Elisabeth Noelle-Neumann): Fear of social isolation discourages expressing perceived minority opinions.',
        'Hypodermic Needle / Magic Bullet Theory: Early simplified model claiming direct, powerful media effects on passive audiences.',
      ],
    },
    {
      heading: 'Lesson 3.4: Media Literacy, Mis/Dis/Malinformation, Ethics, ICT & Digital Divide',
      content:
        'Public opinion represents collective societal views shaped by media alongside family, education, culture, and social groups. Media literacy is the ability to access, understand, evaluate, and critically analyse media messages (check source, separate fact/opinion, spot bias/misleading headlines, cross-verify). Media ethics demands accuracy, fairness, objectivity, accountability, transparency, privacy, avoiding sensationalism/discrimination, and verifying before publishing.',
      keyPoints: [
        'Information Disorders: Misinformation (false, shared without necessarily intending harm) | Disinformation (false, deliberately created/shared to mislead) | Malinformation (genuine info used/shared to cause harm, e.g., leaking private info).',
        'Synchronous vs Asynchronous: Synchronous = real-time (live video conference, phone call, live online class, real-time chat) | Asynchronous = delayed/flexible (email, recorded lectures, discussion forums, recorded webinars).',
        'Digital Divide: Gap in access to digital tech due to income, geography, connectivity, literacy, devices, language, or accessibility. Remedies: connectivity, affordable devices, digital literacy, regional-language content, disability accessibility, community centres.',
        'Indian Ed-Tech Platforms: SWAYAM (MOOCs) | SWAYAM Prabha (educational DTH channels) | NPTEL (IITs/IISc engineering & science courses) | e-PG Pathshala (PG e-content) | DIKSHA (school education digital infrastructure) | NDLI (National Digital Library of India).',
      ],
    },
    {
      heading: 'Lesson 3 Last-Minute Revision Associations',
      content:
        'Rapid-fire keyword sheet covering mass media, theories, ICT modes, digital divide, and Indian platforms.',
      keyPoints: [
        'Mass comm -> Large, diverse audience | Print -> Newspaper/books/magazines | Electronic -> Radio/TV | Folk -> Puppetry/folk theatre | Gatekeeping -> Selection of info.',
        'Agenda-setting -> McCombs & Shaw | Uses & Gratifications -> Active audience | Two-Step Flow -> Lazarsfeld & Katz | Cultivation -> George Gerbner | Spiral of Silence -> Elisabeth Noelle-Neumann | Lasswell -> 3 social functions | Charles Wright -> Entertainment.',
        'Synchronous -> Real-time | Asynchronous -> Delayed | Digital divide -> Unequal digital access | Media literacy -> Critical evaluation | SWAYAM Prabha -> Educational DTH channels.',
      ],
    },
    {
      heading: 'Lesson 4.1: Diffusion of Innovations, Gatekeeping Origins & Mean World Syndrome',
      content:
        'Expanding on mass media theories (Hypodermic Needle/Magic Bullet/Direct Effects; Two-Step Flow by Lazarsfeld, Berelson, Gaudet & Katz; Uses & Gratifications by Katz, Blumler & Gurevitch; Agenda-Setting by McCombs & Shaw 1972; Cultivation by George Gerbner; Spiral of Silence by Elisabeth Noelle-Neumann), three high-yield concepts complete the UGC NET syllabus: Gatekeeping origins, Mean World Syndrome, and Diffusion of Innovations.',
      keyPoints: [
        'Gatekeeping Origins: Introduced by Kurt Lewin (selection points called "gates") and applied to journalism by David Manning White. Gatekeepers: editors, journalists, media orgs, platform moderators/algorithms.',
        'Mean World Syndrome (Cultivation Theory, George Gerbner): Heavy consumers of violent television content perceive the real world as more dangerous than it actually is.',
        'Diffusion of Innovations (Everett Rogers): Explains how new ideas/technologies spread. 5 Adopter Categories: Innovators (2.5% — first to adopt) | Early adopters (13.5% — respected opinion leaders) | Early majority (34% — before average) | Late majority (34% — after average) | Laggards (16% — last to adopt).',
        '5 Innovation-Decision Stages: 1. Knowledge -> 2. Persuasion -> 3. Decision -> 4. Implementation -> 5. Confirmation.',
      ],
    },
    {
      heading: 'Lesson 4.2: Newcomb ABX, Westley-MacLean & Advanced Communication Concepts',
      content:
        'Two advanced relational/mass models frequently tested alongside Aristotle, Lasswell, Shannon-Weaver, Berlo, Schramm, and Dance are Newcomb’s ABX Model and the Westley-MacLean Model. Modern communication also distinguishes convergence, information vs media literacy, interactivity, and participatory communication.',
      keyPoints: [
        "Newcomb's ABX Model (Theodore Newcomb — balance-oriented): Triangular relationship between person A, person B, and shared object/issue X (e.g., two friends discussing a new education policy to maintain balance).",
        'Westley-MacLean Model (complex mass communication): Recognises gatekeepers, audience feedback, and environmental events/objects.',
        'Advanced Concepts: Media convergence (multiple media on one platform, e.g., smartphone for TV/news/radio/social) | Information literacy (identify, locate, evaluate & use info effectively) | Interactivity (two-way user-system exchange) | Participatory communication (audiences co-create & share info).',
        'Indian Broadcast & Ed-Tech Roster: All India Radio / Akashvani (public radio) | Doordarshan (public TV) | Press Information Bureau / PIB (govt info) | Community Radio (local community) | SWAYAM | SWAYAM Prabha | Gyan Darshan (educational TV) | NPTEL.',
      ],
    },
    {
      heading: 'Lesson 4.3: Unit IV Master Researcher-to-Theory Revision Table',
      content:
        'Complete match-the-following sheet pairing all 14 communication scholars and theories covered across Unit IV.',
      keyPoints: [
        'Aristotle -> Classical persuasive model | Harold Lasswell -> 5W model | Shannon & Weaver -> Mathematical model & Noise | David Berlo -> SMCR | Wilbur Schramm -> Interactive model | Frank Dance -> Helical model | Theodore Newcomb -> ABX model.',
        'Paul Lazarsfeld -> Two-Step Flow | Elihu Katz -> Uses & Gratifications | McCombs & Shaw -> Agenda Setting | George Gerbner -> Cultivation (Mean World Syndrome) | Elisabeth Noelle-Neumann -> Spiral of Silence | Kurt Lewin -> Gatekeeping origins | Everett Rogers -> Diffusion of Innovations.',
      ],
    },
    {
      heading: 'Classical & Modern Communication Models (Deep Dive)',
      content:
        'Linear models (Aristotle, Lasswell 5Ws, Shannon-Weaver, Berlo SMCR) treat messaging as one-way transmission affected by channel noise. Interactive models (Osgood-Schramm) add circular feedback and overlapping Fields of Experience. Transactional models (Barnlund, Dance Helical) recognize that communicators simultaneously encode and decode verbal and non-verbal cues in evolving contexts.',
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
      heading: 'Lesson 1.1: Number System Hierarchy & Nine Types of Numbers',
      content:
        'Numbers are nested inside the Real Numbers (R = all rational + irrational numbers) following the inclusion chain N ⊂ W ⊂ Z ⊂ Q ⊂ R: Natural (N: 1, 2, 3...), Whole (W: 0, 1, 2, 3...), Integers (Z: ..., -2, -1, 0, 1, 2...), and Rational (Q: p/q where q ≠ 0, e.g., 1/2, 3, 0.75). Irrational numbers cannot be written as a ratio of two integers (e.g., √2, √3, π).',
      keyPoints: [
        'Key Number Types: Natural (counting: 1, 2, 3) | Whole (with 0: 0, 1, 2) | Integers (-3, 0, 5) | Rational (p/q: 2/3) | Irrational (√2, √3, π) | Prime (exactly 2 positive factors: 2, 3, 5, 7) | Composite (>2 positive factors: 4, 6, 8, 9) | Even (divisible by 2) | Odd (not divisible by 2).',
        'High-Yield Exam Facts: 1 is neither prime nor composite | 2 is the ONLY even prime number | 0 is an even whole number | Every integer is rational | Every natural number is a whole number.',
      ],
    },
    {
      heading: 'Lesson 1.2: Divisibility Rules (2 to 11) & HCF / LCM',
      content:
        'Divisibility shortcuts save critical time during Paper 1 calculations. HCF (Highest Common Factor) is the greatest number dividing two or more numbers exactly (e.g., HCF(12, 18) = 6). LCM (Lowest Common Multiple) is the smallest positive number divisible by all given numbers (e.g., LCM(12, 18) = 36). For any two positive integers a and b: HCF × LCM = a × b (e.g., 6 × 36 = 12 × 18 = 216).',
      formulas: [
        {
          label: 'HCF × LCM Product Identity',
          formula: 'HCF(a, b) × LCM(a, b) = a × b',
          example: 'a = 12, b = 18 → HCF = 6, LCM = 36 → 6 × 36 = 216 and 12 × 18 = 216',
          result: '216 = 216',
          note: 'Works for exactly TWO positive integers, not three or more.',
        },
        {
          label: 'Divisibility by 3 & 9 (Digit Sum)',
          formula: 'Sum of digits divisible by 3 or 9',
          example: '729 → 7 + 2 + 9 = 18 → 18 ÷ 9 = 2 (remainder 0)',
          result: '729 is divisible by both 3 and 9',
        },
        {
          label: 'Divisibility by 11 (Alternating Sum)',
          formula: '|(Odd-place digits) − (Even-place digits)| = 0 or 11k',
          example: '1,331 → (1 + 3) − (3 + 1) = 4 − 4 = 0',
          result: '1,331 is divisible by 11',
        },
      ],
      keyPoints: [
        'Divisibility Rules: 2 (last digit even) | 3 (sum of digits ÷ 3) | 4 (last 2 digits ÷ 4) | 5 (ends in 0 or 5) | 6 (divisible by both 2 & 3) | 8 (last 3 digits ÷ 8) | 9 (sum of digits ÷ 9, e.g., 729 -> 7+2+9=18) | 10 (ends in 0) | 11 (diff of alternate digit sums is 0 or multiple of 11).',
      ],
    },
    {
      heading: 'Lesson 1.3: Fractions, Decimals, Percentages & Ratio / Proportion',
      content:
        'A fraction represents part of a whole (Numerator/Denominator): proper (3/5), improper (7/4), mixed (1¾), or equivalent (1/2 = 2/4 = 3/6). Conversions: 3/4 = 0.75 and 0.25 = 25/100 = 1/4. Percentage = (Value / Total) × 100 (e.g., 72/90 × 100 = 80%). Ratio compares two quantities (20:30 = 2:3). Proportion equates two ratios (a:b = c:d -> cross-multiply a × d = b × c, e.g., 2:3 = 4:6 since 2×6 = 3×4 = 12).',
      formulas: [
        {
          label: 'Percentage Formula',
          formula: 'Percentage = (Value ÷ Total) × 100',
          example: '72 marks out of 90 → (72 ÷ 90) × 100 = 0.8 × 100',
          result: '80%',
        },
        {
          label: 'Proportion Cross-Multiplication',
          formula: 'a : b = c : d  ⇔  a × d = b × c',
          example: '2 : 3 = 4 : 6 → 2 × 6 = 12 and 3 × 4 = 12',
          result: 'Valid proportion (12 = 12)',
        },
      ],
      keyPoints: [
        'Core Percentage ↔ Fraction Table: 10% = 1/10 | 20% = 1/5 | 25% = 1/4 | 40% = 2/5 | 50% = 1/2 | 60% = 3/5 | 75% = 3/4 | 80% = 4/5 | 100% = 1.',
      ],
    },
    {
      heading: 'Lesson 2.1: Averages, Missing Numbers & Consecutive Shortcuts',
      content:
        'Average = Sum of observations ÷ Number of observations. Therefore Sum = Average × Number, Number = Sum ÷ Average, and New Average = New Total ÷ New Number.',
      formulas: [
        {
          label: 'Basic Average',
          formula: 'Average = Sum of observations ÷ N',
          example: '(10 + 20 + 30 + 40 + 50) ÷ 5 = 150 ÷ 5',
          result: '30',
        },
        {
          label: 'Missing Observation (Using Sum)',
          formula: 'Sum = Average × N',
          example: 'Avg of 5 numbers = 20 → Total = 20 × 5 = 100; Four sum to 70 → 100 − 70',
          result: '30',
        },
        {
          label: 'New Average After Joining',
          formula: 'New Average = New Total ÷ New N',
          example: '10 students avg 15 (sum 150) + one 25-yr-old → (150 + 25) ÷ 11 = 175 ÷ 11',
          result: '≈ 15.91',
        },
        {
          label: 'Consecutive Numbers Shortcut',
          formula: 'Odd N → middle term | Even N → mean of 2 middle terms',
          example: '11, 12, 13, 14, 15 → 13 | 10, 11, 12, 13 → (11 + 12) ÷ 2',
          result: '13 and 11.5',
        },
      ],
      keyPoints: [
        'Consecutive Numbers Shortcut (Odd Count): Average is the exact middle number (e.g., 11, 12, 13, 14, 15 -> 13).',
        'Consecutive Numbers Shortcut (Even Count): Average is the mean of the two middle numbers (e.g., 10, 11, 12, 13 -> (11+12)/2 = 11.5).',
      ],
    },
    {
      heading: 'Lesson 2.2: Profit, Loss, Discount & Successive Discounts',
      content:
        'Profit & Loss percentages are ALWAYS calculated on Cost Price (CP), while Discount percentage is ALWAYS calculated on Marked Price (MP).',
      formulas: [
        {
          label: 'Profit & Profit %',
          formula: 'Profit% = [(SP − CP) ÷ CP] × 100',
          example: 'CP = ₹500, SP = ₹600 → Profit = ₹100 → (100 ÷ 500) × 100',
          result: '20% profit',
        },
        {
          label: 'Loss & Loss %',
          formula: 'Loss% = [(CP − SP) ÷ CP] × 100',
          example: 'CP = ₹800, SP = ₹720 → Loss = ₹80 → (80 ÷ 800) × 100',
          result: '10% loss',
        },
        {
          label: 'Selling Price from Profit %',
          formula: 'SP = CP × (100 + Profit%) ÷ 100',
          example: 'CP = ₹1,000, Profit = 15% → 1,000 × (115 ÷ 100)',
          result: '₹1,150',
        },
        {
          label: 'Discount % (on Marked Price)',
          formula: 'Discount% = [(MP − SP) ÷ MP] × 100',
          example: 'MP = ₹2,000, 10% off → Discount = ₹200 → SP = 2,000 − 200',
          result: 'SP = ₹1,800',
          note: 'Discount is ALWAYS computed on MP, never on CP.',
        },
        {
          label: 'Successive Discounts',
          formula: 'Net Discount% = a + b − (a × b) ÷ 100',
          example: '10% then 20% off → 10 + 20 − (10 × 20) ÷ 100 = 30 − 2',
          result: '28% net discount',
          note: 'Never add successive discounts directly (28%, NOT 30%).',
        },
      ],
      keyPoints: [
        'Markup + Discount Link: MP × (1 − d/100) = CP × (1 + p/100).',
      ],
    },
    {
      heading: 'Lesson 2.3: Simple Interest (SI), Compound Interest (CI) & 2-Year Difference',
      content:
        'Simple Interest is calculated only on the original principal (convert months to years via T = Months ÷ 12). Compound Interest is calculated on principal plus previously accumulated interest, so for fixed positive rate and >1 period, CI exceeds SI.',
      formulas: [
        {
          label: 'Simple Interest (SI)',
          formula: 'SI = (P × R × T) ÷ 100,   A = P + SI',
          example: 'P = ₹5,000, R = 10%, T = 2 yrs → (5,000 × 10 × 2) ÷ 100 = 1,000',
          result: 'SI = ₹1,000, Amount = ₹6,000',
        },
        {
          label: 'Compound Interest (CI)',
          formula: 'A = P(1 + R ÷ 100)^T,   CI = A − P',
          example: 'P = ₹10,000, R = 10%, T = 2 yrs → Yr 1: ₹11,000 → Yr 2: ₹12,100 → 12,100 − 10,000',
          result: 'CI = ₹2,100 (vs SI ₹2,000)',
        },
        {
          label: '2-Year CI − SI Difference Shortcut',
          formula: 'CI − SI = P × (R ÷ 100)²',
          example: 'P = ₹10,000, R = 10% → 10,000 × (10 ÷ 100)² = 10,000 × 0.01',
          result: '₹100',
          note: 'Valid specifically for T = 2 years compounded annually.',
        },
      ],
      keyPoints: [
        'If time is given in months, divide by 12 (e.g., 6 months = 6/12 = 0.5 years).',
        'For 1 year compounded annually, SI and CI are equal.',
      ],
    },
    {
      heading: 'Lesson 2 Master Formula Revision Sheet',
      content:
        'All essential formulas for Averages, Profit & Loss, Discounts, Simple Interest, and Compound Interest in one place.',
      keyPoints: [
        'Average = Sum ÷ N | Sum = Avg × N | Profit% = (SP−CP)/CP × 100 | Loss% = (CP−SP)/CP × 100 | Discount% = (MP−SP)/MP × 100 | Net Successive Discount = a + b − ab/100.',
        'SI = PRT/100 | A(SI) = P + SI | A(CI) = P(1 + R/100)^T | CI = A − P | 2-Yr (CI − SI) = P(R/100)².',
      ],
    },
    {
      heading: 'Lesson 3.1: Time & Work, Efficiency, Wages & Pipes/Cisterns',
      content:
        'Time and Work problems calculate how long individuals or groups take to finish a task using Work = Efficiency × Time. Work and time are inversely proportional when the amount of work is fixed, and wages are divided in the ratio of work done, not necessarily time spent.',
      formulas: [
        {
          label: "One Day's Work",
          formula: "1-Day Work = 1 ÷ Total Days",
          example: 'A finishes a job in 10 days → 1/10 per day → in 5 days: 5 × 1/10',
          result: '1/2 of the work done',
        },
        {
          label: 'Combined Time (Two Workers)',
          formula: 'T = (x × y) ÷ (x + y)',
          example: 'A takes 10 days, B takes 15 days → (10 × 15) ÷ (10 + 15) = 150 ÷ 25',
          result: '6 days together',
        },
        {
          label: 'Efficiency vs Time Ratio',
          formula: 'Efficiency ∝ 1 ÷ Time   (a : b  →  Time b : a)',
          example: 'A is twice as efficient as B (who takes 20 days) → 20 ÷ 2 = 10 days',
          result: 'A takes 10 days',
          note: 'Efficiency ratio 2:3 always reverses to time ratio 3:2.',
        },
        {
          label: 'Work & Wages Split',
          formula: 'Share = Total Wages × (Individual Work ÷ Total Work)',
          example: 'Efficiency ratio 2:3, Total wages ₹1,000 → A: 1,000 × 2/5 | B: 1,000 × 3/5',
          result: 'A = ₹400, B = ₹600',
        },
        {
          label: 'Pipes & Cisterns (Inlet + Outlet)',
          formula: 'Net 1-hr work = (1 ÷ x_inlet) − (1 ÷ y_outlet)',
          example: 'Fills in 6 h, empties in 12 h → 1/6 − 1/12 = (2 − 1)/12 = 1/12',
          result: '12 hours to fill',
        },
      ],
      keyPoints: [
        'Inlet pipe does positive work (+); outlet pipe or leak does negative work (−).',
      ],
    },
    {
      heading: 'Lesson 3.2: Speed, Distance & Time, Unit Conversions, Average & Relative Speed',
      content:
        'Always match units before substituting into the Speed–Distance–Time triad. Average speed is ALWAYS Total Distance ÷ Total Time—never take a simple mean of speeds unless travel times are equal.',
      formulas: [
        {
          label: 'Speed, Distance & Time Triad',
          formula: 'S = D ÷ T  |  D = S × T  |  T = D ÷ S',
          example: 'Distance = 120 km, Time = 3 h → 120 ÷ 3',
          result: '40 km/h',
        },
        {
          label: 'Unit Conversion (km/h ↔ m/s)',
          formula: 'km/h × 5/18 = m/s   |   m/s × 18/5 = km/h',
          example: '72 km/h × 5/18 = 20 m/s  |  10 m/s × 18/5 = 36 km/h',
          result: '20 m/s  and  36 km/h',
          note: 'Memorise pairs: 18→5, 36→10, 54→15, 72→20, 90→25, 108→30.',
        },
        {
          label: 'General Average Speed',
          formula: 'Avg Speed = Total Distance ÷ Total Time',
          example: '60 km in 2 h + 40 km in 1 h → (60 + 40) ÷ (2 + 1) = 100 ÷ 3',
          result: '33.33 km/h',
        },
        {
          label: 'Equal-Distance Average Speed',
          formula: 'Avg Speed = 2ab ÷ (a + b)',
          example: 'Equal distances at 40 & 60 km/h → (2 × 40 × 60) ÷ (40 + 60) = 4,800 ÷ 100',
          result: '48 km/h',
          note: 'Harmonic mean — NOT 50 km/h.',
        },
        {
          label: 'Relative Speed',
          formula: 'Opposite: a + b   |   Same direction: |a − b|',
          example: '40 & 50 km/h opposite → 90 km/h | same direction → 50 − 40',
          result: '90 km/h  /  10 km/h',
        },
      ],
      keyPoints: [
        'Memorise Speed Conversion Pairs: 18 km/h = 5 m/s | 36 = 10 | 54 = 15 | 72 = 20 | 90 = 25 | 108 = 30 m/s.',
      ],
    },
    {
      heading: 'Lesson 3.3: Train Problems & Boats and Streams',
      content:
        'Convert crossing problems into total length divided by speed (or relative speed for two moving trains). In Boats and Streams, downstream motion adds the current while upstream motion opposes it.',
      formulas: [
        {
          label: 'Train Crossing a Pole / Person',
          formula: 'Time = L_train ÷ Speed',
          example: '100 m train moving at 20 m/s → 100 ÷ 20',
          result: '5 seconds',
        },
        {
          label: 'Train Crossing a Platform / Bridge',
          formula: 'Time = (L_train + L_platform) ÷ Speed',
          example: '100 m train + 200 m platform at 30 m/s → (100 + 200) ÷ 30 = 300 ÷ 30',
          result: '10 seconds',
        },
        {
          label: 'Two Trains Crossing Each Other',
          formula: 'Time = (L₁ + L₂) ÷ Relative Speed',
          example: 'Opposite directions: add speeds (a + b) | Same direction: subtract |a − b|',
          result: 'Combined length ÷ relative speed',
        },
        {
          label: 'Boats & Streams (Still Water & Current)',
          formula: 'B = (D + U) ÷ 2   |   S = (D − U) ÷ 2',
          example: 'Downstream D = 15 km/h, Upstream U = 9 km/h → B = 24/2, S = 6/2',
          result: 'Boat = 12 km/h, Stream = 3 km/h',
          note: 'Remember: D = B + S and U = B − S.',
        },
      ],
      keyPoints: [
        'Always verify train length (m) matches speed (m/s) before dividing.',
      ],
    },
    {
      heading: 'Lesson 3 Master Formula Sheet & Last-Minute Revision',
      content:
        'Rapid exam-day summary covering every Time & Work, Speed & Distance, Train, and Boats & Streams shortcut tested in UGC NET Paper 1.',
      keyPoints: [
        'Time & Work: Work and time are inversely proportional when work is fixed | Work = Efficiency × Time | 1-day work = 1/N | 2-person combined = xy/(x + y) | Efficiency ∝ 1/Time | Inlet (+), Outlet (−).',
        'Speed & Units: S = D/T | D = S×T | T = D/S | km/h × 5/18 = m/s | m/s × 18/5 = km/h | Equal-distance Avg Speed = 2ab/(a + b).',
        'Motion & Streams: Opposite = a + b | Same = |a − b| | Pole = L/S | Platform = (L + P)/S | Boat = (D + U)/2 | Stream = (D − U)/2.',
      ],
    },
    {
      heading: 'Lesson 4.1: Ratio Types & Proportion (Direct vs Inverse)',
      content:
        'A ratio (a:b) compares two or more quantities of the same kind and should always be simplified to lowest terms (e.g., 20 boys : 30 girls = 2:3). Proportion expresses equality of two ratios (a:b = c:d).',
      formulas: [
        {
          label: 'Dividing an Amount in Ratio a : b',
          formula: 'First = Total × [a ÷ (a + b)],  Second = Total × [b ÷ (a + b)]',
          example: 'Divide ₹600 in 2:3 → 1 part = 600 ÷ 5 = ₹120 → 2 × 120 and 3 × 120',
          result: '₹240 and ₹360',
        },
        {
          label: 'Cross Multiplication Rule',
          formula: 'a ÷ b = c ÷ d  ⇔  a × d = b × c',
          example: '2 : 3 = x : 12 → 3x = 2 × 12 = 24 → x = 24 ÷ 3',
          result: 'x = 8',
        },
        {
          label: 'Direct Proportion',
          formula: 'x₁ ÷ y₁ = x₂ ÷ y₂',
          example: '2 notebooks cost ₹40 → 1 costs ₹20 → 5 notebooks = 5 × 20',
          result: '₹100',
        },
        {
          label: 'Inverse Proportion',
          formula: 'x₁ × y₁ = x₂ × y₂',
          example: '4 workers finish in 12 days → 8 workers: 4 × 12 = 8 × x → 48 ÷ 8',
          result: '6 days',
        },
      ],
      keyPoints: [
        'Types of Ratios: Simple (2:3) | Compound (2:3 & 4:5 -> 8:15) | Duplicate (2:3 -> 4:9) | Triplicate (2:3 -> 8:27) | Sub-duplicate (√a:√b) | Inverse (2:3 -> 3:2).',
      ],
    },
    {
      heading: 'Lesson 4.2: Mixtures & Alligation and Partnership',
      content:
        'Mixture problems combine substances of different prices or concentrations. Partnership profit sharing depends on BOTH capital invested and duration of investment.',
      formulas: [
        {
          label: 'Mixture Percentage',
          formula: 'Component% = (Component ÷ Total Mixture) × 100',
          example: '2 L milk + 3 L water = 5 L total → Milk% = (2 ÷ 5) × 100',
          result: 'Milk = 40%, Water = 60%',
        },
        {
          label: 'Alligation Shortcut Rule',
          formula: 'Cheaper : Dearer = (D − M) : (M − C)',
          example: '₹40/kg and ₹60/kg rice mixed for ₹50/kg → (60 − 50) : (50 − 40) = 10 : 10',
          result: '1 : 1 ratio',
          note: 'Mean price M MUST lie strictly between C and D.',
        },
        {
          label: 'Partnership Profit Ratio',
          formula: 'Profit Ratio = (Capital₁ × Time₁) : (Capital₂ × Time₂)',
          example: 'A: ₹10,000 × 12 mo = 1,20,000  |  B: ₹20,000 × 6 mo = 1,20,000',
          result: '1 : 1 (equal profit share)',
          note: 'Higher capital does not win if duration is shorter.',
        },
      ],
      keyPoints: [
        'Equal Time Partnership Example: A ₹10,000 & B ₹20,000 for 1 yr -> 1:2 -> ₹9,000 profit splits as ₹3,000 & ₹6,000.',
      ],
    },
    {
      heading: 'Lesson 4.3: Problems on Ages',
      content:
        'Relate past, present, and future ages cleanly by translating word clues into linear equations. The golden invariant: age difference stays constant forever, while age ratio changes with time.',
      formulas: [
        {
          label: 'Past & Future Age',
          formula: 'Future = Present + k   |   Past = Present − k',
          example: 'Present age = 20 → After 8 years: 20 + 8',
          result: '28 years',
        },
        {
          label: 'Sum & Difference of Ages',
          formula: 'x + (x + d) = Sum  ⇒  x = (Sum − d) ÷ 2',
          example: 'A + B = 40, A is 10 yrs older → 2x + 10 = 40 → x = 15',
          result: 'B = 15 yrs, A = 25 yrs',
        },
        {
          label: 'Age Ratio Shift Over Time',
          formula: 'New Ratio = (A_now + k) : (B_now + k)',
          example: 'Present 20 & 30 (ratio 2:3) → after 10 yrs: 30 : 40',
          result: '3 : 4 (diff stays 10 yrs)',
        },
      ],
      keyPoints: [
        'Age Ratio Sum Example: Ratio 2:3, total 50 -> 5x = 50 -> x = 10 -> A = 20, B = 30.',
      ],
    },
    {
      heading: 'Lesson 4 Formula Sheet, Common Exam Traps & Quick Revision',
      content:
        'Consolidated table of formulas and high-frequency UGC NET traps across Ratios, Proportions, Alligation, Partnership, and Age problems.',
      keyPoints: [
        'Formulas: Ratio a:b | Proportion a/b = c/d (ad = bc) | Direct x₁/y₁ = x₂/y₂ | Inverse x₁y₁ = x₂y₂ | Alligation (D−M):(M−C) | Partnership = Capital × Time | Future = Present + yrs | Past = Present − yrs.',
        '7 Exam Traps: (1) Ratio 2:3 ≠ actual values 2 & 3; (2) Direct moves same way; (3) Inverse moves opposite ways; (4) Alligation mean lies strictly between C and D; (5) Partnership uses capital AND time; (6) Age differences stay constant; (7) Age ratios change with time.',
      ],
    },
    {
      heading: 'Lesson 5.1: Number Series (9 Types) & Important Number Patterns',
      content:
        'A number series arranges numbers by a specific mathematical rule. Spot the family fast by checking differences, ratios, squares, cubes, primes, and alternating threads.',
      formulas: [
        {
          label: 'Square & Cube Series',
          formula: 'Squares: n²   |   Cubes: n³',
          example: 'Squares: 1, 4, 9, 16, 25 → 6² = 36  |  Cubes: 1, 8, 27, 64, 125 → 5³ = 125',
          result: '36  and  125',
        },
        {
          label: 'Fibonacci Series',
          formula: 'Fₙ = Fₙ₋₁ + Fₙ₋₂',
          example: '0, 1, 1, 2, 3, 5, 8 → 5 + 8',
          result: '13',
        },
        {
          label: 'Triangular Number Formula',
          formula: 'Tₙ = n(n + 1) ÷ 2',
          example: '6th triangular number: T₆ = (6 × 7) ÷ 2 = 42 ÷ 2',
          result: '21',
        },
        {
          label: 'Increasing-Difference Series',
          formula: 'Check 2nd-order differences (Δ = +3, +5, +7, +9...)',
          example: '2, 5, 10, 17, 26 → next diff +11 → 26 + 11',
          result: '37',
        },
      ],
      keyPoints: [
        '9 Core Types: Addition (+3: 2,5,8,11,14->17) | Subtraction (−5: 50,45,40->35) | Multiplication (×2: 2,4,8,16->32) | Division (÷2: 256,128,64->32) | Squares (n²) | Cubes (n³) | Primes (2,3,5,7,11,13->17) | Alternating (2,10,4,20,6,30->8) | Increasing diffs (2,5,10,17,26->37).',
      ],
    },
    {
      heading: 'Lesson 5.2: Letter Series & Alphabet Positions (A=1 to Z=26)',
      content:
        'Convert every letter into its numeric index immediately: A=1, B=2, C=3, D=4, E=5, F=6, G=7, H=8, I=9, J=10, K=11, L=12, M=13, N=14, O=15, P=16, Q=17, R=18, S=19, T=20, U=21, V=22, W=23, X=24, Y=25, Z=26.',
      formulas: [
        {
          label: 'EJOTY Anchor Positions',
          formula: 'E = 5,  J = 10,  O = 15,  T = 20,  Y = 25',
          example: 'Find M → 3 steps after J(10) = 13  |  Find S → 1 before T(20) = 19',
          result: 'M = 13, S = 19',
          note: 'In circular patterns, Z(26) wraps back around to A(1).',
        },
        {
          label: 'Opposite Letter Pair Rule',
          formula: 'Position(Letter) + Position(Opposite) = 27',
          example: 'C(3) → 27 − 3 = 24(X)  |  A(1) → 26(Z)  |  T(20) → 7(G)',
          result: 'CAT → XZG',
        },
      ],
      keyPoints: [
        'Simple Skip (+2): A, C, E, G -> positions 1, 3, 5, 7 -> next is 9 = I.',
        'Constant Jump (+3): A, D, G, J -> positions 1, 4, 7, 10 -> next is 13 = M.',
        'Reverse Alphabet (−2): Z, X, V, T -> moving backward by 2 -> R.',
        'Mixed Alternating Letters: A, Z, B, Y, C, X -> odd: A, B, C, D | even: Z, Y, X -> next is D.',
      ],
    },
    {
      heading: 'Lesson 5.3: Coding-Decoding (5 Types) & Mathematical Patterns',
      content:
        'Decode the hidden transformation rule on the given pair before applying it to the target word. Pattern series blend multiplication, addition, and consecutive products.',
      formulas: [
        {
          label: 'Shift Coding (+k / −k)',
          formula: 'New Position = Position ± k',
          example: 'CAT → DBU (+1 each) → Apply +1 to DOG: D→E, O→P, G→H',
          result: 'EPH',
        },
        {
          label: 'Word Value (Sum of Positions)',
          formula: 'Code = Σ Alphabet Positions',
          example: 'GREEN → G(7) + R(18) + E(5) + E(5) + N(14)',
          result: '49',
        },
        {
          label: 'Consecutive Product Pattern',
          formula: 'Tₙ = n × (n + 1)',
          example: '2 (1×2), 6 (2×3), 12 (3×4), 20 (4×5), 30 (5×6) → 6 × 7',
          result: '42',
        },
        {
          label: 'Mixed Operation (×2 + 1)',
          formula: 'Next = (Previous × 2) + 1',
          example: '5 → 11 → 23 → 47 → (47 × 2) + 1 = 94 + 1',
          result: '95',
        },
      ],
      keyPoints: [
        'Backward Shift Example: BOOK -> ANNJ (−1 each letter).',
        'Opposite Pairs Quick Check: A↔Z, B↔Y, C↔X, D↔W, E↔V, F↔U, G↔T.',
      ],
    },
    {
      heading: 'Lesson 5 Solving Order, Revision Table & Last-Minute Notes',
      content:
        'Check number series in a fixed order: (1) consecutive differences, (2) increasing/decreasing differences, (3) multiplication/division, (4) squares/cubes/primes, (5) alternate positions, (6) combined two-step operations. For letter series: convert to numbers, find jump size/direction, inspect alternating threads, and watch circular Z→A wrap-arounds.',
      keyPoints: [
        'Quick Associations: Fibonacci = sum of previous 2 terms | Squares = n² | Cubes = n³ | Triangular = n(n+1)/2 | Primes = exactly 2 positive factors.',
        'Coding & Structure: Letter coding = alphabet position shifts | Reverse coding = opposite letters (sum 27) | Alternating series = 2 separate patterns.',
      ],
    },
    {
      heading: 'Arithmetic Core: Percentages, Ratios & Financial Math (Deep Dive)',
      content:
        'Quantitative questions in UGC NET reward structural shortcuts over brute-force multiplication. Treat percentages as multiplicative scale factors (a 20% increase multiplies by 6/5; reversing it requires a 1/6 = 16.67% reduction). Profit and Loss always anchor percentage gain/loss on Cost Price (CP), while Discount always anchors on Marked Price (MP).',
      formulas: [
        {
          label: 'Markup + Discount Combined Relation',
          formula: 'MP × (1 − d/100) = CP × (1 + p/100)',
          example: 'CP = ₹1,000, target profit p = 20%, discount d = 20% → MP × 0.8 = 1,200 → MP = 1,200 ÷ 0.8',
          result: 'MP = ₹1,500',
        },
        {
          label: 'Percentage Increase Reversal',
          formula: 'Drop% to restore original = [x ÷ (100 + x)] × 100',
          example: 'Price rises by 20% (×6/5) → required drop = (20 ÷ 120) × 100 = 1/6 × 100',
          result: '16.67% decrease',
          note: 'A +20% then −20% change does NOT return to 100% (it gives 96%).',
        },
      ],
      keyPoints: [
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
      heading: 'Lesson 1.1: Arguments, Premises, Conclusions & Indicator Words',
      content:
        'Logical reasoning examines whether a conclusion follows logically from given statements. An argument consists of two main parts: Premises (supporting reasons) and a Conclusion (the claim established), linked together by Inference (the reasoning step). Indicator words act as helpful clues—never absolute rules—so always check sentence meaning.',
      formulas: [
        {
          label: 'Basic Argument Structure',
          formula: 'Premise(s)  ⟶  Inference  ⟶  Conclusion',
          example: 'P1: All birds have feathers. P2: A parrot is a bird. → Therefore, a parrot has feathers.',
          result: 'Valid deductive argument',
        },
        {
          label: 'Deductive Argument Form',
          formula: 'True Premises + Valid Form  ⇒  Necessary Conclusion',
          example: 'All mammals are warm-blooded. Whales are mammals. → Whales are warm-blooded.',
          result: 'Conclusion is logically guaranteed',
        },
        {
          label: 'Inductive Argument Form',
          formula: 'Observations / Examples  ⇒  Probable Conclusion',
          example: 'The sun rose in the east every day observed → It will probably rise in the east tomorrow.',
          result: 'Probable (not guaranteed)',
        },
      ],
      keyPoints: [
        'Conclusion Indicators: Therefore | Hence | Thus | Consequently | It follows that | So.',
        'Premise Indicators: Because | Since | As | Given that | For | Assuming that.',
        'Classic Example: P1: All humans are mortal. P2: Socrates is a human. → C: Socrates is mortal.',
      ],
    },
    {
      heading: 'Lesson 1.2: Categorical Propositions (A, E, I, O) & Components',
      content:
        'A categorical proposition asserts or denies a relationship between two classes or categories. Every standard-form proposition has four parts: Quantifier + Subject (S) + Copula (connecting verb) + Predicate (P). For example, in "All students are learners": Quantifier = All, Subject = students, Copula = are, Predicate = learners.',
      formulas: [
        {
          label: 'A — Universal Affirmative',
          formula: 'All S are P   (Quantity: Universal · Quality: Affirmative)',
          example: 'All roses are flowers. → Entire rose class sits inside the flower class.',
          result: 'Type A (Universal Affirmative)',
        },
        {
          label: 'E — Universal Negative',
          formula: 'No S are P   (Quantity: Universal · Quality: Negative)',
          example: 'No cats are reptiles. → Zero overlap between cats and reptiles.',
          result: 'Type E (Universal Negative)',
        },
        {
          label: 'I — Particular Affirmative',
          formula: 'Some S are P   (Quantity: Particular · Quality: Affirmative)',
          example: 'Some students are athletes. → At least one member belongs to both classes.',
          result: 'Type I (Particular Affirmative)',
        },
        {
          label: 'O — Particular Negative',
          formula: 'Some S are not P   (Quantity: Particular · Quality: Negative)',
          example: 'Some students are not athletes. → At least one student is outside athletes.',
          result: 'Type O (Particular Negative)',
        },
      ],
      keyPoints: [
        'Memory Trick (Quantity): A & E = Universal (all/none) | I & O = Particular (some).',
        'Memory Trick (Quality): A & I = Affirmative (inclusion) | E & O = Negative (exclusion).',
      ],
    },
    {
      heading: 'Lesson 1.3: Distribution of Terms (ASEBINOP Rule)',
      content:
        'A term is distributed when the proposition makes a claim about EVERY member of that class. Mastering term distribution is essential for solving syllogisms, mood and figure, and formal fallacies accurately.',
      formulas: [
        {
          label: 'A Proposition Distribution',
          formula: 'A (All S are P)  →  Subject ONLY distributed',
          example: 'All dogs are animals → covers ALL dogs (S distributed), NOT all animals (P undistributed).',
          result: 'S: Yes  |  P: No',
        },
        {
          label: 'E Proposition Distribution',
          formula: 'E (No S are P)  →  BOTH Subject & Predicate distributed',
          example: 'No dogs are cats → excludes ALL dogs from ALL cats.',
          result: 'S: Yes  |  P: Yes',
        },
        {
          label: 'I Proposition Distribution',
          formula: 'I (Some S are P)  →  NEITHER term distributed',
          example: 'Some dogs are pets → talks about only some dogs and only some pets.',
          result: 'S: No  |  P: No',
        },
        {
          label: 'O Proposition Distribution',
          formula: 'O (Some S are not P)  →  Predicate ONLY distributed',
          example: 'Some dogs are not pets → puts those dogs outside the ENTIRE pet class.',
          result: 'S: No  |  P: Yes',
          note: 'Mnemonic: A-S, E-B, I-N, O-P (ASEBINOP).',
        },
      ],
      keyPoints: [
        'Quick Revision — Quantity: Universal = whole subject class (All/No) | Particular = at least one member (Some).',
        'Quick Revision — Quality: Affirmative = inclusion (are) | Negative = exclusion (are not / No).',
      ],
    },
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
      formulas: [
        {
          label: 'Percentage Change (Growth / Drop)',
          formula: '% Change = [(New − Old) ÷ Old] × 100',
          example: 'Sales rise from 200 to 250 → [(250 − 200) ÷ 200] × 100 = 50 ÷ 2',
          result: '+25% growth',
        },
        {
          label: 'Missing Cell from Average',
          formula: 'Missing Value = (Average × Count) − Known Sum',
          example: '4-year avg = 60 → Total = 240; 3 known years sum to 175 → 240 − 175',
          result: '65',
        },
        {
          label: 'Same-Base Ratio Shortcut',
          formula: 'Value(A) : Value(B) = %Share(A) : %Share(B)',
          example: 'Out of ₹80 Cr total, A = 18% and B = 24% → 18 : 24',
          result: '3 : 4 (no need to compute ₹ values)',
        },
      ],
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
