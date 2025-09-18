type ZonedParts = {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  hour: number; // 0-23
  minute: number; // 0-59
  weekday: number; // 0-6 Sunday=0
};

export function floorToMinute(date: Date): Date {
  const t = date.getTime();
  return new Date(Math.floor(t / 60000) * 60000);
}

export function nextMinute(date: Date): Date {
  return new Date(floorToMinute(date).getTime() + 60000);
}

export function getZonedParts(dateUtc: Date, timeZone: string): ZonedParts {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    weekday: "short",
  });
  const parts = fmt.formatToParts(dateUtc);

  const map = new Map(parts.map((p) => [p.type, p.value] as const));

  const weekdayStr = (map.get("weekday") || "Sun").slice(0, 3);
  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  return {
    year: Number(map.get("year")),
    month: Number(map.get("month")),
    day: Number(map.get("day")),
    hour: Number(map.get("hour")),
    minute: Number(map.get("minute")),
    weekday: weekdayMap[weekdayStr] ?? 0,
  };
}

