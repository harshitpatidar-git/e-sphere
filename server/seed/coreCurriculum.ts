import type { Subject, Topic } from '../../src/types/esphere.ts';
import { CORE_DETAILED_NOTES } from './coreDetailedNotes.ts';
import { VERIFIED_YOUTUBE_VIDEOS } from './verifiedVideos.ts';

export const SEED_SUBJECTS: Subject[] = [
  {
    id: 'dsa',
    code: 'CS-201',
    name: 'Data Structures & Algorithms',
    shortName: 'DSA',
    description:
      'Asymptotic analysis, sorting strategies, hierarchical trees, priority queues, and graph algorithms implemented cleanly in Python and C++.',
    focusAreas: ['Big-O Analysis', 'Divide & Conquer', 'Trees & Heaps', 'Graph Shortest Paths'],
    degreeTracks: ['B.Tech CSE', 'BCA', 'MCA'],
  },
  {
    id: 'coa',
    code: 'CS-202',
    name: 'Computer Organization & Digital Logic',
    shortName: 'COA & Digital',
    description:
      'Boolean minimization, K-Maps, combinational/sequential circuits, cache memory hierarchy, and 5-stage RISC instruction pipelining.',
    focusAreas: ['K-Maps & Circuits', 'Cache Mapping', '5-Stage Pipeline', 'Pipeline Hazards'],
    degreeTracks: ['B.Tech CSE', 'BCA', 'MCA'],
  },
  {
    id: 'oop',
    code: 'CS-204',
    name: 'Object-Oriented Programming & Python',
    shortName: 'OOP & Python',
    description:
      'Runtime polymorphism, virtual method tables, dynamic dispatch, SOLID principles, and maintainable object architecture in Python and TypeScript.',
    focusAreas: ['Dynamic Dispatch', 'VTables', 'SOLID Principles', 'Composition Patterns'],
    degreeTracks: ['B.Tech CSE', 'BCA', 'MCA'],
  },
  {
    id: 'os',
    code: 'CS-301',
    name: 'Operating Systems',
    shortName: 'OS',
    description:
      'Process scheduling, concurrency primitives, deadlock avoidance, virtual memory paging, and kernel resource isolation.',
    focusAreas: ['CPU Scheduling', 'Synchronization', 'Deadlocks', 'Virtual Memory & Paging'],
    degreeTracks: ['B.Tech CSE', 'BCA', 'MCA'],
  },
  {
    id: 'dbms',
    code: 'CS-302',
    name: 'Database Management Systems & SQL',
    shortName: 'DBMS & SQL',
    description:
      'Relational schema design, functional dependencies, normalization (1NF–BCNF), production SQL queries, B+ tree indexing, and ACID transactions.',
    focusAreas: ['Normalization 1NF–BCNF', 'SQL Joins & Windows', 'B+ Tree Indexing', 'ACID & 2PL'],
    degreeTracks: ['B.Tech CSE', 'BCA', 'MCA'],
  },
  {
    id: 'cn',
    code: 'CS-303',
    name: 'Computer Networks',
    shortName: 'Networks',
    description:
      'Transport layer reliability, TCP handshakes and congestion control, IPv4 CIDR subnetting, routing protocols, DNS, and TLS.',
    focusAreas: ['TCP State Machine', 'Congestion Control', 'CIDR & Routing', 'HTTP/TLS/DNS'],
    degreeTracks: ['B.Tech CSE', 'BCA', 'MCA'],
  },
  {
    id: 'toc',
    code: 'CS-304',
    name: 'Theory of Computation & Compiler Design',
    shortName: 'TOC & Compilers',
    description:
      'Finite automata (DFA/NFA), regular expressions, pushdown automata, Turing machines, undecidability, and LL(1)/LR(1) compiler parsing phases.',
    focusAreas: ['DFA/NFA & Pumping Lemma', 'CFG & PDA', 'Turing & Undecidability', 'LL(1) & LR Parsing'],
    degreeTracks: ['B.Tech CSE', 'MCA'],
  },
  {
    id: 'se',
    code: 'CS-305',
    name: 'Software Engineering & Testing',
    shortName: 'Software Eng.',
    description:
      'SDLC models, Agile Scrum ceremonies, requirement engineering, cohesion/coupling metrics, COCOMO estimation, and white-box/black-box testing.',
    focusAreas: ['Agile & SDLC', 'Cohesion vs Coupling', 'COCOMO Estimation', 'Cyclomatic Complexity'],
    degreeTracks: ['B.Tech CSE', 'BCA', 'MCA'],
  },
  {
    id: 'sysdesign',
    code: 'CS-401',
    name: 'System Design & Architecture',
    shortName: 'System Design',
    description:
      'Horizontal scaling, distributed caching, consistent hashing, database sharding, replication topologies, and CAP trade-offs.',
    focusAreas: ['Consistent Hashing', 'Caching Strategies', 'Sharding & Replication', 'CAP & Quorum'],
    degreeTracks: ['B.Tech CSE', 'MCA'],
  },
  {
    id: 'ai',
    code: 'CS-402',
    name: 'Artificial Intelligence & Machine Learning',
    shortName: 'AI & ML',
    description:
      'Heuristic state-space search (A*, Alpha-Beta pruning), supervised learning pipelines, gradient descent, bias-variance trade-off, and neural networks.',
    focusAreas: ['A* & Minimax Pruning', 'Regression & Trees', 'Bias-Variance Trade-off', 'Backpropagation'],
    degreeTracks: ['B.Tech CSE', 'BCA', 'MCA'],
  },
];

const NOW = '2026-10-15T09:00:00.000Z';

const RAW_SEED_TOPICS: Topic[] = [
  {
    id: 'dsa-asymptotic-big-o',
    subjectId: 'dsa',
    title: 'Asymptotic Analysis & Big-O Notation',
    subtitle: 'Formal bounds, recurrence relations, and growth-rate dominance',
    difficulty: 'Foundational',
    estimatedMinutes: 35,
    sandboxKey: 'big-o',
    video: {
      title: 'Asymptotic Notations: Big-O, Omega, and Theta Explained',
      youtubeUrl: 'https://www.youtube.com/watch?v=A03oI0znAoc',
      videoId: 'A03oI0znAoc',
      channel: 'Abdul Bari',
      duration: '15:18',
      rationale:
        'Derives formal upper (O), lower (Ω), and tight (Θ) bounds step-by-step from algebraic inequalities rather than hand-waving with vague intuition.',
      chapters: [
        { time: '00:00', label: 'Why machine-independent time analysis matters' },
        { time: '03:10', label: 'Formal definition of Big-O upper bound' },
        { time: '07:45', label: 'Big-Omega lower bound & tight Theta bound' },
        { time: '11:30', label: 'Comparing polynomial vs logarithmic growth curves' },
      ],
    },
    summary:
      'Asymptotic analysis evaluates how an algorithm scales as input size n grows toward infinity, abstracting away CPU clock speeds and compiler flags. Big-O (O) bounds the worst-case growth from above, Big-Omega (Ω) bounds from below, and Big-Theta (Θ) characterizes tight growth when both bounds coincide.',
    keyTakeaways: [
      'Dominance hierarchy: O(1) < O(log n) < O(√n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!).',
      'Drop lower-order terms and constant multipliers only after confirming the dominant term over large n.',
      'Master Theorem solves T(n) = aT(n/b) + f(n) by comparing f(n) against n^(log_b a).',
      'Amortized analysis (e.g., Python list.append) proves average cost per operation over a sequence even when rare resizes cost O(n).',
    ],
    codeSnippets: [
      {
        title: 'Python: Logarithmic Binary Search vs Linear Scan',
        language: 'python',
        code: `def binary_search(nums: list[int], target: int) -> int:
    """O(log n) time, O(1) auxiliary space."""
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
      },
      {
        title: 'Python: Recurrence Memoization (O(2^n) -> O(n))',
        language: 'python',
        code: `from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n: int) -> int:
    """Reduces exponential call tree O(2^n) to O(n) time."""
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)`,
      },
    ],
    complexityTable: [
      { operation: 'Hash Table Lookup', best: 'O(1)', average: 'O(1)', worst: 'O(n)', space: 'O(n)' },
      { operation: 'Binary Search', best: 'O(1)', average: 'O(log n)', worst: 'O(log n)', space: 'O(1)' },
      { operation: 'Linear Array Scan', best: 'O(1)', average: 'O(n)', worst: 'O(n)', space: 'O(1)' },
      { operation: 'Merge Sort', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)' },
      { operation: 'Matrix Multiply (Naive)', best: 'O(n³)', average: 'O(n³)', worst: 'O(n³)', space: 'O(n²)' },
    ],
    examCheatSheet: [
      'Master Theorem Case 1: f(n) = O(n^(log_b a - ε)) => T(n) = Θ(n^(log_b a)).',
      'Master Theorem Case 2: f(n) = Θ(n^(log_b a) · log^k n) => T(n) = Θ(n^(log_b a) · log^(k+1) n).',
      'Master Theorem Case 3: f(n) = Ω(n^(log_b a + ε)) with regularity => T(n) = Θ(f(n)).',
      'Stirling approximation: log(n!) = Θ(n log n), which proves the Ω(n log n) lower bound for comparison sorting.',
    ],
    commonMistakes: [
      'Confusing Big-O with "worst case": Big-O is an upper bound that can describe best, average, or worst-case functions.',
      'Assuming two nested loops always mean O(n²): if the inner loop runs only O(log n) times or total increments are bounded by n, overall time can be O(n log n) or O(n).',
      'Forgetting recursion call stack space: DFS or recursive Merge Sort consumes O(h) or O(log n) stack frames even without extra arrays.',
    ],
    flashcards: [
      {
        id: 'fc-bigo-1',
        question: 'Why does log_2(n) equal Θ(log_10(n)) in asymptotic notation?',
        answer: 'By the change-of-base identity, log_2(n) = log_10(n) / log_10(2). Because 1 / log_10(2) is a positive constant (~3.32), constant factors cancel out in Θ notation.',
      },
      {
        id: 'fc-bigo-2',
        question: 'What is the time complexity of T(n) = 2T(n/2) + n log n?',
        answer: 'Here a = 2, b = 2, so n^(log_b a) = n. Since f(n) = n · log^1(n), Master Theorem Case 2 applies with k = 1, giving T(n) = Θ(n log² n).',
      },
      {
        id: 'fc-bigo-3',
        question: 'When does amortized O(1) differ from worst-case O(1)?',
        answer: 'In dynamic arrays, occasional capacity doubling copies all n elements in O(n), but doubling spreads the copy cost across n prior O(1) appends, guaranteeing O(1) amortized cost per append.',
      },
    ],
    updatedAt: NOW,
  },
  {
    id: 'dsa-comparison-sorting',
    subjectId: 'dsa',
    title: 'Comparison Sorting & Divide-and-Conquer',
    subtitle: 'Stability, in-place partitioning, and decision-tree lower bounds',
    difficulty: 'Intermediate',
    estimatedMinutes: 45,
    sandboxKey: 'sorting',
    video: {
      title: 'Merge Sort Algorithm & Recurrence Analysis',
      youtubeUrl: 'https://www.youtube.com/watch?v=mB5HXBb_HY8',
      videoId: 'mB5HXBb_HY8',
      channel: 'Abdul Bari',
      duration: '16:22',
      rationale:
        'Pairs visual recursive tree splitting directly with the two-way merge trace so stability and O(n) auxiliary space requirements become immediately obvious.',
      chapters: [
        { time: '00:00', label: 'Divide-and-conquer splitting strategy' },
        { time: '04:15', label: 'Two-way merge procedure walkthrough' },
        { time: '10:05', label: 'Recurrence T(n) = 2T(n/2) + n derivation' },
        { time: '13:40', label: 'Stability and external sorting use cases' },
      ],
    },
    summary:
      'Comparison-based sorting orders elements strictly via pairwise comparisons. Any deterministic comparison sort corresponds to a binary decision tree with at least n! leaves, proving an information-theoretic lower bound of Ω(n log n). Choosing between Merge Sort, Quick Sort, Insertion Sort, and Heap Sort depends on cache locality, stability, and memory constraints.',
    keyTakeaways: [
      'Insertion Sort runs in O(n) on nearly sorted inputs and powers the base case of Python Timsort.',
      'Merge Sort guarantees O(n log n) worst-case time and preserves stability at the cost of O(n) auxiliary memory.',
      'Quick Sort achieves superior cache performance in-place (O(log n) stack), but requires randomized or median-of-three pivots to avoid O(n²) degradation.',
      'Non-comparison sorts (Counting, Radix, Bucket) break the Ω(n log n) barrier by exploiting bounded key alphabets.',
    ],
    codeSnippets: [
      {
        title: 'Python: Stable Merge Sort',
        language: 'python',
        code: `def merge_sort(arr: list[int]) -> list[int]:
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    merged: list[int] = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:  # <= preserves stability
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged`,
      },
      {
        title: 'Python: In-Place Lomuto Quick Sort',
        language: 'python',
        code: `def quicksort(arr: list[int], lo: int, hi: int) -> None:
    if lo >= hi:
        return
    pivot = arr[hi]
    store = lo
    for i in range(lo, hi):
        if arr[i] <= pivot:
            arr[store], arr[i] = arr[i], arr[store]
            store += 1
    arr[store], arr[hi] = arr[hi], arr[store]
    quicksort(arr, lo, store - 1)
    quicksort(arr, store + 1, hi)`,
      },
    ],
    complexityTable: [
      { operation: 'Insertion Sort', best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
      { operation: 'Merge Sort', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)' },
      { operation: 'Quick Sort', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)' },
      { operation: 'Heap Sort', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)' },
      { operation: 'Radix Sort (d digits, base k)', best: 'O(d(n+k))', average: 'O(d(n+k))', worst: 'O(d(n+k))', space: 'O(n+k)' },
    ],
    examCheatSheet: [
      'Stable built-in sorts: Insertion Sort, Bubble Sort, Merge Sort, Counting Sort, Timsort.',
      'Unstable classic sorts: Selection Sort, Quick Sort, Heap Sort, Shell Sort.',
      'Minimum comparisons to sort n elements = ceil(log2(n!)). For n = 4, ceil(log2(24)) = 5.',
      'Quick Sort worst-case recurrence: T(n) = T(n-1) + Θ(n) = Θ(n²) when pivot is always min/max.',
    ],
    commonMistakes: [
      'Using < instead of <= during the Merge Sort merge step breaks stability when equal keys appear.',
      'Claiming Quick Sort uses O(1) space: recursion consumes O(log n) average and O(n) worst-case stack space.',
      'Forgetting that Heap Sort is not cache-friendly despite O(n log n) worst-case time because parent-child jumps scatter memory access.',
    ],
    flashcards: [
      {
        id: 'fc-sort-1',
        question: 'Why does Python use Timsort instead of Quick Sort for list.sort()?',
        answer: 'Timsort combines Merge Sort and Insertion Sort to guarantee O(n log n) worst-case time, O(n) on partially ordered real-world data, and strict stability for multi-key sorting.',
      },
      {
        id: 'fc-sort-2',
        question: 'Why is Quick Sort often faster than Merge Sort on in-memory arrays?',
        answer: 'Quick Sort partitions elements sequentially in-place with strong spatial cache locality and requires no O(n) temporary array allocations.',
      },
    ],
    updatedAt: NOW,
  },
  {
    id: 'dsa-trees-graphs',
    subjectId: 'dsa',
    title: 'Trees, Priority Heaps & Graph Shortest Paths',
    subtitle: 'Balanced BST invariants, binary heaps, BFS/DFS, and Dijkstra relaxation',
    difficulty: 'Intermediate',
    estimatedMinutes: 50,
    video: {
      title: 'Dijkstra Shortest Path Algorithm Explained Step-by-Step',
      youtubeUrl: 'https://www.youtube.com/watch?v=XB4MIexjvY0',
      videoId: 'XB4MIexjvY0',
      channel: 'Abdul Bari',
      duration: '18:36',
      rationale:
        'Demonstrates edge relaxation visually on directed weighted graphs and explicitly contrasts why negative edge weights break greedy settlement.',
      chapters: [
        { time: '00:00', label: 'Single-source shortest path problem framing' },
        { time: '04:50', label: 'Greedy selection and relaxation formula' },
        { time: '11:20', label: 'Why negative edge weights invalidate Dijkstra' },
        { time: '15:10', label: 'Complexity with binary min-heap: O((V+E) log V)' },
      ],
    },
    summary:
      'Trees model hierarchical ordered data while graphs generalize arbitrary relationships. Binary heaps enable O(log n) priority queue operations and O(n) bottom-up heapify, which in turn accelerate greedy graph algorithms like Dijkstra shortest path and Prim minimum spanning tree.',
    keyTakeaways: [
      'Bottom-up Floyd heap construction runs in Θ(n), NOT O(n log n), because half the nodes are leaves.',
      'BFS finds shortest paths in unweighted graphs in O(V + E); DFS powers topological sort and strongly connected components (Tarjan/Kosaraju).',
      'Dijkstra requires non-negative edge weights; use Bellman-Ford O(VE) when negative weights exist or to detect negative cycles.',
      'AVL trees enforce |height(L) - height(R)| <= 1 for strict O(log n) lookups; Red-Black trees relax height balance for faster inserts/deletes.',
    ],
    codeSnippets: [
      {
        title: 'Python: Dijkstra Shortest Path with heapq',
        language: 'python',
        code: `import heapq

def dijkstra(graph: dict[str, list[tuple[str, int]]], start: str) -> dict[str, float]:
    dist = {node: float('inf') for node in graph}
    dist[start] = 0.0
    pq: list[tuple[float, str]] = [(0.0, start)]

    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue  # Skip stale heap entry
        for v, weight in graph[u]:
            cand = d + weight
            if cand < dist[v]:
                dist[v] = cand
                heapq.heappush(pq, (cand, v))
    return dist`,
      },
    ],
    complexityTable: [
      { operation: 'Build Binary Heap (Floyd)', best: 'O(n)', average: 'O(n)', worst: 'O(n)', space: 'O(1)' },
      { operation: 'BFS / DFS Traversal', best: 'O(V+E)', average: 'O(V+E)', worst: 'O(V+E)', space: 'O(V)' },
      { operation: 'Dijkstra (Binary Heap)', best: 'O((V+E) log V)', average: 'O((V+E) log V)', worst: 'O((V+E) log V)', space: 'O(V)' },
      { operation: 'Bellman-Ford', best: 'O(E)', average: 'O(VE)', worst: 'O(VE)', space: 'O(V)' },
      { operation: 'Floyd-Warshall (All-Pairs)', best: 'O(V³)', average: 'O(V³)', worst: 'O(V³)', space: 'O(V²)' },
    ],
    examCheatSheet: [
      'Number of labeled binary trees with n nodes = Catalan number C_n = (1/(n+1)) * C(2n, n).',
      'Kruskal MST runs in O(E log E) with Disjoint Set Union (Union by Rank + Path Compression = O(α(V))).',
      'In a DAG, topological sort exists iff there are no directed cycles (Kahn BFS or DFS post-order reverse).',
    ],
    commonMistakes: [
      'Forgetting the stale-entry check `if d > dist[u]: continue` in Python heapq Dijkstra degrades performance on dense graphs.',
      'Applying Dijkstra on graphs with negative edges—even without negative cycles, a popped vertex distance may no longer be optimal.',
    ],
    flashcards: [
      {
        id: 'fc-graph-1',
        question: 'Why does building a binary heap from an unsorted array take O(n) rather than O(n log n)?',
        answer: 'Sift-down work is proportional to node height, not depth. Half the nodes have height 0, a quarter have height 1, and the series Σ (h / 2^(h+1)) converges to a constant ≤ 2, yielding Θ(n).',
      },
      {
        id: 'fc-graph-2',
        question: 'When should you prefer Adjacency Matrix over Adjacency List?',
        answer: 'Use an adjacency matrix for dense graphs (E ≈ V²) or when O(1) edge-existence queries `(u, v) in E` dominate over neighbor iteration.',
      },
    ],
    updatedAt: NOW,
  },
  {
    id: 'os-cpu-scheduling',
    subjectId: 'os',
    title: 'CPU Scheduling Algorithms & Dispatch',
    subtitle: 'Preemptive vs non-preemptive policies, Gantt charts, and turnaround metrics',
    difficulty: 'Foundational',
    estimatedMinutes: 40,
    sandboxKey: 'cpu-scheduling',
    video: {
      title: 'CPU Scheduling Algorithms: FCFS, SJF, Priority & Round Robin',
      youtubeUrl: 'https://www.youtube.com/watch?v=zFnrUVqtiw0',
      videoId: 'zFnrUVqtiw0',
      channel: 'Gate Smashers',
      duration: '14:42',
      rationale:
        'Solves canonical GATE-style arrival/burst tables with clear Gantt chart construction and highlights convoy effect and starvation traps.',
      chapters: [
        { time: '00:00', label: 'Throughput, Turnaround, Waiting, and Response Time' },
        { time: '03:50', label: 'FCFS scheduling and the Convoy Effect' },
        { time: '07:20', label: 'SJF optimality and SRTF preemption' },
        { time: '11:05', label: 'Round Robin time quantum trade-offs' },
      ],
    },
    summary:
      'The short-term OS scheduler selects which ready process receives the CPU next. Selecting a scheduling discipline balances CPU utilization, throughput, turnaround time, waiting time, response time, and fairness against context-switch overhead.',
    keyTakeaways: [
      'Turnaround Time (TAT) = Completion Time (CT) − Arrival Time (AT).',
      'Waiting Time (WT) = Turnaround Time (TAT) − Burst Time (BT).',
      'Shortest Job First (SJF) / SRTF provably minimizes average waiting time but risks starvation of long CPU-bound jobs.',
      'Round Robin guarantees bounded response time via time quantum q: too small increases context switches; too large degenerates into FCFS.',
    ],
    codeSnippets: [
      {
        title: 'Python: Round Robin Scheduler Simulation',
        language: 'python',
        code: `from collections import deque

def round_robin(processes: list[tuple[str, int, int]], quantum: int):
    # Each process: (pid, arrival_time, burst_time)
    remaining = {pid: bt for pid, _, bt in processes}
    queue = deque()
    time = 0
    idx = 0
    ordered = sorted(processes, key=lambda p: p[1])
    gantt: list[tuple[str, int, int]] = []

    while idx < len(ordered) or queue:
        while idx < len(ordered) and ordered[idx][1] <= time:
            queue.append(ordered[idx][0])
            idx += 1
        if not queue:
            time = ordered[idx][1]
            continue
        pid = queue.popleft()
        run = min(quantum, remaining[pid])
        gantt.append((pid, time, time + run))
        time += run
        remaining[pid] -= run
        while idx < len(ordered) and ordered[idx][1] <= time:
            queue.append(ordered[idx][0])
            idx += 1
        if remaining[pid] > 0:
            queue.append(pid)
    return gantt`,
      },
    ],
    complexityTable: [
      { operation: 'FCFS', best: 'No Starvation', average: 'Convoy Effect', worst: 'High Avg WT', space: 'FIFO Queue' },
      { operation: 'SJF / SRTF', best: 'Optimal Avg WT', average: 'Needs BT Est.', worst: 'Starvation', space: 'Min-Heap' },
      { operation: 'Priority (with Aging)', best: 'SLA Control', average: 'Fair w/ Aging', worst: 'Priority Inv.', space: 'Priority Queue' },
      { operation: 'Round Robin (q)', best: 'Low Response', average: 'Time-Sharing', worst: 'High CS if q tiny', space: 'Circular Queue' },
    ],
    examCheatSheet: [
      'Exponential averaging for SJF burst prediction: τ_(n+1) = α·t_n + (1 − α)·τ_n.',
      'Aging solves indefinite blocking (starvation) in Priority Scheduling by gradually boosting waiting priorities.',
      'Priority Inversion (e.g., Mars Pathfinder bug) is solved via Priority Inheritance Protocol.',
    ],
    commonMistakes: [
      'In Round Robin, adding a newly arrived process AFTER re-enqueueing the preempted process when both occur at the same timestamp—standard OS textbooks enqueue newly arrived processes first.',
      'Confusing Response Time (first CPU dispatch − arrival) with Waiting Time (total time spent in ready queue).',
    ],
    flashcards: [
      {
        id: 'fc-os-1',
        question: 'What is the Convoy Effect in FCFS scheduling?',
        answer: 'When one long CPU-bound process occupies the processor, all shorter I/O-bound processes queue behind it, slashing both CPU and I/O device utilization.',
      },
      {
        id: 'fc-os-2',
        question: 'Why does Linux CFS (Completely Fair Scheduler) use a Red-Black Tree?',
        answer: 'CFS orders runnable tasks by virtual runtime (vruntime), allowing O(log n) insertion and O(1) lookup of the leftmost (least-served) task.',
      },
    ],
    updatedAt: NOW,
  },
  {
    id: 'os-deadlocks-sync',
    subjectId: 'os',
    title: 'Deadlocks, Semaphores & Process Synchronization',
    subtitle: 'Coffman conditions, Banker safety check, and race-free critical sections',
    difficulty: 'Intermediate',
    estimatedMinutes: 45,
    video: {
      title: 'Deadlock & Banker Algorithm Complete Walkthrough',
      youtubeUrl: 'https://www.youtube.com/watch?v=rWFH6PLOIEI',
      videoId: 'rWFH6PLOIEI',
      channel: 'Neso Academy',
      duration: '15:04',
      rationale:
        'Connects the four Coffman conditions directly to Resource Allocation Graphs and step-by-step Banker safety matrices.',
      chapters: [
        { time: '00:00', label: 'Four necessary Coffman conditions for deadlock' },
        { time: '04:30', label: 'Resource Allocation Graph cycle vs knot' },
        { time: '08:15', label: 'Banker Algorithm Need matrix and safe sequence' },
        { time: '12:40', label: 'Prevention vs Avoidance vs Detection trade-offs' },
      ],
    },
    summary:
      'Concurrent threads sharing mutable state risk race conditions unless critical sections satisfy Mutual Exclusion, Progress, and Bounded Waiting. Improper lock ordering introduces deadlocks when four Coffman conditions hold simultaneously.',
    keyTakeaways: [
      'Deadlock occurs only if all four hold simultaneously: Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait.',
      'Imposing a strict global lock acquisition ordering breaks Circular Wait with zero runtime Banker overhead.',
      'A cycle in a Resource Allocation Graph is necessary and sufficient for deadlock ONLY for single-instance resource types.',
      'Counting semaphores track available resource units via atomic wait(P) and signal(V) operations.',
    ],
    codeSnippets: [
      {
        title: 'Python: Banker Safety Algorithm (O(m·n²))',
        language: 'python',
        code: `def is_safe_state(avail: list[int], alloc: list[list[int]], max_need: list[list[int]]) -> list[int] | None:
    n, m = len(alloc), len(avail)
    need = [[max_need[i][j] - alloc[i][j] for j in range(m)] for i in range(n)]
    work = avail[:]
    finish = [False] * n
    safe_seq: list[int] = []

    while len(safe_seq) < n:
        progressed = False
        for i in range(n):
            if not finish[i] and all(need[i][j] <= work[j] for j in range(m)):
                for j in range(m):
                    work[j] += alloc[i][j]
                finish[i] = True
                safe_seq.append(i)
                progressed = True
        if not progressed:
            return None
    return safe_seq`,
      },
    ],
    complexityTable: [
      { operation: 'Peterson Solution (2 threads)', best: 'Software Only', average: 'Busy Waiting', worst: 'Needs Memory Fence', space: 'O(1)' },
      { operation: 'Mutex + Condition Var', best: 'Blocking Sleep', average: 'Kernel Futex', worst: 'Context Switch', space: 'O(1)' },
      { operation: 'Banker Safety Check', best: 'O(m·n)', average: 'O(m·n²)', worst: 'O(m·n²)', space: 'O(m·n)' },
    ],
    examCheatSheet: [
      'Deadlock-free minimum resource instances formula: R >= Σ(Max_i − 1) + 1.',
      'Wait(S): S = S - 1; if S < 0 block. Signal(S): S = S + 1; if S <= 0 wake one process.',
      'Safe state => guaranteed deadlock-free; Unsafe state != deadlocked, only means deadlock is possible.',
    ],
    commonMistakes: [
      'Equating an unsafe state with an immediate deadlock: unsafe simply means the OS cannot guarantee every future request sequence will finish.',
      'Assuming a cycle in a multi-instance Resource Allocation Graph proves deadlock—only a cycle in single-instance RAG is sufficient.',
    ],
    flashcards: [
      {
        id: 'fc-sync-1',
        question: 'With 3 processes each needing at most 4 tape drives, what is the minimum number of drives to guarantee no deadlock?',
        answer: 'Using Σ(Max_i − 1) + 1 = 3 × (4 − 1) + 1 = 10 drives. With 9 drives, all 3 could hold 3 each and block forever.',
      },
      {
        id: 'fc-sync-2',
        question: 'What is the difference between a binary semaphore and a mutex?',
        answer: 'A mutex enforces strict ownership (only the thread that locked it may unlock it) and supports priority inheritance, whereas any thread can signal a binary semaphore.',
      },
    ],
    updatedAt: NOW,
  },
  {
    id: 'os-virtual-memory',
    subjectId: 'os',
    title: 'Virtual Memory, Paging & Page Replacement',
    subtitle: 'TLB hit math, multi-level page tables, LRU vs Optimal, and thrashing',
    difficulty: 'Intermediate',
    estimatedMinutes: 45,
    video: {
      title: 'Virtual Memory, Paging & TLB Effective Access Time',
      youtubeUrl: 'https://www.youtube.com/watch?v=qlH4-oHnBb8',
      videoId: 'qlH4-oHnBb8',
      channel: 'Gate Smashers',
      duration: '16:08',
      rationale:
        'Breaks down logical-to-physical address bit splitting, TLB effective access time (EMAT) equations, and Belady anomaly cleanly for exam problem solving.',
      chapters: [
        { time: '00:00', label: 'Logical vs physical address bit division' },
        { time: '05:10', label: 'TLB lookup and Effective Memory Access Time' },
        { time: '09:40', label: 'FIFO, Optimal, and LRU page replacement trace' },
        { time: '13:15', label: 'Belady Anomaly and Working Set thrashing control' },
      ],
    },
    summary:
      'Virtual memory decouples a process logical address space from physical RAM using fixed-size pages and frames. Hardware MMUs cache recent translations inside the Translation Lookaside Buffer (TLB), while demand paging loads pages on fault.',
    keyTakeaways: [
      'Logical address bits = Page Number bits + Page Offset bits (where offset = log2(Page Size)).',
      'EMAT (with TLB hit ratio h) = h·(t_TLB + t_mem) + (1 − h)·(t_TLB + 2·t_mem).',
      'Stack algorithms (LRU and Optimal) NEVER suffer from Belady Anomaly; FIFO does.',
      'Multi-level paging avoids contiguous allocation of huge page tables for sparse 64-bit address spaces.',
    ],
    codeSnippets: [
      {
        title: 'Python: LRU Page Replacement Fault Counter',
        language: 'python',
        code: `from collections import OrderedDict

def count_lru_faults(pages: list[int], capacity: int) -> int:
    cache: OrderedDict[int, None] = OrderedDict()
    faults = 0
    for page in pages:
        if page in cache:
            cache.move_to_end(page)
        else:
            faults += 1
            if len(cache) == capacity:
                cache.popitem(last=False)
            cache[page] = None
    return faults`,
      },
    ],
    complexityTable: [
      { operation: 'FIFO Replacement', best: 'O(1) per ref', average: 'Simple Queue', worst: 'Belady Anomaly', space: 'O(frames)' },
      { operation: 'LRU (Hash + DLL)', best: 'O(1) per ref', average: 'Stack Property', worst: 'No Belady', space: 'O(frames)' },
      { operation: 'Clock / Second-Chance', best: 'O(1) amortized', average: 'LRU Approx', worst: '1-bit Ref Sweep', space: 'O(frames)' },
    ],
    examCheatSheet: [
      'Page Table Size = (Number of Virtual Pages) × (Page Table Entry Size).',
      'Page Fault EMAT = (1 − p)·t_mem + p·t_page_fault_service.',
      'Internal fragmentation in paging averages 0.5 × Page Size per process; external fragmentation is zero.',
    ],
    commonMistakes: [
      'Forgetting that a TLB miss on a single-level page table requires TWO memory accesses (1 for page table entry + 1 for actual data word).',
      'Mixing up page size (determines offset bits) with page table entry size (determines total page table bytes).',
    ],
    flashcards: [
      {
        id: 'fc-vm-1',
        question: 'Why does LRU never exhibit Belady Anomaly?',
        answer: 'LRU satisfies the stack inclusion property: the set of pages in memory with k frames is always a subset of the pages in memory with k + 1 frames.',
      },
    ],
    updatedAt: NOW,
  },
  {
    id: 'dbms-normalization',
    subjectId: 'dbms',
    title: 'Relational Model & Database Normalization (1NF to BCNF)',
    subtitle: 'Functional dependencies, closure, canonical cover, and lossless decomposition',
    difficulty: 'Intermediate',
    estimatedMinutes: 45,
    sandboxKey: 'normalization',
    video: {
      title: 'Database Normalization 1NF, 2NF, 3NF & BCNF with Examples',
      youtubeUrl: 'https://www.youtube.com/watch?v=ABwD8IYByfk',
      videoId: 'ABwD8IYByfk',
      channel: 'Gate Smashers',
      duration: '17:25',
      rationale:
        'Demonstrates exact insertion, update, and deletion anomalies on unnormalized schemas before decomposing step-by-step through BCNF.',
      chapters: [
        { time: '00:00', label: 'Why redundancy triggers update & delete anomalies' },
        { time: '04:15', label: '1NF atomicity and 2NF partial dependency removal' },
        { time: '09:10', label: '3NF transitive dependencies and prime attributes' },
        { time: '13:30', label: 'BCNF strict superkey rule vs dependency preservation' },
      ],
    },
    summary:
      'Normalization systematically eliminates data redundancy and modification anomalies by decomposing relations using Functional Dependencies (FDs). Every valid decomposition must guarantee a lossless join, while balancing strictness (BCNF) against dependency preservation (3NF).',
    keyTakeaways: [
      '1NF: All attribute values are atomic (no repeating groups or multi-valued cells).',
      '2NF: In 1NF and no non-prime attribute is partially dependent on a proper subset of any candidate key.',
      '3NF: For every non-trivial FD X -> Y, either X is a superkey OR Y is a prime attribute.',
      'BCNF: For every non-trivial FD X -> Y, X MUST be a superkey. Always lossless, but may sacrifice dependency preservation.',
    ],
    codeSnippets: [
      {
        title: 'SQL: Normalized 3NF / BCNF Schema DDL',
        language: 'sql',
        code: `CREATE TABLE departments (
  dept_id      INT PRIMARY KEY,
  dept_name    VARCHAR(80) NOT NULL UNIQUE,
  building     VARCHAR(60) NOT NULL
);

CREATE TABLE instructors (
  instructor_id INT PRIMARY KEY,
  full_name     VARCHAR(120) NOT NULL,
  dept_id       INT NOT NULL REFERENCES departments(dept_id)
);

CREATE TABLE courses (
  course_code   VARCHAR(16) PRIMARY KEY,
  title         VARCHAR(150) NOT NULL,
  instructor_id INT NOT NULL REFERENCES instructors(instructor_id)
);

CREATE TABLE enrollments (
  student_id    INT NOT NULL,
  course_code   VARCHAR(16) NOT NULL REFERENCES courses(course_code),
  grade         CHAR(2),
  PRIMARY KEY (student_id, course_code)
);`,
      },
    ],
    complexityTable: [
      { operation: '1NF', best: 'Atomic Cells', average: 'No Repeating Groups', worst: 'Partial + Transitive FDs', space: 'Single Table' },
      { operation: '2NF', best: 'No Partial FD', average: 'Key Completeness', worst: 'Transitive FDs Remain', space: 'Split Key Deps' },
      { operation: '3NF', best: 'Lossless + Dep-Pres', average: 'Industry Default', worst: 'Prime -> Non-Key Overlap', space: 'Normalized' },
      { operation: 'BCNF', best: 'Zero FD Redundancy', average: 'Every LHS Superkey', worst: 'May Lose FD Pres.', space: 'Strictest FD NF' },
    ],
    examCheatSheet: [
      'Lossless Join Test for R1, R2: (R1 ∩ R2) -> R1 OR (R1 ∩ R2) -> R2 must hold in F+.',
      'Every binary relation (only 2 attributes) is ALWAYS in BCNF.',
      '3NF ALWAYS admits a decomposition that is BOTH lossless-join AND dependency-preserving.',
    ],
    commonMistakes: [
      'Forgetting the "Y is a prime attribute" escape clause in 3NF—many students mistakenly reject valid 3NF tables by testing BCNF instead.',
      'Checking only one candidate key instead of ALL candidate keys when identifying prime attributes.',
    ],
    flashcards: [
      {
        id: 'fc-dbms-1',
        question: 'Can a relation with no composite candidate keys violate 2NF?',
        answer: 'No. Partial dependencies require a proper subset of a candidate key, which cannot exist if every candidate key consists of a single attribute.',
      },
      {
        id: 'fc-dbms-2',
        question: 'When would a database engineer deliberately stop at 3NF instead of BCNF?',
        answer: 'When BCNF decomposition breaks dependency preservation, forcing expensive multi-table joins on every write just to enforce a business constraint.',
      },
    ],
    updatedAt: NOW,
  },
  {
    id: 'dbms-sql-indexing',
    subjectId: 'dbms',
    title: 'SQL Joins, Window Functions & B+ Tree Indexing',
    subtitle: 'Query execution order, analytical SQL, clustered indexes, and query plans',
    difficulty: 'Foundational',
    estimatedMinutes: 45,
    video: {
      title: 'B+ Trees and Database Indexing Internals Explained',
      youtubeUrl: 'https://www.youtube.com/watch?v=aZjYr87r1b8',
      videoId: 'aZjYr87r1b8',
      channel: 'Abdul Bari',
      duration: '19:12',
      rationale:
        'Explains why disk block fan-out makes B+ trees dramatically shallower than binary search trees and why leaf-level linked lists accelerate SQL range scans.',
      chapters: [
        { time: '00:00', label: 'Disk block I/O cost and why BSTs fail on disk' },
        { time: '05:20', label: 'B-Tree vs B+ Tree structural differences' },
        { time: '11:00', label: 'Insertion, leaf split, and parent key promotion' },
        { time: '15:40', label: 'Range queries via sequential leaf pointers' },
      ],
    },
    summary:
      'SQL is a declarative relational language where logical evaluation order (FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> WINDOW -> ORDER BY -> LIMIT) governs query semantics. Underneath, B+ Tree indexes keep disk reads to 3–4 page hops even across tens of millions of rows.',
    keyTakeaways: [
      'WHERE filters rows BEFORE grouping; HAVING filters aggregated groups AFTER GROUP BY.',
      'Window functions (ROW_NUMBER, RANK, DENSE_RANK, LAG/LEAD) compute aggregates without collapsing input rows.',
      'B+ Trees store data pointers exclusively in linked leaf nodes, maximizing internal node fan-out and enabling O(log_B N + K) range scans.',
      'Composite index (a, b) serves lookups on (a) and (a, b), but cannot use index seeks for (b) alone (leftmost prefix rule).',
    ],
    codeSnippets: [
      {
        title: 'SQL: Top-2 Scorers per Subject using Window Functions',
        language: 'sql',
        code: `WITH ranked_scores AS (
  SELECT
    subject_code,
    student_id,
    score,
    DENSE_RANK() OVER (
      PARTITION BY subject_code
      ORDER BY score DESC
    ) AS rnk
  FROM exam_results
)
SELECT subject_code, student_id, score
FROM ranked_scores
WHERE rnk <= 2
ORDER BY subject_code, rnk;`,
      },
      {
        title: 'Python + SQLite Parameterized Query Pattern',
        language: 'python',
        code: `import sqlite3

def find_high_scorers(conn: sqlite3.Connection, subject: str, min_score: int):
    # Always use parameterized placeholders (?) to prevent SQL injection
    sql = """
        SELECT student_id, score
        FROM exam_results
        WHERE subject_code = ? AND score >= ?
        ORDER BY score DESC
    """
    return conn.execute(sql, (subject, min_score)).fetchall()`,
      },
    ],
    complexityTable: [
      { operation: 'Full Table Scan', best: 'O(N blocks)', average: 'O(N blocks)', worst: 'O(N blocks)', space: 'O(1)' },
      { operation: 'B+ Tree Point Seek', best: 'O(log_B N)', average: 'O(log_B N)', worst: 'O(log_B N)', space: 'O(N)' },
      { operation: 'B+ Tree Range Scan (K rows)', best: 'O(log_B N + K)', average: 'O(log_B N + K)', worst: 'O(log_B N + K)', space: 'O(N)' },
      { operation: 'Hash Index Equality', best: 'O(1)', average: 'O(1)', worst: 'No Range Scans', space: 'O(N)' },
    ],
    examCheatSheet: [
      'B+ Tree non-leaf node order p: holds at most p pointers and (p − 1) keys.',
      'COUNT(*) counts all rows including NULLs; COUNT(col) ignores NULL values in col.',
      'NULL = NULL evaluates to UNKNOWN (falsy in WHERE); always test with IS NULL / IS NOT NULL.',
    ],
    commonMistakes: [
      'Filtering a LEFT JOIN right-table column in WHERE instead of the ON clause silently converts it into an INNER JOIN.',
      'Placing a function around an indexed column (`WHERE YEAR(created_at) = 2026`) disables B+ Tree index seek; rewrite as a range predicate.',
    ],
    flashcards: [
      {
        id: 'fc-sql-1',
        question: 'Why do relational databases prefer B+ Trees over B-Trees for primary and secondary indexes?',
        answer: 'Because B+ Tree internal nodes store only keys and child pointers (no record payloads), more keys fit per 4–16KB disk page, reducing tree height, and linked leaves make ORDER BY / BETWEEN range scans sequential.',
      },
      {
        id: 'fc-sql-2',
        question: 'What is the difference between RANK() and DENSE_RANK()?',
        answer: 'On a tie for 1st place (two rows), RANK() assigns 1, 1, 3 (skipping 2), whereas DENSE_RANK() assigns 1, 1, 2 without gaps.',
      },
    ],
    updatedAt: NOW,
  },
  {
    id: 'dbms-acid-transactions',
    subjectId: 'dbms',
    title: 'ACID Transactions, Concurrency Control & Recovery',
    subtitle: 'Conflict serializability, 2PL, isolation anomalies, and Write-Ahead Logging',
    difficulty: 'Advanced',
    estimatedMinutes: 45,
    video: {
      title: 'Conflict Serializability & Precedence Graph Method',
      youtubeUrl: 'https://www.youtube.com/watch?v=s8tSkHAfqhk',
      videoId: 's8tSkHAfqhk',
      channel: 'Gate Smashers',
      duration: '13:55',
      rationale:
        'Gives a fast, error-proof mechanical procedure to construct precedence graphs and determine serial schedules in under 60 seconds during exams.',
      chapters: [
        { time: '00:00', label: 'Conflicting operations (RW, WR, WW on same item)' },
        { time: '04:10', label: 'Building the Precedence (Serialization) Graph' },
        { time: '08:50', label: 'Cycle detection and topological serial order' },
        { time: '11:30', label: 'Strict 2PL and cascadeless schedules' },
      ],
    },
    summary:
      'Transactions group database operations into atomic, consistent, isolated, and durable (ACID) units. Schedulers preserve isolation via Two-Phase Locking (2PL) or MVCC while Write-Ahead Logging (WAL) guarantees crash recovery through undo/redo logs.',
    keyTakeaways: [
      'A schedule is conflict-serializable iff its precedence graph is acyclic (a DAG).',
      'Strict 2PL holds all exclusive (write) locks until commit/abort, preventing both dirty reads and cascading rollbacks.',
      'SQL isolation levels trade throughput against anomalies: Read Uncommitted -> Read Committed -> Repeatable Read -> Serializable.',
      'WAL Rule: Flush log records to stable storage BEFORE writing modified dirty data pages to disk.',
    ],
    codeSnippets: [
      {
        title: 'SQL: Explicit Transaction with Row-Level Locking',
        language: 'sql',
        code: `BEGIN TRANSACTION;

SELECT balance
FROM accounts
WHERE account_id = 101
FOR UPDATE;

UPDATE accounts SET balance = balance - 500 WHERE account_id = 101;
UPDATE accounts SET balance = balance + 500 WHERE account_id = 202;

COMMIT;`,
      },
    ],
    complexityTable: [
      { operation: 'Read Uncommitted', best: 'Dirty Read: Yes', average: 'Non-Repeat: Yes', worst: 'Phantom: Yes', space: 'No Read Locks' },
      { operation: 'Read Committed', best: 'Dirty Read: No', average: 'Non-Repeat: Yes', worst: 'Phantom: Yes', space: 'Short Read Locks' },
      { operation: 'Repeatable Read', best: 'Dirty Read: No', average: 'Non-Repeat: No', worst: 'Phantom: Possible', space: 'Row Locks / MVCC' },
      { operation: 'Serializable', best: 'Dirty Read: No', average: 'Non-Repeat: No', worst: 'Phantom: No', space: 'Range / SSI Locks' },
    ],
    examCheatSheet: [
      'Hierarchy: Strict ⊂ Cascadeless ⊂ Recoverable. Every Conflict-Serializable schedule is View-Serializable (converse false with blind writes).',
      'Basic 2PL guarantees conflict serializability, NOT freedom from deadlock or cascading aborts.',
      'Thomas Write Rule skips obsolete writes in timestamp ordering to allow view-serializable non-conflict-serializable schedules.',
    ],
    commonMistakes: [
      'Adding edges for Read-Read operations on the same data item—two reads never conflict.',
      'Assuming 2PL prevents deadlocks: 2PL can deadlock easily when two transactions acquire shared locks then attempt upgrades.',
    ],
    flashcards: [
      {
        id: 'fc-acid-1',
        question: 'What is a Phantom Read and why do row-level locks alone fail to stop it?',
        answer: 'A phantom read happens when a second execution of a range query sees newly inserted rows matching its WHERE predicate. Row locks only guard existing rows, so range/predicate locks or Serializable Snapshot Isolation are required.',
      },
    ],
    updatedAt: NOW,
  },
  {
    id: 'cn-tcp-handshake',
    subjectId: 'cn',
    title: 'TCP 3-Way Handshake, Flow & Congestion Control',
    subtitle: 'Sequence numbers, state transitions, sliding windows, and AIMD slow start',
    difficulty: 'Intermediate',
    estimatedMinutes: 45,
    sandboxKey: 'tcp-handshake',
    video: {
      title: 'TCP 3-Way Handshake, Sequence Numbers & Congestion Control',
      youtubeUrl: 'https://www.youtube.com/watch?v=F27PLin3mq0',
      videoId: 'F27PLin3mq0',
      channel: 'Hussein Nasser',
      duration: '16:40',
      rationale:
        'Traces exact SYN, SYN-ACK, ACK sequence/acknowledgment increments and explains why TIME_WAIT exists in production TCP stacks.',
      chapters: [
        { time: '00:00', label: 'Why 2-way handshake fails on delayed duplicates' },
        { time: '04:30', label: 'SYN, SYN-ACK, ACK ISN increment mechanics' },
        { time: '09:45', label: '4-way FIN teardown and TIME_WAIT (2×MSL)' },
        { time: '13:10', label: 'Flow control (rwnd) vs Congestion control (cwnd)' },
      ],
    },
    summary:
      'TCP provides a reliable, ordered, full-duplex byte stream over unreliable IP packets. Connection setup uses a 3-way handshake to synchronize both directions initial sequence numbers (ISN), while effective sending rate is bounded by min(cwnd, rwnd).',
    keyTakeaways: [
      'SYN and FIN flags each consume 1 virtual sequence number even with 0 bytes of payload.',
      'Sending window = min(Congestion Window cwnd, Receiver Advertised Window rwnd).',
      'Slow Start doubles cwnd every RTT until ssthresh; Congestion Avoidance grows linearly (+1 MSS per RTT).',
      'Timeout resets ssthresh = cwnd/2 and cwnd = 1 MSS; Triple Duplicate ACK triggers Fast Retransmit & Fast Recovery (cwnd = cwnd/2).',
    ],
    codeSnippets: [
      {
        title: 'Python: Minimal TCP Echo Server (socket)',
        language: 'python',
        code: `import socket

def run_echo_server(host: str = '127.0.0.1', port: int = 9000) -> None:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as srv:
        srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        srv.bind((host, port))
        srv.listen(16)
        conn, addr = srv.accept()  # Completes 3-way handshake
        with conn:
            while data := conn.recv(4096):
                conn.sendall(data)`,
      },
    ],
    complexityTable: [
      { operation: 'TCP Handshake', best: '1.5 RTT', average: 'SYN/SYN-ACK/ACK', worst: 'SYN Retransmit', space: 'Kernel TCB' },
      { operation: 'Slow Start', best: 'Exponential', average: 'cwnd × 2 / RTT', worst: 'Hits ssthresh', space: 'O(1)' },
      { operation: 'Congestion Avoidance', best: 'Linear (AIMD)', average: '+1 MSS / RTT', worst: 'Packet Loss', space: 'O(1)' },
      { operation: 'UDP Transport', best: '0 RTT Setup', average: '8-byte Header', worst: 'No Reliability', space: 'Stateless' },
    ],
    examCheatSheet: [
      'Wrap-around time for 32-bit TCP sequence numbers = 2^32 bytes / Bandwidth (bytes/sec).',
      'Stop-and-Wait efficiency η = 1 / (1 + 2a), where a = Propagation Delay / Transmission Delay.',
      'Go-Back-N max sender window = 2^k − 1; Selective Repeat max sender window = 2^(k−1).',
    ],
    commonMistakes: [
      'Forgetting that a pure ACK segment (no data, no SYN/FIN) does NOT consume a sequence number.',
      'Confusing Flow Control (protects receiver buffer via rwnd) with Congestion Control (protects intermediate routers via cwnd).',
    ],
    flashcards: [
      {
        id: 'fc-tcp-1',
        question: 'Why does the active closer wait in TIME_WAIT for 2 × MSL before closing?',
        answer: 'First, to ensure the final ACK reaches the peer (allowing retransmission if the peer resends FIN). Second, to let delayed duplicate segments from the old connection expire in the network before the same 4-tuple is reused.',
      },
      {
        id: 'fc-tcp-2',
        question: 'How does TCP react differently to 3 Duplicate ACKs versus a Timeout?',
        answer: '3 Duplicate ACKs imply the network is still delivering packets (mild congestion), so Fast Recovery halves cwnd. A Timeout implies severe congestion, dropping cwnd back to 1 MSS and restarting Slow Start.',
      },
    ],
    updatedAt: NOW,
  },
  {
    id: 'cn-ip-routing',
    subjectId: 'cn',
    title: 'IPv4 Subnetting, CIDR & Routing Protocols',
    subtitle: 'Longest prefix match, VLSM subnet calculations, OSPF vs BGP',
    difficulty: 'Intermediate',
    estimatedMinutes: 40,
    video: {
      title: 'CIDR Subnetting & Longest Prefix Matching Made Simple',
      youtubeUrl: 'https://www.youtube.com/watch?v=eMamgWllRFY',
      videoId: 'eMamgWllRFY',
      channel: 'Neso Academy',
      duration: '14:20',
      rationale:
        'Teaches fast binary-free bit-boundary subnetting tricks and demonstrates exact router forwarding table prefix matching.',
      chapters: [
        { time: '00:00', label: 'Classless Inter-Domain Routing (/n notation)' },
        { time: '04:40', label: 'Usable host count: 2^(32−n) − 2' },
        { time: '08:50', label: 'Supernetting aggregation rules' },
        { time: '11:45', label: 'Longest Prefix Match in router forwarding tables' },
      ],
    },
    summary:
      'CIDR replaces rigid IPv4 address classes with arbitrary prefix lengths (/n), conserving IPv4 space and shrinking core router tables via route aggregation. Routers forward packets using Longest Prefix Match while exchanging topology via Distance-Vector (RIP), Link-State (OSPF), or Path-Vector (BGP) protocols.',
    keyTakeaways: [
      'A /n IPv4 block contains 2^(32−n) total addresses and 2^(32−n) − 2 usable host addresses (excluding network ID and broadcast).',
      'Routers apply the destination IP against each entry mask and choose the matching route with the LONGEST prefix length.',
      'OSPF (Intra-AS) floods link-state advertisements and computes shortest paths via Dijkstra; BGP (Inter-AS) runs policy-based path-vector over TCP port 179.',
      'RIP (Distance-Vector / Bellman-Ford) suffers from Count-to-Infinity, mitigated by Split Horizon and Poison Reverse.',
    ],
    codeSnippets: [
      {
        title: 'Python: IPv4 CIDR Subnet Inspector (ipaddress)',
        language: 'python',
        code: `import ipaddress

def inspect_cidr(cidr: str) -> dict[str, object]:
    net = ipaddress.ip_network(cidr, strict=False)
    hosts = list(net.hosts())
    return {
        'network': str(net.network_address),
        'broadcast': str(net.broadcast_address),
        'netmask': str(net.netmask),
        'usable_hosts': len(hosts),
        'first_host': str(hosts[0]) if hosts else None,
        'last_host': str(hosts[-1]) if hosts else None,
    }`,
      },
    ],
    complexityTable: [
      { operation: 'RIP (Distance Vector)', best: 'UDP 520', average: 'Bellman-Ford', worst: 'Max 15 Hops', space: 'Neighbor Tables' },
      { operation: 'OSPF (Link State)', best: 'IP Proto 89', average: 'Dijkstra SPF', worst: 'Fast Convergence', space: 'Full LSDB' },
      { operation: 'BGP (Path Vector)', best: 'TCP 179', average: 'Policy Routing', worst: 'Loop-Free AS-Path', space: 'Global RIB' },
    ],
    examCheatSheet: [
      'IPv4 Fragmentation Offset field is measured in units of 8 bytes; every non-last fragment payload MUST be a multiple of 8 bytes.',
      'Three mandatory CIDR block rules: addresses contiguous, block size power of 2, first address divisible by block size.',
    ],
    commonMistakes: [
      'Subtracting header size incorrectly during IPv4 fragmentation: MTU includes the 20-byte IP header, so max payload per fragment is floor((MTU − 20) / 8) × 8.',
      'Forgetting that ARP operates over Ethernet broadcast to map IP -> MAC within the same LAN, not across routers.',
    ],
    flashcards: [
      {
        id: 'fc-net-1',
        question: 'How many usable host addresses exist in a /26 IPv4 subnet?',
        answer: '32 − 26 = 6 host bits, giving 2^6 = 64 total addresses and 64 − 2 = 62 usable host addresses.',
      },
    ],
    updatedAt: NOW,
  },
  {
    id: 'cn-http-dns-tls',
    subjectId: 'cn',
    title: 'HTTP/2, HTTP/3, DNS & TLS Handshake',
    subtitle: 'Recursive DNS resolution, TLS 1.3 1-RTT key exchange, and QUIC multiplexing',
    difficulty: 'Intermediate',
    estimatedMinutes: 35,
    video: {
      title: 'How HTTPS, TLS 1.3, and DNS Work End-to-End',
      youtubeUrl: 'https://www.youtube.com/watch?v=j9QmMEWmcfo',
      videoId: 'j9QmMEWmcfo',
      channel: 'ByteByteGo',
      duration: '12:15',
      rationale:
        'Connects DNS lookup, TCP/QUIC transport, asymmetric TLS handshake, and symmetric session encryption into one coherent mental model.',
      chapters: [
        { time: '00:00', label: 'Recursive resolver vs iterative root/TLD/authoritative DNS' },
        { time: '03:50', label: 'TLS 1.3 Diffie-Hellman key exchange & CA certificates' },
        { time: '08:10', label: 'HTTP/2 multiplexing vs TCP head-of-line blocking' },
        { time: '10:30', label: 'HTTP/3 over QUIC (UDP) independent streams' },
      ],
    },
    summary:
      'Modern web requests traverse DNS (translating hostnames to IPs), TLS 1.3 (establishing authenticated forward-secret symmetric keys in 1 RTT), and HTTP/2 or HTTP/3 (multiplexing concurrent requests without connection explosion).',
    keyTakeaways: [
      'TLS uses asymmetric cryptography (ECDHE + RSA/ECDSA certs) ONLY for handshake authentication & key agreement, then switches to fast symmetric AES-GCM / ChaCha20.',
      'HTTP/2 solves HTTP/1.1 head-of-line blocking at the HTTP layer, but a single lost TCP packet still stalls all multiplexed streams.',
      'HTTP/3 moves to QUIC over UDP with built-in TLS 1.3, eliminating cross-stream TCP head-of-line blocking and supporting connection migration.',
    ],
    codeSnippets: [
      {
        title: 'Python: Inspecting TLS Certificate & Protocol',
        language: 'python',
        code: `import socket
import ssl

def inspect_tls(hostname: str, port: int = 443) -> tuple[str | None, tuple]:
    ctx = ssl.create_default_context()
    with socket.create_connection((hostname, port), timeout=5) as sock:
        with ctx.wrap_socket(sock, server_hostname=hostname) as tls_sock:
            return tls_sock.version(), tls_sock.cipher()`,
      },
    ],
    complexityTable: [
      { operation: 'HTTP/1.1', best: 'Keep-Alive', average: '6 TCP Conns/Host', worst: 'HTTP HoL Blocking', space: 'Text Headers' },
      { operation: 'HTTP/2', best: 'Single TCP Stream', average: 'HPACK Binary', worst: 'TCP HoL Blocking', space: 'Stream Frames' },
      { operation: 'HTTP/3 (QUIC)', best: 'UDP + TLS 1.3', average: 'Independent Streams', worst: '0-RTT Resume', space: 'Connection ID' },
    ],
    examCheatSheet: [
      'Standard ports: DNS 53 (UDP/TCP), HTTP 80, HTTPS 443, SSH 22, SMTP 25, BGP 179.',
      'DNS primarily uses UDP for small queries (<512 bytes) and falls back to TCP for zone transfers or truncated responses.',
    ],
    commonMistakes: [
      'Believing HTTPS encrypts HTTP payloads with the server RSA public key—actual bulk encryption is symmetric (AES-GCM) using ephemeral session keys.',
    ],
    flashcards: [
      {
        id: 'fc-web-1',
        question: 'Why does HTTP/3 run over UDP instead of TCP?',
        answer: 'TCP is ossified in OS kernels and routers and enforces strict single-stream ordering. Running QUIC in user-space over UDP lets independent HTTP streams proceed even when one packet is lost.',
      },
    ],
    updatedAt: NOW,
  },
  {
    id: 'oop-dynamic-dispatch',
    subjectId: 'oop',
    title: 'Polymorphism, VTables & Dynamic Dispatch',
    subtitle: 'Static vs dynamic binding, virtual pointer lookup, and Python MRO (C3)',
    difficulty: 'Intermediate',
    estimatedMinutes: 40,
    sandboxKey: 'oop-dispatch',
    video: {
      title: 'Virtual Functions, VTables & Dynamic Dispatch Under the Hood',
      youtubeUrl: 'https://www.youtube.com/watch?v=4NPOIaVuufM',
      videoId: '4NPOIaVuufM',
      channel: 'The Cherno',
      duration: '13:48',
      rationale:
        'Opens the hood on compiler-generated vtables and hidden vptr fields so runtime polymorphism feels mechanical rather than magical.',
      chapters: [
        { time: '00:00', label: 'Compile-time (static) vs Runtime (dynamic) dispatch' },
        { time: '04:05', label: 'Hidden vptr inside each polymorphic object instance' },
        { time: '08:15', label: 'Per-class VTable slot resolution at runtime' },
        { time: '11:20', label: 'Performance cost and virtual destructor necessity' },
      ],
    },
    summary:
      'Dynamic dispatch lets code invoke methods through a base interface while executing the concrete subclass override determined at runtime. Compiled languages (C++, Java) implement this via per-class Virtual Method Tables (VTables) and an instance vptr, while Python resolves attributes dynamically along its C3 Linearization Method Resolution Order (MRO).',
    keyTakeaways: [
      'Compile-time polymorphism: method overloading & generics/templates (resolved statically with zero indirection).',
      'Runtime polymorphism: method overriding via base pointer/reference (resolved via vptr -> vtable[slot]).',
      'Always declare base destructors virtual in C++ when deleting derived objects via a base pointer to avoid resource leaks.',
      'Python multiple inheritance resolves diamond hierarchies predictably using the C3 Linearization algorithm (`Class.__mro__`).',
    ],
    codeSnippets: [
      {
        title: 'Python: Abstract Base Class & Runtime Polymorphism',
        language: 'python',
        code: `from abc import ABC, abstractmethod
import math

class Shape(ABC):
    @abstractmethod
    def area(self) -> float:
        ...

class Circle(Shape):
    def __init__(self, radius: float) -> None:
        self.radius = radius

    def area(self) -> float:
        return math.pi * self.radius ** 2

class Rectangle(Shape):
    def __init__(self, width: float, height: float) -> None:
        self.width = width
        self.height = height

    def area(self) -> float:
        return self.width * self.height

def total_area(shapes: list[Shape]) -> float:
    return sum(s.area() for s in shapes)  # Dynamic dispatch`,
      },
    ],
    complexityTable: [
      { operation: 'Static Dispatch (Direct)', best: '0 Indirections', average: 'Inlinable', worst: 'Compile-Time Bound', space: '0 Extra Bytes' },
      { operation: 'C++ / Java VTable Call', best: '2 Pointer Loads', average: 'O(1) Slot Lookup', worst: 'Branch Predictor', space: '1 vptr / Object' },
      { operation: 'Python MRO Attribute Lookup', best: 'O(1) Dict Cache', average: 'C3 MRO Walk', worst: 'Dynamic Dict', space: 'Per-Class __dict__' },
    ],
    examCheatSheet: [
      'Constructors CANNOT be virtual (the object vptr is initialized during construction), whereas destructors SHOULD be virtual in polymorphic bases.',
      'Java methods are virtual by default unless declared `final`, `static`, or `private`.',
      'Pure virtual function (`= 0` in C++ or `@abstractmethod` in Python) turns a class into an uninstantiable abstract class.',
    ],
    commonMistakes: [
      'Confusing method overloading (same name, different parameter signatures — static) with method overriding (same signature in subclass — dynamic).',
      'Forgetting object slicing in C++ when passing polymorphic derived objects by value instead of pointer or reference.',
    ],
    flashcards: [
      {
        id: 'fc-oop-1',
        question: 'How many vtables exist if you allocate 1,000 Circle objects?',
        answer: 'Only ONE vtable exists for the Circle class in static read-only memory. Each of the 1,000 Circle instances stores a single hidden vptr pointing to that shared Circle vtable.',
      },
      {
        id: 'fc-oop-2',
        question: 'How does Python prevent duplicate calls in the Diamond Inheritance Problem?',
        answer: 'Python computes a monotonic C3 Linearization Method Resolution Order (MRO) so cooperative `super()` visits every ancestor in the diamond exactly once.',
      },
    ],
    updatedAt: NOW,
  },
  {
    id: 'oop-solid-python',
    subjectId: 'oop',
    title: 'SOLID Design Principles & Composition over Inheritance',
    subtitle: 'Decoupled interfaces, Liskov substitutability, and dependency injection in Python',
    difficulty: 'Intermediate',
    estimatedMinutes: 35,
    video: {
      title: 'SOLID Principles with Clean Practical Refactoring',
      youtubeUrl: 'https://www.youtube.com/watch?v=pTB30aXS77U',
      videoId: 'pTB30aXS77U',
      channel: 'ArjanCodes',
      duration: '18:05',
      rationale:
        'Refactors a realistic brittle Python service step-by-step using Protocol interfaces and dependency injection rather than toy animal classes.',
      chapters: [
        { time: '00:00', label: 'Single Responsibility & Open-Closed refactoring' },
        { time: '06:20', label: 'Liskov Substitution subtle contract violations' },
        { time: '11:10', label: 'Interface Segregation using typing.Protocol' },
        { time: '14:30', label: 'Dependency Inversion for unit-testable services' },
      ],
    },
    summary:
      'SOLID principles keep large object-oriented systems resilient to requirement changes. Favoring composition with narrow protocols over deep inheritance hierarchies eliminates fragile base classes and simplifies testing.',
    keyTakeaways: [
      'SRP: A module should have one cohesive reason to change.',
      'OCP: Extend behavior via new plugins/strategies rather than editing stable core conditionals.',
      'LSP: Any subclass must honor the behavioral preconditions, postconditions, and invariants of its base type.',
      'DIP: High-level business logic depends on abstractions (Protocols/Interfaces), not concrete database or HTTP drivers.',
    ],
    codeSnippets: [
      {
        title: 'Python: Dependency Inversion with typing.Protocol',
        language: 'python',
        code: `from typing import Protocol

class Notifier(Protocol):
    def send(self, recipient: str, message: str) -> None: ...

class OrderService:
    def __init__(self, notifier: Notifier) -> None:
        self._notifier = notifier  # Injected abstraction

    def confirm(self, email: str, order_id: str) -> None:
        self._notifier.send(email, f"Order {order_id} confirmed.")`,
      },
    ],
    complexityTable: [
      { operation: 'Deep Inheritance', best: 'Fast Reuse', average: 'Tight Coupling', worst: 'Fragile Base Class', space: 'Static Hierarchy' },
      { operation: 'Composition + Protocol', best: 'Runtime Swappable', average: 'Easy Unit Mocks', worst: 'Small Boilerplate', space: 'Modular Graph' },
    ],
    examCheatSheet: [
      'Classic LSP violation: Making Square inherit from mutable Rectangle breaks `setWidth()` independence.',
      'Strategy Pattern implements Open-Closed + Dependency Inversion cleanly without subclass explosion.',
    ],
    commonMistakes: [
      'Equating SRP with "a class can only have one method"—SRP is about cohesion around a single actor/responsibility.',
    ],
    flashcards: [
      {
        id: 'fc-solid-1',
        question: 'Why does Composition over Inheritance prevent class explosion?',
        answer: 'Combining m behaviors with n variants via inheritance needs m × n subclasses, whereas injecting composed collaborators needs only m + n classes.',
      },
    ],
    updatedAt: NOW,
  },
  {
    id: 'sys-caching-hashing',
    subjectId: 'sysdesign',
    title: 'Load Balancing, Caching & Consistent Hashing',
    subtitle: 'Cache-aside invalidation, virtual hash rings, and stampede mitigation',
    difficulty: 'Advanced',
    estimatedMinutes: 40,
    video: {
      title: 'Consistent Hashing & Distributed Caching Explained',
      youtubeUrl: 'https://www.youtube.com/watch?v=UF9IqmgjtCY',
      videoId: 'UF9IqmgjtCY',
      channel: 'ByteByteGo',
      duration: '10:52',
      rationale:
        'Visualizes why `hash(key) % N` triggers catastrophic cache invalidation during server scaling and how virtual nodes on a hash ring fix hot spots.',
      chapters: [
        { time: '00:00', label: 'Why modulo hashing fails when nodes join or crash' },
        { time: '03:20', label: 'Mapping keys and servers onto a 0..2^32−1 ring' },
        { time: '06:45', label: 'Virtual nodes for uniform load distribution' },
        { time: '09:00', label: 'Cache-aside, write-through, and stampede protection' },
      ],
    },
    summary:
      'High-throughput web systems combine Layer-7 load balancers, distributed in-memory caches (Redis/Memcached), and consistent hashing rings so adding or removing a node remaps only K/N keys instead of flushing the entire fleet.',
    keyTakeaways: [
      'Modulo hashing (`hash(k) % N`) remaps ~((N−1)/N) keys on resize; Consistent Hashing remaps only ~K/N keys.',
      'Virtual nodes (100–200 replicas per physical node) reduce variance in key distribution across the ring.',
      'Cache-Aside loads lazily on miss; Write-Through keeps cache synchronous with DB; Write-Back batches async DB writes for high write throughput.',
      'Prevent thundering herd (cache stampede) using request coalescing (singleflight) and jittered TTLs.',
    ],
    codeSnippets: [
      {
        title: 'Python: Consistent Hash Ring with Virtual Nodes',
        language: 'python',
        code: `import bisect
import hashlib

class ConsistentHashRing:
    def __init__(self, replicas: int = 100) -> None:
        self.replicas = replicas
        self.keys: list[int] = []
        self.nodes: dict[int, str] = {}

    def _hash(self, value: str) -> int:
        return int(hashlib.sha256(value.encode()).hexdigest()[:8], 16)

    def add_node(self, node: str) -> None:
        for i in range(self.replicas):
            h = self._hash(f"{node}#{i}")
            bisect.insort(self.keys, h)
            self.nodes[h] = node

    def get_node(self, item_key: str) -> str:
        h = self._hash(item_key)
        idx = bisect.bisect(self.keys, h) % len(self.keys)
        return self.nodes[self.keys[idx]]`,
      },
    ],
    complexityTable: [
      { operation: 'Modulo Hashing', best: 'O(1) Lookup', average: 'Simple', worst: '~100% Remap on Scale', space: 'O(N)' },
      { operation: 'Consistent Ring (v nodes)', best: 'O(log(N·v))', average: 'K/N Keys Moved', worst: 'Balanced w/ Virtuals', space: 'O(N·v)' },
    ],
    examCheatSheet: [
      'L4 Load Balancer routes on IP/TCP port (fast, kernel-level); L7 routes on HTTP URL/headers/cookies (smart, TLS termination).',
      'Bloom filters sitting in front of caches stop cache penetration attacks for non-existent keys with O(k) bit checks.',
    ],
    commonMistakes: [
      'Setting identical TTLs on bulk-loaded cache entries causes synchronized mass expiration and database overload.',
    ],
    flashcards: [
      {
        id: 'fc-sys-1',
        question: 'What is the difference between Cache Penetration and Cache Avalanche?',
        answer: 'Cache Penetration queries non-existent keys repeatedly (bypassing cache to hit the DB); Cache Avalanche occurs when huge numbers of valid keys expire at the exact same instant.',
      },
    ],
    updatedAt: NOW,
  },
  {
    id: 'sys-sharding-cap',
    subjectId: 'sysdesign',
    title: 'Database Sharding, Replication & CAP Theorem',
    subtitle: 'Leader-follower lag, quorum math (W + R > N), and horizontal partitioning',
    difficulty: 'Advanced',
    estimatedMinutes: 45,
    video: {
      title: 'CAP Theorem, Replication & Sharding Trade-Offs',
      youtubeUrl: 'https://www.youtube.com/watch?v=BHqjEjzAais',
      videoId: 'BHqjEjzAais',
      channel: 'Martin Kleppmann / Systems Talks',
      duration: '15:30',
      rationale:
        'Clarifies what CAP actually guarantees during real network partitions and explains PACELC latency vs consistency trade-offs.',
      chapters: [
        { time: '00:00', label: 'Why Partition Tolerance (P) is non-optional in networks' },
        { time: '04:20', label: 'CP (Linearizable) vs AP (Eventually Consistent) design' },
        { time: '08:45', label: 'Quorum reads and writes: W + R > N' },
        { time: '12:15', label: 'Range vs Hash sharding and cross-shard join costs' },
      ],
    },
    summary:
      'Replication scales read throughput and fault tolerance by copying data across nodes; Sharding (horizontal partitioning) scales write throughput and storage capacity by splitting key ranges across independent database clusters.',
    keyTakeaways: [
      'During a network partition (P), distributed stores must choose between returning an error (CP) or risking stale reads (AP).',
      'Quorum rule: With N replicas, write quorum W and read quorum R guarantee overlap of at least one fresh replica when W + R > N.',
      'Asynchronous leader-follower replication delivers low write latency but risks read-after-write anomalies unless reads stick to leader or track LSNs.',
      'Choose shard keys with high cardinality and uniform access patterns to prevent celebrity hot shards.',
    ],
    codeSnippets: [
      {
        title: 'Python: Quorum Overlap Validator',
        language: 'python',
        code: `def is_strong_quorum(replicas: int, write_q: int, read_q: int) -> bool:
    """Returns True if every read quorum intersects the latest write quorum."""
    if not (1 <= write_q <= replicas and 1 <= read_q <= replicas):
        raise ValueError("Quorums must be between 1 and N")
    return (write_q + read_q) > replicas`,
      },
    ],
    complexityTable: [
      { operation: 'Sync Replication', best: 'Zero Data Loss', average: 'Higher Write Lat.', worst: 'Stalls on Slow Node', space: 'N × Data' },
      { operation: 'Async Replication', best: 'Low Write Lat.', average: 'Eventual Consist.', worst: 'Replica Lag Loss', space: 'N × Data' },
      { operation: 'Hash Sharding', best: 'Uniform Writes', average: 'No Hot Ranges', worst: 'Range Scans Scatter', space: 'Data / Shards' },
    ],
    examCheatSheet: [
      'PACELC extends CAP: if Partition (P) choose A or C; Else (E) choose Latency (L) or Consistency (C).',
      'Typical quorum configuration for N = 3: W = 2, R = 2 (tolerates 1 node failure while reading latest state).',
    ],
    commonMistakes: [
      'Treating CAP as "pick any 2 of 3"—network partitions happen in real datacenters, so CA without P does not exist in distributed systems.',
    ],
    flashcards: [
      {
        id: 'fc-cap-1',
        question: 'If N = 5 replicas and W = 3, what is the minimum R required for strict quorum overlap?',
        answer: 'W + R > N => 3 + R > 5 => R >= 3.',
      },
    ],
    updatedAt: NOW,
  },

  // ── COMPUTER ORGANIZATION & DIGITAL LOGIC (CS-202) ──────────────────────────
  {
    id: 'coa-digital-pipelining',
    subjectId: 'coa',
    title: 'Digital Logic, Cache Memory & 5-Stage Pipelining',
    subtitle: 'K-Map minimization, set-associative cache tag math, and RISC pipeline hazards',
    difficulty: 'Intermediate',
    estimatedMinutes: 45,
    video: {
      title: 'Instruction Pipelining & Cache Architecture Explained Clearly',
      youtubeUrl: 'https://www.youtube.com/watch?v=qlH4-oHnBb8',
      videoId: 'qlH4-oHnBb8',
      channel: 'Gate Smashers',
      duration: '19:40',
      rationale:
        'Connects K-Map hardware blocks directly to cache address splitting and 5-stage pipeline speedup formulas with worked exam numericals.',
      chapters: [
        { time: '00:00', label: 'Combinational vs Sequential logic foundations' },
        { time: '05:15', label: 'Cache address breakdown: Tag, Set Index, and Block Offset' },
        { time: '10:30', label: '5-Stage RISC pipeline (IF, ID, EX, MEM, WB) throughput' },
        { time: '15:10', label: 'Structural, Data (RAW/WAR/WAW), and Control hazards' },
      ],
    },
    summary:
      'Modern CPUs combine minimal Boolean logic gates, multi-level set-associative caches, and overlapped instruction pipelines to push effective CPI toward 1.0 despite slow off-chip DRAM latency.',
    keyTakeaways: [
      'NAND and NOR are universal gates; Karnaugh Maps group adjacent minterms in powers of 2 to eliminate redundant literals.',
      'Physical address bits split into: Tag | Set Index | Block Offset, where Block Offset = log2(block size) and Set Index = log2(number of sets).',
      'Ideal k-stage pipeline speedup for n instructions is (n × k) / (k + n - 1), approaching k as n grows large.',
      'Operand forwarding resolves ALU-to-ALU RAW hazards with zero stalls, whereas a Load-Use hazard still requires 1 stall cycle.',
    ],
    codeSnippets: [
      {
        title: 'Python: Cache Address Split & Pipeline Speedup Calculator',
        language: 'python',
        code: `import math

def cache_address_bits(addr_bits: int, cache_bytes: int, block_bytes: int, ways: int) -> dict[str, int]:
    num_blocks = cache_bytes // block_bytes
    num_sets = num_blocks // ways
    offset_bits = int(math.log2(block_bytes))
    index_bits = int(math.log2(num_sets))
    tag_bits = addr_bits - index_bits - offset_bits
    return {"tag": tag_bits, "index": index_bits, "offset": offset_bits}

def pipeline_speedup(stages: int, instructions: int, stall_cycles: int = 0) -> float:
    non_pipelined = instructions * stages
    pipelined = stages + (instructions - 1) + stall_cycles
    return round(non_pipelined / pipelined, 3)

print(cache_address_bits(32, 32768, 64, 4))  # {'tag': 19, 'index': 7, 'offset': 6}
print(pipeline_speedup(5, 100, stall_cycles=12))`,
      },
    ],
    complexityTable: [
      { operation: 'Direct-Mapped Cache', best: '1 Comparator', average: 'Fast Hit Time', worst: 'High Conflict Misses', space: '1-way Sets' },
      { operation: 'k-Way Set-Associative', best: 'Balanced Latency', average: 'Low Conflict Misses', worst: 'k Comparators', space: 'k-way Sets' },
      { operation: 'Fully Associative', best: 'Zero Conflict Miss', average: 'Flexible Placement', worst: 'Expensive CAM Lookup', space: '1 Global Set' },
      { operation: '5-Stage RISC Pipeline', best: 'CPI -> 1.0', average: '1.2–1.4 CPI (Stalls)', worst: 'Branch Flush Penalty', space: '4 Pipeline Latches' },
    ],
    examCheatSheet: [
      'Effective Memory Access Time (Simultaneous): T_eff = h × T_cache + (1 - h) × T_mem. Hierarchical: T_eff = T_cache + (1 - h) × T_mem.',
      'Clock cycle time of a pipeline = max(stage delays) + inter-stage latch overhead.',
      'Write-Back cache uses a dirty bit to defer main-memory writes until eviction; Write-Through updates both immediately.',
    ],
    commonMistakes: [
      'Forgetting to add latch delay to the slowest pipeline stage when computing pipelined clock period in GATE/NET numericals.',
      'Confusing total cache size with tag-directory overhead (each block stores Tag + Valid + Dirty/LRU bits).',
    ],
    flashcards: [
      {
        id: 'fc-coa-1',
        question: 'In a 32-bit address space with 64 KB 4-way set-associative cache and 64-byte blocks, how many Tag bits are needed?',
        answer: 'Blocks = 64KB / 64B = 1024. Sets = 1024 / 4 = 256 -> Index = 8 bits. Offset = log2(64) = 6 bits. Tag = 32 - 8 - 6 = 18 bits.',
      },
      {
        id: 'fc-coa-2',
        question: 'Why does a Load-Use data hazard still require 1 bubble even with full operand forwarding?',
        answer: 'Because the loaded value is only available at the end of the MEM stage, which is too late for the next instruction entering EX on the immediately following cycle.',
      },
    ],
    updatedAt: NOW,
  },

  // ── THEORY OF COMPUTATION & COMPILER DESIGN (CS-304) ────────────────────────
  {
    id: 'toc-automata-compilers',
    subjectId: 'toc',
    title: 'Automata Theory, Undecidability & Compiler Parsing',
    subtitle: 'Chomsky hierarchy, Pumping Lemma, Halting Problem, and LL(1) / LR(1) parsers',
    difficulty: 'Advanced',
    estimatedMinutes: 50,
    video: {
      title: 'TOC & Compiler Design Complete Roadmap: DFA to LR Parsing',
      youtubeUrl: 'https://www.youtube.com/watch?v=58N2N7zJGrQ',
      videoId: '58N2N7zJGrQ',
      channel: 'Neso Academy',
      duration: '22:15',
      rationale:
        'Builds cleanly from finite state transitions and closure properties to LL(1) FIRST/FOLLOW sets and LR shift-reduce parsing without skipping proofs.',
      chapters: [
        { time: '00:00', label: 'Chomsky Hierarchy: Regular, CFL, CSL, Recursively Enumerable' },
        { time: '06:20', label: 'DFA vs NFA equivalence and Myhill-Nerode minimization' },
        { time: '12:40', label: 'Turing Machines, Rice Theorem, and Undecidability' },
        { time: '17:05', label: 'Compiler Phases: Lexical Analysis, LL(1), and LR(1)/LALR(1)' },
      ],
    },
    summary:
      'Theory of Computation defines the exact mathematical limits of what machines can recognize and decide, while Compiler Design applies finite automata and context-free grammars to translate high-level code into optimized machine instructions.',
    keyTakeaways: [
      'Chomsky Hierarchy: Regular (DFA) ⊂ DCFL (DPDA) ⊂ CFL (NPDA) ⊂ CSL (LBA) ⊂ Recursive ⊂ Recursively Enumerable (TM).',
      'Regular languages are closed under union, intersection, complement, Kleene star, and reversal; CFLs are NOT closed under intersection or complement.',
      'By Rice Theorem, every non-trivial semantic property of the language accepted by a Turing Machine is undecidable.',
      'LL(1) top-down parsers require eliminating left recursion and left factoring; LR(1)/LALR(1) bottom-up parsers handle left recursion directly.',
    ],
    codeSnippets: [
      {
        title: 'Python: Minimal DFA Simulator for Binary Strings Divisible by 3',
        language: 'python',
        code: `def accepts_divisible_by_3(binary_str: str) -> bool:
    """3-state DFA where state equals (value mod 3)."""
    transition = {
        0: {"0": 0, "1": 1},
        1: {"0": 2, "1": 0},
        2: {"0": 1, "1": 2},
    }
    state = 0
    for ch in binary_str:
        if ch not in ("0", "1"):
            return False
        state = transition[state][ch]
    return state == 0

print(accepts_divisible_by_3("110"))   # True  (6 mod 3 == 0)
print(accepts_divisible_by_3("1010"))  # False (10 mod 3 == 1)`,
      },
    ],
    complexityTable: [
      { operation: 'DFA Recognition', best: 'O(n)', average: 'O(n)', worst: 'O(n)', space: 'O(1) State' },
      { operation: 'CYK Parsing (CNF CFG)', best: 'O(n³)', average: 'O(n³)', worst: 'O(n³)', space: 'O(n²)' },
      { operation: 'LL(1) / LR(1) Parsing', best: 'O(n)', average: 'O(n)', worst: 'O(n)', space: 'O(n) Stack' },
      { operation: 'Halting Problem', best: 'Undecidable', average: 'Undecidable', worst: 'Semi-Decidable (RE)', space: 'Unbounded Tape' },
    ],
    examCheatSheet: [
      'Parser Power Hierarchy: LL(1) ⊂ LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)/LR(1).',
      'Every finite language is Regular; every Regular language is Context-Free.',
      'Pumping Lemma proves a language is NOT Regular/CFL; it can never prove a language IS Regular/CFL.',
    ],
    commonMistakes: [
      'Assuming a language is Regular just because it satisfies the Pumping Lemma condition (the lemma is necessary, not sufficient).',
      'Confusing Recursive (decidable, TM halts on all inputs) with Recursively Enumerable (TM may loop forever on rejected inputs).',
    ],
    flashcards: [
      {
        id: 'fc-toc-1',
        question: 'Is the intersection of two Context-Free Languages always Context-Free?',
        answer: 'No. Example: {a^n b^n c^m} ∩ {a^m b^n c^n} = {a^n b^n c^n}, which is Context-Sensitive, not Context-Free. However, CFL ∩ Regular IS always Context-Free.',
      },
      {
        id: 'fc-toc-2',
        question: 'Why must left recursion be removed before building an LL(1) parser?',
        answer: 'Because a top-down predictive parser expanding A -> Aα would recurse infinitely without consuming any input token.',
      },
    ],
    updatedAt: NOW,
  },

  // ── SOFTWARE ENGINEERING & TESTING (CS-305) ─────────────────────────────────
  {
    id: 'se-sdlc-testing',
    subjectId: 'se',
    title: 'SDLC, Agile Scrum, COCOMO & Software Testing',
    subtitle: 'Process models, cohesion vs coupling, cyclomatic complexity, and black/white-box testing',
    difficulty: 'Foundational',
    estimatedMinutes: 35,
    video: {
      title: 'Software Engineering Complete Essentials: SDLC, Metrics & Testing',
      youtubeUrl: 'https://www.youtube.com/watch?v=uJpQlyT_yk4',
      videoId: 'uJpQlyT_yk4',
      channel: 'Gate Smashers',
      duration: '17:50',
      rationale:
        'Summarizes high-frequency B.Tech, BCA, MCA, and UGC NET Software Engineering concepts including McCabe Cyclomatic Complexity and COCOMO formulas in one structured lecture.',
      chapters: [
        { time: '00:00', label: 'Waterfall, Spiral, Incremental, and Agile Scrum comparison' },
        { time: '05:10', label: 'High Cohesion vs Low Coupling design quality hierarchy' },
        { time: '10:00', label: 'Basic COCOMO effort estimation (Organic, Semi-Detached, Embedded)' },
        { time: '13:40', label: 'White-Box Testing, Control Flow Graphs & Cyclomatic Complexity V(G)' },
      ],
    },
    summary:
      'Software Engineering applies disciplined process models, modular design metrics, quantitative cost estimation, and systematic verification/validation testing so large engineering teams deliver reliable software on schedule.',
    keyTakeaways: [
      'Always aim for High Cohesion (best: Functional Cohesion) and Low Coupling (best: Data Coupling; worst: Content Coupling).',
      'McCabe Cyclomatic Complexity V(G) = E - N + 2P = (number of predicate nodes) + 1 = (number of bounded regions + 1).',
      'Verification asks "Are we building the product right?" (reviews, static analysis); Validation asks "Are we building the right product?" (dynamic testing).',
      'Black-box testing uses Equivalence Partitioning and Boundary Value Analysis (BVA); White-box testing targets Statement, Branch, and Path coverage.',
    ],
    codeSnippets: [
      {
        title: 'Python: Basic COCOMO & Cyclomatic Complexity Helper',
        language: 'python',
        code: `def basic_cocomo(kloc: float, mode: str = "organic") -> dict[str, float]:
    coeffs = {
        "organic": (2.4, 1.05, 2.5, 0.38),
        "semi-detached": (3.0, 1.12, 2.5, 0.35),
        "embedded": (3.6, 1.20, 2.5, 0.32),
    }
    a, b, c, d = coeffs[mode]
    effort_pm = a * (kloc ** b)
    dev_time_months = c * (effort_pm ** d)
    return {
        "effort_person_months": round(effort_pm, 2),
        "duration_months": round(dev_time_months, 2),
        "avg_team_size": round(effort_pm / dev_time_months, 2),
    }

def cyclomatic_complexity(edges: int, nodes: int, components: int = 1) -> int:
    return edges - nodes + 2 * components

print(basic_cocomo(32, "organic"))
print("V(G) =", cyclomatic_complexity(edges=11, nodes=9))`,
      },
    ],
    complexityTable: [
      { operation: 'Waterfall Model', best: 'Fixed Requirements', average: 'Clear Milestones', worst: 'Late Risk Discovery', space: 'Sequential Phases' },
      { operation: 'Spiral Model', best: 'High-Risk Projects', average: 'Iterative Prototyping', worst: 'Higher Mgmt Overhead', space: '4 Risk Quadrants' },
      { operation: 'Agile Scrum', best: 'Evolving Scope', average: '2-Week Sprints', worst: 'Scope Creep if Unmanaged', space: 'Backlog + Velocity' },
      { operation: 'Boundary Value Analysis', best: 'Catches Off-by-One', average: '4n + 1 Test Cases', worst: 'Ignores Internal Paths', space: 'Black-Box Technique' },
    ],
    examCheatSheet: [
      'Cohesion ranking (Best -> Worst): Functional > Sequential > Communicational > Procedural > Temporal > Logical > Coincidental.',
      'Coupling ranking (Best -> Worst): Data < Stamp < Control < External < Common < Content.',
      'Branch coverage (100%) strictly subsumes Statement coverage (100%), while Path coverage subsumes both.',
    ],
    commonMistakes: [
      'Inverting the ideal quality rule—remember: HIGH cohesion, LOW coupling (never low cohesion or high coupling).',
      'Swapping Verification (static/process-focused) and Validation (dynamic/user-requirement-focused).',
    ],
    flashcards: [
      {
        id: 'fc-se-1',
        question: 'A control-flow graph has 10 nodes, 13 edges, and 1 connected component. What is its Cyclomatic Complexity V(G)?',
        answer: 'V(G) = E - N + 2P = 13 - 10 + 2(1) = 5 linearly independent paths.',
      },
      {
        id: 'fc-se-2',
        question: 'What is the difference between Regression Testing and Smoke Testing?',
        answer: 'Smoke testing is a quick breadth-first sanity check to confirm a build is stable enough for testing; Regression testing re-runs test suites after code changes to verify existing features did not break.',
      },
    ],
    updatedAt: NOW,
  },

  // ── ARTIFICIAL INTELLIGENCE & MACHINE LEARNING (CS-402) ─────────────────────
  {
    id: 'ai-search-ml',
    subjectId: 'ai',
    title: 'Heuristic Search (A*, Alpha-Beta) & Machine Learning Foundations',
    subtitle: 'Admissible heuristics, adversarial game trees, gradient descent, and bias-variance trade-off',
    difficulty: 'Intermediate',
    estimatedMinutes: 45,
    video: {
      title: 'A* Search, Alpha-Beta Pruning & Core Machine Learning Explained',
      youtubeUrl: 'https://www.youtube.com/watch?v=j9QmMEWmcfo',
      videoId: 'j9QmMEWmcfo',
      channel: 'MIT OpenCourseWare / CS50 AI',
      duration: '24:10',
      rationale:
        'Visualizes A* admissibility proofs alongside game-tree pruning and supervised model generalization so students master both classical AI and modern ML.',
      chapters: [
        { time: '00:00', label: 'Uninformed (BFS, DFS, UCS) vs Informed (Greedy, A*) search' },
        { time: '06:30', label: 'Admissibility vs Consistency of heuristics in A* search' },
        { time: '12:15', label: 'Minimax & Alpha-Beta pruning branch elimination' },
        { time: '17:45', label: 'Supervised Learning, Gradient Descent & Bias-Variance Trade-off' },
      ],
    },
    summary:
      'Artificial Intelligence spans symbolic search and game-playing algorithms (A*, Minimax with Alpha-Beta pruning) as well as statistical Machine Learning models trained via gradient descent to generalize beyond training data.',
    keyTakeaways: [
      'A* evaluates f(n) = g(n) + h(n) and guarantees optimal paths on trees when h(n) is admissible (never overestimates true cost h*(n)) and on graphs when h(n) is consistent.',
      'Alpha-Beta pruning returns the exact same move as Minimax while reducing effective branching factor from O(b^d) down to O(b^(d/2)) under optimal move ordering.',
      'Total generalization error decomposes into Bias² + Variance + Irreducible Noise; L1 (Lasso) and L2 (Ridge) regularization curb high variance (overfitting).',
      'Evaluate imbalanced classifiers using Precision, Recall, F1-Score, and ROC-AUC rather than raw accuracy.',
    ],
    codeSnippets: [
      {
        title: 'Python: Minimal A* Search & Gradient Descent Update',
        language: 'python',
        code: `import heapq

def a_star(graph: dict[str, list[tuple[str, float]]], start: str, goal: str, h: dict[str, float]) -> float:
    pq: list[tuple[float, float, str]] = [(h[start], 0.0, start)]
    best_g: dict[str, float] = {start: 0.0}
    while pq:
        f_score, g_score, node = heapq.heappop(pq)
        if node == goal:
            return g_score
        if g_score > best_g.get(node, float("inf")):
            continue
        for nxt, weight in graph.get(node, []):
            cand_g = g_score + weight
            if cand_g < best_g.get(nxt, float("inf")):
                best_g[nxt] = cand_g
                heapq.heappush(pq, (cand_g + h[nxt], cand_g, nxt))
    return float("inf")

def gd_step(w: float, grad: float, lr: float = 0.01, l2_lambda: float = 0.001) -> float:
    """Single gradient descent update with L2 weight decay."""
    return w - lr * (grad + 2.0 * l2_lambda * w)`,
      },
    ],
    complexityTable: [
      { operation: 'BFS (Unweighted)', best: 'Complete & Optimal', average: 'O(b^d) Time', worst: 'O(b^d) Space', space: 'FIFO Queue' },
      { operation: 'IDDFS', best: 'Complete & Optimal', average: 'O(b^d) Time', worst: 'O(b·d) Space', space: 'Depth-Limited Stack' },
      { operation: 'A* Search (Consistent h)', best: 'Optimal Expanded', average: 'Depends on h(n)', worst: 'Exponential Space', space: 'Min-Heap + Closed Set' },
      { operation: 'Alpha-Beta Pruning', best: 'O(b^(d/2)) Time', average: 'O(b^(3d/4))', worst: 'O(b^d) Time', space: 'O(b·d) Stack' },
    ],
    examCheatSheet: [
      'Admissibility: 0 <= h(n) <= h*(n). Consistency (Monotonicity): h(n) <= c(n, n\') + h(n\'). Every consistent heuristic is admissible.',
      'High Bias = Underfitting (high train & validation error); High Variance = Overfitting (low train error, high validation error).',
      'F1-Score = 2 × (Precision × Recall) / (Precision + Recall) (harmonic mean).',
    ],
    commonMistakes: [
      'Assuming A* with an admissible (but non-consistent) heuristic never re-expands nodes in graph search—only consistency guarantees first expansion is optimal.',
      'Fitting feature scalers or imputers on the entire dataset before train/test split, causing data leakage.',
    ],
    flashcards: [
      {
        id: 'fc-ai-1',
        question: 'When does Alpha-Beta pruning achieve its best-case time complexity of O(b^(d/2))?',
        answer: 'When moves are ordered best-first (highest value first for MAX nodes, lowest value first for MIN nodes), allowing maximum branch cutoffs.',
      },
      {
        id: 'fc-ai-2',
        question: 'Why does L1 (Lasso) regularization encourage sparse weights whereas L2 (Ridge) shrinks weights smoothly toward zero?',
        answer: 'L1 adds a diamond-shaped |w| penalty whose corners lie on the coordinate axes, driving weak feature weights to exact zero; L2 adds a circular w² penalty whose gradient vanishes near zero.',
      },
    ],
    updatedAt: NOW,
  },
];

export const SEED_TOPICS: Topic[] = RAW_SEED_TOPICS.map((topic) => {
  const verified = VERIFIED_YOUTUBE_VIDEOS[topic.id];
  return {
    ...topic,
    video: verified
      ? {
          ...topic.video,
          videoId: verified.videoId,
          youtubeUrl: verified.youtubeUrl,
          title: verified.title,
          channel: verified.channel,
          duration: verified.duration,
        }
      : topic.video,
    detailedNotes: CORE_DETAILED_NOTES[topic.id] ?? [],
  };
});

