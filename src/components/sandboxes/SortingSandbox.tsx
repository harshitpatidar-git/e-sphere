import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, Shuffle, SkipBack, SkipForward } from 'lucide-react';

type SortAlgo = 'insertion' | 'merge' | 'quick' | 'bubble';

interface SortStep {
  array: number[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
  pivot?: number;
  comparisons: number;
  swaps: number;
  note: string;
}

function generateSteps(initial: number[], algo: SortAlgo): SortStep[] {
  const arr = [...initial];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  const push = (
    note: string,
    comparing: number[] = [],
    swapping: number[] = [],
    sorted: number[] = [],
    pivot?: number
  ) => {
    steps.push({
      array: [...arr],
      comparing,
      swapping,
      sorted: [...sorted],
      pivot,
      comparisons,
      swaps,
      note,
    });
  };

  push('Initial unsorted array ready for traversal.');

  if (algo === 'bubble') {
    const done: number[] = [];
    for (let i = 0; i < arr.length; i++) {
      let changed = false;
      for (let j = 0; j < arr.length - i - 1; j++) {
        comparisons++;
        push(`Compare index ${j} (${arr[j]}) and ${j + 1} (${arr[j + 1]}).`, [j, j + 1], [], done);
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swaps++;
          changed = true;
          push(`Swap ${arr[j + 1]} and ${arr[j]} so larger value bubbles right.`, [], [j, j + 1], done);
        }
      }
      done.push(arr.length - i - 1);
      if (!changed) break;
    }
    push('Array completely sorted.', [], [], arr.map((_, i) => i));
  } else if (algo === 'insertion') {
    const done = [0];
    for (let i = 1; i < arr.length; i++) {
      const key = arr[i];
      let j = i - 1;
      push(`Select key ${key} at index ${i} to insert into sorted prefix.`, [i], [], done);
      while (j >= 0) {
        comparisons++;
        push(`Compare ${arr[j]} against key ${key}.`, [j, j + 1], [], done);
        if (arr[j] > key) {
          arr[j + 1] = arr[j];
          swaps++;
          push(`Shift ${arr[j]} right to index ${j + 1}.`, [], [j, j + 1], done);
          j--;
        } else {
          break;
        }
      }
      arr[j + 1] = key;
      done.push(i);
      push(`Placed key ${key} at index ${j + 1}.`, [], [j + 1], done);
    }
    push('Insertion Sort completed.', [], [], arr.map((_, i) => i));
  } else if (algo === 'merge') {
    const mergeSort = (l: number, r: number) => {
      if (l >= r) return;
      const m = Math.floor((l + r) / 2);
      mergeSort(l, m);
      mergeSort(m + 1, r);

      const left = arr.slice(l, m + 1);
      const right = arr.slice(m + 1, r + 1);
      let i = 0;
      let j = 0;
      let k = l;

      while (i < left.length && j < right.length) {
        comparisons++;
        push(`Merge [${l}..${m}] & [${m + 1}..${r}]: compare ${left[i]} vs ${right[j]}.`, [l + i, m + 1 + j]);
        if (left[i] <= right[j]) {
          arr[k] = left[i++];
        } else {
          arr[k] = right[j++];
        }
        swaps++;
        push(`Write ${arr[k]} into merged slot ${k}.`, [], [k]);
        k++;
      }
      while (i < left.length) {
        arr[k] = left[i++];
        swaps++;
        push(`Copy remaining left element ${arr[k]} to index ${k}.`, [], [k]);
        k++;
      }
      while (j < right.length) {
        arr[k] = right[j++];
        swaps++;
        push(`Copy remaining right element ${arr[k]} to index ${k}.`, [], [k]);
        k++;
      }
    };
    mergeSort(0, arr.length - 1);
    push('Merge Sort completed stably in O(n log n).', [], [], arr.map((_, i) => i));
  } else {
    const settled = new Set<number>();
    const qs = (lo: number, hi: number) => {
      if (lo > hi) return;
      if (lo === hi) {
        settled.add(lo);
        return;
      }
      const pivotVal = arr[hi];
      let store = lo;
      push(`Partition [${lo}..${hi}] with pivot ${pivotVal} at index ${hi}.`, [], [], [...settled], hi);
      for (let i = lo; i < hi; i++) {
        comparisons++;
        push(`Compare ${arr[i]} with pivot ${pivotVal}.`, [i, hi], [], [...settled], hi);
        if (arr[i] <= pivotVal) {
          if (store !== i) {
            [arr[store], arr[i]] = [arr[i], arr[store]];
            swaps++;
            push(`Swap ${arr[store]} into lower partition index ${store}.`, [], [store, i], [...settled], hi);
          }
          store++;
        }
      }
      [arr[store], arr[hi]] = [arr[hi], arr[store]];
      swaps++;
      settled.add(store);
      push(`Pivot ${pivotVal} settled at final index ${store}.`, [], [store, hi], [...settled], store);
      qs(lo, store - 1);
      qs(store + 1, hi);
    };
    qs(0, arr.length - 1);
    push('Quick Sort completed in-place.', [], [], arr.map((_, i) => i));
  }

  return steps;
}

function makePreset(kind: 'random' | 'reversed' | 'nearly'): number[] {
  if (kind === 'reversed') return [88, 76, 68, 59, 51, 44, 37, 29, 21, 14];
  if (kind === 'nearly') return [15, 22, 31, 28, 42, 55, 50, 66, 78, 84];
  return Array.from({ length: 10 }, () => Math.floor(15 + Math.random() * 80));
}

export function SortingSandbox() {
  const [algo, setAlgo] = useState<SortAlgo>('quick');
  const [seedArray, setSeedArray] = useState<number[]>([54, 26, 83, 19, 67, 34, 48, 72, 15, 61]);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(false);
  const [speedMs, setSpeedMs] = useState<number>(420);

  const steps = useMemo(() => generateSteps(seedArray, algo), [seedArray, algo]);
  const current = steps[Math.min(stepIdx, steps.length - 1)];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [algo, seedArray]);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, speedMs);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx, steps.length, speedMs]);

  const maxVal = Math.max(...seedArray, 100);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Comparison Sort Execution Stage
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Step {stepIdx + 1} of {steps.length} · {current.note}
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
            <span>Comparisons: <strong className="text-slate-900 dark:text-slate-100">{current.comparisons}</strong></span>
            <span>Writes/Swaps: <strong className="text-slate-900 dark:text-slate-100">{current.swaps}</strong></span>
          </div>
        </div>

        {/* Bar chart */}
        <div className="h-64 flex items-end justify-between gap-2 px-2 pt-6 pb-2 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-lg">
          {current.array.map((value, idx) => {
            const isSwapping = current.swapping.includes(idx);
            const isComparing = current.comparing.includes(idx);
            const isPivot = current.pivot === idx;
            const isSorted = current.sorted.includes(idx);

            let barClass = 'bg-slate-400 dark:bg-slate-600';
            let stateTag = '';
            if (isSwapping) {
              barClass = 'bg-rose-600 dark:bg-rose-500';
              stateTag = 'SWP';
            } else if (isPivot) {
              barClass = 'bg-amber-500 dark:bg-amber-400';
              stateTag = 'PIV';
            } else if (isComparing) {
              barClass = 'bg-blue-600 dark:bg-blue-500';
              stateTag = 'CMP';
            } else if (isSorted) {
              barClass = 'bg-emerald-600 dark:bg-emerald-500';
              stateTag = 'OK';
            }

            const heightPct = Math.max(12, Math.round((value / maxVal) * 100));

            return (
              <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full">
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 h-4">
                  {stateTag}
                </span>
                <div
                  className={`w-full max-w-[44px] rounded-t-md transition-all duration-150 flex items-start justify-center pt-1.5 ${barClass}`}
                  style={{ height: `${heightPct}%` }}
                >
                  <span className="text-[11px] font-mono font-semibold text-white tabular-nums">
                    {value}
                  </span>
                </div>
                <span className="mt-1.5 text-[10px] font-mono text-slate-400 tabular-nums">
                  [{idx}]
                </span>
              </div>
            );
          })}
        </div>

        {/* Dual-coded state legend */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
          <span><strong className="font-mono text-blue-600 dark:text-blue-400">CMP</strong> Comparing</span>
          <span aria-hidden="true">·</span>
          <span><strong className="font-mono text-rose-600 dark:text-rose-400">SWP</strong> Swapping / Writing</span>
          <span aria-hidden="true">·</span>
          <span><strong className="font-mono text-amber-600 dark:text-amber-400">PIV</strong> Pivot</span>
          <span aria-hidden="true">·</span>
          <span><strong className="font-mono text-emerald-600 dark:text-emerald-400">OK</strong> Settled</span>
        </div>
      </div>

      <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-700 dark:text-slate-300">Sorting Algorithm</p>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['quick', 'Quick Sort'],
                ['merge', 'Merge Sort'],
                ['insertion', 'Insertion Sort'],
                ['bubble', 'Bubble Sort'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setAlgo(key)}
                className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                  algo === key
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-700 dark:text-slate-300">Playback Controls</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx((p) => Math.max(0, p - 1));
              }}
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Step backward"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (stepIdx >= steps.length - 1) setStepIdx(0);
                setPlaying((p) => !p);
              }}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors whitespace-nowrap"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{playing ? 'Pause' : 'Play Trace'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx((p) => Math.min(steps.length - 1, p + 1));
              }}
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Step forward"
            >
              <SkipForward className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx(0);
              }}
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Reset trace"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="sort-speed" className="font-medium text-slate-700 dark:text-slate-300">
              Step Delay
            </label>
            <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{speedMs} ms</span>
          </div>
          <input
            id="sort-speed"
            type="range"
            min={80}
            max={900}
            step={40}
            value={speedMs}
            onChange={(e) => setSpeedMs(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-700 dark:text-slate-300">Input Distribution Presets</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSeedArray(makePreset('random'))}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Random
            </button>
            <button
              type="button"
              onClick={() => setSeedArray(makePreset('nearly'))}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              Nearly Sorted
            </button>
            <button
              type="button"
              onClick={() => setSeedArray(makePreset('reversed'))}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              Reversed (Worst)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
