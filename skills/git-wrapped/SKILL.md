---
name: git-wrapped
description: Generate a local, private GitHub Wrapped (Spotify Wrapped style) from your own GitHub activity and local git repositories, complete with interactive 6-plate Dark/Light data story slides and a downloadable 2x PNG share poster.
---

# Git Wrapped

Generate a private, local-first year-in-review of how you shipped code — without granting any third-party website OAuth access to your GitHub account or private repositories.

All data collection and rendering happen locally using your existing `gh` CLI authentication and/or local git clones.

## When to use

Use this skill when the user asks to:
- Generate their GitHub Wrapped / Git Wrapped / coding year in review
- Summarize how they shipped code over a year (commits, streaks, most committed repo, coding hours, PRs, languages)
- Create a shareable coding Wrapped poster locally

## Workflow

### Step 1: Gather options from the user (if not already stated)

Ask briefly only if unclear:
- **Year**: Default to the current year (`new Date().getFullYear()`).
- **Local repo directories** (optional): Ask if they want to include local git clones (e.g. `~/code` or `~/projects`) for richer private repo breakdown, hourly shipping rhythm, and lines added/deleted.
- **Privacy mode** (optional): If they plan to share screenshots publicly, pass `--no-private-names` to redact private repository names to `private-repo-1`, `private-repo-2`, etc.

### Step 2: Run the local collector script

Run the zero-dependency Node.js collector script bundled inside this skill's directory (`scripts/collect.mjs` relative to this `SKILL.md`):

```bash
node <path-to-this-skill>/scripts/collect.mjs \
  --year 2026 \
  --out wrapped.json
```

Useful flags:
- `--year <YYYY>` — Target calendar year (default: current year)
- `--user <login>` — GitHub username (default: currently authenticated `gh` user)
- `--repos <dir1,dir2>` — Comma-separated local directories to scan for `.git` repositories (up to depth 3)
- `--local-only` — Skip GitHub API completely and build Wrapped purely from local git repos (100% offline)
- `--no-private-names` — Anonymize private repository names in the output JSON
- `--out <path>` — Output JSON path (default: `public/wrapped.json`)

Verify that the command exited cleanly and wrote valid JSON.

### Step 3: Craft the personal Shipper Archetype & editorial lines

Read the generated `wrapped.json`. The collector populates default heuristic values under `personality`, which you should refine into something sharp, specific, and grounded in the user's real numbers:

Update `personality` in `wrapped.json`:
- `archetype`: A crisp 2–4 word title (e.g., `"The Unbroken Builder"`, `"The Quiet Relentless"`, `"The PR Machine"`, `"The Deep Specialist"`). Avoid clichés or generic hype.
- `tagline`: One concise, memorable sentence (under 14 words) capturing how they shipped this year.
- `summary`: Two honest, grounded sentences referencing their actual standout stats (e.g., top repo, streak, peak shipping window, or PR cadence). Never invent stats not present in the JSON.

Keep all other fields intact.

### Step 4: Render the interactive 6-plate Wrapped

Choose whichever viewing mode fits the user's environment:

1. **Standalone zero-dependency HTML poster (works anywhere, no Next.js required)**:
   ```bash
   node <path-to-this-skill>/scripts/render.mjs \
     --in wrapped.json \
     --out git-wrapped-2026.html
   ```
   Open the resulting `.html` file in a browser (or present it as an HTML artifact) to step through all 6 interactive plates across 4 collector editions (`Cobalt`, `Electric`, `Ember`, `Paper`) and download a 2× PNG poster (`9:16` Mobile Story, `4:5` Portrait, or `16:9` Wide).

2. **Full Next.js viewer (when inside the `Git-wrapped` repository)**:
   ```bash
   npm install # if node_modules is missing
   npm run dev
   ```
   Open the local viewer to step through the 6 plates and export PNG posters.

## Privacy guarantees

- No credentials, tokens, or source code are ever sent to external services.
- `public/wrapped.json` is listed in `.gitignore` so personal stats are never accidentally committed.
- Users can re-run with `--no-private-names` at any time before rendering or exporting their share card.
