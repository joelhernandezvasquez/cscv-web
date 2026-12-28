// All functions work on ISO strings ("YYYY-MM-DD") anchored at noon UTC,
// never on local-time Date objects, so the server timezone does not matter.

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
// Evangelizo only answers for dates within 30 days of today (both directions).
const MAX_DAYS_FROM_TODAY = 30;

const toDate = (iso: string): Date => new Date(`${iso}T12:00:00Z`);
const toIso = (date: Date): string => date.toISOString().slice(0, 10);

export const getTodayNY = (): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());

export const shiftDate = (iso: string, days: number): string => {
  const date = toDate(iso);
  date.setUTCDate(date.getUTCDate() + days);
  return toIso(date);
};

export const getDateBounds = (
  today: string,
  maxDays = MAX_DAYS_FROM_TODAY
): { min: string; max: string } => ({
  min: shiftDate(today, -maxDays),
  max: shiftDate(today, maxDays),
});

// A missing, malformed or out-of-range value falls back to today.
export const parseFecha = (
  value: string | string[] | undefined,
  maxDays = MAX_DAYS_FROM_TODAY
): string => {
  const today = getTodayNY();
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw || !ISO_DATE.test(raw)) return today;
  const date = toDate(raw);
  if (Number.isNaN(date.getTime()) || toIso(date) !== raw) return today;
  const { min, max } = getDateBounds(today, maxDays);
  if (raw < min || raw > max) return today;
  return raw;
};

// Sunday to Saturday of the week that contains `iso`.
export const getWeek = (iso: string): string[] => {
  const start = shiftDate(iso, -toDate(iso).getUTCDay());
  return Array.from({ length: 7 }, (_, index) => shiftDate(start, index));
};

const capitalize = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);

// "Lunes, 21 de diciembre de 2026"
export const formatDateLong = (iso: string): string =>
  capitalize(
    new Intl.DateTimeFormat('es', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(toDate(iso))
  );

// "2026-12-21" -> "20261221" (Evangelizo date format)
export const toCompactDate = (iso: string): string => iso.replace(/-/g, '');

const SHORT_DAYS = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'];

export const getShortDay = (iso: string): string => SHORT_DAYS[toDate(iso).getUTCDay()];

export const getDayNumber = (iso: string): number => toDate(iso).getUTCDate();

// "lunes 21 de diciembre"
export const formatDayLabel = (iso: string): string =>
  new Intl.DateTimeFormat('es', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(toDate(iso)).replace(',', '');
