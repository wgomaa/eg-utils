import { describe, expect, it } from 'vitest';
import { hasArabicDigits, toArabicIndicDigits, toLatinDigits } from './digits.js';

describe('toLatinDigits', () => {
  it('converts Arabic-Indic digits', () => {
    expect(toLatinDigits('٠١٢٣٤٥٦٧٨٩')).toBe('0123456789');
  });

  it('converts extended Arabic-Indic digits', () => {
    expect(toLatinDigits('۰۱۲۳۴۵۶۷۸۹')).toBe('0123456789');
  });

  it('leaves letters and Latin digits alone', () => {
    expect(toLatinDigits('سعر 120 ج.م')).toBe('سعر 120 ج.م');
    expect(toLatinDigits('abc')).toBe('abc');
  });

  it('mixes both digit sets in one string', () => {
    expect(toLatinDigits('١٢ abc 34')).toBe('12 abc 34');
  });
});

describe('toArabicIndicDigits', () => {
  it('converts Latin digits', () => {
    expect(toArabicIndicDigits('2026')).toBe('٢٠٢٦');
  });

  it('round-trips with toLatinDigits', () => {
    expect(toLatinDigits(toArabicIndicDigits('01012345678'))).toBe('01012345678');
  });
});

describe('hasArabicDigits', () => {
  it('detects both sets', () => {
    expect(hasArabicDigits('١٢')).toBe(true);
    expect(hasArabicDigits('۱۲')).toBe(true);
    expect(hasArabicDigits('12')).toBe(false);
  });
});
