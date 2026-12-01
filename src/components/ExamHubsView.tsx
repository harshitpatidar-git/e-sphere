import { useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  FileArchive,
  FileText,
  HelpCircle,
  Play,
  Printer,
  Youtube,
} from 'lucide-react';
import type { BootstrapData, ExamHub, ProgressState, PyqPaper } from '../types/esphere';
import {
  examPaperPackToMarkdown,
  examUnitToMarkdown,
  triggerMarkdownDownload,
} from '../utils/markdown';
import { buildSafeEmbedUrl, buildSafeWatchUrl } from '../utils/youtube';
import { PyqHubSection } from './PyqHubSection';

export type HubMode = 'ugc-net' | 'gate-cs' | 'pyqs';
type UnitStudyTab = 'short' | 'detailed' | 'practice';

export interface ExamLaunchTarget {
  mode?: HubMode;
  paperId?: string;
  unitId?: string;
  nonce?: number;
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
  const [unitTab, setUnitTab] = useState<UnitStudyTab>('short');
  const [showEmbed, setShowEmbed] = useState<boolean>(true);
  const [usePrivacyEmbed, setUsePrivacyEmbed] = useState<boolean>(false);
  const [mobileUnitPickerOpen, setMobileUnitPickerOpen] = useState<boolean>(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [bannerError, setBannerError] = useState<boolean>(false);

  const activeExam =
    exams.find((e) => e.id === (hubMode === 'pyqs' ? 'ugc-net' : hubMode)) ?? exams[0];
  const activePaper =
    activeExam?.papers.find((p) => p.id === selectedPaperId) ?? activeExam?.papers[0];
  const activeUnit =
    activePaper?.units.find((u) => u.id === selectedUnitId) ?? activePaper?.units[0];

  const handleSelectMode = (nextMode: HubMode) => {
    setHubMode(nextMode);
    setMobileUnitPickerOpen(false);
    if (nextMode === 'pyqs') return;
    const found = exams.find((e) => e.id === nextMode);
    if (!found) return;
    const firstPaper = found.papers[0];
    setSelectedPaperId(firstPaper?.id ?? '');
    setSelectedUnitId(firstPaper?.units[0]?.id ?? '');
  };

  const handleSelectPaper = (paperId: string) => {
    const paper = activeExam?.papers.find((p) => p.id === paperId);
    if (!paper) return;
    setSelectedPaperId(paper.id);
    setSelectedUnitId(paper.units[0]?.id ?? '');
    setMobileUnitPickerOpen(false);
  };

  const handleSelectUnit = (unitId: string) => {
    setSelectedUnitId(unitId);
    setMobileUnitPickerOpen(false);
  };

  if (!activeExam || !activePaper || !activeUnit) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-10 text-sm text-slate-500">
        No exam syllabi loaded.
      </div>
    );
  }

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

  const unitListContent = (
    <ul className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[60vh] lg:max-h-[68vh] overflow-y-auto">
      {activePaper.units.map((unit) => {
        const active = unit.id === activeUnit.id;
        const done = progress.completedUnits.includes(unit.id);
        const saved = progress.bookmarkedUnits.includes(unit.id);
        return (
          <li key={unit.id}>
            <button
              type="button"
              onClick={() => handleSelectUnit(unit.id)}
              className={`w-full py-3 px-3 rounded-xl text-left flex items-start justify-between gap-2 transition-colors ${
                active
                  ? 'bg-slate-900 text-white dark:bg-blue-600 shadow-xs'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200'
              }`}
            >
              <div className="min-w-0">
                <div
                  className={`text-[11px] font-mono ${
                    active ? 'text-blue-200' : 'text-blue-700 dark:text-blue-400'
                  }`}
                >
                  {unit.unitNumber} · {unit.weightageHint}
                </div>
                <div className="text-xs font-semibold mt-0.5 leading-snug">{unit.title}</div>
              </div>
              <span className="flex items-center gap-1 pt-0.5 shrink-0">
                {saved && (
                  <Bookmark
                    className={`w-3.5 h-3.5 fill-current ${active ? 'text-amber-200' : 'text-amber-500'}`}
                  />
                )}
                {done && (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${active ? 'text-emerald-300' : 'text-emerald-600 dark:text-emerald-400'}`}
                  />
                )}
              </span>
            </button>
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
                : `${activeExam.authority} · Official Syllabus, Short & Detailed Notes`}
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
              <p className="text-[11px] sm:text-xs font-mono text-slate-400">{activeExam.patternSummary}</p>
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
              Paper Progress: <strong>{completedInPaper}/{activePaper.units.length}</strong> units ({paperPct}%)
            </div>
          </div>

          {/* Mobile / Tablet Collapsible Unit Picker (< lg) */}
          <div className="lg:hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-3.5 shadow-xs space-y-3 no-print">
            <button
              type="button"
              onClick={() => setMobileUnitPickerOpen((prev) => !prev)}
              aria-expanded={mobileUnitPickerOpen}
              className="w-full flex items-center justify-between gap-3 text-left"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-blue-700 dark:text-blue-400">
                  Switch Unit · {activeUnit.unitNumber} of {activePaper.units.length}
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white truncate mt-0.5">
                  {activeUnit.title}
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

          {/* Main Split: Desktop Unit Directory + Unit Study Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-22 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 space-y-3 shadow-xs no-print">
              <div className="px-1">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">{activePaper.code}</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{activePaper.description}</p>
              </div>
              {unitListContent}
            </aside>

            <article className="lg:col-span-8 space-y-5 sm:space-y-6 print-sheet min-w-0">
              {/* Unit Header & Actions */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 sm:p-6 space-y-4 shadow-xs">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">
                    {activeExam.name}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>{activeUnit.unitNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeUnit.weightageHint}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
                    {activeUnit.title}
                  </h2>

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
                      <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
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

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeUnit.tutorialSummary}
                </p>

                {/* Unit Notes Mode Switcher */}
                <div
                  role="tablist"
                  aria-label="Exam unit study tabs"
                  className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 no-print"
                >
                  {(
                    [
                      ['short', 'Short Notes & Syllabus', FileText],
                      ['detailed', `Detailed Study Notes (${activeUnit.detailedNotes?.length ?? 0})`, BookOpen],
                      ['practice', 'Best Video & Quiz', HelpCircle],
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
              </div>

              {/* TAB 1: Short Notes & Syllabus */}
              {unitTab === 'short' && (
                <div className="space-y-5 sm:space-y-6">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3 shadow-xs">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      Official Syllabus Breakdown
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                      {activeUnit.syllabusTopics.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                          <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400 pt-0.5 tabular-nums">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3 shadow-xs">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        Short Revision Notes
                      </h3>
                      <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                        {activeUnit.shortNotes.map((note, idx) => (
                          <li key={idx} className="leading-relaxed">
                            • {note}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3 shadow-xs">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        High-Yield Exam Formulas &amp; Traps
                      </h3>
                      <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                        {activeUnit.importantExamNotes.map((note, idx) => (
                          <li key={idx} className="leading-relaxed">
                            • {note}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: Detailed Study Notes */}
              {unitTab === 'detailed' && (
                <div className="space-y-5">
                  {activeUnit.detailedNotes && activeUnit.detailedNotes.length > 0 ? (
                    activeUnit.detailedNotes.map((section, idx) => (
                      <section
                        key={idx}
                        className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xs"
                      >
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                          {section.heading}
                        </h3>
                        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
                          {section.content}
                        </p>
                        {section.keyPoints && section.keyPoints.length > 0 && (
                          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                            <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                              Key Concepts &amp; Exam Takeaways
                            </p>
                            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                              {section.keyPoints.map((pt, pIdx) => (
                                <li key={pIdx} className="flex items-start gap-2.5 leading-relaxed">
                                  <span className="font-mono text-xs font-semibold text-slate-400 pt-0.5 tabular-nums">
                                    {String(pIdx + 1).padStart(2, '0')}.
                                  </span>
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </section>
                    ))
                  ) : (
                    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 text-sm text-slate-500">
                      Detailed notes for this unit are being updated. Check Short Revision Notes or download the unit Markdown pack.
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: Best Video & Self-Check Quiz */}
              {unitTab === 'practice' && (
                <div className="space-y-5 sm:space-y-6">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          Filtered Unit Lecture · {activeUnit.video.channel} · {activeUnit.video.duration}
                        </div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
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
                          <span>{showEmbed ? 'Hide Player' : 'Inline Player'}</span>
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

                  <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        Unit Self-Check Practice
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Select an option to verify your concept immediately with an explanation.
                      </p>
                    </div>

                    {activeUnit.selfCheck.map((q, qIdx) => {
                      const picked = answers[q.id];
                      const answered = picked !== undefined;
                      const isCorrect = picked === q.correctIndex;
                      return (
                        <div
                          key={q.id}
                          className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800 first:border-t-0 first:pt-0"
                        >
                          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            Q{qIdx + 1}. {q.prompt}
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
                                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                                  className={`px-3.5 py-2.5 text-left text-xs rounded-xl border transition-colors ${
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
                              className={`p-3.5 rounded-xl text-xs leading-relaxed ${
                                isCorrect
                                  ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                                  : 'bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200'
                              }`}
                            >
                              <strong>{isCorrect ? 'Correct.' : 'Review Explanation:'}</strong> {q.explanation}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </article>
          </div>
        </>
      )}
    </div>
  );
}
