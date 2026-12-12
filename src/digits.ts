const ARABIC_INDIC = '٠١٢٣٤٥٦٧٨٩';
const EXTENDED_ARABIC_INDIC = '۰۱۲۳۴۵۶۷۸۹';

/**
 * Converts Arabic-Indic (٠١٢) and Extended Arabic-Indic (۰۱۲) digits to Latin
 * digits, leaving every other character alone. People type phone numbers and
 * prices in both, and most APIs only accept the Latin ones.
 */
export function toLatinDigits(input: string): string {
  let output = '';
  for (const char of input) {
    const arabicIndex = ARABIC_INDIC.indexOf(char);
    if (arabicIndex !== -1) {
      output += String(arabicIndex);
      continue;
    }
    const extendedIndex = EXTENDED_ARABIC_INDIC.indexOf(char);
    if (extendedIndex !== -1) {
      output += String(extendedIndex);
      continue;
    }
    output += char;
  }
  return output;
}

/** Converts Latin digits to Arabic-Indic digits, for display in Arabic text. */
export function toArabicIndicDigits(input: string): string {
  let output = '';
  for (const char of input) {
    const code = char.charCodeAt(0);
    if (code >= 48 && code <= 57) {
      output += ARABIC_INDIC[code - 48] ?? char;
      continue;
    }
    output += char;
  }
  return output;
}

export function hasArabicDigits(input: string): boolean {
  for (const char of input) {
    if (ARABIC_INDIC.includes(char) || EXTENDED_ARABIC_INDIC.includes(char)) return true;
  }
  return false;
}
