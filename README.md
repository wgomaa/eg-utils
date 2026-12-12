# eg-utils

Small, tested TypeScript helpers for the data Egyptian apps keep re-implementing: mobile numbers,
Arabic-Indic digits, Arabic text normalisation and EGP money.

Zero dependencies. ESM. Types included.

```bash
npm install github:wgomaa/eg-utils
```

## Why

Every Arabic app I built for clinics and shops repeated the same four problems: customers type
`٠١٠١٢٣٤٥٦٧٨` in the phone field, prices arrive as `١٢٥٠ ج.م`, search fails because `أحمد` and `احمد`
are different strings, and phone numbers come in five shapes (`+20…`, `0020…`, `20…`, `0…`, with
spaces or dashes). This library fixes those once, with tests.

## API

### Phone — `src/phone.ts`

| Function | Result |
| --- | --- |
| `parseEgyptianPhone(input)` | `{ ok, local, international, operator, problem? }` |
| `isEgyptianMobile(input)` | `boolean` |
| `toInternational(input)` | `"+201012345678"` or `null` |
| `formatEgyptianPhone(input)` | `"0101 234 5678"` or `null` |

Accepts `01012345678`, `0101 234 5678`, `010-1234-5678`, `+201012345678`, `00201012345678`,
`201012345678` and Arabic-Indic digits. Knows the four operators: `010` Vodafone, `011` Etisalat,
`012` Orange, `015` WE. Landlines and foreign numbers fail with a reason (`empty`, `characters`,
`length`, `prefix`) instead of a bare `false`.

### Digits — `src/digits.ts`

| Function | Result |
| --- | --- |
| `toLatinDigits("٠١٢٣")` | `"0123"` |
| `toArabicIndicDigits("2026")` | `"٢٠٢٦"` |
| `hasArabicDigits("١٢")` | `true` |

Both Arabic-Indic (`٠١٢٣`) and Extended Arabic-Indic (`۰۱۲۳`, Persian) are handled.

### Arabic text — `src/arabic.ts`

| Function | Result |
| --- | --- |
| `normalizeArabic("أَحْمَد")` | `"احمد"` |
| `stripTashkeel("أَحْمَد")` | `"أحمد"` |
| `containsArabic(text, term)` | `true` when the term matches after normalisation |
| `isArabic(text)` | `true` when the text has Arabic letters |

`normalizeArabic` removes tashkeel and tatweel, unifies `أ إ آ` to `ا`, `ى` to `ي`, `ة` to `ه`,
`ؤ` to `و`, `ئ` to `ي`, converts Arabic-Indic digits to Latin, and collapses whitespace. That is what
you want for search; use `stripTashkeel` when the letters must stay as the author wrote them.

### Money — `src/money.ts`

| Function | Result |
| --- | --- |
| `formatEgp(1234)` | `"1,234 ج.م"` |
| `formatEgp(1234.5, { decimals: true })` | `"1,234.50 ج.م"` |
| `formatEgp(1250, { arabicDigits: true })` | `"١,٢٥٠ ج.م"` |
| `parseEgp("١٢٥٠ ج.م")` | `1250` |
| `parseEgp("1,234.50")` | `1234.5` |

`parseEgp` reads the Arabic thousands separator (`٬`) and decimal separator (`٫`) too, and returns
`null` when there is no number in the text.

## Use

```ts
import { parseEgyptianPhone, formatEgp, normalizeArabic } from 'eg-utils';

const phone = parseEgyptianPhone('٠١٠١ ٢٣٤ ٥٦٧٨');
if (!phone.ok) throw new Error(`bad phone: ${phone.problem}`);
console.log(phone.international); // +201012345678
console.log(phone.operator);      // vodafone

formatEgp(1250, { arabicDigits: true }); // "١,٢٥٠ ج.م"

normalizeArabic('أَحْمَد  عَلِي');        // "احمد علي"
```

## Development

```bash
npm install
npm test        # 32 tests
npm run typecheck
npm run build   # dist/ with .js, .d.ts and source maps
```

CI runs typecheck, tests, the build, and then imports `dist/index.js` to confirm the built package
actually loads.

## Decisions

- **Reasons, not just booleans.** A form needs to tell the customer *why* the number is wrong, so
  `parseEgyptianPhone` returns a `problem` code.
- **No throwing.** Every function returns a value (`null` or `{ ok: false }`); the caller decides what
  to do with it.
- **Normalisation is explicit.** `normalizeArabic` changes letters (search), `stripTashkeel` does not
  (display). Mixing them up silently changes what a user sees.
- **No dependencies.** The whole library is a few hundred lines and the tests run in milliseconds.

## Roadmap

- [ ] Support the Arabic decimal separator in `formatEgp` output
- [ ] `parseEgyptianNationalId` (governorate, birth date, gender)
- [ ] Publish to npm

## License

MIT — see [LICENSE](LICENSE). Built by [Wael Gomaa](https://wael-portfolio.surge.sh).
