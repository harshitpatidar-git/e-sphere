import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileArchive,
  FlaskConical,
  GraduationCap,
  Layers,
  Moon,
  PanelLeft,
  Play,
  Search,
  Sun,
  X,
  Youtube,
} from 'lucide-react';
import type {
  DailyStudyGoal,
  DegreeTrack,
  ExamHub,
  ProgressState,
  Subject,
  Topic,
} from '../types/esphere';
import { buildSafeWatchUrl } from '../utils/youtube';
import { TopicWorkspace } from './TopicWorkspace';
import { ProgressAnalyticsCard } from './ProgressAnalyticsCard';
import { DailyStudyGoalCard } from './DailyStudyGoalCard';
import { PomodoroFocusCard } from './PomodoroFocusCard';
import type { ExamLaunchTarget } from './ExamHubsView';

const DEGREE_TRACKS: DegreeTrack[] = ['B.Tech CSE', 'BCA', 'MCA'];

interface CurriculumViewProps {
  subjects: Subject[];
  topics: Topic[];
  exams: ExamHub[];
  pyqsCount: number;
  progress: ProgressState;
  dailyGoal: DailyStudyGoal;
  selectedTopicId: string | null;
  onSelectTopic: (topicId: string | null) => void;
  onToggleProgress: (kind: keyof ProgressState, id: string) => void;
  onUpdateDailyGoal: (patch: {
    targetHours?: number;
    addMinutes?: number;
    loggedMinutes?: number;
  }) => void;
  onOpenExamTarget: (target: ExamLaunchTarget) => void;
  onOpenSandboxes: () => void;
  onOpenBookmarks: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export function CurriculumView({
  subjects,
  topics,
  exams,
  pyqsCount,
  progress,
  dailyGoal,
  selectedTopicId,
  onSelectTopic,
  onToggleProgress,
  onUpdateDailyGoal,
  onOpenExamTarget,
  onOpenSandboxes,
  onOpenBookmarks,
  darkMode,
  onToggleDarkMode,
}: CurriculumViewProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeDegreeFilter, setActiveDegreeFilter] = useState<'all' | DegreeTrack>('all');
  const [activeSubjectFilter, setActiveSubjectFilter] = useState<string>('all');
  const [heroImgError, setHeroImgError] = useState<boolean>(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);

  const selectedTopic = useMemo(
    () => topics.find((t) => t.id === selectedTopicId) ?? null,
    [topics, selectedTopicId]
  );

  const selectedSubject = useMemo(
    () => (selectedTopic ? subjects.find((s) => s.id === selectedTopic.subjectId) ?? null : null),
    [subjects, selectedTopic]
  );

  const degreeSubjects = useMemo(() => {
    if (activeDegreeFilter === 'all') return subjects;
    return subjects.filter(
      (s) => !s.degreeTracks || s.degreeTracks.length === 0 || s.degreeTracks.includes(activeDegreeFilter)
    );
  }, [subjects, activeDegreeFilter]);

  const degreeSubjectIds = useMemo(() => new Set(degreeSubjects.map((s) => s.id)), [degreeSubjects]);

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return topics.filter((topic) => {
      if (!degreeSubjectIds.has(topic.subjectId)) return false;
      if (activeSubjectFilter !== 'all' && topic.subjectId !== activeSubjectFilter) return false;
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.subtitle.toLowerCase().includes(q) ||
        topic.summary.toLowerCase().includes(q)
      );
    });
  }, [topics, searchQuery, activeSubjectFilter, degreeSubjectIds]);

  const allExamUnits = useMemo(
    () => exams.flatMap((ex) => ex.papers.flatMap((p) => p.units)),
    [exams]
  );

  const completedTopicCount = progress.completedTopics.filter((id) =>
    topics.some((t) => t.id === id)
  ).length;
  const completedUnitCount = progress.completedUnits.filter((id) =>
    allExamUnits.some((u) => u.id === id)
  ).length;

  const topicPct = topics.length > 0 ? Math.round((completedTopicCount / topics.length) * 100) : 0;
  const totalLessons = topics.length + allExamUnits.length;
  const totalCompleted = completedTopicCount + completedUnitCount;
  const overallPct = totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;
  const totalBookmarks = progress.bookmarkedTopics.length + progress.bookmarkedUnits.length;

  // Smart "Continue Studying" target: first incomplete topic, falling back to first topic
  const nextStudyTopic = useMemo(
    () => topics.find((t) => !progress.completedTopics.includes(t.id)) ?? topics[0] ?? null,
    [topics, progress.completedTopics]
  );

  const handlePickTopic = (topicId: string | null) => {
    onSelectTopic(topicId);
    setMobileDrawerOpen(false);
  };

  // Exam hub progress summaries for the Dashboard Launchpad
  const examQuickTracks = useMemo(() => {
    const netExam = exams.find((e) => e.id === 'ugc-net');
    const gateExam = exams.find((e) => e.id === 'gate-cs');
    const netP1 = netExam?.papers[0];
    const netP2 = netExam?.papers[1];
    const gateUnits = gateExam?.papers.flatMap((p) => p.units) ?? [];

    const countDone = (unitIds: string[]) =>
      unitIds.filter((id) => progress.completedUnits.includes(id)).length;

    return [
      {
        id: 'net-p1',
        title: 'UGC NET Paper 1',
        subtitle: 'Teaching, Research, ICT & Higher Ed · 10 Units',
        done: netP1 ? countDone(netP1.units.map((u) => u.id)) : 0,
        total: netP1?.units.length ?? 10,
        target: { mode: 'ugc-net' as const, paperId: netP1?.id },
      },
      {
        id: 'net-p2',
        title: 'UGC NET Paper 2 (Code 87)',
        subtitle: 'Computer Science & Applications · 10 Units',
        done: netP2 ? countDone(netP2.units.map((u) => u.id)) : 0,
        total: netP2?.units.length ?? 10,
        target: { mode: 'ugc-net' as const, paperId: netP2?.id },
      },
      {
        id: 'gate-cs',
        title: 'GATE CS & IT',
        subtitle: 'General Aptitude, Eng. Math & Core CS · 11 Sections',
        done: countDone(gateUnits.map((u) => u.id)),
        total: gateUnits.length || 11,
        target: { mode: 'gate-cs' as const },
      },
    ];
  }, [exams, progress.completedUnits]);

  const sidebarContent = (
    <div className="space-y-4">
      {/* Search + Theme Switch */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search CS topics..."
            aria-label="Search CS topics"
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <button
          type="button"
          onClick={onToggleDarkMode}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 transition-colors"
          aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
          title={darkMode ? 'Light theme' : 'Dark theme'}
        >
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>

      {/* Overview link & Progress summary */}
      <div className="pb-3 border-b border-slate-200/80 dark:border-slate-800 space-y-3">
        <button
          type="button"
          onClick={() => handlePickTopic(null)}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
            !selectedTopic
              ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <span>Dashboard Overview</span>
          <span className="font-mono text-[11px] tabular-nums">{overallPct}%</span>
        </button>

        <div className="px-1 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span>Core CS Mastery</span>
            <span className="font-mono tabular-nums font-semibold text-slate-800 dark:text-slate-200">
              {completedTopicCount}/{topics.length} ({topicPct}%)
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-blue-600 dark:bg-blue-500 rounded-full transition-all duration-300"
              style={{ width: `${topicPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Subjects & Topics Tree */}
      <nav aria-label="CS Subjects and Topics" className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
        {degreeSubjects.map((subject) => {
          const subjectTopics = filteredTopics.filter((t) => t.subjectId === subject.id);
          if (searchQuery.trim() && subjectTopics.length === 0) return null;
          if (activeSubjectFilter !== 'all' && activeSubjectFilter !== subject.id) return null;

          return (
            <div key={subject.id} className="space-y-1">
              <div className="px-2 flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <span className="truncate">{subject.shortName}</span>
                <span className="font-mono tabular-nums">{subject.code}</span>
              </div>
              <ul className="space-y-0.5">
                {subjectTopics.map((topic) => {
                  const active = selectedTopic?.id === topic.id;
                  const done = progress.completedTopics.includes(topic.id);
                  const saved = progress.bookmarkedTopics.includes(topic.id);
                  return (
                    <li key={topic.id}>
                      <button
                        type="button"
                        onClick={() => handlePickTopic(topic.id)}
                        className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left text-xs transition-colors ${
                          active
                            ? 'bg-slate-900 text-white dark:bg-blue-600 shadow-xs'
                            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="truncate font-medium">{topic.title}</span>
                        <span className="flex items-center gap-1 shrink-0">
                          {topic.sandboxKey && (
                            <FlaskConical
                              className={`w-3 h-3 ${active ? 'text-blue-200' : 'text-blue-600 dark:text-blue-400'}`}
                              aria-label="Includes interactive sandbox"
                            />
                          )}
                          {saved && (
                            <Bookmark
                              className={`w-3 h-3 fill-current ${active ? 'text-amber-200' : 'text-amber-500'}`}
                              aria-label="Bookmarked"
                            />
                          )}
                          {done && (
                            <CheckCircle2
                              className={`w-3.5 h-3.5 ${active ? 'text-emerald-300' : 'text-emerald-600 dark:text-emerald-400'}`}
                              aria-label="Completed"
                            />
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}

        {filteredTopics.length === 0 && (
          <p className="px-2 py-4 text-xs text-slate-500 dark:text-slate-400 text-center">
            No matching topics for "{searchQuery}".
          </p>
        )}
      </nav>
    </div>
  );

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 sm:py-6">
      {/* Mobile / Tablet Compact Curriculum Bar (< lg) */}
      <div className="lg:hidden mb-4 flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs no-print">
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(true)}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-200/80 dark:hover:bg-slate-700 transition-colors"
        >
          <PanelLeft className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>Subjects ({subjects.length})</span>
        </button>

        <span className="text-xs font-medium text-slate-600 dark:text-slate-300 truncate px-1">
          {selectedTopic ? selectedTopic.title : 'Learning Dashboard'}
        </span>

        <button
          type="button"
          onClick={onToggleDarkMode}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
          aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile / Tablet Slide-Over Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex no-print" role="dialog" aria-modal="true" aria-label="Curriculum Navigator">
          <button
            type="button"
            aria-label="Close curriculum navigator"
            onClick={() => setMobileDrawerOpen(false)}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
          />
          <div className="relative z-10 w-[86vw] max-w-sm h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-4 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">CS Curriculum</h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {subjects.length} subjects · {topics.length} topics
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Desktop Sticky Left Curriculum Rail */}
        <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-22 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 shadow-xs no-print">
          {sidebarContent}
        </aside>

        {/* Main Workspace / Modern Dashboard */}
        <div className="lg:col-span-9 min-w-0">
          {selectedTopic && selectedSubject ? (
            <TopicWorkspace
              key={selectedTopic.id}
              topic={selectedTopic}
              subject={selectedSubject}
              isCompleted={progress.completedTopics.includes(selectedTopic.id)}
              isBookmarked={progress.bookmarkedTopics.includes(selectedTopic.id)}
              onToggleComplete={() => onToggleProgress('completedTopics', selectedTopic.id)}
              onToggleBookmark={() => onToggleProgress('bookmarkedTopics', selectedTopic.id)}
              onBackToOverview={() => handlePickTopic(null)}
            />
          ) : (
            <div className="space-y-6 sm:space-y-8">
              {/* Modern Hero Dashboard Card */}
              <section className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs grid grid-cols-1 xl:grid-cols-12 items-stretch">
                <div className="xl:col-span-7 p-5 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-blue-700 dark:text-blue-400">
                        B.Tech CSE · BCA · MCA
                      </span>
                      <span aria-hidden="true">/</span>
                      <span>UGC NET CS &amp; GATE CS</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                        {overallPct}% Ready
                      </span>
                    </div>

                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15] [text-wrap:balance]">
                      One focused Computer Science dashboard — zero playlist hunting
                    </h1>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                      Every chapter pairs one verified best YouTube lecture with Short Notes, Long Detailed Notes, copyable Python &amp; SQL code, viva flashcards, and live interactive sandboxes.
                    </p>
                  </div>

                  {/* Quick-Resume Action Bar */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {nextStudyTopic && (
                        <button
                          type="button"
                          onClick={() => handlePickTopic(nextStudyTopic.id)}
                          className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl bg-blue-600 text-white hover:bg-blue-700 shadow-xs transition-all whitespace-nowrap"
                        >
                          <Play className="w-4 h-4 fill-current" />
                          <span>Continue Studying</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onOpenExamTarget({ mode: 'ugc-net' })}
                        className="px-4 py-2.5 text-xs sm:text-sm font-medium rounded-xl border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                      >
                        UGC NET &amp; GATE Hubs
                      </button>
                      <button
                        type="button"
                        onClick={onOpenSandboxes}
                        className="px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-xl text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition-colors whitespace-nowrap"
                      >
                        6 Live Sandboxes
                      </button>
                    </div>

                    {nextStudyTopic && (
                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
                        <div className="min-w-0 text-slate-500 dark:text-slate-400 truncate">
                          Up next:{' '}
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {nextStudyTopic.title}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] tabular-nums text-slate-500 shrink-0">
                          {nextStudyTopic.video.duration}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="xl:col-span-5 bg-slate-100 dark:bg-slate-800/60 border-t xl:border-t-0 xl:border-l border-slate-200/80 dark:border-slate-800 min-h-[200px] sm:min-h-[240px]">
                  {!heroImgError ? (
                    <img
                      src="/src/assets/images/esphere_cs_architecture_1795688650017.jpg"
                      alt="Isometric Computer Science systems architecture blueprint illustrating trees, CPU scheduling, relational tables, and network packets"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-8 text-center text-xs font-mono text-slate-500">
                      E-Sphere Computer Science Systems Architecture
                    </div>
                  )}
                </div>
              </section>

              {/* Modern 4-Card Interactive KPI Strip */}
              <section className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
                <a
                  href="#subject-directory"
                  className="group bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700/70 rounded-2xl p-4 sm:p-5 transition-all hover:shadow-sm flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                      <Layers className="w-4 h-4" />
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 dark:text-slate-600 dark:group-hover:text-blue-400 transition-colors" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white tabular-nums">
                      {subjects.length}
                    </div>
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-0.5">
                      Core CS Subjects
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      B.Tech CSE · BCA · MCA
                    </div>
                  </div>
                </a>

                <a
                  href="#subject-directory"
                  className="group bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700/70 rounded-2xl p-4 sm:p-5 transition-all hover:shadow-sm flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                      <Youtube className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                      100% live
                    </span>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white tabular-nums">
                      {totalLessons}
                    </div>
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-0.5">
                      Filtered Video Lectures
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      Short + Long notes each
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={onOpenSandboxes}
                  className="group text-left bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700/70 rounded-2xl p-4 sm:p-5 transition-all hover:shadow-sm flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                      <FlaskConical className="w-4 h-4" />
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 dark:text-slate-600 dark:group-hover:text-blue-400 transition-colors" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white tabular-nums">
                      6
                    </div>
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-0.5">
                      Interactive Sandboxes
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      Big-O, Sort, CPU, SQL, TCP
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenExamTarget({ mode: 'ugc-net' })}
                  className="group text-left bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700/70 rounded-2xl p-4 sm:p-5 transition-all hover:shadow-sm flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      <GraduationCap className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      {completedUnitCount}/{allExamUnits.length} done
                    </span>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white tabular-nums">
                      {allExamUnits.length}
                    </div>
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-0.5">
                      NET &amp; GATE Units
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      + {pyqsCount} community PYQs
                    </div>
                  </div>
                </button>
              </section>

              {/* Study Focus & Daily Goal Bento Row */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-stretch">
                <DailyStudyGoalCard
                  dailyGoal={dailyGoal}
                  darkMode={darkMode}
                  onUpdateGoal={onUpdateDailyGoal}
                />

                <PomodoroFocusCard
                  subjects={subjects}
                  topics={topics}
                  defaultTopicId={nextStudyTopic?.id ?? null}
                  onLogFocusMinutes={(minutes) => onUpdateDailyGoal({ addMinutes: minutes })}
                  onOpenTopic={(topicId) => handlePickTopic(topicId)}
                />
              </div>

              {/* Interactive Recharts Progress Visualization */}
              <ProgressAnalyticsCard
                subjects={subjects}
                topics={topics}
                exams={exams}
                progress={progress}
                darkMode={darkMode}
                onOpenTopic={(topicId) => handlePickTopic(topicId)}
                onOpenExamTarget={onOpenExamTarget}
              />

              {/* Modern Bento Insights Row: Subject Mastery + Competitive Exam Launchpad */}
              <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
                {/* Left 7 Cols: Subject Mastery Progress */}
                <div className="xl:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h2 className="text-base font-bold text-slate-900 dark:text-white">
                        Subject Mastery Tracker
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Live completion across your university CS curriculum
                      </p>
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-blue-700 dark:text-blue-400">
                      {completedTopicCount}/{topics.length} topics
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                    {subjects.map((sub) => {
                      const subTopics = topics.filter((t) => t.subjectId === sub.id);
                      const done = subTopics.filter((t) => progress.completedTopics.includes(t.id)).length;
                      const pct = subTopics.length > 0 ? Math.round((done / subTopics.length) * 100) : 0;
                      const nextForSub =
                        subTopics.find((t) => !progress.completedTopics.includes(t.id)) ?? subTopics[0];

                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => nextForSub && handlePickTopic(nextForSub.id)}
                          className="group text-left space-y-1.5 rounded-xl p-2 -mx-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-700 dark:group-hover:text-blue-400 truncate transition-colors">
                              {sub.shortName}
                            </span>
                            <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                              {done}/{subTopics.length}
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                pct === 100
                                  ? 'bg-emerald-500'
                                  : pct > 0
                                    ? 'bg-blue-600 dark:bg-blue-500'
                                    : 'bg-slate-300 dark:bg-slate-700'
                              }`}
                              style={{ width: `${Math.max(pct, 4)}%` }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right 5 Cols: Competitive Exam & Quick-Access Launchpad */}
                <div className="xl:col-span-5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h2 className="text-base font-bold text-slate-900 dark:text-white">
                        Exam &amp; Archive Launchpad
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Jump straight to syllabi, notes, or PYQs
                      </p>
                    </div>
                    <BookOpen className="w-4 h-4 text-slate-400 shrink-0" />
                  </div>

                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {examQuickTracks.map((track) => {
                      const pct = track.total > 0 ? Math.round((track.done / track.total) * 100) : 0;
                      return (
                        <button
                          key={track.id}
                          type="button"
                          onClick={() => onOpenExamTarget(track.target)}
                          className="w-full py-3 first:pt-1 flex items-center justify-between gap-3 text-left group"
                        >
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors truncate">
                              {track.title}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                              {track.subtitle}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-mono text-[11px] tabular-nums text-slate-600 dark:text-slate-300">
                              {pct}%
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenExamTarget({ mode: 'pyqs' })}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                    >
                      <FileArchive className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      <span>PYQs ({pyqsCount})</span>
                    </button>
                    <button
                      type="button"
                      onClick={onOpenBookmarks}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                    >
                      <Bookmark className="w-3.5 h-3.5 text-amber-500" />
                      <span>Saved ({totalBookmarks})</span>
                    </button>
                  </div>
                </div>
              </section>

              {/* Degree Track & Subject Filter Bar + Modern Subject Directory */}
              <section id="subject-directory" className="space-y-4 scroll-mt-20">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                        Complete Computer Science Subject Directory
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Filter by degree program (B.Tech CSE, BCA, MCA) or subject. Click any chapter to study or watch on YouTube.
                      </p>
                    </div>

                    {/* Degree Track Filter */}
                    <div
                      role="group"
                      aria-label="Filter subjects by degree track"
                      className="flex items-center gap-1 p-1 bg-slate-200/60 dark:bg-slate-800/80 rounded-xl overflow-x-auto no-scrollbar self-start sm:self-auto"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveDegreeFilter('all');
                          setActiveSubjectFilter('all');
                        }}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                          activeDegreeFilter === 'all'
                            ? 'bg-slate-900 text-white dark:bg-blue-600 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                        }`}
                      >
                        All Degrees
                      </button>
                      {DEGREE_TRACKS.map((track) => (
                        <button
                          key={track}
                          type="button"
                          onClick={() => {
                            setActiveDegreeFilter(track);
                            setActiveSubjectFilter('all');
                          }}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                            activeDegreeFilter === track
                              ? 'bg-slate-900 text-white dark:bg-blue-600 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                          }`}
                        >
                          {track}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Horizontal-Scroll-Safe Subject Filter Rail */}
                  <div className="flex items-center gap-1 p-1 bg-slate-200/60 dark:bg-slate-800/80 rounded-xl overflow-x-auto no-scrollbar">
                    <button
                      type="button"
                      onClick={() => setActiveSubjectFilter('all')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        activeSubjectFilter === 'all'
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                      }`}
                    >
                      All Subjects ({degreeSubjects.length})
                    </button>
                    {degreeSubjects.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setActiveSubjectFilter(sub.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                          activeSubjectFilter === sub.id
                            ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                        }`}
                      >
                        {sub.shortName}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  {degreeSubjects
                    .filter((s) => activeSubjectFilter === 'all' || s.id === activeSubjectFilter)
                    .map((subject) => {
                      const subTopics = topics.filter((t) => t.subjectId === subject.id);
                      const subCompleted = subTopics.filter((t) =>
                        progress.completedTopics.includes(t.id)
                      ).length;
                      const subPct =
                        subTopics.length > 0 ? Math.round((subCompleted / subTopics.length) * 100) : 0;

                      return (
                        <div
                          key={subject.id}
                          className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-300/80 dark:hover:border-blue-800 rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-xs hover:shadow-md transition-all"
                        >
                          <div className="space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                              <div className="flex items-center gap-1.5 min-w-0">
                                <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">
                                  {subject.code}
                                </span>
                                {subject.degreeTracks && subject.degreeTracks.length > 0 && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="truncate">{subject.degreeTracks.join(' / ')}</span>
                                  </>
                                )}
                              </div>
                              <span className="font-mono tabular-nums shrink-0">
                                {subCompleted}/{subTopics.length} done
                              </span>
                            </div>

                            <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                              {subject.name}
                            </h3>

                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                              {subject.description}
                            </p>

                            {/* Subtle Subject Progress Bar */}
                            <div className="h-1 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${
                                  subPct === 100 ? 'bg-emerald-500' : 'bg-blue-600 dark:bg-blue-500'
                                }`}
                                style={{ width: `${subPct}%` }}
                              />
                            </div>
                          </div>

                          <ul className="divide-y divide-slate-100 dark:divide-slate-800 border-t border-slate-100 dark:border-slate-800">
                            {subTopics.map((topic) => {
                              const done = progress.completedTopics.includes(topic.id);
                              const watchUrl = buildSafeWatchUrl(topic.video.videoId) ?? topic.video.youtubeUrl;
                              return (
                                <li
                                  key={topic.id}
                                  className="py-2.5 flex items-center justify-between gap-2.5 min-h-[48px]"
                                >
                                  <button
                                    type="button"
                                    onClick={() => handlePickTopic(topic.id)}
                                    className="min-w-0 flex-1 text-left group"
                                  >
                                    <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-700 dark:group-hover:text-blue-400 truncate transition-colors">
                                      {topic.title}
                                    </div>
                                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                                      {topic.video.channel} · {topic.video.duration} · Short &amp; Long Notes
                                      {topic.sandboxKey ? ' · Sandbox' : ''}
                                    </div>
                                  </button>
                                  <div className="flex items-center gap-2 shrink-0">
                                    <a
                                      href={watchUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      title={`Watch filtered best lecture on YouTube: ${topic.video.title}`}
                                      aria-label={`Watch ${topic.title} lecture on YouTube`}
                                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-blue-700 hover:border-blue-300 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
                                    >
                                      <Youtube className="w-3.5 h-3.5" />
                                      <ExternalLink className="w-3 h-3" />
                                    </a>
                                    <button
                                      type="button"
                                      onClick={() => handlePickTopic(topic.id)}
                                      className="px-2 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap"
                                    >
                                      {done ? 'Review' : 'Study ->'}
                                    </button>
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      );
                    })}
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
