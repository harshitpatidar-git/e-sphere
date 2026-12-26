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
      heading: 'Lesson 1.1: Understanding the Structure of Arguments (Logic, Premises, Conclusions & Indicators)',
      content:
        'Logic is the systematic study of correct reasoning—it determines whether a conclusion follows properly from given statements. An argument is a group of statements in which one or more statements (Premises) provide evidence or support for another statement (Conclusion), connected by Inference. Classic example: Statement 1: All humans are mortal. Statement 2: Ram is a human. Conclusion: Ram is mortal. Always follow the 6-step exam method: Basic concepts → Detailed explanation → Examples → Important exam facts → MCQ practice → Revision.',
      diagrams: [
        {
          kind: 'argument-flow',
          title: 'Visual Structure of an Argument',
          premises: ['All birds have wings.', 'A pigeon is a bird.'],
          conclusion: 'A pigeon has wings.',
        },
      ],
      formulas: [
        {
          label: 'Basic Argument Structure',
          formula: 'Premise(s) [Supporting Evidence]  ⟶  Inference  ⟶  Conclusion [Derived Claim]',
          example: 'P1: All birds have wings. P2: A pigeon is a bird. → Therefore, a pigeon has wings.',
          result: 'Valid deductive argument',
          note: 'Also tested with: All birds have feathers. A parrot is a bird. → A parrot has feathers.',
          category: 'LOGIC STRUCTURE',
          accent: 'violet',
        },
        {
          label: 'Deductive Argument Form',
          formula: 'True Premises + Valid Form  ⇒  Logically Necessary Conclusion',
          example: 'All mammals are warm-blooded. A whale is a mammal. → Therefore, a whale is warm-blooded.',
          result: 'Conclusion established with certainty',
          category: 'DEDUCTION',
          accent: 'blue',
        },
        {
          label: 'Inductive Argument Form',
          formula: 'Observations / Examples  ⇒  Probable Conclusion',
          example: 'The sun has risen in the east every day observed → It will probably rise in the east tomorrow.',
          result: 'Probable (not guaranteed)',
          category: 'INDUCTION',
          accent: 'amber',
        },
        {
          label: 'Logic Check Example (Ravi)',
          formula: 'Premise 1 + Premise 2  →  Conclusion (follows "Therefore")',
          example: 'All teachers are educated. Ravi is a teacher. → Therefore, Ravi is educated.',
          result: 'Conclusion: Ravi is educated',
          category: 'WORKED CHECK',
          accent: 'emerald',
        },
      ],
      keyPoints: [
        'Premise Indicators: Because | Since | Given that | As | For | Assuming that.',
        'Conclusion Indicators: Therefore | Hence | Thus | Consequently | It follows that | So.',
        'Exam Rule: Indicator words are helpful clues, NOT absolute rules—always verify which statement supports which.',
        'Quick Glossary: Logic (study of correct reasoning) | Argument (premises supporting a conclusion) | Premise (supporting statement) | Conclusion (statement derived from premises) | Deduction (logically necessary conclusion) | Induction (probable conclusion).',
        'Units VI–X Roadmap: Unit VI Logical Reasoning | Unit VII Data Interpretation | Unit VIII ICT | Unit IX People, Development & Environment | Unit X Higher Education System.',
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
      heading: 'Lesson 2.1: What is a Proposition & 4 Components of a Categorical Proposition',
      content:
        'A proposition is a declarative sentence that expresses something that can be either true or false. A categorical proposition expresses a relationship between two classes or categories—telling whether one class is included in, excluded from, or partially related to another. Every standard-form categorical proposition has four ordered components: Quantifier, Subject term (S), Copula, and Predicate term (P).',
      accent: 'teal',
      diagrams: [
        {
          kind: 'proposition-anatomy',
          title: 'Four Components of a Standard Categorical Proposition',
          quantifier: 'All',
          subject: 'students',
          copula: 'are',
          predicate: 'intelligent',
        },
      ],
      tables: [
        {
          caption: 'Propositions vs. Non-Propositions',
          headers: ['Sentence', 'Classification', 'Why?'],
          rows: [
            ['All students are intelligent.', 'Proposition', 'Declarative — can be evaluated as true or false'],
            ['No birds are mammals.', 'Proposition', 'Asserts exclusion between two classes'],
            ['Some teachers are researchers.', 'Proposition', 'Asserts partial inclusion'],
            ['Some politicians are not honest.', 'Proposition', 'Asserts partial exclusion'],
            ['Please sit down.', 'Not a Proposition', 'Command / imperative (neither true nor false)'],
            ['What is your name?', 'Not a Proposition', 'Question / interrogative'],
            ['How beautiful!', 'Not a Proposition', 'Exclamation (expresses emotion, not truth)'],
          ],
          highlightCol: 1,
        },
      ],
      keyPoints: [
        'Quantifier: indicates quantity (All, No, Some).',
        'Subject term (S): the class being discussed.',
        'Copula: connecting verb expressing quality (are / are not).',
        'Predicate term (P): the class or property attributed to the subject.',
      ],
    },
    {
      heading: 'Lesson 2.2: Four Types of Categorical Propositions (A, E, I, O) with Venn Diagrams',
      content:
        'Categorical propositions are classified into four standard types—A, E, I, and O—based on Quantity (Universal or Particular) and Quality (Affirmative or Negative). In standard Venn diagrams, shading marks an EMPTY region (no members exist) and an × marker shows AT LEAST ONE member exists inside that region.',
      accent: 'violet',
      diagrams: [
        {
          kind: 'aeio-venn-grid',
          title: 'Venn Diagrams — All 4 Standard Propositions (A, E, I, O)',
        },
      ],
      tables: [
        {
          caption: 'Important Comparison Table (A, E, I, O)',
          headers: ['Type', 'Quantity', 'Quality', 'Standard Form', 'Classic Examples'],
          rows: [
            ['A', 'Universal', 'Affirmative', 'All S are P', 'All humans are mortal; All roses are flowers; All teachers are educated'],
            ['E', 'Universal', 'Negative', 'No S are P', 'No cats are dogs; No squares are circles; No birds are mammals'],
            ['I', 'Particular', 'Affirmative', 'Some S are P', 'Some students are intelligent; Some teachers are writers; Some birds are swimmers'],
            ['O', 'Particular', 'Negative', 'Some S are not P', 'Some students are not intelligent; Some birds are not flyers; Some politicians are not honest'],
          ],
          highlightCol: 3,
        },
      ],
      formulas: [
        {
          label: 'A — Universal Affirmative',
          formula: 'All S are P   (S ∩ P̄ = ∅)',
          example: 'All humans are mortal. All roses are flowers.',
          result: 'Entire S class sits inside P',
          category: 'TYPE A',
          accent: 'blue',
        },
        {
          label: 'E — Universal Negative',
          formula: 'No S are P   (S ∩ P = ∅)',
          example: 'No cats are dogs. No squares are circles.',
          result: 'S and P share zero members',
          category: 'TYPE E',
          accent: 'rose',
        },
        {
          label: 'I — Particular Affirmative',
          formula: 'Some S are P   (S ∩ P ≠ ∅)',
          example: 'Some students are intelligent. Some birds are swimmers.',
          result: 'At least one S belongs to P',
          category: 'TYPE I',
          accent: 'emerald',
        },
        {
          label: 'O — Particular Negative',
          formula: 'Some S are not P   (S ∩ P̄ ≠ ∅)',
          example: 'Some birds are not flyers. Some politicians are not honest.',
          result: 'At least one S is outside P',
          category: 'TYPE O',
          accent: 'amber',
        },
      ],
      keyPoints: [
        'Memory Trick (Quantity): A and E = Universal (All / No) | I and O = Particular (Some).',
        'Memory Trick (Quality): A and I = Affirmative (inclusion) | E and O = Negative (exclusion).',
      ],
    },
    {
      heading: 'Lesson 2.3: Distribution of Terms (ASEBINOP Rule) & Visual Breakdown',
      content:
        'Distribution means whether a proposition refers to ALL members of a class represented by a term. A term is distributed when the statement covers the entire class, and undistributed when it covers only part of it. Remember the golden rule: Universal propositions distribute the Subject; Negative propositions distribute the Predicate.',
      accent: 'emerald',
      tables: [
        {
          caption: 'Distribution of Terms Across A, E, I, O (ASEBINOP)',
          headers: ['Proposition', 'Subject (S)', 'Predicate (P)', 'Worked Example'],
          rows: [
            ['A – All S are P', 'Distributed', 'Undistributed', 'All dogs are animals (all dogs covered, not all animals)'],
            ['E – No S are P', 'Distributed', 'Distributed', 'No dogs are cats (excludes all dogs from all cats)'],
            ['I – Some S are P', 'Undistributed', 'Undistributed', 'Some dogs are pets (only some dogs and some pets)'],
            ['O – Some S are not P', 'Undistributed', 'Distributed', 'Some dogs are not pets (excluded from all pets)'],
          ],
        },
      ],
      diagrams: [
        {
          kind: 'bar-chart',
          title: 'How Many Terms Each Proposition Distributes',
          subtitle: 'Out of 2 terms (Subject and Predicate) — mnemonic: A-S, E-B, I-N, O-P',
          unit: 'term(s)',
          bars: [
            { label: 'A (All S are P) — Subject only', value: 1, color: 'blue' },
            { label: 'E (No S are P) — Both S & P', value: 2, color: 'rose' },
            { label: 'I (Some S are P) — Neither', value: 0, color: 'emerald' },
            { label: 'O (Some S are not P) — Predicate only', value: 1, color: 'amber' },
          ],
        },
      ],
      keyPoints: [
        'Memory Trick (ASEBINOP): A = Subject only | E = Both terms | I = Neither term | O = Predicate only.',
        'Golden Rule: Universal (A, E) distributes Subject (S) | Negative (E, O) distributes Predicate (P).',
      ],
    },
    {
      heading: 'Lesson 2.4: Conversion of Categorical Propositions & Boolean Rule',
      content:
        'Conversion means interchanging the Subject (S) and Predicate (P) terms while maintaining a valid equivalent proposition. E and I convert simply and directly; A converts only by limitation (assuming existence); O has NO valid conversion.',
      accent: 'amber',
      tables: [
        {
          caption: 'Valid Conversions of Categorical Propositions',
          headers: ['Type', 'Original Form', 'Valid Conversion', 'Rule & Example'],
          rows: [
            ['E', 'No S are P', 'No P are S', 'Simple conversion — No cats are dogs → No dogs are cats'],
            ['I', 'Some S are P', 'Some P are S', 'Simple conversion — Some writers are teachers → Some teachers are writers'],
            ['A', 'All S are P', 'Some P are S', 'By limitation ONLY (requires existence assumption)'],
            ['O', 'Some S are not P', 'No valid conversion', 'Cannot safely interchange S and P'],
          ],
          highlightCol: 2,
        },
      ],
      formulas: [
        {
          label: 'Simple Conversion (E & I)',
          formula: 'No S are P  ⇔  No P are S   |   Some S are P  ⇔  Some P are S',
          example: 'No cats are dogs. → Valid converse: No dogs are cats.',
          result: 'Logically equivalent',
          category: 'CONVERSION',
          accent: 'teal',
        },
        {
          label: 'Conversion Trap (O Proposition)',
          formula: 'Some S are not P  ⇏  Some P are not S',
          example: 'Some animals are not dogs (True) ≠ Some dogs are not animals (False).',
          result: 'Invalid — NO valid conversion for O',
          note: 'In modern Boolean logic, conversion by limitation of A (All S are P → Some P are S) is also invalid without assuming S is non-empty.',
          category: 'EXAM TRAP',
          accent: 'rose',
        },
      ],
      keyPoints: [
        '5-Point Quick Revision: A = All S are P | E = No S are P | I = Some S are P | O = Some S are not P | Distribution = A(S), E(S & P), I(Neither), O(P).',
      ],
    },
    {
      heading: 'Lesson 2.5: Classical Square of Opposition (Visual Truth Diagram)',
      content:
        'The Classical Square of Opposition maps the logical truth-value relationships among A, E, I, and O propositions that share the same Subject and Predicate. Use the diagonal and side rules below to solve UGC NET true/false deduction questions in seconds.',
      accent: 'violet',
      diagrams: [
        {
          kind: 'square-of-opposition',
          title: 'Classical Square of Opposition — Instant Reference Chart',
        },
      ],
      keyPoints: [
        'Contradictories (A↔O, E↔I): strictly opposite truth values (one True ⇒ other False).',
        'Contraries (A↔E): cannot both be True, CAN both be False.',
        'Subcontraries (I↔O): cannot both be False, CAN both be True.',
        'Subalternation (A→I, E→O): Truth flows DOWN (Universal True ⇒ Particular True); Falsity flows UP (Particular False ⇒ Universal False).',
      ],
    },
    {
      heading: 'Lesson 3.1: What is a Syllogism & the Three Terms (Major, Minor, Middle)',
      content:
        'A categorical syllogism is a deductive argument consisting of exactly three propositions (Major premise, Minor premise, and Conclusion) and exactly three terms: Major term (P — predicate of the conclusion), Minor term (S — subject of the conclusion), and Middle term (M — appears in both premises, never in the conclusion). Always start by identifying the conclusion S–P!',
      accent: 'blue',
      diagrams: [
        {
          kind: 'argument-flow',
          title: 'Structure of a Categorical Syllogism',
          premises: ['Major Premise: All humans are mortal.', 'Minor Premise: All Greeks are humans.'],
          conclusion: 'All Greeks are mortal.',
        },
      ],
      tables: [
        {
          caption: 'Three Terms & Premises of a Syllogism (Example: All humans are mortal / All Indians are humans → All Indians are mortal)',
          headers: ['Component', 'Symbol / Position', 'Example Value', 'Key Rule'],
          rows: [
            ['Major Term', 'P (Predicate of Conclusion)', 'Mortal', 'Found in Major Premise & Conclusion'],
            ['Minor Term', 'S (Subject of Conclusion)', 'Indians', 'Found in Minor Premise & Conclusion'],
            ['Middle Term', 'M (Links both Premises)', 'Humans', 'Appears in BOTH premises, NEVER in conclusion'],
            ['Major Premise', 'P & M', 'All humans are mortal.', 'Contains the major term (P)'],
            ['Minor Premise', 'S & M', 'All Indians are humans.', 'Contains the minor term (S)'],
            ['Conclusion', 'Always S – P', 'All Indians are mortal.', 'Connects Minor (S) to Major (P)'],
          ],
          highlightCol: 1,
        },
      ],
      formulas: [
        {
          label: 'Easy Identification Trick (S – P – M)',
          formula: 'Conclusion = S – P   |   Remaining Term = M (Middle)',
          example: 'All humans are mortal. All Indians are humans. → Therefore, all Indians (S) are mortal (P).',
          result: 'S = Indians  ·  P = Mortal  ·  M = Humans',
          category: 'QUICK TRICK',
          accent: 'emerald',
        },
      ],
    },
    {
      heading: 'Lesson 3.2: Mood & the Four Figures of Categorical Syllogisms',
      content:
        'Mood is the 3-letter arrangement of proposition types (A, E, I, O) from Major Premise → Minor Premise → Conclusion (e.g., AAA, EIO)—it tells you quantity and quality, NOT middle-term position. Figure refers strictly to the position of the Middle Term (M) inside the Major and Minor premises. There are exactly 4 Figures.',
      accent: 'violet',
      diagrams: [
        {
          kind: 'syllogism-figures',
          title: 'Visual Map — Four Figures of Categorical Syllogisms',
        },
      ],
      tables: [
        {
          caption: 'Summary of the Four Figures (Memorise for UGC NET)',
          headers: ['Figure', 'Major Premise', 'Minor Premise', 'Position of Middle Term (M)'],
          rows: [
            ['Figure 1', 'M – P', 'S – M', 'Subject, then Predicate (\\ diagonal)'],
            ['Figure 2', 'P – M', 'S – M', 'Predicate, then Predicate (right |)'],
            ['Figure 3', 'M – P', 'M – S', 'Subject, then Subject (left |)'],
            ['Figure 4', 'P – M', 'M – S', 'Predicate, then Subject (/ diagonal)'],
          ],
          highlightCol: 1,
        },
      ],
      formulas: [
        {
          label: 'Mood AAA Notation',
          formula: 'Major (A): All M are P  |  Minor (A): All S are M  |  Conclusion (A): All S are P',
          example: 'All humans are mortal (A). All Indians are humans (A). → All Indians are mortal (A).',
          result: 'Mood: AAA  ·  Figure: 1 (Barbara)',
          category: 'MOOD NOTATION',
          accent: 'blue',
        },
        {
          label: 'Mood EIO Notation',
          formula: 'Major (E): No M are P  |  Minor (I): Some S are M  |  Conclusion (O): Some S are not P',
          example: 'Valid in ALL four figures: Ferio (1), Festino (2), Ferison (3), Fresison (4).',
          result: 'Mood: EIO (valid in Figs 1–4)',
          category: 'HIGH YIELD',
          accent: 'violet',
        },
      ],
    },
    {
      heading: 'Lesson 3.3: Combination of Mood & Figure — 19 Traditional Valid Forms',
      content:
        'Combining Mood (3 letters) with Figure (1–4) creates a unique syllogistic form (e.g., AAA–1 = Barbara). Traditionally, there are 19 valid moods across the 4 figures. Under modern Boolean logic, forms requiring existential assumptions (such as Darapti, Felapton, Bramantip, and Fesapo) are not valid without assuming classes are non-empty.',
      accent: 'teal',
      diagrams: [
        {
          kind: 'bar-chart',
          title: 'Traditional Valid Moods per Figure (Total = 19)',
          subtitle: 'Figure 3 holds the most traditional valid moods (6), followed by Figure 4 (5)',
          unit: 'moods',
          bars: [
            { label: 'Figure 1 (Barbara, Celarent, Darii, Ferio)', value: 4, color: 'blue' },
            { label: 'Figure 2 (Cesare, Camestres, Festino, Baroco)', value: 4, color: 'teal' },
            { label: 'Figure 3 (Darapti, Disamis, Datisi, Felapton, Bocardo, Ferison)', value: 6, color: 'violet' },
            { label: 'Figure 4 (Bramantip, Camenes, Dimaris, Fesapo, Fresison)', value: 5, color: 'amber' },
          ],
        },
      ],
      tables: [
        {
          caption: 'All 19 Traditional Valid Syllogistic Moods',
          headers: ['Figure', 'Valid Moods (Traditional Names)'],
          rows: [
            ['Figure 1 (4)', 'AAA – Barbara  |  EAE – Celarent  |  AII – Darii  |  EIO – Ferio'],
            ['Figure 2 (4)', 'EAE – Cesare  |  AEE – Camestres  |  EIO – Festino  |  AOO – Baroco'],
            ['Figure 3 (6)', 'AAI – Darapti*  |  IAI – Disamis  |  AII – Datisi  |  EAO – Felapton*  |  OAO – Bocardo  |  EIO – Ferison'],
            ['Figure 4 (5)', 'AAI – Bramantip*  |  AEE – Camenes  |  IAI – Dimaris  |  EAO – Fesapo*  |  EIO – Fresison'],
          ],
          highlightCol: 1,
        },
      ],
      keyPoints: [
        'Exam Note: *Starred forms require existential assumptions under modern Boolean interpretation.',
        'Instant Anchor: Remember Figure 1’s big four — Barbara (AAA), Celarent (EAE), Darii (AII), Ferio (EIO).',
      ],
    },
    {
      heading: 'Lesson 3.4: 8 Conditions for Validity & Undistributed Middle Fallacy',
      content:
        'A valid categorical syllogism must satisfy all 8 traditional structural rules. Violating even a single rule creates a formal fallacy—most commonly Undistributed Middle, Illicit Major, Illicit Minor, or Exclusive Premises.',
      accent: 'rose',
      formulas: [
        {
          label: 'Invalid Syllogism — Undistributed Middle',
          formula: 'All P are M (A)  +  All S are M (A)  ⇏  All S are P',
          example: 'All dogs are animals. All cats are animals. → Therefore, all cats are dogs.',
          result: 'INVALID — Fallacy of Undistributed Middle',
          note: 'In both A propositions, the predicate "animals" (M) is undistributed.',
          category: 'FORMAL FALLACY',
          accent: 'rose',
        },
      ],
      keyPoints: [
        'Rule 1: Must contain EXACTLY three terms (avoid Fallacy of Four Terms).',
        'Rule 2: The Middle Term (M) must be distributed AT LEAST ONCE (else Undistributed Middle).',
        'Rule 3: No term may be distributed in the conclusion unless distributed in its premise (else Illicit Major / Illicit Minor).',
        'Rule 4: Two negative premises cannot yield a valid conclusion (else Exclusive Premises).',
        'Rule 5: If one premise is negative, the conclusion MUST be negative.',
        'Rule 6: Two affirmative premises cannot yield a negative conclusion.',
        'Rule 7: Two particular premises cannot yield a valid conclusion.',
        'Rule 8: If one premise is particular, the conclusion MUST be particular.',
      ],
    },
    {
      heading: 'Lesson 3.5: Solved Exam Examples & Chapter 3 Final Revision Sheet',
      content:
        'Follow this 3-step UGC NET exam method on every question: (1) Find conclusion S–P to label Major (P), Minor (S), and Middle (M); (2) Write proposition letters (A, E, I, O) to get Mood; (3) Locate M in Major & Minor premises to get Figure.',
      accent: 'emerald',
      formulas: [
        {
          label: 'Solved Example 1 (Celarent)',
          formula: 'No reptiles are mammals (E)  ·  All snakes are reptiles (A)  →  No snakes are mammals (E)',
          example: 'S = Snakes, P = Mammals, M = Reptiles → Major: M–P (E), Minor: S–M (A), Conclusion: S–P (E).',
          result: 'EAE – Figure 1 (Celarent)',
          category: 'SOLVED PYQ',
          accent: 'blue',
        },
        {
          label: 'Solved Example 2 (Darii)',
          formula: 'All poets are creative (A)  ·  Some teachers are poets (I)  →  Some teachers are creative (I)',
          example: 'S = Teachers, P = Creative, M = Poets → Major: M–P (A), Minor: S–M (I), Conclusion: S–P (I).',
          result: 'AII – Figure 1 (Darii)',
          category: 'SOLVED PYQ',
          accent: 'emerald',
        },
      ],
      tables: [
        {
          caption: 'Chapter 3 Final Revision Sheet (Quick Recall)',
          headers: ['Concept', 'Remember'],
          rows: [
            ['Syllogism', '2 premises + 1 conclusion (3 propositions, 3 terms)'],
            ['Major term (P)', 'Predicate of the conclusion'],
            ['Minor term (S)', 'Subject of the conclusion'],
            ['Middle term (M)', 'Present in both premises, absent from conclusion'],
            ['Mood', '3-letter A, E, I, O combination (Major → Minor → Conclusion)'],
            ['Figure', 'Position of middle term (M) in the two premises'],
            ['Number of figures', '4 Figures (Fig 1: M–P/S–M, Fig 2: P–M/S–M, Fig 3: M–P/M–S, Fig 4: P–M/M–S)'],
            ['Traditional valid moods', '19 total (4 + 4 + 6 + 5)'],
            ['AAA–1 / EAE–1 / AII–1 / EIO–1', 'Barbara / Celarent / Darii / Ferio'],
          ],
          highlightCol: 1,
        },
      ],
    },
    {
      heading: 'Lesson 4.1: What is a Fallacy & Taxonomy Map (Formal vs. Informal)',
      accent: 'rose',
      content:
        'A fallacy is an error or mistake in reasoning that makes an argument logically defective or misleading. A fallacious argument may sound convincing on the surface, yet its conclusion does not properly follow from its premises. Fallacies are broadly divided into two families: Formal Fallacies (errors in logical structure or form) and Informal Fallacies (errors arising from language, relevance, weak evidence, or hidden assumptions).',
      diagrams: [
        {
          kind: 'argument-flow',
          title: 'Introductory Fallacy Example (Affirming the Consequent)',
          premises: ['All doctors are educated.', 'Ravi is educated.'],
          conclusion: 'Therefore, Ravi must be a doctor. (INVALID — many educated people are not doctors)',
        },
        {
          kind: 'concept-tree',
          title: 'Complete Taxonomy of Fallacies (UGC NET Paper 1)',
          root: 'Fallacies (Errors in Reasoning)',
          branches: [
            {
              label: 'Formal Fallacies',
              subtitle: 'Errors in structure / form',
              accent: 'rose',
              items: [
                'Undistributed Middle',
                'Illicit Major',
                'Illicit Minor',
                'Four Terms (Quaternio Terminorum)',
                'Affirming the Consequent',
                'Denying the Antecedent',
              ],
            },
            {
              label: 'Informal — Relevance',
              subtitle: 'Irrelevant premises',
              accent: 'amber',
              items: [
                'Ad Hominem',
                'Ad Populum',
                'Ad Baculum',
                'Ad Misericordiam',
                'Ad Verecundiam',
                'Red Herring',
                'Straw Man',
              ],
            },
            {
              label: 'Informal — Weak Induction',
              subtitle: 'Weak evidence / causal leap',
              accent: 'blue',
              items: [
                'Hasty Generalisation',
                'False Cause (Post Hoc)',
                'Slippery Slope',
                'Weak Analogy',
              ],
            },
            {
              label: 'Informal — Presumption',
              subtitle: 'Unproven hidden assumptions',
              accent: 'violet',
              items: [
                'Begging the Question',
                'Complex Question',
                'False Dilemma',
              ],
            },
            {
              label: 'Informal — Ambiguity',
              subtitle: 'Shifts in meaning / grammar',
              accent: 'teal',
              items: [
                'Equivocation',
                'Amphiboly',
                'Composition',
                'Division',
              ],
            },
          ],
        },
      ],
      keyPoints: [
        'Formal Fallacy = broken logical skeleton (even if every premise happens to be true, the conclusion does not follow).',
        'Informal Fallacy = defective content, emotion, ambiguity, false assumption, or insufficient evidence.',
        'Classic Exam Shortcut: If the error can be spotted using only symbols (A, E, I, O, S, P, M, or If P → Q), it is FORMAL.',
      ],
    },
    {
      heading: 'Lesson 4.2: Part A — Formal Fallacies (6 Structural Errors)',
      accent: 'blue',
      content:
        'Formal fallacies violate the structural rules of categorical syllogisms or conditional (hypothetical) arguments. Master all six forms below so you can instantly recognize invalid structures in UGC NET exams.',
      formulas: [
        {
          label: 'Undistributed Middle',
          formula: 'All dogs are animals.  ·  All cats are animals.  →  All cats are dogs.',
          example: 'M = Animals is the predicate of two A-propositions, so M is undistributed in both premises.',
          result: 'Invalid — M never links S and P',
          category: 'SYLLOGISTIC',
          accent: 'rose',
        },
        {
          label: 'Illicit Major',
          formula: 'All cats are animals.  ·  No dogs are cats.  →  No dogs are animals.',
          example: 'Major term P = Animals is distributed in the E-conclusion (No dogs are animals) but undistributed in the A-premise.',
          result: 'Invalid — Major term over-extended',
          category: 'SYLLOGISTIC',
          accent: 'rose',
        },
        {
          label: 'Illicit Minor',
          formula: 'All dogs are animals.  ·  All dogs are mammals.  →  All mammals are animals.',
          example: 'Minor term S = Mammals is distributed in the A-conclusion (All mammals...) but undistributed in the minor premise.',
          result: 'Invalid — Minor term over-extended',
          category: 'SYLLOGISTIC',
          accent: 'rose',
        },
        {
          label: 'Four Terms (Quaternio Terminorum)',
          formula: 'All banks lend money.  ·  The river edge is a bank.  →  The river edge lends money.',
          example: '"Bank" shifts meaning between financial institution and riverbank, creating 4 terms instead of 3.',
          result: 'Invalid — Syllogism allows exactly 3 terms',
          category: 'SYLLOGISTIC',
          accent: 'amber',
        },
      ],
      tables: [
        {
          caption: 'Invalid Conditional Reasoning Forms (Hypothetical Syllogism Traps)',
          headers: ['Fallacy Name', 'Logical Form', 'Exam Example', 'Why Invalid?'],
          rows: [
            [
              'Affirming the Consequent',
              'If P → Q; Q; ∴ P',
              'If it rains, the road is wet. The road is wet. Therefore, it rained.',
              'The road could be wet from a sprinkler or burst pipe (other causes of Q).',
            ],
            [
              'Denying the Antecedent',
              'If P → Q; ¬P; ∴ ¬Q',
              'If Ravi is a professor, he is educated. Ravi is not a professor. Therefore, he is not educated.',
              'Non-professors can still be educated (¬P does not force ¬Q).',
            ],
          ],
          highlightCol: 1,
        },
      ],
      keyPoints: [
        'Valid conditional counterparts (NOT fallacies): Modus Ponens (If P → Q; P; ∴ Q) and Modus Tollens (If P → Q; ¬Q; ∴ ¬P).',
        'Remember: "Four Terms" can behave like Equivocation in a syllogism because one word disguises two distinct classes.',
      ],
    },
    {
      heading: 'Lesson 4.3: Part B — Fallacies of Relevance (7 Types)',
      accent: 'amber',
      content:
        'Fallacies of relevance happen when the premises appeal to emotions, personal attacks, authority, threats, or distractions rather than logically relevant evidence supporting the conclusion.',
      tables: [
        {
          caption: 'Fallacies of Relevance — Latin Names, Meanings & Examples',
          headers: ['Fallacy', 'Latin / Alternate Name', 'Core Error', 'Classic Example'],
          rows: [
            [
              'Ad Hominem',
              'Against the person',
              'Attacking the speaker’s character or background instead of their argument.',
              '"Do not believe his economic policy; he was suspended in college."',
            ],
            [
              'Ad Populum',
              'Appeal to the people / Bandwagon',
              'Claiming something is true solely because many people believe or buy it.',
              '"Everyone buys this phone, so it must be the best phone."',
            ],
            [
              'Ad Baculum',
              'Appeal to force / stick',
              'Using threats, intimidation, or fear instead of logical proof.',
              '"Agree with my proposal or you will lose your job."',
            ],
            [
              'Ad Misericordiam',
              'Appeal to pity',
              'Seeking acceptance through sympathy or hardship rather than evidence.',
              '"Please pass me in the exam; my family will be heartbroken if I fail."',
            ],
            [
              'Ad Verecundiam',
              'Appeal to unqualified authority',
              'Citing a famous person or authority outside their area of expertise.',
              '"A film actor recommends this medicine, so it must cure the disease."',
            ],
            [
              'Red Herring',
              'Diversionary tactic',
              'Introducing an irrelevant topic to divert attention from the real issue.',
              'Asked about exam leaks, a leader switches to talking about new stadium construction.',
            ],
            [
              'Straw Man',
              'Distorting the opponent',
              'Misrepresenting or exaggerating an opponent’s view to attack it easily.',
              'A: "We should reduce plastic waste." B: "So you want to shut down all factories overnight!"',
            ],
          ],
          highlightCol: 0,
        },
      ],
      keyPoints: [
        'Important distinction: Citing a qualified expert INSIDE their own field (e.g., a cardiologist on heart health) is valid expert testimony — NOT Ad Verecundiam.',
        'Red Herring vs. Straw Man: Red Herring changes the subject completely; Straw Man stays on the topic but twists the opponent’s claim into an absurd version.',
      ],
    },
    {
      heading: 'Lesson 4.4: Fallacies of Weak Induction & Presumption (7 Types)',
      accent: 'violet',
      content:
        'Weak induction fallacies draw conclusions from evidence that is too thin, coincidental, extreme, or mismatched. Fallacies of presumption sneak an unproven, controversial, or circular assumption directly into the argument or question.',
      tables: [
        {
          caption: 'Weak Induction & Presumption Fallacies at a Glance',
          headers: ['Group', 'Fallacy', 'What Goes Wrong', 'Example'],
          rows: [
            [
              'Weak Induction',
              'Hasty Generalisation',
              'Drawing a sweeping conclusion from a very small or unrepresentative sample.',
              '"I met two rude tourists from that city, so everyone there must be rude."',
            ],
            [
              'Weak Induction',
              'False Cause (Post Hoc)',
              'Assuming event A caused event B simply because A happened before B (post hoc ergo propter hoc).',
              '"I wore my blue shirt and passed the test, so my blue shirt made me pass."',
            ],
            [
              'Weak Induction',
              'Slippery Slope',
              'Claiming one small step will inevitably trigger a chain of extreme disasters.',
              '"If students use calculators in class, soon nobody will know math and society will collapse."',
            ],
            [
              'Weak Induction',
              'Weak Analogy',
              'Comparing two things that are not meaningfully similar in the relevant respect.',
              '"Schools are like factories; both should maximize output per hour with identical parts."',
            ],
            [
              'Presumption',
              'Begging the Question',
              'Circular reasoning (Petitio Principii) — assuming the conclusion inside the premise.',
              '"Honest people always tell the truth because people who never lie are honest."',
            ],
            [
              'Presumption',
              'Complex Question',
              'Asking a loaded question that presupposes an unproven fact.',
              '"Have you stopped cheating in exams?" (Assumes you were cheating before.)',
            ],
            [
              'Presumption',
              'False Dilemma',
              'Presenting only two extreme options when reasonable alternatives exist (Either–Or).',
              '"Either you agree with this rule or you are against quality education."',
            ],
          ],
          highlightCol: 1,
        },
      ],
      formulas: [
        {
          label: 'Post Hoc Memory Trigger',
          formula: 'Correlation / Sequence (A before B)  ≠  Causation (A caused B)',
          example: 'Superstitions, lucky charms, and rooster-crowing-before-sunrise arguments are False Cause.',
          result: 'Post Hoc Ergo Propter Hoc',
          category: 'WEAK INDUCTION',
          accent: 'blue',
        },
        {
          label: 'Begging the Question Test',
          formula: 'Premise restates Conclusion in different words',
          example: 'Conclusion is smuggled in as its own justification — a logical loop.',
          result: 'Petitio Principii (Circular)',
          category: 'PRESUMPTION',
          accent: 'violet',
        },
      ],
    },
    {
      heading: 'Lesson 4.5: Fallacies of Ambiguity (4 Language & Part–Whole Errors)',
      accent: 'teal',
      content:
        'Fallacies of ambiguity happen when an argument exploits unclear wording, double meanings, awkward grammar, or improper shifts between the properties of parts and the properties of a whole.',
      tables: [
        {
          caption: 'The 4 Fallacies of Ambiguity (with Opposite Pair: Composition vs. Division)',
          headers: ['Fallacy', 'Source of Confusion', 'Classic Exam Example', 'Quick Cue'],
          rows: [
            [
              'Equivocation',
              'Same word used with two different meanings in one argument.',
              '"A feather is light. What is light cannot be dark. Therefore, a feather cannot be dark."',
              'Word meaning shifts ("light" weight vs. "light" color)',
            ],
            [
              'Amphiboly',
              'Ambiguous sentence structure or grammar (not a single word).',
              '"The teacher saw the student with a telescope." (Who held the telescope?)',
              'Grammar / phrasing ambiguity',
            ],
            [
              'Composition',
              'Assuming what is true of each PART must be true of the WHOLE.',
              '"Every player on this team is excellent, so the team must be excellent."',
              'PART → WHOLE ↑',
            ],
            [
              'Division',
              'Assuming what is true of the WHOLE must be true of each PART.',
              '"India is a powerful nation, so every Indian citizen is powerful."',
              'WHOLE → PART ↓',
            ],
          ],
          highlightCol: 0,
        },
      ],
      formulas: [
        {
          label: 'Composition vs. Division Rule',
          formula: 'Composition: Part → Whole (↑)   |   Division: Whole → Part (↓)',
          example: 'Each brick is light ≠ the wall is light (Composition). The library is rich ≠ every single book is expensive (Division).',
          result: 'Direction decides the fallacy',
          category: 'EXAM TRAP',
          accent: 'teal',
        },
        {
          label: 'Equivocation vs. Amphiboly',
          formula: 'Equivocation = 1 word, 2 meanings   |   Amphiboly = 1 sentence, 2 structures',
          example: '"Bank" (money vs. river) is Equivocation; "Visiting relatives can be boring" is Amphiboly.',
          result: 'Word vs. Grammar',
          category: 'EXAM TRAP',
          accent: 'emerald',
        },
      ],
    },
    {
      heading: 'Lesson 4.6: Complete Fallacy Revision Table, Exam Pairs & Unit VI Progress',
      accent: 'emerald',
      content:
        'Use this master chart and 19-row matching table for rapid pre-exam revision. UGC NET frequently tests match-the-following questions and close-pair distinctions between fallacies.',
      diagrams: [
        {
          kind: 'bar-chart',
          title: 'Fallacies Covered in Chapter 4 by Category',
          subtitle: '24 total named fallacy types (6 Formal + 18 Informal)',
          unit: ' types',
          bars: [
            { label: 'Formal', value: 6, color: 'rose' },
            { label: 'Relevance', value: 7, color: 'amber' },
            { label: 'Weak Ind.', value: 4, color: 'blue' },
            { label: 'Presumption', value: 3, color: 'violet' },
            { label: 'Ambiguity', value: 4, color: 'teal' },
          ],
        },
      ],
      tables: [
        {
          caption: 'Master Matching Table — 19 High-Yield Fallacies (UGC NET Revision)',
          headers: ['#', 'Fallacy', 'Key Identifier / Trigger Phrase'],
          rows: [
            ['1', 'Ad Hominem', 'Attacks the person instead of the argument'],
            ['2', 'Ad Populum', 'Appeals to popularity / majority ("everyone does it")'],
            ['3', 'Ad Baculum', 'Appeals to threat, force, or fear'],
            ['4', 'Ad Misericordiam', 'Appeals to pity or sympathy'],
            ['5', 'Ad Verecundiam', 'Appeals to inappropriate / unqualified authority'],
            ['6', 'Red Herring', 'Changes the subject to an irrelevant distraction'],
            ['7', 'Straw Man', 'Distorts or exaggerates the opponent’s argument'],
            ['8', 'Hasty Generalisation', 'Broad conclusion from too small a sample'],
            ['9', 'False Cause (Post Hoc)', 'Assumes sequence ("before") proves causation'],
            ['10', 'Slippery Slope', 'Predicts an extreme chain reaction without proof'],
            ['11', 'Weak Analogy', 'Poor or irrelevant comparison between two things'],
            ['12', 'Begging the Question', 'Circular reasoning (conclusion assumed in premise)'],
            ['13', 'Complex Question', 'Loaded question containing an unproven assumption'],
            ['14', 'False Dilemma', 'Only two extreme options presented ("either–or")'],
            ['15', 'Equivocation', 'One word used with two different meanings'],
            ['16', 'Amphiboly', 'Ambiguous grammar or sentence construction'],
            ['17', 'Composition', 'Transfers property from PARTS → WHOLE'],
            ['18', 'Division', 'Transfers property from WHOLE → PARTS'],
            ['19', 'Undistributed Middle / Illicit Major / Illicit Minor', 'Formal syllogistic distribution rule violations'],
          ],
          highlightCol: 1,
        },
        {
          caption: '6 Frequently Confused Exam Pairs',
          headers: ['Pair', 'First Fallacy', 'Second Fallacy'],
          rows: [
            ['Formal vs. Informal', 'Error in logical structure / form', 'Error in language, relevance, evidence, or assumption'],
            ['Red Herring vs. Straw Man', 'Changes the topic completely', 'Twists the opponent’s actual claim'],
            ['Composition vs. Division', 'Part → Whole', 'Whole → Part'],
            ['Equivocation vs. Amphiboly', 'Single word ambiguity', 'Sentence grammar ambiguity'],
            ['Hasty Gen. vs. False Cause', 'Too small a sample', 'Timing confused with cause'],
            ['Affirm. Conseq. vs. Deny. Antec.', 'If P→Q; Q ∴ P', 'If P→Q; ¬P ∴ ¬Q'],
          ],
          highlightCol: 0,
        },
      ],
      keyPoints: [
        'Unit VI Progress Checklist — Completed Chapters: 1. Structure of Arguments  ·  2. Categorical Propositions (A, E, I, O)  ·  3. Mood and Figure of Syllogisms  ·  4. Formal and Informal Fallacies.',
        'Next up in Unit VI: Classical Square of Opposition (deep drill), Venn diagram validity checks, Deductive vs. Inductive reasoning, Analogies, and Indian Logic (Pramanas & Hetvabhasa).',
      ],
    },
    {
      heading: 'Lesson 5.1: Three Main Uses of Language (Informative, Expressive & Directive)',
      accent: 'blue',
      content:
        'This chapter is important for UGC NET because questions frequently ask you to identify the purpose of a statement, distinguish types of meaning, and match terms with their definitions. Language is commonly used in three main ways depending on the speaker’s intent—not merely the sentence’s grammatical form.',
      diagrams: [
        {
          kind: 'concept-tree',
          title: 'Three Main Uses of Language',
          root: 'Uses of Language (By Speaker Purpose)',
          branches: [
            {
              label: '1. Informative Use',
              subtitle: 'Purpose: To inform',
              accent: 'blue',
              items: [
                'Gives facts or claims that can be true or false',
                'Example: “Hyderabad is the capital of Telangana.”',
                'Used in textbooks, reports, and logical premises',
              ],
            },
            {
              label: '2. Expressive Use',
              subtitle: 'Purpose: To express feelings',
              accent: 'rose',
              items: [
                'Expresses emotions, feelings, or attitudes',
                'Example: “What a wonderful day!”',
                'Not normally evaluated as true or false',
              ],
            },
            {
              label: '3. Directive Use',
              subtitle: 'Purpose: To direct action',
              accent: 'amber',
              items: [
                'Influences someone’s actions or behaviour',
                'Includes commands, requests, and instructions',
                'Example: “Please submit your assignment tomorrow.”',
              ],
            },
          ],
        },
      ],
      formulas: [
        {
          label: 'Exam Golden Rule — Function Over Grammar',
          formula: 'Identify WHAT the speaker is trying to do  ≠  Sentence’s grammatical form',
          example: '“Could you close the door?” looks like a question grammatically, yet its real purpose is a request.',
          result: 'Directive Use',
          category: 'EXAM TIP',
          accent: 'amber',
        },
      ],
      tables: [
        {
          caption: 'Quick Comparison — 3 Uses of Language',
          headers: ['Use', 'Primary Purpose', 'Can be True / False?', 'Example'],
          rows: [
            ['Informative', 'Communicate facts / claims', 'Yes', '“Hyderabad is the capital of Telangana.”'],
            ['Expressive', 'Show feelings, emotions, attitudes', 'No (expressive)', '“What a wonderful day!”'],
            ['Directive', 'Guide actions, request, command', 'No (obeyed / ignored)', '“Please submit your assignment tomorrow.”'],
          ],
          highlightCol: 1,
        },
      ],
    },
    {
      heading: 'Lesson 5.2: Emotive vs. Neutral Language',
      accent: 'rose',
      content:
        'Emotive language adds strong emotional colouring to shape a listener’s attitude, whereas neutral language conveys plain factual information without emotional charge. In logical argument analysis, spotting emotive phrasing helps prevent feelings from distracting you from the actual evidence.',
      tables: [
        {
          caption: 'Emotive Language vs. Neutral Language',
          headers: ['Emotive Language (Emotional Response)', 'Neutral Language (Objective Information)'],
          rows: [
            ['Creates an emotional response', 'Communicates information without strong emotional colouring'],
            ['“The politician made a shocking speech.”', '“The politician delivered a speech.”'],
            ['“That building is a magnificent masterpiece.”', '“That building is an architectural structure.”'],
          ],
          highlightCol: 1,
        },
      ],
      keyPoints: [
        'Important distinction: Emotive language can influence people’s attitudes and subtly prejudice judgment.',
        'When evaluating an argument for UGC NET, strip away emotive adjectives to isolate the neutral factual claim being made.',
      ],
    },
    {
      heading: 'Lesson 5.3: Denotation and Connotation (Literal vs. Associated Meaning)',
      accent: 'emerald',
      content:
        'These two concepts are frequently tested in UGC NET Paper 1. Denotation gives the literal or direct meaning of a word, while Connotation captures its associated, suggested, or emotional meaning.',
      formulas: [
        {
          label: 'Memory Trick — Denotation vs. Connotation',
          formula: 'Denotation = Dictionary meaning   |   Connotation = Associated / emotional meaning',
          example: '“Home” → Denotation: a place where someone lives.  Connotation: comfort, family, belonging, security.',
          result: 'D = Dictionary · C = Colouring',
          category: 'MEMORY TRICK',
          accent: 'emerald',
        },
      ],
      tables: [
        {
          caption: 'Denotation vs. Connotation — Classic Word Examples',
          headers: ['Word', 'Denotation (Literal Meaning)', 'Possible Connotation (Associated Meaning)'],
          rows: [
            ['Home', 'A place where someone lives', 'Comfort, family, belonging, security'],
            ['Rose', 'A type of flower', 'Love, beauty'],
            ['Snake', 'A type of reptile', 'Deception or danger'],
            ['Childlike', 'Having qualities of a child', 'Innocence (positive)'],
            ['Childish', 'Having qualities associated with an immature child', 'Immaturity (negative)'],
          ],
          highlightCol: 2,
        },
      ],
      keyPoints: [
        'Two words can share almost the same denotation yet carry opposite connotations (e.g., “childlike” = positive innocence vs. “childish” = negative immaturity).',
      ],
    },
    {
      heading: 'Lesson 5.4: Intension and Extension (Inverse Relationship)',
      accent: 'violet',
      content:
        'Intension and extension are related to meaning, though they are distinct from connotation and denotation. Intension is the set of defining attributes or qualities of a term; Extension is the collection of all actual objects or individuals to which the term applies.',
      formulas: [
        {
          label: 'Example: The Term “Triangle”',
          formula: 'Intension = defining attributes   |   Extension = all actual members',
          example: 'Intension: a closed plane figure with three straight sides and three angles.  Extension: all actual triangles of every size and shape.',
          result: 'Inverse Relationship Rule',
          category: 'DEFINITION',
          accent: 'violet',
        },
        {
          label: 'Law of Inverse Variation',
          formula: 'As Intension ↑ (more defining conditions)  ⇒  Extension ↓ (fewer members covered)',
          example: 'Living beings (broadest) → Animals (narrower) → Mammals (still narrower).',
          result: 'Intension ∝ 1 / Extension',
          category: 'CORE LAW',
          accent: 'blue',
        },
      ],
      diagrams: [
        {
          kind: 'concentric-hierarchy',
          title: 'Nested Sets — Living Beings ⊃ Animals ⊃ Mammals',
          subtitle: 'Each inner layer adds defining conditions (higher intension) and shrinks membership (lower extension).',
          layers: [
            {
              label: 'Living Beings',
              detail: 'Broad extension · Fewer defining conditions',
              accent: 'blue',
            },
            {
              label: 'Animals',
              detail: 'Narrower extension · More defining conditions',
              accent: 'teal',
            },
            {
              label: 'Mammals',
              detail: 'Still narrower extension · Most defining conditions',
              accent: 'violet',
            },
          ],
        },
        {
          kind: 'bar-chart',
          title: 'Inverse Trend Illustration (Relative Extension Breadth)',
          subtitle: 'Conceptual comparison showing shrinking extension as specificity increases',
          unit: '%',
          bars: [
            { label: 'Living Beings (low intension)', value: 100, color: 'blue' },
            { label: 'Animals (medium intension)', value: 55, color: 'teal' },
            { label: 'Mammals (high intension)', value: 18, color: 'violet' },
          ],
        },
      ],
    },
    {
      heading: 'Lesson 5.5: Ambiguity (Lexical & Structural) vs. Vagueness',
      accent: 'teal',
      content:
        'Ambiguity and vagueness are two distinct language problems in reasoning. A word or sentence is ambiguous when it has two or more distinct meanings; a word is vague when its meaning has unclear, fuzzy boundaries with no exact cutoff point.',
      diagrams: [
        {
          kind: 'concept-tree',
          title: 'Ambiguity vs. Vagueness at a Glance',
          root: 'Unclear Language in Reasoning',
          branches: [
            {
              label: 'Lexical Ambiguity',
              subtitle: '1 word · multiple meanings',
              accent: 'blue',
              items: [
                '“Bank” — financial institution vs. river side',
                '“Light” — illumination vs. not heavy',
                '“Crane” — bird vs. lifting machine',
              ],
            },
            {
              label: 'Structural Ambiguity (Amphiboly)',
              subtitle: 'Grammar allows multiple readings',
              accent: 'teal',
              items: [
                '“I saw the man with a telescope.”',
                '“Visiting relatives can be boring.”',
                '“I saw the student with binoculars.”',
              ],
            },
            {
              label: 'Vagueness',
              subtitle: 'Unclear boundary · degree uncertain',
              accent: 'amber',
              items: [
                'Tall, Rich, Young, Near, Beautiful',
                'No universally fixed height makes someone “tall”',
                'Problem of degree rather than double meaning',
              ],
            },
          ],
        },
      ],
      tables: [
        {
          caption: 'Key Difference — Ambiguity vs. Vagueness',
          headers: ['Feature', 'Ambiguity', 'Vagueness'],
          rows: [
            ['Core Issue', 'Multiple distinct meanings', 'Unclear boundaries'],
            ['Classic Example', '“Bank” (river edge / money)', '“Tall” (no exact height cutoff)'],
            ['What Shifts?', 'Meaning can change between senses', 'Degree / borderline case is uncertain'],
          ],
          highlightCol: 1,
        },
      ],
    },
    {
      heading: 'Lesson 5.6: Chapter 5 Master Distinctions Table (Exam Revision)',
      accent: 'amber',
      content:
        'Review this single-glance 9-row table before attempting the Chapter 5 assessment. Every row corresponds directly to frequent UGC NET matching and assertion-reason questions.',
      tables: [
        {
          caption: 'Important Distinctions for the Exam — Chapter 5 Quick Recall',
          headers: ['Concept', 'Meaning', 'Example'],
          rows: [
            ['Informative', 'Gives information', 'Water boils at a certain temperature under standard pressure.'],
            ['Expressive', 'Shows emotion', 'I am delighted!'],
            ['Directive', 'Seeks action', 'Close the window.'],
            ['Denotation', 'Literal meaning', 'Rose = a flower'],
            ['Connotation', 'Associated meaning', 'Rose = love'],
            ['Intension', 'Defining attributes', 'Triangle has three sides'],
            ['Extension', 'Objects covered by a term', 'All triangles'],
            ['Ambiguity', 'More than one meaning', 'Bank'],
            ['Vagueness', 'Unclear boundary', 'Tall'],
          ],
          highlightCol: 1,
        },
      ],
      keyPoints: [
        'Unit VI Progress Checklist — Completed Chapters: 1. Structure of Arguments  ·  2. Categorical Propositions (A, E, I, O)  ·  3. Mood and Figure of Syllogisms  ·  4. Formal and Informal Fallacies  ·  5. Uses of Language, Connotation & Denotation.',
      ],
    },
    {
      heading: 'Lesson 6.1: Quick Revision — Four Categorical Propositions (A, E, I, O)',
      accent: 'blue',
      content:
        'This is an important topic in UGC NET Paper 1. Questions commonly test the logical relationships between four standard categorical propositions: A, E, I, and O. Lock in the four forms before mapping them onto the Square of Opposition.',
      tables: [
        {
          caption: 'Quick Revision — The 4 Categorical Propositions',
          headers: ['Type', 'Proposition Name', 'Quick Code', 'Example'],
          rows: [
            ['A', 'Universal Affirmative', 'All', 'All students are intelligent.'],
            ['E', 'Universal Negative', 'None / No', 'No students are intelligent.'],
            ['I', 'Particular Affirmative', 'Some', 'Some students are intelligent.'],
            ['O', 'Particular Negative', 'Some … not', 'Some students are not intelligent.'],
          ],
          highlightCol: 2,
        },
      ],
      diagrams: [
        {
          kind: 'aeio-venn-grid',
          title: 'Visual Venn Reference — A, E, I, O Propositions',
        },
      ],
      keyPoints: [
        'Memory Anchor: A = All  ·  E = None  ·  I = Some  ·  O = Some … not.',
        'Top row of the Square = Universals (A, E). Bottom row of the Square = Particulars (I, O).',
      ],
    },
    {
      heading: 'Lesson 6.2: The Classical Square of Opposition (Interactive Visual Map)',
      accent: 'violet',
      content:
        'The Square of Opposition shows the four logical relationships among A, E, I, and O propositions sharing the same subject and predicate terms. A and E sit at the top; I and O sit at the bottom; diagonals connect contradictory pairs.',
      diagrams: [
        {
          kind: 'square-of-opposition',
          title: 'Classical Square of Opposition (A, E, I, O)',
        },
        {
          kind: 'concept-tree',
          title: 'Four Relationships of the Classical Square',
          root: 'Square of Opposition Relationships',
          branches: [
            {
              label: 'Contradictory',
              subtitle: 'Pairs: A–O, E–I',
              accent: 'violet',
              items: [
                'Cannot both be true AND cannot both be false',
                'Always have strictly opposite truth values',
                'Diagonal lines across the square',
              ],
            },
            {
              label: 'Contrary',
              subtitle: 'Pair: A–E (top edge)',
              accent: 'rose',
              items: [
                'Cannot both be true',
                'CAN both be false',
                'Between Universal Affirmative & Universal Negative',
              ],
            },
            {
              label: 'Subcontrary',
              subtitle: 'Pair: I–O (bottom edge)',
              accent: 'amber',
              items: [
                'Cannot both be false',
                'CAN both be true',
                'Between Particular Affirmative & Particular Negative',
              ],
            },
            {
              label: 'Subalternation',
              subtitle: 'Pairs: A→I, E→O (sides)',
              accent: 'teal',
              items: [
                'Universal = Superaltern · Particular = Subaltern',
                'Truth flows downward (A→I, E→O)',
                'Falsity flows upward (I→A, O→E) in traditional logic',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Lesson 6.3: Deep Dive — Contradictory, Contrary, Subcontrary & Subalternation',
      accent: 'emerald',
      content:
        'Study each relationship with concrete examples and exam shortcuts. Contradictories always flip; Contraries rule out both-true; Subcontraries rule out both-false; Subalternation links universal to particular under traditional existential import.',
      formulas: [
        {
          label: '1. Contradictory (A ↔ O, E ↔ I)',
          formula: 'Cannot BOTH be True   AND   Cannot BOTH be False',
          example: 'A: "All birds can fly."  vs.  O: "Some birds cannot fly."',
          result: 'Always opposite truth values',
          category: 'EXAM SHORTCUT',
          accent: 'violet',
        },
        {
          label: '2. Contrary (A ↔ E)',
          formula: 'Cannot BOTH be True   ·   CAN both be False',
          example: 'A: "All students are intelligent."  vs.  E: "No students are intelligent." (Both false if some are and some are not.)',
          result: 'Contraries cannot both be true',
          category: 'EXAM SHORTCUT',
          accent: 'rose',
        },
        {
          label: '3. Subcontrary (I ↔ O)',
          formula: 'Cannot BOTH be False   ·   CAN both be True',
          example: 'I: "Some students are intelligent."  vs.  O: "Some students are not intelligent." (Both can be true together.)',
          result: 'Subcontraries cannot both be false',
          category: 'EXAM SHORTCUT',
          accent: 'amber',
        },
        {
          label: '4. Subalternation (A → I, E → O)',
          formula: 'Truth flows DOWNWARD (U → P)   |   Falsity flows UPWARD (P → U)',
          example: 'In traditional logic: A true ⇒ I true; E true ⇒ O true; I false ⇒ A false; O false ⇒ E false.',
          result: 'Superaltern ↔ Subaltern',
          category: 'TRADITIONAL LOGIC',
          accent: 'teal',
        },
      ],
      tables: [
        {
          caption: 'Contradictory Flip Table (Always Opposite)',
          headers: ['If One Proposition Is…', 'The Other Must Be…'],
          rows: [
            ['A is True', 'O is False'],
            ['A is False', 'O is True'],
            ['E is True', 'I is False'],
            ['E is False', 'I is True'],
          ],
          highlightCol: 1,
        },
      ],
      keyPoints: [
        'Important UGC NET Distinction — Traditional vs. Modern Boolean Logic: The traditional Square of Opposition assumes existential import for universal propositions in subalternation (assuming the subject class is non-empty).',
        'In modern Boolean logic, universal propositions do NOT automatically imply that members of the subject class exist—so A true does NOT necessarily imply I true, and E true does NOT necessarily imply O true.',
      ],
    },
    {
      heading: 'Lesson 6.4: Master Truth-Value Deduction Matrix & Memory Tricks',
      accent: 'amber',
      content:
        'Use this complete 8-row deduction table to solve any “If X is True/False, what is Y?” question in seconds. In traditional logic, the Contradictory diagonal is always forced, while “Undetermined” means either True or False is logically possible.',
      tables: [
        {
          caption: 'Complete Traditional Square — Truth-Value Deduction Matrix',
          headers: ['Given Truth Value', 'A (All S are P)', 'E (No S are P)', 'I (Some S are P)', 'O (Some S are not P)'],
          rows: [
            ['A is TRUE', 'TRUE', 'False', 'True', 'False'],
            ['A is FALSE', 'FALSE', 'Undetermined', 'Undetermined', 'True'],
            ['E is TRUE', 'False', 'TRUE', 'False', 'True'],
            ['E is FALSE', 'Undetermined', 'FALSE', 'True', 'Undetermined'],
            ['I is TRUE', 'Undetermined', 'False', 'TRUE', 'Undetermined'],
            ['I is FALSE', 'False', 'True', 'FALSE', 'True'],
            ['O is TRUE', 'False', 'Undetermined', 'Undetermined', 'TRUE'],
            ['O is FALSE', 'True', 'False', 'True', 'FALSE'],
          ],
          highlightCol: 0,
        },
        {
          caption: 'Complete Relationship Summary Table',
          headers: ['Relationship', 'Pair', 'Main Rule', 'Memory Trick'],
          rows: [
            ['Contradictory', 'A–O, E–I', 'Cannot both be true or both false', 'Opposite in every case'],
            ['Contrary', 'A–E', 'Cannot both be true', 'Not both true'],
            ['Subcontrary', 'I–O', 'Cannot both be false', 'Not both false'],
            ['Subalternation', 'A–I, E–O', 'Truth ↓ · Falsity ↑ (traditional logic)', 'Universal to particular'],
          ],
          highlightCol: 3,
        },
      ],
    },
    {
      heading: 'Lesson 6.5: Worked Exam Examples & Unit VI Progress',
      accent: 'teal',
      content:
        'Walk through these three classic UGC NET Square of Opposition deductions before taking the 10-question Chapter 6 assessment.',
      formulas: [
        {
          label: 'Worked Example 1 — Contradictory',
          formula: 'Given: A is TRUE   →   Find truth value of O',
          example: 'A and O are contradictory pairs on the diagonal of the square, so they always have opposite truth values.',
          result: 'O is FALSE',
          category: 'SOLVED PYQ',
          accent: 'violet',
        },
        {
          label: 'Worked Example 2 — Contrary',
          formula: 'Given: E is FALSE   →   Find truth value of A',
          example: 'A and E are contrary: they cannot both be true, BUT both can be false simultaneously.',
          result: 'A is UNDETERMINED',
          category: 'SOLVED PYQ',
          accent: 'rose',
        },
        {
          label: 'Worked Example 3 — Subalternation (Traditional)',
          formula: 'Given: I is FALSE   →   Find truth value of A',
          example: 'A is the superaltern of I. In traditional logic, falsity flows upward from particular (I) to universal (A).',
          result: 'A is FALSE',
          category: 'SOLVED PYQ',
          accent: 'teal',
        },
      ],
      keyPoints: [
        'Unit VI Progress Checklist — Completed Chapters: 1. Structure of Arguments  ·  2. Categorical Propositions (A, E, I, O)  ·  3. Mood and Figure of Syllogisms  ·  4. Formal and Informal Fallacies  ·  5. Uses of Language, Connotation & Denotation  ·  6. Classical Square of Opposition.',
      ],
    },
    {
      heading: 'Lesson 7.1: What is Reasoning? (Deductive vs. Inductive Overview)',
      accent: 'blue',
      content:
        'Reasoning is the process of drawing a conclusion from one or more statements called premises. This chapter is heavily tested in UGC NET Paper 1—questions frequently contrast deductive and inductive arguments, validity, soundness, strength, and cogency.',
      diagrams: [
        {
          kind: 'argument-flow',
          title: 'Classic Reasoning Structure',
          premises: ['All humans are mortal.', 'Socrates is a human.'],
          conclusion: 'Therefore, Socrates is mortal.',
        },
        {
          kind: 'concept-tree',
          title: 'Two Major Types of Logical Reasoning',
          root: 'Logical Reasoning (Premises → Conclusion)',
          branches: [
            {
              label: '1. Deductive Reasoning',
              subtitle: 'Exam Keyword: NECESSITY',
              accent: 'blue',
              items: [
                'Conclusion follows necessarily if valid',
                'Often moves General → Specific',
                'Evaluated by Validity & Soundness',
                'Probability does NOT determine validity',
              ],
            },
            {
              label: '2. Inductive Reasoning',
              subtitle: 'Exam Keyword: PROBABILITY',
              accent: 'emerald',
              items: [
                'Conclusion is probable, not guaranteed',
                'Often moves Specific → General',
                'Evaluated by Strength & Cogency',
                'New evidence can revise the conclusion',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Lesson 7.2: Deductive vs. Inductive Comparison & Key Examples',
      accent: 'emerald',
      content:
        'Memorize the parallel vocabulary between the two families. Important nuance: “general-to-specific” and “specific-to-general” are helpful patterns, NOT absolute definitions—deduction and induction are distinguished primarily by the intended degree of logical support.',
      formulas: [
        {
          label: 'Deductive Example (Necessity)',
          formula: 'All mammals are warm-blooded  ·  All whales are mammals  →  All whales are warm-blooded',
          example: 'If the premises are accepted, the conclusion is logically guaranteed.',
          result: 'DEDUCTIVE (Necessary)',
          category: 'DEDUCTION',
          accent: 'blue',
        },
        {
          label: 'Inductive Example (Probability)',
          formula: 'The sun has risen every day in my observations  →  It will probably rise tomorrow',
          example: 'Past observation supports the conclusion strongly, though without strict deductive certainty.',
          result: 'INDUCTIVE (Probable)',
          category: 'INDUCTION',
          accent: 'emerald',
        },
      ],
      tables: [
        {
          caption: 'Deductive vs. Inductive Reasoning — Complete Comparison',
          headers: ['Basis', 'Deductive Reasoning', 'Inductive Reasoning'],
          rows: [
            ['Nature', 'Necessary conclusion', 'Probable conclusion'],
            ['Primary Evaluation', 'Validity / Invalidity', 'Strength / Weakness'],
            ['Strongest Standard', 'Soundness', 'Cogency'],
            ['Common Movement', 'General → Specific', 'Specific → General'],
            ['Conclusion Status', 'Guaranteed if valid & premises true', 'Supported, not guaranteed'],
            ['Example', 'All birds have feathers; sparrow is a bird; ∴ sparrow has feathers', 'Many observed sparrows have feathers; ∴ sparrows generally have feathers'],
          ],
          highlightCol: 1,
        },
      ],
    },
    {
      heading: 'Lesson 7.3: Validity, Invalidity & Soundness (Deductive Ladder)',
      accent: 'violet',
      content:
        'Validity applies strictly to deductive arguments: an argument is valid if it is impossible for all its premises to be true while its conclusion is false. Soundness adds truth of premises on top of validity. A valid argument can have false premises—so validity does NOT automatically guarantee soundness.',
      diagrams: [
        {
          kind: 'concentric-hierarchy',
          title: 'Nested Relationship — Sound ⊂ Valid ⊂ Deductive Arguments',
          subtitle: 'Every sound argument is automatically valid, but NOT every valid argument is sound.',
          layers: [
            {
              label: 'Deductive Arguments',
              detail: 'Intended to yield a necessary conclusion',
              accent: 'blue',
            },
            {
              label: 'Valid Arguments',
              detail: 'Correct logical form (impossible: T premises → F conclusion)',
              accent: 'violet',
            },
            {
              label: 'Sound Arguments',
              detail: 'Valid structure  +  ALL premises actually TRUE',
              accent: 'emerald',
            },
          ],
        },
      ],
      formulas: [
        {
          label: 'Valid Deductive Example',
          formula: 'All dogs are animals  ·  All poodles are dogs  →  All poodles are animals',
          example: 'Conclusion follows necessarily from the premises (and premises are true).',
          result: 'VALID & SOUND',
          category: 'VALIDITY',
          accent: 'emerald',
        },
        {
          label: 'Invalid Deductive Example (True Premises, Bad Form)',
          formula: 'All cats are animals  ·  All dogs are animals  →  All dogs are cats',
          example: 'Even though both premises are true, the conclusion does NOT logically follow (Undistributed Middle).',
          result: 'INVALID (Unsound)',
          category: 'INVALIDITY',
          accent: 'rose',
        },
        {
          label: 'Soundness Formula',
          formula: 'Soundness  =  Validity (good form)  +  Actually True Premises',
          example: 'All humans are mortal; Socrates is a human; ∴ Socrates is mortal → Valid + True Premises.',
          result: 'Sound Argument',
          category: 'CORE FORMULA',
          accent: 'violet',
        },
      ],
    },
    {
      heading: 'Lesson 7.4: Strength, Weakness & Cogency (Inductive Ladder)',
      accent: 'teal',
      content:
        'Inductive arguments are never called “valid” or “sound”—they are evaluated by Strength (degree of probable support) and Cogency (strong + true premises). Cogency is the exact inductive counterpart of soundness.',
      diagrams: [
        {
          kind: 'concentric-hierarchy',
          title: 'Nested Relationship — Cogent ⊂ Strong ⊂ Inductive Arguments',
          subtitle: 'Every cogent argument is strong with true premises; a strong argument with a false premise is uncogent.',
          layers: [
            {
              label: 'Inductive Arguments',
              detail: 'Intended to yield a probable conclusion',
              accent: 'amber',
            },
            {
              label: 'Strong Arguments',
              detail: 'Premises give substantial probable support (e.g., 10,000-voter survey)',
              accent: 'teal',
            },
            {
              label: 'Cogent Arguments',
              detail: 'Strong support  +  ALL premises actually TRUE',
              accent: 'emerald',
            },
          ],
        },
      ],
      tables: [
        {
          caption: 'Parallel Evaluation Standards — Deduction vs. Induction',
          headers: ['Level', 'Deductive Reasoning', 'Inductive Reasoning'],
          rows: [
            ['Structural / Support Test', 'Validity (all-or-nothing)', 'Strength (matter of degree)'],
            ['Failure Case', 'Invalid (bad form)', 'Weak (insufficient support, e.g., sample of 2 people)'],
            ['Gold Standard', 'Soundness = Valid + True premises', 'Cogency = Strong + True premises'],
          ],
          highlightCol: 2,
        },
      ],
      formulas: [
        {
          label: 'Exam Memory Trick',
          formula: 'Deduction → Validity → Soundness   |   Induction → Strength → Cogency',
          example: 'Strong: representative survey of 10,000 voters.  Weak: only 2 people asked in an entire city.',
          result: 'D–V–S  vs.  I–S–C',
          category: 'MEMORY TRICK',
          accent: 'amber',
        },
      ],
    },
    {
      heading: 'Lesson 7.5: Five Types of Inductive Reasoning (UGC NET Favorites)',
      accent: 'amber',
      content:
        'UGC NET frequently gives a short scenario and asks which subtype of inductive reasoning it illustrates. Master all five types below with their exact cue words.',
      diagrams: [
        {
          kind: 'concept-tree',
          title: '5 Major Types of Inductive Reasoning',
          root: 'Types of Inductive Reasoning',
          branches: [
            {
              label: 'A. Generalisation',
              subtitle: 'Sample → Whole group',
              accent: 'blue',
              items: [
                'Several sampled students prefer digital learning → digital learning may be popular overall',
              ],
            },
            {
              label: 'B. Analogy',
              subtitle: 'Similarity between two cases',
              accent: 'violet',
              items: [
                'College A improved with digital libraries; similar College B may also improve',
              ],
            },
            {
              label: 'C. Causal Reasoning',
              subtitle: 'Cause & effect inference',
              accent: 'rose',
              items: [
                'Regular feedback coincides with better scores — test whether feedback contributes',
                'Caution: Correlation ≠ Causation',
              ],
            },
            {
              label: 'D. Prediction',
              subtitle: 'Past pattern → Future event',
              accent: 'amber',
              items: [
                'Higher sales every festive season → predicts higher sales next festive season',
              ],
            },
            {
              label: 'E. Statistical Inference',
              subtitle: 'Representative sample → Population',
              accent: 'teal',
              items: [
                'Properly selected voter sample estimates preferences of all voters',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Lesson 7.6: Quick Revision Table & Unit VI Progress',
      accent: 'rose',
      content:
        'Review this crisp 8-term sheet before attempting the Chapter 7 assessment.',
      tables: [
        {
          caption: 'Chapter 7 Quick Revision — Essential Terms',
          headers: ['Term', 'Exact Meaning'],
          rows: [
            ['Deduction', 'Conclusion intended to follow necessarily'],
            ['Induction', 'Conclusion supported probabilistically'],
            ['Validity', 'Deductive logical correctness'],
            ['Invalidity', 'Conclusion does not follow necessarily'],
            ['Soundness', 'Validity + true premises'],
            ['Strength', 'Degree of inductive support'],
            ['Weakness', 'Insufficient inductive support'],
            ['Cogency', 'Strength + true premises'],
          ],
          highlightCol: 1,
        },
      ],
      keyPoints: [
        'Unit VI Progress Checklist — Completed Chapters: 1. Structure of Arguments  ·  2. Categorical Propositions (A, E, I, O)  ·  3. Mood and Figure of Syllogisms  ·  4. Formal and Informal Fallacies  ·  5. Uses of Language, Connotation & Denotation  ·  6. Classical Square of Opposition  ·  7. Deductive and Inductive Reasoning.',
      ],
    },
    {
      heading: 'Lesson 8.1: Part A — Analogies & 10 Common Relationship Types',
      accent: 'blue',
      content:
        'An analogy is a comparison between two things based on a particular relationship or similarity. The double-colon symbol (::) means “is related to in the same way as.” For example, Doctor : Hospital :: Teacher : School means a doctor works in a hospital just as a teacher works in a school.',
      formulas: [
        {
          label: 'Standard Analogy Notation',
          formula: 'Doctor : Hospital   ::   Teacher : School',
          example: '“:” means “is related to”   ·   “::” means “in the same way as”',
          result: 'Profession : Workplace',
          category: 'NOTATION',
          accent: 'blue',
        },
      ],
      tables: [
        {
          caption: '10 High-Yield Analogical Relationship Types (UGC NET)',
          headers: ['Relationship Type', 'Example Pair', 'How They Relate'],
          rows: [
            ['Profession – Workplace', 'Doctor : Hospital', 'Place of work'],
            ['Part – Whole', 'Wheel : Car', 'A wheel is part of a car'],
            ['Object – Function', 'Pen : Writing', 'Function of an object'],
            ['Cause – Effect', 'Rain : Flood', 'Possible causal relationship'],
            ['Synonyms', 'Happy : Joyful', 'Similar meanings'],
            ['Antonyms', 'Hot : Cold', 'Opposite meanings'],
            ['Tool – User', 'Hammer : Carpenter', 'Tool used by a person'],
            ['Material – Product', 'Wood : Furniture', 'Material used to make something'],
            ['Animal – Young one', 'Cow : Calf', 'Young one of an animal'],
            ['Country – Capital', 'India : New Delhi', 'Capital city'],
          ],
          highlightCol: 1,
        },
      ],
    },
    {
      heading: 'Lesson 8.2: 3-Step Analogy Solver & Worked Practice Examples',
      accent: 'emerald',
      content:
        'Never guess analogy options by loose word association. Always apply this reliable 3-step method: (1) identify the exact relationship in the first pair, (2) express it in one short bridge sentence, and (3) test which option fits the exact same sentence in the exact same order.',
      formulas: [
        {
          label: 'Bridge Sentence Example',
          formula: 'Bird : Nest   ::   Bee : ?',
          example: 'Bridge: “A bird lives in a nest” → “A bee lives in a hive.”',
          result: 'Answer: Hive',
          category: '3-STEP METHOD',
          accent: 'teal',
        },
        {
          label: 'Worked Example 1 — Creator & Work',
          formula: 'Book : Author   ::   Painting : ?',
          example: 'An author creates a book → an artist creates a painting. (Options: Artist / Reader / Paper / Gallery)',
          result: 'Answer: A. Artist',
          category: 'SOLVED PYQ',
          accent: 'blue',
        },
        {
          label: 'Worked Example 2 — Organ & Function',
          formula: 'Eye : Seeing   ::   Ear : ?',
          example: 'The eye is used for seeing → the ear is used for hearing. (Options: Speaking / Hearing / Walking / Touching)',
          result: 'Answer: B. Hearing',
          category: 'SOLVED PYQ',
          accent: 'emerald',
        },
        {
          label: 'Worked Example 3 — Young One & Adult',
          formula: 'Puppy : Dog   ::   Kitten : ?',
          example: 'A puppy is a young dog → a kitten is a young cat. (Options: Cat / Cow / Goat / Horse)',
          result: 'Answer: A. Cat',
          category: 'SOLVED PYQ',
          accent: 'violet',
        },
      ],
    },
    {
      heading: 'Lesson 8.3: Part B — Venn Diagrams & 3 Basic Set Relationships',
      accent: 'teal',
      content:
        'A Venn diagram is a graphical representation of relationships between sets or groups using circles or closed shapes. It visually reveals inclusion, exclusion, and partial overlap—making classification and syllogism questions fast and error-free.',
      diagrams: [
        {
          kind: 'venn-relations-trio',
          title: 'Three Basic Set Relationships (Visual Trio)',
        },
        {
          kind: 'aeio-venn-grid',
          title: 'Boolean Venn Diagrams for Standard A, E, I, O Statements',
        },
      ],
      tables: [
        {
          caption: 'Four Common Statements & Their Set Representations',
          headers: ['Statement', 'Set Relationship', 'Quick Drawing Rule'],
          rows: [
            ['All A are B', 'A is completely inside B', 'Inclusion (nested circle)'],
            ['No A are B', 'A and B are separate', 'Disjoint (no shared region)'],
            ['Some A are B', 'A and B overlap', 'At least one common member (× in overlap)'],
            ['Some A are not B', 'At least one A lies outside B', '× inside A-only region'],
          ],
          highlightCol: 1,
        },
      ],
      keyPoints: [
        'Important Exam Meaning: “Some” ALWAYS means AT LEAST ONE — it does not necessarily mean “many” or “most.”',
      ],
    },
    {
      heading: 'Lesson 8.4: Solving Syllogisms with Nested Venn Circles',
      accent: 'violet',
      content:
        'To test a syllogism visually, draw only what the premises state—never add extra assumptions. Consider: Premise 1: All teachers are educated. Premise 2: All professors are teachers. Step 1: place Teachers inside Educated. Step 2: place Professors inside Teachers. Step 3: read off that Professors must necessarily lie inside Educated.',
      diagrams: [
        {
          kind: 'argument-flow',
          title: 'Premise-to-Conclusion Check',
          premises: ['All teachers are educated.', 'All professors are teachers.'],
          conclusion: 'Therefore, all professors are educated. (VALID)',
        },
        {
          kind: 'concentric-hierarchy',
          title: 'Nested Venn Proof — Educated ⊃ Teachers ⊃ Professors',
          subtitle: 'Because Professors sits completely inside Teachers, and Teachers sits inside Educated, Professors must be inside Educated.',
          layers: [
            {
              label: 'Educated (P)',
              detail: 'Outer circle — largest class',
              accent: 'blue',
            },
            {
              label: 'Teachers (M)',
              detail: 'Middle circle — inside Educated',
              accent: 'teal',
            },
            {
              label: 'Professors (S)',
              detail: 'Inner circle — forced inside Educated ✓',
              accent: 'violet',
            },
          ],
        },
      ],
    },
    {
      heading: 'Lesson 8.5: Golden Rules for Venn Diagrams & Unit VI Progress',
      accent: 'amber',
      content:
        'Avoid the classic UGC NET traps by following these six non-negotiable Venn diagram rules on every exam question.',
      keyPoints: [
        'Rule 1: Draw ONLY relationships supported by the premises.',
        'Rule 2: Do NOT assume two groups overlap unless the statements establish it.',
        'Rule 3: “All A are B” does NOT mean “All B are A.”',
        'Rule 4: “Some A are B” does NOT mean “All A are B.”',
        'Rule 5: A conclusion is valid ONLY if it follows in EVERY diagram consistent with the premises.',
        'Rule 6: Under modern Boolean logic, do NOT assume a group exists just because it is named.',
        'Unit VI Progress Checklist — Completed Chapters: 1. Structure of Arguments  ·  2. Categorical Propositions (A, E, I, O)  ·  3. Mood and Figure of Syllogisms  ·  4. Formal and Informal Fallacies  ·  5. Uses of Language, Connotation & Denotation  ·  6. Classical Square of Opposition  ·  7. Deductive and Inductive Reasoning  ·  8. Analogies and Venn Diagrams.',
      ],
    },
    {
      heading: 'Lesson 9.1: What is Pramana? & Overview of the 6 Major Pramanas',
      accent: 'violet',
      content:
        'Indian Logic is a centerpiece of Unit VI in UGC NET Paper 1. The Sanskrit word Pramana means a valid means or source of knowledge. In the classic smoke-and-fire example: seeing smoke on a distant hill lets you conclude there is fire—here You are the Pramata (knower), Fire is the Prameya (object), and Inference/Anumana is the Pramana (means).',
      tables: [
        {
          caption: 'The 4 Foundational Terms of Indian Epistemology',
          headers: ['Sanskrit Term', 'English Meaning', 'Smoke–Fire Example'],
          rows: [
            ['Prama', 'Valid knowledge', 'Knowledge that the hill has fire'],
            ['Pramata', 'The knower', 'You (the observer)'],
            ['Prameya', 'The object of knowledge', 'Fire on the hill'],
            ['Pramana', 'Valid means / source of knowledge', 'Inference (Anumana)'],
          ],
          highlightCol: 1,
        },
      ],
      diagrams: [
        {
          kind: 'concept-tree',
          title: 'The Six Major Pramanas (Sources of Valid Knowledge)',
          root: 'Six Pramanas (Indian Logic)',
          branches: [
            { label: '1. Pratyaksha', subtitle: 'Perception', accent: 'blue', items: ['Direct sensory or mental knowledge'] },
            { label: '2. Anumana', subtitle: 'Inference', accent: 'violet', items: ['Reasoning from a sign / Vyapti'] },
            { label: '3. Upamana', subtitle: 'Comparison', accent: 'teal', items: ['Knowledge through similarity'] },
            { label: '4. Shabda', subtitle: 'Verbal Testimony', accent: 'emerald', items: ['Words of a trustworthy speaker (Apta)'] },
            { label: '5. Arthapatti', subtitle: 'Postulation', accent: 'amber', items: ['Necessary explanatory presumption'] },
            { label: '6. Anupalabdhi', subtitle: 'Non-apprehension', accent: 'rose', items: ['Knowledge of absence'] },
          ],
        },
      ],
    },
    {
      heading: 'Lesson 9.2: Pratyaksha (Perception) — Laukika vs. Alaukika',
      accent: 'blue',
      content:
        'Pratyaksha is knowledge obtained through direct perception—acquired through the senses or, in some accounts, through the mind (e.g., seeing a flower, hearing a bell, feeling sunlight warmth, smelling a rose). In Nyaya philosophy, perception splits into Ordinary (Laukika) and Extraordinary (Alaukika) forms.',
      diagrams: [
        {
          kind: 'concept-tree',
          title: 'Nyaya Classification of Pratyaksha (Perception)',
          root: 'Pratyaksha (Direct Perception)',
          branches: [
            {
              label: 'A. Laukika Pratyaksha',
              subtitle: 'Ordinary sensory contact',
              accent: 'blue',
              items: [
                'Direct contact between sense organ and object',
                'Example: Seeing a tree with your eyes',
              ],
            },
            {
              label: 'B. Alaukika Pratyaksha',
              subtitle: 'Extraordinary perception (3 forms)',
              accent: 'violet',
              items: [
                '1. Samanyalakshana — perceiving universals / generality',
                '2. Jñanalakshana — perception involving prior knowledge from another sense',
                '3. Yogaja — extraordinary perception via yogic capacities',
              ],
            },
          ],
        },
      ],
      keyPoints: [
        'Exam focus: Know the distinction between Laukika (ordinary) and Alaukika (extraordinary) perception and memorize all 3 extraordinary subtypes.',
      ],
    },
    {
      heading: 'Lesson 9.3: Anumana (Inference) & Five-Membered Nyaya Syllogism (P–H–U–U–N)',
      accent: 'emerald',
      content:
        'Anumana is knowledge obtained through reasoning based on a sign or evidence (e.g., seeing smoke on a hill and inferring fire because wherever there is smoke, there is fire). Nyaya inference is famously structured into five steps called Avayavas.',
      tables: [
        {
          caption: 'Key Technical Terms in Anumana (Hill & Fire Example)',
          headers: ['Sanskrit Term', 'Meaning', 'Hill & Fire Example'],
          rows: [
            ['Paksha', 'Subject under consideration (minor term)', 'Hill'],
            ['Sadhya', 'What is to be established (major term)', 'Fire'],
            ['Hetu', 'Reason or sign (middle term)', 'Smoke'],
            ['Vyapti', 'Invariable relation / concomitance', 'Wherever there is smoke, there is fire'],
            ['Drishtanta', 'Example illustrating the relation', 'Kitchen'],
          ],
          highlightCol: 2,
        },
      ],
      diagrams: [
        {
          kind: 'argument-flow',
          title: 'Five-Membered Nyaya Syllogism (Avayavas · P–H–U–U–N)',
          premises: [
            '1. Pratijna (Proposition): The hill has fire.',
            '2. Hetu (Reason): Because it has smoke.',
            '3. Udaharana (Example): Wherever there is smoke, there is fire, as in a kitchen.',
            '4. Upanaya (Application): The hill has smoke of that kind.',
          ],
          conclusion: '5. Nigamana (Conclusion): Therefore, the hill has fire.',
        },
      ],
      formulas: [
        {
          label: 'Memory Trick — 5 Nyaya Steps',
          formula: 'P – H – U – U – N',
          example: 'Pratijna → Hetu → Udaharana → Upanaya → Nigamana',
          result: 'Mandatory Exam Sequence',
          category: 'NYAYA SYLLOGISM',
          accent: 'emerald',
        },
      ],
    },
    {
      heading: 'Lesson 9.4: Types of Anumana (Purpose & Nature)',
      accent: 'teal',
      content:
        'Nyaya classifies inference along two dimensions: according to who it is for (Svarthanumana vs. Pararthanumana), and according to the causal/general relation observed (Purvavat, Sheshavat, and Samanyatodrishta).',
      diagrams: [
        {
          kind: 'concept-tree',
          title: 'Classifications of Anumana (Inference)',
          root: 'Types of Anumana',
          branches: [
            {
              label: 'By Purpose',
              subtitle: 'Self vs. Others',
              accent: 'blue',
              items: [
                'Svarthanumana — inference for oneself (seeing smoke & knowing fire)',
                'Pararthanumana — 5-step proof presented to convince another person',
              ],
            },
            {
              label: 'By Nature of Relation',
              subtitle: 'Cause · Effect · General',
              accent: 'teal',
              items: [
                'Purvavat (Cause → Effect): dark clouds → predicting rain',
                'Sheshavat (Effect → Cause): flooded area → inferring heavy rain',
                'Samanyatodrishta (General concomitance): inferring sun’s movement from changing positions',
              ],
            },
          ],
        },
      ],
      formulas: [
        {
          label: 'Exam Tip — Purvavat vs. Sheshavat',
          formula: 'Purvavat = Cause → Effect   |   Sheshavat = Effect → Cause',
          example: 'Dark clouds → rain (Purvavat).  Wet/flooded road → prior rain (Sheshavat).',
          result: 'Direction of causal clue',
          category: 'EXAM TIP',
          accent: 'amber',
        },
      ],
    },
    {
      heading: 'Lesson 9.5: Upamana, Shabda, Arthapatti & Anupalabdhi',
      accent: 'amber',
      content:
        'Learn the exact exam trigger words and classic textbook examples for the remaining four Pramanas. UGC NET regularly lifts the Gavaya, Devadatta, and empty-table illustrations verbatim.',
      formulas: [
        {
          label: '3. Upamana — Comparison',
          formula: 'Keyword: SIMILARITY AND COMPARISON',
          example: 'Told “a gavaya resembles a cow,” you later spot an unfamiliar cow-like animal in the forest and recognize it as a gavaya.',
          result: 'Knowledge via resemblance',
          category: 'PRAMANA 3',
          accent: 'teal',
        },
        {
          label: '4. Shabda — Verbal Testimony',
          formula: 'Keyword: RELIABLE TESTIMONY (Apta)',
          example: 'Two forms: Vaidika (from the Vedas) and Laukika (trustworthy worldly experts/teachers).',
          result: 'Words of a competent speaker',
          category: 'PRAMANA 4',
          accent: 'emerald',
        },
        {
          label: '5. Arthapatti — Postulation / Presumption',
          formula: 'Keyword: POSTULATION OR PRESUMPTION',
          example: 'Devadatta does not eat during the day, yet gains weight → postulate that he must be eating at night.',
          result: 'Reconciles conflicting facts',
          category: 'PRAMANA 5',
          accent: 'amber',
        },
        {
          label: '6. Anupalabdhi — Non-apprehension',
          formula: 'Keyword: KNOWLEDGE OF ABSENCE',
          example: 'Looking at a clearly visible empty table and immediately knowing there is no book on it.',
          result: 'Accepted by Bhatta Mimamsa & Advaita',
          category: 'PRAMANA 6',
          accent: 'rose',
        },
      ],
    },
    {
      heading: 'Lesson 9.6: Which Schools Accept How Many Pramanas? (1 → 6 Chart & Table)',
      accent: 'rose',
      content:
        'This count sequence is one of the highest-frequency matching questions in UGC NET Paper 1. Note that Buddhist epistemological traditions and some schools have internal variations, so focus on the standard introductory UGC NET mapping below.',
      diagrams: [
        {
          kind: 'bar-chart',
          title: 'Number of Pramanas Accepted by Indian Philosophical Schools',
          subtitle: 'Memorize the 1 → 2 → 3 → 4 → 5 → 6 ladder!',
          unit: ' Pramanas',
          bars: [
            { label: 'Charvaka', value: 1, color: 'rose' },
            { label: 'Buddhist / Vaisheshika', value: 2, color: 'amber' },
            { label: 'Samkhya / Yoga', value: 3, color: 'teal' },
            { label: 'Nyaya', value: 4, color: 'blue' },
            { label: 'Prabhakara Mimamsa', value: 5, color: 'violet' },
            { label: 'Bhatta Mimamsa / Advaita Vedanta', value: 6, color: 'emerald' },
          ],
        },
      ],
      tables: [
        {
          caption: 'Master Table — Philosophical Schools & Accepted Pramanas',
          headers: ['Philosophical School', 'Count', 'Pramanas Accepted'],
          rows: [
            ['Charvaka', '1', 'Pratyaksha'],
            ['Buddhist traditions', '2', 'Pratyaksha, Anumana'],
            ['Vaisheshika', '2', 'Pratyaksha, Anumana'],
            ['Samkhya', '3', 'Pratyaksha, Anumana, Shabda'],
            ['Yoga', '3', 'Pratyaksha, Anumana, Agama / Shabda'],
            ['Nyaya', '4', 'Pratyaksha, Anumana, Upamana, Shabda'],
            ['Prabhakara Mimamsa', '5', 'Above four + Arthapatti'],
            ['Bhatta Mimamsa', '6', 'All six (+ Anupalabdhi)'],
            ['Advaita Vedanta', '6', 'All six (+ Anupalabdhi)'],
          ],
          highlightCol: 1,
        },
      ],
    },
    {
      heading: 'Lesson 9.7: Comparison of All 6 Pramanas & Quick Revision',
      accent: 'emerald',
      content:
        'Keep these six keywords locked in before tackling the 12-question Chapter 9 assessment.',
      tables: [
        {
          caption: 'Quick Comparison — All Six Pramanas',
          headers: ['Pramana', 'Meaning', 'Action Keyword', 'Easy Example'],
          rows: [
            ['Pratyaksha', 'Perception', 'Seeing / perceiving', 'Seeing a flower'],
            ['Anumana', 'Inference', 'Inferring', 'Inferring fire from smoke'],
            ['Upamana', 'Comparison', 'Comparing', 'Identifying gavaya through similarity'],
            ['Shabda', 'Testimony', 'Listening to reliable testimony', 'Learning from a reliable teacher'],
            ['Arthapatti', 'Postulation', 'Postulating', 'Inferring Devadatta eats at night'],
            ['Anupalabdhi', 'Non-apprehension', 'Knowing absence', 'Knowing a book is absent from an empty table'],
          ],
          highlightCol: 2,
        },
      ],
      keyPoints: [
        'Unit VI Progress Checklist — Completed Chapters: 1. Structure of Arguments  ·  2. Categorical Propositions (A, E, I, O)  ·  3. Mood and Figure of Syllogisms  ·  4. Formal and Informal Fallacies  ·  5. Uses of Language, Connotation & Denotation  ·  6. Classical Square of Opposition  ·  7. Deductive and Inductive Reasoning  ·  8. Analogies and Venn Diagrams  ·  9. Indian Logic — Pramanas.',
      ],
    },
    {
      heading: 'Lesson 10.1: Part A — Vyapti (Invariable Concomitance)',
      accent: 'blue',
      content:
        'This chapter completes the core Indian Logic portion of Unit VI. Two concepts are essential: Vyapti (the invariable or universal relationship between reason and what is inferred) and Hetvabhasa (a defective or fallacious reason that appears valid). In Nyaya logic, Vyapti links Hetu (reason/evidence) to Sadhya (what is to be established).',
      diagrams: [
        {
          kind: 'argument-flow',
          title: 'Vyapti in Action — Classic Smoke & Fire Inference',
          premises: [
            'Vyapti (Universal Rule): Wherever there is smoke, there is fire.',
            'Observation: There is smoke on the hill.',
          ],
          conclusion: 'Therefore, there is fire on the hill.',
        },
      ],
      tables: [
        {
          caption: 'Anatomy of Vyapti (Hill & Fire Example)',
          headers: ['Element', 'Role', 'Example'],
          rows: [
            ['Paksha', 'Subject under consideration', 'Hill'],
            ['Sadhya', 'What is to be established', 'Fire'],
            ['Hetu', 'Reason or sign', 'Smoke'],
            ['Vyapti', 'Universal concomitance (Hetu → Sadhya)', 'Wherever there is smoke, there is fire'],
          ],
          highlightCol: 2,
        },
      ],
    },
    {
      heading: 'Lesson 10.2: Types of Vyapti — Anvaya vs. Vyatireka',
      accent: 'emerald',
      content:
        'Vyapti is verified through two complementary logical relations: positive concomitance (both present together) and negative concomitance (both absent together).',
      diagrams: [
        {
          kind: 'concept-tree',
          title: 'Two Forms of Vyapti (Positive vs. Negative Concomitance)',
          root: 'Types of Vyapti',
          branches: [
            {
              label: 'A. Anvaya Vyapti',
              subtitle: 'Positive concomitance',
              accent: 'emerald',
              items: [
                'Presence of Hetu → Presence of Sadhya',
                'Rule: Wherever there is smoke, there is fire',
                'Example: A kitchen has both smoke and fire',
              ],
            },
            {
              label: 'B. Vyatireka Vyapti',
              subtitle: 'Negative concomitance',
              accent: 'rose',
              items: [
                'Absence of Sadhya → Absence of Hetu',
                'Rule: Wherever there is no fire, there is no smoke',
                'Example: A lake without fire has no smoke',
              ],
            },
          ],
        },
      ],
      formulas: [
        {
          label: 'Easy Memory Trick — Anvaya vs. Vyatireka',
          formula: 'Anvaya = Positive (Presence → Presence)   |   Vyatireka = Negative (Absence → Absence)',
          example: 'Kitchen (smoke + fire) = Anvaya.  Lake (no fire, no smoke) = Vyatireka.',
          result: 'A = Affirmative · V = Void/Absent',
          category: 'MEMORY TRICK',
          accent: 'emerald',
        },
      ],
    },
    {
      heading: 'Lesson 10.3: Part B — Hetvabhasa Overview (5 Fallacies of Inference)',
      accent: 'rose',
      content:
        'The Sanskrit term Hetvabhasa means an apparent or fallacious reason—a reason that appears to support a conclusion yet fails to establish it. (For example: “All birds can fly; a penguin is a bird; therefore, a penguin can fly” fails because the universal premise is false.) Nyaya logic traditionally classifies five major types of Hetvabhasa.',
      diagrams: [
        {
          kind: 'concept-tree',
          title: 'Five Major Types of Hetvabhasa (Memory Code: S–V–S–A–B)',
          root: 'Hetvabhasa (Fallacious Reason)',
          branches: [
            { label: '1. Savyabhichara', subtitle: 'Irregular / inconclusive', accent: 'amber', items: ['Reason present with & without Sadhya'] },
            { label: '2. Viruddha', subtitle: 'Contradictory', accent: 'rose', items: ['Reason proves the opposite'] },
            { label: '3. Satpratipaksha', subtitle: 'Counterbalanced', accent: 'violet', items: ['Opposing valid reason challenges it'] },
            { label: '4. Asiddha', subtitle: 'Unestablished', accent: 'blue', items: ['Subject, reason, or pervasion unproven'] },
            { label: '5. Badhita', subtitle: 'Contradicted', accent: 'teal', items: ['Disproved by stronger knowledge / perception'] },
          ],
        },
      ],
      formulas: [
        {
          label: 'Memory Code — 5 Hetvabhasas',
          formula: 'S – V – S – A – B',
          example: 'Savyabhichara (Irregular) · Viruddha (Opposite) · Satpratipaksha (Counterargument) · Asiddha (Not established) · Badhita (Already contradicted)',
          result: 'All 5 Fallacies of the Hetu',
          category: 'MEMORY TRICK',
          accent: 'rose',
        },
      ],
    },
    {
      heading: 'Lesson 10.4: Deep Dive — Savyabhichara, Viruddha & Satpratipaksha',
      accent: 'amber',
      content:
        'Study the exact textbook examples and subtypes for the first three Hetvabhasas. UGC NET frequently tests both the main fallacy definitions and the three varieties of Savyabhichara.',
      formulas: [
        {
          label: '1. Savyabhichara — Irregular Reason',
          formula: '“The hill has fire because it is knowable.”',
          example: 'Everything—including water and fireless objects—is knowable, so being knowable is inconclusive.',
          result: 'Irregular / Inconclusive',
          category: 'HETVABHASA 1',
          accent: 'amber',
        },
        {
          label: '2. Viruddha — Contradictory Reason',
          formula: '“Sound is eternal because it is produced.”',
          example: 'Being produced is actually associated with non-eternality—so the reason proves the OPPOSITE conclusion.',
          result: 'Contradictory / Opposite',
          category: 'HETVABHASA 2',
          accent: 'rose',
        },
        {
          label: '3. Satpratipaksha — Counterbalanced Reason',
          formula: '“Sound is eternal (audible)”  vs.  “Sound is non-eternal (produced).”',
          example: 'An opposing inference counterbalances and challenges the first reason.',
          result: 'Counterbalanced Inference',
          category: 'HETVABHASA 3',
          accent: 'violet',
        },
      ],
      tables: [
        {
          caption: 'Three Varieties of Savyabhichara (Irregular Middle)',
          headers: ['Variety', 'What Goes Wrong'],
          rows: [
            ['Sadharana', 'Reason is too widely distributed (present in both Sadhya & non-Sadhya)'],
            ['Asadharana', 'Reason is too narrow—restricted solely to the subject (Paksha)'],
            ['Anupasamhari', 'Reason is all-inclusive, preventing any useful comparison/example'],
          ],
          highlightCol: 0,
        },
      ],
    },
    {
      heading: 'Lesson 10.5: Deep Dive — Asiddha & Badhita (with 3 Asiddha Subtypes)',
      accent: 'violet',
      content:
        'Master the final two Hetvabhasas—Asiddha (an unestablished reason/subject) and Badhita (a conclusion already disproved by a stronger Pramana such as direct perception).',
      formulas: [
        {
          label: '4. Asiddha — Unestablished Reason',
          formula: '“The sky-lotus is fragrant because it is a lotus.”',
          example: 'A sky-lotus does not exist as an actual object, so the subject itself is unestablished.',
          result: 'Unestablished Reason',
          category: 'HETVABHASA 4',
          accent: 'blue',
        },
        {
          label: '5. Badhita — Contradicted Inference',
          formula: '“Fire is cold because it is a substance.”',
          example: 'Direct perception (Pratyaksha) immediately proves ordinary fire is hot, contradicting the conclusion.',
          result: 'Contradicted by Stronger Knowledge',
          category: 'HETVABHASA 5',
          accent: 'teal',
        },
      ],
      tables: [
        {
          caption: 'Three Forms of Asiddha (Unestablished Reason)',
          headers: ['Form of Asiddha', 'Exact Defect'],
          rows: [
            ['Ashrayasiddha', 'The subject (Paksha/locus) itself is unreal or unestablished (e.g., sky-lotus)'],
            ['Svarupasiddha', 'The reason (Hetu) is not established as present in the subject'],
            ['Vyapyatvasiddha', 'The required universal pervasion (Vyapti) is not established'],
          ],
          highlightCol: 0,
        },
      ],
    },
    {
      heading: 'Lesson 10.6: Master Comparison, Matching Table & Complete Unit VI Checklist',
      accent: 'teal',
      content:
        'Review both quick-recall tables below before attempting the 12-question Chapter 10 assessment. Completing Chapter 10 finishes all 10 structured lessons of Unit VI – Logical Reasoning!',
      tables: [
        {
          caption: 'Comparison of the Five Hetvabhasas',
          headers: ['Hetvabhasa', 'Meaning', 'Key Identification'],
          rows: [
            ['Savyabhichara', 'Irregular', 'Reason does not establish conclusion'],
            ['Viruddha', 'Contradictory', 'Reason proves the opposite'],
            ['Satpratipaksha', 'Counterbalanced', 'Opposing reason challenges it'],
            ['Asiddha', 'Unestablished', 'Reason or subject is not established'],
            ['Badhita', 'Contradicted', 'Stronger knowledge disproves conclusion'],
          ],
          highlightCol: 1,
        },
        {
          caption: 'Important UGC NET Matching Table — Vyapti & Hetvabhasas',
          headers: ['Description', 'Correct Concept'],
          rows: [
            ['Smoke–fire relationship', 'Vyapti'],
            ['Positive concomitance', 'Anvaya'],
            ['Negative concomitance', 'Vyatireka'],
            ['Inconsistent reason', 'Savyabhichara'],
            ['Reason proving opposite', 'Viruddha'],
            ['Counterbalanced reason', 'Satpratipaksha'],
            ['Unestablished reason', 'Asiddha'],
            ['Contradicted by perception', 'Badhita'],
          ],
          highlightCol: 1,
        },
      ],
      keyPoints: [
        'UNIT VI – LOGICAL REASONING COMPLETE (10/10 Lessons): 1. Structure of arguments · 2. Categorical propositions · 3. Mood & figure of syllogisms · 4. Formal & informal fallacies · 5. Uses of language & meaning · 6. Classical Square of Opposition · 7. Deductive & inductive reasoning · 8. Analogies & Venn diagrams · 9. Indian Logic — Pramanas · 10. Vyapti & Hetvabhasas.',
      ],
    },
    {
      heading: 'Lesson 11.1: What is Anumāna? & Five Elements of Inference',
      accent: 'blue',
      content:
        'Anumāna means knowledge obtained through inference—knowing something not directly perceived by using a previously understood relationship between two things. When you see smoke on a distant hill and know that smoke is invariably linked with fire, you infer fire on the hill: Smoke is perceived, the Vyāpti (smoke–fire relation) is remembered, and Fire is inferred.',
      diagrams: [
        {
          kind: 'argument-flow',
          title: 'How Anumāna Works — Smoke to Fire',
          premises: [
            'Perceived Sign (Hetu): Smoke is visible on the distant hill.',
            'Known Relation (Vyāpti): Smoke is invariably associated with fire.',
          ],
          conclusion: 'Inferred Knowledge (Sadhya): There is fire on the hill.',
        },
      ],
      tables: [
        {
          caption: 'Five Essential Elements of Inference ("The hill has fire because it has smoke")',
          headers: ['Term', 'Meaning', 'Example'],
          rows: [
            ['Paksha', 'Subject about which we infer', 'Hill'],
            ['Sadhya', 'Property to be established', 'Fire'],
            ['Hetu', 'Reason or evidence', 'Smoke'],
            ['Sapaksha', 'Similar cases where Sadhya exists', 'Kitchen with fire'],
            ['Vipaksha', 'Dissimilar cases where Sadhya is absent', 'A place without fire (e.g., lake)'],
          ],
          highlightCol: 2,
        },
      ],
    },
    {
      heading: 'Lesson 11.2: Paksha, Sapaksha & Vipaksha Compared',
      accent: 'emerald',
      content:
        'Sapaksha and Vipaksha act as positive and negative test cases to verify whether a Hetu (reason) is genuinely reliable when investigating the Paksha (subject).',
      diagrams: [
        {
          kind: 'concept-tree',
          title: 'Comparing Paksha, Sapaksha & Vipaksha',
          root: 'Testing a Valid Inference',
          branches: [
            {
              label: 'Paksha',
              subtitle: 'Subject under investigation',
              accent: 'blue',
              items: [
                'Hill: we observe smoke and investigate whether fire is present',
                'Particular subject being examined',
              ],
            },
            {
              label: 'Sapaksha',
              subtitle: 'Positive example',
              accent: 'emerald',
              items: [
                'Kitchen: fire is present AND smoke is present',
                'Cases where the property to be proved (Sadhya) exists',
              ],
            },
            {
              label: 'Vipaksha',
              subtitle: 'Negative example',
              accent: 'rose',
              items: [
                'Fireless place: fire is absent AND smoke is absent',
                'Cases where the property to be proved (Sadhya) is absent',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Lesson 11.3: Five Characteristics of a Valid Hetu (P–S–V–A–A)',
      accent: 'violet',
      content:
        'To support a valid inference, a Hetu (reason) must satisfy strict conditions. While some classical Nyaya texts present a three-characteristic version, teaching texts and later accounts commonly use the five-characteristic formulation below.',
      tables: [
        {
          caption: 'The Five Characteristics of a Valid Hetu (Sadhetu)',
          headers: ['Code', 'Sanskrit Term', 'Meaning'],
          rows: [
            ['P', 'Pakshadharmata', 'Hetu must be present in Paksha'],
            ['S', 'Sapakshasattva', 'Hetu must be present in Sapaksha'],
            ['V', 'Vipaksha-asattva', 'Hetu must be absent in Vipaksha'],
            ['A', 'Abadhitatva', 'Hetu must NOT be contradicted by stronger knowledge'],
            ['A', 'Asatpratipakshitatva', 'Hetu must NOT be counterbalanced by an equally strong opposing reason'],
          ],
          highlightCol: 1,
        },
      ],
      formulas: [
        {
          label: 'Memory Trick — 5 Conditions of a Valid Hetu',
          formula: 'P – S – V – A – A',
          example: 'P: Present in Paksha · S: Present in Sapaksha · V: Absent in Vipaksha · A: Not contradicted · A: No counter-reason',
          result: 'Follow textbook count if specified (3 vs. 5)',
          category: 'MEMORY TRICK',
          accent: 'violet',
        },
      ],
    },
    {
      heading: 'Lesson 11.4: Three Types of Inference Based on Vyāpti',
      accent: 'teal',
      content:
        'Do not confuse the Vyāpti-based classification (Anvayi, Vyatireki, Anvaya-Vyatireki) with the causal/observational classification studied in Chapter 9 (Purvavat, Sheshavat, Samanyatodrishta). They group inferences by two completely different criteria.',
      tables: [
        {
          caption: 'Three Types of Inference Based on Vyāpti (Concomitance)',
          headers: ['Type', 'Explanation', 'Example'],
          rows: [
            ['Anvayi', 'Based on positive concomitance only', 'Wherever there is smoke, there is fire.'],
            ['Vyatireki', 'Based on negative concomitance only', 'Where there is no fire, there is no smoke.'],
            ['Anvaya-Vyatireki', 'Based on BOTH positive and negative concomitance', 'Smoke and fire verified via both presence and absence.'],
          ],
          highlightCol: 0,
        },
      ],
      keyPoints: [
        'Keep the two triads separate: (1) Vyāpti-based = Anvayi, Vyatireki, Anvaya-Vyatireki; (2) Causal/nature-based = Purvavat (cause → effect), Sheshavat (effect → cause), Samanyatodrishta (general observation).',
      ],
    },
    {
      heading: 'Lesson 11.5: Panchāvayava (5-Membered Syllogism) & Svarthānumāna vs. Parārthānumāna',
      accent: 'amber',
      content:
        'Formal Nyaya inference presented to others follows the five-membered Panchāvayava structure (P–H–U–U–N). Internally reasoning for yourself is Svarthānumāna, whereas laying out these five steps to convince someone else is Parārthānumāna.',
      tables: [
        {
          caption: 'Five-Membered Nyaya Syllogism — Panchāvayava (P–H–U–U–N)',
          headers: ['Step', 'Sanskrit Term', 'Role', 'Hill & Fire Statement'],
          rows: [
            ['1', 'Pratijna', 'Claim / Proposition', 'The hill has fire.'],
            ['2', 'Hetu', 'Reason', 'Because it has smoke.'],
            ['3', 'Udaharana', 'Example (with Vyāpti)', 'Wherever there is smoke, there is fire, as in a kitchen.'],
            ['4', 'Upanaya', 'Application', 'The hill has smoke of that kind.'],
            ['5', 'Nigamana', 'Conclusion', 'Therefore, the hill has fire.'],
          ],
          highlightCol: 1,
        },
        {
          caption: 'Svarthānumāna vs. Parārthānumāna',
          headers: ['Type', 'Meaning', 'Explanation & Example'],
          rows: [
            ['Svarthānumāna', 'Inference for oneself', 'You see smoke and internally conclude there is fire.'],
            ['Parārthānumāna', 'Inference for others', 'You explain all five Panchāvayava steps to convince another person.'],
          ],
          highlightCol: 0,
        },
      ],
    },
    {
      heading: 'Lesson 11.6: Chapter 11 Exam-Focused Revision Table',
      accent: 'emerald',
      content:
        'Scan this 11-term quick-recall table right before attempting the 12-question Chapter 11 assessment.',
      tables: [
        {
          caption: 'UGC NET Quick Recall — Anumāna Deep Dive (11 Key Terms)',
          headers: ['Concept', 'Key Point'],
          rows: [
            ['Paksha', 'Subject of inference'],
            ['Sadhya', 'Property to be proved'],
            ['Hetu', 'Reason / sign'],
            ['Sapaksha', 'Positive instance'],
            ['Vipaksha', 'Negative instance'],
            ['Vyapti', 'Invariable relationship'],
            ['Anvayi', 'Positive concomitance'],
            ['Vyatireki', 'Negative concomitance'],
            ['Panchāvayava', 'Five-membered inference (P–H–U–U–N)'],
            ['Svarthānumāna', 'Inference for oneself'],
            ['Parārthānumāna', 'Inference for others'],
          ],
          highlightCol: 1,
        },
      ],
      keyPoints: [
        'Unit VI Progress Checklist — Completed Chapters (11 Lessons): 1. Structure of arguments · 2. Categorical propositions · 3. Mood & figure · 4. Fallacies · 5. Uses of language · 6. Square of Opposition · 7. Deductive & inductive reasoning · 8. Analogies & Venn diagrams · 9. Pramanas · 10. Vyapti & Hetvabhasas · 11. Anumāna in Greater Depth.',
      ],
    },
    {
      heading: 'Lesson 12.1: What is a Venn Diagram? & 4 Basic Set Relationships',
      accent: 'blue',
      content:
        'A Venn diagram—developed by English logician and philosopher John Venn—uses circles to represent sets or categories and visually show whether they are completely included, partially overlapping, disjoint (separate), or identical. For example, Students and Teachers may overlap (people who are both), while Squares and Circles are disjoint.',
      diagrams: [
        {
          kind: 'venn-relations-trio',
          title: 'Basic Set Relationships (Inclusion, Overlap & Disjoint)',
        },
      ],
      tables: [
        {
          caption: 'All Four Basic Relationships Between Sets',
          headers: ['Relationship', 'Meaning', 'Example'],
          rows: [
            ['Disjoint Sets', 'No common members (No A is B)', 'Squares and Circles'],
            ['Subset (Complete Inclusion)', 'One set entirely inside another (All A are B)', 'All roses are flowers'],
            ['Partial Overlap', 'Share some members (Some A are B)', 'Some students are athletes'],
            ['Identical Sets', 'Both sets contain the exact same members', 'Squares ≡ equal-sided right-angled quadrilaterals'],
          ],
          highlightCol: 1,
        },
      ],
    },
    {
      heading: 'Lesson 12.2: A, E, I, O Categorical Propositions (Shading vs. X Rules)',
      accent: 'emerald',
      content:
        'In Boolean Venn diagrams for categorical logic, shading ALWAYS means an empty region (zero members exist there), and an X mark ALWAYS means at least one member exists there. Memorize all four standard diagrams below.',
      diagrams: [
        {
          kind: 'aeio-venn-grid',
          title: 'Standard Venn Diagrams for A, E, I, and O Propositions',
        },
      ],
      formulas: [
        {
          label: 'Quick Memory Trick — Shading vs. X',
          formula: 'Shading = EMPTY region (0 members)   |   X = EXISTS (≥ 1 member)',
          example: 'A: Shade S outside P · E: Shade intersection · I: X in intersection · O: X in S outside P',
          result: 'Memorize all 4 symbols',
          category: 'CORE RULE',
          accent: 'emerald',
        },
      ],
      tables: [
        {
          caption: 'Four Categorical Propositions & Venn Diagram Markings',
          headers: ['Type', 'Standard Form', 'Meaning', 'Venn Marking'],
          rows: [
            ['A', 'All S are P', 'Universal affirmative', 'Shade S-only region (outside P)'],
            ['E', 'No S are P', 'Universal negative', 'Shade the intersection (S ∩ P)'],
            ['I', 'Some S are P', 'Particular affirmative', 'Place X in the intersection (S ∩ P)'],
            ['O', 'Some S are not P', 'Particular negative', 'Place X in S-only region (outside P)'],
          ],
          highlightCol: 3,
        },
      ],
    },
    {
      heading: 'Lesson 12.3: Simple Venn Diagrams (Two-Category Validity)',
      accent: 'teal',
      content:
        'Simple Venn diagrams use two circles (or nested inclusion) to test direct two-statement inferences. A conclusion is valid ONLY if it MUST be true in every diagram arrangement consistent with the premises.',
      diagrams: [
        {
          kind: 'concentric-hierarchy',
          title: 'Simple Inclusion Check — Educated ⊃ Teachers ⊃ Professors',
          subtitle: 'All teachers are educated + All professors are teachers → All professors are educated (VALID).',
          layers: [
            { label: 'Educated', detail: 'Outer class (does NOT force all educated to be professors)', accent: 'blue' },
            { label: 'Teachers', detail: 'Inside Educated', accent: 'teal' },
            { label: 'Professors', detail: 'Inside Teachers → necessarily inside Educated ✓', accent: 'emerald' },
          ],
        },
      ],
      keyPoints: [
        'Conclusion 1 (“All professors are educated”): VALID — guaranteed by the premise diagram.',
        'Conclusion 2 (“All educated people are professors”): INVALID — the diagram does not force the outer circle to shrink inside the inner circle.',
      ],
    },
    {
      heading: 'Lesson 12.4: Multiple Venn Diagrams — Three-Circle 8-Region Method',
      accent: 'violet',
      content:
        'When an argument contains three categories (e.g., Students S, Teachers T, Researchers R), draw three overlapping circles. Together with the outside area, they create exactly 2³ = 8 distinct regions.',
      diagrams: [
        {
          kind: 'venn-three-circle',
          title: 'Three-Circle Venn Diagram — All 8 Distinct Regions',
          labels: ['Students (S)', 'Teachers (T)', 'Researchers (R)'],
        },
      ],
      tables: [
        {
          caption: 'Meaning of Each of the 8 Regions in a Three-Circle Venn Diagram',
          headers: ['#', 'Region', 'Meaning'],
          rows: [
            ['1', 'S only', 'Students who are neither teachers nor researchers'],
            ['2', 'T only', 'Teachers who are neither students nor researchers'],
            ['3', 'R only', 'Researchers who are neither students nor teachers'],
            ['4', 'S ∩ T only', 'Students and teachers, but NOT researchers'],
            ['5', 'T ∩ R only', 'Teachers and researchers, but NOT students'],
            ['6', 'S ∩ R only', 'Students and researchers, but NOT teachers'],
            ['7', 'S ∩ T ∩ R', 'Members of ALL three categories'],
            ['8', 'Outside all circles', 'People belonging to NONE of the three categories'],
          ],
          highlightCol: 1,
        },
      ],
    },
    {
      heading: 'Lesson 12.5: 5-Step Validity Method & Rules (Including Boundary X & Existential Import)',
      accent: 'amber',
      content:
        'Always draw the PREMISES first—never bend a diagram to make a desired conclusion look true. Draw universal statements (shading) BEFORE particular statements (X marks) so you see which sub-regions are already eliminated.',
      keyPoints: [
        'Step 1: Identify all categories appearing in the statements and conclusions.',
        'Step 2: Draw the required circles (2 circles for 2 terms, 3 circles for 3 terms).',
        'Step 3: Represent UNIVERSAL statements FIRST using shading.',
        'Step 4: Represent PARTICULAR statements using X marks.',
        'Step 5: Check whether the conclusion is NECESSARILY forced by the completed diagram.',
        'Existential Import Rule (Modern Boolean Logic): Universal statements (“All A are B”) do NOT assume A exists—so “Some A are not C” does not automatically follow from “All A are B; No B are C.”',
        'Boundary X Rule: If an X sits on a dividing boundary between two regions, its exact side is undetermined. Separate X marks from different statements may refer to DIFFERENT individuals.',
      ],
      tables: [
        {
          caption: 'Quick Symbol Reference Table for Venn Diagrams',
          headers: ['Rule / Statement', 'Exact Diagram Action'],
          rows: [
            ['All A are B', 'Shade the A-only region'],
            ['No A are B', 'Shade the intersection'],
            ['Some A are B', 'Put X in the intersection'],
            ['Some A are not B', 'Put X in A-only region'],
            ['Shaded region', 'Zero members exist there'],
            ['X in a region', 'At least one member exists there'],
            ['X on a boundary', 'Exact location undetermined between the two regions'],
          ],
          highlightCol: 1,
        },
      ],
    },
    {
      heading: 'Lesson 12.6: Worked & Advanced Solved Syllogism Questions',
      accent: 'rose',
      content:
        'Trace all five classic exam-style Venn diagram problems below. Notice how modern Boolean existential import and boundary-X uncertainty decide tricky options.',
      formulas: [
        {
          label: 'Example 1 — Doctors / Educated / Researchers',
          formula: 'All doctors are educated  ·  Some educated are researchers',
          example: 'C1: Some doctors are researchers (X could lie outside Doctors → FAILS).  C2: Some researchers are educated (direct conversion → FOLLOWS).',
          result: 'Only Conclusion 2 follows',
          category: 'SOLVED PYQ',
          accent: 'blue',
        },
        {
          label: 'Example 2 — Universal Exclusion + Existential Import',
          formula: 'All A are B  ·  No B are C',
          example: 'C1: No A are C (A inside B, B disjoint from C → FOLLOWS).  C2: Some A are not C (fails in modern Boolean logic because A is not guaranteed to exist).',
          result: 'Only Conclusion 1 follows',
          category: 'BOOLEAN TRAP',
          accent: 'rose',
        },
        {
          label: 'Advanced Q1 — Pens / Stationery / Expensive',
          formula: 'All pens are stationery  ·  Some stationery are expensive',
          example: 'C1: Some pens are expensive (overlap may stay outside pens → FAILS).  C2: Some expensive things are stationery (FOLLOWS).',
          result: 'Only Conclusion 2 follows',
          category: 'SOLVED PYQ',
          accent: 'teal',
        },
        {
          label: 'Advanced Q2 — No A are B · All C are A',
          formula: 'No A are B  ·  All C are A',
          example: 'C1: No C are B (C is trapped inside A, away from B → FOLLOWS).  C2: Some C are not B (C existence not guaranteed under Boolean logic).',
          result: 'Only Conclusion 1 follows',
          category: 'BOOLEAN TRAP',
          accent: 'amber',
        },
        {
          label: 'Advanced Q3 — Some A are B · All B are C',
          formula: 'Some A are B  ·  All B are C',
          example: 'The X in A∩B is forced inside C (so Some A are C ✓) AND those same B members belong to C (so Some C are B ✓).',
          result: 'BOTH Conclusions follow',
          category: 'SOLVED PYQ',
          accent: 'emerald',
        },
      ],
    },
    {
      heading: 'Lesson 12.7: Common Mistakes, Necessity vs. Possibility & Final Revision',
      accent: 'emerald',
      content:
        'Lock in the critical distinction between possibility (“may be true”) and necessity (“must be true”). Validity ALWAYS demands necessity across every diagram consistent with the premises.',
      keyPoints: [
        'Mistake 1: Assuming “All A are B” implies “All B are A” — FALSE.',
        'Mistake 2: Assuming “Some A are B” implies “Some B are not A” — FALSE.',
        'Mistake 3: Treating two separate X marks as guaranteed to be the same person — FALSE.',
        'Mistake 4: Assuming existence from universal statements under modern Boolean logic — FALSE.',
        'Mistake 5: Confusing shaded (empty) regions with populated regions.',
        'Mistake 6: Treating a merely possible conclusion as a valid (necessary) conclusion.',
        'Final Quick Facts: John Venn developed Venn diagrams · 2 circles = 4 regions, 3 circles = 8 regions · Shading = empty · X = ≥ 1 member · A/E/I/O = All / No / Some / Some…not.',
      ],
    },
    {
      heading: 'Lesson 14.1: Indian Logic Master Revision — Introduction & Six Pramāṇas (Plus 4 Anupalabdhi Types)',
      accent: 'violet',
      content:
        'This capstone revision chapter consolidates all of Indian Logic for UGC NET Paper 1: the six Pramāṇas (including the four classical subtypes of Anupalabdhi from Bhatta Mimamsa & Advaita Vedanta), the three separate Anumāna classifications, Pañcāvayava, Vyāpti, and all five Hetvābhāsas.',
      tables: [
        {
          caption: 'Three Core Epistemological Terms',
          headers: ['Sanskrit Term', 'Meaning', 'Smoke–Fire Example'],
          rows: [
            ['Pramā', 'Valid knowledge', 'Knowledge that the hill has fire'],
            ['Pramātā', 'Knower', 'You (the observer)'],
            ['Pramāṇa', 'Valid means / instrument of knowledge', 'Inference (Anumāna)'],
          ],
          highlightCol: 1,
        },
        {
          caption: 'Four Commonly Taught Forms of Anupalabdhi (Bhatta Mimamsa & Advaita Vedanta)',
          headers: ['Type', 'Meaning'],
          rows: [
            ['Svabhāvānupalabdhi', 'Non-perception of an object through its own nature'],
            ['Kāraṇānupalabdhi', 'Non-perception of a cause, indicating absence of its effect'],
            ['Vyāpakānupalabdhi', 'Non-perception of an all-pervading / universally associated condition'],
            ['Viruddhānupalabdhi', 'Non-perception of something incompatible with the object'],
          ],
          highlightCol: 0,
        },
      ],
      diagrams: [
        {
          kind: 'concept-tree',
          title: 'Six Pramāṇas — Complete Quick-Recall Map',
          root: 'Six Pramāṇas (Means of Valid Knowledge)',
          branches: [
            { label: '1. Pratyakṣa', subtitle: 'Perception', accent: 'blue', items: ['Laukika (ordinary)', 'Alaukika: Sāmānyalakṣaṇa, Jñānalakṣaṇa, Yogaja'] },
            { label: '2. Anumāna', subtitle: 'Inference', accent: 'violet', items: ['Paksha, Sadhya, Hetu, Vyapti, Sapaksha, Vipaksha', '5 steps: P–H–U–U–N'] },
            { label: '3. Upamāna', subtitle: 'Comparison', accent: 'teal', items: ['Word–object link via similarity (gavaya / cow)'] },
            { label: '4. Śabda', subtitle: 'Verbal testimony', accent: 'emerald', items: ['Āpta (trustworthy speaker)', 'Vaidika & Laukika'] },
            { label: '5. Arthāpatti', subtitle: 'Postulation', accent: 'amber', items: ['Reconciles conflicting facts (Devadatta eating at night)'] },
            { label: '6. Anupalabdhi', subtitle: 'Non-apprehension', accent: 'rose', items: ['Absence of a book on an empty table', '4 subtypes (Bhatta / Advaita)'] },
          ],
        },
      ],
    },
    {
      heading: 'Lesson 14.2: Three Separate Classification Systems of Anumāna',
      accent: 'blue',
      content:
        'A frequent UGC NET trap is mixing up the three different ways Nyaya classifies inference. Keep each triad cleanly separated: Purpose, Cause–Effect Nature, and Vyāpti Concomitance.',
      diagrams: [
        {
          kind: 'concept-tree',
          title: 'Never Mix These 3 Classification Systems of Anumāna',
          root: 'Classifications of Anumāna (Nyaya)',
          branches: [
            {
              label: 'A. By Purpose',
              subtitle: 'For whom?',
              accent: 'blue',
              items: [
                'Svarthānumāna — inference for oneself',
                'Parārthānumāna — inference for others (5 steps)',
              ],
            },
            {
              label: 'B. By Cause–Effect Relation',
              subtitle: 'Causal direction',
              accent: 'emerald',
              items: [
                'Pūrvavat — cause → effect (dark clouds → rain)',
                'Śeṣavat — effect → cause (flooded river → rain)',
                'Sāmānyatodṛṣṭa — general observation (sun position → movement)',
              ],
            },
            {
              label: 'C. By Concomitance (Vyāpti)',
              subtitle: 'Positive / Negative',
              accent: 'violet',
              items: [
                'Anvayi — positive concomitance',
                'Vyatireki — negative concomitance',
                'Anvaya-Vyatireki — both positive & negative',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Lesson 14.3: Schools × Accepted Pramāṇas (1 → 6 Ladder) & Pañcāvayava',
      accent: 'emerald',
      content:
        'Lock in the exact 1–2–3–4–5–6 count sequence for matching questions, remembering that Nyaya accepts 4 (Pratyakṣa, Anumāna, Upamāna, Śabda) and Advaita Vedanta & Bhatta Mimamsa accept all 6.',
      diagrams: [
        {
          kind: 'bar-chart',
          title: 'Pramāṇas Accepted by Major Indian Schools (1 → 6)',
          subtitle: 'Standard UGC NET textbook classification (note internal variations exist in sub-schools)',
          unit: ' Pramāṇas',
          bars: [
            { label: 'Charvaka', value: 1, color: 'rose' },
            { label: 'Buddhist & Vaisheshika', value: 2, color: 'amber' },
            { label: 'Samkhya & Yoga', value: 3, color: 'teal' },
            { label: 'Nyaya', value: 4, color: 'blue' },
            { label: 'Prabhakara Mimamsa', value: 5, color: 'violet' },
            { label: 'Bhatta Mimamsa & Advaita Vedanta', value: 6, color: 'emerald' },
          ],
        },
        {
          kind: 'argument-flow',
          title: 'Pañcāvayava Worked Example (P–H–U–U–N)',
          premises: [
            '1. Pratijñā (Proposition): The hill has fire.',
            '2. Hetu (Reason): Because it has smoke.',
            '3. Udāharaṇa (Example): Wherever there is smoke, there is fire, as in a kitchen.',
            '4. Upanaya (Application): The hill has smoke of that kind.',
          ],
          conclusion: '5. Nigamana (Conclusion): Therefore, the hill has fire.',
        },
      ],
    },
    {
      heading: 'Lesson 14.4: Vyāpti & All Five Hetvābhāsas (Updated Examples)',
      accent: 'rose',
      content:
        'Compare Vyāpti’s positive (Anvaya) and negative (Vyatireka) aspects alongside the five classical Hetvābhāsas (S–V–S–A–B) and their subtypes.',
      formulas: [
        {
          label: '1. Savyabhichāra (Irregular Reason)',
          formula: '“Sound is eternal because it is knowable.”',
          example: 'Three types: Sādhāraṇa (in both +/− cases), Asādhāraṇa (in Paksha only), Anupasaṃhāri (too inclusive to compare).',
          result: 'Irregular / Inconclusive',
          category: 'S–V–S–A–B · 1',
          accent: 'amber',
        },
        {
          label: '2. Viruddha (Contradictory Reason)',
          formula: '“Sound is eternal because it is produced.”',
          example: 'Being produced actually establishes non-eternality—the exact opposite of eternality.',
          result: 'Proves the opposite',
          category: 'S–V–S–A–B · 2',
          accent: 'rose',
        },
        {
          label: '3. Satpratipakṣa (Counterbalanced Reason)',
          formula: 'One inference opposed by an equally strong competing inference',
          example: 'Reason A supports conclusion P while Reason B equally supports ¬P.',
          result: 'Counterbalanced',
          category: 'S–V–S–A–B · 3',
          accent: 'violet',
        },
        {
          label: '4. Asiddha (Unestablished Reason)',
          formula: '“The sky-lotus is fragrant because it is a lotus.”',
          example: 'Three types: Āśrayāsiddha (unestablished locus), Svarūpāsiddha (reason absent in subject), Vyāpyatvāsiddha (pervasion unestablished).',
          result: 'Unestablished',
          category: 'S–V–S–A–B · 4',
          accent: 'blue',
        },
        {
          label: '5. Bādhita (Contradicted Reason)',
          formula: '“Fire is cold because it is a substance.”',
          example: 'Direct perception proves ordinary fire is hot, overriding the inference.',
          result: 'Contradicted by stronger knowledge',
          category: 'S–V–S–A–B · 5',
          accent: 'teal',
        },
      ],
    },
    {
      heading: 'Lesson 14.5: 7 High-Yield Exam Distinctions & Final Revision Chart',
      accent: 'amber',
      content:
        'Use this single-page distinction sheet and final revision chart right before attempting the 15-question Indian Logic practice test.',
      tables: [
        {
          caption: '7 Frequently Tested Exam Distinctions (Indian Logic)',
          headers: ['Pair', 'Exact Difference'],
          rows: [
            ['Pratyakṣa vs. Anumāna', 'Direct perception vs. inference'],
            ['Upamāna vs. Śabda', 'Comparison vs. verbal testimony'],
            ['Arthāpatti vs. Anumāna', 'Postulation to reconcile facts vs. inference from established Vyāpti'],
            ['Anupalabdhi vs. Pratyakṣa', 'Knowledge of absence vs. direct perception of presence'],
            ['Vyāpti vs. Hetu', 'Invariable relation vs. inferential reason'],
            ['Viruddha vs. Bādhita', 'Reason proves the opposite vs. conclusion contradicted by stronger knowledge'],
            ['Savyabhichāra vs. Asiddha', 'Irregular reason vs. unestablished reason'],
          ],
          highlightCol: 0,
        },
      ],
      keyPoints: [
        'Six Pramāṇas: Pratyakṣa (Perception) · Anumāna (Inference) · Upamāna (Comparison) · Śabda (Testimony) · Arthāpatti (Postulation) · Anupalabdhi (Non-apprehension).',
        'Five Hetvābhāsas (S–V–S–A–B): Savyabhichāra (Irregular) · Viruddha (Contradictory) · Satpratipakṣa (Counterbalanced) · Asiddha (Unestablished) · Bādhita (Contradicted).',
        'Five Members of Inference (P–H–U–U–N): Pratijñā → Hetu → Udāharaṇa → Upanaya → Nigamana.',
      ],
    },
    {
      heading: 'Lesson 15.1: Deduction (Certainty) vs. Induction (Probability) — Core Examples',
      accent: 'blue',
      content:
        'Reasoning is arriving at a conclusion from one or more premises. This comprehensive evaluation chapter focuses on identifying, distinguishing, evaluating, and testing deductive and inductive arguments the way UGC NET Paper 1 examines them.',
      diagrams: [
        {
          kind: 'concept-tree',
          title: 'Fundamental Contrast — Deduction vs. Induction',
          root: 'Evaluating Logical Arguments',
          branches: [
            {
              label: 'Deductive Reasoning',
              subtitle: 'Certainty · Necessity',
              accent: 'blue',
              items: [
                'Evaluated by Validity & Soundness',
                'Failure terms: Invalid / Unsound',
                'Categorical syllogism (Socrates is mortal)',
                'Mathematical proof (÷ 4 ⇒ even)',
                'Conditional (Modus Ponens)',
              ],
            },
            {
              label: 'Inductive Reasoning',
              subtitle: 'Probability · Support',
              accent: 'emerald',
              items: [
                'Evaluated by Strength & Cogency',
                'Failure terms: Weak / Uncogent',
                'Generalisation, Prediction, Analogy',
                'Causal reasoning & Statistical inference',
                'Strong induction can still have a false conclusion',
              ],
            },
          ],
        },
      ],
      formulas: [
        {
          label: 'Modus Ponens (Valid Deductive Form)',
          formula: 'If it rains, the ground becomes wet.  ·  It is raining.  →  The ground becomes wet.',
          example: 'Mathematical example: If divisible by 4 ⇒ even; 20 is divisible by 4 ⇒ 20 is even.',
          result: 'DEDUCTIVE (Necessary)',
          category: 'DEDUCTION',
          accent: 'blue',
        },
        {
          label: 'Inductive Analogy (Probable Support)',
          formula: 'Earth has liquid water & supports life  ·  Another planet has similar conditions  →  May support life',
          example: 'Similarity supports the conclusion probabilistically without proving it.',
          result: 'INDUCTIVE (Probable)',
          category: 'INDUCTION',
          accent: 'emerald',
        },
      ],
    },
    {
      heading: 'Lesson 15.2: Complete Deductive vs. Inductive Comparison',
      accent: 'emerald',
      content:
        'Note that “general-to-particular” and “particular-to-general” are helpful introductory patterns, NOT absolute rules. Deduction and induction are distinguished primarily by the kind of support the premises are intended to provide.',
      tables: [
        {
          caption: 'Deductive vs. Inductive Reasoning — 7-Basis Comparison',
          headers: ['Basis', 'Deductive Reasoning', 'Inductive Reasoning'],
          rows: [
            ['Aim', 'Necessity', 'Probability'],
            ['Typical Movement', 'Often general → particular', 'Often particular → general'],
            ['Evaluation Test', 'Validity / Invalidity', 'Strength / Weakness'],
            ['Best Result', 'Soundness', 'Cogency'],
            ['Failure Label', 'Unsoundness', 'Uncogency'],
            ['Conclusion Guarantee', 'Must follow if valid & premises true', 'Likely to follow (not guaranteed)'],
            ['Classic Example', 'Mathematical proof', 'Scientific generalisation'],
          ],
          highlightCol: 1,
        },
      ],
    },
    {
      heading: 'Lesson 15.3: Validity & Soundness Matrix (4 Combinations)',
      accent: 'violet',
      content:
        'Validity checks logical form—whether it is impossible for true premises to produce a false conclusion. Soundness requires BOTH validity AND actually true premises. Every sound argument is valid, but NOT every valid argument is sound!',
      tables: [
        {
          caption: 'Four Possible Combinations — Validity × Premise Truth → Soundness',
          headers: ['Validity (Form)', 'Truth of Premises', 'Result'],
          rows: [
            ['Valid', 'All premises TRUE', 'SOUND'],
            ['Valid', 'At least one premise FALSE', 'Unsound'],
            ['Invalid', 'All premises TRUE', 'Unsound'],
            ['Invalid', 'At least one premise FALSE', 'Unsound'],
          ],
          highlightCol: 2,
        },
      ],
      diagrams: [
        {
          kind: 'concentric-hierarchy',
          title: 'Visual Check — Sound ⊂ Valid ⊂ Deductive',
          subtitle: 'Only 1 of the 4 combinations (Valid + All True) produces a Sound argument.',
          layers: [
            { label: 'Deductive Arguments', detail: '4 possible validity × truth combinations', accent: 'blue' },
            { label: 'Valid Arguments', detail: 'True premises can NEVER yield a false conclusion', accent: 'violet' },
            { label: 'Sound Arguments', detail: 'Valid + ALL premises factually TRUE ✓', accent: 'emerald' },
          ],
        },
      ],
    },
    {
      heading: 'Lesson 15.4: Inductive Strength Factors, Cogency & Uncogency',
      accent: 'teal',
      content:
        'An inductive argument is cogent ONLY when it is strong AND all its premises are true. If it is weak OR has even one false premise, it is uncogent. Crucially, a large sample alone does NOT guarantee strength—a biased sample still yields a weak generalisation!',
      keyPoints: [
        'Factor 1 — Sample Size: Larger samples generally provide stronger support.',
        'Factor 2 — Representativeness: The sample must accurately reflect the target population (avoid bias!).',
        'Factor 3 — Relevant Evidence: Evidence must connect directly to the conclusion.',
        'Factor 4 — Consistency: Independent observations should point to the same result.',
        'Factor 5 — Alternative Explanations: Other possible causes must be ruled out.',
      ],
      tables: [
        {
          caption: 'Parallel Standards — Unsoundness vs. Uncogency',
          headers: ['Deductive Reasoning', 'Inductive Reasoning'],
          rows: [
            ['Validity (all-or-nothing)', 'Strength (degree of support)'],
            ['Soundness = Valid + True premises', 'Cogency = Strong + True premises'],
            ['Unsoundness (invalid OR false premise)', 'Uncogency (weak OR false premise)'],
          ],
          highlightCol: 1,
        },
      ],
    },
    {
      heading: 'Lesson 15.5: Evaluating All 5 Inductive Types & 6-Step Exam Workflow',
      accent: 'amber',
      content:
        'Use the evaluation checklist below to judge any inductive argument and follow the 6-step workflow for evaluating any exam argument from scratch.',
      tables: [
        {
          caption: 'Five Major Types of Inductive Reasoning — How to Evaluate Each',
          headers: ['Type', 'Meaning', 'What to Check in Evaluation'],
          rows: [
            ['Generalisation', 'Particular cases → general rule', 'Sample size, selection & representativeness'],
            ['Analogy', 'Shared similarities → further similarity', 'Are similarities relevant? Do key differences undermine it?'],
            ['Prediction', 'Past observations → future expectation', 'Is the pattern stable? Have conditions changed?'],
            ['Causal Inference', 'Observed link → cause-and-effect claim', 'Alternative causes, timing & evidence (Correlation ≠ Causation)'],
            ['Statistical Inference', 'Sample data → population estimate', 'Sampling method, size, margin of error & possible bias'],
          ],
          highlightCol: 2,
        },
      ],
      diagrams: [
        {
          kind: 'argument-flow',
          title: '6-Step Exam Method for Evaluating Any Argument',
          premises: [
            '1. Identify the premises (statements offered as evidence or reasons).',
            '2. Identify the conclusion (what the speaker tries to establish).',
            '3. Classify intended reasoning: necessary (deductive) or probable (inductive)?',
            '4. Apply the right test: Validity (deduction) or Strength (induction).',
            '5. Check factual truth / support of the premises.',
          ],
          conclusion: '6. Final verdict: Sound / Unsound (deduction)  OR  Cogent / Uncogent (induction).',
        },
      ],
    },
    {
      heading: 'Lesson 15.6: Frequently Confused Concepts & Last-Minute Revision Sheet',
      accent: 'rose',
      content:
        'Remember: a statement can be factually true even inside an invalid argument, and a conclusion can be true by coincidence even when the premises fail to support it. Scan the 10-row trigger sheet below before the 12-question Chapter 15 quiz.',
      tables: [
        {
          caption: '5 Frequently Confused Exam Questions',
          headers: ['Concept', 'Exact Question It Asks'],
          rows: [
            ['Validity', 'Does the conclusion follow necessarily?'],
            ['Truth', 'Is an individual statement factually correct?'],
            ['Soundness', 'Is the deduction valid with all true premises?'],
            ['Strength', 'How much probable support do the premises provide?'],
            ['Cogency', 'Is the induction strong with all true premises?'],
          ],
          highlightCol: 1,
        },
        {
          caption: 'Last-Minute Trigger Sheet (10 Instant Exam Cues)',
          headers: ['If the Question Mentions…', 'Think Of…'],
          rows: [
            ['Necessary conclusion', 'Deduction'],
            ['Probable conclusion', 'Induction'],
            ['Premises cannot be true & conclusion false', 'Validity'],
            ['Valid + true premises', 'Soundness'],
            ['Degree of support', 'Inductive strength'],
            ['Strong + true premises', 'Cogency'],
            ['Sample to population', 'Statistical inference'],
            ['Similarity between cases', 'Analogy'],
            ['Past pattern to future event', 'Prediction'],
            ['Cause-and-effect relationship', 'Causal inference'],
          ],
          highlightCol: 1,
        },
      ],
    },
    {
      heading: '1. Categorical Logic & Classical Square of Opposition',
      content:
        'Categorical propositions fall into four standard forms: A (Universal Affirmative: All S are P), E (Universal Negative: No S are P), I (Particular Affirmative: Some S are P), and O (Particular Negative: Some S are not P). Term distribution follows ASEBINOP: A distributes Subject, E distributes Both, I distributes Neither, O distributes Predicate.',
      diagrams: [
        {
          kind: 'square-of-opposition',
          title: 'Classical Square of Opposition',
        },
        {
          kind: 'aeio-venn-grid',
          title: 'Quick Venn Diagram Reference (A, E, I, O)',
        },
      ],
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
