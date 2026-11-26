import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { ExamHub, ProgressState, Subject, Topic } from '../types/esphere';
import type { ExamLaunchTarget } from './ExamHubsView';

type AnalyticsTab = 'overview' | 'subjects' | 'exams';

interface ProgressAnalyticsCardProps {
  subjects: Subject[];
  topics: Topic[];
  exams: ExamHub[];
  progress: ProgressState;
  darkMode: boolean;
  onOpenTopic: (topicId: string) => void;
  onOpenExamTarget: (target: ExamLaunchTarget) => void;
}

interface SubjectDatum {
  id: string;
  name: string;
  fullName: string;
  code: string;
  completed: number;
  remaining: number;
  total: number;
  pct: number;
  nextTopicId: string | null;
}

interface ExamCategoryDatum {
  id: string;
  name: string;
  shortName: string;
  completed: number;
  bookmarked: number;
  remaining: number;
  total: number;
  pct: number;
  target: ExamLaunchTarget;
}

interface TooltipPayloadItem<T> {
  payload: T;
}

function SubjectTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem<SubjectDatum>[];
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 shadow-lg text-xs space-y-1">
      <div className="font-mono text-[11px] text-blue-700 dark:text-blue-400">{item.code}</div>
      <div className="font-semibold text-slate-900 dark:text-white">{item.fullName}</div>
      <div className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
        {item.completed} / {item.total} topics completed ({item.pct}%)
      </div>
    </div>
  );
}

function ExamTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem<ExamCategoryDatum>[];
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 shadow-lg text-xs space-y-1">
      <div className="font-semibold text-slate-900 dark:text-white">{item.name}</div>
      <div className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
        Completed: {item.completed} / {item.total} ({item.pct}%)
      </div>
      <div className="font-mono tabular-nums text-amber-600 dark:text-amber-400">
        Bookmarked: {item.bookmarked}
      </div>
    </div>
  );
}

export function ProgressAnalyticsCard({
  subjects,
  topics,
  exams,
  progress,
  darkMode,
  onOpenTopic,
  onOpenExamTarget,
}: ProgressAnalyticsCardProps) {
  const [tab, setTab] = useState<AnalyticsTab>('overview');

  const subjectData = useMemo<SubjectDatum[]>(() => {
    return subjects.map((sub) => {
      const subTopics = topics.filter((t) => t.subjectId === sub.id);
      const completed = subTopics.filter((t) => progress.completedTopics.includes(t.id)).length;
      const total = subTopics.length;
      const remaining = Math.max(total - completed, 0);
      const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
      const nextTopic =
        subTopics.find((t) => !progress.completedTopics.includes(t.id)) ?? subTopics[0] ?? null;

      return {
        id: sub.id,
        name: sub.shortName.length > 11 ? sub.shortName.slice(0, 10) + '.' : sub.shortName,
        fullName: sub.name,
        code: sub.code,
        completed,
        remaining,
        total,
        pct,
        nextTopicId: nextTopic?.id ?? null,
      };
    });
  }, [subjects, topics, progress.completedTopics]);

  const examCategoryData = useMemo<ExamCategoryDatum[]>(() => {
    const netExam = exams.find((e) => e.id === 'ugc-net');
    const gateExam = exams.find((e) => e.id === 'gate-cs');

    const rows: {
      id: string;
      name: string;
      shortName: string;
      unitIds: string[];
      target: ExamLaunchTarget;
    }[] = [];

    if (netExam?.papers[0]) {
      rows.push({
        id: 'net-p1',
        name: 'UGC NET Paper 1 (Teaching & Research)',
        shortName: 'NET Paper 1',
        unitIds: netExam.papers[0].units.map((u) => u.id),
        target: { mode: 'ugc-net', paperId: netExam.papers[0].id },
      });
    }
    if (netExam?.papers[1]) {
      rows.push({
        id: 'net-p2',
        name: 'UGC NET Paper 2 (CS Code 87)',
        shortName: 'NET Paper 2',
        unitIds: netExam.papers[1].units.map((u) => u.id),
        target: { mode: 'ugc-net', paperId: netExam.papers[1].id },
      });
    }
    if (gateExam) {
      rows.push({
        id: 'gate-cs',
        name: 'GATE Computer Science & IT',
        shortName: 'GATE CS',
        unitIds: gateExam.papers.flatMap((p) => p.units.map((u) => u.id)),
        target: { mode: 'gate-cs' },
      });
    }

    return rows.map((row) => {
      const total = row.unitIds.length;
      const completed = row.unitIds.filter((id) => progress.completedUnits.includes(id)).length;
      const bookmarked = row.unitIds.filter((id) => progress.bookmarkedUnits.includes(id)).length;
      return {
        id: row.id,
        name: row.name,
        shortName: row.shortName,
        completed,
        bookmarked,
        remaining: Math.max(total - completed, 0),
        total,
        pct: total > 0 ? Math.round((completed / total) * 100) : 0,
        target: row.target,
      };
    });
  }, [exams, progress.completedUnits, progress.bookmarkedUnits]);

  const totals = useMemo(() => {
    const coreDone = subjectData.reduce((acc, s) => acc + s.completed, 0);
    const coreTotal = subjectData.reduce((acc, s) => acc + s.total, 0);
    const examDone = examCategoryData.reduce((acc, e) => acc + e.completed, 0);
    const examTotal = examCategoryData.reduce((acc, e) => acc + e.total, 0);
    const allDone = coreDone + examDone;
    const allTotal = coreTotal + examTotal;
    const overallPct = allTotal > 0 ? Math.round((allDone / allTotal) * 100) : 0;

    return { coreDone, coreTotal, examDone, examTotal, allDone, allTotal, overallPct };
  }, [subjectData, examCategoryData]);

  const donutData = useMemo(
    () => [
      { name: 'Core CS Completed', value: totals.coreDone, color: '#2563eb' },
      { name: 'Exam Units Completed', value: totals.examDone, color: '#10b981' },
      {
        name: 'Remaining Lessons',
        value: Math.max(totals.allTotal - totals.allDone, 0),
        color: darkMode ? '#1e293b' : '#e2e8f0',
      },
    ],
    [totals, darkMode]
  );

  const axisTickColor = darkMode ? '#94a3b8' : '#475569';
  const gridStroke = darkMode ? '#1e293b' : '#e2e8f0';
  const remainingFill = darkMode ? '#1e293b' : '#e2e8f0';

  return (
    <section
      aria-label="Learning Progress Analytics"
      className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs space-y-5"
    >
      {/* Card Header + Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            Progress Analytics — CS Subjects &amp; Exam Tracks
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums mt-0.5">
            {totals.allDone}/{totals.allTotal} lessons completed ({totals.overallPct}%) · Click any bar to jump into that subject or exam
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Analytics chart view"
          className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl self-start sm:self-auto overflow-x-auto no-scrollbar"
        >
          {(
            [
              ['overview', 'All Categories'],
              ['subjects', `CS Subjects (${subjects.length})`],
              ['exams', `Exam Tracks (${examCategoryData.length})`],
            ] as const
          ).map(([id, label]) => {
            const active = tab === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setTab(id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* VIEW 1: Combined Overview (Subject Completion Bar + Overall Readiness Donut & Exam Track Breakdown) */}
      {tab === 'overview' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-center">
          {/* Left 8 Cols: Subject Completion % Bar Chart */}
          <div className="xl:col-span-8 min-w-0 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Core CS Subject Mastery (%)
              </span>
              <span className="font-mono tabular-nums">
                {totals.coreDone}/{totals.coreTotal} Core Topics
              </span>
            </div>

            <div className="w-full h-[250px] min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={subjectData}
                  margin={{ top: 8, right: 8, left: -18, bottom: 16 }}
                  barCategoryGap="24%"
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridStroke} />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: axisTickColor, fontSize: 11 }}
                    axisLine={{ stroke: gridStroke }}
                    tickLine={false}
                    interval={0}
                    angle={-22}
                    textAnchor="end"
                    height={46}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fill: axisTickColor, fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip content={<SubjectTooltip />} cursor={{ fill: darkMode ? 'rgba(51,65,85,0.35)' : 'rgba(241,245,249,0.85)' }} />
                  <Bar
                    dataKey="pct"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={36}
                    onClick={(entry) => {
                      const datum = entry as unknown as SubjectDatum;
                      if (datum?.nextTopicId) onOpenTopic(datum.nextTopicId);
                    }}
                    className="cursor-pointer"
                  >
                    {subjectData.map((entry) => (
                      <Cell
                        key={entry.id}
                        fill={
                          entry.pct === 100
                            ? '#10b981'
                            : entry.pct > 0
                              ? '#2563eb'
                              : darkMode
                                ? '#334155'
                                : '#cbd5e1'
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right 4 Cols: Overall Readiness Donut + Exam Category Bars */}
          <div className="xl:col-span-4 min-w-0 flex flex-col justify-between gap-4 border-t xl:border-t-0 xl:border-l border-slate-100 dark:border-slate-800 pt-5 xl:pt-0 xl:pl-6">
            <div className="flex items-center gap-4">
              <div className="relative w-28 h-28 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={donutData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={34}
                      outerRadius={48}
                      strokeWidth={0}
                      startAngle={90}
                      endAngle={-270}
                    >
                      {donutData.map((slice) => (
                        <Cell key={slice.name} fill={slice.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="font-display text-lg font-bold text-slate-900 dark:text-white tabular-nums">
                    {totals.overallPct}%
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">Overall</span>
                </div>
              </div>

              <div className="space-y-1.5 text-xs min-w-0">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm bg-blue-600 shrink-0" />
                  <span className="text-slate-600 dark:text-slate-300 truncate">
                    Core CS:{' '}
                    <strong className="font-mono tabular-nums text-slate-900 dark:text-white">
                      {totals.coreDone}/{totals.coreTotal}
                    </strong>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 shrink-0" />
                  <span className="text-slate-600 dark:text-slate-300 truncate">
                    Exam Units:{' '}
                    <strong className="font-mono tabular-nums text-slate-900 dark:text-white">
                      {totals.examDone}/{totals.examTotal}
                    </strong>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm bg-slate-300 dark:bg-slate-700 shrink-0" />
                  <span className="text-slate-500 dark:text-slate-400 truncate">
                    Remaining:{' '}
                    <span className="font-mono tabular-nums">
                      {Math.max(totals.allTotal - totals.allDone, 0)}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Exam Category Breakdown */}
            <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Exam Category Progress
              </div>
              {examCategoryData.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onOpenExamTarget(cat.target)}
                  className="w-full text-left space-y-1 group"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700 dark:text-slate-300 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                      {cat.shortName}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                      {cat.completed}/{cat.total} ({cat.pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                      style={{ width: `${Math.max(cat.pct, 3)}%` }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: Detailed Stacked CS Subjects Progress */}
      {tab === 'subjects' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>Completed vs Remaining Topics across all {subjects.length} CS subjects</span>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-blue-600" /> Completed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-slate-300 dark:bg-slate-700" /> Remaining
              </span>
            </div>
          </div>

          <div className="w-full h-[270px] min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={subjectData}
                margin={{ top: 8, right: 12, left: -16, bottom: 20 }}
                barCategoryGap="24%"
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridStroke} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: axisTickColor, fontSize: 11 }}
                  axisLine={{ stroke: gridStroke }}
                  tickLine={false}
                  interval={0}
                  angle={-18}
                  textAnchor="end"
                  height={48}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: axisTickColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<SubjectTooltip />} cursor={{ fill: darkMode ? 'rgba(51,65,85,0.35)' : 'rgba(241,245,249,0.85)' }} />
                <Bar
                  dataKey="completed"
                  stackId="a"
                  fill="#2563eb"
                  maxBarSize={40}
                  onClick={(entry) => {
                    const datum = entry as unknown as SubjectDatum;
                    if (datum?.nextTopicId) onOpenTopic(datum.nextTopicId);
                  }}
                  className="cursor-pointer"
                />
                <Bar
                  dataKey="remaining"
                  stackId="a"
                  fill={remainingFill}
                  radius={[6, 6, 0, 0]}
                  maxBarSize={40}
                  onClick={(entry) => {
                    const datum = entry as unknown as SubjectDatum;
                    if (datum?.nextTopicId) onOpenTopic(datum.nextTopicId);
                  }}
                  className="cursor-pointer"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* VIEW 3: Competitive Exam Categories Stacked & Bookmarked Chart */}
      {tab === 'exams' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>Unit completion &amp; bookmark comparison across UGC NET Paper 1, Paper 2 &amp; GATE CS</span>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> Completed Units
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-500" /> Bookmarked
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-slate-300 dark:bg-slate-700" /> Remaining
              </span>
            </div>
          </div>

          <div className="w-full h-[260px] min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={examCategoryData}
                layout="vertical"
                margin={{ top: 8, right: 20, left: 16, bottom: 8 }}
                barCategoryGap="28%"
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke={gridStroke} />
                <XAxis
                  type="number"
                  allowDecimals={false}
                  tick={{ fill: axisTickColor, fontSize: 11 }}
                  axisLine={{ stroke: gridStroke }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="shortName"
                  width={95}
                  tick={{ fill: axisTickColor, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<ExamTooltip />} cursor={{ fill: darkMode ? 'rgba(51,65,85,0.35)' : 'rgba(241,245,249,0.85)' }} />
                <Bar
                  dataKey="completed"
                  fill="#10b981"
                  radius={[0, 6, 6, 0]}
                  barSize={16}
                  onClick={(entry) => {
                    const datum = entry as unknown as ExamCategoryDatum;
                    if (datum?.target) onOpenExamTarget(datum.target);
                  }}
                  className="cursor-pointer"
                />
                <Bar
                  dataKey="bookmarked"
                  fill="#f59e0b"
                  radius={[0, 6, 6, 0]}
                  barSize={16}
                  onClick={(entry) => {
                    const datum = entry as unknown as ExamCategoryDatum;
                    if (datum?.target) onOpenExamTarget(datum.target);
                  }}
                  className="cursor-pointer"
                />
                <Bar
                  dataKey="remaining"
                  fill={remainingFill}
                  radius={[0, 6, 6, 0]}
                  barSize={16}
                  onClick={(entry) => {
                    const datum = entry as unknown as ExamCategoryDatum;
                    if (datum?.target) onOpenExamTarget(datum.target);
                  }}
                  className="cursor-pointer"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </section>
  );
}
