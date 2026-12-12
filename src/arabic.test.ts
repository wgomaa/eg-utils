import { describe, expect, it } from 'vitest';
import { containsArabic, isArabic, normalizeArabic, stripTashkeel } from './arabic.js';

describe('normalizeArabic', () => {
  it('removes tashkeel and tatweel', () => {
    expect(normalizeArabic('أَحْمَد')).toBe('احمد');
    expect(normalizeArabic('محمـــد')).toBe('محمد');
  });

  it('unifies alef, ya, ta marbuta and hamza forms', () => {
    expect(normalizeArabic('إبراهيم')).toBe('ابراهيم');
    expect(normalizeArabic('آمنة')).toBe('امنه');
    expect(normalizeArabic('مصطفى')).toBe('مصطفي');
    expect(normalizeArabic('مسؤول')).toBe('مسوول');
    expect(normalizeArabic('شاطئ')).toBe('شاطي');
  });

  it('collapses whitespace', () => {
    expect(normalizeArabic('  وائل   جمعة  ')).toBe('وايل جمعه');
  });

  it('converts Arabic-Indic digits to Latin', () => {
    expect(normalizeArabic('فرقة ٣')).toBe('فرقه 3');
  });

  it('leaves Latin text alone', () => {
    expect(normalizeArabic('Wael Gomaa')).toBe('Wael Gomaa');
  });
});

describe('stripTashkeel', () => {
  it('keeps the letters as written', () => {
    expect(stripTashkeel('أَحْمَد')).toBe('أحمد');
  });
});

describe('containsArabic', () => {
  it('matches through diacritics and letter variants', () => {
    expect(containsArabic('أحمد علي', 'احمد')).toBe(true);
    expect(containsArabic('كلية الحاسبات', 'الحاسبات')).toBe(true);
    expect(containsArabic('كلية الحاسبات', 'طب')).toBe(false);
  });
});

describe('isArabic', () => {
  it('detects Arabic letters', () => {
    expect(isArabic('قنا')).toBe(true);
    expect(isArabic('Qena')).toBe(false);
  });
});
