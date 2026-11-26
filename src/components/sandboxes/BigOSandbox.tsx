import { useMemo, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';

interface CurveDef {
  id: string;
  label: string;
  color: string;
  description: string;
  compute: (n: number) => number;
}

const CURVES: CurveDef[] = [
  {
    id: 'o1',
    label: 'O(1)',
    color: '#059669',
    description: 'Constant — Hash lookup, array index',
    compute: () => 1,
  },
  {
    id: 'ologn',
    label: 'O(log n)',
    color: '#0284c7',
    description: 'Logarithmic — Binary search, B+ tree seek',
    compute: (n) => Math.max(1, Math.log2(n)),
  },
  {
    id: 'on',
    label: 'O(n)',
    color: '#2563eb',
    description: 'Linear — Single array scan, BFS/DFS',
    compute: (n) => n,
  },
  {
    id: 'onlogn',
    label: 'O(n log n)',
    color: '#7c3aed',
    description: 'Linearithmic — Merge Sort, Timsort',
    compute: (n) => n * Math.max(1, Math.log2(n)),
  },
  {
    id: 'on2',
    label: 'O(n²)',
    color: '#d97706',
    description: 'Quadratic — Nested loops, Insertion Sort worst case',
    compute: (n) => n * n,
  },
  {
    id: 'o2n',
    label: 'O(2ⁿ)',
    color: '#dc2626',
    description: 'Exponential — Naive Fibonacci, subset enumeration',
    compute: (n) => Math.pow(2, Math.min(n, 24)),
  },
];

function formatOps(val: number): string {
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(2)}M`;
  if (val >= 1_000) return `${(val / 1_000).toFixed(1)}K`;
  return val < 10 ? val.toFixed(1) : Math.round(val).toString();
}

export function BigOSandbox() {
  const [nValue, setNValue] = useState<number>(16);
  const [yCap, setYCap] = useState<number>(300);
  const [enabledIds, setEnabledIds] = useState<string[]>([
    'o1',
    'ologn',
    'on',
    'onlogn',
    'on2',
    'o2n',
  ]);

  const toggleCurve = (id: string) => {
    setEnabledIds((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((item) => item !== id) : prev) : [...prev, id]
    );
  };

  const width = 620;
  const height = 340;
  const padL = 56;
  const padR = 24;
  const padT = 20;
  const padB = 42;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const maxN = 40;

  const paths = useMemo(() => {
    return CURVES.filter((c) => enabledIds.includes(c.id)).map((curve) => {
      const pts: string[] = [];
      for (let x = 1; x <= maxN; x += 0.5) {
        const yRaw = curve.compute(x);
        const clampedY = Math.min(yCap, yRaw);
        const px = padL + ((x - 1) / (maxN - 1)) * plotW;
        const py = padT + plotH - (clampedY / yCap) * plotH;
        pts.push(`${pts.length === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
        if (yRaw > yCap * 1.15) break;
      }
      return { curve, d: pts.join(' ') };
    });
  }, [enabledIds, yCap, plotW, plotH]);

  const cursorX = padL + ((nValue - 1) / (maxN - 1)) * plotW;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Asymptotic Operation Growth Curve
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Drag input size n to compare exact operation counts across complexity classes.
            </p>
          </div>
          <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
            n = <span className="font-semibold text-blue-600 dark:text-blue-400">{nValue}</span> · Y-Axis Cap: {yCap} ops
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto max-h-[360px]"
            role="img"
            aria-label="Big-O growth rate comparison chart"
          >
            {/* Horizontal grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
              const y = padT + plotH - frac * plotH;
              const val = Math.round(frac * yCap);
              return (
                <g key={frac}>
                  <line
                    x1={padL}
                    x2={width - padR}
                    y1={y}
                    y2={y}
                    className="stroke-slate-200 dark:stroke-slate-800"
                    strokeDasharray={frac === 0 ? undefined : '4 4'}
                  />
                  <text
                    x={padL - 10}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono tabular-nums"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* X-axis ticks */}
            {[1, 10, 20, 30, 40].map((tick) => {
              const x = padL + ((tick - 1) / (maxN - 1)) * plotW;
              return (
                <g key={tick}>
                  <line
                    x1={x}
                    x2={x}
                    y1={padT}
                    y2={padT + plotH}
                    className="stroke-slate-100 dark:stroke-slate-800/70"
                  />
                  <text
                    x={x}
                    y={height - 14}
                    textAnchor="middle"
                    className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono tabular-nums"
                  >
                    n={tick}
                  </text>
                </g>
              );
            })}

            {/* Axes */}
            <line
              x1={padL}
              x2={padL}
              y1={padT}
              y2={padT + plotH}
              className="stroke-slate-400 dark:stroke-slate-600"
              strokeWidth="1.5"
            />
            <line
              x1={padL}
              x2={width - padR}
              y1={padT + plotH}
              y2={padT + plotH}
              className="stroke-slate-400 dark:stroke-slate-600"
              strokeWidth="1.5"
            />

            {/* Curves */}
            {paths.map(({ curve, d }) => (
              <path
                key={curve.id}
                d={d}
                fill="none"
                stroke={curve.color}
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            ))}

            {/* Active n vertical marker */}
            <line
              x1={cursorX}
              x2={cursorX}
              y1={padT}
              y2={padT + plotH}
              className="stroke-blue-600 dark:stroke-blue-400"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />

            {CURVES.filter((c) => enabledIds.includes(c.id)).map((curve) => {
              const val = curve.compute(nValue);
              if (val > yCap) return null;
              const py = padT + plotH - (val / yCap) * plotH;
              return (
                <circle
                  key={`pt-${curve.id}`}
                  cx={cursorX}
                  cy={py}
                  r="4.5"
                  fill={curve.color}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              );
            })}
          </svg>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                <th className="py-2 pr-3 font-medium">Class</th>
                <th className="py-2 px-3 font-medium">Typical Workload</th>
                <th className="py-2 pl-3 text-right font-medium">Ops at n = {nValue}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {CURVES.filter((c) => enabledIds.includes(c.id)).map((curve) => {
                const ops = curve.compute(nValue);
                const overflow = ops > yCap;
                return (
                  <tr key={curve.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-2 pr-3 font-mono font-semibold" style={{ color: curve.color }}>
                      {curve.label}
                    </td>
                    <td className="py-2 px-3 text-slate-600 dark:text-slate-300">{curve.description}</td>
                    <td className="py-2 pl-3 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">
                      {formatOps(ops)}
                      {overflow ? ' (above chart cap)' : ''}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
          <SlidersHorizontal className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>Parameters & Curve Selection</span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="bigo-n" className="font-medium text-slate-700 dark:text-slate-300">
              Input Size (n)
            </label>
            <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{nValue} elements</span>
          </div>
          <input
            id="bigo-n"
            type="range"
            min={1}
            max={40}
            value={nValue}
            onChange={(e) => setNValue(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-400">
            <span>1</span>
            <span>10</span>
            <span>20</span>
            <span>30</span>
            <span>40</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="bigo-cap" className="font-medium text-slate-700 dark:text-slate-300">
              Vertical Scale Ceiling
            </label>
            <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{yCap} ops</span>
          </div>
          <input
            id="bigo-cap"
            type="range"
            min={50}
            max={2000}
            step={50}
            value={yCap}
            onChange={(e) => setYCap(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-700 dark:text-slate-300">Visible Complexity Curves</p>
          <div className="grid grid-cols-2 gap-2">
            {CURVES.map((curve) => {
              const active = enabledIds.includes(curve.id);
              return (
                <button
                  key={curve.id}
                  type="button"
                  onClick={() => toggleCurve(curve.id)}
                  className={`px-3 py-2 text-xs font-mono font-medium rounded-lg border text-left transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900 dark:bg-blue-600 dark:border-blue-600'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300 dark:bg-slate-800/60 dark:text-slate-300 dark:border-slate-700'
                  }`}
                >
                  {curve.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-1.5">
          <p className="font-semibold text-slate-800 dark:text-slate-200">Key Observation</p>
          <p>
            At n = {nValue}, <span className="font-mono">O(2ⁿ)</span> performs{' '}
            <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
              {formatOps(Math.pow(2, Math.min(nValue, 24)))}
            </span>{' '}
            ops vs{' '}
            <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
              {formatOps(nValue * Math.max(1, Math.log2(nValue)))}
            </span>{' '}
            for <span className="font-mono">O(n log n)</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
