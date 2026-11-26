export interface VerifiedVideoEntry {
  videoId: string;
  youtubeUrl: string;
  title: string;
  channel: string;
  duration: string;
}

/**
 * 51 distinct, oEmbed-verified YouTube lectures mapped 1-to-1 to every
 * Core CS topic (20) and every UGC NET Paper 1 / Paper 2 & GATE CS unit (31).
 */
export const VERIFIED_YOUTUBE_VIDEOS: Record<string, VerifiedVideoEntry> = {
  "dsa-asymptotic-big-o": {
    "videoId": "A03oI0znAoc",
    "youtubeUrl": "https://www.youtube.com/watch?v=A03oI0znAoc",
    "title": "1.8.1 Asymptotic Notations Big Oh - Omega - Theta #1",
    "channel": "Abdul Bari",
    "duration": "15:46"
  },
  "dsa-comparison-sorting": {
    "videoId": "mB5HXBb_HY8",
    "youtubeUrl": "https://www.youtube.com/watch?v=mB5HXBb_HY8",
    "title": "2.7.2.  Merge Sort Algorithm",
    "channel": "Abdul Bari",
    "duration": "20:23"
  },
  "dsa-trees-graphs": {
    "videoId": "XB4MIexjvY0",
    "youtubeUrl": "https://www.youtube.com/watch?v=XB4MIexjvY0",
    "title": "3.6 Dijkstra Algorithm - Single Source Shortest Path - Greedy Method",
    "channel": "Abdul Bari",
    "duration": "18:35"
  },
  "os-cpu-scheduling": {
    "videoId": "MZdVAVMgNpA",
    "youtubeUrl": "https://www.youtube.com/watch?v=MZdVAVMgNpA",
    "title": "L-2.3: First Come First Serve(FCFS) CPU Scheduling Algorithm with Example",
    "channel": "Gate Smashers",
    "duration": "10:34"
  },
  "os-deadlocks-sync": {
    "videoId": "rWFH6PLOIEI",
    "youtubeUrl": "https://www.youtube.com/watch?v=rWFH6PLOIEI",
    "title": "L-4.1: DEADLOCK concept | Example | Necessary condition | Operating System",
    "channel": "Gate Smashers",
    "duration": "12:21"
  },
  "os-virtual-memory": {
    "videoId": "o2_iCzS9-ZQ",
    "youtubeUrl": "https://www.youtube.com/watch?v=o2_iCzS9-ZQ",
    "title": "L-5.19: Virtual Memory | Page fault | Significance of virtual memory | Operating System",
    "channel": "Gate Smashers",
    "duration": "20:18"
  },
  "dbms-normalization": {
    "videoId": "EGEwkad_llA",
    "youtubeUrl": "https://www.youtube.com/watch?v=EGEwkad_llA",
    "title": "Lec-33: All Normal Forms with Real life examples | 1NF 2NF 3NF BCNF 4NF 5NF | All in One",
    "channel": "Gate Smashers",
    "duration": "11:15"
  },
  "dbms-sql-indexing": {
    "videoId": "aZjYr87r1b8",
    "youtubeUrl": "https://www.youtube.com/watch?v=aZjYr87r1b8",
    "title": "10.2  B Trees and B+ Trees. How they are useful in Databases",
    "channel": "Abdul Bari",
    "duration": "39:41"
  },
  "dbms-acid-transactions": {
    "videoId": "-GS0OxFJsYQ",
    "youtubeUrl": "https://www.youtube.com/watch?v=-GS0OxFJsYQ",
    "title": "Lec-88: ACID Properties of a Transaction | Database Management System",
    "channel": "Gate Smashers",
    "duration": "13:58"
  },
  "cn-tcp-handshake": {
    "videoId": "qIEHUUt2Wfc",
    "youtubeUrl": "https://www.youtube.com/watch?v=qIEHUUt2Wfc",
    "title": "Lec-71: TCP connection Establishment and connection Termination | Transport layer",
    "channel": "Gate Smashers",
    "duration": "15:12"
  },
  "cn-ip-routing": {
    "videoId": "jNC1DOO6zK8",
    "youtubeUrl": "https://www.youtube.com/watch?v=jNC1DOO6zK8",
    "title": "Lec -21: Subnet in CIDR addressing with Easiest Example | Subnet in IP Addressing",
    "channel": "Gate Smashers",
    "duration": "15:27"
  },
  "cn-http-dns-tls": {
    "videoId": "j9QmMEWmcfo",
    "youtubeUrl": "https://www.youtube.com/watch?v=j9QmMEWmcfo",
    "title": "SSL, TLS, HTTPS Explained",
    "channel": "ByteByteGo",
    "duration": "5:54"
  },
  "oop-dynamic-dispatch": {
    "videoId": "oIV2KchSyGQ",
    "youtubeUrl": "https://www.youtube.com/watch?v=oIV2KchSyGQ",
    "title": "Virtual Functions in C++",
    "channel": "The Cherno",
    "duration": "6:45"
  },
  "oop-solid-python": {
    "videoId": "pTB30aXS77U",
    "youtubeUrl": "https://www.youtube.com/watch?v=pTB30aXS77U",
    "title": "Uncle Bob’s SOLID Principles Made Easy 🍀 - In Python!",
    "channel": "ArjanCodes",
    "duration": "19:09"
  },
  "sys-caching-hashing": {
    "videoId": "zaRkONvyGr8",
    "youtubeUrl": "https://www.youtube.com/watch?v=zaRkONvyGr8",
    "title": "What is CONSISTENT HASHING and Where is it used?",
    "channel": "Gaurav Sen",
    "duration": "10:50"
  },
  "sys-sharding-cap": {
    "videoId": "BHqjEjzAicA",
    "youtubeUrl": "https://www.youtube.com/watch?v=BHqjEjzAicA",
    "title": "CAP Theorem Simplified",
    "channel": "ByteByteGo",
    "duration": "5:33"
  },
  "coa-digital-pipelining": {
    "videoId": "nv0yAm5gc-E",
    "youtubeUrl": "https://www.youtube.com/watch?v=nv0yAm5gc-E",
    "title": "L-4.2: Pipelining Introduction and structure | Computer Organisation",
    "channel": "Gate Smashers",
    "duration": "3:54"
  },
  "toc-automata-compilers": {
    "videoId": "58N2N7zJGrQ",
    "youtubeUrl": "https://www.youtube.com/watch?v=58N2N7zJGrQ",
    "title": "Introduction to Theory of Computation",
    "channel": "Neso Academy",
    "duration": "11:35"
  },
  "se-sdlc-testing": {
    "videoId": "ASrMUd0p9fE",
    "youtubeUrl": "https://www.youtube.com/watch?v=ASrMUd0p9fE",
    "title": "Comparison of All SDLC Models | Waterfall, Iterative, Prototype, Spiral, Increment, RAD, Agile etc.",
    "channel": "Gate Smashers",
    "duration": "9:27"
  },
  "ai-search-ml": {
    "videoId": "tvAh0JZF2YE",
    "youtubeUrl": "https://www.youtube.com/watch?v=tvAh0JZF2YE",
    "title": "Lec-20: A* algorithm in AI (artificial intelligence) in HINDI | A* algorithm with example",
    "channel": "Gate Smashers",
    "duration": "14:34"
  },
  "net-p1-u1": {
    "videoId": "tD1rO1NRC88",
    "youtubeUrl": "https://www.youtube.com/watch?v=tD1rO1NRC88",
    "title": "UGC NET Paper 1 | Teaching Aptitude For UGC NET | UGC NET Paper 1 Teaching Aptitude By Masroor Sir",
    "channel": "Adda247 UGC NET ",
    "duration": "2:26:49"
  },
  "net-p1-u2": {
    "videoId": "mGxXRsh6oQk",
    "youtubeUrl": "https://www.youtube.com/watch?v=mGxXRsh6oQk",
    "title": "UGC NET Paper 1 | Research Aptitude For UGC NET | UGC NET Paper 1 Research Aptitude By Masroor Sir",
    "channel": "Adda247 UGC NET ",
    "duration": "1:48:40"
  },
  "net-p1-u3": {
    "videoId": "rHCmyG3Pmpg",
    "youtubeUrl": "https://www.youtube.com/watch?v=rHCmyG3Pmpg",
    "title": "Can You Solve Reading Comprehension in 5 Minutes? Try These 4 Mind Blowing Tricks! UGC NET Paper 1",
    "channel": "Arpita Karwa",
    "duration": "13:41"
  },
  "net-p1-u4": {
    "videoId": "QgG4yq-g6ps",
    "youtubeUrl": "https://www.youtube.com/watch?v=QgG4yq-g6ps",
    "title": "UGC NET Paper 1 | Communication UGC NET Paper 1 | Communication UGC NET Paper 1 Questions By Anshika",
    "channel": "UGC NET Testbook",
    "duration": "50:23"
  },
  "net-p1-u5": {
    "videoId": "C-XuIGMj9L0",
    "youtubeUrl": "https://www.youtube.com/watch?v=C-XuIGMj9L0",
    "title": "UGC NET Paper 1 | UGC NET Paper 1 Maths & Reasoning Questions | UGC NET Paper 1 Preparation By Priti",
    "channel": "UGC NET Testbook",
    "duration": "53:06"
  },
  "net-p1-u6": {
    "videoId": "VxtIbJvHzLA",
    "youtubeUrl": "https://www.youtube.com/watch?v=VxtIbJvHzLA",
    "title": "UGC NET Paper 1 | Indian Logic UGC NET Paper 1 | UGC NET Paper 1 Indian Logic Tricks By Priti Mam",
    "channel": "UGC NET Testbook",
    "duration": "59:59"
  },
  "net-p1-u7": {
    "videoId": "E0lmBPZA_Kk",
    "youtubeUrl": "https://www.youtube.com/watch?v=E0lmBPZA_Kk",
    "title": "UGC NET Paper 1 | Data Interpretation UGC NET Paper 1 | DI For UGC NET PYQs By Priti Mam",
    "channel": "UGC NET Testbook",
    "duration": "2:15:55"
  },
  "net-p1-u8": {
    "videoId": "cS8kuZFIjNM",
    "youtubeUrl": "https://www.youtube.com/watch?v=cS8kuZFIjNM",
    "title": "UGC NET Paper 1 | ICT UGC NET Paper 1 | Complete UGC NET Paper 1 ICT By Rajat Sir",
    "channel": "Testbook NET JRF",
    "duration": "1:19:05"
  },
  "net-p1-u9": {
    "videoId": "4mwUxv6qV8w",
    "youtubeUrl": "https://www.youtube.com/watch?v=4mwUxv6qV8w",
    "title": "UGC NET Paper 1 | People Development & Environment UGC NET Paper 1 | PDE UGC NET Paper 1 By Rajat",
    "channel": "Testbook NET JRF",
    "duration": "1:18:56"
  },
  "net-p1-u10": {
    "videoId": "G-7bDOsGw_k",
    "youtubeUrl": "https://www.youtube.com/watch?v=G-7bDOsGw_k",
    "title": "UGC NET Paper 1 | Higher Education System UGC NET Paper 1 | UGC NET Paper 1 Higher Education",
    "channel": "Adda247 UGC NET ",
    "duration": "1:48:02"
  },
  "net-p2-u1": {
    "videoId": "HkNdNpKUByM",
    "youtubeUrl": "https://www.youtube.com/watch?v=HkNdNpKUByM",
    "title": "INTRODUCTION to GRAPH THEORY - DISCRETE MATHEMATICS",
    "channel": "TrevTutor",
    "duration": "33:23"
  },
  "net-p2-u2": {
    "videoId": "ZMSdU9DLbrU",
    "youtubeUrl": "https://www.youtube.com/watch?v=ZMSdU9DLbrU",
    "title": "Computer Organization and Architecture in One Class - Marathon |Computer Architecture Series - Day 3",
    "channel": "Unify Study",
    "duration": "2:11:41"
  },
  "net-p2-u3": {
    "videoId": "1KW_H24KI9M",
    "youtubeUrl": "https://www.youtube.com/watch?v=1KW_H24KI9M",
    "title": "Introduction to Point Clipping | Computer Graphics",
    "channel": "Gate Smashers",
    "duration": "6:30"
  },
  "net-p2-u4": {
    "videoId": "YeYl-s7KAFM",
    "youtubeUrl": "https://www.youtube.com/watch?v=YeYl-s7KAFM",
    "title": "Complete DBMS Interview Question in One Shot | Placement Revision | Database Management system",
    "channel": "Gate Smashers",
    "duration": "44:25"
  },
  "net-p2-u5": {
    "videoId": "h8J7X1cEG4E",
    "youtubeUrl": "https://www.youtube.com/watch?v=h8J7X1cEG4E",
    "title": "Complete OS Interview Question in One Shot | Placement Revision | Operating System",
    "channel": "Gate Smashers",
    "duration": "50:17"
  },
  "net-p2-u6": {
    "videoId": "lr0vA_p6T7Q",
    "youtubeUrl": "https://www.youtube.com/watch?v=lr0vA_p6T7Q",
    "title": "Basic COCOMO & Intermediate COCOMO with Numerical",
    "channel": "Gate Smashers",
    "duration": "20:25"
  },
  "net-p2-u7": {
    "videoId": "VBrILTE_kHY",
    "youtubeUrl": "https://www.youtube.com/watch?v=VBrILTE_kHY",
    "title": "GATE 2027 The Ultimate | Data Structures One Shot | Maha Revision | CS & IT | One Shot",
    "channel": "GeeksforGeeks GATE",
    "duration": "5:38:49"
  },
  "net-p2-u8": {
    "videoId": "9kuynHcM3UA",
    "youtubeUrl": "https://www.youtube.com/watch?v=9kuynHcM3UA",
    "title": "Complete TOC Theory of Computation in one shot | Semester Exam | Hindi",
    "channel": "KnowledgeGATE by Sanchit Sir",
    "duration": "8:24:28"
  },
  "net-p2-u9": {
    "videoId": "skvCwFPZ7zM",
    "youtubeUrl": "https://www.youtube.com/watch?v=skvCwFPZ7zM",
    "title": "Complete CN Interview Questions in One Shot | Placement Revision | Computer Networks",
    "channel": "Gate Smashers",
    "duration": "48:27"
  },
  "net-p2-u10": {
    "videoId": "dEs_kbvu_0s",
    "youtubeUrl": "https://www.youtube.com/watch?v=dEs_kbvu_0s",
    "title": "Lec-25: Alpha Beta Pruning in Hindi with Example | Artificial Intelligence",
    "channel": "Gate Smashers",
    "duration": "16:21"
  },
  "gate-ga": {
    "videoId": "zCdA42pgYOQ",
    "youtubeUrl": "https://www.youtube.com/watch?v=zCdA42pgYOQ",
    "title": "ONE SHOT REVISION | GENERAL APTITUDE| GATE 2026",
    "channel": "Eduzone",
    "duration": "48:58"
  },
  "gate-eng-math": {
    "videoId": "s2tR_1KKfgw",
    "youtubeUrl": "https://www.youtube.com/watch?v=s2tR_1KKfgw",
    "title": "Marathon on Linear Algebra GATE PYQs with TRICKS| Engineering Mathematics| Shrenik Jain",
    "channel": "Shrenik Jain - Study Simplified",
    "duration": "4:01:36"
  },
  "gate-s2-dl": {
    "videoId": "FPrcIhqNPVo",
    "youtubeUrl": "https://www.youtube.com/watch?v=FPrcIhqNPVo",
    "title": "Karnaugh Map (K' Map) - Part 1",
    "channel": "Neso Academy",
    "duration": "25:45"
  },
  "gate-s3-coa": {
    "videoId": "m1dA7D6c3C0",
    "youtubeUrl": "https://www.youtube.com/watch?v=m1dA7D6c3C0",
    "title": "L-3.5: What is Cache Mapping || Cache Mapping techniques || Computer Organisation and Architecture",
    "channel": "Gate Smashers",
    "duration": "7:40"
  },
  "gate-s4-pds": {
    "videoId": "4Rll-_e9-0M",
    "youtubeUrl": "https://www.youtube.com/watch?v=4Rll-_e9-0M",
    "title": "1.4 Pointers and Arrays | Data structure Tutorials",
    "channel": "Jenny's Lectures CS IT",
    "duration": "25:05"
  },
  "gate-s5-algo": {
    "videoId": "nLmhmB6NzcM",
    "youtubeUrl": "https://www.youtube.com/watch?v=nLmhmB6NzcM",
    "title": "4.5 0/1 Knapsack - Two Methods - Dynamic Programming",
    "channel": "Abdul Bari",
    "duration": "28:24"
  },
  "gate-s6-toc": {
    "videoId": "dikEDuepOtI",
    "youtubeUrl": "https://www.youtube.com/watch?v=dikEDuepOtI",
    "title": "Pumping Lemma (For Regular Languages)",
    "channel": "Neso Academy",
    "duration": "8:08"
  },
  "gate-s7-cd": {
    "videoId": "UXYqQ_CJsVE",
    "youtubeUrl": "https://www.youtube.com/watch?v=UXYqQ_CJsVE",
    "title": "Lec-5: Find First() in Compiler Design | First() & Follow() | Compiler Design",
    "channel": "Gate Smashers",
    "duration": "10:37"
  },
  "gate-s8-os": {
    "videoId": "eoGkJWgxurQ",
    "youtubeUrl": "https://www.youtube.com/watch?v=eoGkJWgxurQ",
    "title": "L-3.8: Semaphores | Wait, Signal Operation | Counting Semaphore | Example| Operating system",
    "channel": "Gate Smashers",
    "duration": "24:42"
  },
  "gate-s9-dbms": {
    "videoId": "zv0ba0Iok1Y",
    "youtubeUrl": "https://www.youtube.com/watch?v=zv0ba0Iok1Y",
    "title": "Lec-98: Conflict Serializability | Precedence Graph | Transaction | DBMS",
    "channel": "Gate Smashers",
    "duration": "12:18"
  },
  "gate-s10-cn": {
    "videoId": "0bc_T_pEZmo",
    "youtubeUrl": "https://www.youtube.com/watch?v=0bc_T_pEZmo",
    "title": "Lec-74: TCP Congestion Control in Computer Networks in Hindi",
    "channel": "Gate Smashers",
    "duration": "12:39"
  }
};
