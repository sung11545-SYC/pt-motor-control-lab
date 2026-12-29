import type { ChapterId, LabProgressState } from '../types/lab';

const LOCAL_SYNC_CREDS_KEY = 'pt-lab-cloud-sync-v1';
const BACKUP_PREFIX = 'PTLAB1:';

export interface CloudSyncCredentials {
  code: string;
  pin: string;
  lastSyncedAt?: string;
}

export type CloudSyncStatus = 'idle' | 'syncing' | 'synced' | 'error';

export type SyncableProgressPayload = Pick<
  LabProgressState,
  | 'activeChapter'
  | 'activeLessonByChapter'
  | 'completedLessonsByChapter'
  | 'solvedQuizIds'
  | 'mcqSelections'
  | 'weakConcepts'
  | 'challengeAnswers'
  | 'learnerRole'
  | 'cohortCode'
  | 'preClassQ1'
  | 'preClassQ2'
  | 'preClassQ2Mode'
  | 'chapterNotes'
>;

export interface GasProgressSaveResult {
  ok: boolean;
  target?: 'progress_save';
  code?: string;
  timestamp?: string;
  summary?: string;
  error?: string;
  legacyBackend?: boolean;
}

export interface GasProgressLoadResult {
  ok: boolean;
  target?: 'progress_load';
  found?: boolean;
  code?: string;
  timestamp?: string;
  summary?: string;
  stateJson?: string;
  error?: string;
  legacyBackend?: boolean;
}

const OLD_GAS_HINT =
  '老師尚未更新 Apps Script 至雲端進度同步版，您可先使用下方「離線進度備份碼」跨裝置轉移！';

export function isValidStudentCode(raw: string): boolean {
  const code = raw.trim().toUpperCase();
  if (/[\u4e00-\u9fff]/.test(code)) return false;
  return /^(KPT\d{3}|PGY\d{2})$/.test(code);
}

export function isValidPin(raw: string): boolean {
  return /^\d{4}$/.test(raw.trim());
}

export function getSavedSyncCredentials(): CloudSyncCredentials | null {
  try {
    const raw = localStorage.getItem(LOCAL_SYNC_CREDS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CloudSyncCredentials>;
    const code = typeof parsed.code === 'string' ? parsed.code.trim().toUpperCase() : '';
    const pin = typeof parsed.pin === 'string' ? parsed.pin.trim() : '';
    if (!isValidStudentCode(code) || !isValidPin(pin)) return null;
    return {
      code,
      pin,
      lastSyncedAt: typeof parsed.lastSyncedAt === 'string' ? parsed.lastSyncedAt : undefined,
    };
  } catch {
    return null;
  }
}

export function saveSyncCredentials(creds: CloudSyncCredentials): void {
  try {
    localStorage.setItem(
      LOCAL_SYNC_CREDS_KEY,
      JSON.stringify({
        code: creds.code.trim().toUpperCase(),
        pin: creds.pin.trim(),
        lastSyncedAt: creds.lastSyncedAt,
      })
    );
  } catch {
    // ignore storage quota errors
  }
}

export function clearSyncCredentials(): void {
  try {
    localStorage.removeItem(LOCAL_SYNC_CREDS_KEY);
  } catch {
    // ignore storage errors
  }
}

export function extractSyncableProgress(state: LabProgressState): SyncableProgressPayload {
  return {
    activeChapter: state.activeChapter,
    activeLessonByChapter: state.activeLessonByChapter,
    completedLessonsByChapter: state.completedLessonsByChapter,
    solvedQuizIds: state.solvedQuizIds,
    mcqSelections: state.mcqSelections,
    weakConcepts: state.weakConcepts,
    challengeAnswers: state.challengeAnswers,
    learnerRole: state.learnerRole,
    cohortCode: state.cohortCode,
    preClassQ1: state.preClassQ1,
    preClassQ2: state.preClassQ2,
    preClassQ2Mode: state.preClassQ2Mode,
    chapterNotes: state.chapterNotes,
  };
}

export function buildProgressSummary(
  state: LabProgressState,
  chapterTotals: Record<ChapterId, number>
): string {
  const chIds: ChapterId[] = [1, 2, 3, 4, 5, 6];
  const totalAll = chIds.reduce((sum, id) => sum + (chapterTotals[id] ?? 0), 0);
  const totalDone = chIds.reduce(
    (sum, id) => sum + (state.completedLessonsByChapter[id]?.length ?? 0),
    0
  );
  const breakdown = chIds
    .map((id) => `CH${id}:${state.completedLessonsByChapter[id]?.length ?? 0}/${chapterTotals[id] ?? 0}`)
    .join(', ');
  return `${totalDone}/${totalAll} 單元 (${breakdown})`;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function encodeBackupCode(state: LabProgressState): string {
  const json = JSON.stringify(extractSyncableProgress(state));
  const bytes = new TextEncoder().encode(json);
  return `${BACKUP_PREFIX}${bytesToBase64Url(bytes)}`;
}

export function decodeBackupCode(
  raw: string
): { ok: true; data: Partial<LabProgressState> } | { ok: false; error: string } {
  const trimmed = raw.trim().replace(/\s+/g, '');
  if (!trimmed) {
    return { ok: false, error: '請先貼上進度備份碼。' };
  }
  if (!trimmed.startsWith(BACKUP_PREFIX)) {
    return { ok: false, error: '備份碼格式錯誤：必須以 PTLAB1: 開頭。' };
  }
  try {
    const encoded = trimmed.slice(BACKUP_PREFIX.length);
    const bytes = base64UrlToBytes(encoded);
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: '備份碼內容損毀，無法還原。' };
    }
    return { ok: true, data: parsed as Partial<LabProgressState> };
  } catch {
    return { ok: false, error: '備份碼解碼失敗，請確認有完整複製。' };
  }
}

function isLegacyBackendError(errMsg?: string): boolean {
  return Boolean(errMsg && errMsg.includes('課前提問 Q1'));
}

export async function saveProgressToGas(
  gasUrl: string,
  code: string,
  pin: string,
  summary: string,
  stateJson: string
): Promise<GasProgressSaveResult> {
  const res = await fetch(gasUrl.trim(), {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      target: 'progress_save',
      code: code.trim().toUpperCase(),
      pin: pin.trim(),
      summary,
      stateJson,
    }),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const json = (await res.json()) as GasProgressSaveResult;
  if (!json.ok && isLegacyBackendError(json.error)) {
    return { ok: false, legacyBackend: true, error: OLD_GAS_HINT };
  }
  return json;
}

export async function loadProgressFromGas(
  gasUrl: string,
  code: string,
  pin: string
): Promise<GasProgressLoadResult> {
  const res = await fetch(gasUrl.trim(), {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      target: 'progress_load',
      code: code.trim().toUpperCase(),
      pin: pin.trim(),
    }),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const json = (await res.json()) as GasProgressLoadResult;
  if (!json.ok && isLegacyBackendError(json.error)) {
    return { ok: false, legacyBackend: true, error: OLD_GAS_HINT };
  }
  return json;
}

export function sendProgressBeacon(
  gasUrl: string,
  code: string,
  pin: string,
  summary: string,
  stateJson: string
): boolean {
  if (typeof navigator === 'undefined' || typeof navigator.sendBeacon !== 'function') {
    return false;
  }
  try {
    const payload = JSON.stringify({
      target: 'progress_save',
      code: code.trim().toUpperCase(),
      pin: pin.trim(),
      summary,
      stateJson,
    });
    const blob = new Blob([payload], { type: 'text/plain;charset=utf-8' });
    return navigator.sendBeacon(gasUrl.trim(), blob);
  } catch {
    return false;
  }
}
