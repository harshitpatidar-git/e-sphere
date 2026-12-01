import { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  FlaskConical,
  GraduationCap,
  Play,
  Printer,
  Youtube,
} from 'lucide-react';
import type { Subject, Topic } from '../types/esphere';
import { buildSafeEmbedUrl, buildSafeWatchUrl } from '../utils/youtube';
import { topicToMarkdown, triggerMarkdownDownload } from '../utils/markdown';
import { SandboxHost } from './sandboxes/SandboxHost';

type WorkspaceTab = 'video' | 'notes' | 'detailed' | 'exam' | 'sandbox';

interface TopicWorkspaceProps {
  topic: Topic;
  subject: Subject;
  isCompleted: boolean;
  isBookmarked: boolean;
  onToggleComplete: () => void;
  onToggleBookmark: () => void;
  onBackToOverview?: () => void;
  onEditTopic?: () => void;
}

export function TopicWorkspace({
  topic,
  subject,
  isCompleted,
  isBookmarked,
  onToggleComplete,
  onToggleBookmark,
  onBackToOverview,
}: TopicWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('video');
  const [showInlinePlayer, setShowInlinePlayer] = useState<boolean>(true);
  const [usePrivacyEmbed, setUsePrivacyEmbed] = useState<boolean>(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({});

  const safeEmbedUrl = buildSafeEmbedUrl(topic.video.videoId, {
    privacyEnhanced: usePrivacyEmbed,
  });
  const safeWatchUrl = buildSafeWatchUrl(topic.video.videoId) ?? topic.video.youtubeUrl;

  const handleCopySnippet = async (code: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedIndex(idx);
      window.setTimeout(() => setCopiedIndex(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleExportMd = () => {
    const md = topicToMarkdown(topic, subject);
    triggerMarkdownDownload(`${subject.shortName}-${topic.title}.md`, md);
  };

  const toggleCard = (id: string) => {
    setRevealedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revealAllCards = (open: boolean) => {
    const next: Record<string, boolean> = {};
    for (const fc of topic.flashcards) {
      next[fc.id] = open;
    }
    setRevealedCards(next);
  };

  const detailedNotes = topic.detailedNotes ?? [];

  const tabs: { id: WorkspaceTab; label: string; icon: typeof Youtube }[] = [
    { id: 'video', label: 'Best Video', icon: Youtube },
    { id: 'notes', label: 'Short Notes & Code', icon: BookOpen },
    { id: 'detailed', label: 'Long / Detailed Notes', icon: FileText },
    { id: 'exam', label: 'Exam Notes & Flashcards', icon: GraduationCap },
    ...(topic.sandboxKey ? [{ id: 'sandbox' as const, label: 'Interactive Sandbox', icon: FlaskConical }] : []),
  ];

  // Keep activeTab valid when switching from a sandbox topic to a non-sandbox topic
  const resolvedTab: WorkspaceTab =
    activeTab === 'sandbox' && !topic.sandboxKey ? 'video' : activeTab;

  return (
    <article className="space-y-5 sm:space-y-6 print-sheet">
      {/* Topic Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          {onBackToOverview && (
            <>
              <button
                type="button"
                onClick={onBackToOverview}
                className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors no-print"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Dashboard</span>
              </button>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span className="font-mono font-medium text-blue-700 dark:text-blue-400">{subject.code}</span>
          <span aria-hidden="true">/</span>
          <span>{subject.name}</span>
          {subject.degreeTracks && subject.degreeTracks.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>{subject.degreeTracks.join(' / ')}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>{topic.difficulty}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{topic.estimatedMinutes} min study</span>
        </div>

        <div className="mt-2.5 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="max-w-3xl">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
              {topic.title}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {topic.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
            <a
              href={safeWatchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors whitespace-nowrap"
            >
              <Youtube className="w-4 h-4" />
              <span>Watch on YouTube</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>

            <button
              type="button"
              onClick={onToggleComplete}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                isCompleted
                  ? 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleBookmark}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                isBookmarked
                  ? 'bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950/50 dark:border-blue-800 dark:text-blue-300'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
              <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </button>

            <button
              type="button"
              onClick={handleExportMd}
              title="Downloads Short Notes, Long Detailed Notes, Code Snippets, and Exam Cheat Sheet as Markdown"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>Download .md</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              <span>Print Sheet</span>
            </button>
          </div>
        </div>

        {/* Workspace Section Tabs */}
        <div
          role="tablist"
          aria-label="Study workspace sections"
          className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 no-print"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = resolvedTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-blue-600 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: Hand-Filtered Best YouTube Video */}
      {resolvedTab === 'video' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-blue-700 dark:text-blue-400">Curated Best Lecture</span>
                <span aria-hidden="true">·</span>
                <span>{topic.video.channel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{topic.video.duration}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {topic.video.title}
              </h2>
            </div>

            {showInlinePlayer && safeEmbedUrl ? (
              <div className="aspect-video w-full rounded-lg overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800">
                <iframe
                  key={`${topic.video.videoId}-${usePrivacyEmbed ? 'nc' : 'std'}`}
                  src={safeEmbedUrl}
                  title={topic.video.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            ) : (
              <div className="rounded-lg bg-slate-950 text-white p-8 flex flex-col items-start justify-between gap-6 border border-slate-800">
                <div className="space-y-2 max-w-xl">
                  <p className="text-xs font-mono text-slate-400">
                    Video ID: {topic.video.videoId} · {topic.video.duration}
                  </p>
                  <p className="text-base font-semibold leading-snug">{topic.video.title}</p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Load the privacy-enhanced inline player inside E-Sphere or open the verified lecture directly on YouTube.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowInlinePlayer(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors whitespace-nowrap"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Load Inline Player</span>
                  </button>
                  <a
                    href={safeWatchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg border border-slate-700 text-slate-100 hover:bg-slate-800 transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Watch on YouTube</span>
                  </a>
                </div>
              </div>
            )}

            {showInlinePlayer && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowInlinePlayer(false)}
                    className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                  >
                    Hide Inline Player
                  </button>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                  <button
                    type="button"
                    onClick={() => setUsePrivacyEmbed((prev) => !prev)}
                    className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                  >
                    {usePrivacyEmbed ? 'Use Standard YouTube Player' : 'Try Privacy-Enhanced Player'}
                  </button>
                </div>
                <a
                  href={safeWatchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-400"
                >
                  <span>Open on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                Why This Single Video Was Picked
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {topic.video.rationale}
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Chapter Timestamps
            </h3>
            {topic.video.chapters.length > 0 ? (
              <ol className="divide-y divide-slate-100 dark:divide-slate-800">
                {topic.video.chapters.map((ch, idx) => (
                  <li key={`${ch.time}-${idx}`} className="py-2.5 flex items-start gap-3 text-xs">
                    <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums shrink-0 pt-0.5">
                      {ch.time}
                    </span>
                    <span className="text-slate-700 dark:text-slate-300 leading-relaxed">{ch.label}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Full uninterrupted lecture walkthrough.
              </p>
            )}

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ready for quick revision or hands-on practice?
              </p>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('notes')}
                  className="w-full px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-left"
                >
                  Open Short Notes &amp; Code Snippets -&gt;
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('detailed')}
                  className="w-full px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-left"
                >
                  Read Long / Detailed Notes -&gt;
                </button>
                {topic.sandboxKey && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('sandbox')}
                    className="w-full px-3.5 py-2 text-xs font-semibold rounded-lg bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 text-left"
                  >
                    Launch Interactive Concept Sandbox -&gt;
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: Short Notes & Code */}
      {resolvedTab === 'notes' && (
        <section className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
            <div className="space-y-2 max-w-3xl">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Conceptual Summary
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {topic.summary}
              </p>
            </div>

            {topic.keyTakeaways.length > 0 && (
              <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  Key Takeaways
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 max-w-3xl">
                  {topic.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400 pt-0.5 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {topic.codeSnippets.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Reference Code Snippets
              </h2>
              <div className="space-y-5">
                {topic.codeSnippets.map((snippet, idx) => (
                  <div key={`${snippet.title}-${idx}`} className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {snippet.title}
                        </span>
                        <span className="text-slate-400">·</span>
                        <span className="font-mono text-slate-500 dark:text-slate-400">
                          {snippet.language}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopySnippet(snippet.code, idx)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap no-print"
                      >
                        {copiedIndex === idx ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Code</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-4 rounded-lg bg-slate-950 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed">
                      <code>{snippet.code}</code>
                    </pre>
                  </div>
                ))}
              </div>
            </div>
          )}

          {topic.complexityTable.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Complexity & Trade-Off Comparison
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                      <th className="py-2.5 pr-4 font-semibold">Operation / Policy</th>
                      <th className="py-2.5 px-3 font-semibold">Best / Primary</th>
                      <th className="py-2.5 px-3 font-semibold">Average / Behavior</th>
                      <th className="py-2.5 px-3 font-semibold">Worst / Trade-off</th>
                      <th className="py-2.5 pl-3 font-semibold">Space / Structure</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono tabular-nums">
                    {topic.complexityTable.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 pr-4 font-sans font-semibold text-slate-900 dark:text-slate-100">
                          {row.operation}
                        </td>
                        <td className="py-2.5 px-3 text-emerald-700 dark:text-emerald-400">{row.best}</td>
                        <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">{row.average}</td>
                        <td className="py-2.5 px-3 text-amber-700 dark:text-amber-400">{row.worst}</td>
                        <td className="py-2.5 pl-3 text-slate-600 dark:text-slate-400">{row.space}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      )}

      {/* TAB 2.5: Long / Detailed Study Notes */}
      {resolvedTab === 'detailed' && (
        <section className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="space-y-1 max-w-2xl">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Complete Long / Detailed Study Notes
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Deep textbook-grade walkthrough for university semester exams (B.Tech CSE, BCA, MCA), GATE CS, and UGC NET CS.
                </p>
              </div>
              <button
                type="button"
                onClick={handleExportMd}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap no-print"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Full Pack (.md)</span>
              </button>
            </div>

            {detailedNotes.length > 0 ? (
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {detailedNotes.map((section, idx) => (
                  <div key={`${section.heading}-${idx}`} className={idx === 0 ? 'pb-6 space-y-3' : 'py-6 space-y-3'}>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {section.heading}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
                      {section.content}
                    </p>
                    {section.keyPoints && section.keyPoints.length > 0 && (
                      <ul className="pt-1 space-y-2 text-sm text-slate-700 dark:text-slate-300 max-w-3xl">
                        {section.keyPoints.map((kp, kpIdx) => (
                          <li key={kpIdx} className="flex items-start gap-2.5">
                            <span className="font-mono text-xs text-slate-400 pt-0.5">-</span>
                            <span className="leading-relaxed">{kp}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-2 max-w-3xl">
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {topic.summary}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Switch to Short Notes &amp; Code or Exam Notes for concise takeaways, code snippets, and flashcards.
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB 3: Important Exam Notes & Viva Flashcards */}
      {resolvedTab === 'exam' && (
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                High-Yield Exam Cheat Sheet
              </h2>
              <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                {topic.examCheatSheet.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400 pt-1 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Common Mistakes to Avoid
              </h2>
              <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                {topic.commonMistakes.map((mistake, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="font-mono text-xs font-semibold text-amber-700 dark:text-amber-400 pt-1">
                      !
                    </span>
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Viva & Technical Interview Flashcards
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Click any question card to reveal or hide the reference answer.
                </p>
              </div>
              <div className="flex items-center gap-2 no-print">
                <button
                  type="button"
                  onClick={() => revealAllCards(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Reveal All</span>
                </button>
                <button
                  type="button"
                  onClick={() => revealAllCards(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Hide All</span>
                </button>
              </div>
            </div>

            {topic.flashcards.length > 0 ? (
              <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800">
                {topic.flashcards.map((card, idx) => {
                  const open = Boolean(revealedCards[card.id]);
                  return (
                    <div key={card.id} className="py-4">
                      <button
                        type="button"
                        onClick={() => toggleCard(card.id)}
                        className="w-full flex items-start justify-between gap-4 text-left group"
                      >
                        <div className="space-y-1">
                          <span className="text-xs font-mono text-slate-400">
                            Question {idx + 1} of {topic.flashcards.length}
                          </span>
                          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                            {card.question}
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-blue-700 dark:text-blue-400 shrink-0 pt-1 whitespace-nowrap">
                          {open ? 'Hide Answer' : 'Reveal Answer'}
                        </span>
                      </button>

                      {open && (
                        <div className="mt-3 p-4 rounded-lg bg-slate-50 dark:bg-slate-800/70 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                          {card.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No flashcards added for this topic yet. Curators can attach Q&A cards via Curator Studio.
              </p>
            )}
          </div>
        </section>
      )}

      {/* TAB 4: Interactive CS Concept Sandbox */}
      {resolvedTab === 'sandbox' && topic.sandboxKey && (
        <section>
          <SandboxHost sandboxKey={topic.sandboxKey} />
        </section>
      )}
    </article>
  );
}
