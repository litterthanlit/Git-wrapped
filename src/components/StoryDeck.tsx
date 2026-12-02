"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CountUp } from "@/components/CountUp";
import { LocalSkillSheet } from "@/components/LocalSkillSheet";
import { SculptureCanvas } from "@/components/SculptureCanvas";
import { DEMO_WRAPPED } from "@/lib/demo-data";
import {
  buildTextRecap,
  formatCompact,
  formatNumber,
  formatPercent,
} from "@/lib/format";
import { renderFullPosterToCanvas, type FieldKind } from "@/lib/poster-engine";
import type { CardFormat, LittTheme, WrappedData } from "@/lib/types";

interface PlateStat {
  value: string;
  label: string;
  accent?: boolean;
}

interface PlateSpec {
  id: string;
  label: string;
  field: FieldKind;
  fieldLabel: string;
  topLeft: string;
  line: string;
  headline: string;
  countUpValue?: number;
  stats: PlateStat[];
}

const REEL_DURATION_MS = 6400;

interface StoryDeckProps {
  initialData: WrappedData;
  localArchive: WrappedData | null;
}

export function StoryDeck({ initialData, localArchive }: StoryDeckProps) {
  const [data, setData] = useState<WrappedData>(initialData);
  const [index, setIndex] = useState(0);
  const [theme, setTheme] = useState<LittTheme>("dark");
  const [playing, setPlaying] = useState(false);
  const [hoverReadout, setHoverReadout] = useState<string | null>(null);
  const [cardFormat, setCardFormat] = useState<CardFormat>("portrait");
  const [downloaded, setDownloaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [skillSheetOpen, setSkillSheetOpen] = useState(false);

  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const exportCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const plates: PlateSpec[] = useMemo(() => {
    const topRepo = data.topRepos[0];
    const topLang = data.languages[0];
    const activePct = Math.round(
      (data.totals.activeDays / Math.max(1, data.totals.totalDaysInPeriod)) * 100
    );
    const months = data.calendar.monthlyTotals;
    const avgMonth = Math.round(
      months.reduce((s, m) => s + m.count, 0) / Math.max(1, months.length)
    );
    const sortedMonths = [...months].sort((a, b) => b.count - a.count);
    const runnerUpMonth = sortedMonths[1];
    const bins2h: number[] = [];
    for (let h = 0; h < 24; h += 2) {
      bins2h.push((data.rhythm.byHour[h] || 0) + (data.rhythm.byHour[h + 1] || 0));
    }
    const peak2hCount = Math.max(0, ...bins2h);

    return [
      {
        id: "cover",
        label: "Overview",
        field: "horizon",
        fieldLabel: `Monthly shipping tide for ${data.year}`,
        topLeft: `@${data.user.login} · ${data.year}`,
        headline: `${data.year} in Code`,
        line: `${formatNumber(data.totals.contributions)} contributions across ${data.totals.activeDays} active days — building into an unbroken ${data.totals.longestStreak.days}-day finish.`,
        stats: [
          { value: formatNumber(data.totals.contributions), label: "Total shipped" },
          { value: `${data.totals.longestStreak.days} days`, label: "Active streak", accent: true },
          { value: formatNumber(data.totals.pullRequests), label: "Pull requests" },
        ],
      },
      {
        id: "momentum",
        label: "Streak",
        field: "streak",
        fieldLabel: `Chronological year calendar showing ${data.totals.activeDays} active days and ${data.totals.longestStreak.days}-day streak`,
        topLeft: "Consistency",
        headline: formatNumber(data.totals.contributions),
        countUpValue: data.totals.contributions,
        line: `Shipped on ${activePct}% of days this year — locked into a ${data.totals.longestStreak.days}-day streak without missing once.`,
        stats: [
          {
            value: `${data.totals.activeDays} / ${data.totals.totalDaysInPeriod}`,
            label: "Active days",
          },
          {
            value: `${data.totals.longestStreak.days} days`,
            label: "Longest streak",
            accent: true,
          },
          {
            value: formatNumber(data.calendar.peakDay.count),
            label: `Peak day (${data.calendar.peakDay.date.slice(5)})`,
          },
        ],
      },
      {
        id: "cadence",
        label: "Peak",
        field: "months",
        fieldLabel: `Twelve monthly pillars peaking in ${data.calendar.peakMonth.month}`,
        topLeft: "Monthly momentum",
        headline: data.calendar.peakMonth.month,
        line: `${formatNumber(data.calendar.peakMonth.count)} contributions in ${data.calendar.peakMonth.month} alone — more than ${Math.max(1, Math.round(data.calendar.peakMonth.count / Math.max(1, avgMonth)))}× your monthly average.`,
        stats: [
          {
            value: formatNumber(data.calendar.peakMonth.count),
            label: `${data.calendar.peakMonth.month} peak`,
            accent: true,
          },
          {
            value: runnerUpMonth ? formatNumber(runnerUpMonth.count) : "—",
            label: runnerUpMonth ? `Runner-up (${runnerUpMonth.month.slice(0, 3)})` : "Runner-up",
          },
          {
            value: formatNumber(avgMonth),
            label: "Monthly avg",
          },
        ],
      },
      {
        id: "repos",
        label: "Home",
        field: "repos",
        fieldLabel: `Top five repositories and language breakdown led by ${topRepo?.name ?? "your top repo"}`,
        topLeft: "Top repositories",
        headline: topRepo ? topRepo.name : `@${data.user.login}`,
        line: topRepo
          ? `Five repositories carried the year, with ${topRepo.name} accounting for ${formatPercent(topRepo.share)} of attributed commits.`
          : "Where your commits concentrated across the year.",
        stats: [
          {
            value: topRepo ? formatNumber(topRepo.commits) : "—",
            label: "Top commits",
            accent: true,
          },
          {
            value: topLang ? formatPercent(topLang.share) : "—",
            label: topLang ? topLang.name : "Primary stack",
          },
          {
            value: data.totals.linesAdded ? `+${formatCompact(data.totals.linesAdded)}` : formatNumber(data.totals.commits),
            label: data.totals.linesAdded ? "Lines added" : "Public commits",
          },
        ],
      },
      {
        id: "clock",
        label: "Rhythm",
        field: "hours",
        fieldLabel: `24-hour shipping rhythm peaking ${data.rhythm.peakWindowLabel}`,
        topLeft: `Shipping clock · ${data.rhythm.timezone}`,
        headline:
          data.rhythm.sampleSize > 0
            ? data.rhythm.peakWindowLabel.replace(" – ", "–")
            : data.rhythm.peakWeekday,
        line:
          data.rhythm.sampleSize > 0
            ? `Your sharpest output landed as afternoon turned to evening, peaking on ${data.rhythm.peakWeekday}s.`
            : `${data.rhythm.peakWeekday}s carried your strongest shipping rhythm across the year.`,
        stats: [
          {
            value: peak2hCount > 0 ? `${formatNumber(peak2hCount)} commits` : data.rhythm.peakWeekday,
            label: "Peak 2h block",
            accent: true,
          },
          {
            value: `${data.rhythm.peakWeekday}s`,
            label: "Strongest day",
          },
          {
            value: formatPercent(data.rhythm.weekendShare),
            label: "Weekend share",
          },
        ],
      },
      {
        id: "poster",
        label: "Poster",
        field: "horizon",
        fieldLabel: `Printable 2026 summary poster for @${data.user.login}`,
        topLeft: `@${data.user.login} · Git Wrapped ${data.year}`,
        headline: data.personality.archetype,
        line: data.personality.tagline,
        stats: [
          { value: formatNumber(data.totals.contributions), label: "Shipped" },
          { value: `${data.totals.longestStreak.days}d`, label: "Streak", accent: true },
          { value: topRepo ? topRepo.name : "—", label: "Top repo" },
          { value: formatNumber(data.totals.pullRequests), label: "PRs" },
        ],
      },
    ];
  }, [data]);

  const stopReel = useCallback(() => setPlaying(false), []);

  const goTo = useCallback(
    (nextIdx: number) => {
      setPlaying(false);
      setHoverReadout(null);
      setIndex(Math.max(0, Math.min(plates.length - 1, nextIdx)));
    },
    [plates.length]
  );

  const goNext = useCallback(() => {
    setPlaying(false);
    setHoverReadout(null);
    setIndex((i) => Math.min(plates.length - 1, i + 1));
  }, [plates.length]);

  const goPrev = useCallback(() => {
    setPlaying(false);
    setHoverReadout(null);
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  const startReel = useCallback(() => {
    setHoverReadout(null);
    if (index >= plates.length - 1) setIndex(0);
    setPlaying(true);
  }, [index, plates.length]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!playing || skillSheetOpen) return;
    const timer = window.setTimeout(() => {
      if (index < plates.length - 1) {
        setIndex((i) => Math.min(plates.length - 1, i + 1));
      } else {
        setPlaying(false);
      }
    }, REEL_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [playing, index, plates.length, skillSheetOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (skillSheetOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === " " && target?.tagName !== "BUTTON") {
        e.preventDefault();
        goNext();
      } else if (e.key === "Home") {
        e.preventDefault();
        goTo(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goTo(plates.length - 1);
      } else if (e.key >= "1" && e.key <= String(plates.length)) {
        goTo(Number(e.key) - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev, goTo, plates.length, skillSheetOpen]);

  const handleDownloadPoster = () => {
    const canvas = exportCanvasRef.current;
    if (!canvas) return;
    renderFullPosterToCanvas(canvas, data, theme, cardFormat);
    const a = document.createElement("a");
    a.download = `git-wrapped-${data.year}-${data.user.login}-${theme}-${cardFormat}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2200);
  };

  const handleCopyRecap = async () => {
    try {
      await navigator.clipboard.writeText(buildTextRecap(data));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (playing) stopReel();
    if (e.pointerType === "mouse") return;
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (!swipeStartRef.current) return;
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const plate = plates[index];
  const isFinal = index === plates.length - 1;

  return (
    <div className="min-h-dvh flex flex-col items-center justify-between px-4 sm:px-6 py-4 sm:py-5">
      {/* Minimal Top Bar */}
      <header className="w-full max-w-[560px] flex items-center justify-between gap-3">
        <button
          id="btn-brand-home"
          type="button"
          onClick={() => goTo(0)}
          className="inline-flex items-baseline gap-2 text-left cursor-pointer"
        >
          <span className="text-sm font-medium tracking-[-0.02em] text-[var(--fg)]">
            Git Wrapped
          </span>
          <span className="font-tabular text-xs text-[var(--fg-muted)]">
            {data.year}
          </span>
        </button>

        <div className="flex items-center gap-1.5">
          <button
            id="btn-theme-toggle"
            type="button"
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            className="rounded-[4px] border border-[var(--line)] bg-[var(--surface-1)] px-2.5 py-1 font-tabular text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer"
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>

          <button
            id="btn-reel-toggle"
            type="button"
            onClick={() => (playing ? stopReel() : startReel())}
            aria-pressed={playing}
            className="rounded-[4px] border border-[var(--line)] bg-[var(--surface-1)] px-2.5 py-1 font-tabular text-xs text-[var(--fg)] hover:border-[var(--line-strong)] transition-colors cursor-pointer"
          >
            {playing ? "Pause" : "Play"}
          </button>

          <button
            id="btn-local-skill"
            type="button"
            onClick={() => {
              stopReel();
              setSkillSheetOpen(true);
            }}
            className="rounded-[4px] border border-[var(--line)] bg-[var(--surface-1)] px-2.5 py-1 font-tabular text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer"
          >
            Skill
          </button>
        </div>
      </header>

      {/* Single Calm Poster Surface */}
      <main className="w-full max-w-[560px] my-auto py-3 flex flex-col">
        {/* 6-segment quiet rail */}
        <nav
          aria-label="Story chapters"
          className="grid grid-cols-6 gap-1.5 mb-2.5"
        >
          {plates.map((p, i) => {
            const isPast = i < index;
            const isCurrent = i === index;
            return (
              <button
                key={p.id}
                id={`chapter-step-${i + 1}`}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`0${i + 1} ${p.label}`}
                aria-current={isCurrent ? "step" : undefined}
                className="py-1.5 -my-1 cursor-pointer"
              >
                <span className="block h-[2px] w-full rounded-full bg-[var(--line)] overflow-hidden">
                  <span
                    key={isCurrent && playing ? `reel-${i}` : `step-${i}`}
                    className={`block h-full w-full origin-left ${
                      isCurrent && playing
                        ? "anim-reel-fill"
                        : "transition-transform duration-300"
                    }`}
                    style={{
                      backgroundColor: isCurrent
                        ? "var(--accent)"
                        : "var(--fg)",
                      transform:
                        isCurrent && playing
                          ? undefined
                          : isPast || isCurrent
                            ? "scaleX(1)"
                            : "scaleX(0)",
                      opacity: isCurrent ? 1 : isPast ? 0.4 : 0,
                    }}
                  />
                </span>
              </button>
            );
          })}
        </nav>

        {/* THE POSTER — clear data centerpiece + generous readable copy + quiet stat ledger */}
        <section
          aria-roledescription="slide"
          aria-label={`0${index + 1} of 0${plates.length}: ${plate.label}`}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onWheel={playing ? stopReel : undefined}
          className="relative overflow-hidden rounded-[8px] border border-[var(--line)] bg-[var(--surface-1)] text-[var(--fg)] min-h-[550px] sm:min-h-0 sm:aspect-[4/5] w-full flex flex-col justify-between p-5 sm:p-7 transition-colors duration-250"
          style={{ boxShadow: "var(--poster-shadow)" }}
        >
          {/* Single quiet top line */}
          <div
            key={`head-${plate.id}`}
            className="flex items-baseline justify-between gap-4 anim-arrive"
          >
            <span className="font-tabular text-xs font-medium text-[var(--fg-muted)] truncate">
              {plate.topLeft}
            </span>
            <span
              className={`font-tabular text-xs shrink-0 transition-colors ${
                hoverReadout ? "text-[var(--fg)] font-medium" : "text-[var(--fg-subtle)]"
              }`}
            >
              {hoverReadout ?? `0${index + 1} / 0${plates.length}`}
            </span>
          </div>

          {/* Centerpiece: Living 12x8 block visualization */}
          <div className="flex-1 my-4 sm:my-5 min-h-[210px] flex items-center justify-center">
            <SculptureCanvas
              key={`field-${plate.id}-${data.user.login}`}
              kind={plate.field}
              data={data}
              theme={theme}
              ariaLabel={plate.fieldLabel}
              onHoverChange={setHoverReadout}
            />
          </div>

          {/* Readable Headline + Generous Description + Scannable Metric Strip */}
          <div key={`foot-${plate.id}`} className="pt-1">
            <h1
              className="font-display text-[var(--fg)] anim-arrive break-words"
              style={{
                fontSize:
                  plate.headline.length > 14
                    ? "clamp(1.85rem, 5.4vw, 2.75rem)"
                    : "clamp(2.3rem, 6.8vw, 3.35rem)",
              }}
            >
              {plate.countUpValue !== undefined ? (
                <CountUp value={plate.countUpValue} durationMs={740} />
              ) : (
                plate.headline
              )}
            </h1>

            <p className="mt-2.5 text-[15px] sm:text-[16.5px] leading-[1.45] tracking-[-0.012em] text-[var(--fg-muted)] max-w-[42ch] anim-arrive-delay">
              {plate.line}
            </p>

            <dl
              className={`mt-4 pt-3.5 border-t border-[var(--line)] grid gap-3 anim-arrive-delay ${
                plate.stats.length === 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"
              }`}
            >
              {plate.stats.map((st) => (
                <div key={st.label} className="min-w-0">
                  <dt className="font-tabular text-[11px] text-[var(--fg-subtle)] truncate">
                    {st.label}
                  </dt>
                  <dd
                    className={`mt-0.5 font-tabular text-[14px] sm:text-[15.5px] font-semibold tracking-[-0.02em] truncate ${
                      st.accent ? "text-[var(--accent)]" : "text-[var(--fg)]"
                    }`}
                  >
                    {st.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="sr-only" aria-live="polite">
          0{index + 1} of 0{plates.length}: {plate.label} — {plate.headline}
        </div>
      </main>

      {/* Quiet Bottom Strip */}
      <footer className="w-full max-w-[560px] flex flex-wrap items-center justify-between gap-2 pt-1">
        <button
          id="btn-prev-slide"
          type="button"
          onClick={goPrev}
          disabled={index === 0}
          className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--line)] bg-[var(--surface-1)] px-3 py-1.5 font-tabular text-xs text-[var(--fg)] hover:border-[var(--line-strong)] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
        >
          <span aria-hidden="true">&larr;</span>
          <span>Prev</span>
        </button>

        {isFinal ? (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              id="btn-format-toggle"
              type="button"
              onClick={() =>
                setCardFormat((f) => (f === "portrait" ? "landscape" : "portrait"))
              }
              className="rounded-[4px] border border-[var(--line)] bg-[var(--surface-1)] px-2.5 py-1.5 font-tabular text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
            >
              {cardFormat === "portrait" ? "4:5" : "16:9"}
            </button>
            <button
              id="btn-download-png"
              type="button"
              onClick={handleDownloadPoster}
              className="rounded-[4px] bg-[var(--accent)] text-[var(--accent-fg)] px-3.5 py-1.5 font-tabular text-xs font-medium hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
            >
              {downloaded ? "Saved PNG" : "Download PNG"}
            </button>
            <button
              id="btn-copy-recap"
              type="button"
              onClick={handleCopyRecap}
              className="rounded-[4px] border border-[var(--line)] bg-[var(--surface-1)] px-3 py-1.5 font-tabular text-xs text-[var(--fg)] hover:border-[var(--line-strong)] cursor-pointer"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        ) : (
          <span className="font-tabular text-xs text-[var(--fg-subtle)]">
            {plate.label}
          </span>
        )}

        {isFinal ? (
          <button
            id="btn-restart-slide"
            type="button"
            onClick={() => goTo(0)}
            className="rounded-[4px] border border-[var(--line)] bg-[var(--surface-1)] px-3 py-1.5 font-tabular text-xs text-[var(--fg)] hover:border-[var(--line-strong)] cursor-pointer"
          >
            Replay
          </button>
        ) : (
          <button
            id="btn-next-slide"
            type="button"
            onClick={goNext}
            className="inline-flex items-center gap-1.5 rounded-[4px] bg-[var(--fg)] text-[var(--canvas)] px-3.5 py-1.5 font-tabular text-xs font-medium hover:opacity-90 cursor-pointer"
          >
            <span>Next</span>
            <span aria-hidden="true">&rarr;</span>
          </button>
        )}
      </footer>

      <canvas ref={exportCanvasRef} className="sr-only" aria-hidden="true" />

      <LocalSkillSheet
        open={skillSheetOpen}
        onClose={() => setSkillSheetOpen(false)}
        hasLocalArchive={Boolean(localArchive)}
        isShowingDemo={data.source === "demo"}
        onLoadData={(loaded) => {
          setPlaying(false);
          setData(loaded);
          setIndex(0);
        }}
        onSwitchSource={(useDemo) => {
          setPlaying(false);
          setData(useDemo ? DEMO_WRAPPED : (localArchive ?? DEMO_WRAPPED));
          setIndex(0);
        }}
      />
    </div>
  );
}
