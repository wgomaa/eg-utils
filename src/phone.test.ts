import { describe, expect, it } from 'vitest';
import { formatEgyptianPhone, isEgyptianMobile, parseEgyptianPhone, toInternational } from './phone.js';

describe('parseEgyptianPhone', () => {
  it('accepts the local form', () => {
    const parsed = parseEgyptianPhone('01012345678');
    expect(parsed).toEqual({ ok: true, local: '01012345678', international: '+201012345678', operator: 'vodafone' });
  });

  it('accepts spaces, dashes and brackets', () => {
    expect(parseEgyptianPhone('0101 234 5678').local).toBe('01012345678');
    expect(parseEgyptianPhone('010-1234-5678').local).toBe('01012345678');
    expect(parseEgyptianPhone('(010) 12345678').local).toBe('01012345678');
  });

  it('accepts the +20 and 0020 forms', () => {
    expect(parseEgyptianPhone('+201012345678').international).toBe('+201012345678');
    expect(parseEgyptianPhone('00201012345678').international).toBe('+201012345678');
    expect(parseEgyptianPhone('201012345678').local).toBe('01012345678');
  });

  it('accepts Arabic-Indic digits', () => {
    expect(parseEgyptianPhone('٠١٠١٢٣٤٥٦٧٨').local).toBe('01012345678');
  });

  it('knows the four operators', () => {
    expect(parseEgyptianPhone('01012345678').operator).toBe('vodafone');
    expect(parseEgyptianPhone('01112345678').operator).toBe('etisalat');
    expect(parseEgyptianPhone('01212345678').operator).toBe('orange');
    expect(parseEgyptianPhone('01512345678').operator).toBe('we');
  });

  it('rejects landlines, foreign numbers and wrong lengths', () => {
    expect(parseEgyptianPhone('0961234567')).toMatchObject({ ok: false, problem: 'length' });
    expect(parseEgyptianPhone('01312345678')).toMatchObject({ ok: false, problem: 'prefix' });
    expect(parseEgyptianPhone('0101234567')).toMatchObject({ ok: false, problem: 'length' });
    expect(parseEgyptianPhone('+14155552671')).toMatchObject({ ok: false, problem: 'length' });
  });

  it('rejects empty input and text without digits', () => {
    expect(parseEgyptianPhone('   ')).toMatchObject({ ok: false, problem: 'empty' });
    expect(parseEgyptianPhone('رقمي').ok).toBe(false);
  });
});

describe('helpers', () => {
  it('isEgyptianMobile', () => {
    expect(isEgyptianMobile('01012345678')).toBe(true);
    expect(isEgyptianMobile('0101234')).toBe(false);
  });

  it('toInternational', () => {
    expect(toInternational('01012345678')).toBe('+201012345678');
    expect(toInternational('nope')).toBeNull();
  });

  it('formatEgyptianPhone groups the digits', () => {
    expect(formatEgyptianPhone('01012345678')).toBe('0101 234 5678');
    expect(formatEgyptianPhone('123')).toBeNull();
  });
});
