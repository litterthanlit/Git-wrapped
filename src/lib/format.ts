import type { WrappedData } from "./types";

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-US").format(Math.round(n));
}

export function formatCompact(n: number): string {
  if (n >= 100000) return `${(n / 1000).toFixed(0)}k`;
  if (n >= 10000) return `${(n / 1000).toFixed(1)}k`;
  return formatNumber(n);
}

export function formatShortDate(isoDate: string): string {
  if (!isoDate || isoDate.length < 10) return "";
  const [, mStr, dStr] = isoDate.split("-");
  const m = Number.parseInt(mStr, 10) - 1;
  const d = Number.parseInt(dStr, 10);
  if (Number.isNaN(m) || Number.isNaN(d) || m < 0 || m > 11) return isoDate;
  return `${SHORT_MONTHS[m]} ${d}`;
}

export function formatDateRange(start: string, end: string): string {
  if (!start || !end) return "";
  if (start === end) return formatShortDate(start);
  return `${formatShortDate(start)} – ${formatShortDate(end)}`;
}

export function formatPercent(ratio: number): string {
  if (ratio > 0 && ratio < 0.005) return "<1%";
  return `${Math.round(ratio * 100)}%`;
}

export function formatHourTick(hour: number): string {
  if (hour === 0) return "12a";
  if (hour === 6) return "6a";
  if (hour === 12) return "12p";
  if (hour === 18) return "6p";
  return "";
}

export function isValidWrappedData(input: unknown): input is WrappedData {
  if (!input || typeof input !== "object") return false;
  const obj = input as Record<string, unknown>;
  return (
    typeof obj.year === "number" &&
    typeof obj.user === "object" &&
    obj.user !== null &&
    typeof (obj.user as Record<string, unknown>).login === "string" &&
    typeof obj.totals === "object" &&
    obj.totals !== null &&
    typeof (obj.totals as Record<string, unknown>).contributions === "number" &&
    typeof obj.calendar === "object" &&
    obj.calendar !== null &&
    Array.isArray((obj.calendar as Record<string, unknown>).days) &&
    Array.isArray(obj.topRepos) &&
    typeof obj.rhythm === "object" &&
    obj.rhythm !== null &&
    typeof obj.personality === "object" &&
    obj.personality !== null
  );
}

export function buildTextRecap(data: WrappedData): string {
  const topRepo = data.topRepos[0];
  const lines = [
    `Git Wrapped ${data.year} — @${data.user.login}`,
    `${data.personality.archetype}: ${data.personality.tagline}`,
    "",
    `• ${formatNumber(data.totals.contributions)} contributions across ${data.totals.activeDays} active days`,
    `• Longest streak: ${data.totals.longestStreak.days} days (${formatDateRange(
      data.totals.longestStreak.startDate,
      data.totals.longestStreak.endDate
    )})`,
  ];
  if (topRepo) {
    lines.push(
      `• Most committed repo: ${topRepo.name} (${formatNumber(topRepo.commits)} commits)`
    );
  }
  if (data.totals.pullRequests > 0) {
    lines.push(`• Pull requests shipped: ${formatNumber(data.totals.pullRequests)}`);
  }
  if (data.rhythm.sampleSize > 0 && data.rhythm.peakWindowLabel) {
    lines.push(
      `• Peak rhythm: ${data.rhythm.peakWeekday}s, ${data.rhythm.peakWindowLabel}`
    );
  } else {
    lines.push(`• Peak day of week: ${data.rhythm.peakWeekday}s`);
  }
  lines.push("", "Generated locally with Git Wrapped");
  return lines.join("\n");
}
