import { useEffect, useState } from 'react';
import type { BootstrapData, DailyStudyGoal, ProgressState } from './types/esphere';
import { fetchBootstrap, toggleProgressApi, updateDailyGoalApi } from './services/api';
import { TopBar, type NavSection } from './components/TopBar';
import { CurriculumView } from './components/CurriculumView';
import { SandboxesView } from './components/SandboxesView';
import { ExamHubsView, type ExamLaunchTarget } from './components/ExamHubsView';
import { BookmarksView } from './components/BookmarksView';
import { CuratorStudioModal } from './components/CuratorStudioModal';

export default function App() {
  const [data, setData] = useState<BootstrapData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const [activeSection, setActiveSection] = useState<NavSection>('curriculum');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [examTarget, setExamTarget] = useState<ExamLaunchTarget | null>(null);

  const [curatorOpen, setCuratorOpen] = useState<boolean>(false);
  // Bearer token held strictly in React state memory (never localStorage/sessionStorage)
  const [curatorToken, setCuratorToken] = useState<string | null>(null);

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    let active = true;
    fetchBootstrap()
      .then((payload) => {
        if (!active) return;
        setData(payload);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Unable to load E-Sphere curriculum.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleToggleProgress = async (kind: keyof ProgressState, id: string) => {
    if (!data) return;
    const prevProgress = data.progress;
    const currentList = prevProgress[kind];
    const nextList = currentList.includes(id)
      ? currentList.filter((item) => item !== id)
      : [...currentList, id];

    setData({
      ...data,
      progress: {
        ...prevProgress,
        [kind]: nextList,
      },
    });

    try {
      const synced = await toggleProgressApi(kind, id);
      setData((curr) => (curr ? { ...curr, progress: synced } : curr));
    } catch {
      setData((curr) => (curr ? { ...curr, progress: prevProgress } : curr));
    }
  };

  const handleUpdateDailyGoal = async (patch: {
    targetHours?: number;
    addMinutes?: number;
    loggedMinutes?: number;
  }) => {
    if (!data) return;
    const prevGoal = data.dailyGoal;
    const nextGoal: DailyStudyGoal = { ...prevGoal };

    if (typeof patch.targetHours === 'number') {
      nextGoal.targetHours = Math.round(Math.min(12, Math.max(0.5, patch.targetHours)) * 2) / 2;
    }
    if (typeof patch.loggedMinutes === 'number') {
      nextGoal.loggedMinutes = Math.round(Math.min(1440, Math.max(0, patch.loggedMinutes)));
    }
    if (typeof patch.addMinutes === 'number') {
      nextGoal.loggedMinutes = Math.round(
        Math.min(1440, Math.max(0, nextGoal.loggedMinutes + patch.addMinutes))
      );
    }

    setData({ ...data, dailyGoal: nextGoal });

    try {
      const synced = await updateDailyGoalApi(patch);
      setData((curr) => (curr ? { ...curr, dailyGoal: synced } : curr));
    } catch {
      setData((curr) => (curr ? { ...curr, dailyGoal: prevGoal } : curr));
    }
  };

  const handleJumpToTopic = (topicId: string) => {
    setSelectedTopicId(topicId);
    setActiveSection('curriculum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToExam = (target: ExamLaunchTarget) => {
    setExamTarget({ ...target, nonce: Date.now() });
    setActiveSection('exams');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToExamUnit = (unitId: string) => {
    handleJumpToExam({ unitId });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/90 text-slate-900 dark:bg-[#080d1a] dark:text-slate-100">
      <TopBar
        activeSection={activeSection}
        onSelectSection={(sec) => {
          setActiveSection(sec);
          if (sec === 'curriculum' && activeSection === 'curriculum') {
            setSelectedTopicId(null);
          }
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenCurator={() => setCuratorOpen(true)}
      />

      <main className="flex-1">
        {loading ? (
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="hidden lg:block lg:col-span-3 h-[420px] rounded-2xl bg-slate-200/70 dark:bg-slate-800/50 animate-pulse" />
            <div className="lg:col-span-9 space-y-6">
              <div className="h-64 rounded-2xl bg-slate-200/70 dark:bg-slate-800/50 animate-pulse" />
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-28 rounded-2xl bg-slate-200/70 dark:bg-slate-800/50 animate-pulse" />
                ))}
              </div>
            </div>
          </div>
        ) : error || !data ? (
          <div className="max-w-lg mx-auto my-20 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-3 shadow-sm">
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">
              Could not load E-Sphere workspace
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              Retry Connection
            </button>
          </div>
        ) : (
          <>
            {activeSection === 'curriculum' && (
              <CurriculumView
                subjects={data.subjects}
                topics={data.topics}
                exams={data.exams}
                pyqsCount={data.pyqs.length}
                progress={data.progress}
                dailyGoal={data.dailyGoal}
                selectedTopicId={selectedTopicId}
                onSelectTopic={(id) => {
                  setSelectedTopicId(id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onToggleProgress={handleToggleProgress}
                onUpdateDailyGoal={handleUpdateDailyGoal}
                onOpenExamTarget={handleJumpToExam}
                onOpenSandboxes={() => {
                  setActiveSection('sandboxes');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenBookmarks={() => {
                  setActiveSection('bookmarks');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                darkMode={darkMode}
                onToggleDarkMode={() => setDarkMode((prev) => !prev)}
              />
            )}

            {activeSection === 'sandboxes' && (
              <SandboxesView onJumpToTopic={handleJumpToTopic} />
            )}

            {activeSection === 'exams' && (
              <ExamHubsView
                key={examTarget?.nonce ?? 'default'}
                exams={data.exams}
                pyqs={data.pyqs}
                progress={data.progress}
                curatorToken={curatorToken}
                launchTarget={examTarget}
                onToggleProgress={handleToggleProgress}
                onDataUpdated={setData}
              />
            )}

            {activeSection === 'bookmarks' && (
              <BookmarksView
                subjects={data.subjects}
                topics={data.topics}
                exams={data.exams}
                progress={data.progress}
                onOpenTopic={handleJumpToTopic}
                onOpenExamUnit={handleJumpToExamUnit}
                onToggleProgress={handleToggleProgress}
              />
            )}
          </>
        )}
      </main>

      <footer className="border-t border-slate-200/80 dark:border-slate-800/90 bg-white dark:bg-slate-950 no-print">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span className="text-center sm:text-left">
            E-Sphere · B.Tech CSE, BCA, MCA, UGC NET CS &amp; GATE CS Learning Hub
          </span>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                setSelectedTopicId(null);
                setActiveSection('curriculum');
              }}
              className="hover:text-slate-900 dark:hover:text-slate-200"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => handleJumpToExam({ mode: 'ugc-net' })}
              className="hover:text-slate-900 dark:hover:text-slate-200"
            >
              UGC NET CS
            </button>
            <button
              type="button"
              onClick={() => handleJumpToExam({ mode: 'gate-cs' })}
              className="hover:text-slate-900 dark:hover:text-slate-200"
            >
              GATE CS
            </button>
            <button
              type="button"
              onClick={() => handleJumpToExam({ mode: 'pyqs' })}
              className="hover:text-slate-900 dark:hover:text-slate-200"
            >
              PYQ Archive
            </button>
            <button
              type="button"
              onClick={() => setCuratorOpen(true)}
              className="hover:text-slate-900 dark:hover:text-slate-200"
            >
              Curator Studio
            </button>
          </div>
        </div>
      </footer>

      {data && (
        <CuratorStudioModal
          open={curatorOpen}
          onClose={() => setCuratorOpen(false)}
          subjects={data.subjects}
          topics={data.topics}
          curatorToken={curatorToken}
          onTokenChange={setCuratorToken}
          onDataUpdated={(updated, selectId) => {
            setData(updated);
            if (selectId) {
              setSelectedTopicId(selectId);
              setActiveSection('curriculum');
            }
          }}
        />
      )}
    </div>
  );
}
