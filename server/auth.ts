import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { Request, Response, NextFunction } from 'express';
import type { CuratorAuthStatus } from '../src/types/esphere.ts';

interface PersistedAuthRecord {
  salt: string;
  hash: string;
  createdAt: string;
}

interface ActiveSession {
  tokenId: string;
  expiresAt: number;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const AUTH_FILE = path.resolve(DATA_DIR, 'curator-auth.json');
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

// In-memory signing secret (reads optional env override or random 32-byte key per process)
const SIGNING_KEY = process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
  ? process.env.SESSION_SECRET.trim()
  : crypto.randomBytes(32).toString('hex');

const activeSessions = new Map<string, ActiveSession>();

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function getEnvPasscode(): string | null {
  const raw = process.env.CURATOR_PASSCODE;
  if (typeof raw === 'string' && raw.trim().length > 0) {
    return raw.trim();
  }
  return null;
}

function readPersistedAuth(): PersistedAuthRecord | null {
  if (!fs.existsSync(AUTH_FILE)) return null;
  try {
    const raw = fs.readFileSync(AUTH_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<PersistedAuthRecord>;
    if (typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return {
        salt: parsed.salt,
        hash: parsed.hash,
        createdAt: typeof parsed.createdAt === 'string' ? parsed.createdAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

function writePersistedAuthAtomically(record: PersistedAuthRecord): void {
  ensureDataDir();
  const tmpFile = path.resolve(DATA_DIR, `.curator-auth.${process.pid}.tmp`);
  fs.writeFileSync(tmpFile, JSON.stringify(record, null, 2), { encoding: 'utf-8', mode: 0o600 });
  fs.renameSync(tmpFile, AUTH_FILE);
}

function hashPasscode(passcode: string, salt: string): string {
  return crypto.scryptSync(passcode, salt, 64).toString('hex');
}

function safeEqualStrings(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf-8');
  const bufB = Buffer.from(b, 'utf-8');
  if (bufA.length !== bufB.length) {
    // Perform dummy comparison to reduce length-timing leakage
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

export function getCuratorAuthStatus(): CuratorAuthStatus {
  if (getEnvPasscode()) {
    return { mode: 'env', configured: true };
  }
  if (readPersistedAuth()) {
    return { mode: 'claimed', configured: true };
  }
  return { mode: 'setup', configured: false };
}

export function claimFirstRunPasscode(passcode: string): { ok: true; token: string } | { ok: false; error: string; status: number } {
  if (getEnvPasscode()) {
    return { ok: false, error: 'Curator passcode is configured via environment variable.', status: 409 };
  }
  if (readPersistedAuth()) {
    return { ok: false, error: 'Curator passcode has already been set up. Please sign in.', status: 409 };
  }
  const trimmed = passcode.trim();
  if (trimmed.length < 8 || trimmed.length > 128) {
    return { ok: false, error: 'Choose a passcode between 8 and 128 characters.', status: 400 };
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const hash = hashPasscode(trimmed, salt);
  writePersistedAuthAtomically({
    salt,
    hash,
    createdAt: new Date().toISOString(),
  });

  return { ok: true, token: issueSessionToken() };
}

export function verifyCuratorPasscode(passcode: string): { ok: true; token: string } | { ok: false; error: string; status: number } {
  const trimmed = passcode.trim();
  if (!trimmed) {
    return { ok: false, error: 'Passcode is required.', status: 400 };
  }

  const envPass = getEnvPasscode();
  if (envPass) {
    if (safeEqualStrings(trimmed, envPass)) {
      return { ok: true, token: issueSessionToken() };
    }
    return { ok: false, error: 'Invalid curator passcode.', status: 401 };
  }

  const stored = readPersistedAuth();
  if (!stored) {
    return { ok: false, error: 'Curator passcode is not set yet. Complete first-run setup.', status: 409 };
  }

  const derived = hashPasscode(trimmed, stored.salt);
  if (safeEqualStrings(derived, stored.hash)) {
    return { ok: true, token: issueSessionToken() };
  }
  return { ok: false, error: 'Invalid curator passcode.', status: 401 };
}

function issueSessionToken(): string {
  // Prune expired sessions opportunistically
  const now = Date.now();
  for (const [id, session] of activeSessions.entries()) {
    if (session.expiresAt <= now) {
      activeSessions.delete(id);
    }
  }

  const tokenId = crypto.randomBytes(24).toString('hex');
  const expiresAt = now + SESSION_TTL_MS;
  activeSessions.set(tokenId, { tokenId, expiresAt });

  const payload = `${tokenId}.${expiresAt}`;
  const sig = crypto.createHmac('sha256', SIGNING_KEY).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

export function verifyBearerToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [tokenId, expiresRaw, sig] = parts;
  if (!tokenId || !expiresRaw || !sig) return false;

  const expiresAt = Number(expiresRaw);
  if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
    activeSessions.delete(tokenId);
    return false;
  }

  const expectedSig = crypto
    .createHmac('sha256', SIGNING_KEY)
    .update(`${tokenId}.${expiresRaw}`)
    .digest('hex');

  if (!safeEqualStrings(sig, expectedSig)) {
    return false;
  }

  const session = activeSessions.get(tokenId);
  if (!session || session.expiresAt !== expiresAt) {
    return false;
  }
  return true;
}

export function revokeBearerToken(token: string): void {
  const parts = token.split('.');
  if (parts.length === 3 && parts[0]) {
    activeSessions.delete(parts[0]);
  }
}

export function extractBearerFromRequest(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || typeof authHeader !== 'string') return null;
  if (!authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  return token || null;
}

export function requireCuratorAuth(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearerFromRequest(req);
  if (!token || !verifyBearerToken(token)) {
    res.status(401).json({ error: 'Curator authentication required. Please sign in to Curator Studio.' });
    return;
  }
  next();
}
