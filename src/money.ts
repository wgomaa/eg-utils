import { toArabicIndicDigits } from './digits';
import { toLatinDigits } from './digits';

export interface FormatEgpOptions {
  /** Use Arabic-Indic digits (١٢٣) instead of Latin ones. */
  arabicDigits?: boolean;
  /** Show piastres when the amount is not a whole pound. */
  decimals?: boolean;
}

/**
 * Formats a number as Egyptian pounds: 1234.5 -> "1,234.50 ج.م"
 */
export function formatEgp(value: number, options: FormatEgpOptions = {}): string {
  const { arabicDigits = false, decimals = false } = options;
  const digits = decimals ? 2 : 0;
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
  const withCurrency = `${formatted} ج.م`;
  return arabicDigits ? toArabicIndicDigits(withCurrency) : withCurrency;
}

/**
 * Reads an amount written by a person: "١٢٣٤ ج.م", "1,234.50", " 1200 ".
 * Returns null when there is no number in the text.
 */
export function parseEgp(input: string): number | null {
  const cleaned = toLatinDigits(input)
    .replace(/[٬,]/g, '')
    .replace(/٫/g, '.')
    .replace(/[^\d.-]/g, '');
  if (cleaned === '' || cleaned === '-' || cleaned === '.') return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}
