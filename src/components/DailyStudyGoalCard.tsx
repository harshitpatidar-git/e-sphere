import { CheckCircle2, Minus, Plus, RotateCcw, Target } from 'lucide-react';
import {
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
} from 'recharts';
import type { DailyStudyGoal } from '../types/esphere';

const TARGET_PRESETS = [1, 2, 3, 4, 6] as const;

interface DailyStudyGoalCardProps {
  dailyGoal: DailyStudyGoal;
  darkMode: boolean;
  onUpdateGoal: (patch: {
    targetHours?: number;
    addMinutes?: number;
    loggedMinutes?: number;
  }) => void;
}

function formatDuration(totalMinutes: number): string {
  const safe = Math.max(0, Math.round(totalMinutes));
  const hrs = Math.floor(safe / 60);
  const mins = safe % 60;
  if (hrs === 0) return `${mins}m`;
  if (mins === 0) return `${hrs}h`;
  return `${hrs}h ${mins}m`;
}

function formatTargetHours(hours: number): string {
  return Number.isInteger(hours) ? `${hours}h` : `${hours.toFixed(1)}h`;
}

export function DailyStudyGoalCard({
  dailyGoal,
  darkMode,
  onUpdateGoal,
}: DailyStudyGoalCardProps) {
  const targetMinutes = Math.max(30, Math.round(dailyGoal.targetHours * 60));
  const rawPct = targetMinutes > 0 ? Math.round((dailyGoal.loggedMinutes / targetMinutes) * 100) : 0;
  const ringValue = Math.min(100, Math.max(0, rawPct));
  const remainingMinutes = Math.max(0, targetMinutes - dailyGoal.loggedMinutes);
  const goalMet = dailyGoal.loggedMinutes >= targetMinutes;

  const ringColor = goalMet ? '#10b981' : '#2563eb';
  const trackColor = darkMode ? '#1e293b' : '#e2e8f0';

  const chartData = [{ name: 'Daily Goal', value: ringValue }];

  const handleStepTarget = (delta: number) => {
    const next = Math.round(Math.min(12, Math.max(0.5, dailyGoal.targetHours + delta)) * 2) / 2;
    if (next !== dailyGoal.targetHours) {
      onUpdateGoal({ targetHours: next });
    }
  };

  return (
    <section
      aria-label="Daily Study Goal"
      className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-5"
    >
      {/* Header Row */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
              Daily Study Goal
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Set your target hours per day and track progress live.
          </p>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
          {dailyGoal.date}
        </span>
      </div>

      {/* Center Stage: Recharts Progress Ring + Target Controls */}
      <div className="flex flex-col sm:flex-row items-center gap-5">
        {/* Recharts Circular Progress Ring */}
        <div className="relative w-40 h-40 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="74%"
              outerRadius="96%"
              barSize={12}
              data={chartData}
              startAngle={90}
              endAngle={-270}
            >
              <PolarAngleAxis
                type="number"
                domain={[0, 100]}
                angleAxisId={0}
                tick={false}
              />
              <RadialBar
                background={{ fill: trackColor }}
                dataKey="value"
                cornerRadius={12}
                fill={ringColor}
                isAnimationActive={true}
                animationDuration={500}
              />
            </RadialBarChart>
          </ResponsiveContainer>

          {/* Centered Metric Readout */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-3">
            <span className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums leading-none">
              {rawPct}%
            </span>
            <span className="font-mono text-[11px] tabular-nums text-slate-600 dark:text-slate-300 mt-1.5">
              {formatDuration(dailyGoal.loggedMinutes)} / {formatTargetHours(dailyGoal.targetHours)}
            </span>
            {goalMet ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 mt-1">
                <CheckCircle2 className="w-3 h-3" />
                Goal met
              </span>
            ) : (
              <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums mt-1">
                {formatDuration(remainingMinutes)} left
              </span>
            )}
          </div>
        </div>

        {/* Target Hours Presets + Stepper */}
        <div className="flex-1 min-w-0 w-full space-y-3.5">
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Daily Target Hours
            </div>
            <div
              role="group"
              aria-label="Daily target hour presets"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl"
            >
              {TARGET_PRESETS.map((hrs) => {
                const active = dailyGoal.targetHours === hrs;
                return (
                  <button
                    key={hrs}
                    type="button"
                    onClick={() => onUpdateGoal({ targetHours: hrs })}
                    className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-lg transition-colors tabular-nums whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-slate-900 text-white dark:bg-blue-600 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {hrs}h
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleStepTarget(-0.5)}
              disabled={dailyGoal.targetHours <= 0.5}
              aria-label="Decrease daily target by 30 minutes"
              className="w-8 h-8 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="min-w-[72px] text-center font-mono text-sm font-bold text-slate-900 dark:text-white tabular-nums">
              {formatTargetHours(dailyGoal.targetHours)}/day
            </span>
            <button
              type="button"
              onClick={() => handleStepTarget(0.5)}
              disabled={dailyGoal.targetHours >= 12}
              aria-label="Increase daily target by 30 minutes"
              className="w-8 h-8 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Quick-Log Row */}
      <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">
            Quick log:
          </span>
          {[
            { label: '+15m', minutes: 15 },
            { label: '+30m', minutes: 30 },
            { label: '+1h', minutes: 60 },
          ].map((btn) => (
            <button
              key={btn.label}
              type="button"
              onClick={() => onUpdateGoal({ addMinutes: btn.minutes })}
              className="px-2.5 py-1 text-xs font-mono font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400 hover:text-blue-700 dark:hover:border-blue-500 dark:hover:text-blue-400 transition-colors tabular-nums whitespace-nowrap shrink-0"
            >
              {btn.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onUpdateGoal({ loggedMinutes: 0 })}
          disabled={dailyGoal.loggedMinutes === 0}
          title="Reset today's logged study time"
          aria-label="Reset today's logged study time"
          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>
    </section>
  );
}
