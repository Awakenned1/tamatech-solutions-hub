/** Shared (client + server) helpers for consultation requests. */

export const timeSlots = ["09:00", "10:30", "12:00", "14:00", "15:30"] as const;
export const meetingFormats = [
  { value: "video", label: "Video call" },
  { value: "phone", label: "Phone call" },
  { value: "in_person", label: "In person (Gauteng)" },
] as const;

const TZ = "Africa/Johannesburg";

/** Today's date in South Africa as YYYY-MM-DD. */
export function todayInSA(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(now);
}

function addDays(isoDate: string, days: number) {
  const d = new Date(`${isoDate}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function isWeekday(isoDate: string) {
  const day = new Date(`${isoDate}T12:00:00Z`).getUTCDay();
  return day !== 0 && day !== 6;
}

/** Fixed-date South African public holidays (Public Holidays Act 36 of 1994), as MM-DD. */
const fixedHolidays = [
  "01-01", // New Year's Day
  "03-21", // Human Rights Day
  "04-27", // Freedom Day
  "05-01", // Workers' Day
  "06-16", // Youth Day
  "08-09", // National Women's Day
  "09-24", // Heritage Day
  "12-16", // Day of Reconciliation
  "12-25", // Christmas Day
  "12-26", // Day of Goodwill
];

/** Easter Sunday for a given year (anonymous Gregorian algorithm), as YYYY-MM-DD. */
function easterSunday(year: number) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

const holidayCache = new Map<number, Set<string>>();

/** All South African public holidays in a year, including Sunday holidays observed on Monday. */
function publicHolidays(year: number) {
  let set = holidayCache.get(year);
  if (set) return set;
  const easter = easterSunday(year);
  const dates = [
    ...fixedHolidays.map((md) => `${year}-${md}`),
    addDays(easter, -2), // Good Friday
    addDays(easter, 1), // Family Day
  ];
  set = new Set(dates);
  for (const date of dates) {
    if (new Date(`${date}T12:00:00Z`).getUTCDay() === 0) set.add(addDays(date, 1));
  }
  holidayCache.set(year, set);
  return set;
}

function isWorkingDay(isoDate: string) {
  return isWeekday(isoDate) && !publicHolidays(Number(isoDate.slice(0, 4))).has(isoDate);
}

/** The next `count` working days (weekdays that aren't SA public holidays), starting tomorrow. */
export function bookableDates(count = 15, now = new Date()) {
  const dates: string[] = [];
  let cursor = todayInSA(now);
  while (dates.length < count) {
    cursor = addDays(cursor, 1);
    if (isWorkingDay(cursor)) dates.push(cursor);
  }
  return dates;
}

export function isBookableDate(isoDate: string, now = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return false;
  const today = todayInSA(now);
  return isoDate > today && isoDate <= addDays(today, 60) && isWorkingDay(isoDate);
}

export function formatBookingDate(isoDate: string) {
  return new Intl.DateTimeFormat("en-ZA", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T12:00:00Z`));
}
