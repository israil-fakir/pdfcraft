/**
 * Text for PDFCraft Studio
 *
 * Kept out of messages/*.json because that catalog is sent to every page, while this
 * text is only needed in Studio. To add a language, copy en.ts, translate it and
 * register it in getStudioText.
 */

import { studioTextEn, type StudioText } from './en';
import { studioTextZh } from './zh';
import { studioTextBn } from './bn';

export type { StudioText };

/** Returns the Studio text for a locale, falling back to English. */
export function getStudioText(locale: string): StudioText {
  const normalized = locale.toLowerCase();
  if (normalized.startsWith('zh')) return studioTextZh;
  if (normalized === 'bn') return studioTextBn;
  return studioTextEn;
}

/** Fills {placeholder} tokens in a Studio string. */
export function formatStudioText(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (token, key: string) => (key in values ? String(values[key]) : token));
}
