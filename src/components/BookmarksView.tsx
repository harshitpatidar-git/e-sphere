import { ArrowRight, Bookmark, CheckCircle2 } from 'lucide-react';
import type { ExamHub, ProgressState, Subject, Topic } from '../types/esphere';

interface BookmarksViewProps {
  subjects: Subject[];
  topics: Topic[];
  exams: ExamHub[];
  progress: ProgressState;
  onOpenTopic: (topicId: string) => void;
  onOpenExamUnit: (unitId: string) => void;
  onToggleProgress: (kind: keyof ProgressState, id: string) => void;
}

export function BookmarksView({
  subjects,
  topics,
  exams,
  progress,
  onOpenTopic,
  onOpenExamUnit,
  onToggleProgress,
}: BookmarksViewProps) {
  const bookmarkedTopics = topics.filter((t) => progress.bookmarkedTopics.includes(t.id));

  const allExamUnits = exams.flatMap((exam) =>
    exam.papers.flatMap((paper) =>
      paper.units.map((unit) => ({
        examName: exam.name,
        paperName: paper.name,
        unit,
      }))
    )
  );
  const bookmarkedUnits = allExamUnits.filter((entry) =>
    progress.bookmarkedUnits.includes(entry.unit.id)
  );

  const totalCompletedTopics = progress.completedTopics.filter((id) =>
    topics.some((t) => t.id === id)
  ).length;
  const totalCompletedUnits = progress.completedUnits.filter((id) =>
    allExamUnits.some((u) => u.unit.id === id)
  ).length;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-8">
      <section className="pb-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
            Persisted Study Progress &amp; Revision Queue
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Bookmarks &amp; Completion Tracker
          </h1>
        </div>

        <div className="flex items-center gap-6 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
          <span>
            Core Topics: <strong className="text-slate-900 dark:text-white">{totalCompletedTopics}/{topics.length}</strong>
          </span>
          <span>
            Exam Units: <strong className="text-slate-900 dark:text-white">{totalCompletedUnits}/{allExamUnits.length}</strong>
          </span>
        </div>
      </section>

      {/* Bookmarked Core Topics + Exam Units */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Bookmarked CS Topics ({bookmarkedTopics.length})
            </h2>
          </div>

          {bookmarkedTopics.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 py-4">
              No CS topics bookmarked yet. Click Bookmark inside any topic workspace to pin it here for revision.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {bookmarkedTopics.map((topic) => {
                const sub = subjects.find((s) => s.id === topic.subjectId);
                const done = progress.completedTopics.includes(topic.id);
                return (
                  <li key={topic.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {sub?.shortName ?? 'CS'} · {topic.difficulty} · {done ? 'Completed' : 'In Progress'}
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenTopic(topic.id)}
                        className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400 text-left truncate block max-w-full"
                      >
                        {topic.title}
                      </button>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleProgress('bookmarkedTopics', topic.id)}
                        className="p-1.5 rounded-lg text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                        aria-label={`Remove bookmark for ${topic.title}`}
                      >
                        <Bookmark className="w-4 h-4 fill-current" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenTopic(topic.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
                      >
                        <span>Study</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Bookmarked Exam Units ({bookmarkedUnits.length})
          </h2>

          {bookmarkedUnits.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 py-4">
              No UGC NET or GATE CS units bookmarked yet. Save high-weightage units inside Exam Hubs for last-week review.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {bookmarkedUnits.map(({ examName, unit }) => {
                const done = progress.completedUnits.includes(unit.id);
                return (
                  <li key={unit.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {examName} · {unit.unitNumber} · {done ? 'Completed' : 'In Progress'}
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenExamUnit(unit.id)}
                        className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400 text-left truncate block max-w-full"
                      >
                        {unit.title}
                      </button>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleProgress('bookmarkedUnits', unit.id)}
                        className="p-1.5 rounded-lg text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                        aria-label={`Remove bookmark for ${unit.title}`}
                      >
                        <Bookmark className="w-4 h-4 fill-current" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenExamUnit(unit.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
                      >
                        <span>Open</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      {/* Subject Completion Breakdown */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Subject-by-Subject Completion
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((subject) => {
            const subTopics = topics.filter((t) => t.subjectId === subject.id);
            const doneCount = subTopics.filter((t) => progress.completedTopics.includes(t.id)).length;
            const pct = subTopics.length > 0 ? Math.round((doneCount / subTopics.length) * 100) : 0;
            return (
              <div
                key={subject.id}
                className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {subject.shortName}
                  </span>
                  <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    {doneCount}/{subTopics.length} ({pct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{pct === 100 ? 'Subject Complete' : `${subTopics.length - doneCount} topic(s) remaining`}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
