// Dates (and country names) in Punjabi.
//
// Chrome and Edge know no Punjabi month, no day and no "2 days ago": they write
// "2026 M12 31". This gives them the words. It is downloaded only by visitors who
// read the site in Punjabi (packs.ts), does nothing in a browser that already has
// the words, and leaves every other language to the browser.
import { PA_COUNTRIES } from './paCountries';

const MONTHS = ['ਜਨਵਰੀ', 'ਫ਼ਰਵਰੀ', 'ਮਾਰਚ', 'ਅਪ੍ਰੈਲ', 'ਮਈ', 'ਜੂਨ', 'ਜੁਲਾਈ', 'ਅਗਸਤ', 'ਸਤੰਬਰ', 'ਅਕਤੂਬਰ', 'ਨਵੰਬਰ', 'ਦਸੰਬਰ'];
const DAYS = ['ਐਤਵਾਰ', 'ਸੋਮਵਾਰ', 'ਮੰਗਲਵਾਰ', 'ਬੁੱਧਵਾਰ', 'ਵੀਰਵਾਰ', 'ਸ਼ੁੱਕਰਵਾਰ', 'ਸ਼ਨਿੱਚਰਵਾਰ'];
const DAYS_SHORT = ['ਐਤ', 'ਸੋਮ', 'ਮੰਗਲ', 'ਬੁੱਧ', 'ਵੀਰ', 'ਸ਼ੁੱਕਰ', 'ਸ਼ਨਿੱਚਰ'];
const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const EN_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** One, several, and after "in". */
const UNITS: Record<string, [one: string, many: string, within: string]> = {
  second: ['ਸਕਿੰਟ', 'ਸਕਿੰਟ', 'ਸਕਿੰਟਾਂ'],
  minute: ['ਮਿੰਟ', 'ਮਿੰਟ', 'ਮਿੰਟਾਂ'],
  hour: ['ਘੰਟਾ', 'ਘੰਟੇ', 'ਘੰਟਿਆਂ'],
  day: ['ਦਿਨ', 'ਦਿਨ', 'ਦਿਨਾਂ'],
  week: ['ਹਫ਼ਤਾ', 'ਹਫ਼ਤੇ', 'ਹਫ਼ਤਿਆਂ'],
  month: ['ਮਹੀਨਾ', 'ਮਹੀਨੇ', 'ਮਹੀਨਿਆਂ'],
  year: ['ਸਾਲ', 'ਸਾਲ', 'ਸਾਲਾਂ'],
};
const NEAR: Record<string, string> = { 'second 0': 'ਹੁਣੇ', 'minute 0': 'ਹੁਣੇ', 'day 0': 'ਅੱਜ', 'day -1': 'ਕੱਲ੍ਹ', 'day 1': 'ਭਲਕੇ' };

type Tags = Intl.LocalesArgument;
type Options = Intl.DateTimeFormatOptions;
const isPunjabi = (tags: Tags) => /^pa\b/i.test(String(Array.isArray(tags) ? tags[0] : tags ?? ''));
const DATE_PARTS = ['weekday', 'year', 'month', 'day', 'dateStyle'] as const;
const TIME_PARTS = ['hour', 'minute', 'second', 'dayPeriod', 'fractionalSecondDigits', 'timeStyle'] as const;
const has = (o: Options | undefined, names: readonly (keyof Options)[]) => !!o && names.some(n => o[n] !== undefined);
const NUMERIC_DATE: Options = { day: 'numeric', month: 'numeric', year: 'numeric' };
const TIME: Options = { hour: '2-digit', minute: '2-digit' };

export function addPunjabiDates() {
  if (/[\u0A00-\u0A7F]/.test(new Intl.DateTimeFormat('pa', { month: 'long' }).format(new Date()))) return;

  const Dates = Intl.DateTimeFormat;
  const Ago = Intl.RelativeTimeFormat;

  /** The British order (31 December 2026) with Punjabi words. */
  const punjabi = (options?: Options) => {
    const base = new Dates('en-GB', options);
    const word = (p: Intl.DateTimeFormatPart): string => {
      if (p.type === 'month') return MONTHS[EN_MONTHS.indexOf(p.value.slice(0, 3))] ?? p.value;
      if (p.type === 'weekday') return (options?.weekday === 'long' || options?.dateStyle === 'full' ? DAYS : DAYS_SHORT)[EN_DAYS.indexOf(p.value.slice(0, 3))] ?? p.value;
      if (p.type === 'literal') return p.value.replace(/ at /, ', ');
      return p.value;
    };
    const formatToParts = (d?: Date | number) => base.formatToParts(d).map(p => ({ ...p, value: word(p) }));
    const format = (d?: Date | number) => formatToParts(d).map(p => p.value).join('');
    return {
      format, formatToParts,
      formatRange: (a: Date | number, b: Date | number) => `${format(a)} – ${format(b)}`,
      resolvedOptions: () => ({ ...base.resolvedOptions(), locale: 'pa-IN' }),
    } as unknown as Intl.DateTimeFormat;
  };

  // Called with or without `new`, like the browser's own.
  const DateTimeFormat = function (tags?: Tags, options?: Options) {
    return isPunjabi(tags) ? punjabi(options) : new Dates(tags, options);
  } as unknown as typeof Intl.DateTimeFormat;
  Object.assign(DateTimeFormat, { supportedLocalesOf: Dates.supportedLocalesOf.bind(Dates) });
  Object.defineProperty(DateTimeFormat, 'prototype', { value: Dates.prototype });
  Object.assign(Intl, { DateTimeFormat });

  if (Ago) {
    const RelativeTimeFormat = function (tags?: Tags, options?: Intl.RelativeTimeFormatOptions) {
      if (!isPunjabi(tags)) return new Ago(tags as string, options);
      return {
        format(value: number, unit: Intl.RelativeTimeFormatUnit) {
          const name = String(unit).replace(/s$/, '');
          const near = options?.numeric === 'auto' ? NEAR[`${name} ${value === 0 ? 0 : value}`] : undefined;
          if (near) return near;
          const [one, many, within] = UNITS[name] ?? [name, name, name];
          const n = Math.abs(value);
          if (value < 0 || Object.is(value, -0)) return `${n} ${n === 1 ? one : many} ਪਹਿਲਾਂ`;
          return `${n} ${n === 1 ? one.replace(/ਾ$/, 'ੇ') : within} ਵਿੱਚ`;
        },
        resolvedOptions: () => ({ ...new Ago('en', options).resolvedOptions(), locale: 'pa-IN' }),
      };
    } as unknown as typeof Intl.RelativeTimeFormat;
    Object.assign(RelativeTimeFormat, { supportedLocalesOf: Ago.supportedLocalesOf.bind(Ago) });
    Object.defineProperty(RelativeTimeFormat, 'prototype', { value: Ago.prototype });
    Object.assign(Intl, { RelativeTimeFormat });
  }

  const Names = Intl.DisplayNames;
  if (Names) {
    const DisplayNames = function (tags: Tags, options: Intl.DisplayNamesOptions) {
      const own = new Names(tags as string, options);
      if (!isPunjabi(tags) || options.type !== 'region') return own;
      return { of: (code: string) => PA_COUNTRIES[code.toUpperCase()] ?? own.of(code), resolvedOptions: () => own.resolvedOptions() };
    } as unknown as typeof Intl.DisplayNames;
    Object.assign(DisplayNames, { supportedLocalesOf: Names.supportedLocalesOf.bind(Names) });
    Object.defineProperty(DisplayNames, 'prototype', { value: Names.prototype });
    Object.assign(Intl, { DisplayNames });
  }

  // date.toLocaleDateString('pa-IN', …) and its two sisters.
  const own = Date.prototype;
  const { toLocaleDateString, toLocaleTimeString, toLocaleString } = own;
  own.toLocaleDateString = function (this: Date, tags?: Tags, o?: Options) {
    return isPunjabi(tags) && !Number.isNaN(this.getTime()) ? punjabi(has(o, DATE_PARTS) ? o : { ...o, ...NUMERIC_DATE }).format(this) : toLocaleDateString.call(this, tags, o);
  };
  own.toLocaleTimeString = function (this: Date, tags?: Tags, o?: Options) {
    return isPunjabi(tags) && !Number.isNaN(this.getTime()) ? punjabi(has(o, TIME_PARTS) ? o : { ...o, ...TIME }).format(this) : toLocaleTimeString.call(this, tags, o);
  };
  own.toLocaleString = function (this: Date, tags?: Tags, o?: Options) {
    return isPunjabi(tags) && !Number.isNaN(this.getTime()) ? punjabi(has(o, [...DATE_PARTS, ...TIME_PARTS]) ? o : { ...o, ...NUMERIC_DATE, ...TIME }).format(this) : toLocaleString.call(this, tags, o);
  };
}
