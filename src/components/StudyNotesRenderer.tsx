import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  AlignJustify,
  BarChart3,
  BookMarked,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ChevronsDownUp,
  ChevronsUpDown,
  Compass,
  Copy,
  GitBranch,
  KeyRound,
  Lightbulb,
  ListFilter,
  Printer,
  Scale,
  Sigma,
  Table2,
  TrendingUp,
} from 'lucide-react';
import type { DetailedNoteSection, FormulaCard, NoteAccent } from '../types/esphere';
import { StudyDiagramBlock, StudyTableBlock } from './StudyDiagrams';

type NoteFontSize = 'sm' | 'md' | 'lg';
const FONT_SIZE_KEY = 'esphere:note-font-size';

function readStoredFontSize(): NoteFontSize {
  if (typeof window === 'undefined') return 'md';
  try {
    const raw = window.localStorage.getItem(FONT_SIZE_KEY);
    if (raw === 'sm' || raw === 'md' || raw === 'lg') return raw;
  } catch {
    // ignore storage errors
  }
  return 'md';
}

const PROSE_SIZE_CLASS: Record<NoteFontSize, string> = {
  sm: 'text-[13.5px] leading-[1.66]',
  md: 'text-[14.5px] leading-[1.74]',
  lg: 'text-[16px] leading-[1.8]',
};

const FORMULA_SIZE_CLASS: Record<NoteFontSize, string> = {
  sm: 'text-[15px] sm:text-[16px]',
  md: 'text-[16.5px] sm:text-[17.5px]',
  lg: 'text-[18.5px] sm:text-[20px]',
};

const EXAMPLE_SIZE_CLASS: Record<NoteFontSize, string> = {
  sm: 'text-[11.5px]',
  md: 'text-[12px]',
  lg: 'text-[13.5px]',
};

export interface AccentTheme {
  id: NoteAccent;
  legend: string;
  surfaceClass: string;
  cardBorder: string;
  cardBg: string;
  formulaBox: string;
  formulaText: string;
  formulaTag: string;
  sectionStripe: string;
  badge: string;
  indexBadge: string;
  headingIconBg: string;
  chipActive: string;
  dot: string;
}

export const NOTE_THEMES: Record<NoteAccent, AccentTheme> = {
  blue: {
    id: 'blue',
    legend: 'Core & Motion',
    surfaceClass: 'formula-surface-blue',
    cardBorder: 'border-blue-200/90 dark:border-blue-900/70',
    cardBg: 'bg-blue-50/35 dark:bg-blue-950/20',
    formulaBox:
      'bg-blue-50/85 dark:bg-blue-950/45 border-blue-200 dark:border-blue-800/80 border-l-4 border-l-blue-600 dark:border-l-blue-400',
    formulaText: 'text-blue-950 dark:text-blue-100',
    formulaTag:
      'bg-blue-600 text-white dark:bg-blue-500/25 dark:text-blue-200 dark:border dark:border-blue-400/30',
    sectionStripe: 'border-l-blue-600 dark:border-l-blue-400',
    badge:
      'bg-blue-100/90 text-blue-800 border-blue-200/80 dark:bg-blue-950/70 dark:text-blue-200 dark:border-blue-800/80',
    indexBadge:
      'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200',
    headingIconBg:
      'bg-blue-100/90 text-blue-700 border-blue-200 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-800/80',
    chipActive:
      'bg-blue-600 text-white border-blue-600 dark:bg-blue-500 dark:border-blue-500',
    dot: 'bg-blue-600 dark:bg-blue-400',
  },
  emerald: {
    id: 'emerald',
    legend: 'Profit & Growth',
    surfaceClass: 'formula-surface-emerald',
    cardBorder: 'border-emerald-200/90 dark:border-emerald-900/70',
    cardBg: 'bg-emerald-50/35 dark:bg-emerald-950/20',
    formulaBox:
      'bg-emerald-50/85 dark:bg-emerald-950/45 border-emerald-200 dark:border-emerald-800/80 border-l-4 border-l-emerald-600 dark:border-l-emerald-400',
    formulaText: 'text-emerald-950 dark:text-emerald-100',
    formulaTag:
      'bg-emerald-600 text-white dark:bg-emerald-500/25 dark:text-emerald-200 dark:border dark:border-emerald-400/30',
    sectionStripe: 'border-l-emerald-600 dark:border-l-emerald-400',
    badge:
      'bg-emerald-100/90 text-emerald-800 border-emerald-200/80 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-800/80',
    indexBadge:
      'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
    headingIconBg:
      'bg-emerald-100/90 text-emerald-700 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800/80',
    chipActive:
      'bg-emerald-600 text-white border-emerald-600 dark:bg-emerald-500 dark:border-emerald-500',
    dot: 'bg-emerald-600 dark:bg-emerald-400',
  },
  teal: {
    id: 'teal',
    legend: 'Work, Ratio & DI',
    surfaceClass: 'formula-surface-teal',
    cardBorder: 'border-teal-200/90 dark:border-teal-900/70',
    cardBg: 'bg-teal-50/35 dark:bg-teal-950/20',
    formulaBox:
      'bg-teal-50/85 dark:bg-teal-950/45 border-teal-200 dark:border-teal-800/80 border-l-4 border-l-teal-600 dark:border-l-teal-400',
    formulaText: 'text-teal-950 dark:text-teal-100',
    formulaTag:
      'bg-teal-600 text-white dark:bg-teal-500/25 dark:text-teal-200 dark:border dark:border-teal-400/30',
    sectionStripe: 'border-l-teal-600 dark:border-l-teal-400',
    badge:
      'bg-teal-100/90 text-teal-800 border-teal-200/80 dark:bg-teal-950/70 dark:text-teal-200 dark:border-teal-800/80',
    indexBadge:
      'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200',
    headingIconBg:
      'bg-teal-100/90 text-teal-700 border-teal-200 dark:bg-teal-950/70 dark:text-teal-300 dark:border-teal-800/80',
    chipActive:
      'bg-teal-600 text-white border-teal-600 dark:bg-teal-500 dark:border-teal-500',
    dot: 'bg-teal-600 dark:bg-teal-400',
  },
  violet: {
    id: 'violet',
    legend: 'Logic & Theory',
    surfaceClass: 'formula-surface-violet',
    cardBorder: 'border-violet-200/90 dark:border-violet-900/70',
    cardBg: 'bg-violet-50/35 dark:bg-violet-950/20',
    formulaBox:
      'bg-violet-50/85 dark:bg-violet-950/45 border-violet-200 dark:border-violet-800/80 border-l-4 border-l-violet-600 dark:border-l-violet-400',
    formulaText: 'text-violet-950 dark:text-violet-100',
    formulaTag:
      'bg-violet-600 text-white dark:bg-violet-500/25 dark:text-violet-200 dark:border dark:border-violet-400/30',
    sectionStripe: 'border-l-violet-600 dark:border-l-violet-400',
    badge:
      'bg-violet-100/90 text-violet-800 border-violet-200/80 dark:bg-violet-950/70 dark:text-violet-200 dark:border-violet-800/80',
    indexBadge:
      'bg-violet-100 text-violet-800 dark:bg-violet-900/60 dark:text-violet-200',
    headingIconBg:
      'bg-violet-100/90 text-violet-700 border-violet-200 dark:bg-violet-950/70 dark:text-violet-300 dark:border-violet-800/80',
    chipActive:
      'bg-violet-600 text-white border-violet-600 dark:bg-violet-500 dark:border-violet-500',
    dot: 'bg-violet-600 dark:bg-violet-400',
  },
  amber: {
    id: 'amber',
    legend: 'Patterns & Tips',
    surfaceClass: 'formula-surface-amber',
    cardBorder: 'border-amber-200/90 dark:border-amber-900/70',
    cardBg: 'bg-amber-50/35 dark:bg-amber-950/20',
    formulaBox:
      'bg-amber-50/85 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/80 border-l-4 border-l-amber-600 dark:border-l-amber-400',
    formulaText: 'text-amber-950 dark:text-amber-100',
    formulaTag:
      'bg-amber-600 text-white dark:bg-amber-500/25 dark:text-amber-200 dark:border dark:border-amber-400/30',
    sectionStripe: 'border-l-amber-500 dark:border-l-amber-400',
    badge:
      'bg-amber-100/90 text-amber-900 border-amber-200/80 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-800/80',
    indexBadge:
      'bg-amber-100 text-amber-900 dark:bg-amber-900/60 dark:text-amber-200',
    headingIconBg:
      'bg-amber-100/90 text-amber-800 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800/80',
    chipActive:
      'bg-amber-600 text-white border-amber-600 dark:bg-amber-500 dark:border-amber-500',
    dot: 'bg-amber-500 dark:bg-amber-400',
  },
  rose: {
    id: 'rose',
    legend: 'Traps & Errors',
    surfaceClass: 'formula-surface-rose',
    cardBorder: 'border-rose-200/90 dark:border-rose-900/70',
    cardBg: 'bg-rose-50/35 dark:bg-rose-950/20',
    formulaBox:
      'bg-rose-50/85 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/80 border-l-4 border-l-rose-600 dark:border-l-rose-400',
    formulaText: 'text-rose-950 dark:text-rose-100',
    formulaTag:
      'bg-rose-600 text-white dark:bg-rose-500/25 dark:text-rose-200 dark:border dark:border-rose-400/30',
    sectionStripe: 'border-l-rose-600 dark:border-l-rose-400',
    badge:
      'bg-rose-100/90 text-rose-900 border-rose-200/80 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-800/80',
    indexBadge:
      'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200',
    headingIconBg:
      'bg-rose-100/90 text-rose-700 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800/80',
    chipActive:
      'bg-rose-600 text-white border-rose-600 dark:bg-rose-500 dark:border-rose-500',
    dot: 'bg-rose-600 dark:bg-rose-400',
  },
};

type IconComponent = typeof Sigma;

const ACCENT_ICON: Record<NoteAccent, IconComponent> = {
  blue: Compass,
  emerald: TrendingUp,
  teal: Calculator,
  violet: Scale,
  amber: Lightbulb,
  rose: AlertTriangle,
};

function detectFormulaMeta(
  card: FormulaCard,
  sectionHeading = ''
): { accent: NoteAccent; category: string; Icon: IconComponent } {
  const blob = `${card.category ?? ''} ${card.label} ${card.formula} ${sectionHeading}`.toLowerCase();

  let accent: NoteAccent = card.accent ?? 'blue';
  let category = card.category?.toUpperCase() ?? '';
  let Icon: IconComponent = Sigma;

  if (/(fallac|mistake|error|trap|avoid|pitfall|plagiar|invalid|wrong|misconduct)/.test(blob)) {
    accent = card.accent ?? 'rose';
    category = category || 'TRAP / RULE';
    Icon = AlertTriangle;
  } else if (/(argument|premise|conclusion|proposition|syllog|asebinop|distributed|square of opp|deductive|inductive|logic|indian logic|pramana|hetva)/.test(blob)) {
    accent = card.accent ?? 'violet';
    category = category || 'LOGIC RULE';
    Icon = Scale;
  } else if (/(series|letter|coding|decoding|pattern|fibonacci|cipher|alphabet|ejoty|alternate|mnemonic|trick|shortcut)/.test(blob)) {
    accent = card.accent ?? 'amber';
    category = category || 'PATTERN / TIP';
    Icon = Lightbulb;
  } else if (/(profit|loss|discount|margin|marked price|cost price|selling price|interest|simple interest|compound|amount|percent|growth|increase|decrease)/.test(blob)) {
    accent = card.accent ?? 'emerald';
    category = category || (/(interest|simple|compound)/.test(blob) ? 'INTEREST' : /(profit|loss|discount)/.test(blob) ? 'PROFIT & LOSS' : 'PERCENTAGE');
    Icon = TrendingUp;
  } else if (/(work|efficiency|pipe|cistern|wage|ratio|proportion|mixture|alligation|partner|age|table|chart|graph|data interpret|\bdi\b|missing cell)/.test(blob)) {
    accent = card.accent ?? 'teal';
    category =
      category ||
      (/(work|pipe|wage)/.test(blob)
        ? 'TIME & WORK'
        : /(mixture|alligation)/.test(blob)
          ? 'MIXTURE'
          : /(partner)/.test(blob)
            ? 'PARTNERSHIP'
            : /(age)/.test(blob)
              ? 'AGES'
              : /(ratio|proportion)/.test(blob)
                ? 'RATIO'
                : 'DATA / RATIO');
    Icon = /(table|chart|graph|data interpret|\bdi\b|missing cell)/.test(blob) ? BarChart3 : Calculator;
  } else if (/(speed|distance|train|boat|stream|relative|average speed|motion|km\/h|m\/s)/.test(blob)) {
    accent = card.accent ?? 'blue';
    category = category || (/(train)/.test(blob) ? 'TRAINS' : /(boat|stream)/.test(blob) ? 'BOATS' : 'SPEED & TIME');
    Icon = Compass;
  } else if (/(average|mean|median|mode|variance|probability|permutation|combination)/.test(blob)) {
    accent = card.accent ?? 'emerald';
    category = category || 'AVERAGE / STAT';
    Icon = BarChart3;
  } else if (/(complexity|big-o|time|space|amortized|recurrence|algorithm|graph|tree|sql|tcp|cpu|scheduling|cache|paging|deadlock|hash|heap|sort)/.test(blob)) {
    accent = card.accent ?? 'violet';
    category = category || 'CS FORMULA';
    Icon = GitBranch;
  } else if (/(number|lcm|hcf|gcd|prime|divisib|fraction|decimal|root|square|cube|remainder|unit digit)/.test(blob)) {
    accent = card.accent ?? 'blue';
    category = category || 'NUMBER SYS';
    Icon = Sigma;
  } else {
    category = category || 'FORMULA';
    Icon = ACCENT_ICON[accent];
  }

  return { accent, category, Icon };
}

function detectSectionMeta(
  section: DetailedNoteSection
): { accent: NoteAccent; tag: string; Icon: IconComponent } {
  const heading = section.heading;
  const blob = `${heading} ${section.content.slice(0, 220)}`.toLowerCase();

  // Extract explicit lesson tag like "Lesson 3.2" or "Unit V"
  const lessonMatch = heading.match(/^(Lesson\s+\d+(?:\.\d+)?)/i);
  const partMatch = heading.match(/^(Part\s+[A-Z]|Section\s+\d+|Deep Dive)/i);
  const tag = lessonMatch
    ? lessonMatch[1].toUpperCase()
    : partMatch
      ? partMatch[1].toUpperCase()
      : /(revision|cheat|summary|quick)/i.test(heading)
        ? 'REVISION'
        : /(example|worked|practice|case study|passage)/i.test(heading)
          ? 'WORKED GUIDE'
          : /(table|comparison|difference|types)/i.test(heading)
            ? 'COMPARISON'
            : /(mistake|trap|error|barrier|fallac|ethics|misconduct)/i.test(heading)
              ? 'WATCH OUT'
              : 'CONCEPT';

  if (section.accent) {
    return { accent: section.accent, tag, Icon: ACCENT_ICON[section.accent] };
  }
  if (/(mistake|trap|error|fallac|plagiar|misconduct|barrier|pitfall)/.test(blob)) {
    return { accent: 'rose', tag, Icon: AlertTriangle };
  }
  if (/(argument|premise|conclusion|proposition|syllog|logic|pramana|validity|soundness|research|teaching|theory|model|bloom|epistem|ontology|paradigm|communication)/.test(blob)) {
    return { accent: 'violet', tag, Icon: Scale };
  }
  if (/(series|letter|coding|decoding|pattern|trick|shortcut|mnemonic|memory|comprehension|reading|tone|inference)/.test(blob)) {
    return { accent: 'amber', tag, Icon: Lightbulb };
  }
  if (/(profit|loss|discount|interest|percent|average|growth|dividend|roi|return)/.test(blob)) {
    return { accent: 'emerald', tag, Icon: TrendingUp };
  }
  if (/(work|pipe|wage|ratio|proportion|mixture|alligation|partner|age|data interpret|table|chart|graph|histogram|pie)/.test(blob)) {
    return { accent: 'teal', tag, Icon: Calculator };
  }
  return { accent: 'blue', tag, Icon: BookMarked };
}

function detectPointBadge(
  label: string | undefined,
  body: string,
  tone: 'default' | 'formula' | 'caution' = 'default'
): { label: string; accent: NoteAccent } | null {
  const blob = `${label ?? ''} ${body}`.toLowerCase();
  if (tone === 'caution' || /(avoid|mistake|never|trap|error|pitfall|wrong|don't|warning|fallacy|misconduct)/.test(blob)) {
    return { label: 'TRAP', accent: 'rose' };
  }
  if (/(shortcut|trick|tip|mnemonic|hack|remember|quick|rule of thumb)/.test(blob)) {
    return { label: 'TIP', accent: 'amber' };
  }
  if (tone === 'formula' || /=|[×÷]|\/[0-9]|o\(|ratio|formula|equation|law|theorem/.test(blob)) {
    return { label: 'FORMULA', accent: 'blue' };
  }
  if (/(example|e\.g\.|instance|case:)/.test(blob)) {
    return { label: 'EXAMPLE', accent: 'teal' };
  }
  if (/(indicator|premise|conclusion|valid|sound|proposition|definition|means|refers to|rule)/.test(blob)) {
    return { label: 'RULE', accent: 'violet' };
  }
  if (/(%|₹|growth|profit|average|score|rate|increase|decrease)/.test(blob)) {
    return { label: 'KEY FACT', accent: 'emerald' };
  }
  return null;
}

export function NoteBadge({
  children,
  accent = 'blue',
  icon: Icon,
  className = '',
}: {
  children: React.ReactNode;
  accent?: NoteAccent;
  icon?: IconComponent;
  className?: string;
}) {
  const theme = NOTE_THEMES[accent];
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-mono text-[10px] font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 ${theme.badge} ${className}`}
    >
      {Icon && <Icon className="w-3 h-3 shrink-0" />}
      <span>{children}</span>
    </span>
  );
}

function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    return navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => false);
  }
  return Promise.resolve(false);
}

/**
 * Formats inline arrows and formula tokens gently without raw HTML injection.
 * Numbers and math expressions switch into Lora math-serif / tabular monospace
 * so students can scan formulas effortlessly when taking notes.
 */
function FormattedSegment({ text }: { text: string }) {
  const tokens = useMemo(() => text.split(/(\s*(?:->|→)\s*)/g), [text]);
  return (
    <>
      {tokens.map((part, idx) => {
        if (/^\s*(?:->|→)\s*$/.test(part)) {
          return (
            <span
              key={idx}
              aria-hidden="true"
              className="mx-1.5 font-mono text-xs text-blue-600 dark:text-blue-400 font-semibold"
            >
              →
            </span>
          );
        }
        return <MathHighlightText key={idx} text={part} />;
      })}
    </>
  );
}

const MATH_TOKEN_RE =
  /([A-Za-z₀₁₂₃₄₅₆₇₈₉ₙ]+\s*=\s*[^,;()|]+(?:\([^)]*\))?|[0-9]+(?:\.[0-9]+)?\s*[×÷+\-−]\s*[0-9]+(?:\.[0-9]+)?(?:\s*[×÷+\-−=]\s*[0-9₹.,%]+)*|₹[0-9,]+(?:\.[0-9]+)?|\b[0-9]+(?:\.[0-9]+)?%)/g;

function MathHighlightText({ text }: { text: string }) {
  const chunks = useMemo(() => text.split(MATH_TOKEN_RE), [text]);
  return (
    <>
      {chunks.map((chunk, i) => {
        if (!chunk) return null;
        const isMath = i % 2 === 1;
        if (isMath && chunk.length <= 42) {
          return (
            <span
              key={i}
              className="font-math italic font-semibold text-slate-900 dark:text-blue-100 bg-slate-100/90 dark:bg-slate-800/80 px-1 py-0.5 rounded tabular-nums"
            >
              {chunk}
            </span>
          );
        }
        return <React.Fragment key={i}>{chunk}</React.Fragment>;
      })}
    </>
  );
}

function splitLabelBody(line: string): { label?: string; body: string } {
  const colonIdx = line.indexOf(':');
  if (colonIdx > 1 && colonIdx <= 44 && !line.slice(0, colonIdx).includes('http')) {
    const candidate = line.slice(0, colonIdx).trim();
    const rest = line.slice(colonIdx + 1).trim();
    // Avoid splitting pure equations like "2:3 = 4:6"
    if (rest.length > 0 && /[A-Za-z]/.test(candidate)) {
      return { label: candidate, body: rest };
    }
  }
  return { body: line };
}

export function FormulaCardGrid({
  formulas,
  compact = false,
  sectionHeading = '',
  fontSize = 'md',
}: {
  formulas: FormulaCard[];
  compact?: boolean;
  sectionHeading?: string;
  fontSize?: NoteFontSize;
}) {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopy = async (card: FormulaCard, idx: number) => {
    const text = [
      `${card.label}: ${card.formula}`,
      `Example: ${card.example}${card.result ? ` → ${card.result}` : ''}`,
      card.note ? `Tip: ${card.note}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    const ok = await copyText(text);
    if (ok) {
      setCopiedIdx(idx);
      window.setTimeout(() => setCopiedIdx((curr) => (curr === idx ? null : curr)), 1600);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <NoteBadge accent="blue" icon={Sigma}>
            Formulas &amp; Examples
          </NoteBadge>
          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            {formulas.length} {formulas.length === 1 ? 'card' : 'cards'}
          </span>
        </div>
        <span className="hidden sm:inline text-[11px] text-slate-400 dark:text-slate-500">
          Color-coded by topic · serif equations · monospace calculations
        </span>
      </div>

      <div className={`grid grid-cols-1 xl:grid-cols-2 ${compact ? 'gap-3' : 'gap-4'}`}>
        {formulas.map((card, idx) => {
          const isCopied = copiedIdx === idx;
          const meta = detectFormulaMeta(card, sectionHeading);
          const theme = NOTE_THEMES[meta.accent];
          const CatIcon = meta.Icon;

          return (
            <article
              key={`${card.label}-${idx}`}
              className={`rounded-2xl border ${theme.cardBorder} ${theme.cardBg} flex flex-col justify-between transition-shadow hover:shadow-sm ${
                compact ? 'p-3.5 gap-2.5' : 'p-4 gap-3.5'
              }`}
            >
              <div className="space-y-2.5">
                {/* Decorative Category Badge + Index + Copy */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                    <span
                      className={`font-mono text-[10.5px] font-bold px-1.5 py-0.5 rounded-md tabular-nums ${theme.indexBadge}`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <NoteBadge accent={meta.accent} icon={CatIcon}>
                      {meta.category}
                    </NoteBadge>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(card, idx)}
                    aria-label={`Copy ${card.label} formula and example`}
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md text-slate-500 hover:text-slate-900 hover:bg-white/80 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 whitespace-nowrap no-print"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-emerald-700 dark:text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Card Title in Display Font */}
                <h4 className="font-display text-[14.5px] font-bold text-slate-900 dark:text-white leading-snug">
                  {card.label}
                </h4>

                {/* Color-Coded Formula Box in Lora Math Serif */}
                <div
                  className={`${theme.surfaceClass} ${theme.formulaBox} rounded-xl border ${
                    compact ? 'px-3 py-2.5' : 'px-4 py-3'
                  } space-y-1.5`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[9.5px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded ${theme.formulaTag}`}
                    >
                      Formula
                    </span>
                  </div>
                  <p
                    className={`font-math italic font-semibold ${FORMULA_SIZE_CLASS[fontSize]} leading-snug break-words ${theme.formulaText}`}
                  >
                    {card.formula}
                  </p>
                </div>
              </div>

              {/* Worked Example in JetBrains Mono */}
              <div className="pt-2.5 border-t border-slate-200/75 dark:border-slate-800/80 space-y-2">
                <div className="flex items-start gap-2.5">
                  <span className="inline-flex items-center justify-center font-mono text-[9.5px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-200/90 text-slate-700 dark:bg-slate-800 dark:text-slate-300 shrink-0 mt-0.5 w-[64px]">
                    Example
                  </span>
                  <p className={`font-mono ${EXAMPLE_SIZE_CLASS[fontSize]} leading-relaxed text-slate-800 dark:text-slate-200 tabular-nums break-words flex-1`}>
                    <FormattedSegment text={card.example} />
                  </p>
                </div>

                {card.result && (
                  <div className="flex items-center gap-2.5 bg-emerald-50/90 dark:bg-emerald-950/35 border border-emerald-200/80 dark:border-emerald-900/60 rounded-lg px-2.5 py-1.5">
                    <span className="inline-flex items-center justify-center gap-1 font-mono text-[9.5px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-600 text-white dark:bg-emerald-500/25 dark:text-emerald-200 shrink-0">
                      <CheckCircle2 className="w-2.5 h-2.5" />
                      Answer
                    </span>
                    <p className="font-math font-bold text-[14.5px] text-emerald-900 dark:text-emerald-200 tabular-nums">
                      {card.result}
                    </p>
                  </div>
                )}

                {card.note && (
                  <div className="flex items-start gap-2.5 bg-amber-50/85 dark:bg-amber-950/30 border border-amber-200/75 dark:border-amber-900/50 rounded-lg px-2.5 py-1.5">
                    <span className="inline-flex items-center justify-center gap-1 font-mono text-[9.5px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-500 text-white dark:bg-amber-500/25 dark:text-amber-200 shrink-0 mt-0.5">
                      <Lightbulb className="w-2.5 h-2.5" />
                      Tip
                    </span>
                    <p className="text-[12px] leading-relaxed text-amber-950 dark:text-amber-100/90">
                      {card.note}
                    </p>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function KeyPointsList({
  points,
  compact = false,
  accent = 'blue',
  title = 'Key Takeaways & Quick Rules',
  fontSize = 'md',
}: {
  points: string[];
  compact?: boolean;
  accent?: NoteAccent;
  title?: string;
  fontSize?: NoteFontSize;
}) {
  const sectionTheme = NOTE_THEMES[accent];

  return (
    <div className="pt-3.5 border-t border-slate-200/70 dark:border-slate-800/80 space-y-3">
      <div className="flex items-center gap-2">
        <NoteBadge accent={accent} icon={KeyRound}>
          {title}
        </NoteBadge>
        <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
          {points.length}
        </span>
      </div>
      <ul className={compact ? 'space-y-2' : 'space-y-2.5'}>
        {points.map((pt, pIdx) => {
          const { label, body } = splitLabelBody(pt);
          const subItems = body.includes(' | ')
            ? body.split(' | ').map((s) => s.trim()).filter(Boolean)
            : null;
          const badge = detectPointBadge(label, body);
          const rowTheme = badge ? NOTE_THEMES[badge.accent] : sectionTheme;

          return (
            <li
              key={pIdx}
              className={`flex items-start gap-2.5 rounded-xl border border-slate-200/70 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 border-l-[3px] ${rowTheme.sectionStripe} px-3 py-2.5 ${PROSE_SIZE_CLASS[fontSize]} text-slate-700 dark:text-slate-300`}
            >
              <span
                className={`font-mono text-[10.5px] font-bold px-1.5 py-0.5 rounded tabular-nums shrink-0 mt-0.5 ${rowTheme.indexBadge}`}
              >
                {String(pIdx + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {badge && (
                    <span
                      className={`font-mono text-[9.5px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${NOTE_THEMES[badge.accent].badge}`}
                    >
                      {badge.label}
                    </span>
                  )}
                  {label && (
                    <span className="font-display font-bold text-slate-900 dark:text-slate-100">
                      {label}:
                    </span>
                  )}
                </div>
                {subItems && subItems.length >= 2 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-0.5">
                    {subItems.map((sub, sIdx) => (
                      <div
                        key={sIdx}
                        className="rounded-lg bg-white dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 px-2.5 py-1.5 text-[12.5px] leading-snug text-slate-800 dark:text-slate-200"
                      >
                        <FormattedSegment text={sub} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <span className="leading-relaxed block">
                    <FormattedSegment text={body} />
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function ShortNoteList({
  notes,
  tone = 'default',
}: {
  notes: string[];
  tone?: 'default' | 'formula' | 'caution';
}) {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopyNote = async (text: string, idx: number) => {
    const ok = await copyText(text);
    if (ok) {
      setCopiedIdx(idx);
      window.setTimeout(() => setCopiedIdx((curr) => (curr === idx ? null : curr)), 1500);
    }
  };

  const defaultAccent: NoteAccent =
    tone === 'formula' ? 'blue' : tone === 'caution' ? 'rose' : 'teal';

  return (
    <ul className="space-y-2.5">
      {notes.map((note, idx) => {
        const { label, body } = splitLabelBody(note);
        const subItems = body.includes(' | ')
          ? body.split(' | ').map((s) => s.trim()).filter(Boolean)
          : null;
        const isCopied = copiedIdx === idx;
        const detected = detectPointBadge(label, body, tone);
        const accent = detected?.accent ?? defaultAccent;
        const theme = NOTE_THEMES[accent];

        return (
          <li
            key={idx}
            className={`group rounded-xl border ${theme.cardBorder} ${theme.cardBg} border-l-[3px] ${theme.sectionStripe} px-3 py-2.5 flex items-start gap-2.5 text-[13px] text-slate-700 dark:text-slate-200 transition-colors`}
          >
            <span
              className={`font-mono text-[10.5px] font-bold px-1.5 py-0.5 rounded tabular-nums shrink-0 mt-0.5 ${theme.indexBadge}`}
            >
              {String(idx + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {detected && (
                  <span
                    className={`font-mono text-[9.5px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${theme.badge}`}
                  >
                    {detected.label}
                  </span>
                )}
                {label && (
                  <div className="font-display font-bold text-slate-900 dark:text-white leading-snug">
                    {label}
                  </div>
                )}
              </div>
              {subItems && subItems.length >= 2 ? (
                <div className="flex flex-col gap-1.5 pt-0.5">
                  {subItems.map((sub, sIdx) => (
                    <div
                      key={sIdx}
                      className="rounded-lg bg-white/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700/80 px-2.5 py-1.5 text-[12.5px] leading-snug"
                    >
                      <FormattedSegment text={sub} />
                    </div>
                  ))}
                </div>
              ) : (
                <p
                  className={`leading-relaxed ${
                    tone === 'formula' ? 'font-math font-medium text-[13.5px]' : ''
                  }`}
                >
                  <FormattedSegment text={body} />
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => handleCopyNote(note, idx)}
              aria-label={`Copy note ${idx + 1}`}
              className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-white dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-opacity shrink-0 no-print"
            >
              {isCopied ? (
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function DetailedNotesDeck({
  sections,
  title = 'Detailed Study Notes',
  onCopyAllMarkdown,
}: {
  sections: DetailedNoteSection[];
  title?: string;
  onCopyAllMarkdown?: () => string;
}) {
  const [filterMode, setFilterMode] = useState<'all' | 'formulas'>('all');
  const [accentFilter, setAccentFilter] = useState<NoteAccent | 'all'>('all');
  const [compact, setCompact] = useState(false);
  const [fontSize, setFontSize] = useState<NoteFontSize>(() => readStoredFontSize());
  const [collapsedMap, setCollapsedMap] = useState<Record<string, boolean>>({});
  const [copiedAll, setCopiedAll] = useState(false);

  const handleSetFontSize = (next: NoteFontSize) => {
    setFontSize(next);
    try {
      window.localStorage.setItem(FONT_SIZE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const toggleSection = (key: string) => {
    setCollapsedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const sectionMetas = useMemo(
    () => sections.map((s) => detectSectionMeta(s)),
    [sections]
  );

  const presentAccents = useMemo(() => {
    const set = new Set<NoteAccent>();
    sections.forEach((s, idx) => {
      set.add(sectionMetas[idx].accent);
      s.formulas?.forEach((f) => set.add(detectFormulaMeta(f, s.heading).accent));
    });
    return Array.from(set);
  }, [sections, sectionMetas]);

  const totalFormulas = useMemo(
    () => sections.reduce((acc, s) => acc + (s.formulas?.length ?? 0), 0),
    [sections]
  );

  const visibleEntries = useMemo(() => {
    return sections
      .map((section, idx) => ({ section, meta: sectionMetas[idx], idx }))
      .filter(({ section, meta }) => {
        if (filterMode === 'formulas' && !(section.formulas && section.formulas.length > 0)) {
          return false;
        }
        if (accentFilter !== 'all') {
          const sectionMatches = meta.accent === accentFilter;
          const formulaMatches =
            section.formulas?.some(
              (f) => detectFormulaMeta(f, section.heading).accent === accentFilter
            ) ?? false;
          if (!sectionMatches && !formulaMatches) return false;
        }
        return true;
      });
  }, [sections, sectionMetas, filterMode, accentFilter]);

  const handleCopyAll = async () => {
    const content = onCopyAllMarkdown
      ? onCopyAllMarkdown()
      : sections
          .map((s) => {
            const parts = [`## ${s.heading}`, s.content];
            if (s.formulas?.length) {
              parts.push(
                ...s.formulas.map(
                  (f) =>
                    `- ${f.label}: ${f.formula}\n  Example: ${f.example}${f.result ? ` → ${f.result}` : ''}`
                )
              );
            }
            if (s.keyPoints?.length) {
              parts.push(...s.keyPoints.map((kp) => `- ${kp}`));
            }
            return parts.join('\n');
          })
          .join('\n\n');
    const ok = await copyText(content);
    if (ok) {
      setCopiedAll(true);
      window.setTimeout(() => setCopiedAll(false), 1800);
    }
  };

  return (
    <div className="space-y-4">
      {/* Clean Study Controls & Color Key Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl px-4 py-3 shadow-xs space-y-3 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400 min-w-0">
            <BookOpen className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
            <span className="font-display font-bold text-slate-900 dark:text-slate-100 truncate">
              {title}
            </span>
            <NoteBadge accent="teal">
              {sections.length} {sections.length === 1 ? 'section' : 'sections'}
            </NoteBadge>
            {totalFormulas > 0 && (
              <NoteBadge accent="blue" icon={Sigma}>
                {totalFormulas} {totalFormulas === 1 ? 'formula' : 'formulas'}
              </NoteBadge>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {totalFormulas > 0 && (
              <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => setFilterMode('all')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    filterMode === 'all'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  All Notes
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode('formulas')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    filterMode === 'formulas'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <ListFilter className="w-3 h-3" />
                  <span>Formulas Only</span>
                </button>
              </div>
            )}

            {/* Font Size Switcher (A- / A / A+) */}
            <div
              role="group"
              aria-label="Reading font size"
              className="inline-flex items-center p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80"
            >
              {(
                [
                  ['sm', 'A−', 'Smaller text'],
                  ['md', 'A', 'Default text'],
                  ['lg', 'A+', 'Larger text'],
                ] as const
              ).map(([size, label, aria]) => (
                <button
                  key={size}
                  type="button"
                  aria-label={aria}
                  aria-pressed={fontSize === size}
                  onClick={() => handleSetFontSize(size)}
                  className={`px-2 py-1 text-[11px] font-mono font-bold rounded-md transition-colors whitespace-nowrap ${
                    fontSize === size
                      ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 shadow-xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {visibleEntries.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  const allCollapsed = visibleEntries.every(
                    ({ section, idx }) => collapsedMap[`${section.heading}-${idx}`]
                  );
                  const next: Record<string, boolean> = {};
                  if (!allCollapsed) {
                    visibleEntries.forEach(({ section, idx }) => {
                      next[`${section.heading}-${idx}`] = true;
                    });
                  }
                  setCollapsedMap(next);
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                {visibleEntries.every(
                  ({ section, idx }) => collapsedMap[`${section.heading}-${idx}`]
                ) ? (
                  <>
                    <ChevronsUpDown className="w-3.5 h-3.5" />
                    <span>Expand All</span>
                  </>
                ) : (
                  <>
                    <ChevronsDownUp className="w-3.5 h-3.5" />
                    <span>Collapse All</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => setCompact((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <AlignJustify className="w-3.5 h-3.5" />
              <span>{compact ? 'Comfortable' : 'Compact'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              type="button"
              onClick={handleCopyAll}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              {copiedAll ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-emerald-700 dark:text-emerald-300">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Notes</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Interactive Color-Coded Legend & Topic Filter */}
        {presentAccents.length > 1 && (
          <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-1">
              Color Key:
            </span>
            <button
              type="button"
              onClick={() => setAccentFilter('all')}
              className={`px-2 py-0.5 rounded-md border text-[11px] font-medium transition-colors ${
                accentFilter === 'all'
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-slate-100 dark:text-slate-900 dark:border-slate-100'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              All Topics
            </button>
            {presentAccents.map((acc) => {
              const t = NOTE_THEMES[acc];
              const isSelected = accentFilter === acc;
              return (
                <button
                  key={acc}
                  type="button"
                  onClick={() => setAccentFilter((curr) => (curr === acc ? 'all' : acc))}
                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-[11px] font-medium transition-colors ${
                    isSelected
                      ? t.chipActive
                      : `${t.badge} hover:opacity-90`
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : t.dot}`}
                  />
                  <span>{t.legend}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Notebook Sections */}
      <div className="space-y-4">
        {visibleEntries.map(({ section, meta, idx }) => {
          const theme = NOTE_THEMES[meta.accent];
          const SectionIcon = meta.Icon;
          const sectionKey = `${section.heading}-${idx}`;
          const isCollapsed = Boolean(collapsedMap[sectionKey]);

          return (
            <section
              key={sectionKey}
              className={`bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 border-l-4 ${theme.sectionStripe} rounded-2xl shadow-xs ${
                compact ? 'p-4 sm:p-5 space-y-3.5' : 'p-5 sm:p-7 space-y-5'
              }`}
            >
              {/* Collapsible Editorial Section Header with Decorative Badges */}
              <button
                type="button"
                aria-expanded={!isCollapsed}
                onClick={() => toggleSection(sectionKey)}
                className="w-full text-left flex items-start justify-between gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
              >
                <div className="space-y-2.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 rounded-lg border shrink-0 ${theme.headingIconBg}`}
                    >
                      <SectionIcon className="w-3.5 h-3.5" />
                    </span>
                    <span
                      className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded-md tabular-nums ${theme.indexBadge}`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <NoteBadge accent={meta.accent}>{meta.tag}</NoteBadge>
                    {section.formulas && section.formulas.length > 0 && (
                      <NoteBadge accent="blue" icon={Sigma}>
                        {section.formulas.length}{' '}
                        {section.formulas.length === 1 ? 'formula' : 'formulas'}
                      </NoteBadge>
                    )}
                    {section.keyPoints && section.keyPoints.length > 0 && (
                      <NoteBadge accent="emerald" icon={KeyRound}>
                        {section.keyPoints.length}{' '}
                        {section.keyPoints.length === 1 ? 'rule' : 'rules'}
                      </NoteBadge>
                    )}
                    {section.diagrams && section.diagrams.length > 0 && (
                      <NoteBadge accent="violet">
                        {section.diagrams.length}{' '}
                        {section.diagrams.length === 1 ? 'diagram' : 'diagrams'}
                      </NoteBadge>
                    )}
                    {section.tables && section.tables.length > 0 && (
                      <NoteBadge accent="teal" icon={Table2}>
                        {section.tables.length}{' '}
                        {section.tables.length === 1 ? 'table' : 'tables'}
                      </NoteBadge>
                    )}
                  </div>
                  <h3 className="font-display text-lg sm:text-[22px] font-bold tracking-tight text-slate-900 dark:text-white leading-snug text-balance group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                    {section.heading}
                  </h3>
                </div>
                <span className="mt-1 p-1.5 rounded-lg border border-slate-200/80 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/70 text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white shrink-0 no-print">
                  {isCollapsed ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronUp className="w-4 h-4" />
                  )}
                </span>
              </button>

              {!isCollapsed && (
                <>
                  {/* Body explanation with comfortable reading measure & math serif inline highlights */}
                  <p className={`${PROSE_SIZE_CLASS[fontSize]} text-slate-700 dark:text-slate-300 max-w-[74ch]`}>
                    <FormattedSegment text={section.content} />
                  </p>

                  {/* Visual Figures, Venn Diagrams, Flowcharts & Graphs */}
                  {section.diagrams && section.diagrams.length > 0 && (
                    <div className="space-y-4">
                      {section.diagrams.map((diagram, dIdx) => (
                        <StudyDiagramBlock key={dIdx} diagram={diagram} />
                      ))}
                    </div>
                  )}

                  {/* Color-Coded Comparison Tables */}
                  {section.tables && section.tables.length > 0 && (
                    <div className="space-y-4">
                      {section.tables.map((table, tIdx) => (
                        <StudyTableBlock key={tIdx} table={table} />
                      ))}
                    </div>
                  )}

                  {/* Color-Coded Formula + Inline Worked Example Cards */}
                  {section.formulas && section.formulas.length > 0 && (
                    <FormulaCardGrid
                      formulas={section.formulas}
                      compact={compact}
                      sectionHeading={section.heading}
                      fontSize={fontSize}
                    />
                  )}

                  {/* Key Takeaways & Rules */}
                  {section.keyPoints && section.keyPoints.length > 0 && (
                    <KeyPointsList
                      points={section.keyPoints}
                      compact={compact}
                      accent={meta.accent}
                      fontSize={fontSize}
                    />
                  )}
                </>
              )}
            </section>
          );
        })}

        {visibleEntries.length === 0 && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-8 text-center text-sm text-slate-500 dark:text-slate-400 space-y-2">
            <p>No study note sections match the current filter.</p>
            <button
              type="button"
              onClick={() => {
                setFilterMode('all');
                setAccentFilter('all');
              }}
              className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
            >
              Reset filters to view all notes
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
