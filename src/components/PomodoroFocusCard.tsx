import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Coffee,
  Pause,
  Play,
  RotateCcw,
  Timer,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Subject, Topic } from '../types/esphere';

type PomodoroPhase = 'focus' | 'short-break' | 'long-break';

const FOCUS_PRESETS = [15, 25, 45, 50] as const;
const SHORT_BREAK_MINUTES = 5;
const LONG_BREAK_MINUTES = 15;

interface CompletedSessionNotice {
  minutes: number;
  topicTitle: string;
  at: string;
}

interface PomodoroFocusCardProps {
  subjects: Subject[];
  topics: Topic[];
  defaultTopicId: string | null;
  onLogFocusMinutes: (minutes: number) => void;
  onOpenTopic: (topicId: string) => void;
}

function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function playCompletionChime(): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5 gentle triad
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = ctx.currentTime + idx * 0.14;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.09, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.42);
    });
  } catch {
    // Ignore audio context restrictions when autoplay is blocked
  }
}

export function PomodoroFocusCard({
  subjects,
  topics,
  defaultTopicId,
  onLogFocusMinutes,
  onOpenTopic,
}: PomodoroFocusCardProps) {
  const [phase, setPhase] = useState<PomodoroPhase>('focus');
  const [focusMinutes, setFocusMinutes] = useState<number>(25);
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [completedCycles, setCompletedCycles] = useState<number>(0);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    defaultTopicId ?? topics[0]?.id ?? ''
  );
  const [lastLogged, setLastLogged] = useState<CompletedSessionNotice | null>(null);
  const [breakNotice, setBreakNotice] = useState<string>('');

  // Keep selected topic valid if topics list changes
  useEffect(() => {
    if (!topics.some((t) => t.id === selectedTopicId)) {
      setSelectedTopicId(defaultTopicId ?? topics[0]?.id ?? '');
    }
  }, [topics, defaultTopicId, selectedTopicId]);

  const selectedTopic = useMemo(
    () => topics.find((t) => t.id === selectedTopicId) ?? topics[0] ?? null,
    [topics, selectedTopicId]
  );

  const groupedTopics = useMemo(() => {
    return subjects
      .map((sub) => ({
        subject: sub,
        items: topics.filter((t) => t.subjectId === sub.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [subjects, topics]);

  const phaseTotalSeconds =
    phase === 'focus'
      ? focusMinutes * 60
      : phase === 'short-break'
        ? SHORT_BREAK_MINUTES * 60
        : LONG_BREAK_MINUTES * 60;

  const elapsedSeconds = Math.max(0, phaseTotalSeconds - secondsLeft);
  const progressRatio = phaseTotalSeconds > 0 ? elapsedSeconds / phaseTotalSeconds : 0;

  // Refs for clean completion callback inside interval without stale closures
  const completionHandledRef = useRef<boolean>(false);

  const finalizeFocusSession = useCallback(
    (minutesToLog: number) => {
      const cleanMins = Math.max(1, Math.round(minutesToLog));
      onLogFocusMinutes(cleanMins);

      if (soundEnabled) {
        playCompletionChime();
      }

      const nextCycles = completedCycles + 1;
      setCompletedCycles(nextCycles);
      setLastLogged({
        minutes: cleanMins,
        topicTitle: selectedTopic?.title ?? 'Computer Science Study',
        at: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
      setBreakNotice('');

      const nextPhase: PomodoroPhase = nextCycles % 4 === 0 ? 'long-break' : 'short-break';
      setPhase(nextPhase);
      setSecondsLeft((nextPhase === 'long-break' ? LONG_BREAK_MINUTES : SHORT_BREAK_MINUTES) * 60);
      setIsRunning(false);
    },
    [completedCycles, onLogFocusMinutes, selectedTopic, soundEnabled]
  );

  const finalizeBreak = useCallback(() => {
    if (soundEnabled) {
      playCompletionChime();
    }
    setBreakNotice('Break finished — ready for your next focus session.');
    setPhase('focus');
    setSecondsLeft(focusMinutes * 60);
    setIsRunning(false);
  }, [focusMinutes, soundEnabled]);

  useEffect(() => {
    if (!isRunning) return;
    completionHandledRef.current = false;

    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRunning]);

  // Trigger automatic completion when countdown hits 00:00
  useEffect(() => {
    if (secondsLeft === 0 && isRunning && !completionHandledRef.current) {
      completionHandledRef.current = true;
      if (phase === 'focus') {
        finalizeFocusSession(focusMinutes);
      } else {
        finalizeBreak();
      }
    }
  }, [secondsLeft, isRunning, phase, focusMinutes, finalizeFocusSession, finalizeBreak]);

  const handleSelectPhase = (nextPhase: PomodoroPhase) => {
    setIsRunning(false);
    setPhase(nextPhase);
    setBreakNotice('');
    if (nextPhase === 'focus') {
      setSecondsLeft(focusMinutes * 60);
    } else if (nextPhase === 'short-break') {
      setSecondsLeft(SHORT_BREAK_MINUTES * 60);
    } else {
      setSecondsLeft(LONG_BREAK_MINUTES * 60);
    }
  };

  const handleSelectFocusDuration = (mins: number) => {
    setIsRunning(false);
    setFocusMinutes(mins);
    setPhase('focus');
    setSecondsLeft(mins * 60);
    setBreakNotice('');
  };

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(phaseTotalSeconds);
    setBreakNotice('');
  };

  const handleFinishEarlyAndLog = () => {
    if (phase !== 'focus' || elapsedSeconds < 10) return;
    const loggedMins = Math.max(1, Math.round(elapsedSeconds / 60));
    finalizeFocusSession(loggedMins);
  };

  // SVG countdown ring geometry
  const ringRadius = 58;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset = ringCircumference * (1 - Math.min(1, Math.max(0, progressRatio)));
  const isBreak = phase !== 'focus';
  const strokeClass = isBreak
    ? 'stroke-emerald-500'
    : isRunning
      ? 'stroke-blue-600 dark:stroke-blue-500'
      : 'stroke-slate-400 dark:stroke-slate-600';

  return (
    <section
      aria-label="Pomodoro Focus Timer"
      className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-5"
    >
      {/* Top Header + Sound Toggle */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            {isBreak ? (
              <Coffee className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            ) : (
              <Timer className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
            )}
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
              Pomodoro Focus Timer
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Pick a CS topic and auto-log completed focus minutes to your daily goal.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
            {completedCycles} {completedCycles === 1 ? 'session' : 'sessions'}
          </span>
          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-label={soundEnabled ? 'Mute completion chime' : 'Enable completion chime'}
            title={soundEnabled ? 'Completion chime on' : 'Completion chime muted'}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Mode Tabs + Focus Length Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Pomodoro timer mode"
          className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl"
        >
          {(
            [
              ['focus', 'Focus'],
              ['short-break', 'Break 5m'],
              ['long-break', 'Long 15m'],
            ] as const
          ).map(([id, label]) => {
            const active = phase === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => handleSelectPhase(id)}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {phase === 'focus' && (
          <div
            role="group"
            aria-label="Focus duration presets"
            className="inline-flex items-center gap-1"
          >
            {FOCUS_PRESETS.map((mins) => {
              const active = focusMinutes === mins;
              return (
                <button
                  key={mins}
                  type="button"
                  onClick={() => handleSelectFocusDuration(mins)}
                  className={`px-2 py-1 text-[11px] font-mono font-semibold rounded-lg border transition-colors tabular-nums whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  {mins}m
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Center Stage: Countdown Ring + Topic Selector & Controls */}
      <div className="flex flex-col sm:flex-row items-center gap-5">
        {/* SVG Countdown Dial */}
        <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 136 136" aria-hidden="true">
            <circle
              cx="68"
              cy="68"
              r={ringRadius}
              fill="none"
              strokeWidth="10"
              className="stroke-slate-200 dark:stroke-slate-800"
            />
            <circle
              cx="68"
              cy="68"
              r={ringRadius}
              fill="none"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={strokeDashoffset}
              className={`${strokeClass} transition-[stroke-dashoffset] duration-300`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <span className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums leading-none">
              {formatCountdown(secondsLeft)}
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-1">
              {phase === 'focus'
                ? isRunning
                  ? 'Focusing'
                  : 'Ready'
                : phase === 'short-break'
                  ? 'Short Break'
                  : 'Long Break'}
            </span>
          </div>
        </div>

        {/* Right Controls: Topic Picker + Playback Actions */}
        <div className="flex-1 min-w-0 w-full space-y-3.5">
          {/* Topic Selector */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <label
                htmlFor="pomodoro-topic-select"
                className="font-semibold text-slate-700 dark:text-slate-200"
              >
                Focus Topic
              </label>
              {selectedTopic && (
                <button
                  type="button"
                  onClick={() => onOpenTopic(selectedTopic.id)}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                >
                  <span>Open Chapter</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              )}
            </div>

            <select
              id="pomodoro-topic-select"
              value={selectedTopicId}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {groupedTopics.map(({ subject, items }) => (
                <optgroup key={subject.id} label={`${subject.code} · ${subject.shortName}`}>
                  {items.map((topic) => (
                    <option key={topic.id} value={topic.id}>
                      {topic.title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {/* Primary + Secondary Timer Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setBreakNotice('');
                setIsRunning((prev) => !prev);
              }}
              className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                isRunning
                  ? 'bg-amber-600 text-white hover:bg-amber-700'
                  : isBreak
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isRunning ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>
                    {elapsedSeconds > 0
                      ? 'Resume'
                      : isBreak
                        ? 'Start Break'
                        : 'Start Focus'}
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={elapsedSeconds === 0 && !isRunning}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            {phase === 'focus' && elapsedSeconds >= 10 && (
              <button
                type="button"
                onClick={handleFinishEarlyAndLog}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Log Now</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Footer Feedback Line (Auto-Log Confirmation / Auto-Log Info) */}
      <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
        {lastLogged ? (
          <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 min-w-0">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              Auto-logged <strong className="font-mono tabular-nums">+{lastLogged.minutes}m</strong> for{' '}
              <span className="font-semibold">{lastLogged.topicTitle}</span> · {lastLogged.at}
            </span>
          </div>
        ) : breakNotice ? (
          <div className="flex items-center gap-1.5 text-blue-700 dark:text-blue-400 min-w-0">
            <Timer className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{breakNotice}</span>
          </div>
        ) : (
          <span className="text-slate-500 dark:text-slate-400 truncate">
            {phase === 'focus'
              ? `Completing this ${focusMinutes}m session auto-logs +${focusMinutes}m to your Daily Goal.`
              : 'Breaks recharge focus and are not added to your daily study goal.'}
          </span>
        )}
      </div>
    </section>
  );
}
