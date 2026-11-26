import type { PyqPaper } from '../../src/types/esphere.ts';

export interface SeedPyqEntry {
  meta: PyqPaper;
  content: string;
}

export const SEED_PYQS: SeedPyqEntry[] = [
  {
    meta: {
      id: 'pyq-ugc-net-2024-dec-p2',
      examId: 'ugc-net',
      paperLabel: 'Paper 2 (Code 87)',
      year: 2024,
      month: 'December',
      shift: 'Shift 2',
      title: 'NTA UGC NET Computer Science & Applications — Dec 2024 Memory & Official Pack',
      uploaderName: 'E-Sphere Academic Desk',
      notes: 'High-weightage numericals from TOC, DBMS normalization, CPU scheduling, and Computer Graphics clipping.',
      fileName: 'ugc-net-cs-dec-2024-paper2.md',
      fileExt: 'md',
      fileSizeBytes: 1420,
      uploadedAt: '2025-01-12T10:30:00.000Z',
    },
    content: `# NTA UGC NET Computer Science & Applications (Code 87)
> Session: December 2024 | Shift 2 | Paper 2

## Selected Representative PYQs with Official Answer Keys

1. **In a connected planar graph with 10 vertices and 15 edges, how many regions (faces) exist?**
   - A. 5
   - B. 6
   - C. 7
   - D. 8
   - **Answer:** C (Euler Formula: V - E + F = 2 => 10 - 15 + F = 2 => F = 7)

2. **Which normal form guarantees both lossless-join and dependency-preserving decomposition for every relational schema?**
   - A. 2NF
   - B. 3NF
   - C. BCNF
   - D. 4NF
   - **Answer:** B (3NF always admits a lossless, dependency-preserving synthesis.)

3. **In Cohen-Sutherland 2D line clipping, when is a line segment trivially accepted?**
   - A. Bitwise AND of both endpoint outcodes is non-zero
   - B. Bitwise OR of both endpoint outcodes is 0000
   - C. Bitwise XOR of both endpoint outcodes is 1111
   - D. Both endpoints lie on the clipping boundary
   - **Answer:** B (Both outcodes are 0000 => inside clip window.)

4. **Which class of languages is closed under Complement but NOT under Union?**
   - A. Regular Languages
   - B. Deterministic Context-Free Languages (DCFL)
   - C. General Context-Free Languages (CFL)
   - D. Recursively Enumerable Languages
   - **Answer:** B (DCFLs are closed under complementation, not union or intersection.)
`,
  },
  {
    meta: {
      id: 'pyq-ugc-net-2024-jun-p1',
      examId: 'ugc-net',
      paperLabel: 'Paper 1',
      year: 2024,
      month: 'June',
      shift: 'Shift 1 (Re-Exam)',
      title: 'NTA UGC NET Paper 1 General Aptitude — June 2024 Solved Set',
      uploaderName: 'E-Sphere Academic Desk',
      notes: 'Covers Teaching Levels, Sampling Errors, Square of Opposition, Indian Logic Pramanas, ICT, and NEP 2020.',
      fileName: 'ugc-net-paper1-june-2024.md',
      fileExt: 'md',
      fileSizeBytes: 1280,
      uploadedAt: '2024-09-05T14:00:00.000Z',
    },
    content: `# NTA UGC NET Paper 1 — General Teaching & Research Aptitude
> Session: June 2024 | Shift 1

## Selected Official PYQs with Explanations

1. **SWAYAM courses are delivered through how many structured quadrants?**
   - A. 2
   - B. 3
   - C. 4
   - D. 5
   - **Answer:** C (Video lectures, downloadable reading material, self-assessment quizzes, online discussion forum.)

2. **In Classical Indian Logic (Nyaya), invariable concomitance between Hetu and Sadhya is called:**
   - A. Paksha
   - B. Vyapti
   - C. Upamana
   - D. Arthapatti
   - **Answer:** B (Vyapti is the universal relation linking reason to conclusion.)

3. **Which pollutant is NOT included in India's 8-pollutant National Air Quality Index (AQI)?**
   - A. PM2.5
   - B. Carbon Dioxide (CO2)
   - C. Ground-level Ozone (O3)
   - D. Ammonia (NH3)
   - **Answer:** B (AQI tracks PM10, PM2.5, NO2, SO2, CO, O3, NH3, and Pb.)
`,
  },
  {
    meta: {
      id: 'pyq-ugc-net-2023-dec-p2',
      examId: 'ugc-net',
      paperLabel: 'Paper 2 (Code 87)',
      year: 2023,
      month: 'December',
      shift: 'Shift 1',
      title: 'NTA UGC NET Computer Science (Code 87) — December 2023 Question Sheet',
      uploaderName: 'Ananya Verma (M.Tech CS)',
      notes: 'Heavy focus on Software Engineering COCOMO/Cyclomatic Complexity, OS Disk Scheduling, and AI A* heuristics.',
      fileName: 'ugc-net-cs-dec-2023-paper2.md',
      fileExt: 'md',
      fileSizeBytes: 1180,
      uploadedAt: '2024-01-18T11:20:00.000Z',
    },
    content: `# NTA UGC NET Computer Science & Applications (Code 87)
> Session: December 2023 | Shift 1

## High-Yield Questions & Keys

1. **A program flow graph has 14 edges, 10 nodes, and 1 connected component. Its McCabe Cyclomatic Complexity is:**
   - A. 4
   - B. 5
   - C. 6
   - D. 7
   - **Answer:** C (V(G) = E - N + 2P = 14 - 10 + 2 = 6.)

2. **In Fuzzy Sets, if μ_A(x) = 0.7 and μ_B(x) = 0.4, what is μ_(A ∩ B)(x)?**
   - A. 0.3
   - B. 0.4
   - C. 0.7
   - D. 1.0
   - **Answer:** B (Standard Fuzzy intersection takes min(0.7, 0.4) = 0.4.)

3. **The maximum channel utilization of Pure ALOHA occurs at G = 0.5 and equals:**
   - A. 18.4%
   - B. 36.8%
   - C. 50.0%
   - D. 63.2%
   - **Answer:** A (1 / (2e) ≈ 18.4%.)
`,
  },
  {
    meta: {
      id: 'pyq-gate-2025-feb-cs',
      examId: 'gate-cs',
      paperLabel: 'GATE CS',
      year: 2025,
      month: 'February',
      shift: 'Forenoon (Set 1)',
      title: 'GATE Computer Science & IT — February 2025 Key Numericals & Solutions',
      uploaderName: 'Rohan Kulkarni (GATE AIR 142)',
      notes: 'Covers COA cache tag directory math, SQL correlated subqueries, B+ tree order, and TCP congestion window NATs.',
      fileName: 'gate-cs-feb-2025-set1.md',
      fileExt: 'md',
      fileSizeBytes: 1210,
      uploadedAt: '2025-02-22T09:15:00.000Z',
    },
    content: `# GATE Computer Science & IT (CS)
> Session: February 2025 | Forenoon Set 1

## Representative NAT & MCQ Solutions

1. **A 32-bit physical address space uses a 32 KB 2-way set-associative cache with 64-byte blocks. How many tag bits are required?**
   - Block offset = log2(64) = 6 bits.
   - Number of cache blocks = 32 KB / 64 B = 512 blocks.
   - Number of sets = 512 / 2 = 256 => 8 set index bits.
   - **Answer:** 32 - 8 - 6 = **18 bits**.

2. **If a parent process calls fork() three times consecutively in a loop, how many NEW child processes are spawned?**
   - Total processes = 2^3 = 8.
   - Subtract original parent => **7 child processes**.

3. **In TCP congestion control, cwnd = 24 MSS when 3 Duplicate ACKs arrive (Fast Recovery). What are the updated ssthresh and cwnd?**
   - **Answer:** ssthresh = 12 MSS, cwnd = 12 MSS (Fast Recovery halves cwnd rather than dropping to 1 MSS).
`,
  },
];
