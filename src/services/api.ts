import type {
  BootstrapData,
  CuratorAuthStatus,
  DailyStudyGoal,
  ProgressState,
  Subject,
  Topic,
} from '../types/esphere';

async function parseJson<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = typeof (data as { error?: string }).error === 'string'
      ? (data as { error: string }).error
      : `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data as T;
}

export async function fetchBootstrap(): Promise<BootstrapData> {
  const res = await fetch('/api/bootstrap');
  return parseJson<BootstrapData>(res);
}

export async function toggleProgressApi(
  kind: keyof ProgressState,
  id: string
): Promise<ProgressState> {
  const res = await fetch('/api/progress/toggle', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ kind, id }),
  });
  const payload = await parseJson<{ progress: ProgressState }>(res);
  return payload.progress;
}

export async function updateDailyGoalApi(patch: {
  targetHours?: number;
  addMinutes?: number;
  loggedMinutes?: number;
}): Promise<DailyStudyGoal> {
  const res = await fetch('/api/daily-goal', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch),
  });
  const payload = await parseJson<{ dailyGoal: DailyStudyGoal }>(res);
  return payload.dailyGoal;
}

export async function fetchCuratorStatus(
  token: string | null
): Promise<CuratorAuthStatus & { authenticated: boolean }> {
  const headers: Record<string, string> = {};
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch('/api/curator/status', { headers });
  return parseJson<CuratorAuthStatus & { authenticated: boolean }>(res);
}

export async function setupCuratorPasscode(passcode: string): Promise<{ token: string }> {
  const res = await fetch('/api/curator/setup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ passcode }),
  });
  return parseJson<{ token: string }>(res);
}

export async function loginCurator(passcode: string): Promise<{ token: string }> {
  const res = await fetch('/api/curator/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ passcode }),
  });
  return parseJson<{ token: string }>(res);
}

export async function logoutCurator(token: string): Promise<void> {
  await fetch('/api/curator/logout', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createSubjectApi(
  token: string,
  payload: Omit<Subject, 'id'>
): Promise<BootstrapData> {
  const res = await fetch('/api/subjects', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await parseJson<{ data: BootstrapData }>(res);
  return data.data;
}

export async function publishTopicApi(
  token: string,
  payload: Omit<Topic, 'id' | 'updatedAt'>,
  existingId?: string
): Promise<{ topic: Topic; data: BootstrapData }> {
  const url = existingId ? `/api/topics/${encodeURIComponent(existingId)}` : '/api/topics';
  const method = existingId ? 'PUT' : 'POST';
  const res = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  return parseJson<{ topic: Topic; data: BootstrapData }>(res);
}

export async function deleteTopicApi(
  token: string,
  topicId: string
): Promise<BootstrapData> {
  const res = await fetch(`/api/topics/${encodeURIComponent(topicId)}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await parseJson<{ data: BootstrapData }>(res);
  return data.data;
}

export interface UploadPyqPayload {
  examId: 'ugc-net' | 'gate-cs';
  paperLabel: string;
  year: number;
  month: string;
  shift: string;
  title: string;
  uploaderName: string;
  notes: string;
  fileName: string;
  fileBase64: string;
}

export async function uploadPyqApi(payload: UploadPyqPayload): Promise<BootstrapData> {
  const res = await fetch('/api/pyqs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await parseJson<{ data: BootstrapData }>(res);
  return data.data;
}

export async function deletePyqApi(token: string, pyqId: string): Promise<BootstrapData> {
  const res = await fetch(`/api/pyqs/${encodeURIComponent(pyqId)}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await parseJson<{ data: BootstrapData }>(res);
  return data.data;
}

