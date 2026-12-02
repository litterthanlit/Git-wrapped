#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const MONTH_SHORT = [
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
const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const LEVEL_MAP = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const EXT_TO_LANG = {
  ".ts": { name: "TypeScript", color: "#3178C6" },
  ".tsx": { name: "TypeScript", color: "#3178C6" },
  ".js": { name: "JavaScript", color: "#D9A31E" },
  ".jsx": { name: "JavaScript", color: "#D9A31E" },
  ".mjs": { name: "JavaScript", color: "#D9A31E" },
  ".py": { name: "Python", color: "#3572A5" },
  ".rs": { name: "Rust", color: "#C85A32" },
  ".go": { name: "Go", color: "#00ADD8" },
  ".swift": { name: "Swift", color: "#E05A2B" },
  ".kt": { name: "Kotlin", color: "#7F52FF" },
  ".java": { name: "Java", color: "#B07219" },
  ".rb": { name: "Ruby", color: "#CC342D" },
  ".css": { name: "CSS", color: "#563D7C" },
  ".html": { name: "HTML", color: "#E34C26" },
  ".c": { name: "C", color: "#555555" },
  ".cpp": { name: "C++", color: "#F34B7D" },
  ".sh": { name: "Shell", color: "#4EAA25" },
  ".sql": { name: "SQL", color: "#D97706" },
  ".md": { name: "Markdown", color: "#6B665D" },
};

const SKIP_DIRS = new Set([
  "node_modules",
  ".next",
  "dist",
  "build",
  "target",
  ".venv",
  "venv",
  "__pycache__",
  ".cache",
  ".turbo",
]);

function parseArgs(argv) {
  const opts = {
    year: new Date().getFullYear(),
    user: null,
    repos: [],
    localOnly: false,
    noPrivateNames: false,
    out: "public/wrapped.json",
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      opts.help = true;
    } else if (arg === "--year" && argv[i + 1]) {
      opts.year = Number.parseInt(argv[++i], 10);
    } else if (arg === "--user" && argv[i + 1]) {
      opts.user = argv[++i];
    } else if (arg === "--repos" && argv[i + 1]) {
      opts.repos = argv[++i]
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => (p.startsWith("~") ? path.join(os.homedir(), p.slice(1)) : path.resolve(p)));
    } else if (arg === "--local-only") {
      opts.localOnly = true;
    } else if (arg === "--no-private-names") {
      opts.noPrivateNames = true;
    } else if (arg === "--out" && argv[i + 1]) {
      opts.out = argv[++i];
    }
  }
  return opts;
}

function printHelp() {
  console.log(`Git Wrapped — Local Activity Collector

Usage:
  node skills/git-wrapped/scripts/collect.mjs [options]

Options:
  --year <YYYY>          Target calendar year (default: current year)
  --user <login>         GitHub username (default: authenticated gh user)
  --repos <dir1,dir2>    Comma-separated local directories to scan for git repos
  --local-only           Skip GitHub API; collect only from local git repos
  --no-private-names     Redact private repository names (e.g. private-repo-1)
  --out <path>           Output JSON path (default: public/wrapped.json)
  -h, --help             Show this help message
`);
}

function runCmd(cmd, args, cwd = process.cwd()) {
  return execFileSync(cmd, args, {
    cwd,
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

function checkGhAvailable() {
  try {
    runCmd("gh", ["api", "user", "--jq", ".login"]);
    return true;
  } catch {
    return false;
  }
}

function fetchGitHubData(year, requestedUser) {
  const login = requestedUser || runCmd("gh", ["api", "user", "--jq", ".login"]);
  const from = `${year}-01-01T00:00:00Z`;
  const to = `${year}-12-31T23:59:59Z`;

  const mainQuery = `
    query($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        id
        login
        name
        avatarUrl
        url
        contributionsCollection(from: $from, to: $to) {
          totalCommitContributions
          totalPullRequestContributions
          totalPullRequestReviewContributions
          totalIssueContributions
          restrictedContributionsCount
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
          commitContributionsByRepository(maxRepositories: 25) {
            repository {
              name
              nameWithOwner
              isPrivate
              stargazerCount
              primaryLanguage {
                name
                color
              }
            }
            contributions {
              totalCount
            }
          }
        }
      }
    }
  `;

  const raw = runCmd("gh", [
    "api",
    "graphql",
    "-f",
    `query=${mainQuery}`,
    "-f",
    `login=${login}`,
    "-f",
    `from=${from}`,
    "-f",
    `to=${to}`,
  ]);
  const parsed = JSON.parse(raw);
  const user = parsed?.data?.user;
  if (!user) {
    throw new Error(`Could not find GitHub user "${login}".`);
  }

  // Fetch recent commit timestamps + line counts across top 8 repos for hourly rhythm & style
  const reposForHistory = (user.contributionsCollection.commitContributionsByRepository || [])
    .slice(0, 8)
    .map((entry) => entry.repository)
    .filter((r) => r && r.nameWithOwner && r.nameWithOwner.includes("/"));

  const commitSamples = [];
  const singleRepoHistoryQuery = `
    query($owner: String!, $name: String!, $since: GitTimestamp!, $until: GitTimestamp!) {
      repository(owner: $owner, name: $name) {
        nameWithOwner
        defaultBranchRef {
          target {
            ... on Commit {
              history(first: 100, since: $since, until: $until) {
                nodes {
                  oid
                  committedDate
                  messageHeadline
                  additions
                  deletions
                  author {
                    user { login }
                    email
                    name
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

  const loginLower = user.login.toLowerCase();
  for (const repo of reposForHistory) {
    const [owner, name] = repo.nameWithOwner.split("/");
    try {
      const histRaw = runCmd("gh", [
        "api",
        "graphql",
        "-f",
        `query=${singleRepoHistoryQuery}`,
        "-f",
        `owner=${owner}`,
        "-f",
        `name=${name}`,
        "-f",
        `since=${from}`,
        "-f",
        `until=${to}`,
      ]);
      const nodes =
        JSON.parse(histRaw)?.data?.repository?.defaultBranchRef?.target?.history?.nodes || [];
      for (const node of nodes) {
        const authorLogin = node?.author?.user?.login?.toLowerCase();
        const authorEmail = node?.author?.email?.toLowerCase() || "";
        const authorName = node?.author?.name?.toLowerCase() || "";
        const isAuthor =
          authorLogin === loginLower ||
          authorEmail.includes(loginLower) ||
          authorName === loginLower;
        if (!isAuthor) continue;
        commitSamples.push({
          sha: node.oid,
          date: node.committedDate,
          subject: node.messageHeadline || "",
          repo: repo.nameWithOwner,
          additions: node.additions || 0,
          deletions: node.deletions || 0,
        });
      }
    } catch {
      // Non-fatal: skip repos that are empty or inaccessible
    }
  }

  return { user, commitSamples };
}

function findGitRepos(roots, maxDepth = 3) {
  const found = new Set();

  function walk(dir, depth) {
    if (depth > maxDepth) return;
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    if (entries.some((e) => e.name === ".git")) {
      found.add(dir);
      return;
    }
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      if (SKIP_DIRS.has(entry.name) || entry.name.startsWith(".")) continue;
      walk(path.join(dir, entry.name), depth + 1);
    }
  }

  for (const root of roots) {
    if (fs.existsSync(root)) {
      walk(root, 0);
    }
  }
  return Array.from(found);
}

function getLocalGitIdentity() {
  const emails = new Set();
  const names = new Set();
  try {
    const email = runCmd("git", ["config", "--global", "user.email"]);
    if (email) emails.add(email.toLowerCase());
  } catch {
    // ignore
  }
  try {
    const name = runCmd("git", ["config", "--global", "user.name"]);
    if (name) names.add(name.toLowerCase());
  } catch {
    // ignore
  }
  return { emails, names };
}

function parseRepoNameFromRemote(repoDir) {
  try {
    const url = runCmd("git", ["remote", "get-url", "origin"], repoDir);
    const match = url.match(/[:/]([^/:]+\/[^/]+?)(?:\.git)?$/);
    if (match) return match[1];
  } catch {
    // ignore
  }
  return path.basename(repoDir);
}

function collectLocalRepos(repoRoots, year, ghLogin) {
  const repoDirs = findGitRepos(repoRoots);
  const { emails, names } = getLocalGitIdentity();
  if (ghLogin) {
    names.add(ghLogin.toLowerCase());
  }

  const commits = [];
  const repoStats = new Map();

  for (const repoDir of repoDirs) {
    const fullName = parseRepoNameFromRemote(repoDir);
    const shortName = fullName.includes("/") ? fullName.split("/")[1] : fullName;

    // Also include repo-local git user.email if configured
    const localEmails = new Set(emails);
    const localNames = new Set(names);
    try {
      const repoEmail = runCmd("git", ["config", "user.email"], repoDir);
      if (repoEmail) localEmails.add(repoEmail.toLowerCase());
    } catch {
      // ignore
    }
    try {
      const repoName = runCmd("git", ["config", "user.name"], repoDir);
      if (repoName) localNames.add(repoName.toLowerCase());
    } catch {
      // ignore
    }

    let rawLog = "";
    try {
      rawLog = runCmd(
        "git",
        [
          "log",
          `--since=${year}-01-01T00:00:00`,
          `--until=${year}-12-31T23:59:59`,
          "--no-merges",
          "--format=COMMIT%x1f%H%x1f%aI%x1f%ae%x1f%an%x1f%s",
          "--numstat",
        ],
        repoDir
      );
    } catch {
      continue;
    }

    if (!rawLog) continue;

    const lines = rawLog.split("\n");
    let current = null;
    const extCounts = new Map();

    const flushCommit = () => {
      if (!current) return;
      commits.push(current);
      const stat = repoStats.get(fullName) || {
        name: shortName,
        fullName,
        commits: 0,
        linesAdded: 0,
        linesDeleted: 0,
        extCounts: new Map(),
      };
      stat.commits += 1;
      stat.linesAdded += current.additions;
      stat.linesDeleted += current.deletions;
      for (const [ext, count] of extCounts.entries()) {
        stat.extCounts.set(ext, (stat.extCounts.get(ext) || 0) + count);
      }
      repoStats.set(fullName, stat);
      extCounts.clear();
      current = null;
    };

    for (const line of lines) {
      if (line.startsWith("COMMIT\x1f")) {
        flushCommit();
        const [, sha, isoDate, authorEmail, authorName, subject] = line.split("\x1f");
        const emailLower = (authorEmail || "").toLowerCase();
        const nameLower = (authorName || "").toLowerCase();
        const matchesUser =
          (localEmails.size === 0 && localNames.size === 0) ||
          localEmails.has(emailLower) ||
          localNames.has(nameLower) ||
          (ghLogin && emailLower.includes(ghLogin.toLowerCase()));

        if (matchesUser) {
          current = {
            sha,
            date: isoDate,
            subject: subject || "",
            repo: fullName,
            additions: 0,
            deletions: 0,
          };
        }
      } else if (current && line.includes("\t")) {
        const [addStr, delStr, filePath] = line.split("\t");
        const add = Number.parseInt(addStr, 10);
        const del = Number.parseInt(delStr, 10);
        if (!Number.isNaN(add)) current.additions += add;
        if (!Number.isNaN(del)) current.deletions += del;
        if (filePath) {
          const ext = path.extname(filePath).toLowerCase();
          if (EXT_TO_LANG[ext]) {
            extCounts.set(ext, (extCounts.get(ext) || 0) + 1);
          }
        }
      }
    }
    flushCommit();
  }

  return { commits, repoStats, repoCount: repoDirs.length };
}

function buildEmptyYearCalendar(year) {
  const days = [];
  const start = new Date(Date.UTC(year, 0, 1));
  const end = new Date(Date.UTC(year, 11, 31));
  for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
    days.push({
      date: d.toISOString().slice(0, 10),
      count: 0,
      level: 0,
    });
  }
  return days;
}

function assignLevels(days) {
  const nonZero = days.map((d) => d.count).filter((c) => c > 0).sort((a, b) => a - b);
  if (nonZero.length === 0) return days;
  const q1 = nonZero[Math.floor(nonZero.length * 0.25)] || 1;
  const q2 = nonZero[Math.floor(nonZero.length * 0.5)] || 2;
  const q3 = nonZero[Math.floor(nonZero.length * 0.75)] || 4;
  return days.map((d) => {
    let level = 0;
    if (d.count > 0) {
      if (d.count >= q3) level = 4;
      else if (d.count >= q2) level = 3;
      else if (d.count >= q1) level = 2;
      else level = 1;
    }
    return { ...d, level };
  });
}

function computeStreaks(days, year) {
  const todayIso = new Date().toISOString().slice(0, 10);
  const currentYear = new Date().getFullYear();
  const eligibleDays = year === currentYear ? days.filter((d) => d.date <= todayIso) : days;

  let longest = { days: 0, startDate: "", endDate: "" };
  let run = 0;
  let runStart = "";

  for (const day of eligibleDays) {
    if (day.count > 0) {
      if (run === 0) runStart = day.date;
      run += 1;
      if (run > longest.days) {
        longest = { days: run, startDate: runStart, endDate: day.date };
      }
    } else {
      run = 0;
    }
  }

  // Current streak counting backwards from latest eligible day (allow today to be 0 if yesterday was active)
  let currentStreak = 0;
  for (let i = eligibleDays.length - 1; i >= 0; i--) {
    if (eligibleDays[i].count > 0) {
      currentStreak += 1;
    } else if (i === eligibleDays.length - 1) {
      continue;
    } else {
      break;
    }
  }

  return {
    longestStreak: longest,
    currentStreak,
    activeDays: eligibleDays.filter((d) => d.count > 0).length,
    totalDaysInPeriod: eligibleDays.length,
  };
}

function formatHour(h) {
  const normalized = ((h % 24) + 24) % 24;
  if (normalized === 0) return "12 AM";
  if (normalized === 12) return "12 PM";
  return normalized < 12 ? `${normalized} AM` : `${normalized - 12} PM`;
}

function computePeakWindow(byHour) {
  let bestStart = 14;
  let bestSum = -1;
  for (let start = 0; start < 24; start++) {
    const sum = byHour[start] + byHour[(start + 1) % 24] + byHour[(start + 2) % 24];
    if (sum > bestSum) {
      bestSum = sum;
      bestStart = start;
    }
  }
  return `${formatHour(bestStart)} – ${formatHour((bestStart + 3) % 24)}`;
}

function analyzeCommitMessages(commits) {
  const prefixCounts = new Map();
  const lengths = [];
  const cleanSubjects = [];

  for (const c of commits) {
    const s = (c.subject || "").trim();
    if (!s || /^merge\b/i.test(s)) continue;
    lengths.push(s.length);
    cleanSubjects.push(s);

    const conv = s.match(/^([a-zA-Z]+)(?:\([^)]+\))?!?:\s/);
    if (conv) {
      const p = conv[1].toLowerCase();
      prefixCounts.set(p, (prefixCounts.get(p) || 0) + 1);
    } else {
      const firstWord = s.split(/\s+/)[0]?.toLowerCase();
      if (["add", "fix", "update", "refactor", "remove", "wip", "feat", "polish"].includes(firstWord)) {
        prefixCounts.set(firstWord, (prefixCounts.get(firstWord) || 0) + 1);
      }
    }
  }

  lengths.sort((a, b) => a - b);
  const medianLength = lengths.length ? lengths[Math.floor(lengths.length / 2)] : 0;
  const topPrefixEntry = Array.from(prefixCounts.entries()).sort((a, b) => b[1] - a[1])[0];

  // Pick 3 representative concise messages
  const sampleMessages = cleanSubjects
    .filter((s) => s.length >= 12 && s.length <= 64)
    .slice(0, 3);

  return {
    topPrefix: topPrefixEntry ? topPrefixEntry[0] : null,
    medianLength,
    sampleMessages,
  };
}

function deriveHeuristicPersonality({ totals, topRepos, rhythm, year }) {
  const topRepo = topRepos[0];
  const lateNightCount =
    rhythm.byHour[22] + rhythm.byHour[23] + rhythm.byHour[0] + rhythm.byHour[1] + rhythm.byHour[2];
  const morningCount =
    rhythm.byHour[6] + rhythm.byHour[7] + rhythm.byHour[8] + rhythm.byHour[9] + rhythm.byHour[10];
  const totalHourSamples = rhythm.byHour.reduce((a, b) => a + b, 0) || 1;
  const lateRatio = lateNightCount / totalHourSamples;
  const morningRatio = morningCount / totalHourSamples;

  let archetype = "The Steady Shipper";
  let tagline = "Quietly turning ideas into shipped commits, week after week.";

  if (totals.pullRequests >= 150 && totals.contributions >= 1500) {
    archetype = "The Relentless Shipper";
    tagline = "High velocity, tight loops, and very little left on the table.";
  } else if (lateRatio >= 0.28) {
    archetype = "The Night Architect";
    tagline = "Your sharpest code lands after everyone else has closed their laptop.";
  } else if (topRepo && topRepo.share >= 0.45) {
    archetype = "The Deep Specialist";
    tagline = `One flagship craft got the lion's share of your ${year} focus.`;
  } else if (totals.longestStreak.days >= 21) {
    archetype = "The Unbroken Rhythm";
    tagline = "Momentum is your default state — you kept the chain alive.";
  } else if (morningRatio >= 0.32) {
    archetype = "The First-Light Builder";
    tagline = "Shipping before the inbox fills up.";
  }

  const parts = [];
  if (topRepo) {
    parts.push(
      `Across ${totals.contributions.toLocaleString()} contributions in ${year}, ${topRepo.name} anchored your year with ${topRepo.commits.toLocaleString()} commits.`
    );
  } else {
    parts.push(
      `You logged ${totals.contributions.toLocaleString()} contributions across ${totals.activeDays} active days in ${year}.`
    );
  }

  if (totals.longestStreak.days >= 5) {
    parts.push(
      `Your best run stretched ${totals.longestStreak.days} straight days, with ${rhythm.peakWeekday}s and the ${rhythm.peakWindowLabel} window driving your strongest cadence.`
    );
  } else {
    parts.push(
      `Your cadence peaked on ${rhythm.peakWeekday}s around ${rhythm.peakWindowLabel}, with ${totals.pullRequests.toLocaleString()} pull requests shipped.`
    );
  }

  return {
    archetype,
    tagline,
    summary: parts.join(" "),
  };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    process.exit(0);
  }

  const useGh = !opts.localOnly && checkGhAvailable();
  if (!useGh && opts.repos.length === 0) {
    // Fallback to scanning current directory if neither gh nor --repos was provided
    opts.repos = [process.cwd()];
  }

  let ghResult = null;
  if (useGh) {
    console.log(`Fetching ${opts.year} GitHub activity via gh CLI...`);
    ghResult = fetchGitHubData(opts.year, opts.user);
  }

  let localResult = null;
  if (opts.repos.length > 0) {
    console.log(`Scanning local git repositories in: ${opts.repos.join(", ")}...`);
    localResult = collectLocalRepos(opts.repos, opts.year, ghResult?.user?.login || opts.user);
    console.log(
      `Found ${localResult.repoCount} local repo(s), ${localResult.commits.length} matching commits.`
    );
  }

  // Merge commit samples deduplicated by SHA
  const seenShas = new Set();
  const allCommitSamples = [];
  for (const list of [localResult?.commits || [], ghResult?.commitSamples || []]) {
    for (const c of list) {
      if (c.sha && seenShas.has(c.sha)) continue;
      if (c.sha) seenShas.add(c.sha);
      allCommitSamples.push(c);
    }
  }

  // Build calendar days
  let calendarDays = [];
  if (ghResult) {
    const weeks = ghResult.user.contributionsCollection.contributionCalendar.weeks || [];
    for (const w of weeks) {
      for (const d of w.contributionDays || []) {
        if (d.date.startsWith(`${opts.year}-`)) {
          calendarDays.push({
            date: d.date,
            count: d.contributionCount,
            level: LEVEL_MAP[d.contributionLevel] ?? 0,
          });
        }
      }
    }
  } else {
    calendarDays = buildEmptyYearCalendar(opts.year);
    const byDate = new Map();
    for (const c of allCommitSamples) {
      const dateStr = c.date.slice(0, 10);
      byDate.set(dateStr, (byDate.get(dateStr) || 0) + 1);
    }
    calendarDays = assignLevels(
      calendarDays.map((d) => ({ ...d, count: byDate.get(d.date) || 0 }))
    );
  }

  // Monthly totals + peak day/month + weekday totals from calendar
  const monthlyCounts = Array(12).fill(0);
  const byWeekday = Array(7).fill(0);
  let peakDay = { date: `${opts.year}-01-01`, count: 0 };

  for (const d of calendarDays) {
    const dt = new Date(`${d.date}T12:00:00Z`);
    const m = dt.getUTCMonth();
    const wd = dt.getUTCDay();
    monthlyCounts[m] += d.count;
    byWeekday[wd] += d.count;
    if (d.count > peakDay.count) {
      peakDay = { date: d.date, count: d.count };
    }
  }

  let peakMonthIdx = 0;
  for (let i = 1; i < 12; i++) {
    if (monthlyCounts[i] > monthlyCounts[peakMonthIdx]) peakMonthIdx = i;
  }

  const streaks = computeStreaks(calendarDays, opts.year);

  // Merge repos
  const repoMap = new Map();
  if (ghResult) {
    const ghRepos = ghResult.user.contributionsCollection.commitContributionsByRepository || [];
    for (const entry of ghRepos) {
      const r = entry.repository;
      if (!r) continue;
      repoMap.set(r.nameWithOwner, {
        name: r.name,
        fullName: r.nameWithOwner,
        commits: entry.contributions?.totalCount || 0,
        language: r.primaryLanguage?.name || null,
        languageColor: r.primaryLanguage?.color || null,
        stars: r.stargazerCount || 0,
        isPrivate: Boolean(r.isPrivate),
      });
    }
  }

  if (localResult) {
    for (const [fullName, stat] of localResult.repoStats.entries()) {
      const topExt = Array.from(stat.extCounts.entries()).sort((a, b) => b[1] - a[1])[0]?.[0];
      const inferredLang = topExt ? EXT_TO_LANG[topExt] : null;
      const existing = repoMap.get(fullName);
      if (existing) {
        existing.commits = Math.max(existing.commits, stat.commits);
        existing.linesAdded = stat.linesAdded;
        if (!existing.language && inferredLang) {
          existing.language = inferredLang.name;
          existing.languageColor = inferredLang.color;
        }
      } else {
        repoMap.set(fullName, {
          name: stat.name,
          fullName,
          commits: stat.commits,
          language: inferredLang?.name || null,
          languageColor: inferredLang?.color || null,
          stars: 0,
          isPrivate: Boolean(ghResult), // not visible in public gh response
          linesAdded: stat.linesAdded,
        });
      }
    }
  }

  let sortedRepos = Array.from(repoMap.values())
    .filter((r) => r.commits > 0)
    .sort((a, b) => b.commits - a.commits);

  if (opts.noPrivateNames) {
    let privateIdx = 1;
    sortedRepos = sortedRepos.map((r) => {
      if (!r.isPrivate) return r;
      const label = `private-repo-${privateIdx++}`;
      return { ...r, name: label, fullName: label };
    });
  }

  const totalAttributedRepoCommits = sortedRepos.reduce((acc, r) => acc + r.commits, 0) || 1;
  const topRepos = sortedRepos.slice(0, 6).map((r) => ({
    ...r,
    share: Number((r.commits / totalAttributedRepoCommits).toFixed(3)),
  }));

  // Languages aggregated by repo commits
  const langMap = new Map();
  for (const r of sortedRepos) {
    if (!r.language) continue;
    const prev = langMap.get(r.language) || {
      name: r.language,
      color: r.languageColor || "#6B665D",
      commits: 0,
    };
    prev.commits += r.commits;
    langMap.set(r.language, prev);
  }
  const totalLangCommits = Array.from(langMap.values()).reduce((a, b) => a + b.commits, 0) || 1;
  const languages = Array.from(langMap.values())
    .sort((a, b) => b.commits - a.commits)
    .slice(0, 6)
    .map((l) => ({
      ...l,
      share: Number((l.commits / totalLangCommits).toFixed(3)),
    }));

  // Hourly rhythm from timestamped commits (converted to local system timezone)
  const byHour = Array(24).fill(0);
  for (const c of allCommitSamples) {
    const dt = new Date(c.date);
    if (!Number.isNaN(dt.getTime())) {
      byHour[dt.getHours()] += 1;
    }
  }

  let peakHour = 14;
  for (let h = 0; h < 24; h++) {
    if (byHour[h] > byHour[peakHour]) peakHour = h;
  }

  let peakWeekdayIdx = 0;
  for (let d = 1; d < 7; d++) {
    if (byWeekday[d] > byWeekday[peakWeekdayIdx]) peakWeekdayIdx = d;
  }

  const totalWeekdayContribs = byWeekday.reduce((a, b) => a + b, 0) || 1;
  const weekendShare = Number(((byWeekday[0] + byWeekday[6]) / totalWeekdayContribs).toFixed(3));

  const linesAdded = allCommitSamples.reduce((a, c) => a + (c.additions || 0), 0);
  const linesDeleted = allCommitSamples.reduce((a, c) => a + (c.deletions || 0), 0);

  const ghCol = ghResult?.user?.contributionsCollection;
  const totals = {
    contributions: ghCol
      ? ghCol.contributionCalendar.totalContributions
      : allCommitSamples.length,
    commits: ghCol
      ? Math.max(ghCol.totalCommitContributions, totalAttributedRepoCommits)
      : allCommitSamples.length,
    pullRequests: ghCol?.totalPullRequestContributions || 0,
    reviews: ghCol?.totalPullRequestReviewContributions || 0,
    issues: ghCol?.totalIssueContributions || 0,
    restrictedContributions: ghCol?.restrictedContributionsCount || 0,
    activeDays: streaks.activeDays,
    totalDaysInPeriod: streaks.totalDaysInPeriod,
    longestStreak: streaks.longestStreak,
    currentStreak: streaks.currentStreak,
    ...(linesAdded > 0 ? { linesAdded, linesDeleted } : {}),
  };

  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Local";
  const rhythm = {
    byHour,
    byWeekday,
    peakHour,
    peakWindowLabel: computePeakWindow(byHour),
    peakWeekday: WEEKDAYS[peakWeekdayIdx],
    weekendShare,
    sampleSize: allCommitSamples.length,
    timezone,
  };

  const commitStyle = analyzeCommitMessages(allCommitSamples);
  const personality = {
    ...deriveHeuristicPersonality({ totals, topRepos, rhythm, year: opts.year }),
    ...(allCommitSamples.length > 0 ? { commitStyle } : {}),
  };

  const localUserName = (() => {
    try {
      return runCmd("git", ["config", "--global", "user.name"]);
    } catch {
      return os.userInfo().username;
    }
  })();

  const wrapped = {
    version: 1,
    generatedAt: new Date().toISOString(),
    year: opts.year,
    source: ghResult && localResult ? "gh+local" : ghResult ? "gh" : "local",
    user: {
      login: ghResult?.user?.login || opts.user || os.userInfo().username,
      name: ghResult?.user?.name || ghResult?.user?.login || localUserName,
      avatarUrl: ghResult?.user?.avatarUrl || undefined,
      profileUrl: ghResult?.user?.url || undefined,
    },
    totals,
    calendar: {
      days: calendarDays,
      peakDay,
      peakMonth: {
        month: MONTH_NAMES[peakMonthIdx],
        monthIndex: peakMonthIdx,
        count: monthlyCounts[peakMonthIdx],
      },
      monthlyTotals: MONTH_SHORT.map((month, idx) => ({
        month,
        count: monthlyCounts[idx],
      })),
    },
    topRepos,
    languages,
    rhythm,
    personality,
  };

  const outPath = path.resolve(opts.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${JSON.stringify(wrapped, null, 2)}\n`, "utf8");

  console.log(`\nWrote Git Wrapped (${opts.year}) for @${wrapped.user.login} -> ${outPath}`);
  console.log(
    `  Contributions: ${totals.contributions.toLocaleString()} | Active days: ${totals.activeDays}/${totals.totalDaysInPeriod} | Longest streak: ${totals.longestStreak.days}d`
  );
  if (topRepos[0]) {
    console.log(
      `  Top repo: ${topRepos[0].fullName} (${topRepos[0].commits.toLocaleString()} commits)`
    );
  }
  console.log(
    `  Peak rhythm: ${rhythm.peakWeekday}s, ${rhythm.peakWindowLabel} (${rhythm.sampleSize} timestamped commits)`
  );
}

main();
