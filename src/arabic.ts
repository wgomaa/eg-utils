const TASHKEEL = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
const TATWEEL = /\u0640/g;

/**
 * Prepares Arabic text for comparison and search: removes tashkeel (diacritics)
 * and tatweel, unifies the alef/ya/ta-marbuta/hamza variants, converts
 * Arabic-Indic digits to Latin and collapses whitespace.
 *
 * "أَحْمَد  مُحَمَّد" -> "احمد محمد"
 */
export function normalizeArabic(input: string): string {
  return input
    .replace(TASHKEEL, '')
    .replace(TATWEEL, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[\u0660-\u0669]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/\s+/g, ' ')
    .trim();
}

/** Removes diacritics only, keeping the letters as written. */
export function stripTashkeel(input: string): string {
  return input.replace(TASHKEEL, '').replace(TATWEEL, '');
}

/** Case-insensitive, diacritic-insensitive "does the text contain the term". */
export function containsArabic(text: string, term: string): boolean {
  return normalizeArabic(text).includes(normalizeArabic(term));
}

export function isArabic(input: string): boolean {
  return /[\u0600-\u06FF]/.test(input);
}
