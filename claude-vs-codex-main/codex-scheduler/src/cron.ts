import { getZonedParts } from "./timezone";

export type CronSpec = {
  minutes: Set<number> | null; // null means wildcard
  hours: Set<number> | null;
  dom: Set<number> | null; // day of month 1-31
  months: Set<number> | null; // month 1-12
  dow: Set<number> | null; // day of week 0-6 Sun=0
  raw: string;
};

const MONTH_NAMES: Record<string, number> = {
  jan: 1,
  feb: 2,
  mar: 3,
  apr: 4,
  may: 5,
  jun: 6,
  jul: 7,
  aug: 8,
  sep: 9,
  oct: 10,
  nov: 11,
  dec: 12,
};

const DOW_NAMES: Record<string, number> = {
  sun: 0,
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
  sat: 6,
};

function parsePartToken(
  token: string,
  min: number,
  max: number,
  names?: Record<string, number>
): number[] {
  const normalize = (v: string): number => {
    const lv = v.toLowerCase();
    if (names && lv in names) return names[lv]!;
    const n = Number(v);
    if (!Number.isFinite(n)) throw new Error(`Invalid number: ${v}`);
    return n;
  };

  // Handle steps (e.g., */5 or 1-10/2)
  const [rangePart, stepPart] = token.split("/");
  const step = stepPart ? Number(stepPart) : 1;
  if (stepPart && (!Number.isFinite(step) || step <= 0)) {
    throw new Error(`Invalid step: ${token}`);
  }

  const expandRange = (r: string): number[] => {
    if (r === "*") {
      return Array.from({ length: max - min + 1 }, (_, i) => i + min);
    }
    if (r.includes("-")) {
      const [a, b] = r.split("-");
      const start = normalize(a);
      const end = normalize(b);
      if (start > end) throw new Error(`Invalid range: ${r}`);
      return Array.from({ length: end - start + 1 }, (_, i) => i + start);
    }
    return [normalize(r)];
  };

  const base = expandRange(rangePart);
  const filtered = base.filter((n) => n >= min && n <= max);
  const stepped = filtered.filter((n) => ((n - min) % step) === 0);
  return stepped;
}

function parseField(
  field: string,
  min: number,
  max: number,
  names?: Record<string, number>
): Set<number> | null {
  if (field.trim() === "*") return null;
  const parts = field.split(",").flatMap((t) => parsePartToken(t.trim(), min, max, names));
  return new Set(parts);
}

export function parseCron(expr: string): CronSpec {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 5) {
    throw new Error(`Invalid cron expression (expect 5 fields): ${expr}`);
  }
  const [m, h, dom, mon, dow] = parts;
  return {
    minutes: parseField(m, 0, 59),
    hours: parseField(h, 0, 23),
    dom: parseField(dom, 1, 31),
    months: parseField(mon, 1, 12, MONTH_NAMES),
    dow: parseField(dow, 0, 6, DOW_NAMES),
    raw: expr,
  };
}

export function isDueAt(dateUtc: Date, timeZone: string, spec: CronSpec): boolean {
  const z = getZonedParts(dateUtc, timeZone);

  const match = (set: Set<number> | null, value: number): boolean => {
    if (set === null) return true;
    return set.has(value);
  };

  const minuteOk = match(spec.minutes, z.minute);
  const hourOk = match(spec.hours, z.hour);
  const monthOk = match(spec.months, z.month);
  const domOk = match(spec.dom, z.day);
  const dowOk = match(spec.dow, z.weekday);

  // Standard crontab semantics: day-of-month and day-of-week are OR when both specified (non-wildcard).
  const domWildcard = spec.dom === null;
  const dowWildcard = spec.dow === null;
  const dayOk = domWildcard && dowWildcard
    ? true
    : domWildcard
    ? dowOk
    : dowWildcard
    ? domOk
    : domOk || dowOk;

  return minuteOk && hourOk && monthOk && dayOk;
}

export function* occurrencesBetween(
  startExclusive: Date,
  endInclusive: Date,
  timeZone: string,
  spec: CronSpec,
  maxCount: number
): Generator<Date> {
  // Iterate minute by minute in UTC; match using zoned parts
  let cursor = new Date(Math.floor(startExclusive.getTime() / 60000) * 60000 + 60000);
  const end = new Date(Math.floor(endInclusive.getTime() / 60000) * 60000);
  let count = 0;
  while (cursor.getTime() <= end.getTime()) {
    if (isDueAt(cursor, timeZone, spec)) {
      yield new Date(cursor.getTime());
      count += 1;
      if (count >= maxCount) return;
    }
    cursor = new Date(cursor.getTime() + 60000);
  }
}

