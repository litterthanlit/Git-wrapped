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
import {
  MOOD_SURFACES,
  renderFullPosterToCanvas,
  type FieldKind,
} from "@/lib/poster-engine";
import type {
  CardFormat,
  PosterEdition,
  PosterMood,
  WrappedData,
} from "@/lib/types";

interface PlateStat {
  value: string;
  label: string;
  accent?: boolean;
}

interface PlateSpec {
  id: string;
  label: string;
  mood: PosterMood;
  field: FieldKind;
  fieldLabel: string;
  topLeft: string;
  line: string;
  headline: string;
  countUpValue?: number;
  stats: PlateStat[];
}

const EDITIONS: Array<{ id: PosterEdition; label: string; dot: string }> = [
  { id: "cobalt", label: "Cobalt", dot: "#38BDF8" },
  { id: "electric", label: "Electric", dot: "#0957FD" },
  { id: "ember", label: "Ember", dot: "#FF5A1F" },
  { id: "paper", label: "Paper", dot: "#F5F2EB" },
];

const REEL_DURATION_MS = 6400;

interface StoryDeckProps {
  initialData: WrappedData;
  localArchive: WrappedData | null;
}

export function StoryDeck({ initialData, localArchive }: StoryDeckProps) {
  const [data, setData] = useState<WrappedData>(initialData);
  const [index, setIndex] = useState(0);
  const [edition, setEdition] = useState<PosterEdition>("cobalt");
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
    const peakHourVal = Math.max(0, ...(data.rhythm.byHour || [0]));

    return [
      {
        id: "cover",
        label: "Overview",
        mood: "cobalt",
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
        mood: "ember",
        field: "streak",
        fieldLabel: `Chronological year thermal matrix showing ${data.totals.activeDays} active days and ${data.totals.longestStreak.days}-day streak`,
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
        mood: "electric",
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
            label: runnerUpMonth
              ? `Runner-up (${runnerUpMonth.month.slice(0, 3)})`
              : "Runner-up",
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
        mood: "paper",
        field: "repos",
        fieldLabel: `Top five color-coded repositories and language stack led by ${topRepo?.name ?? "your top repo"}`,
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
            value: data.totals.linesAdded
              ? `+${formatCompact(data.totals.linesAdded)}`
              : formatNumber(data.totals.commits),
            label: data.totals.linesAdded ? "Lines added" : "Public commits",
          },
        ],
      },
      {
        id: "clock",
        label: "Rhythm",
        mood: "dusk",
        field: "hours",
        fieldLabel: `Horizontal 24-hour timeline tracks peaking ${data.rhythm.peakWindowLabel}`,
        topLeft: `Shipping clock · ${data.rhythm.timezone}`,
        headline:
          data.rhythm.sampleSize > 0
            ? data.rhythm.peakWindowLabel.replace(" – ", "–")
            : data.rhythm.peakWeekday,
        line:
          data.rhythm.sampleSize > 0
            ? `Your sharpest output landed ${
                data.rhythm.peakHour >= 5 && data.rhythm.peakHour < 12
                  ? "in the morning block"
                  : data.rhythm.peakHour >= 12 && data.rhythm.peakHour < 17
                    ? "through the midday push"
                    : data.rhythm.peakHour >= 17 && data.rhythm.peakHour < 22
                      ? "as afternoon turned to evening"
                      : "after dark in late-night sprints"
              }, peaking on ${data.rhythm.peakWeekday}s.`
            : `${data.rhythm.peakWeekday}s carried your strongest shipping rhythm across the year.`,
        stats: [
          {
            value: peakHourVal > 0 ? `${formatNumber(peakHourVal)} / hr` : data.rhythm.peakWeekday,
            label: "Peak hour",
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
        mood: edition,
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
  }, [data, edition]);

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

  const plate = plates[index];
  const isFinal = index === plates.length - 1;
  const activeMood: PosterMood = isFinal ? edition : plate.mood;
  const surf = MOOD_SURFACES[activeMood];

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", surf.isLight ? "light" : "dark");
  }, [surf.isLight]);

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
    renderFullPosterToCanvas(canvas, data, edition, cardFormat);
    const a = document.createElement("a");
    a.download = `git-wrapped-${data.year}-${data.user.login}-${edition}-${cardFormat}.png`;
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

  const isStory = isFinal && cardFormat === "story";
  const isWide = isFinal && cardFormat === "landscape";
  const shellWidth = isWide ? "max-w-[920px]" : "max-w-[560px]";

  return (
    <div
      className="min-h-dvh flex flex-col items-center justify-between px-4 sm:px-6 py-4 sm:py-5 transition-colors duration-500"
      style={{
        backgroundColor: surf.pageBg,
        backgroundImage: surf.pageGlow,
        color: surf.fg,
      }}
    >
      {/* Minimal Top Bar */}
      <header
        className={`w-full ${shellWidth} flex items-center justify-between gap-3 transition-[max-width] duration-400`}
      >
        <button
          id="btn-brand-home"
          type="button"
          onClick={() => goTo(0)}
          className="inline-flex items-baseline gap-2 text-left cursor-pointer"
        >
          <span
            className="text-sm font-semibold tracking-[-0.025em]"
            style={{ color: surf.fg }}
          >
            Git Wrapped
          </span>
          <span className="font-tabular text-xs font-medium" style={{ color: surf.subtle }}>
            {data.year}
          </span>
        </button>

        <div className="flex items-center gap-1.5">
          {isFinal && (
            <div
              role="group"
              aria-label="Poster colorway"
              className="inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-1 mr-0.5"
              style={{
                backgroundColor: surf.chromeBg,
                borderColor: surf.chromeBorder,
              }}
            >
              {EDITIONS.map((ed) => {
                const active = edition === ed.id;
                return (
                  <button
                    key={ed.id}
                    id={`btn-edition-${ed.id}`}
                    type="button"
                    title={`${ed.label} edition`}
                    aria-label={`${ed.label} edition`}
                    aria-pressed={active}
                    onClick={() => setEdition(ed.id)}
                    className="w-3.5 h-3.5 rounded-full transition-transform cursor-pointer"
                    style={{
                      backgroundColor: ed.dot,
                      transform: active ? "scale(1.18)" : "scale(0.92)",
                      boxShadow: active
                        ? `0 0 0 2px ${surf.pageBg}, 0 0 0 3.5px ${surf.fg}`
                        : "inset 0 0 0 1px rgba(0,0,0,0.25)",
                    }}
                  />
                );
              })}
            </div>
          )}

          <button
            id="btn-reel-toggle"
            type="button"
            onClick={() => (playing ? stopReel() : startReel())}
            aria-pressed={playing}
            className="rounded-[6px] border px-2.5 py-1 text-xs font-medium transition-opacity hover:opacity-85 cursor-pointer"
            style={{
              backgroundColor: surf.chromeBg,
              borderColor: surf.chromeBorder,
              color: surf.chromeText,
            }}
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
            className="rounded-[6px] border px-2.5 py-1 text-xs font-medium transition-opacity hover:opacity-85 cursor-pointer"
            style={{
              backgroundColor: surf.chromeBg,
              borderColor: surf.chromeBorder,
              color: surf.subtle,
            }}
          >
            Skill
          </button>
        </div>
      </header>

      {/* Single Collectible Poster Surface */}
      <main
        className={`w-full ${shellWidth} my-auto py-3 flex flex-col transition-[max-width] duration-400`}
      >
        {/* 6-segment atmospheric rail */}
        <nav
          aria-label="Story chapters"
          className={`grid grid-cols-6 gap-1.5 mb-2.5 w-full mx-auto transition-[max-width] duration-400 ${
            isStory ? "max-w-[395px]" : ""
          }`}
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
                <span
                  className="block h-[2px] w-full rounded-full overflow-hidden"
                  style={{ backgroundColor: surf.chromeBorder }}
                >
                  <span
                    key={isCurrent && playing ? `reel-${i}` : `step-${i}`}
                    className={`block h-full w-full origin-left ${
                      isCurrent && playing
                        ? "anim-reel-fill"
                        : "transition-transform duration-300"
                    }`}
                    style={{
                      backgroundColor: isCurrent ? surf.accentText : surf.fg,
                      transform:
                        isCurrent && playing
                          ? undefined
                          : isPast || isCurrent
                            ? "scaleX(1)"
                            : "scaleX(0)",
                      opacity: isCurrent ? 1 : isPast ? 0.45 : 0,
                    }}
                  />
                </span>
              </button>
            );
          })}
        </nav>

        {/* THE POSTER — supports live 9:16 Mobile, 4:5 Portrait, and 16:9 Widescreen on Plate 6 */}
        <section
          aria-roledescription="slide"
          aria-label={`0${index + 1} of 0${plates.length}: ${plate.label}`}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onWheel={playing ? stopReel : undefined}
          className={`relative overflow-hidden rounded-[12px] border w-full mx-auto flex flex-col justify-between transition-all duration-500 ${
            isWide
              ? "min-h-[420px] sm:min-h-0 sm:aspect-[16/9] p-5 sm:p-7"
              : isStory
                ? "max-w-[395px] aspect-[9/16] p-5 sm:p-6"
                : "min-h-[550px] sm:min-h-0 sm:aspect-[4/5] p-5 sm:p-7"
          }`}
          style={{
            backgroundColor: surf.posterBg,
            backgroundImage: surf.posterGrad,
            borderColor: surf.posterBorder,
            color: surf.fg,
            boxShadow: surf.shadow,
          }}
        >
          {/* Top header */}
          <div
            key={`head-${plate.id}`}
            className="flex items-baseline justify-between gap-4 anim-arrive"
          >
            <span
              className="font-tabular text-xs font-medium tracking-[-0.01em] truncate"
              style={{ color: surf.muted }}
            >
              {plate.topLeft}
            </span>
            <span
              className="font-tabular text-xs shrink-0 transition-colors"
              style={{
                color: hoverReadout ? surf.fg : surf.subtle,
                fontWeight: hoverReadout ? 600 : 500,
              }}
            >
              {hoverReadout ?? `0${index + 1} / 0${plates.length}`}
            </span>
          </div>

          {isWide ? (
            /* True 16:9 Widescreen 2-column editorial layout */
            <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 items-center my-3 min-h-0">
              <div
                key={`foot-wide-${plate.id}`}
                className="md:col-span-5 flex flex-col justify-end h-full pb-1"
              >
                <h1
                  className="font-display anim-arrive break-words"
                  style={{
                    color: surf.fg,
                    fontSize: "clamp(2rem, 3.8vw, 3rem)",
                  }}
                >
                  {plate.headline}
                </h1>
                <p
                  className="mt-3 text-[15px] sm:text-[16px] leading-[1.45] tracking-[-0.015em] anim-arrive-delay"
                  style={{ color: surf.muted }}
                >
                  {plate.line}
                </p>
                <dl
                  className="mt-5 pt-4 border-t grid grid-cols-2 gap-x-4 gap-y-3 anim-arrive-delay"
                  style={{ borderColor: surf.posterBorder }}
                >
                  {plate.stats.map((st) => (
                    <div key={st.label} className="min-w-0">
                      <dt
                        className="text-[11px] font-medium truncate"
                        style={{ color: surf.subtle }}
                      >
                        {st.label}
                      </dt>
                      <dd
                        className="mt-0.5 font-tabular text-[15px] font-semibold tracking-[-0.02em] truncate"
                        style={{ color: st.accent ? surf.accentText : surf.fg }}
                      >
                        {st.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="md:col-span-7 h-full min-h-[240px] flex items-center justify-center">
                <SculptureCanvas
                  key={`field-wide-${plate.id}-${activeMood}-${data.user.login}`}
                  kind={plate.field}
                  data={data}
                  theme={activeMood}
                  ariaLabel={plate.fieldLabel}
                  onHoverChange={setHoverReadout}
                />
              </div>
            </div>
          ) : (
            <>
              {/* Centerpiece: Expressive per-chapter visualization */}
              <div className="flex-1 my-4 sm:my-5 min-h-[225px] flex items-center justify-center">
                <SculptureCanvas
                  key={`field-${plate.id}-${activeMood}-${data.user.login}`}
                  kind={plate.field}
                  data={data}
                  theme={activeMood}
                  ariaLabel={plate.fieldLabel}
                  onHoverChange={setHoverReadout}
                />
              </div>

              {/* Readable Headline + Generous Description + Scannable Metric Strip */}
              <div key={`foot-${plate.id}`} className="pt-1">
                <h1
                  className="font-display anim-arrive break-words"
                  style={{
                    color: surf.fg,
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

                <p
                  className="mt-2.5 text-[15px] sm:text-[16.5px] leading-[1.45] tracking-[-0.015em] max-w-[42ch] anim-arrive-delay"
                  style={{ color: surf.muted }}
                >
                  {plate.line}
                </p>

                <dl
                  className={`mt-4 pt-3.5 border-t grid gap-3 anim-arrive-delay ${
                    isStory
                      ? "grid-cols-2 gap-y-3"
                      : plate.stats.length === 4
                        ? "grid-cols-2 sm:grid-cols-4"
                        : "grid-cols-3"
                  }`}
                  style={{ borderColor: surf.posterBorder }}
                >
                  {plate.stats.map((st) => (
                    <div key={st.label} className="min-w-0">
                      <dt
                        className="text-[11.5px] font-medium truncate"
                        style={{ color: surf.subtle }}
                      >
                        {st.label}
                      </dt>
                      <dd
                        className="mt-0.5 font-tabular text-[14.5px] sm:text-[15.5px] font-semibold tracking-[-0.02em] truncate"
                        style={{ color: st.accent ? surf.accentText : surf.fg }}
                      >
                        {st.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </>
          )}
        </section>

        <div className="sr-only" aria-live="polite">
          0{index + 1} of 0{plates.length}: {plate.label} — {plate.headline}
        </div>
      </main>

      {/* Quiet Bottom Strip */}
      <footer
        className={`w-full ${shellWidth} flex flex-wrap items-center justify-between gap-2 pt-1 transition-[max-width] duration-400`}
      >
        <button
          id="btn-prev-slide"
          type="button"
          onClick={goPrev}
          disabled={index === 0}
          className="inline-flex items-center gap-1.5 rounded-[6px] border px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-85 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          style={{
            backgroundColor: surf.chromeBg,
            borderColor: surf.chromeBorder,
            color: surf.chromeText,
          }}
        >
          <span aria-hidden="true">&larr;</span>
          <span>Prev</span>
        </button>

        {isFinal ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {/* Crisp Vercel segmented 9:16 | 4:5 | 16:9 ratio toggle */}
            <div
              role="group"
              aria-label="Poster aspect ratio"
              className="inline-flex items-center rounded-[6px] border p-0.5"
              style={{
                backgroundColor: surf.chromeBg,
                borderColor: surf.chromeBorder,
              }}
            >
              {(["story", "portrait", "landscape"] as const).map((fmt) => {
                const act = cardFormat === fmt;
                const label =
                  fmt === "story" ? "9:16" : fmt === "portrait" ? "4:5" : "16:9";
                return (
                  <button
                    key={fmt}
                    id={`btn-format-${fmt}`}
                    type="button"
                    aria-pressed={act}
                    onClick={() => setCardFormat(fmt)}
                    className="rounded-[4px] px-2 py-1 font-tabular text-xs font-medium transition-colors cursor-pointer"
                    style={{
                      backgroundColor: act ? surf.primaryBtnBg : "transparent",
                      color: act ? surf.primaryBtnText : surf.muted,
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <button
              id="btn-download-png"
              type="button"
              onClick={handleDownloadPoster}
              className="rounded-[6px] px-3.5 py-1.5 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              style={{
                backgroundColor: surf.primaryBtnBg,
                color: surf.primaryBtnText,
              }}
            >
              {downloaded ? "Saved PNG" : "Download PNG"}
            </button>
            <button
              id="btn-copy-recap"
              type="button"
              onClick={handleCopyRecap}
              className="rounded-[6px] border px-3 py-1.5 text-xs font-medium hover:opacity-85 cursor-pointer"
              style={{
                backgroundColor: surf.chromeBg,
                borderColor: surf.chromeBorder,
                color: surf.chromeText,
              }}
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        ) : (
          <span className="text-xs font-medium" style={{ color: surf.subtle }}>
            {plate.label}
          </span>
        )}

        {isFinal ? (
          <button
            id="btn-restart-slide"
            type="button"
            onClick={() => goTo(0)}
            className="rounded-[6px] border px-3 py-1.5 text-xs font-medium hover:opacity-85 cursor-pointer"
            style={{
              backgroundColor: surf.chromeBg,
              borderColor: surf.chromeBorder,
              color: surf.chromeText,
            }}
          >
            Replay
          </button>
        ) : (
          <button
            id="btn-next-slide"
            type="button"
            onClick={goNext}
            className="inline-flex items-center gap-1.5 rounded-[6px] px-3.5 py-1.5 text-xs font-semibold hover:opacity-90 cursor-pointer"
            style={{
              backgroundColor: surf.primaryBtnBg,
              color: surf.primaryBtnText,
            }}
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
          setData(loaded);
          setIndex(0);
          setSkillSheetOpen(false);
        }}
        onSwitchSource={(useDemo) => {
          setData(useDemo ? DEMO_WRAPPED : (localArchive ?? DEMO_WRAPPED));
          setIndex(0);
          setSkillSheetOpen(false);
        }}
      />
    </div>
  );
}
