#!/usr/bin/env node
/**
 * Zero-dependency standalone HTML renderer for Git Wrapped.
 * Single-typeface (Inter), Vercel-polished 6-chapter experience with precision
 * 24h chronograph arc dial, live 4:5 / 16:9 layout toggle, and 4 collector editions.
 *
 * Usage:
 *   node skills/git-wrapped/scripts/render.mjs \
 *     --in public/wrapped.json \
 *     --out git-wrapped-2026.html
 */

import fs from "node:fs";
import path from "node:path";

function parseArgs(argv) {
  const args = { inPath: "public/wrapped.json", outPath: "" };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--in" && argv[i + 1]) args.inPath = argv[++i];
    else if (a === "--out" && argv[i + 1]) args.outPath = argv[++i];
  }
  return args;
}

function escapeJsonForScript(obj) {
  return JSON.stringify(obj).replace(/<\//g, "<\\/");
}

function buildHtml(data) {
  const safeJson = escapeJsonForScript(data);
  const title = `Git Wrapped ${data.year} — @${data.user.login}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title.replace(/</g, "&lt;")}</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; }
    h1, p, dl, dt, dd { margin: 0; }
    button { background: transparent; border: 0; color: inherit; font: inherit; padding: 0; }
    body {
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      transition: background-color 450ms cubic-bezier(0.23, 1, 0.32, 1), color 350ms cubic-bezier(0.23, 1, 0.32, 1);
    }
    .font-tabular { font-variant-numeric: tabular-nums; }
    .font-display { font-weight: 600; letter-spacing: -0.044em; line-height: 0.96; }
    .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
    .hidden { display: none; }
    .block { display: block; }
    .flex { display: flex; }
    .inline-flex { display: inline-flex; }
    .grid { display: grid; }
    .flex-col { flex-direction: column; }
    .flex-wrap { flex-wrap: wrap; }
    .flex-1 { flex: 1 1 0%; }
    .shrink-0 { flex-shrink: 0; }
    .items-center { align-items: center; }
    .items-baseline { align-items: baseline; }
    .justify-center { justify-content: center; }
    .justify-between { justify-content: space-between; }
    .justify-end { justify-content: flex-end; }
    .grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
    .grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .grid-cols-6 { grid-template-columns: repeat(6, minmax(0, 1fr)); }
    .gap-1\\.5 { gap: 0.375rem; }
    .gap-2 { gap: 0.5rem; }
    .gap-3 { gap: 0.75rem; }
    .gap-4 { gap: 1rem; }
    .gap-6 { gap: 1.5rem; }
    .gap-x-4 { column-gap: 1rem; }
    .gap-y-3 { row-gap: 0.75rem; }
    .min-h-screen { min-height: 100vh; }
    .min-h-0 { min-height: 0; }
    .min-w-0 { min-width: 0; }
    .min-h-\\[225px\\] { min-height: 225px; }
    .min-h-\\[240px\\] { min-height: 240px; }
    .min-h-\\[420px\\] { min-height: 420px; }
    .min-h-\\[550px\\] { min-height: 550px; }
    .w-full { width: 100%; }
    .h-full { height: 100%; }
    .w-3\\.5 { width: 0.875rem; }
    .h-3\\.5 { height: 0.875rem; }
    .h-\\[2px\\] { height: 2px; }
    .max-w-\\[395px\\] { max-width: 395px; }
    .max-w-\\[560px\\] { max-width: 560px; }
    .max-w-\\[920px\\] { max-width: 920px; }
    .max-w-\\[42ch\\] { max-width: 42ch; }
    .aspect-\\[9\\/16\\] { aspect-ratio: 9 / 16; }
    .mx-auto { margin-left: auto; margin-right: auto; }
    .my-auto { margin-top: auto; margin-bottom: auto; }
    .my-3 { margin-top: 0.75rem; margin-bottom: 0.75rem; }
    .my-4 { margin-top: 1rem; margin-bottom: 1rem; }
    .-my-1 { margin-top: -0.25rem; margin-bottom: -0.25rem; }
    .mt-0\\.5 { margin-top: 0.125rem; }
    .mt-2\\.5 { margin-top: 0.625rem; }
    .mt-3 { margin-top: 0.75rem; }
    .mt-4 { margin-top: 1rem; }
    .mt-5 { margin-top: 1.25rem; }
    .mr-0\\.5 { margin-right: 0.125rem; }
    .mb-2\\.5 { margin-bottom: 0.625rem; }
    .p-0\\.5 { padding: 0.125rem; }
    .p-5 { padding: 1.25rem; }
    .px-2 { padding-left: 0.5rem; padding-right: 0.5rem; }
    .px-2\\.5 { padding-left: 0.625rem; padding-right: 0.625rem; }
    .px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
    .px-3\\.5 { padding-left: 0.875rem; padding-right: 0.875rem; }
    .px-4 { padding-left: 1rem; padding-right: 1rem; }
    .py-1 { padding-top: 0.25rem; padding-bottom: 0.25rem; }
    .py-1\\.5 { padding-top: 0.375rem; padding-bottom: 0.375rem; }
    .py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }
    .py-4 { padding-top: 1rem; padding-bottom: 1rem; }
    .pt-1 { padding-top: 0.25rem; }
    .pt-3\\.5 { padding-top: 0.875rem; }
    .pt-4 { padding-top: 1rem; }
    .pb-1 { padding-bottom: 0.25rem; }
    .relative { position: relative; }
    .overflow-hidden { overflow: hidden; }
    .border { border-width: 1px; border-style: solid; }
    .border-t { border-top-width: 1px; border-top-style: solid; }
    .rounded-\\[4px\\] { border-radius: 4px; }
    .rounded-\\[6px\\] { border-radius: 6px; }
    .rounded-\\[12px\\] { border-radius: 12px; }
    .rounded-full { border-radius: 9999px; }
    .text-left { text-align: left; }
    .text-xs { font-size: 0.75rem; line-height: 1rem; }
    .text-sm { font-size: 0.875rem; line-height: 1.25rem; }
    .text-\\[11px\\] { font-size: 11px; line-height: 1.3; }
    .text-\\[11\\.5px\\] { font-size: 11.5px; line-height: 1.3; }
    .text-\\[14\\.5px\\] { font-size: 14.5px; line-height: 1.35; }
    .text-\\[15px\\] { font-size: 15px; line-height: 1.4; }
    .leading-\\[1\\.45\\] { line-height: 1.45; }
    .font-medium { font-weight: 500; }
    .font-semibold { font-weight: 600; }
    .tracking-\\[-0\\.01em\\] { letter-spacing: -0.01em; }
    .tracking-\\[-0\\.015em\\] { letter-spacing: -0.015em; }
    .tracking-\\[-0\\.02em\\] { letter-spacing: -0.02em; }
    .tracking-\\[-0\\.025em\\] { letter-spacing: -0.025em; }
    .truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .break-words { overflow-wrap: break-word; }
    .cursor-pointer { cursor: pointer; }
    .origin-left { transform-origin: left center; }
    .transition-all { transition: all 400ms cubic-bezier(0.23, 1, 0.32, 1); }
    .transition-colors { transition: color 200ms ease, background-color 200ms ease, border-color 200ms ease; }
    .transition-transform { transition: transform 300ms ease; }
    .transition-\\[max-width\\] { transition: max-width 360ms cubic-bezier(0.23, 1, 0.32, 1); }
    .hover\\:opacity-85:hover { opacity: 0.85; }
    .hover\\:opacity-90:hover { opacity: 0.9; }
    .disabled\\:opacity-30:disabled { opacity: 0.3; }
    .disabled\\:cursor-not-allowed:disabled { cursor: not-allowed; }
    @media (min-width: 640px) {
      .sm\\:px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
      .sm\\:p-7 { padding: 1.75rem; }
      .sm\\:my-5 { margin-top: 1.25rem; margin-bottom: 1.25rem; }
      .sm\\:min-h-0 { min-height: 0; }
      .sm\\:aspect-\\[4\\/5\\] { aspect-ratio: 4 / 5; }
      .sm\\:aspect-\\[16\\/9\\] { aspect-ratio: 16 / 9; }
      .sm\\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
      .sm\\:text-\\[15\\.5px\\] { font-size: 15.5px; line-height: 1.35; }
      .sm\\:text-\\[16px\\] { font-size: 16px; line-height: 1.45; }
      .sm\\:text-\\[16\\.5px\\] { font-size: 16.5px; line-height: 1.45; }
    }
    @media (min-width: 768px) {
      .md\\:grid-cols-12 { grid-template-columns: repeat(12, minmax(0, 1fr)); }
      .md\\:col-span-5 { grid-column: span 5 / span 5; }
      .md\\:col-span-7 { grid-column: span 7 / span 7; }
    }
    @keyframes textArrive {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes reelFill {
      from { transform: scaleX(0); }
      to { transform: scaleX(1); }
    }
    .anim-arrive { animation: textArrive 360ms cubic-bezier(0.23, 1, 0.32, 1) both; }
    .anim-arrive-delay { animation: textArrive 420ms cubic-bezier(0.23, 1, 0.32, 1) 70ms both; }
    .anim-reel { transform-origin: left center; animation: reelFill 6400ms linear forwards; }
    @media (prefers-reduced-motion: reduce) {
      .anim-arrive, .anim-arrive-delay, .anim-reel { animation: none !important; transition: none !important; }
    }
  </style>
</head>
<body id="pageBody" class="antialiased m-0 p-0 min-h-screen flex flex-col items-center justify-between px-4 sm:px-6 py-4">
  <header id="topBar" class="w-full max-w-[560px] flex items-center justify-between gap-3 transition-[max-width] duration-400">
    <button id="brandBtn" type="button" class="inline-flex items-baseline gap-2 text-left cursor-pointer">
      <span id="brandTitle" class="text-sm font-semibold tracking-[-0.025em]">Git Wrapped</span>
      <span id="brandYear" class="font-tabular text-xs font-medium"></span>
    </button>

    <div class="flex items-center gap-1.5">
      <div id="editionGroup" role="group" aria-label="Poster colorway" class="hidden items-center gap-1.5 rounded-[6px] border px-2 py-1 mr-0.5"></div>
      <button id="reelBtn" type="button" aria-pressed="false" class="rounded-[6px] border px-2.5 py-1 text-xs font-medium hover:opacity-85 cursor-pointer">
        Play
      </button>
    </div>
  </header>

  <main id="mainWrap" class="w-full max-w-[560px] my-auto py-3 flex flex-col min-w-0 transition-[max-width] duration-400">
    <nav id="progressRail" aria-label="Story chapters" class="grid grid-cols-6 gap-1.5 mb-2.5"></nav>

    <section
      id="posterFrame"
      aria-roledescription="slide"
      class="relative overflow-hidden rounded-[12px] border min-h-[550px] sm:min-h-0 sm:aspect-[4/5] w-full flex flex-col justify-between p-5 sm:p-7 transition-all duration-500"
    >
      <div class="flex items-baseline justify-between gap-4">
        <span id="topLeftText" class="font-tabular text-xs font-medium tracking-[-0.01em] truncate"></span>
        <span id="topRightText" class="font-tabular text-xs font-medium shrink-0 transition-colors"></span>
      </div>

      <div id="posterBody" class="flex-1 flex flex-col justify-between min-h-0"></div>
    </section>

    <div id="liveRegion" class="sr-only" aria-live="polite"></div>
  </main>

  <footer id="bottomBar" class="w-full max-w-[560px] flex flex-wrap items-center justify-between gap-2 pt-1 transition-[max-width] duration-400">
    <button id="prevBtn" type="button" class="inline-flex items-center gap-1.5 rounded-[6px] border px-3 py-1.5 text-xs font-medium hover:opacity-85 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer">
      <span aria-hidden="true">&larr;</span><span>Prev</span>
    </button>

    <div id="centerControls" class="flex flex-wrap items-center gap-1.5"></div>

    <button id="nextBtn" type="button" class="inline-flex items-center gap-1.5 rounded-[6px] px-3.5 py-1.5 text-xs font-semibold hover:opacity-90 cursor-pointer">
      <span id="nextLabel">Next</span><span id="nextArrow" aria-hidden="true">&rarr;</span>
    </button>
  </footer>

  <canvas id="exportCanvas" class="sr-only" aria-hidden="true"></canvas>

  <script>
    const DATA = ${safeJson};
    const SANS = '"Inter", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, sans-serif';

    const MOOD_SURFACES = {
      cobalt: {
        pageBg: "#060608",
        pageGlow: "none",
        posterBg: "#0A0A0D",
        posterGrad: "none",
        posterBorder: "rgba(255, 255, 255, 0.10)",
        fg: "#FAFAFA", muted: "#A1A1AA", subtle: "#71717A", accentText: "#38BDF8",
        chromeBg: "rgba(255, 255, 255, 0.05)", chromeBorder: "rgba(255, 255, 255, 0.11)", chromeText: "#E4E4E7",
        primaryBtnBg: "#FAFAFA", primaryBtnText: "#09090B",
        shadow: "none"
      },
      ember: {
        pageBg: "#070709",
        pageGlow: "none",
        posterBg: "#0B0B0E",
        posterGrad: "none",
        posterBorder: "rgba(255, 255, 255, 0.10)",
        fg: "#FAFAFA", muted: "#A1A1AA", subtle: "#71717A", accentText: "#FB923C",
        chromeBg: "rgba(255, 255, 255, 0.05)", chromeBorder: "rgba(255, 255, 255, 0.11)", chromeText: "#E4E4E7",
        primaryBtnBg: "#FF5A1F", primaryBtnText: "#09090B",
        shadow: "none"
      },
      electric: {
        pageBg: "#04164D",
        pageGlow: "none",
        posterBg: "#0957FD",
        posterGrad: "none",
        posterBorder: "rgba(255, 255, 255, 0.22)",
        fg: "#FFFFFF", muted: "rgba(255, 255, 255, 0.86)", subtle: "rgba(220, 236, 255, 0.72)", accentText: "#FEF08A",
        chromeBg: "rgba(255, 255, 255, 0.11)", chromeBorder: "rgba(255, 255, 255, 0.22)", chromeText: "#FFFFFF",
        primaryBtnBg: "#FFFFFF", primaryBtnText: "#063EC2",
        shadow: "none"
      },
      paper: {
        pageBg: "#F4F4F5",
        pageGlow: "none",
        posterBg: "#FFFFFF",
        posterGrad: "none",
        posterBorder: "rgba(9, 9, 11, 0.09)",
        fg: "#09090B", muted: "#52525B", subtle: "#71717A", accentText: "#0957FD",
        chromeBg: "#FFFFFF", chromeBorder: "rgba(9, 9, 11, 0.11)", chromeText: "#18181B",
        primaryBtnBg: "#09090B", primaryBtnText: "#FFFFFF",
        shadow: "none"
      },
      dusk: {
        pageBg: "#060608",
        pageGlow: "none",
        posterBg: "#0A0A0D",
        posterGrad: "none",
        posterBorder: "rgba(255, 255, 255, 0.10)",
        fg: "#FAFAFA", muted: "#A1A1AA", subtle: "#71717A", accentText: "#38BDF8",
        chromeBg: "rgba(255, 255, 255, 0.05)", chromeBorder: "rgba(255, 255, 255, 0.11)", chromeText: "#E4E4E7",
        primaryBtnBg: "#FAFAFA", primaryBtnText: "#09090B",
        shadow: "none"
      }
    };

    const EDITIONS = [
      { id: "cobalt", label: "Cobalt", dot: "#38BDF8" },
      { id: "electric", label: "Electric", dot: "#0957FD" },
      { id: "ember", label: "Ember", dot: "#FF5A1F" },
      { id: "paper", label: "Paper", dot: "#FFFFFF" }
    ];

    const fmtNum = (n) => new Intl.NumberFormat("en-US").format(Math.round(n));
    const fmtPct = (v) => \`\${Math.round(v * 100)}%\`;
    const fmtCompact = (n) => n >= 1000000 ? \`\${(n / 1e6).toFixed(1)}m\` : n >= 1000 ? \`\${(n / 1e3).toFixed(n >= 10000 ? 0 : 1)}k\` : String(Math.round(n));
    const fmtShortDate = (iso) => {
      if (!iso) return "";
      const [y, m, d] = iso.split("-").map(Number);
      return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
    };
    const fmtHourShort = (h) => { const hr = ((h % 24) + 24) % 24; return hr === 0 ? "12a" : hr === 12 ? "12p" : hr < 12 ? \`\${hr}a\` : \`\${hr - 12}p\`; };
    const fmtHourClock = (h) => { const hr = ((h % 24) + 24) % 24; return hr === 0 ? "12:00 AM" : hr === 12 ? "12:00 PM" : hr < 12 ? \`\${hr}:00 AM\` : \`\${hr - 12}:00 PM\`; };
    const easeOut = (x) => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3);
    const lerp = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
    const lerpRgb = (c1, c2, t) => \`rgb(\${Math.round(lerp(c1[0], c2[0], t))},\${Math.round(lerp(c1[1], c2[1], t))},\${Math.round(lerp(c1[2], c2[2], t))})\`;
    const multiStop = (stops, t) => {
      const u = Math.max(0, Math.min(1, t)) * (stops.length - 1);
      const i = Math.min(stops.length - 2, Math.floor(u));
      return lerpRgb(stops[i], stops[i + 1], u - i);
    };

    function build96Buckets() {
      const days = DATA.calendar.days || [];
      const total = 96, sStart = DATA.totals.longestStreak.startDate, sEnd = DATA.totals.longestStreak.endDate, peakD = DATA.calendar.peakDay.date;
      if (!days.length) return Array.from({ length: total }, () => ({ startDate: "", endDate: "", count: 0, inStreak: false, isPeakDay: false }));
      const out = [];
      for (let i = 0; i < total; i++) {
        const sIdx = Math.floor((i * days.length) / total);
        const eIdx = Math.max(sIdx, Math.floor(((i + 1) * days.length) / total) - 1);
        const slice = days.slice(sIdx, eIdx + 1);
        let sum = 0, inStreak = false, isPeakDay = false;
        for (const d of slice) {
          sum += d.count;
          if (sStart && sEnd && d.date >= sStart && d.date <= sEnd) inStreak = true;
          if (peakD && d.date === peakD) isPeakDay = true;
        }
        out.push({ startDate: slice[0]?.date || "", endDate: slice[slice.length - 1]?.date || "", count: sum, inStreak, isPeakDay });
      }
      return out;
    }

    const BUCKETS = build96Buckets();
    const TOP_REPO = DATA.topRepos[0];
    const TOP_LANG = DATA.languages[0];
    const ACTIVE_PCT = Math.round((DATA.totals.activeDays / Math.max(1, DATA.totals.totalDaysInPeriod)) * 100);
    const AVG_MONTH = Math.round(DATA.calendar.monthlyTotals.reduce((s, m) => s + m.count, 0) / Math.max(1, DATA.calendar.monthlyTotals.length));
    const RUNNER_UP = [...DATA.calendar.monthlyTotals].sort((a, b) => b.count - a.count)[1];
    const PEAK_HR_VAL = Math.max(0, ...(DATA.rhythm.byHour || [0]));

    const PLATES = [
      {
        id: "cover", label: "Overview", mood: "cobalt", field: "horizon",
        topLeft: \`@\${DATA.user.login} · \${DATA.year}\`,
        headline: \`\${DATA.year} in Code\`,
        line: \`\${fmtNum(DATA.totals.contributions)} contributions across \${DATA.totals.activeDays} active days — building into an unbroken \${DATA.totals.longestStreak.days}-day finish.\`,
        stats: [
          { value: fmtNum(DATA.totals.contributions), label: "Total shipped" },
          { value: \`\${DATA.totals.longestStreak.days} days\`, label: "Active streak", accent: true },
          { value: fmtNum(DATA.totals.pullRequests), label: "Pull requests" }
        ]
      },
      {
        id: "momentum", label: "Streak", mood: "ember", field: "streak",
        topLeft: "Consistency",
        headline: fmtNum(DATA.totals.contributions),
        countUp: DATA.totals.contributions,
        line: \`Shipped on \${ACTIVE_PCT}% of days this year — locked into a \${DATA.totals.longestStreak.days}-day streak without missing once.\`,
        stats: [
          { value: \`\${DATA.totals.activeDays} / \${DATA.totals.totalDaysInPeriod}\`, label: "Active days" },
          { value: \`\${DATA.totals.longestStreak.days} days\`, label: "Longest streak", accent: true },
          { value: fmtNum(DATA.calendar.peakDay.count), label: \`Peak day (\${DATA.calendar.peakDay.date.slice(5)})\` }
        ]
      },
      {
        id: "cadence", label: "Peak", mood: "electric", field: "months",
        topLeft: "Monthly momentum",
        headline: DATA.calendar.peakMonth.month,
        line: \`\${fmtNum(DATA.calendar.peakMonth.count)} contributions in \${DATA.calendar.peakMonth.month} alone — more than \${Math.max(1, Math.round(DATA.calendar.peakMonth.count / Math.max(1, AVG_MONTH)))}× your monthly average.\`,
        stats: [
          { value: fmtNum(DATA.calendar.peakMonth.count), label: \`\${DATA.calendar.peakMonth.month} peak\`, accent: true },
          { value: RUNNER_UP ? fmtNum(RUNNER_UP.count) : "—", label: RUNNER_UP ? \`Runner-up (\${RUNNER_UP.month.slice(0, 3)})\` : "Runner-up" },
          { value: fmtNum(AVG_MONTH), label: "Monthly avg" }
        ]
      },
      {
        id: "repos", label: "Home", mood: "paper", field: "repos",
        topLeft: "Top repositories",
        headline: TOP_REPO ? TOP_REPO.name : \`@\${DATA.user.login}\`,
        line: TOP_REPO ? \`Five repositories carried the year, with \${TOP_REPO.name} accounting for \${fmtPct(TOP_REPO.share)} of attributed commits.\` : "Where your commits concentrated across the year.",
        stats: [
          { value: TOP_REPO ? fmtNum(TOP_REPO.commits) : "—", label: "Top commits", accent: true },
          { value: TOP_LANG ? fmtPct(TOP_LANG.share) : "—", label: TOP_LANG ? TOP_LANG.name : "Primary stack" },
          { value: DATA.totals.linesAdded ? \`+\${fmtCompact(DATA.totals.linesAdded)}\` : fmtNum(DATA.totals.commits), label: DATA.totals.linesAdded ? "Lines added" : "Public commits" }
        ]
      },
      {
        id: "clock", label: "Rhythm", mood: "dusk", field: "hours",
        topLeft: \`Shipping clock · \${DATA.rhythm.timezone}\`,
        headline: DATA.rhythm.sampleSize > 0 ? DATA.rhythm.peakWindowLabel.replace(" – ", "–") : DATA.rhythm.peakWeekday,
        line: DATA.rhythm.sampleSize > 0 ? \`Your sharpest output landed \${DATA.rhythm.peakHour >= 5 && DATA.rhythm.peakHour < 12 ? "in the morning block" : DATA.rhythm.peakHour >= 12 && DATA.rhythm.peakHour < 17 ? "through the midday push" : DATA.rhythm.peakHour >= 17 && DATA.rhythm.peakHour < 22 ? "as afternoon turned to evening" : "after dark in late-night sprints"}, peaking on \${DATA.rhythm.peakWeekday}s.\` : \`\${DATA.rhythm.peakWeekday}s carried your strongest shipping rhythm.\`,
        stats: [
          { value: PEAK_HR_VAL > 0 ? \`\${fmtNum(PEAK_HR_VAL)} / hr\` : DATA.rhythm.peakWeekday, label: "Peak hour", accent: true },
          { value: \`\${DATA.rhythm.peakWeekday}s\`, label: "Strongest day" },
          { value: fmtPct(DATA.rhythm.weekendShare), label: "Weekend share" }
        ]
      },
      {
        id: "poster", label: "Poster", mood: "cobalt", field: "horizon",
        topLeft: \`@\${DATA.user.login} · Git Wrapped \${DATA.year}\`,
        headline: DATA.personality.archetype,
        line: DATA.personality.tagline,
        stats: [
          { value: fmtNum(DATA.totals.contributions), label: "Shipped" },
          { value: \`\${DATA.totals.longestStreak.days}d\`, label: "Streak", accent: true },
          { value: TOP_REPO ? TOP_REPO.name : "—", label: "Top repo" },
          { value: fmtNum(DATA.totals.pullRequests), label: "PRs" }
        ]
      }
    ];

    let index = 0, edition = "cobalt", playing = false, cardFormat = "portrait";
    let reelTimer = null, rafField = 0, rafCount = 0, plateMountTime = 0, pointer = null, lastHover = null, swipeStart = null;
    document.getElementById("brandYear").textContent = String(DATA.year);

    function currentMood() { return index === PLATES.length - 1 ? edition : PLATES[index].mood; }

    function drawBlock(ctx, x, y, w, h, r, scale, bg, fg, text) {
      if (scale <= 0.02) return;
      const sw = w * scale, sh = h * scale, ox = x + (w - sw) * 0.5, oy = y + (h - sh) * 0.5;
      const rad = Math.min(r, sw * 0.5, sh * 0.5);
      ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(ox, oy, sw, sh, rad); ctx.fill();
      if (text && fg && scale > 0.72) { ctx.fillStyle = fg; ctx.fillText(text, x + w * 0.5, y + h * 0.5 + 0.5); }
    }

    function drawLegend(ctx, x, y, items, textColor) {
      ctx.save();
      ctx.font = \`500 11px \${SANS}\`; ctx.textBaseline = "middle"; ctx.textAlign = "left";
      let cx = x;
      for (const item of items) {
        ctx.fillStyle = item.color; ctx.beginPath(); ctx.roundRect(cx, y - 4, 8, 8, 2.5); ctx.fill();
        cx += 13; ctx.fillStyle = textColor; ctx.fillText(item.label, cx, y + 0.5);
        cx += ctx.measureText(item.label).width + 16;
      }
      ctx.restore();
    }

    function drawLittField(ctx, kind, mood, timeSec, enterSec, rect, ptr) {
      const surf = MOOD_SURFACES[mood];
      const cols = 12, rows = kind === "repos" ? 5 : 8;
      const gap = Math.max(5, Math.round(rect.w / 76));
      const tileW = (rect.w - gap * (cols - 1)) / cols;
      const r = 5, t = timeSec * 0.95;
      let hovText = null;

      if (kind === "horizon") {
        const legendH = 22, axisH = 22, availH = Math.max(120, rect.h - legendH - axisH);
        const tileH = (availH - gap * (rows - 1)) / rows;
        const gridH = rows * tileH + (rows - 1) * gap;
        const startY = rect.y + legendH + (availH - gridH) * 0.5, baseY = startY + gridH;
        const isEl = mood === "electric", isEm = mood === "ember", isPa = mood === "paper";

        drawLegend(ctx, rect.x, rect.y + 8, [
          { color: isEl ? "#FEF08A" : isEm ? "#FACC15" : isPa ? "#F43F5E" : "#FF6B2B", label: "Spring surge" },
          { color: isEl ? "#FFFFFF" : isEm ? "#FF4D1C" : "#0957FD", label: \`Aug–Dec (\${DATA.totals.longestStreak.days}d streak)\` }
        ], surf.subtle);

        const fs = Math.max(9, Math.min(11.5, Math.min(tileH * 0.38, tileW * 0.29)));
        ctx.font = \`600 \${fs.toFixed(1)}px \${SANS}\`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        const monthly = DATA.calendar.monthlyTotals, maxM = Math.max(1, ...monthly.map((m) => m.count));
        const peakCol = DATA.calendar.peakMonth.monthIndex;
        const hCol = ptr && ptr.x >= rect.x && ptr.x <= rect.x + rect.w ? Math.max(0, Math.min(11, Math.floor((ptr.x - rect.x) / (tileW + gap)))) : -1;

        for (let col = 0; col < 12; col++) {
          const m = monthly[col] || { month: "", count: 0 }, x = rect.x + col * (tileW + gap);
          const span = Math.max(1, Math.round(Math.pow(m.count / maxM, 0.66) * (rows - 0.3)));
          const centerR = rows * 0.52 + Math.sin(col * 0.55 - t * 1.15) * 0.42;
          const topR = Math.max(0, Math.round(centerR - span * 0.56)), botR = Math.min(rows - 1, topR + span - 1);
          const isBlue = col >= 7 && col <= 11, isSpring = (col === 2 || col === 3) && m.count > maxM * 0.35, isH = col === hCol;
          if (isH) hovText = \`\${m.month} · \${fmtNum(m.count)}\`;

          for (let row = topR; row <= botR; row++) {
            const y = startY + row * (tileH + gap), en = easeOut((enterSec - (col * 0.032 + (row - topR) * 0.022)) / 0.48);
            const vert = 1 - (row - topR) / Math.max(1, span - 1);
            const u = Math.max(0, Math.min(1, 0.18 + vert * 0.66 + Math.sin(col * 0.7 - t * 1.8 + row * 0.55) * 0.16 + (isH ? 0.25 : 0)));
            let bg, fg, glow;
            if (isEl) {
              if (isBlue) { bg = multiStop([[147,197,253],[219,234,254],[255,255,255]], u); fg = "#063EC2"; if (col === peakCol && row === topR) glow = "rgba(255,255,255,0.5)"; }
              else if (isSpring) { bg = multiStop([[253,224,71],[254,240,138],[255,251,235]], u); fg = "#063EC2"; }
              else { bg = \`rgba(255,255,255,\${(0.22 + u * 0.32).toFixed(2)})\`; fg = "#FFFFFF"; }
            } else if (isEm) {
              if (isBlue) { bg = multiStop([[225,29,72],[255,77,28],[255,158,0],[254,240,138]], u); fg = u > 0.62 ? "#09090B" : "#FFFFFF"; if (col === peakCol && row === topR) glow = "rgba(255,153,0,0.5)"; }
              else if (isSpring) { bg = multiStop([[244,63,94],[251,146,60],[253,224,71]], u); fg = "#09090B"; }
              else { bg = multiStop([[28,28,34],[54,54,64],[100,100,114]], u); fg = "#FAFAFA"; }
            } else if (isPa) {
              if (isBlue) { bg = multiStop([[96,165,250],[9,87,253],[6,56,178]], u); fg = "#FFFFFF"; }
              else if (isSpring) { bg = multiStop([[251,113,133],[244,63,94],[190,18,60]], u); fg = "#FFFFFF"; }
              else { bg = multiStop([[228,228,231],[161,161,170],[24,24,27]], u * 0.78); fg = "#FAFAFA"; }
            } else {
              if (isBlue) { bg = multiStop([[15,42,118],[9,87,253],[56,189,248],[186,230,253]], u); fg = u > 0.68 ? "#071026" : "#FFFFFF"; if (col === peakCol && row === topR) glow = "rgba(56,189,248,0.55)"; }
              else if (isSpring) { bg = multiStop([[154,52,18],[234,88,12],[255,128,56],[254,215,170]], u); fg = u > 0.65 ? "#1A0B05" : "#FFFFFF"; if (col === 3 && row === topR) glow = "rgba(255,107,43,0.42)"; }
              else { bg = multiStop([[28,28,34],[54,54,64],[108,108,122]], u); fg = "#FAFAFA"; }
            }
            let anchor; if ((col === peakCol || col === 3 || isH) && row === topR && m.count > 0) anchor = fmtCompact(m.count);
            drawBlock(ctx, x, y, tileW, tileH, r, en, bg, fg, anchor, glow, !isPa && (isBlue || isSpring));
          }
          ctx.font = \`600 10.5px \${SANS}\`; ctx.fillStyle = col === peakCol || isH ? surf.fg : surf.subtle;
          ctx.fillText(m.month.slice(0, 1), x + tileW * 0.5, baseY + 14);
          ctx.font = \`600 \${fs.toFixed(1)}px \${SANS}\`;
        }
      } else if (kind === "streak") {
        const legendH = 22, axisH = 22, availH = Math.max(120, rect.h - legendH - axisH);
        const tileH = (availH - gap * (rows - 1)) / rows, gridH = rows * tileH + (rows - 1) * gap;
        const startY = rect.y + legendH + (availH - gridH) * 0.5, baseY = startY + gridH;

        drawLegend(ctx, rect.x, rect.y + 8, [
          { color: "#3F3F46", label: "Active" },
          { color: "#FACC15", label: \`Peak (\${DATA.calendar.peakDay.count})\` },
          { color: "#FF4D1C", label: \`\${DATA.totals.longestStreak.days}d streak\` }
        ], surf.subtle);

        const fs = Math.max(9, Math.min(11, Math.min(tileH * 0.38, tileW * 0.28)));
        ctx.font = \`600 \${fs.toFixed(1)}px \${SANS}\`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        const maxB = Math.max(1, ...BUCKETS.map((b) => b.count));
        let firstS = -1, lastS = -1;
        BUCKETS.forEach((b, i) => { if (b.inStreak) { if (firstS === -1) firstS = i; lastS = i; } });
        const sLen = Math.max(1, lastS - firstS + 1), runner = ((t * 5.2) % (sLen + 8)) - 4;

        let hovIdx = -1;
        if (ptr) {
          const c = Math.floor((ptr.x - rect.x) / (tileW + gap)), rw = Math.floor((ptr.y - startY) / (tileH + gap));
          if (c >= 0 && c < 12 && rw >= 0 && rw < 8) hovIdx = rw * 12 + c;
        }

        for (let i = 0; i < BUCKETS.length; i++) {
          const b = BUCKETS[i], row = Math.floor(i / 12), col = i % 12;
          const x = rect.x + col * (tileW + gap), y = startY + row * (tileH + gap);
          if (b.count === 0 && !b.inStreak) {
            ctx.fillStyle = "rgba(255,255,255,0.03)"; ctx.beginPath(); ctx.roundRect(x, y, tileW, tileH, r); ctx.fill(); continue;
          }
          const en = easeOut((enterSec - i * 0.0055) / 0.44), isH = i === hovIdx, vol = Math.pow(b.count / maxB, 0.55);
          if (b.inStreak) {
            const loc = i - firstS, prog = loc / Math.max(1, sLen - 1), boost = Math.max(0, 1 - Math.abs(loc - runner) / 3.2) * 0.36;
            const u = Math.min(1, 0.12 + prog * 0.72 + boost + (isH ? 0.25 : 0));
            const bg = multiStop([[225,29,72],[255,77,28],[255,138,0],[250,204,21],[254,249,195]], u);
            const fg = u > 0.58 ? "#09090B" : "#FFFFFF";
            const glow = boost > 0.16 || i === lastS ? "rgba(255,140,30,0.5)" : undefined;
            let label;
            if (i === firstS) label = fmtShortDate(DATA.totals.longestStreak.startDate).split(" ")[0];
            else if (i === lastS) label = \`\${DATA.totals.longestStreak.days}d\`;
            drawBlock(ctx, x, y, tileW, tileH, r, en, bg, fg, label, glow, true);
          } else if (b.isPeakDay) {
            const p = 0.5 + 0.5 * Math.sin(t * 2.8);
            ctx.save(); ctx.strokeStyle = \`rgba(250,204,21,\${(0.28 + p * 0.45).toFixed(2)})\`; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.roundRect(x - 2.5, y - 2.5, tileW + 5, tileH + 5, r + 2); ctx.stroke(); ctx.restore();
            drawBlock(ctx, x, y, tileW, tileH, r, en, "#FACC15", "#09090B", String(DATA.calendar.peakDay.count), "rgba(250,204,21,0.55)", true);
          } else {
            const u = Math.max(0.08, Math.min(1, 0.12 + vol * 0.78 + (isH ? 0.25 : 0)));
            drawBlock(ctx, x, y, tileW, tileH, r, en, multiStop([[28,28,33],[48,48,56],[82,82,92],[138,138,152]], u));
          }
          if (isH && b.startDate) hovText = \`\${fmtShortDate(b.startDate)} · \${fmtNum(b.count)}\`;
        }
        ctx.font = \`500 10.5px \${SANS}\`; ctx.fillStyle = surf.subtle; ctx.textBaseline = "middle";
        ctx.textAlign = "left"; ctx.fillText("Jan 1", rect.x, baseY + 14);
        ctx.textAlign = "center"; ctx.fillText("96 chronological blocks · each ≈ 3.5 days", rect.x + rect.w * 0.5, baseY + 14);
        ctx.textAlign = "right";
        const lastD = DATA.calendar.days[DATA.calendar.days.length - 1]?.date;
        ctx.fillText(lastD ? fmtShortDate(lastD) : "Dec 31", rect.x + rect.w, baseY + 14);
      } else if (kind === "months") {
        const months = DATA.calendar.monthlyTotals, maxM = Math.max(1, ...months.map((m) => m.count));
        const topPad = 14, axisH = 22, availH = Math.max(120, rect.h - topPad - axisH);
        const tileH = (availH - gap * (rows - 1)) / rows, gridH = rows * tileH + (rows - 1) * gap;
        const topY = rect.y + topPad + (availH - gridH) * 0.5, baseY = topY + gridH, peakCol = DATA.calendar.peakMonth.monthIndex;

        const avgY = baseY - Math.pow(AVG_MONTH / maxM, 0.74) * gridH;
        ctx.save();
        ctx.strokeStyle = "rgba(255,255,255,0.34)"; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(rect.x, avgY); ctx.lineTo(rect.x + rect.w, avgY); ctx.stroke(); ctx.setLineDash([]);
        ctx.font = \`600 10.5px \${SANS}\`; ctx.fillStyle = "rgba(255,255,255,0.82)"; ctx.textAlign = "left"; ctx.textBaseline = "bottom";
        ctx.fillText(\`Avg \${fmtNum(AVG_MONTH)}/mo\`, rect.x, avgY - 5); ctx.restore();

        const fs = Math.max(9, Math.min(11, Math.min(tileH * 0.38, tileW * 0.29)));
        ctx.font = \`600 \${fs.toFixed(1)}px \${SANS}\`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        const hCol = ptr && ptr.x >= rect.x && ptr.x <= rect.x + rect.w ? Math.max(0, Math.min(11, Math.floor((ptr.x - rect.x) / (tileW + gap)))) : -1;

        for (let col = 0; col < 12; col++) {
          const m = months[col] || { month: "", count: 0 }, x = rect.x + col * (tileW + gap), isPeak = col === peakCol, isH = col === hCol;
          const cntRows = m.count === 0 ? 1 : Math.max(1, Math.round(Math.pow(m.count / maxM, 0.74) * rows));
          if (isH) hovText = \`\${m.month} · \${fmtNum(m.count)}\`;

          for (let k = 0; k < cntRows; k++) {
            const y = topY + (rows - 1 - k) * (tileH + gap), en = easeOut((enterSec - (col * 0.03 + k * 0.035)) / 0.45);
            const u = Math.max(0, Math.min(1, 0.15 + ((k + 1) / cntRows) * 0.75 + Math.sin(col * 0.6 - t * 1.8 + k * 0.5) * 0.1 + (isH ? 0.2 : 0)));
            const isTop = k === cntRows - 1;
            let bg, fg, glow;
            if (isPeak) { bg = isTop ? "#FEF08A" : multiStop([[186,230,253],[240,249,255],[255,255,255]], u); fg = "#053BBF"; if (isTop) glow = "rgba(254,240,138,0.55)"; }
            else if (m.count >= AVG_MONTH) { bg = \`rgba(255,255,255,\${(0.28 + u * 0.48).toFixed(2)})\`; fg = "#063EC2"; }
            else { bg = \`rgba(255,255,255,\${(0.14 + u * 0.22).toFixed(2)})\`; fg = "#FFFFFF"; }
            drawBlock(ctx, x, y, tileW, tileH, r, en, bg, fg, isTop && (isPeak || m.count >= AVG_MONTH || isH) ? fmtCompact(m.count) : undefined, glow, isPeak || isTop);
          }
          ctx.font = \`600 10.5px \${SANS}\`; ctx.fillStyle = isPeak ? "#FEF08A" : isH ? "#FFFFFF" : "rgba(255,255,255,0.68)";
          ctx.fillText(m.month.slice(0, 1), x + tileW * 0.5, baseY + 14);
          ctx.font = \`600 \${fs.toFixed(1)}px \${SANS}\`;
        }
      } else if (kind === "repos") {
        const repos = DATA.topRepos.slice(0, 5), maxC = Math.max(1, repos[0]?.commits || 1);
        const langs = (DATA.languages || []).slice(0, 3), langAreaH = langs.length ? 46 : 0;
        const availH = Math.max(130, rect.h - langAreaH), labelH = Math.max(13, Math.min(16, Math.round(availH * 0.075))), subRows = 2;
        const microGap = Math.max(2, Math.min(3.5, rect.w / 145));
        const rowSpacer = Math.max(7, Math.min(14, Math.round(availH * 0.048)));
        const maxStripH = Math.floor((availH - repos.length * labelH - Math.max(0, repos.length - 1) * rowSpacer) / Math.max(1, repos.length));
        const cellSize = Math.max(6, Math.min(12.5, (maxStripH - microGap * (subRows - 1)) / subRows));
        const stripH = cellSize * subRows + microGap * (subRows - 1);
        const microCols = Math.max(16, Math.floor((rect.w + microGap) / (cellSize + microGap)));
        const gridW = microCols * cellSize + (microCols - 1) * microGap;
        const gridX = rect.x + (rect.w - gridW) * 0.5;
        const cellR = Math.max(1.8, Math.min(3, cellSize * 0.24));
        const unitH = labelH + stripH;
        const totalH = repos.length * unitH + Math.max(0, repos.length - 1) * rowSpacer;
        const startY = rect.y + Math.max(0, (availH - totalH) * 0.5);

        const repoPals = [
          { rgb: [9,87,253], hex: "#0957FD" },
          { rgb: [240,78,35], hex: "#E0441B" },
          { rgb: [234,179,8], hex: "#B87500" },
          { rgb: [14,165,233], hex: "#0284C7" },
          { rgb: [24,24,27], hex: "#18181B" }
        ];
        const hRow = ptr && ptr.y >= startY && ptr.y <= startY + totalH ? Math.max(0, Math.min(repos.length - 1, Math.floor((ptr.y - startY) / (unitH + rowSpacer)))) : -1;

        ctx.font = \`600 12px \${SANS}\`;
        for (let i = 0; i < repos.length; i++) {
          const rp = repos[i], pal = repoPals[i] || repoPals[4], isH = i === hRow;
          const blockTop = startY + i * (unitH + rowSpacer), gridY = blockTop + labelH;
          const filledCols = Math.max(2, Math.round((rp.commits / maxC) * microCols));
          if (isH) hovText = \`\${rp.name} · \${fmtNum(rp.commits)} commits (\${fmtPct(rp.share)})\`;
          ctx.textAlign = "left"; ctx.textBaseline = "bottom"; ctx.fillStyle = i === 0 || isH ? surf.fg : surf.muted; ctx.fillText(rp.name, gridX, gridY - 4);
          ctx.textAlign = "right"; ctx.fillStyle = pal.hex; ctx.fillText(\`\${fmtNum(rp.commits)} · \${fmtPct(rp.share)}\`, gridX + gridW, gridY - 4);

          for (let col = 0; col < microCols; col++) {
            const x = gridX + col * (cellSize + microGap), isFilled = col < filledCols;
            for (let sr = 0; sr < subRows; sr++) {
              const y = gridY + sr * (cellSize + microGap);
              const en = easeOut((enterSec - (i * 0.05 + col * 0.009 + sr * 0.015)) / 0.36);
              if (en <= 0.02) continue;
              if (!isFilled) { drawBlock(ctx, x, y, cellSize, cellSize, cellR, en, "rgba(9,9,11,0.045)"); continue; }
              const rawSeed = Math.sin(i * 91.7 + col * 17.31 + sr * 43.17) * 43758.5453;
              const seed = rawSeed - Math.floor(rawSeed);
              const wave = Math.sin(col * 0.38 - t * 1.45 + sr * 1.9 + i * 1.1) * 0.14;
              const edgeBias = 0.72 + 0.28 * (1 - col / Math.max(1, filledCols));
              const alpha = Math.max(0.22, Math.min(1, (0.28 + seed * 0.68) * edgeBias + wave + (isH ? 0.18 : 0)));
              const [cr, cg, cb] = pal.rgb;
              drawBlock(ctx, x, y, cellSize, cellSize, cellR, en, \`rgba(\${cr},\${cg},\${cb},\${alpha.toFixed(2)})\`);
            }
          }
        }
        if (langs.length) {
          const barY = rect.y + rect.h - 28, barH = 6, segGap = 4, tot = langs.reduce((s, l) => s + l.share, 0) || 1;
          const bEn = easeOut((enterSec - 0.24) / 0.5); let bx = gridX;
          const lCols = ["#0957FD", "#EAB308", "#F04E23"];
          langs.forEach((l, idx) => {
            const segW = Math.max(10, (gridW - segGap * (langs.length - 1)) * (l.share / tot) * bEn);
            ctx.fillStyle = lCols[idx] || "#18181B";
            ctx.beginPath(); ctx.roundRect(bx, barY, segW, barH, 3); ctx.fill(); bx += segW + segGap;
          });
          drawLegend(ctx, gridX, barY + 19, langs.map((l, idx) => ({ color: lCols[idx] || "#18181B", label: \`\${l.name} \${fmtPct(l.share)}\` })), surf.muted);
        }
      } else if (kind === "hours") {
        // HORIZONTAL 24-HOUR TIMELINE TRACK CARDS
        const byH = DATA.rhythm.byHour || Array(24).fill(0);
        const sumRange = (sH, eH) => { let s = 0; for (let h = sH; h < eH; h++) s += byH[((h % 24) + 24) % 24] || 0; return s; };
        let pkStart = 17, pkSum = -1;
        for (let h = 0; h < 24; h++) { const s = sumRange(h, h + 3); if (s > pkSum) { pkSum = s; pkStart = h; } }
        const pkEnd = pkStart + 3, lateSum = sumRange(0, 4), midSum = sumRange(9, 15), eveSum = sumRange(17, 21);
        const peakBand = pkStart >= 6 && pkStart <= 15 ? "mid" : pkStart >= 16 && pkStart <= 21 ? "eve" : "late";
        const peakLabel = DATA.rhythm.peakWindowLabel.replace(" – ", "–");
        const activeTickH = peakBand === "mid" ? 12 : peakBand === "eve" ? 18 : 0;

        const rulerH = 22, bottomPad = 10, availH = Math.max(170, rect.h - rulerH - bottomPad);
        const trackStep = availH / 3, railH = Math.max(9, Math.min(13, rect.h * 0.036));
        const cardH = Math.max(44, Math.min(58, trackStep * 0.6));
        const xForH = (h) => rect.x + (Math.max(0, Math.min(24, h)) / 24) * rect.w;

        let hovH = -1;
        if (ptr && ptr.x >= rect.x && ptr.x <= rect.x + rect.w) {
          hovH = Math.max(0, Math.min(23, Math.floor(((ptr.x - rect.x) / rect.w) * 24)));
          hovText = \`\${fmtHourClock(hovH)} · \${fmtNum(byH[hovH] || 0)} commits\`;
        }

        ctx.save(); ctx.font = \`500 10.5px \${SANS}\`; ctx.textBaseline = "middle";
        [{ h: 0, l: "12a", a: "left" }, { h: 6, l: "6a", a: "center" }, { h: 12, l: "12p", a: "center" }, { h: 18, l: "6p", a: "center" }, { h: 24, l: "12a", a: "right" }].forEach((tk) => {
          const tx = xForH(tk.h);
          ctx.strokeStyle = "rgba(255,255,255,0.06)"; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(tx, rect.y + rulerH); ctx.lineTo(tx, rect.y + rect.h - bottomPad); ctx.stroke();
          ctx.textAlign = tk.a; ctx.fillStyle = tk.h === activeTickH ? "#38BDF8" : surf.subtle;
          ctx.fillText(tk.l, tx, rect.y + 8);
        });
        ctx.restore();

        const tracks = [
          peakBand === "mid"
            ? { start: Math.max(7.6, Math.min(10.5, pkStart - 0.5)), end: Math.min(16.2, Math.max(pkEnd + 3.2, pkStart + 6.4)), caption: \`\${fmtHourShort(pkStart)}–\${fmtHourShort(pkEnd)} · \${fmtNum(pkSum)} commits · Peak\`, title: peakLabel, bg: "#0957FD", fg: "#FFFFFF", border: "rgba(96,165,250,0.55)", capCol: "#38BDF8", isPeak: true }
            : { start: 9, end: 15, caption: \`9a–3p · \${fmtNum(midSum)} commits\`, title: "Day flow", bg: "#FAFAFA", fg: "#09090B", border: "rgba(255,255,255,0.9)", capCol: surf.subtle },
          peakBand === "late"
            ? { start: 0.4, end: 7.2, caption: \`\${fmtHourShort(pkStart)}–\${fmtHourShort(pkEnd)} · \${fmtNum(pkSum)} commits · Peak\`, title: peakLabel, bg: "#0957FD", fg: "#FFFFFF", border: "rgba(96,165,250,0.55)", capCol: "#38BDF8", isPeak: true }
            : { start: 0.4, end: 6.2, caption: \`12a–4a · \${fmtNum(lateSum)} commits\`, title: "Late night", bg: "#18181C", fg: "#F4F4F5", border: "rgba(255,255,255,0.14)", capCol: surf.subtle },
          peakBand === "eve"
            ? { start: Math.min(16.2, pkStart), end: Math.min(23.6, Math.max(pkEnd + 3.2, pkStart + 6.4)), caption: \`\${fmtHourShort(pkStart)}–\${fmtHourShort(pkEnd)} · \${fmtNum(pkSum)} commits · Peak\`, title: peakLabel, bg: "#0957FD", fg: "#FFFFFF", border: "rgba(96,165,250,0.55)", capCol: "#38BDF8", isPeak: true }
            : { start: 16.4, end: 23.2, caption: \`5p–9p · \${fmtNum(eveSum)} commits\`, title: "Evening", bg: "#FAFAFA", fg: "#09090B", border: "rgba(255,255,255,0.9)", capCol: surf.subtle }
        ];

        tracks.forEach((tr, idx) => {
          const cY = rect.y + rulerH + trackStep * (idx + 0.55);
          const rEn = easeOut((enterSec - idx * 0.09) / 0.42), cEn = easeOut((enterSec - (0.14 + idx * 0.11)) / 0.5);
          ctx.save(); ctx.fillStyle = tr.isPeak ? "rgba(9,87,253,0.28)" : "rgba(255,255,255,0.12)";
          ctx.beginPath(); ctx.roundRect(rect.x, cY - railH * 0.5, rect.w * rEn, railH, 2); ctx.fill(); ctx.restore();

          const rawX0 = xForH(tr.start), rawX1 = xForH(tr.end);
          const cardW = Math.max(Math.min(rect.w * 0.44, 158), rawX1 - rawX0);
          const targetX = Math.max(rect.x, Math.min(rect.x + rect.w - cardW, rawX0));
          const cardX = targetX + (1 - cEn) * -18 + Math.sin(t * 0.9 + idx * 1.4) * 2.5;
          const cardY = cY - cardH * 0.5;
          const isH = ptr && ptr.x >= cardX && ptr.x <= cardX + cardW && ptr.y >= cardY - 14 && ptr.y <= cardY + cardH;

          if (cEn > 0.35) {
            ctx.save(); ctx.globalAlpha = Math.min(1, (cEn - 0.35) / 0.45);
            ctx.font = \`500 10.5px \${SANS}\`; ctx.fillStyle = isH ? surf.fg : tr.capCol;
            ctx.textAlign = "left"; ctx.textBaseline = "bottom"; ctx.fillText(tr.caption, cardX, cardY - 5); ctx.restore();
          }
          if (cEn > 0.05) {
            ctx.save(); ctx.globalAlpha = Math.min(1, cEn * 1.3);
            ctx.fillStyle = tr.bg; ctx.beginPath(); ctx.roundRect(cardX, cardY, cardW, cardH, 6); ctx.fill();
            ctx.strokeStyle = isH ? "#FFFFFF" : tr.border; ctx.lineWidth = isH ? 1.5 : 1; ctx.stroke();
            const ts = Math.max(15, Math.min(22, cardH * 0.4));
            ctx.font = \`600 \${ts.toFixed(1)}px \${SANS}\`; ctx.fillStyle = tr.fg; ctx.textAlign = "left"; ctx.textBaseline = "middle";
            ctx.fillText(tr.title, cardX + 14, cY + 0.5); ctx.restore();
          }
        });

        const scanX = hovH >= 0 && ptr ? ptr.x : xForH((t * 1.8) % 24);
        ctx.save(); ctx.strokeStyle = hovH >= 0 ? "rgba(56,189,248,0.55)" : "rgba(255,255,255,0.10)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(scanX, rect.y + rulerH); ctx.lineTo(scanX, rect.y + rect.h - bottomPad); ctx.stroke(); ctx.restore();
      }
      return hovText;
    }

    function wrapText(ctx, text, maxW, maxLines) {
      const words = text.split(/\\s+/), lines = []; let cur = "";
      for (const w of words) {
        const t = cur ? \`\${cur} \${w}\` : w;
        if (ctx.measureText(t).width <= maxW) cur = t;
        else { if (cur) lines.push(cur); cur = w; if (lines.length === maxLines - 1) break; }
      }
      if (cur && lines.length < maxLines) lines.push(cur);
      return lines;
    }

    function exportPosterPng() {
      const canvas = document.getElementById("exportCanvas");
      const w = cardFormat === "landscape" ? 1200 : 1080;
      const h = cardFormat === "story" ? 1920 : cardFormat === "portrait" ? 1350 : 675;
      const dpr = 2;
      canvas.width = w * dpr; canvas.height = h * dpr;
      const ctx = canvas.getContext("2d"); ctx.save(); ctx.scale(dpr, dpr);
      const surf = MOOD_SURFACES[edition];

      ctx.fillStyle = surf.posterBg; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = surf.posterBorder; ctx.lineWidth = 1.5; ctx.strokeRect(20, 20, w - 40, h - 40);

      const stats = [
        { val: fmtNum(DATA.totals.contributions), label: "Total shipped", accent: false },
        { val: \`\${DATA.totals.longestStreak.days} days\`, label: "Active streak", accent: true },
        { val: TOP_REPO ? TOP_REPO.name : "—", label: "Top repository", accent: false },
        { val: fmtNum(DATA.totals.pullRequests), label: "Pull requests", accent: false }
      ];

      if (cardFormat === "story") {
        const pad = 76, innerW = w - pad * 2;
        ctx.textBaseline = "top"; ctx.textAlign = "left";
        ctx.fillStyle = surf.fg; ctx.font = \`600 26px \${SANS}\`; ctx.fillText(\`@\${DATA.user.login}\`, pad, pad + 12);
        ctx.fillStyle = surf.subtle; ctx.font = \`500 22px \${SANS}\`;
        const ys = \`Git Wrapped \${DATA.year}\`; ctx.fillText(ys, w - pad - ctx.measureText(ys).width, pad + 15);
        drawLittField(ctx, "horizon", edition, 1.2, 2.0, { x: pad, y: pad + 180, w: innerW, h: 780 }, null);

        ctx.textAlign = "left"; ctx.fillStyle = surf.fg; ctx.font = \`600 96px \${SANS}\`; ctx.textBaseline = "top";
        wrapText(ctx, DATA.personality.archetype, innerW, 2).forEach((l, i) => ctx.fillText(l, pad - 2, h - pad - 540 + i * 102));
        ctx.fillStyle = surf.muted; ctx.font = \`400 32px \${SANS}\`;
        wrapText(ctx, DATA.personality.tagline, innerW * 0.94, 3).forEach((l, i) => ctx.fillText(l, pad, h - pad - 322 + i * 44));

        const stripY = h - pad - 186; ctx.strokeStyle = surf.posterBorder; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(pad, stripY); ctx.lineTo(w - pad, stripY); ctx.stroke();
        const colW = innerW / 2;
        stats.forEach((st, i) => {
          const sx = pad + (i % 2) * colW, sy = stripY + 26 + Math.floor(i / 2) * 82;
          ctx.fillStyle = surf.subtle; ctx.font = \`500 18px \${SANS}\`; ctx.fillText(st.label, sx, sy);
          ctx.fillStyle = st.accent ? surf.accentText : surf.fg; ctx.font = \`600 34px \${SANS}\`; ctx.fillText(st.val, sx, sy + 26);
        });
      } else if (cardFormat === "portrait") {
        const pad = 64, innerW = w - pad * 2;
        ctx.textBaseline = "top"; ctx.textAlign = "left";
        ctx.fillStyle = surf.fg; ctx.font = \`600 22px \${SANS}\`; ctx.fillText(\`@\${DATA.user.login}\`, pad, pad);
        ctx.fillStyle = surf.subtle; ctx.font = \`500 20px \${SANS}\`;
        const ys = \`Git Wrapped \${DATA.year}\`; ctx.fillText(ys, w - pad - ctx.measureText(ys).width, pad + 2);
        drawLittField(ctx, "horizon", edition, 1.2, 2.0, { x: pad, y: pad + 108, w: innerW, h: 590 }, null);

        let fs = 86; ctx.textAlign = "left"; ctx.fillStyle = surf.fg; ctx.font = \`600 \${fs}px \${SANS}\`;
        while (ctx.measureText(DATA.personality.archetype).width > innerW && fs > 52) { fs -= 3; ctx.font = \`600 \${fs}px \${SANS}\`; }
        ctx.textBaseline = "alphabetic"; ctx.fillText(DATA.personality.archetype, pad - 2, h - pad - 246);
        ctx.textBaseline = "top"; ctx.fillStyle = surf.muted; ctx.font = \`400 29px \${SANS}\`;
        wrapText(ctx, DATA.personality.tagline, innerW * 0.9, 2).forEach((l, i) => ctx.fillText(l, pad, h - pad - 224 + i * 40));

        const stripY = h - pad - 110; ctx.strokeStyle = surf.posterBorder; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(pad, stripY); ctx.lineTo(w - pad, stripY); ctx.stroke();
        const colW = innerW / 4;
        stats.forEach((st, i) => {
          const sx = pad + i * colW;
          ctx.fillStyle = st.accent ? surf.accentText : surf.fg; ctx.font = \`600 30px \${SANS}\`; ctx.fillText(st.val, sx, stripY + 24);
          ctx.fillStyle = surf.subtle; ctx.font = \`500 17px \${SANS}\`; ctx.fillText(st.label, sx, stripY + 66);
        });
      } else {
        const pad = 54;
        ctx.textBaseline = "top"; ctx.textAlign = "left";
        ctx.fillStyle = surf.fg; ctx.font = \`600 20px \${SANS}\`; ctx.fillText(\`@\${DATA.user.login}\`, pad, pad);
        ctx.fillStyle = surf.subtle; ctx.font = \`500 18px \${SANS}\`;
        const ys = \`Git Wrapped \${DATA.year}\`; ctx.fillText(ys, w - pad - ctx.measureText(ys).width, pad + 2);
        drawLittField(ctx, "horizon", edition, 1.2, 2.0, { x: w * 0.46, y: pad + 44, w: w * 0.54 - pad, h: h - pad * 2 - 52 }, null);

        const leftW = w * 0.41 - pad; let fs = 58;
        ctx.textAlign = "left"; ctx.fillStyle = surf.fg; ctx.font = \`600 \${fs}px \${SANS}\`;
        while (ctx.measureText(DATA.personality.archetype).width > leftW && fs > 34) { fs -= 2; ctx.font = \`600 \${fs}px \${SANS}\`; }
        ctx.textBaseline = "alphabetic"; ctx.fillText(DATA.personality.archetype, pad - 1, h - pad - 224);
        ctx.textBaseline = "top"; ctx.fillStyle = surf.muted; ctx.font = \`400 21px \${SANS}\`;
        wrapText(ctx, DATA.personality.tagline, leftW, 3).forEach((l, i) => ctx.fillText(l, pad, h - pad - 204 + i * 30));

        const stripY = h - pad - 96; ctx.strokeStyle = surf.posterBorder; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(pad, stripY); ctx.lineTo(pad + leftW, stripY); ctx.stroke();
        const colW = leftW / 2;
        stats.slice(0, 2).forEach((st, i) => {
          const sx = pad + i * colW;
          ctx.fillStyle = st.accent ? surf.accentText : surf.fg; ctx.font = \`600 28px \${SANS}\`; ctx.fillText(st.val, sx, stripY + 20);
          ctx.fillStyle = surf.subtle; ctx.font = \`500 15px \${SANS}\`; ctx.fillText(st.label, sx, stripY + 58);
        });
      }
      ctx.restore();
      const a = document.createElement("a");
      a.download = \`git-wrapped-\${DATA.year}-\${DATA.user.login}-\${edition}-\${cardFormat}.png\`;
      a.href = canvas.toDataURL("image/png"); a.click();
    }

    function stopReel() {
      playing = false;
      if (reelTimer) { clearTimeout(reelTimer); reelTimer = null; }
      const b = document.getElementById("reelBtn"); b.textContent = "Play"; b.setAttribute("aria-pressed", "false");
      buildRail();
    }
    function scheduleReel() {
      if (reelTimer) clearTimeout(reelTimer);
      if (!playing) return;
      reelTimer = setTimeout(() => { if (index < PLATES.length - 1) { index++; renderPlate(); scheduleReel(); } else stopReel(); }, 6400);
    }
    function startReel() {
      playing = true;
      const b = document.getElementById("reelBtn"); b.textContent = "Pause"; b.setAttribute("aria-pressed", "true");
      if (index >= PLATES.length - 1) index = 0;
      renderPlate(); scheduleReel();
    }

    function buildRail() {
      const surf = MOOD_SURFACES[currentMood()];
      const rail = document.getElementById("progressRail");
      rail.innerHTML = PLATES.map((pl, i) => {
        const cur = i === index, past = i < index, isAnim = cur && playing;
        return \`<button type="button" data-step="\${i}" aria-label="0\${i + 1} \${pl.label}" aria-current="\${cur ? "step" : "false"}" class="py-1.5 -my-1 cursor-pointer"><span class="block h-[2px] w-full rounded-full overflow-hidden" style="background:\${surf.chromeBorder};"><span class="block h-full w-full origin-left \${isAnim ? "anim-reel" : "transition-transform duration-300"}" style="background:\${cur ? surf.accentText : surf.fg};\${isAnim ? "" : \`transform:scaleX(\${cur || past ? 1 : 0});\`}opacity:\${cur ? 1 : past ? 0.45 : 0};"></span></span></button>\`;
      }).join("");
      rail.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => goTo(Number(b.dataset.step))));
    }

    function buildEditionDots(surf) {
      const grp = document.getElementById("editionGroup");
      if (index !== PLATES.length - 1) { grp.classList.add("hidden"); grp.classList.remove("inline-flex"); return; }
      grp.classList.remove("hidden"); grp.classList.add("inline-flex");
      grp.style.backgroundColor = surf.chromeBg; grp.style.borderColor = surf.chromeBorder;
      grp.innerHTML = EDITIONS.map((ed) => {
        const act = edition === ed.id;
        return \`<button type="button" data-ed="\${ed.id}" aria-label="\${ed.label} edition" title="\${ed.label} edition" class="w-3.5 h-3.5 rounded-full transition-transform cursor-pointer" style="background:\${ed.dot};transform:scale(\${act ? 1.18 : 0.92});box-shadow:\${act ? \`0 0 0 2px \${surf.pageBg}, 0 0 0 3.5px \${surf.fg}\` : "inset 0 0 0 1px rgba(0,0,0,0.25)"};"></button>\`;
      }).join("");
      grp.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { edition = b.dataset.ed; renderPlate(); }));
    }

    function startFieldLoop() {
      if (rafField) cancelAnimationFrame(rafField);
      const canvas = document.getElementById("fieldCanvas");
      const wrap = document.getElementById("fieldWrap");
      if (!canvas || !wrap) return;
      const ctx = canvas.getContext("2d");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      plateMountTime = performance.now();

      wrap.onpointermove = (e) => { const r = wrap.getBoundingClientRect(); pointer = { x: e.clientX - r.left, y: e.clientY - r.top }; };
      wrap.onpointerleave = () => { pointer = null; };

      const draw = (now) => {
        const rect = wrap.getBoundingClientRect();
        const w = Math.max(220, Math.round(rect.width)), h = Math.max(200, Math.round(rect.height));
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
          canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
        }
        const elapsed = reduced ? 1.2 : (now - plateMountTime) / 1000;
        const mood = currentMood();
        ctx.save(); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
        const hov = drawLittField(ctx, PLATES[index].field, mood, elapsed, reduced ? 2.0 : elapsed, { x: 0, y: 0, w, h }, pointer);
        ctx.restore();
        if (hov !== lastHover) {
          lastHover = hov;
          const tr = document.getElementById("topRightText");
          tr.textContent = hov ?? \`0\${index + 1} / 0\${PLATES.length}\`;
          tr.style.color = hov ? MOOD_SURFACES[mood].fg : MOOD_SURFACES[mood].subtle;
        }
        if (!reduced) rafField = requestAnimationFrame(draw);
      };
      rafField = requestAnimationFrame(draw);
    }

    function renderPlate() {
      if (rafCount) cancelAnimationFrame(rafCount);
      lastHover = null; pointer = null;
      const mood = currentMood(), surf = MOOD_SURFACES[mood], pl = PLATES[index];
      const isFinal = index === PLATES.length - 1;
      const isStory = isFinal && cardFormat === "story";
      const isWide = isFinal && cardFormat === "landscape";

      // Live 9:16 / 4:5 / 16:9 shell resize
      ["topBar", "mainWrap", "bottomBar"].forEach((id) => {
        const el = document.getElementById(id);
        el.classList.toggle("max-w-[920px]", isWide);
        el.classList.toggle("max-w-[560px]", !isWide);
      });

      const body = document.getElementById("pageBody");
      body.style.backgroundColor = surf.pageBg; body.style.backgroundImage = surf.pageGlow; body.style.color = surf.fg;
      document.getElementById("brandTitle").style.color = surf.fg;
      document.getElementById("brandYear").style.color = surf.subtle;

      const rb = document.getElementById("reelBtn");
      rb.style.backgroundColor = surf.chromeBg; rb.style.borderColor = surf.chromeBorder; rb.style.color = surf.chromeText;

      buildEditionDots(surf); buildRail();

      const railEl = document.getElementById("progressRail");
      railEl.classList.add("w-full", "mx-auto");
      railEl.classList.toggle("max-w-[395px]", isStory);

      const frame = document.getElementById("posterFrame");
      frame.style.backgroundColor = surf.posterBg; frame.style.backgroundImage = surf.posterGrad;
      frame.style.borderColor = surf.posterBorder; frame.style.color = surf.fg; frame.style.boxShadow = surf.shadow;
      frame.classList.add("mx-auto");
      frame.classList.toggle("sm:aspect-[16/9]", isWide);
      frame.classList.toggle("min-h-[420px]", isWide);
      frame.classList.toggle("max-w-[395px]", isStory);
      frame.classList.toggle("aspect-[9/16]", isStory);
      frame.classList.toggle("sm:aspect-[4/5]", !isWide && !isStory);
      frame.classList.toggle("min-h-[550px]", !isWide && !isStory);

      const tl = document.getElementById("topLeftText"), tr = document.getElementById("topRightText");
      tl.textContent = pl.topLeft; tl.style.color = surf.muted;
      tr.textContent = \`0\${index + 1} / 0\${PLATES.length}\`; tr.style.color = surf.subtle;

      const bodyWrap = document.getElementById("posterBody");
      if (isWide) {
        bodyWrap.innerHTML = \`
          <div class="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 items-center my-3 min-h-0">
            <div class="md:col-span-5 flex flex-col justify-end h-full pb-1">
              <h1 id="heroWord" class="font-display anim-arrive break-words" style="font-size:clamp(2rem,3.8vw,3rem);color:\${surf.fg};">\${pl.headline}</h1>
              <p class="mt-3 text-[15px] sm:text-[16px] leading-[1.45] tracking-[-0.015em] anim-arrive-delay" style="color:\${surf.muted};">\${pl.line}</p>
              <dl class="mt-5 pt-4 border-t grid grid-cols-2 gap-x-4 gap-y-3 anim-arrive-delay" style="border-color:\${surf.posterBorder};">
                \${pl.stats.map((st) => \`<div class="min-w-0"><dt class="text-[11px] font-medium truncate" style="color:\${surf.subtle};">\${st.label}</dt><dd class="mt-0.5 font-tabular text-[15px] font-semibold tracking-[-0.02em] truncate" style="color:\${st.accent ? surf.accentText : surf.fg};">\${st.value}</dd></div>\`).join("")}
              </dl>
            </div>
            <div id="fieldWrap" class="md:col-span-7 h-full min-h-[240px] flex items-center justify-center">
              <canvas id="fieldCanvas" class="block w-full h-full"></canvas>
            </div>
          </div>
        \`;
      } else {
        const sizeExpr = pl.headline.length > 14 ? "clamp(1.85rem,5.4vw,2.75rem)" : "clamp(2.3rem,6.8vw,3.35rem)";
        const colsCls = isStory ? "grid-cols-2 gap-y-3" : pl.stats.length === 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3";
        bodyWrap.innerHTML = \`
          <div id="fieldWrap" class="flex-1 my-4 sm:my-5 min-h-[225px] flex items-center justify-center">
            <canvas id="fieldCanvas" class="block w-full h-full"></canvas>
          </div>
          <div class="pt-1">
            <h1 id="heroWord" class="font-display anim-arrive break-words" style="font-size:\${sizeExpr};color:\${surf.fg};">\${pl.headline}</h1>
            <p class="mt-2.5 text-[15px] sm:text-[16.5px] leading-[1.45] tracking-[-0.015em] max-w-[42ch] anim-arrive-delay" style="color:\${surf.muted};">\${pl.line}</p>
            <dl class="mt-4 pt-3.5 border-t grid gap-3 anim-arrive-delay \${colsCls}" style="border-color:\${surf.posterBorder};">
              \${pl.stats.map((st) => \`<div class="min-w-0"><dt class="text-[11.5px] font-medium truncate" style="color:\${surf.subtle};">\${st.label}</dt><dd class="mt-0.5 font-tabular text-[14.5px] sm:text-[15.5px] font-semibold tracking-[-0.02em] truncate" style="color:\${st.accent ? surf.accentText : surf.fg};">\${st.value}</dd></div>\`).join("")}
            </dl>
          </div>
        \`;
      }

      if (pl.countUp && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const el = document.getElementById("heroWord"); const t0 = performance.now();
        const tick = (now) => {
          const u = Math.min(1, Math.max(0, (now - t0) / 740));
          el.textContent = fmtNum(Math.round(pl.countUp * (1 - Math.pow(1 - u, 4))));
          if (u < 1) rafCount = requestAnimationFrame(tick);
        };
        rafCount = requestAnimationFrame(tick);
      }

      const prevBtn = document.getElementById("prevBtn");
      prevBtn.disabled = index === 0;
      prevBtn.style.backgroundColor = surf.chromeBg; prevBtn.style.borderColor = surf.chromeBorder; prevBtn.style.color = surf.chromeText;

      const nextBtn = document.getElementById("nextBtn");
      document.getElementById("nextLabel").textContent = isFinal ? "Replay" : "Next";
      document.getElementById("nextArrow").style.display = isFinal ? "none" : "inline";
      if (isFinal) { nextBtn.style.backgroundColor = surf.chromeBg; nextBtn.style.color = surf.chromeText; nextBtn.style.border = \`1px solid \${surf.chromeBorder}\`; }
      else { nextBtn.style.backgroundColor = surf.primaryBtnBg; nextBtn.style.color = surf.primaryBtnText; nextBtn.style.border = "none"; }

      document.getElementById("liveRegion").textContent = \`0\${index + 1} of 0\${PLATES.length}: \${pl.label} — \${pl.headline}\`;

      const center = document.getElementById("centerControls");
      if (isFinal) {
        center.innerHTML = \`
          <div role="group" aria-label="Poster aspect ratio" class="inline-flex items-center rounded-[6px] border p-0.5" style="background:\${surf.chromeBg};border-color:\${surf.chromeBorder};">
            <button id="fmtStory" type="button" class="rounded-[4px] px-2 py-1 font-tabular text-xs font-medium cursor-pointer" style="background:\${isStory ? surf.primaryBtnBg : "transparent"};color:\${isStory ? surf.primaryBtnText : surf.muted};">9:16</button>
            <button id="fmtPort" type="button" class="rounded-[4px] px-2 py-1 font-tabular text-xs font-medium cursor-pointer" style="background:\${!isWide && !isStory ? surf.primaryBtnBg : "transparent"};color:\${!isWide && !isStory ? surf.primaryBtnText : surf.muted};">4:5</button>
            <button id="fmtLand" type="button" class="rounded-[4px] px-2 py-1 font-tabular text-xs font-medium cursor-pointer" style="background:\${isWide ? surf.primaryBtnBg : "transparent"};color:\${isWide ? surf.primaryBtnText : surf.muted};">16:9</button>
          </div>
          <button id="dlBtn" type="button" class="rounded-[6px] px-3.5 py-1.5 text-xs font-semibold hover:opacity-90 cursor-pointer" style="background:\${surf.primaryBtnBg};color:\${surf.primaryBtnText};">Download PNG</button>
          <button id="cpBtn" type="button" class="rounded-[6px] border px-3 py-1.5 text-xs font-medium hover:opacity-85 cursor-pointer" style="background:\${surf.chromeBg};border-color:\${surf.chromeBorder};color:\${surf.chromeText};">Copy</button>
        \`;
        document.getElementById("fmtStory").addEventListener("click", () => { cardFormat = "story"; renderPlate(); });
        document.getElementById("fmtPort").addEventListener("click", () => { cardFormat = "portrait"; renderPlate(); });
        document.getElementById("fmtLand").addEventListener("click", () => { cardFormat = "landscape"; renderPlate(); });
        document.getElementById("dlBtn").addEventListener("click", (e) => {
          exportPosterPng(); e.currentTarget.textContent = "Saved PNG";
          setTimeout(() => { e.currentTarget.textContent = "Download PNG"; }, 2000);
        });
        document.getElementById("cpBtn").addEventListener("click", async (e) => {
          const btn = e.currentTarget;
          const text = \`Git Wrapped \${DATA.year} — @\${DATA.user.login}\\n\${DATA.personality.archetype}: \${fmtNum(DATA.totals.contributions)} contributions · \${DATA.totals.longestStreak.days}d streak · \${TOP_REPO ? TOP_REPO.name : ""} · \${fmtNum(DATA.totals.pullRequests)} PRs\`;
          try { await navigator.clipboard.writeText(text); btn.textContent = "Copied"; setTimeout(() => { btn.textContent = "Copy"; }, 2000); } catch {}
        });
      } else {
        center.innerHTML = \`<span class="text-xs font-medium" style="color:\${surf.subtle};">\${pl.label}</span>\`;
      }

      startFieldLoop();
    }

    function goTo(i) { stopReel(); index = Math.max(0, Math.min(PLATES.length - 1, i)); renderPlate(); }

    document.getElementById("brandBtn").addEventListener("click", () => goTo(0));
    document.getElementById("reelBtn").addEventListener("click", () => (playing ? stopReel() : startReel()));
    document.getElementById("prevBtn").addEventListener("click", () => goTo(index - 1));
    document.getElementById("nextBtn").addEventListener("click", () => goTo(index === PLATES.length - 1 ? 0 : index + 1));

    window.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); }
      else if (e.key >= "1" && e.key <= "6") { goTo(Number(e.key) - 1); }
    });

    const frameEl = document.getElementById("posterFrame");
    frameEl.addEventListener("pointerdown", (e) => { if (playing) stopReel(); if (e.pointerType !== "mouse") swipeStart = { x: e.clientX, y: e.clientY }; });
    frameEl.addEventListener("pointerup", (e) => {
      if (!swipeStart) return;
      const dx = e.clientX - swipeStart.x, dy = e.clientY - swipeStart.y; swipeStart = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) goTo(dx < 0 ? index + 1 : index - 1);
    });
    frameEl.addEventListener("wheel", () => { if (playing) stopReel(); }, { passive: true });

    renderPlate();
  </script>
</body>
</html>`;
}

const args = parseArgs(process.argv.slice(2));
const resolvedIn = path.resolve(args.inPath);
if (!fs.existsSync(resolvedIn)) {
  console.error(`Error: input JSON not found at ${resolvedIn}`);
  process.exit(1);
}
const data = JSON.parse(fs.readFileSync(resolvedIn, "utf8"));
const outPath = args.outPath
  ? path.resolve(args.outPath)
  : path.resolve(`git-wrapped-${data.year}-${data.user.login}.html`);

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, buildHtml(data), "utf8");
console.log(`Rendered standalone Git Wrapped HTML -> ${outPath}`);
