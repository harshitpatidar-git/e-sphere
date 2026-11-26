import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Target,
} from 'lucide-react';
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

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function DailyStudyGoalCard({
  dailyGoal,
  darkMode,
  onUpdateGoal,
}: DailyStudyGoalCardProps) {
  const [sessionRunning, setSessionRunning] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  useEffect(() => {
    if (!sessionRunning) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [sessionRunning]);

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

  const handleSaveSession = () => {
    if (elapsedSeconds <= 0) return;
    const minsToAdd = Math.max(1, Math.round(elapsedSeconds / 60));
    onUpdateGoal({ addMinutes: minsToAdd });
    setSessionRunning(false);
    setElapsedSeconds(0);
  };

  return (
    <section
      aria-label="Daily Study Goal"
      className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs"
    >
      <div className="flex flex-col md:flex-row items-center md:items-stretch gap-6 lg:gap-8">
        {/* Left: Recharts Circular Progress Ring */}
        <div className="flex flex-col items-center justify-center shrink-0">
          <div className="relative w-44 h-44 sm:w-48 sm:h-48">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="74%"
                outerRadius="96%"
                barSize={14}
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
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4">
              <span className="font-display text-3xl font-bold text-slate-900 dark:text-white tabular-nums leading-none">
                {rawPct}%
              </span>
              <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300 mt-1.5">
                {formatDuration(dailyGoal.loggedMinutes)} / {formatTargetHours(dailyGoal.targetHours)}
              </span>
              {goalMet ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 mt-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Goal reached
                </span>
              ) : (
                <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums mt-1">
                  {formatDuration(remainingMinutes)} left today
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Goal Target Config, Quick Log & Live Session Controls */}
        <div className="flex-1 min-w-0 w-full flex flex-col justify-between gap-5">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Daily Study Goal
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Set your daily target hours for CS subjects or exam prep and log study sessions.
              </p>
            </div>
            <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
              {dailyGoal.date}
            </span>
          </div>

          {/* Target Hours Selector: Presets + Fine Stepper */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Daily Target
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
                      className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-lg transition-colors tabular-nums ${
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

            {/* Stepper Control (+/- 0.5h) */}
            <div className="flex items-center gap-2 self-start sm:self-end">
              <button
                type="button"
                onClick={() => handleStepTarget(-0.5)}
                disabled={dailyGoal.targetHours <= 0.5}
                aria-label="Decrease daily target by 30 minutes"
                className="w-8 h-8 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="min-w-[68px] text-center font-mono text-sm font-bold text-slate-900 dark:text-white tabular-nums">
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

          {/* Bottom Action Row: Quick Log + Live Focus Stopwatch */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            {/* Quick Log Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-0.5">
                Log time:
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
                  className="px-2.5 py-1.5 text-xs font-mono font-semibold rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400 hover:text-blue-700 dark:hover:border-blue-500 dark:hover:text-blue-400 transition-colors tabular-nums"
                >
                  {btn.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => onUpdateGoal({ loggedMinutes: 0 })}
                disabled={dailyGoal.loggedMinutes === 0}
                title="Reset today's logged study time"
                aria-label="Reset today's logged study time"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Live Study Session Stopwatch */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-200 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                <Clock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                {formatClock(elapsedSeconds)}
              </span>

              <button
                type="button"
                onClick={() => setSessionRunning((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl transition-colors ${
                  sessionRunning
                    ? 'bg-amber-600 text-white hover:bg-amber-700'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {sessionRunning ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{elapsedSeconds > 0 ? 'Resume' : 'Start Session'}</span>
                  </>
                )}
              </button>

              {elapsedSeconds > 0 && (
                <button
                  type="button"
                  onClick={handleSaveSession}
                  className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                >
                  Save to Today
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
