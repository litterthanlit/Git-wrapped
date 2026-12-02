# Git Wrapped

A **local-first GitHub Wrapped** — interactive 6-plate Dark/Light story slides and downloadable 2× PNG share posters generated directly on your machine.

No OAuth apps. No third-party servers reading your private repositories. Run the bundled Agent Skill (or the zero-dependency collector & HTML renderer scripts) locally with your own `gh` CLI and/or local git clones.

## What's inside

- **Portable Agent Skill** ([`skills/git-wrapped/SKILL.md`](skills/git-wrapped/SKILL.md)) — Works with coding agents that support skills (Claude Code, Cursor, Codex, Antigravity) to collect your real stats, craft a grounded Shipper Archetype, and render your interactive Wrapped.
- **Zero-dependency Collector** ([`skills/git-wrapped/scripts/collect.mjs`](skills/git-wrapped/scripts/collect.mjs)) — Combines GitHub GraphQL contributions via `gh` CLI with optional local git repository scanning (`--repos`) for private repos, hourly shipping clocks, and commit style.
- **Zero-dependency Standalone HTML Renderer** ([`skills/git-wrapped/scripts/render.mjs`](skills/git-wrapped/scripts/render.mjs)) — Turns any `wrapped.json` into a single self-contained interactive 6-plate HTML poster with offline 2× Canvas PNG export (`4:5` Portrait and `16:9` Wide).
- **Next.js App** — Six calm, data-grounded chapters (Overview, Consistency & Streak, Monthly Momentum, Top Repos & Stack, Shipping Clock, and Printable Poster) in **Dark** and **Light** editions.

## Quick start

```bash
# Option A: Next.js app
npm install
npm run collect -- --year 2026
npm run dev

# Option B: Standalone HTML (zero dependencies, no Next.js needed)
node skills/git-wrapped/scripts/collect.mjs --year 2026 --out public/wrapped.json
node skills/git-wrapped/scripts/render.mjs --in public/wrapped.json --out git-wrapped-2026.html
```

### Collector options

```bash
# Include local git clones (enriches private repos, hourly rhythm, and line counts)
node skills/git-wrapped/scripts/collect.mjs --year 2026 --repos ~/code,~/work

# Privacy mode: redact private repository names before sharing screenshots
node skills/git-wrapped/scripts/collect.mjs --year 2026 --no-private-names

# 100% offline mode: skip GitHub API and scan local git repositories only
node skills/git-wrapped/scripts/collect.mjs --year 2026 --local-only --repos ~/code
```

`public/wrapped.json` is gitignored by default so your personal data is never accidentally committed.

## Using as an Agent Skill

Point your agent to `skills/git-wrapped/SKILL.md` (or copy `skills/git-wrapped/` into your agent's skills directory) and ask:

> "Generate my 2026 Git Wrapped"

The agent will run the local collector, craft your personalized Shipper Archetype from your real stats, and generate your interactive 6-plate Wrapped poster.
