import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { SandboxKey } from '../types/esphere';
import { SANDBOX_CATALOG, SandboxHost } from './sandboxes/SandboxHost';

interface SandboxesViewProps {
  onJumpToTopic: (topicId: string) => void;
}

export function SandboxesView({ onJumpToTopic }: SandboxesViewProps) {
  const [activeKey, setActiveKey] = useState<SandboxKey>('big-o');
  const activeMeta = SANDBOX_CATALOG.find((item) => item.key === activeKey) ?? SANDBOX_CATALOG[0];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-6">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
            Interactive Computer Science Simulations
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
            CS Concept Sandboxes
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Manipulate algorithm inputs, scheduling queues, schema normal forms, TCP state segments, and vtable pointers directly to build durable engineering intuition.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onJumpToTopic(activeMeta.linkedTopicId)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap self-start md:self-auto"
        >
          <span>Open Linked Study Notes</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </section>

      {/* Sandbox Selector Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {SANDBOX_CATALOG.map((item) => {
          const active = item.key === activeKey;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setActiveKey(item.key)}
              className={`p-4 rounded-xl border text-left transition-colors ${
                active
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-blue-600 dark:border-blue-600'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 dark:bg-slate-900 dark:text-slate-100 dark:border-slate-800 dark:hover:border-slate-700'
              }`}
            >
              <div
                className={`text-[11px] font-mono ${
                  active ? 'text-blue-200' : 'text-blue-700 dark:text-blue-400'
                }`}
              >
                {item.subjectLabel}
              </div>
              <div className="mt-0.5 text-sm font-bold">{item.title}</div>
              <p
                className={`mt-1 text-xs leading-relaxed ${
                  active ? 'text-slate-200' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {item.summary}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Sandbox Stage */}
      <section aria-label={activeMeta.title}>
        <SandboxHost sandboxKey={activeKey} />
      </section>
    </div>
  );
}
