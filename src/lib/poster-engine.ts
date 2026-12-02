import {
  formatCompact,
  formatDateRange,
  formatNumber,
  formatPercent,
  formatShortDate,
} from "@/lib/format";
import type {
  CardFormat,
  PosterEdition,
  PosterMood,
  WrappedData,
} from "@/lib/types";

export type FieldKind = "horizon" | "streak" | "months" | "repos" | "hours";

export interface MoodSurface {
  pageBg: string;
  pageGlow: string;
  posterBg: string;
  posterGrad: string;
  posterBorder: string;
  fg: string;
  muted: string;
  subtle: string;
  accent: string;
  accentText: string;
  chromeBg: string;
  chromeBorder: string;
  chromeText: string;
  primaryBtnBg: string;
  primaryBtnText: string;
  isLight: boolean;
  shadow: string;
}

export const MOOD_SURFACES: Record<PosterMood, MoodSurface> = {
  cobalt: {
    pageBg: "#060608",
    pageGlow:
      "radial-gradient(60% 50% at 50% 24%, rgba(9, 87, 253, 0.16) 0%, rgba(6, 6, 8, 0) 76%)",
    posterBg: "#0A0A0D",
    posterGrad:
      "radial-gradient(80% 55% at 84% 20%, rgba(9, 87, 253, 0.22) 0%, rgba(9, 87, 253, 0) 62%), radial-gradient(65% 50% at 22% 40%, rgba(255, 107, 43, 0.10) 0%, rgba(255, 107, 43, 0) 58%), linear-gradient(180deg, #101015 0%, #09090B 100%)",
    posterBorder: "rgba(255, 255, 255, 0.10)",
    fg: "#FAFAFA",
    muted: "#A1A1AA",
    subtle: "#71717A",
    accent: "#38BDF8",
    accentText: "#38BDF8",
    chromeBg: "rgba(255, 255, 255, 0.05)",
    chromeBorder: "rgba(255, 255, 255, 0.11)",
    chromeText: "#E4E4E7",
    primaryBtnBg: "#FAFAFA",
    primaryBtnText: "#09090B",
    isLight: false,
    shadow:
      "0 1px 0 rgba(255,255,255,0.08) inset, 0 24px 64px -20px rgba(0, 0, 0, 0.85)",
  },
  ember: {
    pageBg: "#070709",
    pageGlow:
      "radial-gradient(60% 50% at 50% 44%, rgba(255, 68, 34, 0.15) 0%, rgba(7, 7, 9, 0) 76%)",
    posterBg: "#0B0B0E",
    posterGrad:
      "radial-gradient(80% 55% at 50% 64%, rgba(255, 68, 34, 0.16) 0%, rgba(244, 63, 94, 0.06) 44%, rgba(11, 11, 14, 0) 72%), linear-gradient(180deg, #111115 0%, #09090B 100%)",
    posterBorder: "rgba(255, 255, 255, 0.10)",
    fg: "#FAFAFA",
    muted: "#A1A1AA",
    subtle: "#71717A",
    accent: "#FF5A1F",
    accentText: "#FB923C",
    chromeBg: "rgba(255, 255, 255, 0.05)",
    chromeBorder: "rgba(255, 255, 255, 0.11)",
    chromeText: "#E4E4E7",
    primaryBtnBg: "#FF5A1F",
    primaryBtnText: "#09090B",
    isLight: false,
    shadow:
      "0 1px 0 rgba(255,255,255,0.08) inset, 0 24px 64px -20px rgba(0, 0, 0, 0.85)",
  },
  electric: {
    pageBg: "#04164D",
    pageGlow:
      "radial-gradient(70% 60% at 50% 30%, rgba(9, 87, 253, 0.45) 0%, rgba(4, 22, 77, 0) 78%)",
    posterBg: "#0957FD",
    posterGrad:
      "radial-gradient(85% 60% at 82% 16%, rgba(96, 185, 255, 0.36) 0%, rgba(9, 87, 253, 0) 60%), linear-gradient(168deg, #1464FF 0%, #0957FD 54%, #053BBF 100%)",
    posterBorder: "rgba(255, 255, 255, 0.22)",
    fg: "#FFFFFF",
    muted: "rgba(255, 255, 255, 0.86)",
    subtle: "rgba(220, 236, 255, 0.72)",
    accent: "#FEF08A",
    accentText: "#FEF08A",
    chromeBg: "rgba(255, 255, 255, 0.11)",
    chromeBorder: "rgba(255, 255, 255, 0.22)",
    chromeText: "#FFFFFF",
    primaryBtnBg: "#FFFFFF",
    primaryBtnText: "#063EC2",
    isLight: false,
    shadow:
      "0 1px 0 rgba(255,255,255,0.28) inset, 0 28px 72px -20px rgba(2, 14, 56, 0.8)",
  },
  paper: {
    pageBg: "#F4F4F5",
    pageGlow:
      "radial-gradient(65% 55% at 50% 20%, rgba(255, 255, 255, 0.85) 0%, rgba(244, 244, 245, 0) 75%)",
    posterBg: "#FFFFFF",
    posterGrad: "linear-gradient(180deg, #FFFFFF 0%, #FAFAFA 100%)",
    posterBorder: "rgba(9, 9, 11, 0.09)",
    fg: "#09090B",
    muted: "#52525B",
    subtle: "#71717A",
    accent: "#0957FD",
    accentText: "#0957FD",
    chromeBg: "#FFFFFF",
    chromeBorder: "rgba(9, 9, 11, 0.11)",
    chromeText: "#18181B",
    primaryBtnBg: "#09090B",
    primaryBtnText: "#FFFFFF",
    isLight: true,
    shadow:
      "0 1px 2px rgba(9, 9, 11, 0.04), 0 24px 60px -22px rgba(9, 9, 11, 0.12)",
  },
  dusk: {
    pageBg: "#060608",
    pageGlow:
      "radial-gradient(65% 55% at 46% 42%, rgba(9, 87, 253, 0.18) 0%, rgba(6, 6, 8, 0) 76%)",
    posterBg: "#0A0A0D",
    posterGrad:
      "radial-gradient(75% 55% at 32% 48%, rgba(9, 87, 253, 0.14) 0%, rgba(10, 10, 13, 0) 64%), linear-gradient(180deg, #0F1015 0%, #09090B 100%)",
    posterBorder: "rgba(255, 255, 255, 0.10)",
    fg: "#FAFAFA",
    muted: "#A1A1AA",
    subtle: "#71717A",
    accent: "#38BDF8",
    accentText: "#38BDF8",
    chromeBg: "rgba(255, 255, 255, 0.05)",
    chromeBorder: "rgba(255, 255, 255, 0.11)",
    chromeText: "#E4E4E7",
    primaryBtnBg: "#FAFAFA",
    primaryBtnText: "#09090B",
    isLight: false,
    shadow:
      "0 1px 0 rgba(255,255,255,0.08) inset, 0 24px 64px -20px rgba(0, 0, 0, 0.85)",
  },
};

function easeOutCubic(x: number): number {
  const c = Math.max(0, Math.min(1, x));
  return 1 - Math.pow(1 - c, 3);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

function lerpRgb(
  c1: [number, number, number],
  c2: [number, number, number],
  t: number
): string {
  const u = Math.max(0, Math.min(1, t));
  return `rgb(${Math.round(lerp(c1[0], c2[0], u))}, ${Math.round(
    lerp(c1[1], c2[1], u)
  )}, ${Math.round(lerp(c1[2], c2[2], u))})`;
}

function multiStopRgb(stops: Array<[number, number, number]>, t: number): string {
  const u = Math.max(0, Math.min(1, t));
  const scaled = u * (stops.length - 1);
  const idx = Math.min(stops.length - 2, Math.floor(scaled));
  return lerpRgb(stops[idx], stops[idx + 1], scaled - idx);
}

interface CalendarBucket {
  startDate: string;
  endDate: string;
  count: number;
  inStreak: boolean;
  isPeakDay: boolean;
}

function build96CalendarBuckets(data: WrappedData): CalendarBucket[] {
  const days = data.calendar.days;
  const total = 96;
  const streakStart = data.totals.longestStreak.startDate;
  const streakEnd = data.totals.longestStreak.endDate;
  const peakDate = data.calendar.peakDay.date;

  if (!days || days.length === 0) {
    return Array.from({ length: total }, () => ({
      startDate: "",
      endDate: "",
      count: 0,
      inStreak: false,
      isPeakDay: false,
    }));
  }

  const buckets: CalendarBucket[] = [];
  for (let i = 0; i < total; i++) {
    const sIdx = Math.floor((i * days.length) / total);
    const eIdx = Math.max(sIdx, Math.floor(((i + 1) * days.length) / total) - 1);
    const slice = days.slice(sIdx, eIdx + 1);
    let sum = 0;
    let inStreak = false;
    let isPeakDay = false;
    for (const d of slice) {
      sum += d.count;
      if (streakStart && streakEnd && d.date >= streakStart && d.date <= streakEnd) {
        inStreak = true;
      }
      if (peakDate && d.date === peakDate) {
        isPeakDay = true;
      }
    }
    buckets.push({
      startDate: slice[0]?.date ?? "",
      endDate: slice[slice.length - 1]?.date ?? "",
      count: sum,
      inStreak,
      isPeakDay,
    });
  }
  return buckets;
}

function drawBlock(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  scale: number,
  bg: string,
  fg?: string,
  text?: string,
  glowColor?: string,
  highlightTop?: boolean
) {
  if (scale <= 0.02) return;
  const sw = w * scale;
  const sh = h * scale;
  const ox = x + (w - sw) * 0.5;
  const oy = y + (h - sh) * 0.5;
  const rad = Math.min(r, sw * 0.5, sh * 0.5);

  ctx.save();
  if (glowColor) {
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 14;
  }
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(ox, oy, sw, sh, rad);
  ctx.fill();
  ctx.restore();

  if (highlightTop && scale > 0.6) {
    ctx.save();
    ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
    ctx.beginPath();
    ctx.roundRect(ox + 1.5, oy + 1, Math.max(0, sw - 3), Math.min(2.5, sh * 0.14), 2);
    ctx.fill();
    ctx.restore();
  }

  if (text && fg && scale > 0.72) {
    ctx.fillStyle = fg;
    ctx.fillText(text, x + w * 0.5, y + h * 0.5 + 0.5);
  }
}

function drawLegendSwatches(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  items: Array<{ color: string; label: string }>,
  textColor: string,
  fontFamily: string
) {
  ctx.save();
  ctx.font = `500 11px ${fontFamily}`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  let cx = x;
  for (const item of items) {
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.roundRect(cx, y - 4, 8, 8, 2.5);
    ctx.fill();
    cx += 13;
    ctx.fillStyle = textColor;
    ctx.fillText(item.label, cx, y + 0.5);
    cx += ctx.measureText(item.label).width + 16;
  }
  ctx.restore();
}

function formatHourShort(h: number): string {
  const hr = ((h % 24) + 24) % 24;
  if (hr === 0) return "12a";
  if (hr === 12) return "12p";
  return hr < 12 ? `${hr}a` : `${hr - 12}p`;
}

function formatHourClock(h: number): string {
  const hr = ((h % 24) + 24) % 24;
  if (hr === 0) return "12:00 AM";
  if (hr === 12) return "12:00 PM";
  return hr < 12 ? `${hr}:00 AM` : `${hr - 12}:00 PM`;
}

/**
 * Vercel-polished, single-typeface (Inter) dynamic visualization renderer.
 * Zero monospace, zero green/brown — pure modern editorial color palettes +
 * precision 24-hour chronograph arc dial for shipping time.
 */
export function drawLittField(
  ctx: CanvasRenderingContext2D,
  kind: FieldKind,
  data: WrappedData,
  mood: PosterMood,
  timeSec: number,
  enterSec: number,
  rect: { x: number; y: number; w: number; h: number },
  pointer?: { x: number; y: number } | null
): string | null {
  const surf = MOOD_SURFACES[mood];
  const sansFont =
    (typeof document !== "undefined" &&
      getComputedStyle(document.documentElement)
        .getPropertyValue("--font-sans")
        .trim()) ||
    "Inter, -apple-system, BlinkMacSystemFont, sans-serif";

  const cols = 12;
  const rows = kind === "repos" ? 5 : 8;
  const gap = Math.max(5, Math.round(rect.w / 76));
  const tileW = (rect.w - gap * (cols - 1)) / cols;
  const r = 5;

  const t = timeSec * 0.95;
  let hoverReadout: string | null = null;

  if (kind === "horizon") {
    const legendH = 22;
    const axisH = 22;
    const availH = Math.max(120, rect.h - legendH - axisH);
    const tileH = (availH - gap * (rows - 1)) / rows;
    const gridH = rows * tileH + (rows - 1) * gap;
    const startY = rect.y + legendH + (availH - gridH) * 0.5;
    const baseY = startY + gridH;

    const isElectric = mood === "electric";
    const isEmber = mood === "ember";
    const isPaper = mood === "paper";

    const springSwatch = isElectric
      ? "#FEF08A"
      : isEmber
        ? "#FACC15"
        : isPaper
          ? "#F43F5E"
          : "#FF6B2B";
    const streakSwatch = isElectric
      ? "#FFFFFF"
      : isEmber
        ? "#FF4D1C"
        : "#0957FD";

    drawLegendSwatches(
      ctx,
      rect.x,
      rect.y + 8,
      [
        { color: springSwatch, label: "Spring surge" },
        { color: streakSwatch, label: `Aug–Dec (${data.totals.longestStreak.days}d streak)` },
      ],
      surf.subtle,
      sansFont
    );

    const fontSize = Math.max(9, Math.min(11.5, Math.min(tileH * 0.38, tileW * 0.29)));
    ctx.font = `600 ${fontSize.toFixed(1)}px ${sansFont}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const monthly = data.calendar.monthlyTotals;
    const maxM = Math.max(1, ...monthly.map((m) => m.count));
    const peakCol = data.calendar.peakMonth.monthIndex;

    const hCol =
      pointer && pointer.x >= rect.x && pointer.x <= rect.x + rect.w
        ? Math.max(0, Math.min(cols - 1, Math.floor((pointer.x - rect.x) / (tileW + gap))))
        : -1;

    for (let col = 0; col < cols; col++) {
      const m = monthly[col] || { month: "", count: 0 };
      const x = rect.x + col * (tileW + gap);
      const norm = m.count === 0 ? 0 : Math.pow(m.count / maxM, 0.66);
      const spanRows = Math.max(1, Math.round(norm * (rows - 0.3)));
      const waveOffset = Math.sin(col * 0.55 - t * 1.15) * 0.42;
      const centerRow = rows * 0.52 + waveOffset;
      const topR = Math.max(0, Math.round(centerRow - spanRows * 0.56));
      const botR = Math.min(rows - 1, topR + spanRows - 1);
      const isBlueBand = col >= 7 && col <= 11;
      const isSpringPeak = (col === 2 || col === 3) && m.count > maxM * 0.35;
      const isHovCol = col === hCol;

      if (isHovCol) {
        hoverReadout = `${m.month} · ${formatNumber(m.count)}`;
      }

      for (let row = topR; row <= botR; row++) {
        const y = startY + row * (tileH + gap);
        const enter = easeOutCubic((enterSec - (col * 0.032 + (row - topR) * 0.022)) / 0.48);
        const shimmer = Math.sin(col * 0.7 - t * 1.8 + row * 0.55) * 0.16;
        const vertPos = 1 - (row - topR) / Math.max(1, spanRows - 1);
        const u = Math.max(0, Math.min(1, 0.18 + vertPos * 0.66 + shimmer + (isHovCol ? 0.25 : 0)));

        let bg: string;
        let fg: string;
        let glow: string | undefined;

        if (isElectric) {
          if (isBlueBand) {
            bg = multiStopRgb([[147, 197, 253], [219, 234, 254], [255, 255, 255]], u);
            fg = "#063EC2";
            if (col === peakCol && row === topR) glow = "rgba(255, 255, 255, 0.5)";
          } else if (isSpringPeak) {
            bg = multiStopRgb([[253, 224, 71], [254, 240, 138], [255, 251, 235]], u);
            fg = "#063EC2";
          } else {
            bg = `rgba(255, 255, 255, ${(0.22 + u * 0.32).toFixed(2)})`;
            fg = "#FFFFFF";
          }
        } else if (isEmber) {
          if (isBlueBand) {
            bg = multiStopRgb([[225, 29, 72], [255, 77, 28], [255, 158, 0], [254, 240, 138]], u);
            fg = u > 0.62 ? "#09090B" : "#FFFFFF";
            if (col === peakCol && row === topR) glow = "rgba(255, 153, 0, 0.5)";
          } else if (isSpringPeak) {
            bg = multiStopRgb([[244, 63, 94], [251, 146, 60], [253, 224, 71]], u);
            fg = "#09090B";
          } else {
            bg = multiStopRgb([[28, 28, 34], [54, 54, 64], [100, 100, 114]], u);
            fg = "#FAFAFA";
          }
        } else if (isPaper) {
          if (isBlueBand) {
            bg = multiStopRgb([[96, 165, 250], [9, 87, 253], [6, 56, 178]], u);
            fg = "#FFFFFF";
          } else if (isSpringPeak) {
            bg = multiStopRgb([[251, 113, 133], [244, 63, 94], [190, 18, 60]], u);
            fg = "#FFFFFF";
          } else {
            bg = multiStopRgb([[228, 228, 231], [161, 161, 170], [24, 24, 27]], u * 0.78);
            fg = "#FAFAFA";
          }
        } else {
          if (isBlueBand) {
            bg = multiStopRgb([[15, 42, 118], [9, 87, 253], [56, 189, 248], [186, 230, 253]], u);
            fg = u > 0.68 ? "#071026" : "#FFFFFF";
            if (col === peakCol && row === topR) glow = "rgba(56, 189, 248, 0.55)";
          } else if (isSpringPeak) {
            bg = multiStopRgb([[154, 52, 18], [234, 88, 12], [255, 128, 56], [254, 215, 170]], u);
            fg = u > 0.65 ? "#1A0B05" : "#FFFFFF";
            if (col === 3 && row === topR) glow = "rgba(255, 107, 43, 0.42)";
          } else {
            bg = multiStopRgb([[28, 28, 34], [54, 54, 64], [108, 108, 122]], u);
            fg = "#FAFAFA";
          }
        }

        let anchorText: string | undefined;
        if ((col === peakCol || col === 3 || isHovCol) && row === topR && m.count > 0) {
          anchorText = formatCompact(m.count);
        }

        drawBlock(
          ctx,
          x,
          y,
          tileW,
          tileH,
          r,
          enter,
          bg,
          fg,
          anchorText,
          glow,
          !isPaper && (isBlueBand || isSpringPeak)
        );
      }

      ctx.font = `600 10.5px ${sansFont}`;
      ctx.fillStyle = col === peakCol || isHovCol ? surf.fg : surf.subtle;
      ctx.fillText(m.month.slice(0, 1), x + tileW * 0.5, baseY + 14);
      ctx.font = `600 ${fontSize.toFixed(1)}px ${sansFont}`;
    }
  } else if (kind === "streak") {
    // Clean Zinc-Obsidian + Molten Crimson-Orange-Gold Thermal Matrix (ZERO brown!)
    const legendH = 22;
    const axisH = 22;
    const availH = Math.max(120, rect.h - legendH - axisH);
    const tileH = (availH - gap * (rows - 1)) / rows;
    const gridH = rows * tileH + (rows - 1) * gap;
    const startY = rect.y + legendH + (availH - gridH) * 0.5;
    const baseY = startY + gridH;

    drawLegendSwatches(
      ctx,
      rect.x,
      rect.y + 8,
      [
        { color: "#3F3F46", label: "Active" },
        { color: "#FACC15", label: `Peak (${data.calendar.peakDay.count})` },
        { color: "#FF4D1C", label: `${data.totals.longestStreak.days}d streak` },
      ],
      surf.subtle,
      sansFont
    );

    const fontSize = Math.max(9, Math.min(11, Math.min(tileH * 0.38, tileW * 0.28)));
    ctx.font = `600 ${fontSize.toFixed(1)}px ${sansFont}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const buckets = build96CalendarBuckets(data);
    const maxBucket = Math.max(1, ...buckets.map((b) => b.count));
    let firstStreakIdx = -1;
    let lastStreakIdx = -1;
    for (let i = 0; i < buckets.length; i++) {
      if (buckets[i].inStreak) {
        if (firstStreakIdx === -1) firstStreakIdx = i;
        lastStreakIdx = i;
      }
    }
    const streakLen = Math.max(1, lastStreakIdx - firstStreakIdx + 1);
    const runnerPos = ((t * 5.2) % (streakLen + 8)) - 4;

    let hovIdx = -1;
    if (pointer) {
      const c = Math.floor((pointer.x - rect.x) / (tileW + gap));
      const rw = Math.floor((pointer.y - startY) / (tileH + gap));
      if (c >= 0 && c < cols && rw >= 0 && rw < rows) hovIdx = rw * cols + c;
    }

    for (let i = 0; i < buckets.length; i++) {
      const b = buckets[i];
      const row = Math.floor(i / cols);
      const col = i % cols;
      const x = rect.x + col * (tileW + gap);
      const y = startY + row * (tileH + gap);

      if (b.count === 0 && !b.inStreak) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
        ctx.beginPath();
        ctx.roundRect(x, y, tileW, tileH, r);
        ctx.fill();
        continue;
      }

      const enter = easeOutCubic((enterSec - i * 0.0055) / 0.44);
      const isHov = i === hovIdx;
      const vol = Math.pow(b.count / maxBucket, 0.55);

      if (b.inStreak) {
        const localIdx = i - firstStreakIdx;
        const streakProg = localIdx / Math.max(1, streakLen - 1);
        const pulseBoost = Math.max(0, 1 - Math.abs(localIdx - runnerPos) / 3.2) * 0.36;
        const u = Math.min(1, 0.12 + streakProg * 0.72 + pulseBoost + (isHov ? 0.25 : 0));

        const bg = multiStopRgb(
          [
            [225, 29, 72],
            [255, 77, 28],
            [255, 138, 0],
            [250, 204, 21],
            [254, 249, 195],
          ],
          u
        );
        const fg = u > 0.58 ? "#09090B" : "#FFFFFF";
        const glow =
          pulseBoost > 0.16 || i === lastStreakIdx
            ? "rgba(255, 140, 30, 0.5)"
            : undefined;

        let label: string | undefined;
        if (i === firstStreakIdx) {
          label = formatShortDate(data.totals.longestStreak.startDate).split(" ")[0];
        } else if (i === lastStreakIdx) {
          label = `${data.totals.longestStreak.days}d`;
        }
        drawBlock(ctx, x, y, tileW, tileH, r, enter, bg, fg, label, glow, true);
      } else if (b.isPeakDay) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 2.8);
        ctx.save();
        ctx.strokeStyle = `rgba(250, 204, 21, ${(0.28 + pulse * 0.45).toFixed(2)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(x - 2.5, y - 2.5, tileW + 5, tileH + 5, r + 2);
        ctx.stroke();
        ctx.restore();
        drawBlock(
          ctx,
          x,
          y,
          tileW,
          tileH,
          r,
          enter,
          "#FACC15",
          "#09090B",
          String(data.calendar.peakDay.count),
          "rgba(250, 204, 21, 0.55)",
          true
        );
      } else {
        // Pure cool neutral zinc-slate — ZERO brown!
        const u = Math.max(0.08, Math.min(1, 0.12 + vol * 0.78 + (isHov ? 0.25 : 0)));
        const bg = multiStopRgb(
          [
            [28, 28, 33],
            [48, 48, 56],
            [82, 82, 92],
            [138, 138, 152],
          ],
          u
        );
        drawBlock(ctx, x, y, tileW, tileH, r, enter, bg);
      }

      if (isHov && b.startDate) {
        hoverReadout = `${formatShortDate(b.startDate)} · ${formatNumber(b.count)}`;
      }
    }

    ctx.font = `500 10.5px ${sansFont}`;
    ctx.fillStyle = surf.subtle;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillText("Jan 1", rect.x, baseY + 14);
    ctx.textAlign = "center";
    ctx.fillText("96 chronological blocks · each ≈ 3.5 days", rect.x + rect.w * 0.5, baseY + 14);
    ctx.textAlign = "right";
    const lastDate = data.calendar.days[data.calendar.days.length - 1]?.date;
    ctx.fillText(lastDate ? formatShortDate(lastDate) : "Dec 31", rect.x + rect.w, baseY + 14);
  } else if (kind === "months") {
    // Full-Bleed Electric Cobalt: frosted glass pillars + blazing white November peak beam
    const months = data.calendar.monthlyTotals;
    const maxM = Math.max(1, ...months.map((m) => m.count));
    const avgM = Math.round(
      months.reduce((acc, m) => acc + m.count, 0) / Math.max(1, months.length)
    );

    const topPad = 14;
    const axisH = 22;
    const availH = Math.max(120, rect.h - topPad - axisH);
    const tileH = (availH - gap * (rows - 1)) / rows;
    const gridH = rows * tileH + (rows - 1) * gap;
    const topY = rect.y + topPad + (availH - gridH) * 0.5;
    const baseY = topY + gridH;

    const peakCol = data.calendar.peakMonth.monthIndex;
    const peakX = rect.x + peakCol * (tileW + gap) + tileW * 0.5;
    ctx.save();
    const beamGrad = ctx.createLinearGradient(peakX, topY - 12, peakX, baseY);
    beamGrad.addColorStop(0, "rgba(254, 240, 138, 0.24)");
    beamGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.14)");
    beamGrad.addColorStop(1, "rgba(255, 255, 255, 0.0)");
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.roundRect(peakX - tileW * 0.72, topY - 8, tileW * 1.44, gridH + 10, 12);
    ctx.fill();
    ctx.restore();

    const avgNorm = Math.pow(avgM / maxM, 0.74);
    const avgY = baseY - avgNorm * gridH;
    ctx.save();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.34)";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(rect.x, avgY);
    ctx.lineTo(rect.x + rect.w, avgY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = `600 10.5px ${sansFont}`;
    ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText(`Avg ${formatNumber(avgM)}/mo`, rect.x, avgY - 5);
    ctx.restore();

    const fontSize = Math.max(9, Math.min(11, Math.min(tileH * 0.38, tileW * 0.29)));
    ctx.font = `600 ${fontSize.toFixed(1)}px ${sansFont}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const hCol =
      pointer && pointer.x >= rect.x && pointer.x <= rect.x + rect.w
        ? Math.max(0, Math.min(11, Math.floor((pointer.x - rect.x) / (tileW + gap))))
        : -1;

    for (let col = 0; col < 12; col++) {
      const m = months[col] || { month: "", count: 0 };
      const x = rect.x + col * (tileW + gap);
      const isPeak = col === peakCol;
      const isHov = col === hCol;
      const norm = m.count === 0 ? 0 : Math.pow(m.count / maxM, 0.74);
      const countRows = m.count === 0 ? 1 : Math.max(1, Math.round(norm * rows));

      if (isHov) hoverReadout = `${m.month} · ${formatNumber(m.count)}`;

      for (let k = 0; k < countRows; k++) {
        const row = rows - 1 - k;
        const y = topY + row * (tileH + gap);
        const enter = easeOutCubic((enterSec - (col * 0.03 + k * 0.035)) / 0.45);
        const hFrac = (k + 1) / Math.max(1, countRows);
        const shimmer = Math.sin(col * 0.6 - t * 1.8 + k * 0.5) * 0.1;
        const u = Math.max(0, Math.min(1, 0.15 + hFrac * 0.75 + shimmer + (isHov ? 0.2 : 0)));

        const isTopBlock = k === countRows - 1;
        let bg: string;
        let fg: string;
        let glow: string | undefined;

        if (isPeak) {
          bg = isTopBlock
            ? "#FEF08A"
            : multiStopRgb([[186, 230, 253], [240, 249, 255], [255, 255, 255]], u);
          fg = "#053BBF";
          if (isTopBlock) glow = "rgba(254, 240, 138, 0.55)";
        } else if (m.count >= avgM) {
          bg = `rgba(255, 255, 255, ${(0.28 + u * 0.48).toFixed(2)})`;
          fg = "#063EC2";
        } else {
          bg = `rgba(255, 255, 255, ${(0.14 + u * 0.22).toFixed(2)})`;
          fg = "#FFFFFF";
        }

        const showVal = isTopBlock && (isPeak || m.count >= avgM || isHov);
        drawBlock(
          ctx,
          x,
          y,
          tileW,
          tileH,
          r,
          enter,
          bg,
          fg,
          showVal ? formatCompact(m.count) : undefined,
          glow,
          isPeak || isTopBlock
        );
      }

      ctx.font = `600 10.5px ${sansFont}`;
      ctx.fillStyle = isPeak ? "#FEF08A" : isHov ? "#FFFFFF" : "rgba(255, 255, 255, 0.68)";
      ctx.fillText(m.month.slice(0, 1), x + tileW * 0.5, baseY + 14);
      ctx.font = `600 ${fontSize.toFixed(1)}px ${sansFont}`;
    }
  } else if (kind === "repos") {
    // Crisp Vercel White Gallery: 2-row micro-square matrices per repo with pure single-hue Swiss colors + variable opacity
    const repos = data.topRepos.slice(0, 5);
    const maxC = Math.max(1, repos[0]?.commits || 1);
    const langs = data.languages.slice(0, 3);
    const hasLangs = langs.length > 0;
    const langAreaH = hasLangs ? 46 : 0;
    const availH = Math.max(130, rect.h - langAreaH);
    const labelH = Math.max(13, Math.min(16, Math.round(availH * 0.075)));
    const subRows = 2;
    const microGap = Math.max(2, Math.min(3.5, rect.w / 145));
    const rowSpacer = Math.max(7, Math.min(14, Math.round(availH * 0.048)));

    // True 1:1 micro-squares sized cleanly to fit 5 repo matrices + labels with zero overlap on mobile
    const maxStripH = Math.floor(
      (availH - repos.length * labelH - Math.max(0, repos.length - 1) * rowSpacer) /
        Math.max(1, repos.length)
    );
    const cellSize = Math.max(
      6,
      Math.min(12.5, (maxStripH - microGap * (subRows - 1)) / subRows)
    );
    const stripH = cellSize * subRows + microGap * (subRows - 1);
    const microCols = Math.max(16, Math.floor((rect.w + microGap) / (cellSize + microGap)));
    const gridW = microCols * cellSize + (microCols - 1) * microGap;
    const gridX = rect.x + (rect.w - gridW) * 0.5;
    const cellRadius = Math.max(1.8, Math.min(3, cellSize * 0.24));

    const unitH = labelH + stripH;
    const totalH = repos.length * unitH + Math.max(0, repos.length - 1) * rowSpacer;
    const startY = rect.y + Math.max(0, (availH - totalH) * 0.5);

    const repoColors: Array<{ rgb: [number, number, number]; labelHex: string }> = [
      { rgb: [9, 87, 253], labelHex: "#0957FD" }, // #1 Electric Cobalt
      { rgb: [240, 78, 35], labelHex: "#E0441B" }, // #2 International Orange
      { rgb: [234, 179, 8], labelHex: "#B87500" }, // #3 Bauhaus Yellow
      { rgb: [14, 165, 233], labelHex: "#0284C7" }, // #4 Sky Ice
      { rgb: [24, 24, 27], labelHex: "#18181B" }, // #5 Carbon Ink
    ];

    const hRow =
      pointer && pointer.y >= startY && pointer.y <= startY + totalH
        ? Math.max(
            0,
            Math.min(repos.length - 1, Math.floor((pointer.y - startY) / (unitH + rowSpacer)))
          )
        : -1;

    ctx.font = `600 12px ${sansFont}`;

    for (let i = 0; i < repos.length; i++) {
      const repo = repos[i];
      const pal = repoColors[i] ?? repoColors[4];
      const isTop = i === 0;
      const isHov = i === hRow;
      const blockTop = startY + i * (unitH + rowSpacer);
      const gridY = blockTop + labelH;
      const filledCols = Math.max(2, Math.round((repo.commits / maxC) * microCols));

      if (isHov) {
        hoverReadout = `${repo.name} · ${formatNumber(repo.commits)} commits (${formatPercent(
          repo.share
        )})`;
      }

      ctx.textAlign = "left";
      ctx.textBaseline = "bottom";
      ctx.fillStyle = isTop || isHov ? surf.fg : surf.muted;
      ctx.fillText(repo.name, gridX, gridY - 4);

      ctx.textAlign = "right";
      ctx.fillStyle = pal.labelHex;
      ctx.fillText(
        `${formatNumber(repo.commits)} · ${formatPercent(repo.share)}`,
        gridX + gridW,
        gridY - 4
      );

      for (let col = 0; col < microCols; col++) {
        const x = gridX + col * (cellSize + microGap);
        const isFilled = col < filledCols;
        for (let sr = 0; sr < subRows; sr++) {
          const y = gridY + sr * (cellSize + microGap);
          const enter = easeOutCubic(
            (enterSec - (i * 0.05 + col * 0.009 + sr * 0.015)) / 0.36
          );
          if (enter <= 0.02) continue;

          if (!isFilled) {
            drawBlock(
              ctx,
              x,
              y,
              cellSize,
              cellSize,
              cellRadius,
              enter,
              "rgba(9, 9, 11, 0.045)"
            );
            continue;
          }

          // Deterministic tactile micro-cell density + subtle wave -> crisp variable opacity
          const rawSeed = Math.sin(i * 91.7 + col * 17.31 + sr * 43.17) * 43758.5453;
          const seed = rawSeed - Math.floor(rawSeed);
          const wave = Math.sin(col * 0.38 - t * 1.45 + sr * 1.9 + i * 1.1) * 0.14;
          const edgeBias = 0.72 + 0.28 * (1 - col / Math.max(1, filledCols));
          const alpha = Math.max(
            0.22,
            Math.min(1, (0.28 + seed * 0.68) * edgeBias + wave + (isHov ? 0.18 : 0))
          );
          const [cr, cg, cb] = pal.rgb;
          drawBlock(
            ctx,
            x,
            y,
            cellSize,
            cellSize,
            cellRadius,
            enter,
            `rgba(${cr}, ${cg}, ${cb}, ${alpha.toFixed(2)})`
          );
        }
      }
    }

    if (hasLangs) {
      const barY = rect.y + rect.h - 28;
      const barH = 6;
      const segGap = 4;
      const totalShare = langs.reduce((s, l) => s + l.share, 0) || 1;
      const barEnter = easeOutCubic((enterSec - 0.24) / 0.5);
      let bx = gridX;
      const langColors = ["#0957FD", "#EAB308", "#F04E23"];

      langs.forEach((lang, idx) => {
        const segW = Math.max(
          10,
          (gridW - segGap * (langs.length - 1)) * (lang.share / totalShare) * barEnter
        );
        ctx.fillStyle = langColors[idx] ?? "#18181B";
        ctx.beginPath();
        ctx.roundRect(bx, barY, segW, barH, 3);
        ctx.fill();
        bx += segW + segGap;
      });

      drawLegendSwatches(
        ctx,
        gridX,
        barY + 19,
        langs.map((l, idx) => ({
          color: langColors[idx] ?? "#18181B",
          label: `${l.name} ${formatPercent(l.share)}`,
        })),
        surf.muted,
        sansFont
      );
    }
  } else if (kind === "hours") {
    // HORIZONTAL 24-HOUR TIMELINE TRACK CARDS (Nick's original staggered track concept)
    // 3 full-width horizontal timeline rails (12a -> 12p -> 12a) with elevated typographic
    // session cards seated at their real chronological time spans + frame captions above!
    const byHour = data.rhythm.byHour || Array(24).fill(0);
    const sumRange = (startH: number, endH: number) => {
      let s = 0;
      for (let h = startH; h < endH; h++) s += byHour[((h % 24) + 24) % 24] || 0;
      return s;
    };

    // Find real peak 3-hour window
    let pkStart = 17;
    let pkSum = -1;
    for (let h = 0; h < 24; h++) {
      const s = sumRange(h, h + 3);
      if (s > pkSum) {
        pkSum = s;
        pkStart = h;
      }
    }
    const pkEnd = pkStart + 3;
    const lateSum = sumRange(0, 4);
    const midSum = sumRange(9, 15);
    const eveSum = sumRange(17, 21);
    const peakBand: "mid" | "late" | "eve" =
      pkStart >= 6 && pkStart <= 15 ? "mid" : pkStart >= 16 && pkStart <= 21 ? "eve" : "late";
    const peakLabel = data.rhythm.peakWindowLabel.replace(" – ", "–");
    const activeTickHour = peakBand === "mid" ? 12 : peakBand === "eve" ? 18 : 0;

    const rulerH = 22;
    const bottomPad = 10;
    const availH = Math.max(170, rect.h - rulerH - bottomPad);
    const trackCount = 3;
    const trackStep = availH / trackCount;
    const railH = Math.max(9, Math.min(13, rect.h * 0.036));
    const cardH = Math.max(44, Math.min(58, trackStep * 0.6));
    const xForHour = (h: number) => rect.x + (Math.max(0, Math.min(24, h)) / 24) * rect.w;

    // Hover horizontal scan -> exact hour readout
    let hovHour = -1;
    if (pointer && pointer.x >= rect.x && pointer.x <= rect.x + rect.w) {
      hovHour = Math.max(
        0,
        Math.min(23, Math.floor(((pointer.x - rect.x) / rect.w) * 24))
      );
      hoverReadout = `${formatHourClock(hovHour)} · ${formatNumber(byHour[hovHour] || 0)} commits`;
    }

    // Subtle vertical 6-hour guide hairlines + top 24h ruler labels
    ctx.save();
    ctx.font = `500 10.5px ${sansFont}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const rulerTicks = [
      { h: 0, label: "12a", align: "left" as CanvasTextAlign },
      { h: 6, label: "6a", align: "center" as CanvasTextAlign },
      { h: 12, label: "12p", align: "center" as CanvasTextAlign },
      { h: 18, label: "6p", align: "center" as CanvasTextAlign },
      { h: 24, label: "12a", align: "right" as CanvasTextAlign },
    ];
    for (const tk of rulerTicks) {
      const tx = xForHour(tk.h);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(tx, rect.y + rulerH);
      ctx.lineTo(tx, rect.y + rect.h - bottomPad);
      ctx.stroke();

      ctx.textAlign = tk.align;
      ctx.fillStyle = tk.h === activeTickHour ? "#38BDF8" : surf.subtle;
      ctx.fillText(tk.label, tx, rect.y + 8);
    }
    ctx.restore();

    // 3 staggered session tracks (center -> left -> right, faithful to Nick's sketch rhythm!)
    const tracks: Array<{
      start: number;
      end: number;
      caption: string;
      title: string;
      bg: string;
      fg: string;
      border: string;
      captionColor: string;
      glow?: string;
      isPeak?: boolean;
    }> = [
      peakBand === "mid"
        ? {
            start: Math.max(7.6, Math.min(10.5, pkStart - 0.5)),
            end: Math.min(16.2, Math.max(pkEnd + 3.2, pkStart + 6.4)),
            caption: `${formatHourShort(pkStart)}–${formatHourShort(pkEnd)} · ${formatNumber(pkSum)} commits · Peak`,
            title: peakLabel,
            bg: "#0957FD",
            fg: "#FFFFFF",
            border: "rgba(96, 165, 250, 0.55)",
            captionColor: "#38BDF8",
            glow: "rgba(9, 87, 253, 0.48)",
            isPeak: true,
          }
        : {
            start: 9,
            end: 15,
            caption: `9a–3p · ${formatNumber(midSum)} commits`,
            title: "Day flow",
            bg: "#FAFAFA",
            fg: "#09090B",
            border: "rgba(255, 255, 255, 0.9)",
            captionColor: surf.subtle,
          },
      peakBand === "late"
        ? {
            start: 0.4,
            end: 7.2,
            caption: `${formatHourShort(pkStart)}–${formatHourShort(pkEnd)} · ${formatNumber(pkSum)} commits · Peak`,
            title: peakLabel,
            bg: "#0957FD",
            fg: "#FFFFFF",
            border: "rgba(96, 165, 250, 0.55)",
            captionColor: "#38BDF8",
            glow: "rgba(9, 87, 253, 0.48)",
            isPeak: true,
          }
        : {
            start: 0.4,
            end: 6.2,
            caption: `12a–4a · ${formatNumber(lateSum)} commits`,
            title: "Late night",
            bg: "#18181C",
            fg: "#F4F4F5",
            border: "rgba(255, 255, 255, 0.14)",
            captionColor: surf.subtle,
          },
      peakBand === "eve"
        ? {
            start: Math.min(16.2, pkStart),
            end: Math.min(23.6, Math.max(pkEnd + 3.2, pkStart + 6.4)),
            caption: `${formatHourShort(pkStart)}–${formatHourShort(pkEnd)} · ${formatNumber(pkSum)} commits · Peak`,
            title: peakLabel,
            bg: "#0957FD",
            fg: "#FFFFFF",
            border: "rgba(96, 165, 250, 0.55)",
            captionColor: "#38BDF8",
            glow: "rgba(9, 87, 253, 0.48)",
            isPeak: true,
          }
        : {
            start: 16.4,
            end: 23.2,
            caption: `5p–9p · ${formatNumber(eveSum)} commits`,
            title: "Evening",
            bg: "#FAFAFA",
            fg: "#09090B",
            border: "rgba(255, 255, 255, 0.9)",
            captionColor: surf.subtle,
          },
    ];

    tracks.forEach((tr, idx) => {
      const centerY = rect.y + rulerH + trackStep * (idx + 0.55);
      const railEnter = easeOutCubic((enterSec - idx * 0.09) / 0.42);
      const cardEnter = easeOutCubic((enterSec - (0.14 + idx * 0.11)) / 0.5);

      // Full-width crisp horizontal track bar
      ctx.save();
      ctx.fillStyle = tr.isPeak ? "rgba(9, 87, 253, 0.28)" : "rgba(255, 255, 255, 0.12)";
      ctx.beginPath();
      ctx.roundRect(rect.x, centerY - railH * 0.5, rect.w * railEnter, railH, 2);
      ctx.fill();
      ctx.restore();

      // Card geometry anchored to exact chronological time span (with clean min width so typography breathes)
      const rawX0 = xForHour(tr.start);
      const rawX1 = xForHour(tr.end);
      const minCardW = Math.min(rect.w * 0.44, 158);
      const cardW = Math.max(minCardW, rawX1 - rawX0);
      const targetX = Math.max(rect.x, Math.min(rect.x + rect.w - cardW, rawX0));
      const drift = Math.sin(t * 0.9 + idx * 1.4) * 2.5;
      const cardX = targetX + (1 - cardEnter) * -18 + drift;
      const cardY = centerY - cardH * 0.5;

      const isHovCard =
        pointer &&
        pointer.x >= cardX &&
        pointer.x <= cardX + cardW &&
        pointer.y >= cardY - 14 &&
        pointer.y <= cardY + cardH;

      // Quiet Figma-style frame caption right above the card's left edge
      if (cardEnter > 0.35) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, (cardEnter - 0.35) / 0.45);
        ctx.font = `500 10.5px ${sansFont}`;
        ctx.fillStyle = isHovCard ? surf.fg : tr.captionColor;
        ctx.textAlign = "left";
        ctx.textBaseline = "bottom";
        ctx.fillText(tr.caption, cardX, cardY - 5);
        ctx.restore();
      }

      // Elevated crisp typographic block card seated on the track
      if (cardEnter > 0.05) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, cardEnter * 1.3);
        if (tr.glow) {
          ctx.shadowColor = tr.glow;
          ctx.shadowBlur = isHovCard ? 26 : 18;
        }
        ctx.fillStyle = tr.bg;
        ctx.beginPath();
        ctx.roundRect(cardX, cardY, cardW, cardH, 6);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.strokeStyle = isHovCard ? "#FFFFFF" : tr.border;
        ctx.lineWidth = isHovCard ? 1.5 : 1;
        ctx.stroke();

        // Crisp left-aligned Inter display word inside card
        const titleSize = Math.max(15, Math.min(22, cardH * 0.4));
        ctx.font = `600 ${titleSize.toFixed(1)}px ${sansFont}`;
        ctx.fillStyle = tr.fg;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(tr.title, cardX + 14, centerY + 0.5);
        ctx.restore();
      }
    });

    // Subtle live vertical scan hairline (follows hover pointer or glides gently)
    const scanX =
      hovHour >= 0 && pointer
        ? pointer.x
        : xForHour(((t * 1.8) % 24));
    ctx.save();
    ctx.strokeStyle = hovHour >= 0 ? "rgba(56, 189, 248, 0.55)" : "rgba(255, 255, 255, 0.10)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(scanX, rect.y + rulerH);
    ctx.lineTo(scanX, rect.y + rect.h - bottomPad);
    ctx.stroke();
    ctx.restore();
  }

  return hoverReadout;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const test = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(test).width <= maxWidth) cur = test;
    else {
      if (cur) lines.push(cur);
      cur = w;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  return lines;
}

/**
 * Exports a Vercel-polished 2x high-DPI PNG poster (single Inter typeface, zero mono)
 * in any of the 4 Collector Editions (Cobalt, Electric, Ember, Paper) in 9:16, 4:5, or 16:9.
 */
export function renderFullPosterToCanvas(
  canvas: HTMLCanvasElement,
  data: WrappedData,
  edition: PosterEdition,
  format: CardFormat
) {
  const width = format === "landscape" ? 1200 : 1080;
  const height =
    format === "story" ? 1920 : format === "portrait" ? 1350 : 675;
  const dpr = 2;

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.save();
  ctx.scale(dpr, dpr);

  const surf = MOOD_SURFACES[edition];
  const sans =
    (typeof document !== "undefined" &&
      getComputedStyle(document.documentElement)
        .getPropertyValue("--font-sans")
        .trim()) ||
    "Inter, -apple-system, BlinkMacSystemFont, sans-serif";

  ctx.fillStyle = surf.posterBg;
  ctx.fillRect(0, 0, width, height);

  if (edition === "electric") {
    const g = ctx.createLinearGradient(0, 0, width * 0.3, height);
    g.addColorStop(0, "#1464FF");
    g.addColorStop(0.55, "#0957FD");
    g.addColorStop(1, "#053BBF");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);
  } else if (edition === "cobalt") {
    const g1 = ctx.createRadialGradient(
      width * 0.8,
      height * 0.24,
      20,
      width * 0.8,
      height * 0.24,
      width * 0.65
    );
    g1.addColorStop(0, "rgba(9, 87, 253, 0.24)");
    g1.addColorStop(1, "rgba(9, 87, 253, 0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, width, height);

    const g2 = ctx.createRadialGradient(
      width * 0.22,
      height * 0.42,
      20,
      width * 0.22,
      height * 0.42,
      width * 0.52
    );
    g2.addColorStop(0, "rgba(255, 107, 43, 0.12)");
    g2.addColorStop(1, "rgba(255, 107, 43, 0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, width, height);
  } else if (edition === "ember") {
    const g1 = ctx.createRadialGradient(
      width * 0.5,
      height * 0.56,
      20,
      width * 0.5,
      height * 0.56,
      width * 0.68
    );
    g1.addColorStop(0, "rgba(255, 68, 34, 0.20)");
    g1.addColorStop(0.5, "rgba(244, 63, 94, 0.07)");
    g1.addColorStop(1, "rgba(11, 11, 14, 0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, width, height);
  }

  ctx.strokeStyle = surf.posterBorder;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(20, 20, width - 40, height - 40);

  const topRepo = data.topRepos[0];
  const stats = [
    { val: formatNumber(data.totals.contributions), label: "Total shipped", accent: false },
    { val: `${data.totals.longestStreak.days} days`, label: "Active streak", accent: true },
    { val: topRepo ? topRepo.name : "—", label: "Top repository", accent: false },
    { val: formatNumber(data.totals.pullRequests), label: "Pull requests", accent: false },
  ];

  if (format === "story") {
    // 9:16 Mobile Story / Reels / Lockscreen Edition (1080x1920)
    const pad = 76;
    const innerW = width - pad * 2;

    ctx.textBaseline = "top";
    ctx.textAlign = "left";
    ctx.fillStyle = surf.fg;
    ctx.font = `600 26px ${sans}`;
    ctx.fillText(`@${data.user.login}`, pad, pad + 12);

    ctx.fillStyle = surf.subtle;
    ctx.font = `500 22px ${sans}`;
    const yearStr = `Git Wrapped ${data.year}`;
    ctx.fillText(yearStr, width - pad - ctx.measureText(yearStr).width, pad + 15);

    drawLittField(ctx, "horizon", data, edition, 1.2, 2.0, {
      x: pad,
      y: pad + 180,
      w: innerW,
      h: 780,
    });

    const hero = data.personality.archetype;
    const fs = 96;
    ctx.textAlign = "left";
    ctx.fillStyle = surf.fg;
    ctx.font = `600 ${fs}px ${sans}`;
    const heroLines = wrapText(ctx, hero, innerW, 2);
    ctx.textBaseline = "top";
    heroLines.forEach((l, i) => ctx.fillText(l, pad - 2, height - pad - 540 + i * 102));

    ctx.fillStyle = surf.muted;
    ctx.font = `400 32px ${sans}`;
    wrapText(ctx, data.personality.tagline, innerW * 0.94, 3).forEach((l, i) =>
      ctx.fillText(l, pad, height - pad - 322 + i * 44)
    );

    // 2x2 generous mobile stat grid
    const stripY = height - pad - 186;
    ctx.strokeStyle = surf.posterBorder;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, stripY);
    ctx.lineTo(width - pad, stripY);
    ctx.stroke();

    const colW = innerW / 2;
    stats.forEach((st, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const sx = pad + col * colW;
      const sy = stripY + 26 + row * 82;
      ctx.fillStyle = surf.subtle;
      ctx.font = `500 18px ${sans}`;
      ctx.fillText(st.label, sx, sy);

      ctx.fillStyle = st.accent ? surf.accentText : surf.fg;
      ctx.font = `600 34px ${sans}`;
      ctx.fillText(st.val, sx, sy + 26);
    });
  } else if (format === "portrait") {
    const pad = 64;
    const innerW = width - pad * 2;

    ctx.textBaseline = "top";
    ctx.textAlign = "left";
    ctx.fillStyle = surf.fg;
    ctx.font = `600 22px ${sans}`;
    ctx.fillText(`@${data.user.login}`, pad, pad);

    ctx.fillStyle = surf.subtle;
    ctx.font = `500 20px ${sans}`;
    const yearStr = `Git Wrapped ${data.year}`;
    ctx.fillText(yearStr, width - pad - ctx.measureText(yearStr).width, pad + 2);

    drawLittField(ctx, "horizon", data, edition, 1.2, 2.0, {
      x: pad,
      y: pad + 108,
      w: innerW,
      h: 590,
    });

    const hero = data.personality.archetype;
    let fs = 86;
    ctx.textAlign = "left";
    ctx.fillStyle = surf.fg;
    ctx.font = `600 ${fs}px ${sans}`;
    while (ctx.measureText(hero).width > innerW && fs > 52) {
      fs -= 3;
      ctx.font = `600 ${fs}px ${sans}`;
    }
    ctx.textBaseline = "alphabetic";
    ctx.fillText(hero, pad - 2, height - pad - 246);

    ctx.textBaseline = "top";
    ctx.fillStyle = surf.muted;
    ctx.font = `400 29px ${sans}`;
    wrapText(ctx, data.personality.tagline, innerW * 0.9, 2).forEach((l, i) =>
      ctx.fillText(l, pad, height - pad - 224 + i * 40)
    );

    const stripY = height - pad - 110;
    ctx.strokeStyle = surf.posterBorder;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, stripY);
    ctx.lineTo(width - pad, stripY);
    ctx.stroke();

    const colW = innerW / 4;
    stats.forEach((st, i) => {
      const sx = pad + i * colW;
      ctx.fillStyle = st.accent ? surf.accentText : surf.fg;
      ctx.font = `600 30px ${sans}`;
      ctx.textBaseline = "top";
      ctx.fillText(st.val, sx, stripY + 24);

      ctx.fillStyle = surf.subtle;
      ctx.font = `500 17px ${sans}`;
      ctx.fillText(st.label, sx, stripY + 66);
    });
  } else {
    const pad = 54;
    ctx.textBaseline = "top";
    ctx.textAlign = "left";

    ctx.fillStyle = surf.fg;
    ctx.font = `600 20px ${sans}`;
    ctx.fillText(`@${data.user.login}`, pad, pad);
    ctx.fillStyle = surf.subtle;
    ctx.font = `500 18px ${sans}`;
    const yearStr = `Git Wrapped ${data.year}`;
    ctx.fillText(yearStr, width - pad - ctx.measureText(yearStr).width, pad + 2);

    drawLittField(ctx, "horizon", data, edition, 1.2, 2.0, {
      x: width * 0.46,
      y: pad + 44,
      w: width * 0.54 - pad,
      h: height - pad * 2 - 52,
    });

    const leftW = width * 0.41 - pad;
    let fs = 58;
    ctx.textAlign = "left";
    ctx.fillStyle = surf.fg;
    ctx.font = `600 ${fs}px ${sans}`;
    while (ctx.measureText(data.personality.archetype).width > leftW && fs > 34) {
      fs -= 2;
      ctx.font = `600 ${fs}px ${sans}`;
    }
    ctx.textBaseline = "alphabetic";
    ctx.fillText(data.personality.archetype, pad - 1, height - pad - 224);

    ctx.textBaseline = "top";
    ctx.fillStyle = surf.muted;
    ctx.font = `400 21px ${sans}`;
    wrapText(ctx, data.personality.tagline, leftW, 3).forEach((l, i) =>
      ctx.fillText(l, pad, height - pad - 204 + i * 30)
    );

    const stripY = height - pad - 96;
    ctx.strokeStyle = surf.posterBorder;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, stripY);
    ctx.lineTo(pad + leftW, stripY);
    ctx.stroke();

    const colW = leftW / 2;
    stats.slice(0, 2).forEach((st, i) => {
      const sx = pad + i * colW;
      ctx.fillStyle = st.accent ? surf.accentText : surf.fg;
      ctx.font = `600 28px ${sans}`;
      ctx.fillText(st.val, sx, stripY + 20);

      ctx.fillStyle = surf.subtle;
      ctx.font = `500 15px ${sans}`;
      ctx.fillText(st.label, sx, stripY + 58);
    });

    const range = formatDateRange(
      data.totals.longestStreak.startDate,
      data.totals.longestStreak.endDate
    );
    ctx.fillStyle = surf.subtle;
    ctx.font = `500 14px ${sans}`;
    ctx.fillText(range, width - pad - ctx.measureText(range).width, height - pad - 16);
  }

  ctx.restore();
}
