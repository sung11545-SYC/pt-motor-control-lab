export const DEFAULT_TEACHER_HASH =
  'edc3c5001bb8521b18b7246fdec5779399385e0b7a480c1cceefc87e43ab0042';

const CUSTOM_HASH_KEY = 'pt-lab-teacher-hash-v1';
const UNLOCKED_KEY = 'pt-lab-teacher-unlocked-v1';

// Pure-JS SHA-256 fallback for non-HTTPS LAN contexts where crypto.subtle is unavailable
function sha256Fallback(ascii: string): string {
  const rightRotate = (value: number, amount: number) =>
    (value >>> amount) | (value << (32 - amount));

  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let result = '';
  const words: number[] = [];
  const utf8 = unescape(encodeURIComponent(ascii));
  const asciiBitLength = utf8.length * 8;

  const hash: number[] = [];
  const k: number[] = [];
  let primeCounter = 0;

  const isComposite: Record<number, boolean> = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) {
        isComposite[i] = true;
      }
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }

  const padded = utf8 + '\x80';
  const paddedWordsLen = Math.ceil((padded.length + 8) / 64) * 16;
  for (let i = 0; i < paddedWordsLen; i++) words[i] = 0;
  for (let i = 0; i < padded.length; i++) {
    words[i >> 2] |= padded.charCodeAt(i) << (((3 - i) % 4) * 8);
  }
  words[paddedWordsLen - 2] = Math.floor(asciiBitLength / maxWord);
  words[paddedWordsLen - 1] = asciiBitLength | 0;

  for (let j = 0; j < words.length; j += 16) {
    const w = words.slice(j, j + 16);
    const oldHash = hash.slice(0);

    for (let i = 0; i < 64; i++) {
      if (i >= 16) {
        const w15 = w[i - 15];
        const w2 = w[i - 2];
        const s0 =
          rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3);
        const s1 =
          rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }

      const a = hash[0];
      const e = hash[4];
      const temp1 =
        (hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          w[i]) |
        0;
      const temp2 =
        ((rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]))) |
        0;

      hash.unshift((temp1 + temp2) | 0);
      hash.pop();
      hash[4] = (hash[4] + temp1) | 0;
    }

    for (let i = 0; i < 8; i++) {
      hash[i] = (hash[i] + oldHash[i]) | 0;
    }
  }

  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? '0' : '') + b.toString(16);
    }
  }
  return result;
}

export async function sha256Hex(input: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    try {
      const data = new TextEncoder().encode(input);
      const buf = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    } catch {
      return sha256Fallback(input);
    }
  }
  return sha256Fallback(input);
}

function getActiveHash(): string {
  try {
    return localStorage.getItem(CUSTOM_HASH_KEY) || DEFAULT_TEACHER_HASH;
  } catch {
    return DEFAULT_TEACHER_HASH;
  }
}

export async function verifyTeacherPasscode(input: string): Promise<boolean> {
  const trimmed = input.trim();
  if (!trimmed) return false;
  const candidate = await sha256Hex(trimmed);
  return candidate === getActiveHash();
}

export async function updateLocalTeacherPasscode(
  currentInput: string,
  nextInput: string
): Promise<{ ok: boolean; error?: string }> {
  const validCurrent = await verifyTeacherPasscode(currentInput);
  if (!validCurrent) {
    return { ok: false, error: '目前的教師通關碼不正確。' };
  }
  const cleanNext = nextInput.trim();
  if (cleanNext.length < 4) {
    return { ok: false, error: '新通關碼至少需 4 個字元。' };
  }
  const nextHash = await sha256Hex(cleanNext);
  try {
    localStorage.setItem(CUSTOM_HASH_KEY, nextHash);
  } catch {
    return { ok: false, error: '無法寫入本機瀏覽器儲存空間。' };
  }
  return { ok: true };
}

export function resetLocalTeacherPasscode(): void {
  try {
    localStorage.removeItem(CUSTOM_HASH_KEY);
  } catch {
    // ignore
  }
}

export function isTeacherUnlocked(): boolean {
  try {
    return localStorage.getItem(UNLOCKED_KEY) === '1';
  } catch {
    return false;
  }
}

export function setTeacherUnlocked(unlocked: boolean): void {
  try {
    if (unlocked) {
      localStorage.setItem(UNLOCKED_KEY, '1');
    } else {
      localStorage.removeItem(UNLOCKED_KEY);
    }
  } catch {
    // ignore
  }
}
