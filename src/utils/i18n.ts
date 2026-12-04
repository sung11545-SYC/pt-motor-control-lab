import type { LanguageMode, LocalizedText } from '../types/lab';

export function tText(text: LocalizedText, mode: LanguageMode): string {
  if (mode === 'zh') return text.zh;
  if (mode === 'en') return text.en;
  if (text.zh === text.en) return text.zh;
  return `${text.zh} (${text.en})`;
}

export function tSplit(text: LocalizedText, mode: LanguageMode): { primary: string; secondary?: string } {
  if (mode === 'zh') return { primary: text.zh };
  if (mode === 'en') return { primary: text.en };
  return { primary: text.zh, secondary: text.en };
}
