import { toLatinDigits } from './digits.js';

export type EgyptianOperator = 'vodafone' | 'etisalat' | 'orange' | 'we';

export type PhoneProblem = 'empty' | 'characters' | 'length' | 'prefix';

export interface ParsedPhone {
  ok: boolean;
  /** 01012345678 — the form people write locally. */
  local: string | null;
  /** +201012345678 — the form used for APIs and links. */
  international: string | null;
  operator: EgyptianOperator | null;
  problem?: PhoneProblem;
}

const OPERATORS: Record<string, EgyptianOperator> = {
  '010': 'vodafone',
  '011': 'etisalat',
  '012': 'orange',
  '015': 'we',
};

const fail = (problem: PhoneProblem): ParsedPhone => ({
  ok: false,
  local: null,
  international: null,
  operator: null,
  problem,
});

/**
 * Reads an Egyptian mobile number written the ways people actually write it:
 * 01012345678, 0101 234 5678, +20 101 234 5678, 00201012345678, or with
 * Arabic-Indic digits. Landlines and foreign numbers are rejected.
 */
export function parseEgyptianPhone(input: string): ParsedPhone {
  if (input.trim() === '') return fail('empty');

  const latin = toLatinDigits(input);
  const digits = latin.replace(/\D/g, '');
  if (digits === '') return fail('characters');

  let national = digits;
  if (national.startsWith('0020')) national = national.slice(4);
  else if (national.startsWith('20') && national.length >= 12) national = national.slice(2);
  else if (national.startsWith('0')) national = national.slice(1);

  if (national.length !== 10) return fail('length');

  const prefix = `0${national.slice(0, 2)}`;
  const operator = OPERATORS[prefix];
  if (!operator) return fail('prefix');

  return {
    ok: true,
    local: `0${national}`,
    international: `+20${national}`,
    operator,
  };
}

/** True when the input is a valid Egyptian mobile number. */
export function isEgyptianMobile(input: string): boolean {
  return parseEgyptianPhone(input).ok;
}

/** Returns the +20 form, or null when the input is not a mobile number. */
export function toInternational(input: string): string | null {
  return parseEgyptianPhone(input).international;
}

/** "01012345678" -> "0101 234 5678", easier to read back to a customer. */
export function formatEgyptianPhone(input: string): string | null {
  const parsed = parseEgyptianPhone(input);
  if (!parsed.ok || !parsed.local) return null;
  return `${parsed.local.slice(0, 4)} ${parsed.local.slice(4, 7)} ${parsed.local.slice(7)}`;
}
