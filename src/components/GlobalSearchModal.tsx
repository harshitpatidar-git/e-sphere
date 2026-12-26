import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  FileText,
  Layers,
  Search,
  Sigma,
  X,
} from 'lucide-react';
import type { ExamHub, NoteAccent, Subject, Topic } from '../types/esphere';
import { parseUnitLessons } from '../utils/lessonParser';
import { NoteBadge } from './StudyNotesRenderer';

type ResultKind = 'all' | 'formula' | 'lesson' | 'note' | 'topic' | 'unit';

interface SearchEntry {
  id: string;
  kind: Exclude<ResultKind, 'all'>;
  title: string;
  subtitle: string;
  context: string;
  formula?: string;
  searchText: string;
  onSelect: () => void;
}

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  subjects: Subject[];
  topics: Topic[];
  exams: ExamHub[];
  onSelectTopic: (topicId: string) => void;
  onSelectExamTarget: (target: {
    mode: 'ugc-net' | 'gate-cs';
    paperId: string;
    unitId: string;
    lessonId?: string;
  }) => void;
}

const KIND_META: Record<
  Exclude<ResultKind, 'all'>,
  { label: string; accent: NoteAccent; Icon: typeof Search }
> = {
  formula: { label: 'Formula', accent: 'blue', Icon: Sigma },
  lesson: { label: 'Lesson', accent: 'teal', Icon: Layers },
  note: { label: 'Note', accent: 'violet', Icon: FileText },
  topic: { label: 'CS Topic', accent: 'emerald', Icon: BookOpen },
  unit: { label: 'Exam Unit', accent: 'amber', Icon: Layers },
};

export function GlobalSearchModal({
  open,
  onClose,
  subjects,
  topics,
  exams,
  onSelectTopic,
  onSelectExamTarget,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<ResultKind>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const subjectById = useMemo(() => {
    const map = new Map<string, Subject>();
    subjects.forEach((s) => map.set(s.id, s));
    return map;
  }, [subjects]);

  const index = useMemo<SearchEntry[]>(() => {
    const items: SearchEntry[] = [];

    for (const topic of topics) {
      const subj = subjectById.get(topic.subjectId);
      items.push({
        id: `topic-${topic.id}`,
        kind: 'topic',
        title: topic.title,
        subtitle: topic.subtitle,
        context: `${subj?.code ?? 'CS'} · ${subj?.name ?? 'Core CS'}`,
        searchText: [
          topic.title,
          topic.subtitle,
          topic.summary,
          subj?.name ?? '',
          ...topic.keyTakeaways,
          ...topic.examCheatSheet,
        ]
          .join(' ')
          .toLowerCase(),
        onSelect: () => onSelectTopic(topic.id),
      });

      topic.detailedNotes?.forEach((sec, sIdx) => {
        sec.formulas?.forEach((fc, fIdx) => {
          items.push({
            id: `topic-formula-${topic.id}-${sIdx}-${fIdx}`,
            kind: 'formula',
            title: fc.label,
            subtitle: `${fc.example}${fc.result ? ` → ${fc.result}` : ''}`,
            formula: fc.formula,
            context: `${subj?.code ?? 'CS'} · ${topic.title}`,
            searchText: `${fc.label} ${fc.formula} ${fc.example} ${fc.result ?? ''} ${fc.note ?? ''} ${topic.title}`.toLowerCase(),
            onSelect: () => onSelectTopic(topic.id),
          });
        });
      });
    }

    for (const exam of exams) {
      for (const paper of exam.papers) {
        for (const unit of paper.units) {
          items.push({
            id: `unit-${unit.id}`,
            kind: 'unit',
            title: `${unit.unitNumber}: ${unit.title}`,
            subtitle: unit.syllabusTopics.slice(0, 2).join(' · '),
            context: `${exam.name} · ${paper.name}`,
            searchText: [
              exam.name,
              paper.name,
              unit.unitNumber,
              unit.title,
              unit.tutorialSummary,
              ...unit.syllabusTopics,
              ...unit.shortNotes,
            ]
              .join(' ')
              .toLowerCase(),
            onSelect: () =>
              onSelectExamTarget({
                mode: exam.id,
                paperId: paper.id,
                unitId: unit.id,
              }),
          });

          const parsed = parseUnitLessons(unit);
          for (const lesson of parsed.lessons) {
            items.push({
              id: `lesson-${unit.id}-${lesson.id}`,
              kind: 'lesson',
              title: `${lesson.label}: ${lesson.subtitle}`,
              subtitle: `${lesson.notes.length} sections · ${lesson.questions.length} MCQs${
                lesson.formulaCount > 0 ? ` · ${lesson.formulaCount} formulas` : ''
              }`,
              context: `${exam.name} · ${unit.unitNumber}`,
              searchText: [
                lesson.label,
                lesson.subtitle,
                unit.title,
                ...lesson.notes.map((n) => n.heading),
              ]
                .join(' ')
                .toLowerCase(),
              onSelect: () =>
                onSelectExamTarget({
                  mode: exam.id,
                  paperId: paper.id,
                  unitId: unit.id,
                  lessonId: lesson.id,
                }),
            });

            lesson.notes.forEach((sec, sIdx) => {
              items.push({
                id: `note-${unit.id}-${lesson.id}-${sIdx}`,
                kind: 'note',
                title: sec.heading,
                subtitle: sec.content.slice(0, 120),
                context: `${exam.name} · ${unit.unitNumber} · ${lesson.label}`,
                searchText: `${sec.heading} ${sec.content} ${(sec.keyPoints ?? []).join(' ')}`.toLowerCase(),
                onSelect: () =>
                  onSelectExamTarget({
                    mode: exam.id,
                    paperId: paper.id,
                    unitId: unit.id,
                    lessonId: lesson.id,
                  }),
              });

              sec.formulas?.forEach((fc, fIdx) => {
                items.push({
                  id: `formula-${unit.id}-${lesson.id}-${sIdx}-${fIdx}`,
                  kind: 'formula',
                  title: fc.label,
                  subtitle: `${fc.example}${fc.result ? ` → ${fc.result}` : ''}`,
                  formula: fc.formula,
                  context: `${exam.name} · ${unit.unitNumber} · ${lesson.label}`,
                  searchText: `${fc.label} ${fc.formula} ${fc.example} ${fc.result ?? ''} ${fc.note ?? ''} ${sec.heading}`.toLowerCase(),
                  onSelect: () =>
                    onSelectExamTarget({
                      mode: exam.id,
                      paperId: paper.id,
                      unitId: unit.id,
                      lessonId: lesson.id,
                    }),
                });
              });
            });
          }

          // Overview notes & formulas not nested under a numbered lesson
          parsed.overviewNotes.forEach((sec, sIdx) => {
            items.push({
              id: `onote-${unit.id}-${sIdx}`,
              kind: 'note',
              title: sec.heading,
              subtitle: sec.content.slice(0, 120),
              context: `${exam.name} · ${unit.unitNumber}`,
              searchText: `${sec.heading} ${sec.content} ${(sec.keyPoints ?? []).join(' ')}`.toLowerCase(),
              onSelect: () =>
                onSelectExamTarget({
                  mode: exam.id,
                  paperId: paper.id,
                  unitId: unit.id,
                }),
            });

            sec.formulas?.forEach((fc, fIdx) => {
              items.push({
                id: `oformula-${unit.id}-${sIdx}-${fIdx}`,
                kind: 'formula',
                title: fc.label,
                subtitle: `${fc.example}${fc.result ? ` → ${fc.result}` : ''}`,
                formula: fc.formula,
                context: `${exam.name} · ${unit.unitNumber}`,
                searchText: `${fc.label} ${fc.formula} ${fc.example} ${fc.result ?? ''} ${fc.note ?? ''} ${sec.heading}`.toLowerCase(),
                onSelect: () =>
                  onSelectExamTarget({
                    mode: exam.id,
                    paperId: paper.id,
                    unitId: unit.id,
                  }),
              });
            });
          });
        }
      }
    }

    return items;
  }, [exams, onSelectExamTarget, onSelectTopic, subjectById, topics]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    const terms = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];

    const filtered = index.filter((item) => {
      if (kindFilter !== 'all' && item.kind !== kindFilter) return false;
      if (terms.length === 0) return true;
      return terms.every((t) => item.searchText.includes(t));
    });

    // Prioritize exact title matches when searching
    if (trimmed) {
      filtered.sort((a, b) => {
        const aTitle = a.title.toLowerCase().includes(trimmed) ? 0 : 1;
        const bTitle = b.title.toLowerCase().includes(trimmed) ? 0 : 1;
        if (aTitle !== bTitle) return aTitle - bTitle;
        const priority = { formula: 0, lesson: 1, topic: 2, unit: 3, note: 4 };
        return priority[a.kind] - priority[b.kind];
      });
    } else {
      // Show a helpful curated mix on empty query
      const priority = { formula: 0, lesson: 1, topic: 2, unit: 3, note: 4 };
      filtered.sort((a, b) => priority[a.kind] - priority[b.kind]);
    }

    return filtered.slice(0, 30);
  }, [index, kindFilter, query]);

  useEffect(() => {
    if (!open) return;
    setActiveIndex(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, kindFilter]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => Math.min(prev + 1, Math.max(results.length - 1, 0)));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        results[activeIndex].onSelect();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, onClose, open, results]);

  if (!open) return null;

  const filterChips: { id: ResultKind; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'formula', label: 'Formulas' },
    { id: 'lesson', label: 'Lessons' },
    { id: 'topic', label: 'CS Topics' },
    { id: 'note', label: 'Notes' },
    { id: 'unit', label: 'Exam Units' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 backdrop-blur-xs p-3 sm:p-6 pt-[8vh] sm:pt-[10vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Search study notes, formulas, and lessons"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[78vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search formulas, lessons, CS topics, syllogisms, time & work..."
            className="flex-1 bg-transparent text-sm sm:text-[15px] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-medium text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-slate-200 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Filter Strip */}
        <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-slate-100 dark:border-slate-800/80 overflow-x-auto no-scrollbar">
          {filterChips.map((chip) => {
            const active = kindFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setKindFilter(chip.id)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-blue-600'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
          <span className="ml-auto text-[11px] font-mono text-slate-400 tabular-nums whitespace-nowrap shrink-0 pl-2">
            {results.length} found
          </span>
        </div>

        {/* Results */}
        <ul className="overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80 flex-1">
          {results.map((item, idx) => {
            const meta = KIND_META[item.kind];
            const isSelected = idx === activeIndex;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    item.onSelect();
                    onClose();
                  }}
                  className={`w-full px-4 py-3 text-left flex items-start justify-between gap-3 transition-colors ${
                    isSelected
                      ? 'bg-blue-50/90 dark:bg-blue-950/45'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <NoteBadge accent={meta.accent} icon={meta.Icon}>
                        {meta.label}
                      </NoteBadge>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {item.context}
                      </span>
                    </div>
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-white leading-snug">
                      {item.title}
                    </p>
                    {item.formula && (
                      <p className="font-math italic text-[13.5px] font-semibold text-blue-900 dark:text-blue-200 bg-blue-50/80 dark:bg-blue-950/50 border border-blue-200/70 dark:border-blue-900/60 rounded-md px-2 py-0.5 inline-block max-w-full truncate">
                        {item.formula}
                      </p>
                    )}
                    <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 mt-1 transition-transform ${
                      isSelected
                        ? 'text-blue-600 dark:text-blue-400 translate-x-0.5'
                        : 'text-slate-300 dark:text-slate-600'
                    }`}
                  />
                </button>
              </li>
            );
          })}

          {results.length === 0 && (
            <li className="px-6 py-12 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                No matches for &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Try searching for &ldquo;ratio&rdquo;, &ldquo;speed&rdquo;, &ldquo;syllogism&rdquo;, &ldquo;TCP&rdquo;, or &ldquo;Dijkstra&rdquo;.
              </p>
            </li>
          )}
        </ul>

        {/* Keyboard Footer */}
        <div className="hidden sm:flex items-center justify-between px-4 py-2 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 font-mono">
          <span>↑↓ Navigate · Enter Open · Esc Close</span>
          <span>{index.length} indexed items</span>
        </div>
      </div>
    </div>
  );
}
