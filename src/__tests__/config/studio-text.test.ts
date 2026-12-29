import { describe, expect, it } from 'vitest';
import { formatStudioText, getStudioText } from '@/config/studio-text';

function leaves(value: unknown, path = ''): Array<[string, string]> {
  if (typeof value === 'string') return [[path, value]];
  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
    leaves(child, path ? `${path}.${key}` : key)
  );
}

const placeholders = (text: string) => (text.match(/\{\w+\}/g) || []).sort();
const english = leaves(getStudioText('en'));

describe('Studio text', () => {
  it.each(['zh', 'bn'])('keeps %s keys and placeholders in line with English', (locale) => {
    const translated = new Map(leaves(getStudioText(locale)));

    expect([...translated.keys()].sort()).toEqual(english.map(([path]) => path).sort());
    for (const [path, text] of english) {
      expect(translated.get(path)?.trim(), path).toBeTruthy();
      expect(placeholders(translated.get(path)!), path).toEqual(placeholders(text));
    }
  });

  it('translates Studio to Bengali except names, units and text written into the PDF', () => {
    const untranslated = leaves(getStudioText('bn'))
      .filter(([, text]) => !/[\u0980-\u09FF]/.test(text))
      .map(([, text]) => text);

    expect([...new Set(untranslated)].sort()).toMatchInlineSnapshot(`
      [
        "0 pt",
        "1-3",
        "15 pt",
        "150 DPI",
        "30 pt",
        "300 DPI",
        "96 DPI",
        "CONFIDENTIAL",
        "Courier Monospace",
        "DPI",
        "Excel (.xlsx)",
        "For Official Use Only",
        "FreeTSA.org",
        "Helvetica / Sans-Serif",
        "I have reviewed and approved",
        "I have reviewed and approved this document",
        "Interactive Table of Contents",
        "Please Sign Here",
        "Sign Here",
        "Table of Contents",
        "Times New Roman / Serif",
        "Word (.docx)",
      ]
    `);
  });

  it('uses Chinese for every Chinese locale and English for untranslated ones', () => {
    expect(getStudioText('zh-TW')).toBe(getStudioText('zh'));
    expect(getStudioText('sv')).toBe(getStudioText('en'));
  });

  it('fills placeholders and leaves unknown ones untouched', () => {
    expect(formatStudioText('{count} of {total}', { count: 2 })).toBe('2 of {total}');
  });
});
