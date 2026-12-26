import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Compass,
  Download,
  ExternalLink,
  FileArchive,
  FileText,
  HelpCircle,
  Layers,
  Play,
  Printer,
  RotateCcw,
  Sigma,
  Youtube,
} from 'lucide-react';
import type {
  BootstrapData,
  ExamHub,
  ExamQuestion,
  ProgressState,
  PyqPaper,
} from '../types/esphere';
import {
  examPaperPackToMarkdown,
  examUnitToMarkdown,
  triggerMarkdownDownload,
} from '../utils/markdown';
import { buildSafeEmbedUrl, buildSafeWatchUrl } from '../utils/youtube';
import { parseUnitLessons, stripLessonPrefix } from '../utils/lessonParser';
import { PyqHubSection } from './PyqHubSection';
import { DetailedNotesDeck, NoteBadge, ShortNoteList } from './StudyNotesRenderer';

export type HubMode = 'ugc-net' | 'gate-cs' | 'pyqs';
type UnitStudyTab = 'short' | 'detailed' | 'practice';

export interface ExamLaunchTarget {
  mode?: HubMode;
  paperId?: string;
  unitId?: string;
  lessonId?: string;
  nonce?: number;
}

const QUIZ_STORAGE_KEY = 'esphere:quiz-answers-v1';

function readStoredAnswers(): Record<string, number> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(QUIZ_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, number>;
    }
  } catch {
    // ignore storage errors
  }
  return {};
}

interface ExamHubsViewProps {
  exams: ExamHub[];
  pyqs: PyqPaper[];
  progress: ProgressState;
  curatorToken: string | null;
  launchTarget?: ExamLaunchTarget | null;
  onToggleProgress: (kind: keyof ProgressState, id: string) => void;
  onDataUpdated: (data: BootstrapData) => void;
}

export function ExamHubsView({
  exams,
  pyqs,
  progress,
  curatorToken,
  launchTarget,
  onToggleProgress,
  onDataUpdated,
}: ExamHubsViewProps) {
  const initialSelection = useMemo(() => {
    if (launchTarget?.mode === 'pyqs') {
      const firstExam = exams[0];
      const firstPaper = firstExam?.papers[0];
      return {
        mode: 'pyqs' as HubMode,
        paperId: firstPaper?.id ?? '',
        unitId: firstPaper?.units[0]?.id ?? '',
      };
    }

    if (launchTarget?.unitId) {
      for (const exam of exams) {
        for (const paper of exam.papers) {
          if (paper.units.some((u) => u.id === launchTarget.unitId)) {
            return { mode: exam.id as HubMode, paperId: paper.id, unitId: launchTarget.unitId };
          }
        }
      }
    }

    const targetExam =
      (launchTarget?.mode ? exams.find((e) => e.id === launchTarget.mode) : undefined) ?? exams[0];
    const targetPaper =
      (launchTarget?.paperId
        ? targetExam?.papers.find((p) => p.id === launchTarget.paperId)
        : undefined) ?? targetExam?.papers[0];
    const targetUnit = targetPaper?.units[0];

    return {
      mode: (targetExam?.id ?? 'ugc-net') as HubMode,
      paperId: targetPaper?.id ?? '',
      unitId: targetUnit?.id ?? '',
    };
  }, [exams, launchTarget]);

  const [hubMode, setHubMode] = useState<HubMode>(initialSelection.mode);
  const [selectedPaperId, setSelectedPaperId] = useState<string>(initialSelection.paperId);
  const [selectedUnitId, setSelectedUnitId] = useState<string>(initialSelection.unitId);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(
    launchTarget?.lessonId ?? null
  );
  const [expandedUnits, setExpandedUnits] = useState<Record<string, boolean>>(() =>
    initialSelection.unitId ? { [initialSelection.unitId]: true } : {}
  );
  const [unitTab, setUnitTab] = useState<UnitStudyTab>('short');
  const [showEmbed, setShowEmbed] = useState<boolean>(true);
  const [usePrivacyEmbed, setUsePrivacyEmbed] = useState<boolean>(false);
  const [mobileUnitPickerOpen, setMobileUnitPickerOpen] = useState<boolean>(false);
  const [answers, setAnswers] = useState<Record<string, number>>(() => readStoredAnswers());
  const [quizFilterMode, setQuizFilterMode] = useState<'all' | 'missed'>('all');
  const [bannerError, setBannerError] = useState<boolean>(false);

  const persistAnswers = (updater: (prev: Record<string, number>) => Record<string, number>) => {
    setAnswers((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const activeExam =
    exams.find((e) => e.id === (hubMode === 'pyqs' ? 'ugc-net' : hubMode)) ?? exams[0];
  const activePaper =
    activeExam?.papers.find((p) => p.id === selectedPaperId) ?? activeExam?.papers[0];
  const activeUnit =
    activePaper?.units.find((u) => u.id === selectedUnitId) ?? activePaper?.units[0];

  const parsedByUnit = useMemo(() => {
    const map = new Map<string, ReturnType<typeof parseUnitLessons>>();
    if (!activePaper) return map;
    for (const unit of activePaper.units) {
      map.set(unit.id, parseUnitLessons(unit));
    }
    return map;
  }, [activePaper]);

  const handleSelectMode = (nextMode: HubMode) => {
    setHubMode(nextMode);
    setMobileUnitPickerOpen(false);
    if (nextMode === 'pyqs') return;
    const found = exams.find((e) => e.id === nextMode);
    if (!found) return;
    const firstPaper = found.papers[0];
    const firstUnitId = firstPaper?.units[0]?.id ?? '';
    setSelectedPaperId(firstPaper?.id ?? '');
    setSelectedUnitId(firstUnitId);
    setSelectedLessonId(null);
    if (firstUnitId) {
      setExpandedUnits((prev) => ({ ...prev, [firstUnitId]: true }));
    }
  };

  const handleSelectPaper = (paperId: string) => {
    const paper = activeExam?.papers.find((p) => p.id === paperId);
    if (!paper) return;
    const firstUnitId = paper.units[0]?.id ?? '';
    setSelectedPaperId(paper.id);
    setSelectedUnitId(firstUnitId);
    setSelectedLessonId(null);
    setMobileUnitPickerOpen(false);
    if (firstUnitId) {
      setExpandedUnits((prev) => ({ ...prev, [firstUnitId]: true }));
    }
  };

  const handleToggleUnitAccordion = (unitId: string) => {
    const isSameUnit = unitId === selectedUnitId;
    setExpandedUnits((prev) => {
      const currentlyOpen = prev[unitId] ?? isSameUnit;
      return { ...prev, [unitId]: !currentlyOpen };
    });
    if (!isSameUnit) {
      setSelectedUnitId(unitId);
      setSelectedLessonId(null);
    }
  };

  const handleSelectUnitOverview = (unitId: string) => {
    setSelectedUnitId(unitId);
    setSelectedLessonId(null);
    setExpandedUnits((prev) => ({ ...prev, [unitId]: true }));
    setMobileUnitPickerOpen(false);
  };

  const handleSelectLesson = (unitId: string, lessonId: string) => {
    setSelectedUnitId(unitId);
    setSelectedLessonId(lessonId);
    setExpandedUnits((prev) => ({ ...prev, [unitId]: true }));
    setMobileUnitPickerOpen(false);
  };

  const handleResetQuestions = (questions: ExamQuestion[]) => {
    setQuizFilterMode('all');
    persistAnswers((prev) => {
      const next = { ...prev };
      for (const q of questions) {
        delete next[q.id];
      }
      return next;
    });
  };

  const handleRetryWrong = (questions: ExamQuestion[]) => {
    setQuizFilterMode('all');
    persistAnswers((prev) => {
      const next = { ...prev };
      for (const q of questions) {
        if (prev[q.id] !== undefined && prev[q.id] !== q.correctIndex) {
          delete next[q.id];
        }
      }
      return next;
    });
  };

  if (!activeExam || !activePaper || !activeUnit) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-10 text-sm text-slate-500">
        No exam syllabi loaded.
      </div>
    );
  }

  const activeParsed = parsedByUnit.get(activeUnit.id) ?? {
    lessons: [],
    overviewNotes: activeUnit.detailedNotes ?? [],
    untaggedQuestions: activeUnit.selfCheck ?? [],
  };

  const activeLessonIndex = selectedLessonId
    ? activeParsed.lessons.findIndex((l) => l.id === selectedLessonId)
    : -1;
  const activeLesson =
    activeLessonIndex >= 0 ? activeParsed.lessons[activeLessonIndex] : null;
  const prevLesson =
    activeLessonIndex > 0 ? activeParsed.lessons[activeLessonIndex - 1] : null;
  const nextLesson =
    activeLessonIndex >= 0 && activeLessonIndex < activeParsed.lessons.length - 1
      ? activeParsed.lessons[activeLessonIndex + 1]
      : null;

  const completedInPaper = activePaper.units.filter((u) =>
    progress.completedUnits.includes(u.id)
  ).length;
  const paperPct = Math.round((completedInPaper / Math.max(activePaper.units.length, 1)) * 100);

  const safeEmbed = buildSafeEmbedUrl(activeUnit.video.videoId, {
    privacyEnhanced: usePrivacyEmbed,
  });
  const safeWatch = buildSafeWatchUrl(activeUnit.video.videoId) ?? activeUnit.video.youtubeUrl;
  const isCompleted = progress.completedUnits.includes(activeUnit.id);
  const isBookmarked = progress.bookmarkedUnits.includes(activeUnit.id);

  const renderVideoCard = (compactLabel?: string) => (
    <div
      id="lesson-video"
      className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xs scroll-mt-24"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {compactLabel ?? 'Latest Curated Lecture'} · {activeUnit.video.channel} ·{' '}
            {activeUnit.video.duration}
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5 leading-snug">
            {activeUnit.video.title}
          </h3>
        </div>
        <div className="flex items-center gap-2 no-print">
          <button
            type="button"
            onClick={() => setShowEmbed((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{showEmbed ? 'Hide Player' : 'Play Video'}</span>
          </button>
          <a
            href={safeWatch}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>YouTube</span>
          </a>
        </div>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
        {activeUnit.video.rationale}
      </p>

      {showEmbed && safeEmbed && (
        <div className="space-y-2">
          <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950">
            <iframe
              key={`${activeUnit.video.videoId}-${usePrivacyEmbed ? 'nc' : 'std'}`}
              src={safeEmbed}
              title={activeUnit.video.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <button
              type="button"
              onClick={() => setUsePrivacyEmbed((prev) => !prev)}
              className="font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
            >
              {usePrivacyEmbed
                ? 'Use Standard YouTube Player'
                : 'Try Privacy-Enhanced Player'}
            </button>
            <a
              href={safeWatch}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-400"
            >
              <span>Open directly on YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </div>
  );

  const renderQuizCard = (
    questions: ExamQuestion[],
    heading: string,
    subtitle: string,
    stripPrefix = false
  ) => {
    const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
    const correctCount = questions.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    const wrongQuestions = questions.filter(
      (q) => answers[q.id] !== undefined && answers[q.id] !== q.correctIndex
    );
    const wrongCount = wrongQuestions.length;
    const accuracyPct =
      answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : null;
    const effectiveFilter = quizFilterMode === 'missed' && wrongCount > 0 ? 'missed' : 'all';
    const visibleQuestions = effectiveFilter === 'missed' ? wrongQuestions : questions;

    return (
      <div
        id="lesson-quiz"
        className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs scroll-mt-24"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <NoteBadge accent="violet" icon={HelpCircle}>
                Practice Quiz
              </NoteBadge>
              {accuracyPct !== null && (
                <NoteBadge
                  accent={
                    accuracyPct >= 80
                      ? 'emerald'
                      : accuracyPct >= 60
                        ? 'amber'
                        : 'rose'
                  }
                >
                  {accuracyPct >= 80
                    ? `Strong · ${accuracyPct}%`
                    : accuracyPct >= 60
                      ? `Review · ${accuracyPct}%`
                      : `Weak Spot · ${accuracyPct}%`}
                </NoteBadge>
              )}
            </div>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              {heading}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {subtitle} Progress is saved automatically in your browser.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs shrink-0">
            <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
              Score:{' '}
              <strong className="text-emerald-700 dark:text-emerald-400">
                {correctCount}/{questions.length}
              </strong>{' '}
              <span className="text-slate-400">({answeredCount} done)</span>
            </span>
            {wrongCount > 0 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setQuizFilterMode((curr) => (curr === 'missed' ? 'all' : 'missed'))
                  }
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap no-print ${
                    effectiveFilter === 'missed'
                      ? 'bg-rose-600 border-rose-600 text-white'
                      : 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300'
                  }`}
                >
                  <span>
                    {effectiveFilter === 'missed'
                      ? 'Show All'
                      : `Missed Only (${wrongCount})`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRetryWrong(questions)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300 font-semibold whitespace-nowrap no-print"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Retry Wrong ({wrongCount})</span>
                </button>
              </>
            )}
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => handleResetQuestions(questions)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap no-print"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {questions.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Practice questions for this lesson will appear here once added.
          </p>
        ) : (
          <div className="space-y-5">
            {visibleQuestions.map((q) => {
              const qIdx = questions.indexOf(q);
              const picked = answers[q.id];
              const answered = picked !== undefined;
              const isCorrect = picked === q.correctIndex;
              const displayPrompt = stripPrefix ? stripLessonPrefix(q.prompt) : q.prompt;
              return (
                <div
                  key={q.id}
                  className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800 first:border-t-0 first:pt-0"
                >
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                    <span className="font-mono text-xs text-blue-700 dark:text-blue-400 mr-2 tabular-nums">
                      Q{qIdx + 1}.
                    </span>
                    {displayPrompt}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const chosen = picked === optIdx;
                      const correctChoice = answered && optIdx === q.correctIndex;
                      const wrongChoice = answered && chosen && !isCorrect;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            persistAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                          className={`px-3.5 py-2.5 text-left text-[13px] rounded-xl border transition-colors ${
                            correctChoice
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-950 dark:bg-emerald-950/50 dark:border-emerald-600 dark:text-emerald-200 font-semibold'
                              : wrongChoice
                                ? 'bg-rose-50 border-rose-500 text-rose-950 dark:bg-rose-950/50 dark:border-rose-600 dark:text-rose-200'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-400 dark:bg-slate-800/70 dark:border-slate-700 dark:text-slate-200'
                          }`}
                        >
                          <span className="font-mono font-semibold mr-2">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div
                      className={`p-3.5 rounded-xl border text-[12.5px] leading-relaxed space-y-1.5 ${
                        isCorrect
                          ? 'bg-emerald-50/90 border-emerald-200 border-l-4 border-l-emerald-600 text-emerald-950 dark:bg-emerald-950/40 dark:border-emerald-900/60 dark:border-l-emerald-400 dark:text-emerald-100'
                          : 'bg-amber-50/90 border-amber-200 border-l-4 border-l-amber-500 text-amber-950 dark:bg-amber-950/40 dark:border-amber-900/60 dark:border-l-amber-400 dark:text-amber-100'
                      }`}
                    >
                      <NoteBadge accent={isCorrect ? 'emerald' : 'amber'} icon={isCorrect ? CheckCircle2 : Compass}>
                        {isCorrect ? 'Correct Answer' : 'Explanation'}
                      </NoteBadge>
                      <p className="font-math text-[13.5px]">{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  /* Expandable Accordion Unit & Nested Lesson Sidebar */
  const unitListContent = (
    <ul className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[62vh] lg:max-h-[70vh] overflow-y-auto pr-0.5">
      {activePaper.units.map((unit) => {
        const isCurrentUnit = unit.id === activeUnit.id;
        const isExpanded = expandedUnits[unit.id] ?? isCurrentUnit;
        const done = progress.completedUnits.includes(unit.id);
        const saved = progress.bookmarkedUnits.includes(unit.id);
        const parsed = parsedByUnit.get(unit.id);
        const lessonCount = parsed?.lessons.length ?? 0;
        const questionCount = unit.selfCheck?.length ?? 0;

        return (
          <li key={unit.id} className="py-1 first:pt-0 last:pb-0">
            <button
              type="button"
              aria-expanded={isExpanded}
              onClick={() => handleToggleUnitAccordion(unit.id)}
              className={`w-full py-2.5 px-3 rounded-xl text-left flex items-start justify-between gap-2 transition-colors ${
                isCurrentUnit && !selectedLessonId
                  ? 'bg-slate-900 text-white dark:bg-blue-600 shadow-xs'
                  : isCurrentUnit
                    ? 'bg-blue-50/80 text-slate-900 dark:bg-blue-950/40 dark:text-white'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200'
              }`}
            >
              <div className="flex items-start gap-2 min-w-0">
                <span className="pt-1 shrink-0 opacity-75">
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5" />
                  )}
                </span>
                <div className="min-w-0">
                  <div
                    className={`text-[11px] font-mono tabular-nums ${
                      isCurrentUnit && !selectedLessonId
                        ? 'text-blue-200'
                        : 'text-blue-700 dark:text-blue-400'
                    }`}
                  >
                    {unit.unitNumber} · {unit.weightageHint}
                  </div>
                  <div className="text-xs font-semibold mt-0.5 leading-snug">
                    {unit.title}
                  </div>
                  {(lessonCount > 0 || questionCount > 0) && (
                    <div
                      className={`text-[11px] mt-0.5 tabular-nums ${
                        isCurrentUnit && !selectedLessonId
                          ? 'text-slate-300'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {[
                        lessonCount > 0
                          ? `${lessonCount} ${lessonCount === 1 ? 'lesson' : 'lessons'}`
                          : null,
                        questionCount > 0 ? `${questionCount} Qs` : null,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </div>
                  )}
                </div>
              </div>
              <span className="flex items-center gap-1 pt-0.5 shrink-0">
                {saved && (
                  <Bookmark
                    className={`w-3.5 h-3.5 fill-current ${
                      isCurrentUnit && !selectedLessonId
                        ? 'text-amber-200'
                        : 'text-amber-500'
                    }`}
                  />
                )}
                {done && (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${
                      isCurrentUnit && !selectedLessonId
                        ? 'text-emerald-300'
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  />
                )}
              </span>
            </button>

            {/* Expanded Nested Lessons Inside This Unit */}
            {isExpanded && (
              <div className="mt-1 ml-5 pl-2.5 space-y-1 pb-1.5 border-l border-slate-200 dark:border-slate-700/80">
                <button
                  type="button"
                  onClick={() => handleSelectUnitOverview(unit.id)}
                  className={`w-full px-2.5 py-1.5 rounded-lg text-left text-[11.5px] font-medium flex items-center justify-between gap-2 transition-colors ${
                    isCurrentUnit && !selectedLessonId
                      ? 'bg-slate-200/80 text-slate-900 dark:bg-slate-800 dark:text-white font-semibold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
                  }`}
                >
                  <span className="truncate">Overview, Syllabus &amp; Short Notes</span>
                  <span className="text-[10.5px] font-mono text-slate-400 tabular-nums shrink-0">
                    All
                  </span>
                </button>

                {parsed?.lessons.map((lesson) => {
                  const lessonActive =
                    isCurrentUnit && selectedLessonId === lesson.id;
                  const lDone = lesson.questions.filter(
                    (q) => answers[q.id] !== undefined
                  ).length;
                  const lCorrect = lesson.questions.filter(
                    (q) => answers[q.id] === q.correctIndex
                  ).length;
                  const lPct =
                    lDone > 0 ? Math.round((lCorrect / lDone) * 100) : null;
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => handleSelectLesson(unit.id, lesson.id)}
                      className={`w-full px-2.5 py-2 rounded-lg text-left transition-colors ${
                        lessonActive
                          ? 'bg-slate-900 text-white dark:bg-blue-600 shadow-xs'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-semibold leading-snug truncate">
                          {lesson.label}
                        </span>
                        <span
                          className={`text-[10px] font-mono font-semibold tabular-nums shrink-0 px-1.5 py-0.5 rounded ${
                            lPct === null
                              ? lessonActive
                                ? 'text-blue-200'
                                : 'text-slate-400 dark:text-slate-500'
                              : lPct >= 80
                                ? lessonActive
                                  ? 'bg-emerald-500/30 text-emerald-100'
                                  : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                                : lPct >= 60
                                  ? lessonActive
                                    ? 'bg-amber-500/30 text-amber-100'
                                    : 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                                  : lessonActive
                                    ? 'bg-rose-500/30 text-rose-100'
                                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300'
                          }`}
                        >
                          {lPct !== null
                            ? `${lCorrect}/${lesson.questions.length}`
                            : `${lesson.questions.length} Qs`}
                        </span>
                      </div>
                      <div
                        className={`text-[11px] leading-snug truncate mt-0.5 ${
                          lessonActive
                            ? 'text-slate-200'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {lesson.subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-5 sm:space-y-6">
      {/* Exam Hub Banner with Scrim */}
      <section className="relative rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800 bg-slate-950 text-white shadow-xs no-print">
        {!bannerError && (
          <img
            src="/src/assets/images/esphere_exam_hub_1795688654008.jpg"
            alt="Academic computer science exam blueprint showing discrete graphs, Venn diagrams, and automata"
            referrerPolicy="no-referrer"
            onError={() => setBannerError(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
        )}
        <div className="relative bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-slate-950/55 p-5 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <div className="text-xs font-mono text-blue-300">
              {hubMode === 'pyqs'
                ? 'Community Question Paper Archive · Open Student Uploads'
                : `${activeExam.authority} · Units, Lessons, Latest Videos & Practice MCQs`}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight [text-wrap:balance]">
              {hubMode === 'pyqs' ? 'Previous Year Question Papers (PYQs)' : activeExam.fullName}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {hubMode === 'pyqs'
                ? 'Download past NTA UGC NET and GATE CS papers sorted by exam year and month, or upload new papers directly to help fellow students.'
                : activeExam.description}
            </p>
            {hubMode !== 'pyqs' && (
              <p className="text-[11px] sm:text-xs font-mono text-slate-400">
                {activeExam.patternSummary}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <div className="flex items-center p-1 rounded-xl bg-slate-900/90 border border-slate-700 overflow-x-auto no-scrollbar">
              {exams.map((exam) => (
                <button
                  key={exam.id}
                  type="button"
                  onClick={() => handleSelectMode(exam.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    hubMode === exam.id
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {exam.name}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleSelectMode('pyqs')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  hubMode === 'pyqs'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <FileArchive className="w-3.5 h-3.5" />
                <span>PYQs ({pyqs.length})</span>
              </button>
            </div>

            {hubMode !== 'pyqs' && (
              <button
                type="button"
                onClick={() =>
                  triggerMarkdownDownload(
                    `${activeExam.id}-${activePaper.id}-pack.md`,
                    examPaperPackToMarkdown(activePaper)
                  )
                }
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-white text-slate-900 hover:bg-slate-100 transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Download Full Pack (.md)</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {hubMode === 'pyqs' ? (
        <PyqHubSection
          pyqs={pyqs}
          curatorToken={curatorToken}
          onDataUpdated={onDataUpdated}
        />
      ) : (
        <>
          {/* Paper Selector Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print">
            <div className="flex items-center gap-1.5 p-1 bg-slate-200/60 dark:bg-slate-800/80 rounded-xl overflow-x-auto no-scrollbar">
              {activeExam.papers.map((paper) => (
                <button
                  key={paper.id}
                  type="button"
                  onClick={() => handleSelectPaper(paper.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    paper.id === activePaper.id
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {paper.name}
                </button>
              ))}
            </div>

            <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300 shrink-0">
              Paper Progress:{' '}
              <strong>
                {completedInPaper}/{activePaper.units.length}
              </strong>{' '}
              units ({paperPct}%)
            </div>
          </div>

          {/* Mobile / Tablet Collapsible Unit & Lesson Picker (< lg) */}
          <div className="lg:hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-3.5 shadow-xs space-y-3 no-print">
            <button
              type="button"
              onClick={() => setMobileUnitPickerOpen((prev) => !prev)}
              aria-expanded={mobileUnitPickerOpen}
              className="w-full flex items-center justify-between gap-3 text-left"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-blue-700 dark:text-blue-400">
                  {activeLesson
                    ? `${activeUnit.unitNumber} · ${activeLesson.label}`
                    : `Open Units & Lessons · ${activeUnit.unitNumber} of ${activePaper.units.length}`}
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white truncate mt-0.5">
                  {activeLesson ? activeLesson.subtitle : activeUnit.title}
                </div>
              </div>
              <span className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                {mobileUnitPickerOpen ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </span>
            </button>

            {mobileUnitPickerOpen && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                {unitListContent}
              </div>
            )}
          </div>

          {/* Main Split: Expandable Unit & Lesson Sidebar + Study Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-22 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 space-y-3 shadow-xs no-print">
              <div className="px-1">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  {activePaper.code}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Expand any unit to open its lessons, video, notes, and practice quiz.
                </p>
              </div>
              {unitListContent}
            </aside>

            <article className="lg:col-span-8 space-y-5 sm:space-y-6 print-sheet min-w-0">
              {/* Unit / Lesson Header & Actions */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 sm:p-6 space-y-4 shadow-xs">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">
                    {activeExam.name}
                  </span>
                  <span aria-hidden="true">/</span>
                  <button
                    type="button"
                    onClick={() => handleSelectUnitOverview(activeUnit.id)}
                    className="hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    {activeUnit.unitNumber}
                  </button>
                  {activeLesson && (
                    <>
                      <span aria-hidden="true">/</span>
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {activeLesson.label}
                      </span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeUnit.weightageHint}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
                      {activeLesson
                        ? `${activeLesson.label}: ${activeLesson.subtitle}`
                        : activeUnit.title}
                    </h2>
                    {activeLesson && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {activeUnit.title} · {activeLesson.notes.length} note{' '}
                        {activeLesson.notes.length === 1 ? 'section' : 'sections'}
                        {activeLesson.formulaCount > 0
                          ? ` · ${activeLesson.formulaCount} formula cards`
                          : ''}
                        {` · ${activeLesson.questions.length} practice MCQs`}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
                    <a
                      href={safeWatch}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors whitespace-nowrap"
                    >
                      <Youtube className="w-4 h-4" />
                      <span>Watch Video</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onToggleProgress('completedUnits', activeUnit.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap ${
                        isCompleted
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleProgress('bookmarkedUnits', activeUnit.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl border transition-colors whitespace-nowrap ${
                        isBookmarked
                          ? 'bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950/50 dark:border-blue-800 dark:text-blue-300'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                      <span>{isBookmarked ? 'Saved' : 'Save'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        triggerMarkdownDownload(
                          `${activeUnit.id}-${activeUnit.title}.md`,
                          examUnitToMarkdown(activeUnit, activePaper.name)
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                    >
                      <Download className="w-4 h-4" />
                      <span>Unit .md</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Print</span>
                    </button>
                  </div>
                </div>

                {!activeLesson && (
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeUnit.tutorialSummary}
                  </p>
                )}

                {/* Navigation Strip: either Lesson Jump Anchors OR Unit Overview Tabs */}
                {activeLesson ? (
                  <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 no-print">
                    <div className="flex items-center gap-3 text-xs font-medium">
                      <a
                        href="#lesson-video"
                        className="inline-flex items-center gap-1.5 text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400 whitespace-nowrap"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Video</span>
                      </a>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                      <a
                        href="#lesson-notes"
                        className="inline-flex items-center gap-1.5 text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400 whitespace-nowrap"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Notes &amp; Formulas</span>
                      </a>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                      <a
                        href="#lesson-quiz"
                        className="inline-flex items-center gap-1.5 text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400 whitespace-nowrap"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>Practice Quiz ({activeLesson.questions.length})</span>
                      </a>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={!prevLesson}
                        onClick={() =>
                          prevLesson && handleSelectLesson(activeUnit.id, prevLesson.id)
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>{prevLesson ? prevLesson.label : 'Prev'}</span>
                      </button>
                      <button
                        type="button"
                        disabled={!nextLesson}
                        onClick={() =>
                          nextLesson && handleSelectLesson(activeUnit.id, nextLesson.id)
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-slate-900 text-white dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                      >
                        <span>{nextLesson ? nextLesson.label : 'Next'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    role="tablist"
                    aria-label="Exam unit study tabs"
                    className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 no-print"
                  >
                    {(
                      [
                        ['short', 'Short Notes & Syllabus', FileText],
                        [
                          'detailed',
                          `All Study Notes (${activeUnit.detailedNotes?.length ?? 0})`,
                          BookOpen,
                        ],
                        [
                          'practice',
                          `Video & Full Quiz (${activeUnit.selfCheck.length})`,
                          HelpCircle,
                        ],
                      ] as const
                    ).map(([id, label, Icon]) => {
                      const active = unitTab === id;
                      return (
                        <button
                          key={id}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => setUnitTab(id)}
                          className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-slate-900 text-white dark:bg-blue-600 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* UNIFIED LESSON VIEW (Video + Attractive Notes & Formulas + Practice Quiz) */}
              {activeLesson ? (
                <div className="space-y-5 sm:space-y-6">
                  {renderVideoCard(`${activeUnit.unitNumber} · Latest Topic Video`)}

                  <div id="lesson-notes" className="scroll-mt-24">
                    <DetailedNotesDeck
                      sections={activeLesson.notes}
                      title={`${activeLesson.label}: ${activeLesson.subtitle}`}
                    />
                  </div>

                  {renderQuizCard(
                    activeLesson.questions,
                    `${activeLesson.label} Practice MCQs`,
                    'Select an option to check your answer immediately with a step-by-step explanation.',
                    true
                  )}

                  {/* Footer Lesson Switcher */}
                  {(prevLesson || nextLesson) && (
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 no-print">
                      {prevLesson ? (
                        <button
                          type="button"
                          onClick={() => handleSelectLesson(activeUnit.id, prevLesson.id)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>
                            {prevLesson.label}: {prevLesson.subtitle}
                          </span>
                        </button>
                      ) : (
                        <span />
                      )}
                      {nextLesson && (
                        <button
                          type="button"
                          onClick={() => handleSelectLesson(activeUnit.id, nextLesson.id)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-slate-900 text-white dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500"
                        >
                          <span>
                            Next — {nextLesson.label}: {nextLesson.subtitle}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {/* UNIT OVERVIEW — TAB 1: Short Notes, Lesson Directory & Syllabus */}
                  {unitTab === 'short' && (
                    <div className="space-y-5 sm:space-y-6">
                      {/* Quick Lesson Launcher Cards inside Unit Overview */}
                      {activeParsed.lessons.length > 0 && (
                        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 border-l-4 border-l-blue-600 dark:border-l-blue-400 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xs no-print">
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100 dark:border-slate-800">
                            <div className="space-y-1">
                              <NoteBadge accent="blue" icon={Layers}>
                                Lesson Modules
                              </NoteBadge>
                              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                                Lessons Inside {activeUnit.unitNumber}
                              </h3>
                            </div>
                            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                              {activeParsed.lessons.length} lessons · video, notes &amp; quiz
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {activeParsed.lessons.map((lesson, lIdx) => {
                              const accentCycle = ['blue', 'teal', 'violet', 'emerald', 'amber'] as const;
                              const cardAccent = accentCycle[lIdx % accentCycle.length];
                              const stripeClass =
                                cardAccent === 'teal'
                                  ? 'border-l-teal-600 dark:border-l-teal-400'
                                  : cardAccent === 'violet'
                                    ? 'border-l-violet-600 dark:border-l-violet-400'
                                    : cardAccent === 'emerald'
                                      ? 'border-l-emerald-600 dark:border-l-emerald-400'
                                      : cardAccent === 'amber'
                                        ? 'border-l-amber-500 dark:border-l-amber-400'
                                        : 'border-l-blue-600 dark:border-l-blue-400';
                              const lDone = lesson.questions.filter(
                                (q) => answers[q.id] !== undefined
                              ).length;
                              const lCorrect = lesson.questions.filter(
                                (q) => answers[q.id] === q.correctIndex
                              ).length;
                              const lPct =
                                lDone > 0 ? Math.round((lCorrect / lDone) * 100) : null;
                              return (
                                <button
                                  key={lesson.id}
                                  type="button"
                                  onClick={() => handleSelectLesson(activeUnit.id, lesson.id)}
                                  className={`group p-4 rounded-xl border border-slate-200 dark:border-slate-800 border-l-4 ${stripeClass} bg-slate-50/75 dark:bg-slate-950/60 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-xs text-left transition-all flex flex-col justify-between gap-2.5`}
                                >
                                  <div className="space-y-1.5">
                                    <div className="flex items-center justify-between gap-2">
                                      <NoteBadge accent={cardAccent}>{lesson.label}</NoteBadge>
                                      {lPct !== null ? (
                                        <NoteBadge
                                          accent={
                                            lPct >= 80
                                              ? 'emerald'
                                              : lPct >= 60
                                                ? 'amber'
                                                : 'rose'
                                          }
                                        >
                                          {lCorrect}/{lesson.questions.length} ({lPct}%)
                                        </NoteBadge>
                                      ) : (
                                        <span className="font-mono text-[10.5px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                                          {lesson.questions.length} Qs
                                        </span>
                                      )}
                                    </div>
                                    <div className="font-display text-sm font-bold text-slate-900 dark:text-white leading-snug group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                                      {lesson.subtitle}
                                    </div>
                                  </div>
                                  <div className="text-[11.5px] text-slate-500 dark:text-slate-400 tabular-nums flex items-center justify-between gap-2">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <span>
                                        {lesson.notes.length}{' '}
                                        {lesson.notes.length === 1 ? 'section' : 'sections'}
                                      </span>
                                      {lesson.formulaCount > 0 && (
                                        <NoteBadge accent="emerald" icon={Sigma}>
                                          {lesson.formulaCount} formulas
                                        </NoteBadge>
                                      )}
                                    </div>
                                    <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 transition-transform shrink-0" />
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 border-l-4 border-l-violet-600 dark:border-l-violet-400 rounded-2xl p-5 sm:p-6 space-y-3.5 shadow-xs">
                        <div className="space-y-1">
                          <NoteBadge accent="violet" icon={FileText}>
                            Official Syllabus
                          </NoteBadge>
                          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                            Official Syllabus Breakdown
                          </h3>
                        </div>
                        <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                          {activeUnit.syllabusTopics.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                              <span className="font-mono text-[10.5px] font-bold px-1.5 py-0.5 rounded bg-violet-100 text-violet-800 dark:bg-violet-900/60 dark:text-violet-200 mt-0.5 tabular-nums shrink-0">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 border-l-4 border-l-teal-600 dark:border-l-teal-400 rounded-2xl p-5 sm:p-6 space-y-3.5 shadow-xs">
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100 dark:border-slate-800">
                            <div className="space-y-1">
                              <NoteBadge accent="teal" icon={BookOpen}>
                                Quick Revision
                              </NoteBadge>
                              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                                Short Revision Notes
                              </h3>
                            </div>
                            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                              {activeUnit.shortNotes.length} notes
                            </span>
                          </div>
                          <ShortNoteList notes={activeUnit.shortNotes} tone="default" />
                        </div>

                        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 border-l-4 border-l-blue-600 dark:border-l-blue-400 rounded-2xl p-5 sm:p-6 space-y-3.5 shadow-xs">
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100 dark:border-slate-800">
                            <div className="space-y-1">
                              <NoteBadge accent="blue" icon={Sigma}>
                                Formulas &amp; Traps
                              </NoteBadge>
                              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                                High-Yield Exam Formulas &amp; Traps
                              </h3>
                            </div>
                            <span className="font-mono text-[11px] text-blue-700 dark:text-blue-400 font-medium tabular-nums">
                              {activeUnit.importantExamNotes.length} rules
                            </span>
                          </div>
                          <ShortNoteList notes={activeUnit.importantExamNotes} tone="formula" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* UNIT OVERVIEW — TAB 2: Detailed Study Notes */}
                  {unitTab === 'detailed' && (
                    <div>
                      {activeUnit.detailedNotes && activeUnit.detailedNotes.length > 0 ? (
                        <DetailedNotesDeck
                          sections={activeUnit.detailedNotes}
                          title={`${activeUnit.unitNumber}: ${activeUnit.title}`}
                          onCopyAllMarkdown={() =>
                            examUnitToMarkdown(activeUnit, activePaper.name)
                          }
                        />
                      ) : (
                        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 text-sm text-slate-500">
                          Detailed notes for this unit are being updated. Check Short Revision Notes or download the unit Markdown pack.
                        </div>
                      )}
                    </div>
                  )}

                  {/* UNIT OVERVIEW — TAB 3: Best Video & Self-Check Quiz */}
                  {unitTab === 'practice' && (
                    <div className="space-y-5 sm:space-y-6">
                      {renderVideoCard('Filtered Unit Lecture')}
                      {renderQuizCard(
                        activeUnit.selfCheck,
                        'Complete Unit Self-Check Practice',
                        'Select an option to verify your concept immediately with an explanation.'
                      )}
                    </div>
                  )}
                </>
              )}
            </article>
          </div>
        </>
      )}
    </div>
  );
}
