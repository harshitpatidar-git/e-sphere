import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import type { BootstrapData, CuratorAuthStatus, SandboxKey, Subject, Topic } from '../types/esphere';
import {
  createSubjectApi,
  deleteTopicApi,
  fetchCuratorStatus,
  loginCurator,
  logoutCurator,
  publishTopicApi,
  setupCuratorPasscode,
} from '../services/api';
import { parseAndValidateYouTubeUrl } from '../utils/youtube';

interface CuratorStudioModalProps {
  open: boolean;
  onClose: () => void;
  subjects: Subject[];
  topics: Topic[];
  curatorToken: string | null;
  onTokenChange: (token: string | null) => void;
  onDataUpdated: (data: BootstrapData, selectTopicId?: string) => void;
}

type StudioTab = 'topic' | 'subject' | 'manage';

const SANDBOX_OPTIONS: { value: '' | SandboxKey; label: string }[] = [
  { value: '', label: 'None (Lecture + Notes only)' },
  { value: 'big-o', label: 'Big-O Growth Explorer' },
  { value: 'sorting', label: 'Comparison Sort Stepper' },
  { value: 'cpu-scheduling', label: 'CPU Scheduling Gantt Simulator' },
  { value: 'normalization', label: 'Database Normalization Stepper' },
  { value: 'tcp-handshake', label: 'TCP 3-Way Handshake State Machine' },
  { value: 'oop-dispatch', label: 'OOP Dynamic Dispatch Explorer' },
];

export function CuratorStudioModal({
  open,
  onClose,
  subjects,
  topics,
  curatorToken,
  onTokenChange,
  onDataUpdated,
}: CuratorStudioModalProps) {
  const [authStatus, setAuthStatus] = useState<(CuratorAuthStatus & { authenticated: boolean }) | null>(null);
  const [passcode, setPasscode] = useState<string>('');
  const [confirmPasscode, setConfirmPasscode] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [busy, setBusy] = useState<boolean>(false);

  const [tab, setTab] = useState<StudioTab>('topic');
  const [editingTopicId, setEditingTopicId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [formError, setFormError] = useState<string>('');

  // Subject form state
  const [subName, setSubName] = useState<string>('');
  const [subShort, setSubShort] = useState<string>('');
  const [subCode, setSubCode] = useState<string>('CS-410');
  const [subDesc, setSubDesc] = useState<string>('');
  const [subFocus, setSubFocus] = useState<string>('');

  // Topic form state
  const [subjectId, setSubjectId] = useState<string>(subjects[0]?.id ?? 'dsa');
  const [title, setTitle] = useState<string>('');
  const [subtitle, setSubtitle] = useState<string>('');
  const [difficulty, setDifficulty] = useState<Topic['difficulty']>('Intermediate');
  const [estimatedMinutes, setEstimatedMinutes] = useState<number>(35);
  const [sandboxKey, setSandboxKey] = useState<'' | SandboxKey>('');
  const [videoTitle, setVideoTitle] = useState<string>('');
  const [youtubeUrl, setYoutubeUrl] = useState<string>('');
  const [channel, setChannel] = useState<string>('');
  const [duration, setDuration] = useState<string>('15:00');
  const [rationale, setRationale] = useState<string>('');
  const [chaptersText, setChaptersText] = useState<string>('00:00 | Core Intuition\n05:30 | Walkthrough & Example');
  const [summary, setSummary] = useState<string>('');
  const [takeawaysText, setTakeawaysText] = useState<string>('');
  const [codeTitle, setCodeTitle] = useState<string>('Python Reference Implementation');
  const [codeLang, setCodeLang] = useState<string>('python');
  const [codeBody, setCodeBody] = useState<string>('');
  const [examNotesText, setExamNotesText] = useState<string>('');
  const [mistakesText, setMistakesText] = useState<string>('');
  const [flashcardsText, setFlashcardsText] = useState<string>('');

  useEffect(() => {
    if (!open) return;
    setAuthError('');
    setFormError('');
    setStatusMessage('');
    fetchCuratorStatus(curatorToken)
      .then((res) => {
        setAuthStatus(res);
        if (!res.authenticated && curatorToken) {
          onTokenChange(null);
        }
      })
      .catch(() => {
        setAuthError('Unable to reach Curator authentication service.');
      });
  }, [open, curatorToken, onTokenChange]);

  if (!open) return null;

  const isAuthenticated = Boolean(curatorToken && authStatus?.authenticated);
  const parsedUrlPreview = youtubeUrl.trim() ? parseAndValidateYouTubeUrl(youtubeUrl) : null;

  const resetTopicForm = () => {
    setEditingTopicId(null);
    setSubjectId(subjects[0]?.id ?? 'dsa');
    setTitle('');
    setSubtitle('');
    setDifficulty('Intermediate');
    setEstimatedMinutes(35);
    setSandboxKey('');
    setVideoTitle('');
    setYoutubeUrl('');
    setChannel('');
    setDuration('15:00');
    setRationale('');
    setChaptersText('00:00 | Core Intuition\n05:30 | Walkthrough & Example');
    setSummary('');
    setTakeawaysText('');
    setCodeTitle('Python Reference Implementation');
    setCodeLang('python');
    setCodeBody('');
    setExamNotesText('');
    setMistakesText('');
    setFlashcardsText('');
    setFormError('');
  };

  const loadTopicForEdit = (topic: Topic) => {
    setEditingTopicId(topic.id);
    setSubjectId(topic.subjectId);
    setTitle(topic.title);
    setSubtitle(topic.subtitle);
    setDifficulty(topic.difficulty);
    setEstimatedMinutes(topic.estimatedMinutes);
    setSandboxKey(topic.sandboxKey ?? '');
    setVideoTitle(topic.video.title);
    setYoutubeUrl(topic.video.youtubeUrl);
    setChannel(topic.video.channel);
    setDuration(topic.video.duration);
    setRationale(topic.video.rationale);
    setChaptersText(topic.video.chapters.map((c) => `${c.time} | ${c.label}`).join('\n'));
    setSummary(topic.summary);
    setTakeawaysText(topic.keyTakeaways.join('\n'));
    const firstCode = topic.codeSnippets[0];
    setCodeTitle(firstCode?.title ?? 'Reference Snippet');
    setCodeLang(firstCode?.language ?? 'python');
    setCodeBody(firstCode?.code ?? '');
    setExamNotesText(topic.examCheatSheet.join('\n'));
    setMistakesText(topic.commonMistakes.join('\n'));
    setFlashcardsText(topic.flashcards.map((fc) => `${fc.question} :: ${fc.answer}`).join('\n'));
    setFormError('');
    setStatusMessage('');
    setTab('topic');
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setBusy(true);
    try {
      if (authStatus?.mode === 'setup') {
        if (passcode.trim().length < 8) {
          setAuthError('Passcode must be at least 8 characters.');
          setBusy(false);
          return;
        }
        if (passcode !== confirmPasscode) {
          setAuthError('Passcodes do not match.');
          setBusy(false);
          return;
        }
        const res = await setupCuratorPasscode(passcode);
        onTokenChange(res.token);
        setAuthStatus({ mode: 'claimed', configured: true, authenticated: true });
      } else {
        const res = await loginCurator(passcode);
        onTokenChange(res.token);
        setAuthStatus((prev) => ({
          mode: prev?.mode ?? 'claimed',
          configured: true,
          authenticated: true,
        }));
      }
      setPasscode('');
      setConfirmPasscode('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    if (curatorToken) {
      await logoutCurator(curatorToken).catch(() => undefined);
    }
    onTokenChange(null);
    setAuthStatus((prev) => (prev ? { ...prev, authenticated: false } : null));
  };

  const handleCreateSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!curatorToken) return;
    setFormError('');
    setStatusMessage('');
    setBusy(true);
    try {
      const updated = await createSubjectApi(curatorToken, {
        name: subName.trim(),
        shortName: subShort.trim() || subName.trim().slice(0, 16),
        code: subCode.trim() || 'CS-410',
        description: subDesc.trim(),
        focusAreas: subFocus
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      });
      onDataUpdated(updated);
      setSubName('');
      setSubShort('');
      setSubDesc('');
      setSubFocus('');
      setStatusMessage('New Computer Science subject added and saved on the backend.');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not add subject.');
    } finally {
      setBusy(false);
    }
  };

  const handlePublishTopic = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!curatorToken) return;
    setFormError('');
    setStatusMessage('');

    const parsedYt = parseAndValidateYouTubeUrl(youtubeUrl);
    if (!parsedYt) {
      setFormError('Enter a valid YouTube link (https://www.youtube.com/watch?v=... or https://youtu.be/...).');
      return;
    }

    const chapters = chaptersText
      .split('\n')
      .map((line) => line.split('|').map((p) => p.trim()))
      .filter((parts) => parts.length >= 2 && parts[0] && parts[1])
      .map(([time, label]) => ({ time, label }));

    const flashcards = flashcardsText
      .split('\n')
      .map((line) => line.split('::').map((p) => p.trim()))
      .filter((parts) => parts.length >= 2 && parts[0] && parts[1])
      .map(([question, answer], idx) => ({
        id: `fc-curated-${Date.now()}-${idx}`,
        question,
        answer,
      }));

    const existingTopic = editingTopicId ? topics.find((t) => t.id === editingTopicId) : null;

    setBusy(true);
    try {
      const result = await publishTopicApi(
        curatorToken,
        {
          subjectId,
          title: title.trim(),
          subtitle: subtitle.trim(),
          difficulty,
          estimatedMinutes,
          ...(sandboxKey ? { sandboxKey } : {}),
          video: {
            title: videoTitle.trim() || title.trim(),
            youtubeUrl: parsedYt.watchUrl,
            videoId: parsedYt.videoId,
            channel: channel.trim() || 'Curated CS Channel',
            duration: duration.trim() || '15:00',
            rationale: rationale.trim(),
            chapters,
          },
          summary: summary.trim(),
          keyTakeaways: takeawaysText.split('\n').map((s) => s.trim()).filter(Boolean),
          codeSnippets: codeBody.trim()
            ? [{ title: codeTitle.trim() || 'Reference Code', language: codeLang, code: codeBody }]
            : existingTopic?.codeSnippets ?? [],
          complexityTable: existingTopic?.complexityTable ?? [],
          examCheatSheet: examNotesText.split('\n').map((s) => s.trim()).filter(Boolean),
          commonMistakes: mistakesText.split('\n').map((s) => s.trim()).filter(Boolean),
          flashcards,
        },
        editingTopicId ?? undefined
      );
      onDataUpdated(result.data, result.topic.id);
      setStatusMessage(
        editingTopicId
          ? `Updated "${result.topic.title}" and saved to server.`
          : `Published "${result.topic.title}" to E-Sphere curriculum.`
      );
      if (!editingTopicId) {
        resetTopicForm();
      }
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Failed to save topic.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteTopic = async (topicId: string) => {
    if (!curatorToken) return;
    setFormError('');
    setStatusMessage('');
    setBusy(true);
    try {
      const updated = await deleteTopicApi(curatorToken, topicId);
      onDataUpdated(updated);
      if (editingTopicId === topicId) resetTopicForm();
      setStatusMessage('Topic removed from curriculum.');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Failed to delete topic.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="curator-modal-title"
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div>
            <h2 id="curator-modal-title" className="text-lg font-bold text-slate-900 dark:text-white">
              Curator Studio
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isAuthenticated
                ? 'Server-verified curator session active in memory'
                : 'Sign in with your server curator passcode to publish subjects and topics'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:hover:text-white dark:hover:bg-slate-800"
              aria-label="Close Curator Studio"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {!isAuthenticated ? (
            <form onSubmit={handleAuthSubmit} className="max-w-md mx-auto py-4 space-y-4">
              <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                <Lock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h3 className="text-base font-bold">
                  {authStatus?.mode === 'setup'
                    ? 'First-Run Curator Passcode Setup'
                    : 'Unlock Curator Studio'}
                </h3>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {authStatus?.mode === 'setup'
                  ? 'No CURATOR_PASSCODE environment variable is set yet. Claim this workspace by setting a curator passcode (minimum 8 characters). It is salted and scrypt-hashed on the server.'
                  : authStatus?.mode === 'env'
                    ? 'Passcode verification is managed via the server CURATOR_PASSCODE environment secret.'
                    : 'Enter your curator passcode to mint a server-verified Bearer token for this browser session.'}
              </p>

              <div className="space-y-3">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  {authStatus?.mode === 'setup' ? 'Create Curator Passcode' : 'Curator Passcode'}
                  <input
                    type="password"
                    required
                    minLength={authStatus?.mode === 'setup' ? 8 : 1}
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder={authStatus?.mode === 'setup' ? 'Minimum 8 characters' : 'Enter passcode'}
                    className="mt-1 w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </label>

                {authStatus?.mode === 'setup' && (
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Confirm Passcode
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={confirmPasscode}
                      onChange={(e) => setConfirmPasscode(e.target.value)}
                      placeholder="Re-enter passcode"
                      className="mt-1 w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </label>
                )}
              </div>

              {authError && (
                <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">{authError}</p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="w-full px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                {busy
                  ? 'Verifying...'
                  : authStatus?.mode === 'setup'
                    ? 'Claim Passcode & Unlock Studio'
                    : 'Sign In to Curator Studio'}
              </button>
            </form>
          ) : (
            <>
              {/* Studio Tabs */}
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-lg">
                <button
                  type="button"
                  onClick={() => {
                    setTab('topic');
                    setStatusMessage('');
                    setFormError('');
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    tab === 'topic'
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {editingTopicId ? 'Edit Topic' : 'Publish Topic'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTab('subject');
                    setStatusMessage('');
                    setFormError('');
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    tab === 'subject'
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Add CS Subject
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTab('manage');
                    setStatusMessage('');
                    setFormError('');
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    tab === 'manage'
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Manage Topics ({topics.length})
                </button>
              </div>

              {statusMessage && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {formError && (
                <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 font-medium">
                  {formError}
                </div>
              )}

              {/* TAB: Publish / Edit Topic */}
              {tab === 'topic' && (
                <form onSubmit={handlePublishTopic} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {editingTopicId ? 'Editing Existing Topic' : 'Publish New Curated Topic'}
                    </h3>
                    {editingTopicId && (
                      <button
                        type="button"
                        onClick={resetTopicForm}
                        className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline"
                      >
                        Switch to New Topic
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Subject
                      <select
                        value={subjectId}
                        onChange={(e) => setSubjectId(e.target.value)}
                        className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                      >
                        {subjects.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.code} — {s.name}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Difficulty &amp; Study Minutes
                      <div className="mt-1 flex gap-2">
                        <select
                          value={difficulty}
                          onChange={(e) => setDifficulty(e.target.value as Topic['difficulty'])}
                          className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                        >
                          <option value="Foundational">Foundational</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Advanced">Advanced</option>
                        </select>
                        <input
                          type="number"
                          min={5}
                          max={240}
                          value={estimatedMinutes}
                          onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
                          className="w-20 px-2.5 py-2 text-xs font-mono tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                        />
                      </div>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Topic Title *
                      <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g., Dynamic Programming & Memoization"
                        className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                      />
                    </label>

                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Subtitle
                      <input
                        type="text"
                        value={subtitle}
                        onChange={(e) => setSubtitle(e.target.value)}
                        placeholder="e.g., Overlapping subproblems, optimal substructure"
                        className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                      />
                    </label>
                  </div>

                  <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-3">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                      <span>Hand-Filtered Best YouTube Video</span>
                      {youtubeUrl.trim() && (
                        <span
                          className={`font-mono ${
                            parsedUrlPreview ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {parsedUrlPreview ? `Valid ID: ${parsedUrlPreview.videoId}` : 'Invalid YouTube URL'}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        YouTube URL *
                        <input
                          type="url"
                          required
                          value={youtubeUrl}
                          onChange={(e) => setYoutubeUrl(e.target.value)}
                          placeholder="https://www.youtube.com/watch?v=..."
                          className="mt-1 w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                        />
                      </label>
                      <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        Video Title
                        <input
                          type="text"
                          value={videoTitle}
                          onChange={(e) => setVideoTitle(e.target.value)}
                          placeholder="Curated lecture headline"
                          className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                        />
                      </label>
                      <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        Channel Name
                        <input
                          type="text"
                          value={channel}
                          onChange={(e) => setChannel(e.target.value)}
                          placeholder="e.g., MIT OpenCourseWare"
                          className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                        />
                      </label>
                      <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        Duration
                        <input
                          type="text"
                          value={duration}
                          onChange={(e) => setDuration(e.target.value)}
                          placeholder="e.g., 18:45"
                          className="mt-1 w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                        />
                      </label>
                    </div>

                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Curator Rationale (Why this lecture was picked)
                      <input
                        type="text"
                        value={rationale}
                        onChange={(e) => setRationale(e.target.value)}
                        placeholder="Clear visual derivation with no fluff..."
                        className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                      />
                    </label>

                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Chapter Timestamps (one per line: MM:SS | Chapter Title)
                      <textarea
                        rows={2}
                        value={chaptersText}
                        onChange={(e) => setChaptersText(e.target.value)}
                        className="mt-1 w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                      />
                    </label>
                  </div>

                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Conceptual Summary *
                    <textarea
                      rows={3}
                      required
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder="Concise explanation of the core CS concept..."
                      className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                    />
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Key Takeaways (one bullet per line)
                      <textarea
                        rows={3}
                        value={takeawaysText}
                        onChange={(e) => setTakeawaysText(e.target.value)}
                        placeholder="Time complexity breakdown...\nKey invariant..."
                        className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                      />
                    </label>
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      High-Yield Exam Notes (one per line)
                      <textarea
                        rows={3}
                        value={examNotesText}
                        onChange={(e) => setExamNotesText(e.target.value)}
                        placeholder="Formula or theorem frequently tested in GATE/UGC NET..."
                        className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Common Mistakes (one per line)
                      <textarea
                        rows={2}
                        value={mistakesText}
                        onChange={(e) => setMistakesText(e.target.value)}
                        className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                      />
                    </label>
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Viva Flashcards (Question :: Answer per line)
                      <textarea
                        rows={2}
                        value={flashcardsText}
                        onChange={(e) => setFlashcardsText(e.target.value)}
                        placeholder="Why use DP here? :: Overlapping subproblems allow O(n) memoization."
                        className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300 sm:col-span-2">
                      Code Snippet Title
                      <input
                        type="text"
                        value={codeTitle}
                        onChange={(e) => setCodeTitle(e.target.value)}
                        className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                      />
                    </label>
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Language
                      <select
                        value={codeLang}
                        onChange={(e) => setCodeLang(e.target.value)}
                        className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                      >
                        <option value="python">python</option>
                        <option value="sql">sql</option>
                        <option value="typescript">typescript</option>
                        <option value="cpp">cpp</option>
                      </select>
                    </label>
                  </div>

                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Reference Code Snippet (optional)
                    <textarea
                      rows={3}
                      value={codeBody}
                      onChange={(e) => setCodeBody(e.target.value)}
                      placeholder="def solve(nums): ..."
                      className="mt-1 w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                    />
                  </label>

                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Attach Interactive Sandbox (optional)
                    <select
                      value={sandboxKey}
                      onChange={(e) => setSandboxKey(e.target.value as '' | SandboxKey)}
                      className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                    >
                      {SANDBOX_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="pt-2 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={resetTopicForm}
                      className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      Clear Form
                    </button>
                    <button
                      type="submit"
                      disabled={busy}
                      className="px-5 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                      {busy ? 'Saving...' : editingTopicId ? 'Save Changes' : 'Publish Topic'}
                    </button>
                  </div>
                </form>
              )}

              {/* TAB: Add CS Subject */}
              {tab === 'subject' && (
                <form onSubmit={handleCreateSubject} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300 sm:col-span-2">
                      Subject Full Name *
                      <input
                        type="text"
                        required
                        value={subName}
                        onChange={(e) => setSubName(e.target.value)}
                        placeholder="e.g., Compiler Design & Formal Languages"
                        className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                      />
                    </label>
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Course Code
                      <input
                        type="text"
                        value={subCode}
                        onChange={(e) => setSubCode(e.target.value)}
                        placeholder="CS-410"
                        className="mt-1 w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Short Label
                      <input
                        type="text"
                        value={subShort}
                        onChange={(e) => setSubShort(e.target.value)}
                        placeholder="e.g., Compilers"
                        className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                      />
                    </label>
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Focus Areas (comma-separated)
                      <input
                        type="text"
                        value={subFocus}
                        onChange={(e) => setSubFocus(e.target.value)}
                        placeholder="Lexing, LL(1)/LR Parsing, SSA Optimization"
                        className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                      />
                    </label>
                  </div>

                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Description *
                    <textarea
                      rows={3}
                      required
                      value={subDesc}
                      onChange={(e) => setSubDesc(e.target.value)}
                      placeholder="Brief overview of what students master in this CS subject..."
                      className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                    />
                  </label>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={busy}
                      className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{busy ? 'Creating...' : 'Create Subject'}</span>
                    </button>
                  </div>
                </form>
              )}

              {/* TAB: Manage Existing Topics */}
              {tab === 'manage' && (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {topics.map((topic) => {
                    const sub = subjects.find((s) => s.id === topic.subjectId);
                    return (
                      <div key={topic.id} className="py-3 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                            {sub?.shortName ?? topic.subjectId} · {topic.video.channel}
                          </div>
                          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                            {topic.title}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => loadTopicForEdit(topic)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteTopic(topic.id)}
                            disabled={busy}
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 hover:border-rose-300"
                            aria-label={`Delete ${topic.title}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
