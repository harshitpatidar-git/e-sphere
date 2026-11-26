import type { DetailedNoteSection } from '../../src/types/esphere.ts';

export const CORE_DETAILED_NOTES: Record<string, DetailedNoteSection[]> = {
  'dsa-asymptotic-big-o': [
    {
      heading: '1. Formal Definitions of O, Ω, and Θ Bounds',
      content:
        'Asymptotic notation compares functions as input size n approaches infinity. A non-negative function f(n) belongs to O(g(n)) if there exist positive constants c and n_0 such that 0 <= f(n) <= c·g(n) for all n >= n_0. Symmetrically, f(n) ∈ Ω(g(n)) when f(n) >= c·g(n) for all n >= n_0. When both hold simultaneously (c_1·g(n) <= f(n) <= c_2·g(n)), we write f(n) ∈ Θ(g(n)), signifying an asymptotically tight bound.',
      keyPoints: [
        'Little-o (o) and Little-omega (ω) denote strictly loose bounds where lim(n→∞) f(n)/g(n) = 0 or ∞ respectively.',
        'Drop lower-order terms and constant factors because scaling n large enough makes the dominant growth rate overwhelm every constant.',
      ],
    },
    {
      heading: '2. Solving Recurrences: Substitution, Tree & Master Theorem',
      content:
        'Recursive divide-and-conquer algorithms obey recurrences of the form T(n) = a·T(n/b) + f(n), where a >= 1 subproblems each have size n/b (b > 1) and f(n) is the divide + combine work. Compare f(n) against the watershed function n^(log_b a). If leaf work dominates (Case 1), T(n) = Θ(n^(log_b a)); if every level does balanced work (Case 2), multiply by log^(k+1) n; if root work dominates (Case 3), T(n) = Θ(f(n)).',
      keyPoints: [
        'Binary Search: T(n) = T(n/2) + O(1) -> a=1, b=2, n^0=1 => Θ(log n).',
        'Merge Sort: T(n) = 2T(n/2) + Θ(n) -> a=2, b=2, n^1=n => Θ(n log n).',
        'Strassen Matrix Multiplication: T(n) = 7T(n/2) + Θ(n²) => Θ(n^(log_2 7)) ≈ Θ(n^2.81).',
      ],
    },
  ],
  'dsa-comparison-sorting': [
    {
      heading: '1. Decision Tree Lower Bound Proof',
      content:
        'Every deterministic comparison sort can be modeled as a binary tree where each internal node performs one comparison (a_i <= a_j) and each leaf corresponds to one output permutation. Because an array of n distinct elements has n! possible permutations, the tree must have at least n! leaves. A binary tree of height h has at most 2^h leaves, so 2^h >= n! => h >= log_2(n!) = Ω(n log n) by Stirling approximation.',
      keyPoints: [
        'No comparison-based sorting algorithm can beat Ω(n log n) in the worst or average case.',
        'Linear-time sorting (Counting Sort O(n + k), Radix Sort O(d(n + k))) sidesteps pairwise comparisons by indexing directly on key digits.',
      ],
    },
    {
      heading: '2. Engineering Trade-Offs: QuickSort vs MergeSort vs Timsort',
      content:
        'Merge Sort guarantees O(n log n) worst-case time and stability, making it ideal for external disk sorting and linked lists. Quick Sort partitions in-place with superior CPU cache locality, making it faster on in-memory arrays when protected against sorted-input O(n²) degradation via randomized pivot selection or IntroSort (switching to Heap Sort if recursion depth exceeds 2 log n). Python and Java use Timsort, detecting natural ascending/descending runs and merging them stably.',
      keyPoints: [
        'Stability preserves the relative order of records with equal keys (essential when sorting students by grade after sorting by name).',
        'Lomuto partition is concise to code; Hoare partition performs ~3x fewer swaps on average.',
      ],
    },
  ],
  'dsa-trees-graphs': [
    {
      heading: '1. Self-Balancing Trees & Binary Heaps',
      content:
        'Standard Binary Search Trees degrade to O(n) height on monotone inserts. AVL trees maintain strict balance factor |h(L) − h(R)| <= 1 using LL, RR, LR, and RL rotations, guaranteeing maximum height ~1.44 log_2 n. Red-Black trees enforce 5 color invariants bounding height by 2 log_2(n + 1) with at most 2 rotations per insert/delete, powering C++ std::map and Java TreeMap. Binary Heaps are complete binary trees stored contiguously in arrays where parent(i) = (i−1)//2 and children sit at 2i+1 and 2i+2.',
      keyPoints: [
        'Floyd bottom-up heapify builds a valid heap from any unsorted array in Θ(n) linear time.',
        'Inorder traversal of a valid BST always yields keys in strictly sorted non-decreasing order.',
      ],
    },
    {
      heading: '2. Graph Traversals, MST & Shortest Paths',
      content:
        'BFS explores graphs layer-by-layer using a FIFO queue, finding unweighted shortest paths in O(V + E). DFS explores recursively along depth paths, classifying edges into Tree, Back (cycle detector), Forward, and Cross edges. For weighted graphs, Prim and Kruskal greedily assemble Minimum Spanning Trees via the Cut Property, while Dijkstra settles non-negative shortest paths with a min-heap in O((V + E) log V).',
      keyPoints: [
        'Use Bellman-Ford O(VE) whenever negative edge weights appear; an extra V-th relaxation pass detects negative cycles.',
        'Floyd-Warshall computes all-pairs shortest paths via dynamic programming in O(V³) time and O(V²) space.',
      ],
    },
  ],
  'os-cpu-scheduling': [
    {
      heading: '1. Process Lifecycle, Context Switching & Scheduler Queues',
      content:
        'An active program passes through New -> Ready -> Running -> Waiting (I/O) -> Terminated states. Each process is tracked by a Process Control Block (PCB) storing PID, program counter, CPU registers, memory page table pointer, and open file descriptors. The Long-Term Scheduler controls degree of multiprogramming; the Short-Term CPU Scheduler dispatches a ready process every few milliseconds; the Medium-Term Scheduler swaps suspended processes to disk.',
      keyPoints: [
        'Context switch time is pure overhead where the CPU executes no user instructions—saving and restoring registers plus flushing or tagging the TLB.',
        'Preemptive schedulers interrupt running processes via hardware timer ticks; non-preemptive schedulers wait until voluntary I/O block or exit.',
      ],
    },
    {
      heading: '2. Quantitative Scheduling Metrics & Policy Comparisons',
      content:
        'Evaluate schedulers across five metrics: CPU Utilization, Throughput (jobs/sec), Turnaround Time (Completion − Arrival), Waiting Time (Turnaround − Burst), and Response Time (First Dispatch − Arrival). FCFS suffers from the Convoy Effect when a long CPU-bound job blocks short I/O jobs. SJF/SRTF provably minimizes average waiting time, while Round Robin ensures bounded interactive latency at the cost of extra context switches when quantum q is overly small.',
      keyPoints: [
        'Multi-Level Feedback Queue (MLFQ) dynamically demotes CPU-heavy processes to lower-priority queues while keeping interactive I/O tasks responsive at top priority.',
        'Aging prevents starvation in Priority Scheduling by incrementally raising the priority of long-waiting processes.',
      ],
    },
  ],
  'os-deadlocks-sync': [
    {
      heading: '1. Critical Section Problem & Synchronization Primitives',
      content:
        'When concurrent threads read and mutate shared memory without coordination, race conditions produce corrupted state. Any valid critical-section protocol must guarantee three properties: Mutual Exclusion (at most one thread inside), Progress (threads outside cannot block entry), and Bounded Waiting (no thread starves indefinitely). Modern CPUs supply atomic Read-Modify-Write instructions (Test-and-Set, Compare-and-Swap) upon which OS kernels build Mutexes, Counting Semaphores, and Condition Variables.',
      keyPoints: [
        'Busy-waiting Spinlocks waste CPU cycles on single-core machines but outperform sleeping mutexes for ultra-short multi-core kernel locks.',
        'Classic synchronization benchmarks: Bounded-Buffer Producer-Consumer, Readers-Writers, and Dining Philosophers.',
      ],
    },
    {
      heading: '2. Deadlock Handling: Prevention, Avoidance & Detection',
      content:
        'Deadlock arises if and only if Mutual Exclusion, Hold-and-Wait, No Preemption, and Circular Wait hold simultaneously. Prevention breaks one condition structurally (most practically breaking Circular Wait via strict global lock ordering). Avoidance (Banker Algorithm) verifies every allocation leaves the system in a Safe State with a valid completion sequence. General-purpose OSes (Linux, Windows) follow the Ostrich Approach for user apps while relying on timeout/detection in databases.',
      keyPoints: [
        'Banker Algorithm requires O(m·n²) time per safety check for n processes and m resource types.',
      ],
    },
  ],
  'os-virtual-memory': [
    {
      heading: '1. Address Translation, TLB & Multi-Level Page Tables',
      content:
        'Paging partitions virtual memory into fixed-size Pages and physical RAM into equal-sized Frames, eliminating external fragmentation completely. The CPU emits a Virtual Address split into Virtual Page Number (VPN) and Page Offset. The hardware MMU first checks the Translation Lookaside Buffer (TLB), an associative SRAM cache. On a TLB hit, physical access completes in t_TLB + t_mem; on a miss, the MMU walks the page table in RAM.',
      keyPoints: [
        'A 32-bit virtual space with 4 KB (2^12 B) pages has 2^20 (~1 million) pages. Storing a flat 4 MB page table per process wastes RAM, so OSes use multi-level hierarchical page tables allocating inner tables only for active memory regions.',
      ],
    },
    {
      heading: '2. Demand Paging, Replacement Algorithms & Thrashing',
      content:
        'Demand paging loads a page from disk only when referenced (triggering a Page Fault trap). When RAM frames are full, the kernel selects a victim frame using Optimal (Belady — theoretical lower bound), LRU (Least Recently Used — strong locality, approximated in hardware via Clock/Second-Chance reference bits), or FIFO (simple, vulnerable to Belady Anomaly where adding frames increases faults).',
      keyPoints: [
        'Working Set Model (Denning) tracks the distinct pages referenced within the last Δ memory accesses; suspending processes when Σ WSS > total frames prevents Thrashing.',
      ],
    },
  ],
  'dbms-normalization': [
    {
      heading: '1. Functional Dependencies, Attribute Closure & Keys',
      content:
        'A Functional Dependency X -> Y holds on relation R if any two tuples agreeing on attribute set X must also agree on Y. Using Armstrong Axioms (Reflexivity, Augmentation, Transitivity), we compute the closure X+ to determine all attributes functionally implied by X. Any minimal subset K whose closure K+ equals all attributes of R is a Candidate Key; attributes belonging to any candidate key are Prime Attributes.',
      keyPoints: [
        'Canonical (Minimal) Cover removes extraneous LHS attributes, splits RHS into singletons, and drops redundant FDs.',
      ],
    },
    {
      heading: '2. Step-by-Step Normal Forms (1NF -> 2NF -> 3NF -> BCNF)',
      content:
        'Unnormalized tables duplicate facts across rows, causing Insertion, Update, and Deletion anomalies. 1NF enforces atomic scalar domains. 2NF removes Partial Dependencies where a non-prime attribute depends on a proper subset of a composite candidate key. 3NF removes Transitive Dependencies (requiring either X is a superkey OR Y is prime). BCNF tightens this so EVERY non-trivial determinant X must be a superkey.',
      keyPoints: [
        'Always test Lossless Join: decomposing R into R1, R2 is lossless iff (R1 ∩ R2) -> R1 or (R1 ∩ R2) -> R2 holds.',
        'Production OLTP databases target 3NF or BCNF; analytics warehouses selectively denormalize into Star Schemas for faster read aggregations.',
      ],
    },
  ],
  'dbms-sql-indexing': [
    {
      heading: '1. Logical SQL Query Pipeline & Analytical Functions',
      content:
        'Although SQL queries are written starting with SELECT, database engines logically evaluate clauses in strict order: FROM / JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> Window Functions -> ORDER BY -> LIMIT/OFFSET. Understanding this pipeline explains why column aliases defined in SELECT cannot be referenced in WHERE, and why Window Functions (`OVER (PARTITION BY ... ORDER BY ...)`) compute running totals or top-N rankings without collapsing detail rows.',
      keyPoints: [
        'Prefer EXISTS / NOT EXISTS over NOT IN when subqueries may return NULL values.',
        'Common Table Expressions (WITH clauses) make multi-step reporting SQL readable and maintainable.',
      ],
    },
    {
      heading: '2. B+ Tree Storage Internals & Query Plan Tuning',
      content:
        'Database tables reside on 4 KB–16 KB disk pages. A B+ Tree index packs hundreds of sorted keys per internal node, keeping tree height to 3–4 levels even for 100 million rows—meaning any point query finishes in 3–4 disk reads. Leaf nodes hold record pointers (or full rows in a Clustered Index) linked doubly for rapid BETWEEN and ORDER BY scans.',
      keyPoints: [
        'Covering Index: when all columns required by SELECT and WHERE exist inside the index, the engine performs an Index-Only Scan without touching heap pages.',
        'Avoid wrapping indexed columns in functions (`LOWER(email) = ...`) unless a functional index exists.',
      ],
    },
  ],
  'dbms-acid-transactions': [
    {
      heading: '1. ACID Guarantees & Serializability Testing',
      content:
        'Atomicity (all-or-nothing via Undo log), Consistency (integrity constraints preserved), Isolation (concurrent execution equivalent to some serial order), and Durability (committed writes survive crashes via Redo WAL) form the bedrock of reliable relational storage. Two operations conflict if they belong to different transactions, touch the same data item, and at least one is a Write. Drawing directed edges T_i -> T_j for every chronological conflict builds the Precedence Graph: the schedule is Conflict-Serializable iff the graph has zero cycles.',
      keyPoints: [
        'Recoverable schedule: T_j commits only after every T_i whose write T_j read has committed.',
        'Cascadeless (ACA) schedule: transactions only read committed values, preventing cascading rollbacks.',
      ],
    },
    {
      heading: '2. Locking Protocols (2PL), MVCC & ARIES Recovery',
      content:
        'Two-Phase Locking separates every transaction into a Growing Phase (acquiring Shared/Exclusive locks) and Shrinking Phase (releasing locks), guaranteeing conflict serializability. Strict 2PL holds all Exclusive locks until commit/abort. Modern engines like PostgreSQL and InnoDB use Multi-Version Concurrency Control (MVCC) so readers never block writers by reading consistent row snapshots.',
      keyPoints: [
        'ARIES crash recovery executes three phases: Analysis (scan WAL from last checkpoint) -> Redo (repeat history) -> Undo (roll back uncommitted losers).',
      ],
    },
  ],
  'cn-tcp-handshake': [
    {
      heading: '1. Full-Duplex Connection Setup & Teardown State Machine',
      content:
        'TCP establishes reliable state over connectionless IP via a 3-Way Handshake: Client sends SYN (seq=x), Server replies SYN+ACK (seq=y, ack=x+1), Client sends ACK (seq=x+1, ack=y+1). A 2-way handshake is vulnerable to delayed duplicate SYN segments opening ghost connections. Graceful teardown uses 4 segments (FIN, ACK, FIN, ACK) because each direction closes independently, ending with the active closer waiting 2 × MSL in TIME_WAIT.',
      keyPoints: [
        'SYN Flood DDoS exhausts server SYN_RCVD TCB tables; mitigated via stateless SYN Cookies.',
      ],
    },
    {
      heading: '2. Flow Control vs Congestion Control (Slow Start & AIMD)',
      content:
        'TCP simultaneously protects the receiver buffer via Advertised Receiver Window (rwnd) and protects shared network routers via Congestion Window (cwnd), capping in-flight bytes at min(cwnd, rwnd). Slow Start grows cwnd exponentially (+1 MSS per ACK => doubles each RTT) until ssthresh, after which Congestion Avoidance increases linearly (+1 MSS per RTT). Packet loss triggers Multiplicative Decrease (halving ssthresh), creating the classic TCP sawtooth curve.',
      keyPoints: [
        'TCP Reno reacts to 3 Duplicate ACKs with Fast Retransmit & Fast Recovery (cwnd = ssthresh); Timeout drops cwnd back to 1 MSS.',
      ],
    },
  ],
  'cn-ip-routing': [
    {
      heading: '1. CIDR Addressing, VLSM & IPv4 Packet Fragmentation',
      content:
        'Classless Inter-Domain Routing (CIDR) replaces fixed Class A/B/C masks with variable /n prefixes. Variable Length Subnet Masking (VLSM) allocates sub-blocks matched tightly to each department host count (always assigning largest subnets first on aligned power-of-2 boundaries). When an IPv4 packet exceeds an outgoing link MTU, routers split its payload into 8-byte-aligned fragments sharing the same Identification field, with MF=1 on all fragments except the last.',
      keyPoints: [
        'Longest Prefix Match (LPM) resolves overlapping routing table entries by picking the most specific (highest /n) matching route.',
      ],
    },
    {
      heading: '2. Intra-AS vs Inter-AS Routing Protocols',
      content:
        'Inside an Autonomous System (Interior Gateway Protocols), RIP uses Distance-Vector (Bellman-Ford, periodic neighbor table sharing, max 15 hops) while OSPF uses Link-State (flooding LSAs so every router holds an identical topology graph and runs Dijkstra SPF). Across Autonomous Systems, BGP runs Path-Vector over TCP port 179, carrying full AS-PATH lists to prevent routing loops and enforce commercial peering policies.',
      keyPoints: [
        'ARP resolves IPv4 to 48-bit MAC addresses locally via Ethernet broadcast; DHCP leases IP/mask/gateway/DNS dynamically via DORA (Discover, Offer, Request, Ack).',
      ],
    },
  ],
  'cn-http-dns-tls': [
    {
      heading: '1. End-to-End Request Lifecycle: DNS -> TLS 1.3 -> HTTP',
      content:
        'Typing a URL triggers browser cache lookup, OS resolver query, and recursive DNS resolution across Root (.), TLD (.edu/.com), and Authoritative nameservers (returning A/AAAA/CNAME records). Next, TLS 1.3 authenticates the server via X.509 certificate chains signed by trusted Certificate Authorities and establishes ephemeral forward-secret session keys via ECDHE in just 1 RTT.',
      keyPoints: [
        'Forward Secrecy ensures compromising a server private key later cannot decrypt previously recorded HTTPS traffic.',
      ],
    },
    {
      heading: '2. Evolution from HTTP/1.1 to HTTP/2 and HTTP/3 (QUIC)',
      content:
        'HTTP/1.1 serialized requests per TCP socket, forcing browsers to open 6 parallel connections per domain. HTTP/2 introduced binary framing, HPACK header compression, and stream multiplexing over one TCP connection—eliminating HTTP-level blocking while still suffering TCP-level head-of-line stalls on packet loss. HTTP/3 runs QUIC over UDP with built-in TLS 1.3, independent per-stream delivery, and seamless Wi-Fi-to-5G connection migration via Connection IDs.',
      keyPoints: [
        'Idempotent HTTP methods: GET, HEAD, PUT, DELETE, OPTIONS (POST is NOT idempotent).',
      ],
    },
  ],
  'oop-dynamic-dispatch': [
    {
      heading: '1. Static Binding vs Runtime VTable Indirection',
      content:
        'In statically typed OOP languages (C++, Java, C#), non-virtual method calls and overloaded functions resolve directly to fixed code addresses at compile time with zero overhead. Virtual/overridden methods dispatch dynamically: the compiler generates one read-only Virtual Method Table (VTable) per class listing function pointers for each virtual slot, and embeds a hidden `vptr` field inside every object instance pointing to its runtime class VTable.',
      keyPoints: [
        'Calling `ptr->area()` compiles to two pointer dereferences: `(*(ptr->__vptr[0]))(ptr)`.',
        'Abstract classes define partial implementation + pure virtual contracts; Interfaces/Protocols define pure behavioral contracts for decoupled polymorphism.',
      ],
    },
    {
      heading: '2. Python Object Model & C3 Linearization (MRO)',
      content:
        'Python resolves methods dynamically at runtime without static vtables by walking `type(obj).__mro__` (Method Resolution Order). To keep multiple inheritance deterministic even in diamond hierarchies (`class D(B, C)` where both inherit from `A`), Python computes a monotonic C3 Linearization ensuring children always precede parents and declared base order is preserved.',
      keyPoints: [
        'Inspect any class resolution chain live in Python with `MyClass.__mro__` or `MyClass.mro()`.',
      ],
    },
  ],
  'oop-solid-python': [
    {
      heading: '1. Deep Dive into the Five SOLID Principles',
      content:
        'Single Responsibility (SRP) isolates reasons to change into cohesive modules. Open-Closed (OCP) lets new behaviors plug in via new classes without modifying tested core branches. Liskov Substitution (LSP) guarantees derived classes honor base preconditions and postconditions without surprising callers. Interface Segregation (ISP) splits bloated interfaces into lean role-specific Protocols. Dependency Inversion (DIP) injects abstractions into high-level services rather than hardcoding low-level concrete drivers.',
      keyPoints: [
        'In Python, `typing.Protocol` delivers structural subtyping ("static duck typing") without forcing awkward inheritance chains.',
      ],
    },
    {
      heading: '2. Composition, Dependency Injection & Classic Design Patterns',
      content:
        'Favoring Composition ("has-a") over deep Inheritance ("is-a") keeps architectures flexible and unit-testable. Key GoF patterns map cleanly onto SOLID: Strategy (swappable algorithms — OCP), Factory Method (encapsulated creation), Observer (pub-sub decoupling), Decorator (runtime behavior wrapping), and Adapter (bridging incompatible third-party APIs).',
      keyPoints: [
        'Avoid overuse of Singleton global state—it hides dependencies and breaks parallel unit tests.',
      ],
    },
  ],
  'sys-caching-hashing': [
    {
      heading: '1. Load Balancing, CDN & Multi-Tier Caching Patterns',
      content:
        'Production architectures shed database load through layered caches: Browser Cache -> Edge CDN (static & cacheable GETs) -> Reverse Proxy / L7 Load Balancer -> Distributed In-Memory Cache (Redis/Memcached) -> Database Buffer Pool. Cache-Aside reads cache first and populates lazily from DB on miss; Write-Through updates both synchronously for strong freshness; Write-Back buffers writes in memory and flushes asynchronously for peak write throughput.',
      keyPoints: [
        'Mitigate Cache Stampede (hot key expiry causing simultaneous DB queries) using mutex/singleflight request coalescing and randomized TTL jitter.',
      ],
    },
    {
      heading: '2. Consistent Hashing Rings & Virtual Nodes',
      content:
        'Naive sharding (`hash(key) % N`) remaps nearly 100% of keys whenever a node joins or fails. Consistent Hashing maps both servers and keys onto a circular 0..2^32−1 hash ring, assigning each key clockwise to the next server. Adding or removing a node moves only ~K/N keys. Placing 100–200 Virtual Nodes per physical server smooths uneven arcs and lets beefier machines take proportional weight.',
      keyPoints: [
        'Used extensively inside DynamoDB, Apache Cassandra, Akamai CDN, and Redis Cluster routing.',
      ],
    },
  ],
  'sys-sharding-cap': [
    {
      heading: '1. Replication Topologies & Consistency Models',
      content:
        'Leader-Follower (Primary-Replica) replication scales reads horizontally while funneling writes through one leader; asynchronous replication gives low latency but risks stale reads or lost committed writes on failover. Multi-Leader supports multi-region writes at the cost of conflict resolution (CRDTs / Last-Write-Wins). Leaderless systems (Dynamo/Cassandra) coordinate reads and writes via Quorum Math (`W + R > N`).',
      keyPoints: [
        'Linearizability (strongest single-object consistency) behaves as if only one single copy of data exists.',
        'Eventual Consistency guarantees replicas converge once writes pause, ideal for feeds, likes, and shopping carts.',
      ],
    },
    {
      heading: '2. Horizontal Sharding & Cross-Shard Trade-Offs',
      content:
        'When a single database node maxes out write IOPS or disk capacity, Sharding splits rows across independent clusters using Range Sharding (fast range scans, risk of hot spots) or Hash Sharding (uniform write spread, scatter-gather range queries). Choose an immutable, high-cardinality Shard Key aligned with your primary access pattern to minimize expensive distributed transactions (2PC / Saga pattern).',
      keyPoints: [
        'CAP applies strictly during network partitions; PACELC captures normal-operation latency vs consistency trade-offs too.',
      ],
    },
  ],
  'coa-digital-pipelining': [
    {
      heading: '1. Boolean Minimization, Combinational & Sequential Logic',
      content:
        'Every digital processor is synthesized from universal NAND/NOR gates. Karnaugh Maps visually group 2^k adjacent minterms to derive minimal Sum-of-Products (SOP) circuits. Combinational blocks (Multiplexers, Decoders, Carry Look-Ahead Adders) depend solely on present inputs, while clock-synchronized Sequential circuits (D/JK Flip-Flops, Registers, Finite State Machines) retain bit state across clock cycles.',
      keyPoints: [
        'Setup Time = minimum time input must stay stable BEFORE clock edge; Hold Time = minimum time AFTER clock edge.',
        'IEEE 754 Single Precision encodes (−1)^S × (1.Mantissa) × 2^(Exponent − 127).',
      ],
    },
    {
      heading: '2. Instruction Pipelining, Hazards & Cache Memory Hierarchy',
      content:
        'Classic 5-stage RISC pipelines overlap IF, ID, EX, MEM, and WB to approach 1 instruction per clock cycle (CPI ≈ 1). Hazards stall throughput: Structural (hardware conflict), Data RAW (mitigated via ALU-to-ALU operand forwarding; load-use still costs 1 bubble), and Control branches (mitigated via dynamic branch prediction). Caches bridge the 100× CPU-to-DRAM speed gap using Spatial and Temporal Locality across Direct-Mapped, Set-Associative, and Fully Associative layouts.',
      keyPoints: [
        'Cache address split: [Tag | Set Index | Block Offset]. Increasing associativity cuts conflict misses at higher comparator power.',
      ],
    },
  ],
  'toc-automata-compilers': [
    {
      heading: '1. Finite Automata, Context-Free Grammars & Turing Machines',
      content:
        'Theory of Computation classifies computational problems by the weakest abstract machine capable of recognizing them. Deterministic and Non-Deterministic Finite Automata (DFA/NFA) share identical power (Regular Languages) and run in O(n) time with O(1) finite memory. Adding one unbounded stack produces Pushdown Automata recognizing Context-Free Languages (matching balanced parentheses and programming language syntax). Turing Machines model general-purpose computation, revealing fundamental limits like the undecidable Halting Problem.',
      keyPoints: [
        'Myhill-Nerode Theorem gives both a necessary/sufficient condition for regularity and the exact minimum number of DFA states.',
        'Pumping Lemma proves a language is NOT Regular or NOT Context-Free by contradiction.',
      ],
    },
    {
      heading: '2. Compiler Phases: Lexing, LL/LR Parsing & Code Optimization',
      content:
        'Compilers transform source code into machine code through Front-End analysis (Lexical DFA scanner -> Syntax LL(1)/LALR(1) parser -> Semantic type & scope checker -> Intermediate 3-Address Code) and Back-End synthesis (Machine-independent optimizations like Constant Folding, Dead-Code Elimination, Loop-Invariant Code Motion -> Target Instruction Selection & Graph-Coloring Register Allocation).',
      keyPoints: [
        'Parser hierarchy: LL(1) ⊂ LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1).',
        'Bottom-up LR parsers handle left-recursive expression grammars naturally without rewriting.',
      ],
    },
  ],
  'se-sdlc-testing': [
    {
      heading: '1. SDLC Methodologies, Requirements & Modular Architecture',
      content:
        'Software Engineering applies disciplined lifecycle processes so teams deliver reliable software on schedule. Waterfall fits fixed regulatory contracts; Boehm Spiral embeds explicit risk analysis in every cycle; Agile/Scrum embraces iterative customer feedback via Product Backlogs, Sprint Planning, Daily Standups, and Retrospectives. Strong design maximizes Cohesion (single focused module purpose) and minimizes Coupling (data-only interfaces).',
      keyPoints: [
        'IEEE 830 SRS separates Functional Requirements (what the system does) from Non-Functional Requirements (latency, availability, security, usability).',
        'COCOMO estimates person-months and schedule from estimated KLOC across Organic, Semi-Detached, and Embedded modes.',
      ],
    },
    {
      heading: '2. Verification, Validation, White-Box & Black-Box Testing',
      content:
        'Testing progresses from Unit Testing -> Integration Testing (Top-Down stubs, Bottom-Up drivers) -> System Testing -> User Acceptance Testing (UAT). Black-Box testing exercises input/output specifications via Equivalence Class Partitioning and Boundary Value Analysis without reading source code. White-Box testing measures structural statement/branch coverage and derives independent execution paths using McCabe Cyclomatic Complexity V(G) = E − N + 2P.',
      keyPoints: [
        'Regression testing reruns automated test suites after every refactor to ensure existing features never break.',
      ],
    },
  ],
  'ai-search-ml': [
    {
      heading: '1. State-Space Search, A* Heuristics & Game Playing',
      content:
        'Classical AI models problem solving as navigating a state-space graph from Initial State to Goal State. Uninformed strategies (BFS, DFS, Uniform-Cost, IDDFS) explore without domain clues. Informed A* prioritizes nodes by f(n) = g(n) + h(n), guaranteeing optimal shortest paths whenever heuristic h(n) is admissible (never overestimates remaining cost). Two-player zero-sum games (Chess, Tic-Tac-Toe) use Minimax accelerated dramatically by Alpha-Beta Pruning.',
      keyPoints: [
        'Manhattan distance is an admissible heuristic for 4-directional grid pathfinding; Euclidean distance is admissible for continuous 2D space.',
      ],
    },
    {
      heading: '2. Machine Learning Foundations, Bias-Variance & Neural Networks',
      content:
        'Supervised Learning trains models from labeled pairs (x, y) for Regression (MSE loss) or Classification (Cross-Entropy loss, Logistic Regression, Decision Trees, SVM, Random Forests). Unsupervised Learning discovers structure without labels (K-Means clustering, PCA dimensionality reduction). Deep Neural Networks stack linear transformations with non-linear activations (ReLU, GELU, Softmax) optimized via Backpropagation and Stochastic Gradient Descent (Adam).',
      keyPoints: [
        'High Bias = Underfitting (model too simple); High Variance = Overfitting (memorizing training noise—mitigated by regularization L1/L2, Dropout, Cross-Validation, and more training data).',
        'Evaluate imbalanced classifiers with Precision, Recall, F1-Score, and ROC-AUC rather than raw Accuracy alone.',
      ],
    },
  ],
};
