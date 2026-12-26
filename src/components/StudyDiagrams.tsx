import { useId } from 'react';
import { ArrowDown, ArrowRight, BarChart3, Layers, Table2 } from 'lucide-react';
import type { NoteAccent, StudyDiagramSpec, StudyTable } from '../types/esphere';

const BAR_COLORS: Record<NoteAccent, string> = {
  blue: 'bg-blue-600 dark:bg-blue-500',
  emerald: 'bg-emerald-600 dark:bg-emerald-500',
  teal: 'bg-teal-600 dark:bg-teal-500',
  violet: 'bg-violet-600 dark:bg-violet-500',
  amber: 'bg-amber-500 dark:bg-amber-400',
  rose: 'bg-rose-600 dark:bg-rose-500',
};

const VENN_META: Record<
  'A' | 'E' | 'I' | 'O',
  {
    code: string;
    title: string;
    form: string;
    example: string;
    badge: string;
    border: string;
    meaning: string;
  }
> = {
  A: {
    code: 'A',
    title: 'Universal Affirmative',
    form: 'All S are P',
    example: 'All humans are mortal.',
    badge: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950/70 dark:text-blue-200 dark:border-blue-800',
    border: 'border-blue-200/90 dark:border-blue-900/70',
    meaning: 'Left region of S (outside P) is shaded empty — no S exists outside P.',
  },
  E: {
    code: 'E',
    title: 'Universal Negative',
    form: 'No S are P',
    example: 'No cats are dogs.',
    badge: 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-800',
    border: 'border-rose-200/90 dark:border-rose-900/70',
    meaning: 'Middle overlap (S ∩ P) is shaded empty — classes share zero members.',
  },
  I: {
    code: 'I',
    title: 'Particular Affirmative',
    form: 'Some S are P',
    example: 'Some students are intelligent.',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-800',
    border: 'border-emerald-200/90 dark:border-emerald-900/70',
    meaning: '✕ placed in overlap (S ∩ P) — at least one S belongs to P.',
  },
  O: {
    code: 'O',
    title: 'Particular Negative',
    form: 'Some S are not P',
    example: 'Some birds are not flyers.',
    badge: 'bg-amber-100 text-amber-900 border-amber-200 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-800',
    border: 'border-amber-200/90 dark:border-amber-900/70',
    meaning: '✕ placed inside S outside P — at least one S is not in P.',
  },
};

function CategoricalVennSvg({
  type,
  subject = 'S',
  predicate = 'P',
}: {
  type: 'A' | 'E' | 'I' | 'O';
  subject?: string;
  predicate?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const hatchId = `hatch-${uid}`;
  const clipSId = `clip-s-${uid}`;
  const clipPId = `clip-p-${uid}`;
  const maskSOnlyId = `mask-s-only-${uid}`;

  // Circle centers & radius
  const cxS = 96;
  const cxP = 144;
  const cy = 70;
  const r = 44;

  return (
    <svg
      viewBox="0 0 240 132"
      className="w-full max-w-[260px] h-auto mx-auto select-none"
      role="img"
      aria-label={`Venn diagram for Type ${type}: ${VENN_META[type].form}`}
    >
      <title>{`Venn diagram for ${type} — ${VENN_META[type].form}`}</title>
      <defs>
        <pattern
          id={hatchId}
          width="7"
          height="7"
          patternTransform="rotate(45 0 0)"
          patternUnits="userSpaceOnUse"
        >
          <rect width="7" height="7" className="fill-slate-200/65 dark:fill-slate-700/60" />
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="7"
            className="stroke-slate-500/75 dark:stroke-slate-300/65"
            strokeWidth="2"
          />
        </pattern>
        <clipPath id={clipSId}>
          <circle cx={cxS} cy={cy} r={r} />
        </clipPath>
        <clipPath id={clipPId}>
          <circle cx={cxP} cy={cy} r={r} />
        </clipPath>
        <mask id={maskSOnlyId}>
          <rect x="0" y="0" width="240" height="132" fill="black" />
          <circle cx={cxS} cy={cy} r={r} fill="white" />
          <circle cx={cxP} cy={cy} r={r} fill="black" />
        </mask>
      </defs>

      {/* Subtle framing rectangle (Universe of Discourse) */}
      <rect
        x="8"
        y="12"
        width="224"
        height="112"
        rx="10"
        className="fill-white dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700"
        strokeWidth="1.2"
      />

      {/* Base translucent circles */}
      <circle cx={cxS} cy={cy} r={r} className="fill-blue-500/8 dark:fill-blue-400/10" />
      <circle cx={cxP} cy={cy} r={r} className="fill-violet-500/8 dark:fill-violet-400/10" />

      {/* Type A: Shade S \ P (empty) */}
      {type === 'A' && (
        <rect
          x="0"
          y="0"
          width="240"
          height="132"
          fill={`url(#${hatchId})`}
          mask={`url(#${maskSOnlyId})`}
        />
      )}

      {/* Type E: Shade S ∩ P (empty) */}
      {type === 'E' && (
        <g clipPath={`url(#${clipSId})`}>
          <circle cx={cxP} cy={cy} r={r} fill={`url(#${hatchId})`} />
        </g>
      )}

      {/* Circle Outlines */}
      <circle
        cx={cxS}
        cy={cy}
        r={r}
        fill="none"
        className="stroke-blue-600 dark:stroke-blue-400"
        strokeWidth="2.2"
      />
      <circle
        cx={cxP}
        cy={cy}
        r={r}
        fill="none"
        className="stroke-violet-600 dark:stroke-violet-400"
        strokeWidth="2.2"
      />

      {/* Existential X marker for I (in intersection) */}
      {type === 'I' && (
        <g transform={`translate(120, ${cy})`}>
          <circle r="11" className="fill-emerald-100 dark:fill-emerald-900/90 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.4" />
          <line x1="-5" y1="-5" x2="5" y2="5" className="stroke-emerald-800 dark:stroke-emerald-200" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="5" y1="-5" x2="-5" y2="5" className="stroke-emerald-800 dark:stroke-emerald-200" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {/* Existential X marker for O (in S only) */}
      {type === 'O' && (
        <g transform={`translate(74, ${cy})`}>
          <circle r="11" className="fill-amber-100 dark:fill-amber-900/90 stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.4" />
          <line x1="-5" y1="-5" x2="5" y2="5" className="stroke-amber-900 dark:stroke-amber-200" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="5" y1="-5" x2="-5" y2="5" className="stroke-amber-900 dark:stroke-amber-200" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {/* Italic Lora Math Labels S and P */}
      <text
        x="72"
        y="34"
        textAnchor="middle"
        className="fill-blue-800 dark:fill-blue-300 font-math font-bold italic text-[14px]"
      >
        {subject}
      </text>
      <text
        x="168"
        y="34"
        textAnchor="middle"
        className="fill-violet-800 dark:fill-violet-300 font-math font-bold italic text-[14px]"
      >
        {predicate}
      </text>
    </svg>
  );
}

function AeioVennGrid({ title = 'Venn Diagrams — Four Categorical Propositions (A, E, I, O)' }: { title?: string }) {
  return (
    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700/90 bg-slate-50/75 dark:bg-slate-950/60 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-violet-200 dark:border-violet-800 bg-violet-100/90 dark:bg-violet-950/70 text-violet-800 dark:text-violet-200 font-mono text-[10px] font-bold uppercase tracking-wider">
            <Layers className="w-3 h-3" />
            Venn Figure
          </span>
          <h4 className="font-display text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white">
            {title}
          </h4>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded border border-slate-400 bg-[repeating-linear-gradient(45deg,#cbd5e1_0,#cbd5e1_2px,#f1f5f9_2px,#f1f5f9_4px)] dark:bg-[repeating-linear-gradient(45deg,#64748b_0,#64748b_2px,#1e293b_2px,#1e293b_4px)]" />
            <span>Shaded = Empty</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 font-bold text-[10px]">
              ×
            </span>
            <span>Exists (≥ 1)</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {(['A', 'E', 'I', 'O'] as const).map((type) => {
          const m = VENN_META[type];
          return (
            <div
              key={type}
              className={`rounded-xl border ${m.border} bg-white dark:bg-slate-900 p-3.5 space-y-2.5 shadow-2xs`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`font-mono text-[10.5px] font-bold px-2 py-0.5 rounded-md border ${m.badge}`}>
                  {m.code} · {m.title}
                </span>
              </div>
              <CategoricalVennSvg type={type} />
              <div className="space-y-1 text-center">
                <p className="font-math italic font-bold text-[15px] text-slate-900 dark:text-white">
                  {m.form}
                </p>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-400 leading-snug">
                  {m.meaning}
                </p>
                <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400 pt-0.5">
                  e.g., &ldquo;{m.example}&rdquo;
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ArgumentFlowDiagram({
  premises,
  conclusion,
  title = 'Visual Structure of an Argument',
}: {
  premises: string[];
  conclusion: string;
  title?: string;
}) {
  return (
    <div className="rounded-2xl border border-violet-200/90 dark:border-violet-900/70 bg-violet-50/40 dark:bg-violet-950/20 p-4 sm:p-5 space-y-3.5">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-violet-200 dark:border-violet-800 bg-violet-100/90 dark:bg-violet-950/70 text-violet-800 dark:text-violet-200 font-mono text-[10px] font-bold uppercase tracking-wider">
          <Layers className="w-3 h-3" />
          Flow Diagram
        </span>
        <h4 className="font-display text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white">
          {title}
        </h4>
      </div>

      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-center gap-3">
        {/* Premises Stack */}
        <div className="flex-1 flex flex-col gap-2">
          {premises.map((p, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-blue-200 dark:border-blue-800/80 border-l-4 border-l-blue-600 dark:border-l-blue-400 bg-white dark:bg-slate-900 px-3.5 py-2.5 shadow-2xs"
            >
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                Premise {idx + 1}
              </span>
              <p className="font-math text-[14px] font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                {p}
              </p>
            </div>
          ))}
        </div>

        {/* Arrow Connector */}
        <div className="flex flex-row md:flex-col items-center justify-center gap-1 px-1 text-violet-700 dark:text-violet-300 shrink-0">
          <ArrowRight className="w-5 h-5 hidden md:block" />
          <ArrowDown className="w-5 h-5 md:hidden" />
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider bg-violet-100 dark:bg-violet-900/70 px-2 py-0.5 rounded">
            Inference
          </span>
        </div>

        {/* Conclusion Box */}
        <div className="flex-1 rounded-xl border border-emerald-300 dark:border-emerald-800 border-l-4 border-l-emerald-600 dark:border-l-emerald-400 bg-emerald-50/85 dark:bg-emerald-950/40 px-4 py-3.5 shadow-2xs flex flex-col justify-center">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
            Conclusion (Therefore)
          </span>
          <p className="font-math italic text-[15px] font-bold text-emerald-950 dark:text-emerald-100 mt-1">
            {conclusion}
          </p>
        </div>
      </div>
    </div>
  );
}

function PropositionAnatomyDiagram({
  quantifier,
  subject,
  copula,
  predicate,
  title = 'Anatomy of a Categorical Proposition (4 Components)',
}: {
  quantifier: string;
  subject: string;
  copula: string;
  predicate: string;
  title?: string;
}) {
  const parts = [
    {
      role: '1. Quantifier',
      word: quantifier,
      desc: 'Indicates quantity (All / No / Some)',
      style: 'border-blue-200 dark:border-blue-800 bg-blue-50/80 dark:bg-blue-950/45 border-t-4 border-t-blue-600',
      label: 'text-blue-700 dark:text-blue-300',
    },
    {
      role: '2. Subject (S)',
      word: subject,
      desc: 'The class being discussed',
      style: 'border-teal-200 dark:border-teal-800 bg-teal-50/80 dark:bg-teal-950/45 border-t-4 border-t-teal-600',
      label: 'text-teal-700 dark:text-teal-300',
    },
    {
      role: '3. Copula',
      word: copula,
      desc: 'Connects S and P (quality)',
      style: 'border-violet-200 dark:border-violet-800 bg-violet-50/80 dark:bg-violet-950/45 border-t-4 border-t-violet-600',
      label: 'text-violet-700 dark:text-violet-300',
    },
    {
      role: '4. Predicate (P)',
      word: predicate,
      desc: 'Class or property attributed to S',
      style: 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/45 border-t-4 border-t-emerald-600',
      label: 'text-emerald-700 dark:text-emerald-300',
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700/90 bg-slate-50/75 dark:bg-slate-950/60 p-4 sm:p-5 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-teal-200 dark:border-teal-800 bg-teal-100/90 dark:bg-teal-950/70 text-teal-800 dark:text-teal-200 font-mono text-[10px] font-bold uppercase tracking-wider">
            <Layers className="w-3 h-3" />
            Structure Figure
          </span>
          <h4 className="font-display text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white">
            {title}
          </h4>
        </div>
        <span className="font-math italic text-xs text-slate-500 dark:text-slate-400">
          &ldquo;{quantifier} {subject} {copula} {predicate}.&rdquo;
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {parts.map((part) => (
          <div key={part.role} className={`rounded-xl border p-3.5 text-center space-y-1.5 ${part.style}`}>
            <span className={`font-mono text-[10px] font-bold uppercase tracking-wider block ${part.label}`}>
              {part.role}
            </span>
            <p className="font-math italic font-bold text-lg text-slate-900 dark:text-white">
              {part.word}
            </p>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
              {part.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SquareOfOppositionDiagram({
  title = 'Classical Square of Opposition (Truth Value Relations)',
}: {
  title?: string;
}) {
  return (
    <div className="rounded-2xl border border-violet-200/90 dark:border-violet-900/70 bg-violet-50/35 dark:bg-violet-950/20 p-4 sm:p-5 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-violet-200 dark:border-violet-800 bg-violet-100/90 dark:bg-violet-950/70 text-violet-800 dark:text-violet-200 font-mono text-[10px] font-bold uppercase tracking-wider">
            <Layers className="w-3 h-3" />
            Logic Diagram
          </span>
          <h4 className="font-display text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white">
            {title}
          </h4>
        </div>
      </div>

      <svg
        viewBox="0 0 560 280"
        className="w-full max-w-[540px] h-auto mx-auto select-none"
        role="img"
        aria-label="Classical Square of Opposition connecting A, E, I, and O propositions"
      >
        <title>Classical Square of Opposition</title>

        {/* Top: Contraries (A - E) */}
        <line x1="126" y1="54" x2="434" y2="54" className="stroke-rose-500 dark:stroke-rose-400" strokeWidth="2.5" />
        <rect x="206" y="34" width="148" height="22" rx="6" className="fill-rose-50 dark:fill-rose-950 stroke-rose-300 dark:stroke-rose-800" strokeWidth="1.2" />
        <text x="280" y="49" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 font-mono font-bold text-[10.5px]">
          CONTRARIES
        </text>
        <text x="280" y="70" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
          Not both True · Can both be False
        </text>

        {/* Bottom: Subcontraries (I - O) */}
        <line x1="126" y1="226" x2="434" y2="226" className="stroke-amber-500 dark:stroke-amber-400" strokeWidth="2.5" />
        <rect x="196" y="216" width="168" height="22" rx="6" className="fill-amber-50 dark:fill-amber-950 stroke-amber-300 dark:stroke-amber-800" strokeWidth="1.2" />
        <text x="280" y="231" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 font-mono font-bold text-[10.5px]">
          SUBCONTRARIES
        </text>
        <text x="280" y="253" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
          Not both False · Can both be True
        </text>

        {/* Left: Subalternation (A - I) */}
        <line x1="78" y1="88" x2="78" y2="192" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2.5" />
        <text x="64" y="140" textAnchor="middle" transform="rotate(-90 64 140)" className="fill-teal-700 dark:fill-teal-300 font-mono font-bold text-[10px]">
          SUBALTERNATION
        </text>

        {/* Right: Subalternation (E - O) */}
        <line x1="482" y1="88" x2="482" y2="192" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2.5" />
        <text x="498" y="140" textAnchor="middle" transform="rotate(90 498 140)" className="fill-teal-700 dark:fill-teal-300 font-mono font-bold text-[10px]">
          SUBALTERNATION
        </text>

        {/* Diagonals: Contradictories (A - O, E - I) */}
        <line x1="126" y1="82" x2="434" y2="198" className="stroke-violet-600 dark:stroke-violet-400" strokeWidth="2.2" strokeDasharray="6 4" />
        <line x1="434" y1="82" x2="126" y2="198" className="stroke-violet-600 dark:stroke-violet-400" strokeWidth="2.2" strokeDasharray="6 4" />
        <rect x="200" y="128" width="160" height="24" rx="6" className="fill-violet-100 dark:fill-violet-950 stroke-violet-400 dark:stroke-violet-600" strokeWidth="1.2" />
        <text x="280" y="144" textAnchor="middle" className="fill-violet-900 dark:fill-violet-200 font-mono font-bold text-[10.5px]">
          CONTRADICTORIES
        </text>

        {/* Corner A */}
        <rect x="20" y="24" width="116" height="62" rx="12" className="fill-blue-100 dark:fill-blue-950/90 stroke-blue-600 dark:stroke-blue-400" strokeWidth="2" />
        <text x="78" y="49" textAnchor="middle" className="fill-blue-900 dark:fill-blue-200 font-display font-bold text-[19px]">
          A
        </text>
        <text x="78" y="67" textAnchor="middle" className="fill-blue-800 dark:fill-blue-300 font-math italic font-semibold text-[11.5px]">
          All S are P
        </text>
        <text x="78" y="80" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-[8.5px]">
          UNIV. AFF.
        </text>

        {/* Corner E */}
        <rect x="424" y="24" width="116" height="62" rx="12" className="fill-rose-100 dark:fill-rose-950/90 stroke-rose-600 dark:stroke-rose-400" strokeWidth="2" />
        <text x="482" y="49" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 font-display font-bold text-[19px]">
          E
        </text>
        <text x="482" y="67" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 font-math italic font-semibold text-[11.5px]">
          No S are P
        </text>
        <text x="482" y="80" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-[8.5px]">
          UNIV. NEG.
        </text>

        {/* Corner I */}
        <rect x="20" y="194" width="116" height="62" rx="12" className="fill-emerald-100 dark:fill-emerald-950/90 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" />
        <text x="78" y="219" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-display font-bold text-[19px]">
          I
        </text>
        <text x="78" y="237" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 font-math italic font-semibold text-[11.5px]">
          Some S are P
        </text>
        <text x="78" y="250" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-[8.5px]">
          PART. AFF.
        </text>

        {/* Corner O */}
        <rect x="424" y="194" width="116" height="62" rx="12" className="fill-amber-100 dark:fill-amber-950/90 stroke-amber-600 dark:stroke-amber-400" strokeWidth="2" />
        <text x="482" y="219" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 font-display font-bold text-[19px]">
          O
        </text>
        <text x="482" y="237" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 font-math italic font-semibold text-[11px]">
          Some S are not P
        </text>
        <text x="482" y="250" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-[8.5px]">
          PART. NEG.
        </text>
      </svg>

      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-slate-600 dark:text-slate-400">
        <span><strong className="text-violet-700 dark:text-violet-300">Contradictories (A↔O, E↔I):</strong> always opposite truth values</span>
        <span><strong className="text-teal-700 dark:text-teal-300">Subalternation:</strong> Truth ↓ · Falsity ↑</span>
      </div>
    </div>
  );
}

function StudyBarChart({
  title,
  subtitle,
  unit = '',
  bars,
}: {
  title: string;
  subtitle?: string;
  unit?: string;
  bars: { label: string; value: number; color?: NoteAccent }[];
}) {
  const maxVal = Math.max(...bars.map((b) => b.value), 1);

  return (
    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700/90 bg-slate-50/75 dark:bg-slate-950/60 p-4 sm:p-5 space-y-3.5">
      <div className="space-y-0.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-teal-200 dark:border-teal-800 bg-teal-100/90 dark:bg-teal-950/70 text-teal-800 dark:text-teal-200 font-mono text-[10px] font-bold uppercase tracking-wider">
            <BarChart3 className="w-3 h-3" />
            Visual Chart
          </span>
          <h4 className="font-display text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white">
            {title}
          </h4>
        </div>
        {subtitle && (
          <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
        )}
      </div>

      <div className="space-y-2.5">
        {bars.map((bar, idx) => {
          const pct = Math.max((bar.value / maxVal) * 100, bar.value === 0 ? 3 : 8);
          const colorKey: NoteAccent =
            bar.color ?? (['blue', 'rose', 'emerald', 'amber', 'teal', 'violet'] as const)[idx % 6];
          return (
            <div key={`${bar.label}-${idx}`} className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-display font-semibold text-slate-800 dark:text-slate-200">
                  {bar.label}
                </span>
                <span className="font-mono font-bold tabular-nums text-slate-700 dark:text-slate-300">
                  {bar.value}
                  {unit ? ` ${unit}` : ''}
                </span>
              </div>
              <div className="h-3 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${BAR_COLORS[colorKey]} ${
                    bar.value === 0 ? 'opacity-25' : ''
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SyllogismFiguresDiagram({
  title = 'Four Figures of Categorical Syllogisms (Position of Middle Term M)',
}: {
  title?: string;
}) {
  const figures = [
    {
      num: 'Figure 1',
      hint: 'M: Subject → Predicate (\\)',
      major: ['M', 'P'] as const,
      minor: ['S', 'M'] as const,
      line: { x1: 58, y1: 42, x2: 142, y2: 78 },
      border: 'border-blue-200 dark:border-blue-900/70',
      badge: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950/70 dark:text-blue-200 dark:border-blue-800',
      stroke: 'stroke-blue-600 dark:stroke-blue-400',
      example: 'All humans (M) are mortal (P). All Indians (S) are humans (M). → All Indians are mortal.',
      moods: 'AAA, EAE, AII, EIO',
    },
    {
      num: 'Figure 2',
      hint: 'M: Predicate → Predicate (| right)',
      major: ['P', 'M'] as const,
      minor: ['S', 'M'] as const,
      line: { x1: 142, y1: 42, x2: 142, y2: 78 },
      border: 'border-teal-200 dark:border-teal-900/70',
      badge: 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-950/70 dark:text-teal-200 dark:border-teal-800',
      stroke: 'stroke-teal-600 dark:stroke-teal-400',
      example: 'All dogs (P) are mammals (M). No cats (S) are mammals (M). → No cats are dogs.',
      moods: 'EAE, AEE, EIO, AOO',
    },
    {
      num: 'Figure 3',
      hint: 'M: Subject → Subject (| left)',
      major: ['M', 'P'] as const,
      minor: ['M', 'S'] as const,
      line: { x1: 58, y1: 42, x2: 58, y2: 78 },
      border: 'border-violet-200 dark:border-violet-900/70',
      badge: 'bg-violet-100 text-violet-800 border-violet-200 dark:bg-violet-950/70 dark:text-violet-200 dark:border-violet-800',
      stroke: 'stroke-violet-600 dark:stroke-violet-400',
      example: 'All cats (M) are animals (P). Some cats (M) are pets (S). → Some pets are animals.',
      moods: 'AAI, IAI, AII, EAO, OAO, EIO',
    },
    {
      num: 'Figure 4',
      hint: 'M: Predicate → Subject (/)',
      major: ['P', 'M'] as const,
      minor: ['M', 'S'] as const,
      line: { x1: 142, y1: 42, x2: 58, y2: 78 },
      border: 'border-amber-200 dark:border-amber-900/70',
      badge: 'bg-amber-100 text-amber-900 border-amber-200 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-800',
      stroke: 'stroke-amber-600 dark:stroke-amber-400',
      example: 'All teachers (P) are educated (M). All educated (M) are learners (S). → Some learners are teachers.*',
      moods: 'AAI, AEE, IAI, EAO, EIO',
    },
  ];

  const termClass = (t: 'M' | 'P' | 'S') => {
    if (t === 'M') {
      return {
        box: 'fill-rose-100 dark:fill-rose-950/90 stroke-rose-600 dark:stroke-rose-400',
        text: 'fill-rose-900 dark:fill-rose-200',
      };
    }
    if (t === 'P') {
      return {
        box: 'fill-blue-50 dark:fill-blue-950/70 stroke-blue-400 dark:stroke-blue-600',
        text: 'fill-blue-900 dark:fill-blue-200',
      };
    }
    return {
      box: 'fill-emerald-50 dark:fill-emerald-950/70 stroke-emerald-400 dark:stroke-emerald-600',
      text: 'fill-emerald-900 dark:fill-emerald-200',
    };
  };

  return (
    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700/90 bg-slate-50/75 dark:bg-slate-950/60 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-rose-200 dark:border-rose-800 bg-rose-100/90 dark:bg-rose-950/70 text-rose-800 dark:text-rose-200 font-mono text-[10px] font-bold uppercase tracking-wider">
            <Layers className="w-3 h-3" />
            Syllogism Figures
          </span>
          <h4 className="font-display text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white">
            {title}
          </h4>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 text-[10.5px] font-mono">
          <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-200 font-bold">
            M = Middle
          </span>
          <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-200 font-bold">
            P = Major
          </span>
          <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-200 font-bold">
            S = Minor
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {figures.map((fig) => (
          <div
            key={fig.num}
            className={`rounded-xl border ${fig.border} bg-white dark:bg-slate-900 p-3.5 space-y-2.5 shadow-2xs`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`font-mono text-[10.5px] font-bold px-2 py-0.5 rounded-md border ${fig.badge}`}>
                {fig.num}
              </span>
              <span className="font-mono text-[10.5px] text-slate-500 dark:text-slate-400">
                {fig.hint}
              </span>
            </div>

            <svg
              viewBox="0 0 200 130"
              className="w-full max-w-[230px] h-auto mx-auto select-none"
              role="img"
              aria-label={`${fig.num}: ${fig.major[0]}-${fig.major[1]} / ${fig.minor[0]}-${fig.minor[1]} / S-P`}
            >
              <title>{`${fig.num}: ${fig.major[0]}-${fig.major[1]}, ${fig.minor[0]}-${fig.minor[1]}, S-P`}</title>

              {/* Connecting line between both Middle Term M boxes */}
              <line
                x1={fig.line.x1}
                y1={fig.line.y1}
                x2={fig.line.x2}
                y2={fig.line.y2}
                className={fig.stroke}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="5 4"
              />

              {/* Major Premise Row */}
              <text x="8" y="34" className="fill-slate-400 dark:fill-slate-500 font-mono text-[9px] font-semibold">
                MAJ
              </text>
              <rect x="38" y="14" width="40" height="28" rx="7" className={termClass(fig.major[0]).box} strokeWidth="1.8" />
              <text x="58" y="33" textAnchor="middle" className={`${termClass(fig.major[0]).text} font-math font-bold text-[14px]`}>
                {fig.major[0]}
              </text>
              <line x1="82" y1="28" x2="118" y2="28" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="1.8" />
              <rect x="122" y="14" width="40" height="28" rx="7" className={termClass(fig.major[1]).box} strokeWidth="1.8" />
              <text x="142" y="33" textAnchor="middle" className={`${termClass(fig.major[1]).text} font-math font-bold text-[14px]`}>
                {fig.major[1]}
              </text>

              {/* Minor Premise Row */}
              <text x="8" y="83" className="fill-slate-400 dark:fill-slate-500 font-mono text-[9px] font-semibold">
                MIN
              </text>
              <rect x="38" y="64" width="40" height="28" rx="7" className={termClass(fig.minor[0]).box} strokeWidth="1.8" />
              <text x="58" y="83" textAnchor="middle" className={`${termClass(fig.minor[0]).text} font-math font-bold text-[14px]`}>
                {fig.minor[0]}
              </text>
              <line x1="82" y1="78" x2="118" y2="78" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="1.8" />
              <rect x="122" y="64" width="40" height="28" rx="7" className={termClass(fig.minor[1]).box} strokeWidth="1.8" />
              <text x="142" y="83" textAnchor="middle" className={`${termClass(fig.minor[1]).text} font-math font-bold text-[14px]`}>
                {fig.minor[1]}
              </text>

              {/* Conclusion separator */}
              <line x1="34" y1="99" x2="168" y2="99" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.8" />

              {/* Conclusion Row: always S - P */}
              <text x="8" y="120" className="fill-emerald-700 dark:fill-emerald-400 font-mono text-[9px] font-bold">
                ∴
              </text>
              <rect x="38" y="103" width="40" height="24" rx="6" className={termClass('S').box} strokeWidth="1.5" />
              <text x="58" y="120" textAnchor="middle" className={`${termClass('S').text} font-math font-bold text-[13px]`}>
                S
              </text>
              <line x1="82" y1="115" x2="118" y2="115" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="1.6" />
              <rect x="122" y="103" width="40" height="24" rx="6" className={termClass('P').box} strokeWidth="1.5" />
              <text x="142" y="120" textAnchor="middle" className={`${termClass('P').text} font-math font-bold text-[13px]`}>
                P
              </text>
            </svg>

            <div className="space-y-1 pt-1 border-t border-slate-100 dark:border-slate-800">
              <p className="font-mono text-[10.5px] font-semibold text-slate-600 dark:text-slate-300">
                Valid Moods: <span className="text-slate-900 dark:text-white">{fig.moods}</span>
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                {fig.example}
              </p>
            </div>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center">
        *Some traditional moods (e.g., Bramantip, Darapti, Felapton, Fesapo) require an existence assumption under modern Boolean logic.
      </p>
    </div>
  );
}

const TREE_ACCENTS: Record<
  NoteAccent,
  { border: string; top: string; badge: string; bullet: string }
> = {
  blue: {
    border: 'border-blue-200/90 dark:border-blue-900/70',
    top: 'border-t-4 border-t-blue-600 dark:border-t-blue-400',
    badge: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950/70 dark:text-blue-200 dark:border-blue-800',
    bullet: 'bg-blue-600 dark:bg-blue-400',
  },
  emerald: {
    border: 'border-emerald-200/90 dark:border-emerald-900/70',
    top: 'border-t-4 border-t-emerald-600 dark:border-t-emerald-400',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-800',
    bullet: 'bg-emerald-600 dark:bg-emerald-400',
  },
  teal: {
    border: 'border-teal-200/90 dark:border-teal-900/70',
    top: 'border-t-4 border-t-teal-600 dark:border-t-teal-400',
    badge: 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-950/70 dark:text-teal-200 dark:border-teal-800',
    bullet: 'bg-teal-600 dark:bg-teal-400',
  },
  violet: {
    border: 'border-violet-200/90 dark:border-violet-900/70',
    top: 'border-t-4 border-t-violet-600 dark:border-t-violet-400',
    badge: 'bg-violet-100 text-violet-800 border-violet-200 dark:bg-violet-950/70 dark:text-violet-200 dark:border-violet-800',
    bullet: 'bg-violet-600 dark:bg-violet-400',
  },
  amber: {
    border: 'border-amber-200/90 dark:border-amber-900/70',
    top: 'border-t-4 border-t-amber-500 dark:border-t-amber-400',
    badge: 'bg-amber-100 text-amber-900 border-amber-200 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-800',
    bullet: 'bg-amber-500 dark:bg-amber-400',
  },
  rose: {
    border: 'border-rose-200/90 dark:border-rose-900/70',
    top: 'border-t-4 border-t-rose-600 dark:border-t-rose-400',
    badge: 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-800',
    bullet: 'bg-rose-600 dark:bg-rose-400',
  },
};

function ConceptTreeDiagram({
  title = 'Concept Taxonomy Map',
  root,
  branches,
}: {
  title?: string;
  root: string;
  branches: { label: string; subtitle?: string; accent?: NoteAccent; items: string[] }[];
}) {
  const accentOrder: NoteAccent[] = ['rose', 'blue', 'violet', 'amber', 'teal', 'emerald'];
  const gridCols =
    branches.length <= 2
      ? 'sm:grid-cols-2'
      : branches.length === 3
        ? 'sm:grid-cols-3'
        : branches.length === 4
          ? 'sm:grid-cols-2 lg:grid-cols-4'
          : 'sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700/90 bg-slate-50/75 dark:bg-slate-950/60 p-4 sm:p-5 space-y-4">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-800 bg-blue-100/90 dark:bg-blue-950/70 text-blue-800 dark:text-blue-200 font-mono text-[10px] font-bold uppercase tracking-wider">
          <Layers className="w-3 h-3" />
          Taxonomy Map
        </span>
        <h4 className="font-display text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white">
          {title}
        </h4>
      </div>

      {/* Root Node */}
      <div className="flex flex-col items-center">
        <div className="px-5 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-blue-600 shadow-xs font-display text-sm sm:text-[15px] font-bold text-center">
          {root}
        </div>
        <div className="w-0.5 h-5 bg-slate-300 dark:bg-slate-600" />
        <div className="hidden sm:block w-3/4 h-0.5 bg-slate-300 dark:bg-slate-600 rounded-full" />
      </div>

      {/* Branches Grid */}
      <div className={`grid grid-cols-1 ${gridCols} gap-3`}>
        {branches.map((branch, idx) => {
          const accent = branch.accent ?? accentOrder[idx % accentOrder.length];
          const s = TREE_ACCENTS[accent];
          return (
            <div
              key={`${branch.label}-${idx}`}
              className={`rounded-xl border ${s.border} ${s.top} bg-white dark:bg-slate-900 p-3.5 space-y-2.5 shadow-2xs`}
            >
              <div className="space-y-1">
                <span className={`font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border inline-block ${s.badge}`}>
                  {branch.label}
                </span>
                {branch.subtitle && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                    {branch.subtitle}
                  </p>
                )}
              </div>
              <ul className="space-y-1.5">
                {branch.items.map((item, iIdx) => (
                  <li
                    key={iIdx}
                    className="flex items-start gap-2 text-[12px] text-slate-700 dark:text-slate-200 leading-snug"
                  >
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 ${s.bullet}`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ConcentricHierarchyDiagram({
  title,
  subtitle,
  layers,
}: {
  title?: string;
  subtitle?: string;
  layers: { label: string; detail: string; accent?: NoteAccent }[];
}) {
  const renderLayer = (index: number) => {
    const layer = layers[index];
    if (!layer) return null;
    const accentKey: NoteAccent =
      layer.accent ?? (['blue', 'teal', 'violet', 'emerald', 'amber', 'rose'] as const)[index % 6];
    const s = TREE_ACCENTS[accentKey];
    const isInnermost = index === layers.length - 1;

    return (
      <div
        className={`rounded-2xl border-2 bg-white/90 dark:bg-slate-900/85 p-3.5 sm:p-4 space-y-2.5 transition-shadow ${s.border} ${s.top} ${
          isInnermost ? 'shadow-xs' : ''
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className={`font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-md border ${s.badge}`}>
              L{index + 1}
            </span>
            <span className="font-display font-bold text-sm sm:text-[15px] text-slate-900 dark:text-white">
              {layer.label}
            </span>
          </div>
          <span className="font-mono text-[11px] font-medium text-slate-600 dark:text-slate-300">
            {layer.detail}
          </span>
        </div>
        {!isInnermost && <div className="pl-1 sm:pl-3">{renderLayer(index + 1)}</div>}
      </div>
    );
  };

  return (
    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700/90 bg-slate-50/75 dark:bg-slate-950/60 p-4 sm:p-5 space-y-3.5">
      <div className="space-y-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-violet-200 dark:border-violet-800 bg-violet-100/90 dark:bg-violet-950/70 text-violet-800 dark:text-violet-200 font-mono text-[10px] font-bold uppercase tracking-wider">
            <Layers className="w-3 h-3" />
            Hierarchy Diagram
          </span>
          {title && (
            <h4 className="font-display text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white">
              {title}
            </h4>
          )}
        </div>
        {subtitle && (
          <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
        )}
      </div>

      {renderLayer(0)}

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] font-mono text-slate-600 dark:text-slate-400">
        <span>← Outer: Broader extension · Fewer defining conditions</span>
        <span>Inner: Narrower extension · More defining conditions →</span>
      </div>
    </div>
  );
}

function VennRelationsTrioDiagram({ title = 'Three Basic Venn / Set Relationships' }: { title?: string }) {
  return (
    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700/90 bg-slate-50/75 dark:bg-slate-950/60 p-4 sm:p-5 space-y-3.5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-teal-200 dark:border-teal-800 bg-teal-100/90 dark:bg-teal-950/70 text-teal-800 dark:text-teal-200 font-mono text-[10px] font-bold uppercase tracking-wider">
          <Layers className="w-3 h-3" />
          Set Diagrams
        </span>
        <h4 className="font-display text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white">
          {title}
        </h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {/* Type 1: Complete Inclusion */}
        <div className="rounded-xl border border-blue-200/90 dark:border-blue-900/70 border-t-4 border-t-blue-600 dark:border-t-blue-400 bg-white dark:bg-slate-900 p-3.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 rounded border border-blue-200 bg-blue-100 text-blue-800 dark:border-blue-800 dark:bg-blue-950/70 dark:text-blue-200">
              Type 1
            </span>
            <span className="font-display text-xs font-bold text-slate-900 dark:text-white">
              Complete Inclusion
            </span>
          </div>
          <svg viewBox="0 0 220 140" className="w-full h-auto" role="img" aria-label="Roses inside Flowers circle">
            <circle cx="110" cy="72" r="56" className="fill-blue-100/65 dark:fill-blue-950/50 stroke-blue-600 dark:stroke-blue-400" strokeWidth="2.2" />
            <text x="110" y="34" textAnchor="middle" className="fill-blue-900 dark:fill-blue-200 font-display font-bold text-[12px]">
              Flowers
            </text>
            <circle cx="110" cy="82" r="29" className="fill-rose-200/80 dark:fill-rose-900/60 stroke-rose-600 dark:stroke-rose-400" strokeWidth="2.2" />
            <text x="110" y="86" textAnchor="middle" className="fill-rose-900 dark:fill-rose-100 font-display font-bold text-[12px]">
              Roses
            </text>
          </svg>
          <p className="text-center font-math italic font-semibold text-xs text-slate-800 dark:text-slate-200">
            All roses are flowers.
          </p>
          <p className="text-center text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
            Every rose belongs inside the flower set.
          </p>
        </div>

        {/* Type 2: Partial Overlap */}
        <div className="rounded-xl border border-emerald-200/90 dark:border-emerald-900/70 border-t-4 border-t-emerald-600 dark:border-t-emerald-400 bg-white dark:bg-slate-900 p-3.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 rounded border border-emerald-200 bg-emerald-100 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-200">
              Type 2
            </span>
            <span className="font-display text-xs font-bold text-slate-900 dark:text-white">
              Partial Overlap
            </span>
          </div>
          <svg viewBox="0 0 220 140" className="w-full h-auto" role="img" aria-label="Students overlapping Athletes">
            <circle cx="84" cy="72" r="46" className="fill-blue-100/60 dark:fill-blue-950/45 stroke-blue-600 dark:stroke-blue-400" strokeWidth="2.2" />
            <circle cx="136" cy="72" r="46" className="fill-emerald-100/60 dark:fill-emerald-950/45 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.2" />
            <text x="64" y="75" textAnchor="middle" className="fill-blue-900 dark:fill-blue-200 font-display font-bold text-[10.5px]">
              Students
            </text>
            <text x="156" y="75" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-display font-bold text-[10.5px]">
              Athletes
            </text>
            <text x="110" y="76" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono font-bold text-[10px]">
              Both
            </text>
          </svg>
          <p className="text-center font-math italic font-semibold text-xs text-slate-800 dark:text-slate-200">
            Some students are athletes.
          </p>
          <p className="text-center text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
            The overlap holds members of both sets.
          </p>
        </div>

        {/* Type 3: No Overlap */}
        <div className="rounded-xl border border-rose-200/90 dark:border-rose-900/70 border-t-4 border-t-rose-600 dark:border-t-rose-400 bg-white dark:bg-slate-900 p-3.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 rounded border border-rose-200 bg-rose-100 text-rose-800 dark:border-rose-800 dark:bg-rose-950/70 dark:text-rose-200">
              Type 3
            </span>
            <span className="font-display text-xs font-bold text-slate-900 dark:text-white">
              No Overlap
            </span>
          </div>
          <svg viewBox="0 0 220 140" className="w-full h-auto" role="img" aria-label="Squares and Circles completely separate">
            <circle cx="58" cy="72" r="40" className="fill-amber-100/65 dark:fill-amber-950/45 stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.2" />
            <text x="58" y="76" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 font-display font-bold text-[11.5px]">
              Squares
            </text>
            <line x1="104" y1="72" x2="116" y2="72" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.5" strokeDasharray="2 2" />
            <circle cx="162" cy="72" r="40" className="fill-violet-100/65 dark:fill-violet-950/45 stroke-violet-600 dark:stroke-violet-400" strokeWidth="2.2" />
            <text x="162" y="76" textAnchor="middle" className="fill-violet-900 dark:fill-violet-200 font-display font-bold text-[11.5px]">
              Circles
            </text>
          </svg>
          <p className="text-center font-math italic font-semibold text-xs text-slate-800 dark:text-slate-200">
            No squares are circles.
          </p>
          <p className="text-center text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
            The two sets share zero common members.
          </p>
        </div>
      </div>
    </div>
  );
}

export function StudyDiagramBlock({ diagram }: { diagram: StudyDiagramSpec }) {
  switch (diagram.kind) {
    case 'aeio-venn-grid':
      return <AeioVennGrid title={diagram.title} />;
    case 'venn-single': {
      const m = VENN_META[diagram.type];
      return (
        <div className={`rounded-2xl border ${m.border} bg-white dark:bg-slate-900 p-4 max-w-sm space-y-2`}>
          <span className={`font-mono text-[10.5px] font-bold px-2 py-0.5 rounded-md border inline-block ${m.badge}`}>
            {m.code} · {m.title}
          </span>
          <CategoricalVennSvg
            type={diagram.type}
            subject={diagram.subject}
            predicate={diagram.predicate}
          />
          <p className="text-center font-math italic font-bold text-sm text-slate-900 dark:text-white">
            {diagram.example ?? m.form}
          </p>
        </div>
      );
    }
    case 'argument-flow':
      return (
        <ArgumentFlowDiagram
          premises={diagram.premises}
          conclusion={diagram.conclusion}
          title={diagram.title}
        />
      );
    case 'proposition-anatomy':
      return (
        <PropositionAnatomyDiagram
          quantifier={diagram.quantifier}
          subject={diagram.subject}
          copula={diagram.copula}
          predicate={diagram.predicate}
          title={diagram.title}
        />
      );
    case 'square-of-opposition':
      return <SquareOfOppositionDiagram title={diagram.title} />;
    case 'syllogism-figures':
      return <SyllogismFiguresDiagram title={diagram.title} />;
    case 'concept-tree':
      return (
        <ConceptTreeDiagram
          title={diagram.title}
          root={diagram.root}
          branches={diagram.branches}
        />
      );
    case 'concentric-hierarchy':
      return (
        <ConcentricHierarchyDiagram
          title={diagram.title}
          subtitle={diagram.subtitle}
          layers={diagram.layers}
        />
      );
    case 'venn-relations-trio':
      return <VennRelationsTrioDiagram title={diagram.title} />;
    case 'venn-three-circle':
      return <VennThreeCircleDiagram title={diagram.title} labels={diagram.labels} />;
    case 'bar-chart':
      return (
        <StudyBarChart
          title={diagram.title}
          subtitle={diagram.subtitle}
          unit={diagram.unit}
          bars={diagram.bars}
        />
      );
  }
}

function VennThreeCircleDiagram({
  title = 'Standard Three-Circle Venn Diagram (8 Distinct Regions)',
  labels = ['Students (S)', 'Teachers (T)', 'Researchers (R)'],
}: {
  title?: string;
  labels?: [string, string, string];
}) {
  return (
    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700/90 bg-slate-50/75 dark:bg-slate-950/60 p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-violet-200 dark:border-violet-800 bg-violet-100/90 dark:bg-violet-950/70 text-violet-800 dark:text-violet-200 font-mono text-[10px] font-bold uppercase tracking-wider">
          <Layers className="w-3 h-3" />
          3-Circle Map
        </span>
        <h4 className="font-display text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white">
          {title}
        </h4>
      </div>

      <svg
        viewBox="0 0 420 300"
        className="w-full max-w-lg mx-auto h-auto"
        role="img"
        aria-label="Three overlapping circles showing eight distinct regions"
      >
        {/* Universe Box (Region 8) */}
        <rect
          x="12"
          y="12"
          width="396"
          height="276"
          rx="16"
          className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
          strokeWidth="2"
        />
        <text
          x="26"
          y="32"
          className="fill-slate-500 dark:fill-slate-400 font-mono font-bold text-[10px]"
        >
          UNIVERSAL SET (U)
        </text>

        {/* Three overlapping circles */}
        <circle
          cx="165"
          cy="118"
          r="78"
          className="fill-blue-400/20 dark:fill-blue-500/20 stroke-blue-600 dark:stroke-blue-400"
          strokeWidth="2.2"
        />
        <circle
          cx="255"
          cy="118"
          r="78"
          className="fill-emerald-400/20 dark:fill-emerald-500/20 stroke-emerald-600 dark:stroke-emerald-400"
          strokeWidth="2.2"
        />
        <circle
          cx="210"
          cy="196"
          r="78"
          className="fill-violet-400/20 dark:fill-violet-500/20 stroke-violet-600 dark:stroke-violet-400"
          strokeWidth="2.2"
        />

        {/* Circle titles */}
        <text x="82" y="64" textAnchor="middle" className="fill-blue-900 dark:fill-blue-200 font-display font-bold text-[11px]">
          {labels[0]}
        </text>
        <text x="338" y="64" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-display font-bold text-[11px]">
          {labels[1]}
        </text>
        <text x="210" y="282" textAnchor="middle" className="fill-violet-900 dark:fill-violet-200 font-display font-bold text-[11px]">
          {labels[2]}
        </text>

        {/* 8 Region labels */}
        <text x="128" y="102" textAnchor="middle" className="fill-blue-900 dark:fill-blue-100 font-mono font-bold text-[10.5px]">
          1. S only
        </text>
        <text x="292" y="102" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-100 font-mono font-bold text-[10.5px]">
          2. T only
        </text>
        <text x="210" y="242" textAnchor="middle" className="fill-violet-900 dark:fill-violet-100 font-mono font-bold text-[10.5px]">
          3. R only
        </text>
        <text x="210" y="88" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono font-bold text-[10px]">
          4. S∩T
        </text>
        <text x="156" y="176" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono font-bold text-[10px]">
          5. S∩R
        </text>
        <text x="264" y="176" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono font-bold text-[10px]">
          6. T∩R
        </text>
        <text x="210" y="147" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono font-bold text-[10px]">
          7. S∩T∩R
        </text>
        <text x="348" y="264" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono font-bold text-[9.5px]">
          8. Outside all
        </text>
      </svg>

      <p className="text-[11px] text-slate-600 dark:text-slate-400 text-center">
        Formula: <strong className="font-mono">2ⁿ = 2³ = 8</strong> distinct regions (4 regions for 2 circles · 8 regions for 3 circles).
      </p>
    </div>
  );
}

export function StudyTableBlock({ table }: { table: StudyTable }) {
  return (
    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700/90 overflow-hidden bg-white dark:bg-slate-900 shadow-2xs">
      {table.caption && (
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200/80 dark:border-slate-700/80 flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-800 bg-blue-100/90 dark:bg-blue-950/70 text-blue-800 dark:text-blue-200 font-mono text-[10px] font-bold uppercase tracking-wider shrink-0">
            <Table2 className="w-3 h-3" />
            Table
          </span>
          <span className="font-display text-xs sm:text-[13px] font-bold text-slate-900 dark:text-white">
            {table.caption}
          </span>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[12.5px] sm:text-[13px]">
          <thead>
            <tr className="bg-slate-100/80 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
              {table.headers.map((header, idx) => (
                <th
                  key={idx}
                  className="px-3.5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {table.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="odd:bg-white even:bg-slate-50/55 dark:odd:bg-slate-900 dark:even:bg-slate-800/25 hover:bg-blue-50/40 dark:hover:bg-blue-950/20 transition-colors"
              >
                {row.map((cell, cIdx) => {
                  const isFirst = cIdx === 0;
                  const isHighlight = table.highlightCol === cIdx;
                  const isDistributedYes = cell === 'Distributed';
                  const isDistributedNo = cell === 'Undistributed';
                  return (
                    <td
                      key={cIdx}
                      className={`px-3.5 py-2.5 leading-snug ${
                        isFirst
                          ? 'font-display font-bold text-slate-900 dark:text-white whitespace-nowrap'
                          : isHighlight
                            ? 'font-math italic font-semibold text-blue-900 dark:text-blue-200'
                            : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {isDistributedYes ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md border border-emerald-200 bg-emerald-100/90 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-200 font-mono text-[11px] font-bold">
                          Distributed
                        </span>
                      ) : isDistributedNo ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md border border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 font-mono text-[11px] font-medium">
                          Undistributed
                        </span>
                      ) : (
                        cell
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
