import { SITE_CONFIG } from '../config/siteConfig';
import type { LearnerRole } from '../types/lab';

const LOCAL_GAS_URL_KEY = 'pt-lab-gas-url-v1';
const LOCAL_GAS_KEY_STORAGE = 'pt-lab-gas-read-key-v1';

export type GasTarget = 'preclass' | 'mat3d';

export interface GasPreClassPayload {
  target: 'preclass';
  code: string;
  role: LearnerRole;
  progress: string;
  weakConcepts: string;
  q1: string;
  q2: string;
}

export interface GasSubmitResult {
  ok: boolean;
  target?: GasTarget;
  code?: string;
  timestamp?: string;
  error?: string;
}

export interface GasPreClassRow {
  timestamp: string;
  code: string;
  role: LearnerRole;
  progress: string;
  weakConcepts: string;
  q1: string;
  q2: string;
}

export interface GasMat3dRow {
  timestamp: string;
  code: string;
  role: LearnerRole;
  task: string;
  observation: string;
  aiCritique: string;
  question: string;
}

export function getLocalGasUrlOverride(): string {
  try {
    return (localStorage.getItem(LOCAL_GAS_URL_KEY) ?? '').trim();
  } catch {
    return '';
  }
}

export function saveLocalGasUrlOverride(url: string): void {
  try {
    const clean = url.trim();
    if (clean) {
      localStorage.setItem(LOCAL_GAS_URL_KEY, clean);
    } else {
      localStorage.removeItem(LOCAL_GAS_URL_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function getEffectiveGasUrl(): string {
  const local = getLocalGasUrlOverride();
  if (local) return local;
  return (SITE_CONFIG.gasEndpointUrl ?? '').trim();
}

export function isValidGasUrl(url: string): boolean {
  return url.trim().startsWith('https://script.google.com/');
}

export function getLocalTeacherReadKey(): string {
  try {
    return (localStorage.getItem(LOCAL_GAS_KEY_STORAGE) ?? '').trim();
  } catch {
    return '';
  }
}

export function saveLocalTeacherReadKey(key: string): void {
  try {
    const clean = key.trim();
    if (clean) {
      localStorage.setItem(LOCAL_GAS_KEY_STORAGE, clean);
    } else {
      localStorage.removeItem(LOCAL_GAS_KEY_STORAGE);
    }
  } catch {
    // ignore storage errors
  }
}

export async function submitPreClassToGas(
  gasUrl: string,
  payload: GasPreClassPayload
): Promise<GasSubmitResult> {
  // Use text/plain so GAS Web App accepts CORS POST without preflight OPTIONS failure
  const res = await fetch(gasUrl.trim(), {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return (await res.json()) as GasSubmitResult;
}

export async function pingGasEndpoint(
  gasUrl: string
): Promise<{ ok: boolean; service?: string; tabs?: string[]; error?: string }> {
  const url = new URL(gasUrl.trim());
  url.searchParams.set('action', 'ping');
  const res = await fetch(url.toString(), { method: 'GET' });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return (await res.json()) as {
    ok: boolean;
    service?: string;
    tabs?: string[];
    error?: string;
  };
}

export async function fetchSheetRowsFromGas<T extends GasTarget>(
  gasUrl: string,
  teacherKey: string,
  target: T,
  since?: string,
  until?: string
): Promise<{
  ok: boolean;
  count?: number;
  rows?: T extends 'mat3d' ? GasMat3dRow[] : GasPreClassRow[];
  error?: string;
}> {
  const url = new URL(gasUrl.trim());
  url.searchParams.set('action', 'fetch');
  url.searchParams.set('target', target);
  url.searchParams.set('key', teacherKey.trim());
  if (since?.trim()) url.searchParams.set('since', since.trim());
  if (until?.trim()) url.searchParams.set('until', until.trim());

  const res = await fetch(url.toString(), { method: 'GET' });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return (await res.json()) as {
    ok: boolean;
    count?: number;
    rows?: T extends 'mat3d' ? GasMat3dRow[] : GasPreClassRow[];
    error?: string;
  };
}
