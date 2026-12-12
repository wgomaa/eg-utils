import { describe, expect, it } from 'vitest';
import { formatEgp, parseEgp } from './money.js';

describe('formatEgp', () => {
  it('formats whole pounds with separators', () => {
    expect(formatEgp(1234)).toBe('1,234 ج.م');
    expect(formatEgp(0)).toBe('0 ج.م');
  });

  it('can show piastres', () => {
    expect(formatEgp(1234.5, { decimals: true })).toBe('1,234.50 ج.م');
    expect(formatEgp(1234.567)).toBe('1,235 ج.م');
  });

  it('can use Arabic-Indic digits', () => {
    expect(formatEgp(1250, { arabicDigits: true })).toBe('١,٢٥٠ ج.م');
  });
});

describe('parseEgp', () => {
  it('reads plain numbers', () => {
    expect(parseEgp('1200')).toBe(1200);
    expect(parseEgp(' 1,234.50 ')).toBe(1234.5);
  });

  it('reads Arabic-Indic digits and the currency suffix', () => {
    expect(parseEgp('١٢٥٠ ج.م')).toBe(1250);
    expect(parseEgp('٣٥٠٫٥')).toBe(350.5); // the Arabic decimal separator
    expect(parseEgp('١٬٢٥٠')).toBe(1250); // the Arabic thousands separator
  });

  it('returns null when there is no number', () => {
    expect(parseEgp('')).toBeNull();
    expect(parseEgp('مجانا')).toBeNull();
    expect(parseEgp('-')).toBeNull();
  });

  it('round-trips with formatEgp', () => {
    expect(parseEgp(formatEgp(4321))).toBe(4321);
  });
});
