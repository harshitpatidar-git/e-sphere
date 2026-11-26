import { useMemo, useState } from 'react';
import { Plus, RotateCcw, Trash2 } from 'lucide-react';

type Policy = 'FCFS' | 'SJF' | 'PRIORITY' | 'RR';

interface ProcInput {
  pid: string;
  arrival: number;
  burst: number;
  priority: number;
}

interface GanttSlice {
  pid: string;
  start: number;
  end: number;
}

interface ProcResult extends ProcInput {
  completion: number;
  turnaround: number;
  waiting: number;
}

const DEFAULT_PROCS: ProcInput[] = [
  { pid: 'P1', arrival: 0, burst: 6, priority: 2 },
  { pid: 'P2', arrival: 1, burst: 4, priority: 1 },
  { pid: 'P3', arrival: 2, burst: 2, priority: 3 },
  { pid: 'P4', arrival: 3, burst: 5, priority: 2 },
];

const PROC_COLORS: Record<string, string> = {
  P1: 'bg-blue-600 text-white',
  P2: 'bg-emerald-600 text-white',
  P3: 'bg-amber-600 text-white',
  P4: 'bg-violet-600 text-white',
  P5: 'bg-cyan-600 text-white',
  P6: 'bg-rose-600 text-white',
  IDLE: 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
};

function runScheduler(
  procs: ProcInput[],
  policy: Policy,
  quantum: number
): { slices: GanttSlice[]; results: ProcResult[] } {
  if (procs.length === 0) return { slices: [], results: [] };
  const slices: GanttSlice[] = [];
  const completionMap = new Map<string, number>();

  if (policy === 'RR') {
    const ordered = [...procs].sort((a, b) => a.arrival - b.arrival);
    const remaining = new Map(ordered.map((p) => [p.pid, p.burst]));
    const queue: ProcInput[] = [];
    let time = 0;
    let idx = 0;

    while (idx < ordered.length || queue.length > 0) {
      while (idx < ordered.length && ordered[idx].arrival <= time) {
        queue.push(ordered[idx]);
        idx++;
      }
      if (queue.length === 0) {
        const nextArrival = ordered[idx].arrival;
        slices.push({ pid: 'IDLE', start: time, end: nextArrival });
        time = nextArrival;
        continue;
      }
      const proc = queue.shift()!;
      const rem = remaining.get(proc.pid) ?? 0;
      const run = Math.min(quantum, rem);
      slices.push({ pid: proc.pid, start: time, end: time + run });
      time += run;
      const nextRem = rem - run;
      remaining.set(proc.pid, nextRem);

      while (idx < ordered.length && ordered[idx].arrival <= time) {
        queue.push(ordered[idx]);
        idx++;
      }
      if (nextRem > 0) {
        queue.push(proc);
      } else {
        completionMap.set(proc.pid, time);
      }
    }
  } else {
    const remaining = [...procs];
    let time = 0;
    while (remaining.length > 0) {
      const ready = remaining.filter((p) => p.arrival <= time);
      if (ready.length === 0) {
        const nextArrival = Math.min(...remaining.map((p) => p.arrival));
        slices.push({ pid: 'IDLE', start: time, end: nextArrival });
        time = nextArrival;
        continue;
      }
      ready.sort((a, b) => {
        if (policy === 'SJF') return a.burst - b.burst || a.arrival - b.arrival;
        if (policy === 'PRIORITY') return a.priority - b.priority || a.arrival - b.arrival;
        return a.arrival - b.arrival;
      });
      const chosen = ready[0];
      slices.push({ pid: chosen.pid, start: time, end: time + chosen.burst });
      time += chosen.burst;
      completionMap.set(chosen.pid, time);
      const rmIdx = remaining.findIndex((p) => p.pid === chosen.pid);
      remaining.splice(rmIdx, 1);
    }
  }

  const results: ProcResult[] = procs.map((p) => {
    const completion = completionMap.get(p.pid) ?? 0;
    const turnaround = completion - p.arrival;
    const waiting = turnaround - p.burst;
    return { ...p, completion, turnaround, waiting };
  });

  return { slices, results };
}

export function CpuSchedulingSandbox() {
  const [policy, setPolicy] = useState<Policy>('RR');
  const [quantum, setQuantum] = useState<number>(2);
  const [procs, setProcs] = useState<ProcInput[]>(DEFAULT_PROCS);

  const { slices, results } = useMemo(() => runScheduler(procs, policy, quantum), [procs, policy, quantum]);
  const totalTime = slices.length > 0 ? slices[slices.length - 1].end : 1;
  const avgTat = results.length ? results.reduce((s, r) => s + r.turnaround, 0) / results.length : 0;
  const avgWt = results.length ? results.reduce((s, r) => s + r.waiting, 0) / results.length : 0;

  const updateProc = (index: number, field: 'arrival' | 'burst' | 'priority', raw: number) => {
    const clamped = field === 'arrival' ? Math.max(0, Math.min(20, raw)) : Math.max(1, Math.min(20, raw));
    setProcs((prev) => prev.map((p, i) => (i === index ? { ...p, [field]: clamped } : p)));
  };

  const addProc = () => {
    if (procs.length >= 6) return;
    setProcs((prev) => [
      ...prev,
      { pid: `P${prev.length + 1}`, arrival: prev.length, burst: 3, priority: 2 },
    ]);
  };

  const removeProc = (index: number) => {
    if (procs.length <= 2) return;
    setProcs((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              CPU Dispatch Gantt Timeline ({policy}{policy === 'RR' ? `, q = ${quantum}` : ''})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Total makespan: <span className="font-mono tabular-nums">{totalTime}</span> time units · Context dispatches: <span className="font-mono tabular-nums">{slices.length}</span>
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
            <span>Avg TAT: <strong className="text-blue-600 dark:text-blue-400">{avgTat.toFixed(2)}</strong></span>
            <span>Avg WT: <strong className="text-emerald-600 dark:text-emerald-400">{avgWt.toFixed(2)}</strong></span>
          </div>
        </div>

        {/* Gantt Chart */}
        <div className="space-y-2">
          <div className="w-full flex h-14 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700">
            {slices.map((s, idx) => {
              const widthPct = ((s.end - s.start) / Math.max(totalTime, 1)) * 100;
              const cls = PROC_COLORS[s.pid] ?? 'bg-slate-700 text-white';
              return (
                <div
                  key={`${s.pid}-${idx}`}
                  style={{ width: `${widthPct}%` }}
                  className={`${cls} flex flex-col items-center justify-center border-r border-white/20 last:border-r-0 px-1 overflow-hidden`}
                  title={`${s.pid}: t=${s.start} to t=${s.end}`}
                >
                  <span className="text-xs font-mono font-semibold truncate">{s.pid}</span>
                  <span className="text-[10px] font-mono opacity-85 tabular-nums">{s.end - s.start}u</span>
                </div>
              );
            })}
          </div>
          <div className="w-full flex justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
            <span>t = 0</span>
            <span>t = {Math.round(totalTime / 2)}</span>
            <span>t = {totalTime}</span>
          </div>
        </div>

        {/* Metrics table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                <th className="py-2 pr-3 font-medium">Process</th>
                <th className="py-2 px-2 text-right font-medium">AT</th>
                <th className="py-2 px-2 text-right font-medium">BT</th>
                <th className="py-2 px-2 text-right font-medium">Priority</th>
                <th className="py-2 px-2 text-right font-medium">CT</th>
                <th className="py-2 px-2 text-right font-medium">TAT (CT−AT)</th>
                <th className="py-2 pl-2 text-right font-medium">WT (TAT−BT)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-mono tabular-nums">
              {results.map((r) => (
                <tr key={r.pid}>
                  <td className="py-2 pr-3 font-semibold text-slate-900 dark:text-slate-100">{r.pid}</td>
                  <td className="py-2 px-2 text-right text-slate-600 dark:text-slate-300">{r.arrival}</td>
                  <td className="py-2 px-2 text-right text-slate-600 dark:text-slate-300">{r.burst}</td>
                  <td className="py-2 px-2 text-right text-slate-600 dark:text-slate-300">{r.priority}</td>
                  <td className="py-2 px-2 text-right text-slate-900 dark:text-slate-100">{r.completion}</td>
                  <td className="py-2 px-2 text-right text-blue-600 dark:text-blue-400 font-semibold">{r.turnaround}</td>
                  <td className="py-2 pl-2 text-right text-emerald-600 dark:text-emerald-400 font-semibold">{r.waiting}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-700 dark:text-slate-300">Scheduling Policy</p>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['FCFS', 'FCFS'],
                ['SJF', 'SJF (Non-Preempt)'],
                ['PRIORITY', 'Priority (1=High)'],
                ['RR', 'Round Robin'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setPolicy(k)}
                className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                  policy === k
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {policy === 'RR' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="rr-quantum" className="font-medium text-slate-700 dark:text-slate-300">
                Time Quantum (q)
              </label>
              <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{quantum} units</span>
            </div>
            <input
              id="rr-quantum"
              type="range"
              min={1}
              max={8}
              value={quantum}
              onChange={(e) => setQuantum(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
        )}

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-700 dark:text-slate-300">Process Workload Table</p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={addProc}
                disabled={procs.length >= 6}
                className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
              <button
                type="button"
                onClick={() => setProcs(DEFAULT_PROCS)}
                className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                aria-label="Reset processes"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-2">
            {procs.map((p, idx) => (
              <div
                key={p.pid}
                className="grid grid-cols-12 gap-1.5 items-center text-xs bg-slate-50 dark:bg-slate-800/60 p-2 rounded-lg"
              >
                <span className="col-span-2 font-mono font-semibold text-slate-900 dark:text-slate-100">{p.pid}</span>
                <label className="col-span-3 flex flex-col">
                  <span className="text-[10px] text-slate-400">AT</span>
                  <input
                    type="number"
                    min={0}
                    max={20}
                    value={p.arrival}
                    onChange={(e) => updateProc(idx, 'arrival', Number(e.target.value))}
                    className="w-full px-1.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono tabular-nums"
                  />
                </label>
                <label className="col-span-3 flex flex-col">
                  <span className="text-[10px] text-slate-400">BT</span>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={p.burst}
                    onChange={(e) => updateProc(idx, 'burst', Number(e.target.value))}
                    className="w-full px-1.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono tabular-nums"
                  />
                </label>
                <label className="col-span-3 flex flex-col">
                  <span className="text-[10px] text-slate-400">Pri</span>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={p.priority}
                    onChange={(e) => updateProc(idx, 'priority', Number(e.target.value))}
                    className="w-full px-1.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono tabular-nums"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => removeProc(idx)}
                  disabled={procs.length <= 2}
                  className="col-span-1 flex justify-center text-slate-400 hover:text-rose-600 disabled:opacity-30"
                  aria-label={`Remove ${p.pid}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
