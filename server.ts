import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import type { SandboxKey, Subject, Topic } from './src/types/esphere.ts';
import { parseAndValidateYouTubeUrl } from './src/utils/youtube.ts';
import {
  claimFirstRunPasscode,
  extractBearerFromRequest,
  getCuratorAuthStatus,
  requireCuratorAuth,
  revokeBearerToken,
  verifyBearerToken,
  verifyCuratorPasscode,
} from './server/auth.ts';
import {
  addPyqPaper,
  addSubject,
  deletePyqById,
  deleteTopicById,
  getBootstrapData,
  isValidTargetId,
  loadStore,
  resolvePyqDownload,
  toggleProgressItem,
  updateDailyGoal,
  upsertTopic,
} from './server/store.ts';

const VALID_SANDBOX_KEYS = new Set<SandboxKey>([
  'big-o',
  'sorting',
  'cpu-scheduling',
  'normalization',
  'tcp-handshake',
  'oop-dispatch',
]);

const VALID_DIFFICULTIES = new Set<Topic['difficulty']>([
  'Foundational',
  'Intermediate',
  'Advanced',
]);

const VALID_MONTHS = new Set([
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
]);

const VALID_EXAMS = new Set(['ugc-net', 'gate-cs']);
const VALID_PYQ_PAPERS = new Set([
  'Paper 1',
  'Paper 2 (Code 87)',
  'Combined (P1 + P2)',
  'GATE CS',
]);

const MAX_PYQ_BYTES = 10 * 1024 * 1024; // 10 MB
const uploadWindowTracker = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000; // 15 minutes
  const maxUploads = 15;
  const recent = (uploadWindowTracker.get(ip) ?? []).filter((ts) => now - ts < windowMs);
  if (recent.length >= maxUploads) {
    uploadWindowTracker.set(ip, recent);
    return true;
  }
  recent.push(now);
  uploadWindowTracker.set(ip, recent);
  return false;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function sanitizeStringList(value: unknown, maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => sanitizeString(item, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

function sanitizeDownloadFilename(raw: string, ext: 'pdf' | 'md' | 'txt'): string {
  const stem = raw
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  return `${stem || 'e-sphere-pyq'}.${ext}`;
}

async function startServer(): Promise<void> {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });
  app.use(express.json({ limit: '512kb' }));

  // Ensure initial store and seeded PYQ files are ready on boot
  loadStore();

  // --- Public Read APIs ---
  app.get('/api/bootstrap', (_req, res) => {
    res.json(getBootstrapData());
  });

  app.post('/api/progress/toggle', (req, res) => {
    const { kind, id } = req.body ?? {};
    const validKinds = new Set([
      'completedTopics',
      'bookmarkedTopics',
      'completedUnits',
      'bookmarkedUnits',
    ]);

    if (typeof kind !== 'string' || !validKinds.has(kind)) {
      res.status(400).json({ error: 'Invalid progress category.' });
      return;
    }

    const cleanId = sanitizeString(id, 120);
    const targetKind = kind.endsWith('Topics') ? 'topic' : 'unit';
    if (!cleanId || !isValidTargetId(targetKind, cleanId)) {
      res.status(404).json({ error: 'Target topic or exam unit not found.' });
      return;
    }

    const progress = toggleProgressItem(
      kind as 'completedTopics' | 'bookmarkedTopics' | 'completedUnits' | 'bookmarkedUnits',
      cleanId
    );
    res.json({ progress });
  });

  app.post('/api/daily-goal', (req, res) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const patch: { targetHours?: number; addMinutes?: number; loggedMinutes?: number } = {};

    if (body.targetHours !== undefined) {
      const val = Number(body.targetHours);
      if (!Number.isFinite(val) || val < 0.5 || val > 12) {
        res.status(400).json({ error: 'Target hours must be between 0.5 and 12 hours per day.' });
        return;
      }
      patch.targetHours = val;
    }

    if (body.addMinutes !== undefined) {
      const val = Number(body.addMinutes);
      if (!Number.isFinite(val) || val < -1440 || val > 1440) {
        res.status(400).json({ error: 'Invalid minutes increment.' });
        return;
      }
      patch.addMinutes = val;
    }

    if (body.loggedMinutes !== undefined) {
      const val = Number(body.loggedMinutes);
      if (!Number.isFinite(val) || val < 0 || val > 1440) {
        res.status(400).json({ error: 'Logged minutes must be between 0 and 1440.' });
        return;
      }
      patch.loggedMinutes = val;
    }

    const dailyGoal = updateDailyGoal(patch);
    res.json({ dailyGoal });
  });

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'e-sphere' });
  });

  // --- SEO: Dynamic robots.txt & sitemap.xml ---
  app.get('/robots.txt', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/+$/, '');
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${baseUrl}/sitemap.xml\n`
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/+$/, '');
    const escapeXml = (s: string) =>
      s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const urls = [
      `${baseUrl}/`,
      `${baseUrl}/?view=exams`,
      `${baseUrl}/?view=sandboxes`,
      `${baseUrl}/?view=plans`,
      `${baseUrl}/?view=bookmarks`,
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map((u) => `  <url><loc>${escapeXml(u)}</loc><changefreq>weekly</changefreq></url>`)
      .join('\n')}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  // --- Open Community PYQ Upload & Download APIs (students & educators) ---
  app.post('/api/pyqs', express.json({ limit: '15mb' }), (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ error: 'Too many uploads from this connection. Please wait a few minutes.' });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const examId = sanitizeString(body.examId, 20);
    const paperLabel = sanitizeString(body.paperLabel, 40);
    const year = Number(body.year);
    const month = sanitizeString(body.month, 20);
    const shift = sanitizeString(body.shift, 40) || 'General Shift';
    const title = sanitizeString(body.title, 140);
    const uploaderName = sanitizeString(body.uploaderName, 60) || 'Student Contributor';
    const notes = sanitizeString(body.notes, 600);
    const rawFileName = sanitizeString(body.fileName, 140);
    const fileBase64 = typeof body.fileBase64 === 'string' ? body.fileBase64.trim() : '';

    if (!VALID_EXAMS.has(examId)) {
      res.status(400).json({ error: 'Select either UGC NET CS or GATE CS.' });
      return;
    }
    if (!VALID_PYQ_PAPERS.has(paperLabel)) {
      res.status(400).json({ error: 'Select a valid paper category.' });
      return;
    }
    if (!Number.isInteger(year) || year < 2005 || year > 2030) {
      res.status(400).json({ error: 'Exam year must be a valid year between 2005 and 2030.' });
      return;
    }
    if (!VALID_MONTHS.has(month)) {
      res.status(400).json({ error: 'Select the month in which the exam took place.' });
      return;
    }
    if (title.length < 4) {
      res.status(400).json({ error: 'Paper title must be at least 4 characters.' });
      return;
    }
    if (!rawFileName || !fileBase64) {
      res.status(400).json({ error: 'Please attach a PDF, Markdown (.md), or Text (.txt) paper file.' });
      return;
    }

    const lowerName = rawFileName.toLowerCase();
    let fileExt: 'pdf' | 'md' | 'txt' | null = null;
    if (lowerName.endsWith('.pdf')) fileExt = 'pdf';
    else if (lowerName.endsWith('.md')) fileExt = 'md';
    else if (lowerName.endsWith('.txt')) fileExt = 'txt';

    if (!fileExt) {
      res.status(400).json({ error: 'Only .pdf, .md, and .txt question paper files are accepted.' });
      return;
    }

    // Strip optional data URI prefix if present
    const cleanedBase64 = fileBase64.includes(',') ? fileBase64.split(',').pop() ?? '' : fileBase64;
    const fileBuffer = Buffer.from(cleanedBase64, 'base64');

    if (fileBuffer.byteLength === 0) {
      res.status(400).json({ error: 'Uploaded file appears empty.' });
      return;
    }
    if (fileBuffer.byteLength > MAX_PYQ_BYTES) {
      res.status(413).json({ error: 'File exceeds the 10 MB upload limit.' });
      return;
    }

    // Magic-byte verification for PDF; null-byte rejection for text/markdown
    if (fileExt === 'pdf') {
      const magic = fileBuffer.subarray(0, 5).toString('ascii');
      if (magic !== '%PDF-') {
        res.status(400).json({ error: 'Uploaded .pdf file is invalid (missing PDF header signature).' });
        return;
      }
    } else if (fileBuffer.includes(0)) {
      res.status(400).json({ error: 'Text or Markdown files cannot contain binary data.' });
      return;
    }

    const safeFileName = sanitizeDownloadFilename(rawFileName, fileExt);
    const created = addPyqPaper(
      {
        examId: examId as 'ugc-net' | 'gate-cs',
        paperLabel,
        year,
        month,
        shift,
        title,
        uploaderName,
        notes,
        fileName: safeFileName,
        fileExt,
      },
      fileBuffer
    );

    res.status(201).json({ pyq: created, data: getBootstrapData() });
  });

  app.get('/api/pyqs/:id/download', (req, res) => {
    const pyqId = sanitizeString(req.params.id, 120);
    const resolved = resolvePyqDownload(pyqId);
    if (!resolved) {
      res.status(404).json({ error: 'Question paper file not found.' });
      return;
    }

    const contentType =
      resolved.fileExt === 'pdf' ? 'application/pdf' : 'text/plain; charset=utf-8';
    const safeAttachment = sanitizeDownloadFilename(resolved.fileName, resolved.fileExt);

    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename="${safeAttachment}"`);
    res.sendFile(resolved.filePath);
  });

  app.delete('/api/pyqs/:id', requireCuratorAuth, (req, res) => {
    const pyqId = sanitizeString(req.params.id, 120);
    const removed = deletePyqById(pyqId);
    if (!removed) {
      res.status(404).json({ error: 'PYQ record not found.' });
      return;
    }
    res.json({ ok: true, data: getBootstrapData() });
  });

  // --- Curator Authentication APIs ---
  app.get('/api/curator/status', (req, res) => {
    const status = getCuratorAuthStatus();
    const token = extractBearerFromRequest(req);
    const authenticated = Boolean(token && verifyBearerToken(token));
    res.json({ ...status, authenticated });
  });

  app.post('/api/curator/setup', (req, res) => {
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    const result = claimFirstRunPasscode(passcode);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.status(201).json({ token: result.token, mode: 'claimed' });
  });

  app.post('/api/curator/login', (req, res) => {
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    const result = verifyCuratorPasscode(passcode);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({ token: result.token });
  });

  app.post('/api/curator/logout', (req, res) => {
    const token = extractBearerFromRequest(req);
    if (token) {
      revokeBearerToken(token);
    }
    res.json({ ok: true });
  });

  // --- Protected Curator Mutation APIs ---
  app.post('/api/subjects', requireCuratorAuth, (req, res) => {
    const name = sanitizeString(req.body?.name, 100);
    const shortName = sanitizeString(req.body?.shortName, 24) || name.slice(0, 18);
    const code = sanitizeString(req.body?.code, 20) || 'CS-NEW';
    const description = sanitizeString(req.body?.description, 400);
    const focusAreas = sanitizeStringList(req.body?.focusAreas, 8, 60);

    if (name.length < 2 || description.length < 10) {
      res.status(400).json({ error: 'Subject name and a concise description (10+ chars) are required.' });
      return;
    }

    const store = loadStore();
    const baseId = slugify(name) || `subject-${Date.now()}`;
    const id = store.subjects.some((s) => s.id === baseId) ? `${baseId}-${Date.now().toString(36)}` : baseId;

    const subject: Subject = {
      id,
      code,
      name,
      shortName,
      description,
      focusAreas: focusAreas.length > 0 ? focusAreas : ['Core Theory', 'Hands-On Practice'],
    };

    addSubject(subject);
    res.status(201).json({ subject, data: getBootstrapData() });
  });

  function validateAndBuildTopic(body: Record<string, unknown>, existingId?: string): { ok: true; topic: Topic } | { ok: false; error: string } {
    const store = loadStore();
    const subjectId = sanitizeString(body.subjectId, 80);
    if (!store.subjects.some((s) => s.id === subjectId)) {
      return { ok: false, error: 'Selected subject does not exist.' };
    }

    const title = sanitizeString(body.title, 140);
    const subtitle = sanitizeString(body.subtitle, 220);
    if (title.length < 3) {
      return { ok: false, error: 'Topic title must be at least 3 characters.' };
    }

    const rawVideo = (body.video ?? {}) as Record<string, unknown>;
    const rawYoutubeUrl = sanitizeString(rawVideo.youtubeUrl, 500);
    const parsedVideo = parseAndValidateYouTubeUrl(rawYoutubeUrl);
    if (!parsedVideo) {
      return {
        ok: false,
        error: 'Please enter a valid YouTube video URL (youtube.com/watch?v=... or youtu.be/...).',
      };
    }

    const videoTitle = sanitizeString(rawVideo.title, 160) || title;
    const channel = sanitizeString(rawVideo.channel, 80) || 'Curated CS Channel';
    const duration = sanitizeString(rawVideo.duration, 24) || '15:00';
    const rationale =
      sanitizeString(rawVideo.rationale, 500) ||
      'Selected for clear conceptual depth and direct alignment with university and exam curricula.';

    const chapters = Array.isArray(rawVideo.chapters)
      ? rawVideo.chapters
          .map((ch) => {
            const item = ch as Record<string, unknown>;
            return {
              time: sanitizeString(item.time, 16),
              label: sanitizeString(item.label, 140),
            };
          })
          .filter((ch) => ch.time && ch.label)
          .slice(0, 12)
      : [];

    const difficulty = VALID_DIFFICULTIES.has(body.difficulty as Topic['difficulty'])
      ? (body.difficulty as Topic['difficulty'])
      : 'Intermediate';

    const estimatedRaw = Number(body.estimatedMinutes);
    const estimatedMinutes = Number.isFinite(estimatedRaw)
      ? Math.max(5, Math.min(240, Math.round(estimatedRaw)))
      : 35;

    const sandboxCandidate = sanitizeString(body.sandboxKey, 40) as SandboxKey;
    const sandboxKey = VALID_SANDBOX_KEYS.has(sandboxCandidate) ? sandboxCandidate : undefined;

    const summary = sanitizeString(body.summary, 2500);
    if (summary.length < 15) {
      return { ok: false, error: 'Please include a short conceptual summary (at least 15 characters).' };
    }

    const keyTakeaways = sanitizeStringList(body.keyTakeaways, 15, 320);
    const examCheatSheet = sanitizeStringList(body.examCheatSheet, 15, 320);
    const commonMistakes = sanitizeStringList(body.commonMistakes, 12, 320);

    const codeSnippets = Array.isArray(body.codeSnippets)
      ? body.codeSnippets
          .map((s) => {
            const item = s as Record<string, unknown>;
            return {
              title: sanitizeString(item.title, 120) || 'Reference Snippet',
              language: sanitizeString(item.language, 24) || 'python',
              code: typeof item.code === 'string' ? item.code.slice(0, 6000) : '',
            };
          })
          .filter((s) => s.code.trim().length > 0)
          .slice(0, 6)
      : [];

    const complexityTable = Array.isArray(body.complexityTable)
      ? body.complexityTable
          .map((r) => {
            const row = r as Record<string, unknown>;
            return {
              operation: sanitizeString(row.operation, 80),
              best: sanitizeString(row.best, 40),
              average: sanitizeString(row.average, 40),
              worst: sanitizeString(row.worst, 40),
              space: sanitizeString(row.space, 40),
            };
          })
          .filter((r) => r.operation)
          .slice(0, 12)
      : [];

    const flashcards = Array.isArray(body.flashcards)
      ? body.flashcards
          .map((fc, idx) => {
            const card = fc as Record<string, unknown>;
            return {
              id: sanitizeString(card.id, 60) || `fc-${Date.now()}-${idx}`,
              question: sanitizeString(card.question, 300),
              answer: sanitizeString(card.answer, 800),
            };
          })
          .filter((fc) => fc.question && fc.answer)
          .slice(0, 15)
      : [];

    const id = existingId || `${subjectId}-${slugify(title) || Date.now().toString(36)}`;

    const topic: Topic = {
      id,
      subjectId,
      title,
      subtitle: subtitle || 'Curated lecture, short notes, and exam revision sheet',
      difficulty,
      estimatedMinutes,
      ...(sandboxKey ? { sandboxKey } : {}),
      video: {
        title: videoTitle,
        youtubeUrl: parsedVideo.watchUrl,
        videoId: parsedVideo.videoId,
        channel,
        duration,
        rationale,
        chapters,
      },
      summary,
      keyTakeaways,
      codeSnippets,
      complexityTable,
      examCheatSheet,
      commonMistakes,
      flashcards,
      updatedAt: new Date().toISOString(),
    };

    return { ok: true, topic };
  }

  app.post('/api/topics', requireCuratorAuth, (req, res) => {
    const result = validateAndBuildTopic((req.body ?? {}) as Record<string, unknown>);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }

    const store = loadStore();
    if (store.topics.some((t) => t.id === result.topic.id)) {
      result.topic.id = `${result.topic.id}-${Date.now().toString(36)}`;
    }

    upsertTopic(result.topic);
    res.status(201).json({ topic: result.topic, data: getBootstrapData() });
  });

  app.put('/api/topics/:id', requireCuratorAuth, (req, res) => {
    const topicId = sanitizeString(req.params.id, 120);
    const store = loadStore();
    if (!store.topics.some((t) => t.id === topicId)) {
      res.status(404).json({ error: 'Topic not found.' });
      return;
    }

    const result = validateAndBuildTopic((req.body ?? {}) as Record<string, unknown>, topicId);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }

    upsertTopic(result.topic);
    res.json({ topic: result.topic, data: getBootstrapData() });
  });

  app.delete('/api/topics/:id', requireCuratorAuth, (req, res) => {
    const topicId = sanitizeString(req.params.id, 120);
    const removed = deleteTopicById(topicId);
    if (!removed) {
      res.status(404).json({ error: 'Topic not found.' });
      return;
    }
    res.json({ ok: true, data: getBootstrapData() });
  });

  // --- Frontend Serving (Vite Dev Middleware or Production Static Dist) ---
  const distDir = path.resolve(process.cwd(), 'dist');
  const useProdDist =
    process.argv.includes('--prod') ||
    process.env.NODE_ENV === 'production' ||
    (fs.existsSync(distDir) && process.env.FORCE_PROD === 'true');

  if (!useProdDist) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`E-Sphere server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start E-Sphere server:', err);
  process.exit(1);
});
