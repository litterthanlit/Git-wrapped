import type { WrappedData, WrappedDay } from "./types";

function generateDemoDays(year: number): WrappedDay[] {
  const days: WrappedDay[] = [];
  const start = new Date(Date.UTC(year, 0, 1));
  const end = new Date(Date.UTC(year, 11, 31));
  let idx = 0;

  for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
    const iso = d.toISOString().slice(0, 10);
    const wd = d.getUTCDay();
    const month = d.getUTCMonth();

    // Deterministic organic shipping curve peaking in May and October
    const seasonal = month === 9 ? 1.55 : month === 4 ? 1.35 : month === 7 ? 0.72 : 1.0;
    const weekdayBoost = wd === 0 || wd === 6 ? 0.42 : wd === 3 || wd === 4 ? 1.3 : 1.0;
    const wave = Math.sin(idx * 0.37) * 0.5 + Math.cos(idx * 0.13) * 0.5;
    const streakBand = idx >= 268 && idx <= 299; // 32-day October streak

    let count = 0;
    if (streakBand || wave > -0.22) {
      const raw = Math.round(((wave + 1.15) * 4.8 * seasonal * weekdayBoost));
      count = Math.max(streakBand ? 3 : 0, raw);
    }

    if (iso === `${year}-10-15`) {
      count = 34;
    }

    const level: 0 | 1 | 2 | 3 | 4 =
      count === 0 ? 0 : count <= 3 ? 1 : count <= 7 ? 2 : count <= 12 ? 3 : 4;

    days.push({ date: iso, count, level });
    idx += 1;
  }

  return days;
}

const DEMO_YEAR = 2026;
const demoDays = generateDemoDays(DEMO_YEAR);

const monthShort = [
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
const monthlyCounts = Array(12).fill(0);
const byWeekday = Array(7).fill(0);
for (const day of demoDays) {
  const dt = new Date(`${day.date}T12:00:00Z`);
  monthlyCounts[dt.getUTCMonth()] += day.count;
  byWeekday[dt.getUTCDay()] += day.count;
}

export const DEMO_WRAPPED: WrappedData = {
  version: 1,
  generatedAt: `${DEMO_YEAR}-12-02T12:00:00.000Z`,
  year: DEMO_YEAR,
  source: "demo",
  user: {
    login: "maya-chen",
    name: "Maya Chen",
    profileUrl: "https://github.com",
  },
  totals: {
    contributions: demoDays.reduce((sum, d) => sum + d.count, 0),
    commits: 1418,
    pullRequests: 186,
    reviews: 94,
    issues: 47,
    restrictedContributions: 412,
    activeDays: demoDays.filter((d) => d.count > 0).length,
    totalDaysInPeriod: demoDays.length,
    longestStreak: {
      days: 32,
      startDate: `${DEMO_YEAR}-09-26`,
      endDate: `${DEMO_YEAR}-10-27`,
    },
    currentStreak: 9,
    linesAdded: 64820,
    linesDeleted: 29140,
  },
  calendar: {
    days: demoDays,
    peakDay: {
      date: `${DEMO_YEAR}-10-15`,
      count: 34,
    },
    peakMonth: {
      month: "October",
      monthIndex: 9,
      count: monthlyCounts[9],
    },
    monthlyTotals: monthShort.map((month, idx) => ({
      month,
      count: monthlyCounts[idx],
    })),
  },
  topRepos: [
    {
      name: "canvas-engine",
      fullName: "maya-chen/canvas-engine",
      commits: 468,
      share: 0.412,
      language: "TypeScript",
      languageColor: "#3178C6",
      stars: 284,
      isPrivate: false,
      linesAdded: 28400,
    },
    {
      name: "local-sync",
      fullName: "maya-chen/local-sync",
      commits: 241,
      share: 0.212,
      language: "Rust",
      languageColor: "#C85A32",
      stars: 96,
      isPrivate: true,
      linesAdded: 14210,
    },
    {
      name: "design-tokens",
      fullName: "maya-chen/design-tokens",
      commits: 189,
      share: 0.166,
      language: "CSS",
      languageColor: "#563D7C",
      stars: 63,
      isPrivate: false,
    },
    {
      name: "cli-workbench",
      fullName: "maya-chen/cli-workbench",
      commits: 134,
      share: 0.118,
      language: "Go",
      languageColor: "#00ADD8",
      stars: 41,
      isPrivate: false,
    },
    {
      name: "shader-notes",
      fullName: "maya-chen/shader-notes",
      commits: 104,
      share: 0.092,
      language: "TypeScript",
      languageColor: "#3178C6",
      stars: 19,
      isPrivate: false,
    },
  ],
  languages: [
    { name: "TypeScript", color: "#3178C6", commits: 572, share: 0.504 },
    { name: "Rust", color: "#C85A32", commits: 241, share: 0.212 },
    { name: "CSS", color: "#563D7C", commits: 189, share: 0.166 },
    { name: "Go", color: "#00ADD8", commits: 134, share: 0.118 },
  ],
  rhythm: {
    byHour: [
      18, 9, 4, 1, 0, 2, 7, 14, 26, 48, 63, 71, 52, 44, 68, 82, 79, 54, 39, 46,
      74, 96, 108, 57,
    ],
    byWeekday,
    peakHour: 22,
    peakWindowLabel: "9 PM – 12 AM",
    peakWeekday: "Thursday",
    weekendShare: 0.14,
    sampleSize: 1058,
    timezone: "America/Los_Angeles",
  },
  personality: {
    archetype: "The Night Architect",
    tagline: "Your cleanest work lands after the noise dies down.",
    summary:
      "You anchored the year in canvas-engine with 468 commits and held a 32-day unbroken run through October. Thursdays between 9 PM and midnight were your sharpest shipping window.",
    commitStyle: {
      topPrefix: "feat",
      medianLength: 38,
      sampleMessages: [
        "feat: lock frame scheduler to 120hz pointer cadence",
        "fix: preserve drag momentum when crossing canvas bounds",
        "refactor: collapse token resolver into single pass",
      ],
    },
  },
};
