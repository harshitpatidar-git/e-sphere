import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileText,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import type { BootstrapData, PyqPaper } from '../types/esphere';
import { deletePyqApi, uploadPyqApi } from '../services/api';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const YEARS = Array.from({ length: 22 }, (_, i) => 2026 - i); // 2026 down to 2005

const PAPER_OPTIONS_BY_EXAM: Record<'ugc-net' | 'gate-cs', string[]> = {
  'ugc-net': ['Paper 2 (Code 87)', 'Paper 1', 'Combined (P1 + P2)'],
  'gate-cs': ['GATE CS'],
};

function formatFileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${bytes} B`;
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',').pop() ?? '' : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.readAsDataURL(file);
  });
}

interface PyqHubSectionProps {
  pyqs: PyqPaper[];
  curatorToken: string | null;
  onDataUpdated: (data: BootstrapData) => void;
}

export function PyqHubSection({ pyqs, curatorToken, onDataUpdated }: PyqHubSectionProps) {
  // Filter state
  const [filterExam, setFilterExam] = useState<'all' | 'ugc-net' | 'gate-cs'>('all');
  const [filterYear, setFilterYear] = useState<string>('all');
  const [filterMonth, setFilterMonth] = useState<string>('all');
  const [query, setQuery] = useState<string>('');

  // Upload form state (open to any student or educator)
  const [showUploadForm, setShowUploadForm] = useState<boolean>(true);
  const [examId, setExamId] = useState<'ugc-net' | 'gate-cs'>('ugc-net');
  const [paperLabel, setPaperLabel] = useState<string>('Paper 2 (Code 87)');
  const [year, setYear] = useState<number>(2025);
  const [month, setMonth] = useState<string>('June');
  const [shift, setShift] = useState<string>('Shift 1');
  const [title, setTitle] = useState<string>('');
  const [uploaderName, setUploaderName] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string>('');
  const [uploadSuccess, setUploadSuccess] = useState<string>('');

  const availableYears = useMemo(() => {
    const set = new Set<number>(pyqs.map((p) => p.year));
    return Array.from(set).sort((a, b) => b - a);
  }, [pyqs]);

  const filteredPyqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pyqs
      .filter((item) => {
        if (filterExam !== 'all' && item.examId !== filterExam) return false;
        if (filterYear !== 'all' && String(item.year) !== filterYear) return false;
        if (filterMonth !== 'all' && item.month !== filterMonth) return false;
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.paperLabel.toLowerCase().includes(q) ||
          item.month.toLowerCase().includes(q) ||
          String(item.year).includes(q) ||
          item.uploaderName.toLowerCase().includes(q) ||
          item.notes.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.year - a.year || MONTHS.indexOf(b.month) - MONTHS.indexOf(a.month));
  }, [pyqs, filterExam, filterYear, filterMonth, query]);

  const handleExamChange = (nextExam: 'ugc-net' | 'gate-cs') => {
    setExamId(nextExam);
    setPaperLabel(PAPER_OPTIONS_BY_EXAM[nextExam][0]);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError('');
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      setSelectedFile(null);
      return;
    }
    const lower = file.name.toLowerCase();
    if (!lower.endsWith('.pdf') && !lower.endsWith('.md') && !lower.endsWith('.txt')) {
      setUploadError('Only .pdf, .md, or .txt question paper files are supported.');
      setSelectedFile(null);
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setUploadError('File is larger than the 10 MB limit.');
      setSelectedFile(null);
      return;
    }
    setSelectedFile(file);
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploadError('');
    setUploadSuccess('');

    if (!selectedFile) {
      setUploadError('Please attach a .pdf, .md, or .txt question paper file before uploading.');
      return;
    }

    setSubmitting(true);
    try {
      const fileBase64 = await readFileAsBase64(selectedFile);
      const updated = await uploadPyqApi({
        examId,
        paperLabel,
        year,
        month,
        shift: shift.trim() || 'General Shift',
        title: title.trim() || `${examId === 'ugc-net' ? 'UGC NET' : 'GATE CS'} ${paperLabel} — ${month} ${year}`,
        uploaderName: uploaderName.trim() || 'Student Contributor',
        notes: notes.trim(),
        fileName: selectedFile.name,
        fileBase64,
      });
      onDataUpdated(updated);
      setTitle('');
      setNotes('');
      setSelectedFile(null);
      setUploadSuccess(`Uploaded "${month} ${year}" paper to the community PYQ archive.`);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Upload failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (pyqId: string) => {
    if (!curatorToken) return;
    try {
      const updated = await deletePyqApi(curatorToken, pyqId);
      onDataUpdated(updated);
    } catch {
      // Ignore error
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left / Main: Community PYQ Archive */}
      <div className="lg:col-span-8 space-y-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Previous Year Question Papers (PYQs)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Browse and download UGC NET &amp; GATE CS question papers organized by exam year and month.
              </p>
            </div>
            <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
              Showing <strong>{filteredPyqs.length}</strong> of {pyqs.length} papers
            </div>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="sm:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search year, month, topic, or contributor..."
                aria-label="Search previous year papers"
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <select
              aria-label="Filter by exam"
              value={filterExam}
              onChange={(e) => setFilterExam(e.target.value as 'all' | 'ugc-net' | 'gate-cs')}
              className="sm:col-span-3 px-2.5 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
            >
              <option value="all">All Exams</option>
              <option value="ugc-net">UGC NET CS</option>
              <option value="gate-cs">GATE CS</option>
            </select>

            <select
              aria-label="Filter by exam year"
              value={filterYear}
              onChange={(e) => setFilterYear(e.target.value)}
              className="sm:col-span-2 px-2.5 py-2 text-xs font-mono tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
            >
              <option value="all">All Years</option>
              {availableYears.map((yr) => (
                <option key={yr} value={String(yr)}>
                  {yr}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by exam month"
              value={filterMonth}
              onChange={(e) => setFilterMonth(e.target.value)}
              className="sm:col-span-2 px-2.5 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
            >
              <option value="all">All Months</option>
              {MONTHS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* PYQ List */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
          {filteredPyqs.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                No question papers match these filters yet
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Students and educators can upload missing exam sessions using the form on the right.
              </p>
            </div>
          ) : (
            filteredPyqs.map((paper) => (
              <div
                key={paper.id}
                className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                      {paper.month} {paper.year}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {paper.examId === 'ugc-net' ? 'UGC NET CS' : 'GATE CS'}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>{paper.paperLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{paper.shift}</span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {paper.title}
                  </h3>

                  {paper.notes && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {paper.notes}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums pt-0.5">
                    <span>Uploaded by {paper.uploaderName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{paper.fileExt.toUpperCase()} ({formatFileSize(paper.fileSizeBytes)})</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`/api/pyqs/${encodeURIComponent(paper.id)}/download`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Paper</span>
                  </a>
                  {curatorToken && (
                    <button
                      type="button"
                      onClick={() => handleDelete(paper.id)}
                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 hover:border-rose-300"
                      aria-label={`Remove ${paper.title}`}
                      title="Curator: Remove paper"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Right: Open Student & Community Paper Upload Form */}
      <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Upload a PYQ Paper
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Open to everyone—students can contribute official or memory-based papers with exam year &amp; month.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowUploadForm((prev) => !prev)}
            className="lg:hidden text-xs font-semibold text-blue-700 dark:text-blue-400 whitespace-nowrap"
          >
            {showUploadForm ? 'Hide' : 'Show'}
          </button>
        </div>

        {showUploadForm && (
          <form onSubmit={handleUploadSubmit} className="space-y-3.5">
            {uploadSuccess && (
              <div className="flex items-start gap-2 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{uploadSuccess}</span>
              </div>
            )}

            {uploadError && (
              <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 font-medium">
                {uploadError}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2.5">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Exam *
                <select
                  value={examId}
                  onChange={(e) => handleExamChange(e.target.value as 'ugc-net' | 'gate-cs')}
                  className="mt-1 w-full px-2.5 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  <option value="ugc-net">UGC NET CS</option>
                  <option value="gate-cs">GATE CS</option>
                </select>
              </label>

              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Paper *
                <select
                  value={paperLabel}
                  onChange={(e) => setPaperLabel(e.target.value)}
                  className="mt-1 w-full px-2.5 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  {PAPER_OPTIONS_BY_EXAM[examId].map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Exam Year *
                <select
                  value={year}
                  onChange={(e) => setYear(Number(e.target.value))}
                  className="mt-1 w-full px-2.5 py-2 text-xs font-mono tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  {YEARS.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Exam Month *
                <select
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  className="mt-1 w-full px-2.5 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  {MONTHS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Shift / Session
                <input
                  type="text"
                  value={shift}
                  onChange={(e) => setShift(e.target.value)}
                  placeholder="Shift 1 / Forenoon"
                  className="mt-1 w-full px-2.5 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </label>

              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Your Name (optional)
                <input
                  type="text"
                  value={uploaderName}
                  onChange={(e) => setUploaderName(e.target.value)}
                  placeholder="Student Contributor"
                  className="mt-1 w-full px-2.5 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </label>
            </div>

            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Paper Title *
              <input
                type="text"
                required
                minLength={4}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={`e.g., UGC NET CS Paper 2 — ${month} ${year} Question Paper`}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </label>

            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Topic Highlights / Answer Key Notes (optional)
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Includes official answer key, tough DBMS/TOC numericals..."
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </label>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Question Paper File (.pdf, .md, or .txt — max 10 MB) *
              </label>
              <label className="flex flex-col items-center justify-center gap-1.5 p-4 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 hover:border-blue-500 cursor-pointer transition-colors text-center">
                {selectedFile ? (
                  <>
                    <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 break-all">
                      {selectedFile.name}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                      {formatFileSize(selectedFile.size)} · Click to replace
                    </span>
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5 text-slate-400" />
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Choose PDF, Markdown, or Text file
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Validated safely on the Express server
                    </span>
                  </>
                )}
                <input
                  type="file"
                  accept=".pdf,.md,.txt,application/pdf,text/markdown,text/plain"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              <Upload className="w-4 h-4" />
              <span>{submitting ? 'Uploading Paper...' : 'Publish PYQ to Archive'}</span>
            </button>
          </form>
        )}
      </aside>
    </div>
  );
}
