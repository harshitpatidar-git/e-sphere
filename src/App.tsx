import { useEffect, useState } from 'react';
import type { BootstrapData, DailyStudyGoal, ProgressState } from './types/esphere';
import { fetchBootstrap, toggleProgressApi, updateDailyGoalApi } from './services/api';
import { TopBar, type NavSection } from './components/TopBar';
import { CurriculumView } from './components/CurriculumView';
import { SandboxesView } from './components/SandboxesView';
import { ExamHubsView, type ExamLaunchTarget } from './components/ExamHubsView';
import { BookmarksView } from './components/BookmarksView';
import { PlansView } from './components/PlansView';
import { CuratorStudioModal } from './components/CuratorStudioModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { SITE_CONFIG } from './config/siteConfig';

const VALID_SECTIONS: NavSection[] = ['curriculum', 'sandboxes', 'exams', 'bookmarks', 'plans'];

function getInitialSection(): NavSection {
  if (typeof window === 'undefined') return 'curriculum';
  const param = new URLSearchParams(window.location.search).get('view');
  return VALID_SECTIONS.includes(param as NavSection) ? (param as NavSection) : 'curriculum';
}

export default function App() {
  const [data, setData] = useState<BootstrapData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const [activeSection, setActiveSection] = useState<NavSection>(getInitialSection);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [examTarget, setExamTarget] = useState<ExamLaunchTarget | null>(null);

  const [curatorOpen, setCuratorOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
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
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const brand = SITE_CONFIG.brandName;
    const activeTopic =
      activeSection === 'curriculum' && selectedTopicId
        ? data?.topics.find((t) => t.id === selectedTopicId)
        : undefined;

    let title = `${brand} – ${SITE_CONFIG.tagline}`;
    let description =
      'Free Computer Science learning hub for UGC NET CS (Paper 1 & 2), GATE CS, MCA, and B.Tech CSE with visual notes, interactive sandboxes, and PYQ archive.';

    if (activeTopic) {
      title = `${activeTopic.title} | ${brand}`;
      description = `Study ${activeTopic.title} with curated video lecture, short notes, detailed notes, and exam-ready flashcards on ${brand}.`;
    } else if (activeSection === 'exams') {
      title = `UGC NET CS & GATE CS Exam Hubs | ${brand}`;
      description =
        'Prepare for UGC NET Paper 1 (including Unit VI Logical Reasoning with 165+ MCQs), Paper 2 CS Code 87, and GATE CS with visual notes and PYQ archive.';
    } else if (activeSection === 'sandboxes') {
      title = `Interactive CS Sandboxes | ${brand}`;
      description =
        'Hands-on Computer Science simulators: CPU Scheduling Gantt, Big-O Growth, Comparison Sort, DB Normalization, TCP 3-Way Handshake, and OOP Dispatch.';
    } else if (activeSection === 'bookmarks') {
      title = `Saved Bookmarks | ${brand}`;
      description = `Your bookmarked Computer Science topics and exam units saved inside ${brand}.`;
    } else if (activeSection === 'plans') {
      title = `Plans, Packs & Self-Hosting | ${brand}`;
      description = `Explore ${brand} student plans, crash packs, MCA/B.Tech placement kits, white-label B2B licensing, and open-source deployment guides.`;
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);

    try {
      const url = new URL(window.location.href);
      if (activeSection === 'curriculum') {
        url.searchParams.delete('view');
      } else {
        url.searchParams.set('view', activeSection);
      }
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Ignore history errors inside restricted iframe contexts
    }
  }, [activeSection, selectedTopicId, data?.topics]);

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
        onOpenSearch={() => setSearchOpen(true)}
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

            {activeSection === 'plans' && (
              <PlansView
                onOpenCurriculum={() => {
                  setSelectedTopicId(null);
                  setActiveSection('curriculum');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenExams={() => handleJumpToExam({ mode: 'ugc-net' })}
              />
            )}
          </>
        )}
      </main>

      <footer className="border-t border-slate-200/80 dark:border-slate-800/90 bg-white dark:bg-slate-950 no-print">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span className="text-center sm:text-left">
            {SITE_CONFIG.brandName} · MIT Licensed · Self-Hostable CS &amp; Exam Hub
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
              onClick={() => {
                setActiveSection('plans');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-slate-900 dark:hover:text-slate-200"
            >
              Plans &amp; Pricing
            </button>
            <button
              type="button"
              onClick={() => setCuratorOpen(true)}
              className="hover:text-slate-900 dark:hover:text-slate-200"
            >
              Curator Studio
            </button>
            {SITE_CONFIG.sourceCodeUrl && (
              <a
                href={SITE_CONFIG.sourceCodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900 dark:hover:text-slate-200"
              >
                Source Code
              </a>
            )}
            {SITE_CONFIG.contactEmail && (
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="hover:text-slate-900 dark:hover:text-slate-200"
              >
                Contact
              </a>
            )}
          </div>
        </div>
      </footer>

      {data && (
        <>
          <GlobalSearchModal
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            subjects={data.subjects}
            topics={data.topics}
            exams={data.exams}
            onSelectTopic={handleJumpToTopic}
            onSelectExamTarget={handleJumpToExam}
          />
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
        </>
      )}
    </div>
  );
}
