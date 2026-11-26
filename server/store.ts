import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type {
  BootstrapData,
  DailyStudyGoal,
  ProgressState,
  PyqPaper,
  Subject,
  Topic,
} from '../src/types/esphere.ts';
import { SEED_SUBJECTS, SEED_TOPICS } from './seed/coreCurriculum.ts';
import { SEED_EXAMS } from './seed/examSyllabi.ts';
import { SEED_PYQS } from './seed/pyqSeed.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_FILE = path.resolve(DATA_DIR, 'esphere-store.json');
export const PYQ_UPLOADS_DIR = path.resolve(DATA_DIR, 'pyq-uploads');

interface StoredPyqRecord extends PyqPaper {
  storedFileName: string;
}

interface PersistedStore {
  version: number;
  subjects: Subject[];
  topics: Topic[];
  pyqs: StoredPyqRecord[];
  progress: ProgressState;
  dailyGoal: DailyStudyGoal;
}

function getTodayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

function createDefaultDailyGoal(): DailyStudyGoal {
  return {
    targetHours: 2,
    loggedMinutes: 45,
    date: getTodayDateString(),
  };
}

function normalizeDailyGoal(raw?: Partial<DailyStudyGoal>): DailyStudyGoal {
  const today = getTodayDateString();
  if (!raw || typeof raw !== 'object') {
    return createDefaultDailyGoal();
  }
  const rawHours = Number(raw.targetHours);
  const targetHours =
    Number.isFinite(rawHours) && rawHours >= 0.5 && rawHours <= 12
      ? Math.round(rawHours * 2) / 2
      : 2;
  const isToday = raw.date === today;
  const rawMinutes = Number(raw.loggedMinutes);
  const loggedMinutes =
    isToday && Number.isFinite(rawMinutes) && rawMinutes >= 0
      ? Math.min(Math.round(rawMinutes), 1440)
      : 0;
  return {
    targetHours,
    loggedMinutes,
    date: today,
  };
}

const DEFAULT_PROGRESS: ProgressState = {
  completedTopics: ['dsa-asymptotic-big-o'],
  bookmarkedTopics: ['dbms-normalization', 'os-cpu-scheduling'],
  completedUnits: ['net-p1-u1', 'gate-ga'],
  bookmarkedUnits: ['net-p2-u4', 'gate-s5-algo'],
};

let memoryStore: PersistedStore | null = null;

function ensureDirs(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(PYQ_UPLOADS_DIR)) {
    fs.mkdirSync(PYQ_UPLOADS_DIR, { recursive: true });
  }
}

function seedPyqFiles(): StoredPyqRecord[] {
  ensureDirs();
  const records: StoredPyqRecord[] = [];
  for (const entry of SEED_PYQS) {
    const storedFileName = `${entry.meta.id}.${entry.meta.fileExt}`;
    const targetPath = path.resolve(PYQ_UPLOADS_DIR, storedFileName);
    if (!targetPath.startsWith(PYQ_UPLOADS_DIR + path.sep)) continue;
    const buf = Buffer.from(entry.content, 'utf-8');
    if (!fs.existsSync(targetPath)) {
      fs.writeFileSync(targetPath, buf);
    }
    records.push({
      ...entry.meta,
      fileSizeBytes: buf.byteLength,
      storedFileName,
    });
  }
  return records;
}

function createInitialStore(): PersistedStore {
  return {
    version: 4,
    subjects: structuredClone(SEED_SUBJECTS),
    topics: structuredClone(SEED_TOPICS),
    pyqs: seedPyqFiles(),
    progress: structuredClone(DEFAULT_PROGRESS),
    dailyGoal: createDefaultDailyGoal(),
  };
}

function hydrateSubjectsAndTopics(
  existingSubjects: Subject[],
  existingTopics: Topic[],
  syncSeedVideos: boolean
): { subjects: Subject[]; topics: Topic[]; mutated: boolean } {
  let mutated = false;
  const seedSubjectMap = new Map(SEED_SUBJECTS.map((s) => [s.id, s]));
  const seedTopicMap = new Map(SEED_TOPICS.map((t) => [t.id, t]));

  const subjects: Subject[] = existingSubjects.map((sub) => {
    const seed = seedSubjectMap.get(sub.id);
    if (seed && (!sub.degreeTracks || sub.degreeTracks.length === 0) && seed.degreeTracks) {
      mutated = true;
      return { ...sub, degreeTracks: [...seed.degreeTracks] };
    }
    return sub;
  });

  const existingSubjectIds = new Set(subjects.map((s) => s.id));
  for (const seedSub of SEED_SUBJECTS) {
    if (!existingSubjectIds.has(seedSub.id)) {
      subjects.push(structuredClone(seedSub));
      mutated = true;
    }
  }

  const topics: Topic[] = existingTopics.map((topic) => {
    const seed = seedTopicMap.get(topic.id);
    if (!seed) return topic;
    let updated = topic;
    if ((!updated.detailedNotes || updated.detailedNotes.length === 0) && seed.detailedNotes?.length) {
      mutated = true;
      updated = { ...updated, detailedNotes: structuredClone(seed.detailedNotes) };
    }
    if (syncSeedVideos && updated.video.videoId !== seed.video.videoId) {
      mutated = true;
      updated = { ...updated, video: structuredClone(seed.video) };
    }
    return updated;
  });

  const existingTopicIds = new Set(topics.map((t) => t.id));
  for (const seedTopic of SEED_TOPICS) {
    if (!existingTopicIds.has(seedTopic.id)) {
      topics.push(structuredClone(seedTopic));
      mutated = true;
    }
  }

  return { subjects, topics, mutated };
}

function writeStoreToDisk(store: PersistedStore): void {
  ensureDirs();
  const tmpFile = path.resolve(DATA_DIR, `.esphere-store.${process.pid}.tmp`);
  fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), 'utf-8');
  fs.renameSync(tmpFile, STORE_FILE);
}

function toPublicPyq(record: StoredPyqRecord): PyqPaper {
  const { storedFileName: _hidden, ...publicMeta } = record;
  return publicMeta;
}

export function loadStore(): PersistedStore {
  if (memoryStore) return memoryStore;
  ensureDirs();

  if (fs.existsSync(STORE_FILE)) {
    try {
      const raw = fs.readFileSync(STORE_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<PersistedStore>;
      if (Array.isArray(parsed.subjects) && Array.isArray(parsed.topics) && parsed.progress) {
        const hadPyqs = Array.isArray(parsed.pyqs) && parsed.pyqs.length > 0;
        const pyqs = hadPyqs ? parsed.pyqs! : seedPyqFiles();
        const needsVideoSync = (parsed.version ?? 0) < 4;
        const hydrated = hydrateSubjectsAndTopics(parsed.subjects, parsed.topics, needsVideoSync);

        const hadDailyGoal = Boolean(parsed.dailyGoal && typeof parsed.dailyGoal === 'object');
        const dailyGoal = normalizeDailyGoal(parsed.dailyGoal);

        memoryStore = {
          version: 4,
          subjects: hydrated.subjects,
          topics: hydrated.topics,
          pyqs,
          progress: {
            completedTopics: Array.isArray(parsed.progress.completedTopics) ? parsed.progress.completedTopics : [],
            bookmarkedTopics: Array.isArray(parsed.progress.bookmarkedTopics) ? parsed.progress.bookmarkedTopics : [],
            completedUnits: Array.isArray(parsed.progress.completedUnits) ? parsed.progress.completedUnits : [],
            bookmarkedUnits: Array.isArray(parsed.progress.bookmarkedUnits) ? parsed.progress.bookmarkedUnits : [],
          },
          dailyGoal,
        };
        if (!hadPyqs || !hadDailyGoal || hydrated.mutated || (parsed.version ?? 0) < 4) {
          writeStoreToDisk(memoryStore);
        }
        return memoryStore;
      }
    } catch {
      // Fall back to clean seed store if disk file is corrupted
    }
  }

  memoryStore = createInitialStore();
  writeStoreToDisk(memoryStore);
  return memoryStore;
}

export function getBootstrapData(): BootstrapData {
  const store = loadStore();
  const normalizedGoal = normalizeDailyGoal(store.dailyGoal);
  if (normalizedGoal.date !== store.dailyGoal.date) {
    store.dailyGoal = normalizedGoal;
    writeStoreToDisk(store);
  }
  return {
    subjects: store.subjects,
    topics: store.topics,
    exams: SEED_EXAMS,
    pyqs: store.pyqs.map(toPublicPyq),
    progress: store.progress,
    dailyGoal: store.dailyGoal,
  };
}

export function updateDailyGoal(patch: {
  targetHours?: number;
  addMinutes?: number;
  loggedMinutes?: number;
}): DailyStudyGoal {
  const store = loadStore();
  const current = normalizeDailyGoal(store.dailyGoal);

  let nextTargetHours = current.targetHours;
  if (patch.targetHours !== undefined) {
    const val = Number(patch.targetHours);
    if (Number.isFinite(val)) {
      nextTargetHours = Math.min(12, Math.max(0.5, Math.round(val * 2) / 2));
    }
  }

  let nextLoggedMinutes = current.loggedMinutes;
  if (patch.loggedMinutes !== undefined) {
    const val = Number(patch.loggedMinutes);
    if (Number.isFinite(val)) {
      nextLoggedMinutes = Math.min(1440, Math.max(0, Math.round(val)));
    }
  } else if (patch.addMinutes !== undefined) {
    const delta = Number(patch.addMinutes);
    if (Number.isFinite(delta)) {
      nextLoggedMinutes = Math.min(1440, Math.max(0, Math.round(current.loggedMinutes + delta)));
    }
  }

  store.dailyGoal = {
    targetHours: nextTargetHours,
    loggedMinutes: nextLoggedMinutes,
    date: getTodayDateString(),
  };
  writeStoreToDisk(store);
  return store.dailyGoal;
}

export function toggleProgressItem(
  kind: 'completedTopics' | 'bookmarkedTopics' | 'completedUnits' | 'bookmarkedUnits',
  id: string
): ProgressState {
  const store = loadStore();
  const list = store.progress[kind];
  const exists = list.includes(id);
  store.progress[kind] = exists ? list.filter((item) => item !== id) : [...list, id];
  writeStoreToDisk(store);
  return store.progress;
}

export function addSubject(subject: Subject): Subject {
  const store = loadStore();
  store.subjects = [...store.subjects, subject];
  writeStoreToDisk(store);
  return subject;
}

export function upsertTopic(topic: Topic): Topic {
  const store = loadStore();
  const existingIdx = store.topics.findIndex((t) => t.id === topic.id);
  if (existingIdx >= 0) {
    store.topics = store.topics.map((t, idx) => (idx === existingIdx ? topic : t));
  } else {
    store.topics = [...store.topics, topic];
  }
  writeStoreToDisk(store);
  return topic;
}

export function deleteTopicById(topicId: string): boolean {
  const store = loadStore();
  const before = store.topics.length;
  store.topics = store.topics.filter((t) => t.id !== topicId);
  if (store.topics.length === before) return false;
  store.progress.completedTopics = store.progress.completedTopics.filter((id) => id !== topicId);
  store.progress.bookmarkedTopics = store.progress.bookmarkedTopics.filter((id) => id !== topicId);
  writeStoreToDisk(store);
  return true;
}

export function addPyqPaper(
  meta: Omit<PyqPaper, 'id' | 'uploadedAt' | 'fileSizeBytes'>,
  fileBuffer: Buffer
): PyqPaper {
  ensureDirs();
  const store = loadStore();
  const id = `pyq-${crypto.randomUUID()}`;
  const storedFileName = `${id}.${meta.fileExt}`;
  const targetPath = path.resolve(PYQ_UPLOADS_DIR, storedFileName);

  if (!targetPath.startsWith(PYQ_UPLOADS_DIR + path.sep)) {
    throw new Error('Invalid storage path.');
  }

  fs.writeFileSync(targetPath, fileBuffer);

  const record: StoredPyqRecord = {
    ...meta,
    id,
    fileSizeBytes: fileBuffer.byteLength,
    uploadedAt: new Date().toISOString(),
    storedFileName,
  };

  store.pyqs = [record, ...store.pyqs];
  writeStoreToDisk(store);
  return toPublicPyq(record);
}

export function resolvePyqDownload(
  pyqId: string
): { filePath: string; fileName: string; fileExt: 'pdf' | 'md' | 'txt' } | null {
  const store = loadStore();
  const record = store.pyqs.find((p) => p.id === pyqId);
  if (!record) return null;

  const resolvedPath = path.resolve(PYQ_UPLOADS_DIR, record.storedFileName);
  if (!resolvedPath.startsWith(PYQ_UPLOADS_DIR + path.sep)) {
    return null;
  }
  if (!fs.existsSync(resolvedPath)) {
    return null;
  }

  return {
    filePath: resolvedPath,
    fileName: record.fileName,
    fileExt: record.fileExt,
  };
}

export function deletePyqById(pyqId: string): boolean {
  const store = loadStore();
  const record = store.pyqs.find((p) => p.id === pyqId);
  if (!record) return false;

  const resolvedPath = path.resolve(PYQ_UPLOADS_DIR, record.storedFileName);
  if (resolvedPath.startsWith(PYQ_UPLOADS_DIR + path.sep) && fs.existsSync(resolvedPath)) {
    try {
      fs.unlinkSync(resolvedPath);
    } catch {
      // Ignore cleanup race
    }
  }

  store.pyqs = store.pyqs.filter((p) => p.id !== pyqId);
  writeStoreToDisk(store);
  return true;
}

export function isValidTargetId(kind: 'topic' | 'unit', id: string): boolean {
  const store = loadStore();
  if (kind === 'topic') {
    return store.topics.some((t) => t.id === id);
  }
  for (const exam of SEED_EXAMS) {
    for (const paper of exam.papers) {
      if (paper.units.some((u) => u.id === id)) return true;
    }
  }
  return false;
}
