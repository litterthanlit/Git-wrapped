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

function drawCurvedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  radius: number,
  midAngle: number,
  color: string,
  font: string
) {
  ctx.save();
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Flip bottom-half text so it stays upright & effortless to read
  const normA = ((midAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  const flip = normA > 0.08 && normA < Math.PI - 0.08;
  const totalW = ctx.measureText(text).width;
  const totalAng = totalW / radius;
  let curAng = flip ? midAngle + totalAng * 0.5 : midAngle - totalAng * 0.5;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const cw = ctx.measureText(ch).width;
    const step = cw / radius;
    const a = flip ? curAng - step * 0.5 : curAng + step * 0.5;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
    ctx.rotate(flip ? a - Math.PI * 0.5 : a + Math.PI * 0.5);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
    curAng += flip ? -step : step;
  }
  ctx.restore();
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
    // Crisp Vercel White Gallery: Cobalt, Electric Violet, Sky Cyan, Hot Coral, Ink Zinc (ZERO green, ZERO brown!)
    const repos = data.topRepos.slice(0, 5);
    const maxC = Math.max(1, repos[0]?.commits || 1);
    const langs = data.languages.slice(0, 3);
    const hasLangs = langs.length > 0;
    const langAreaH = hasLangs ? 42 : 0;
    const availH = Math.max(130, rect.h - langAreaH);

    const labelHead = 18;
    const rowBlockGap = Math.max(22, Math.min(28, Math.round(availH * 0.088)));
    const rowTileH = Math.max(
      14,
      Math.min(
        30,
        Math.floor(
          (availH - labelHead - (repos.length - 1) * rowBlockGap) /
            Math.max(1, repos.length)
        )
      )
    );
    const totalH = labelHead + repos.length * rowTileH + (repos.length - 1) * rowBlockGap;
    const startY = rect.y + Math.max(labelHead, (availH - totalH) * 0.5 + labelHead);

    const repoPalettes: Array<{
      stops: Array<[number, number, number]>;
      labelHex: string;
    }> = [
      { stops: [[96, 165, 250], [9, 87, 253], [6, 56, 178]], labelHex: "#0957FD" }, // Electric Cobalt
      { stops: [[196, 181, 253], [124, 58, 237], [91, 33, 182]], labelHex: "#6D28D9" }, // Electric Violet
      { stops: [[125, 211, 252], [14, 165, 233], [3, 105, 161]], labelHex: "#0284C7" }, // Cyan Sky
      { stops: [[253, 164, 175], [244, 63, 94], [190, 18, 60]], labelHex: "#E11D48" }, // Hot Rose Coral
      { stops: [[161, 161, 170], [63, 63, 70], [24, 24, 27]], labelHex: "#3F3F46" }, // Ink Zinc
    ];

    const hRow =
      pointer && pointer.y >= startY - labelHead && pointer.y <= startY + totalH
        ? Math.max(
            0,
            Math.min(
              repos.length - 1,
              Math.floor((pointer.y - startY + rowBlockGap * 0.5) / (rowTileH + rowBlockGap))
            )
          )
        : -1;

    ctx.font = `600 12px ${sansFont}`;

    for (let i = 0; i < repos.length; i++) {
      const repo = repos[i];
      const pal = repoPalettes[i] ?? repoPalettes[4];
      const isTop = i === 0;
      const isHov = i === hRow;
      const y = startY + i * (rowTileH + rowBlockGap);
      const countCols = Math.max(2, Math.round((repo.commits / maxC) * cols));

      if (isHov) {
        hoverReadout = `${repo.name} · ${formatNumber(repo.commits)} commits (${formatPercent(
          repo.share
        )})`;
      }

      ctx.textAlign = "left";
      ctx.textBaseline = "bottom";
      ctx.fillStyle = isTop || isHov ? surf.fg : surf.muted;
      ctx.fillText(repo.name, rect.x, y - 5);

      ctx.textAlign = "right";
      ctx.fillStyle = pal.labelHex;
      ctx.fillText(
        `${formatNumber(repo.commits)} · ${formatPercent(repo.share)}`,
        rect.x + rect.w,
        y - 5
      );

      for (let col = 0; col < countCols; col++) {
        const x = rect.x + col * (tileW + gap);
        const enter = easeOutCubic((enterSec - (i * 0.055 + col * 0.025)) / 0.44);
        const flow = Math.sin(col * 0.65 - t * (1.7 - i * 0.14) + i) * 0.16;
        const prog = (col + 1) / Math.max(1, countCols);
        const u = Math.max(0.1, Math.min(1, 0.25 + prog * 0.65 + flow + (isHov ? 0.22 : 0)));
        const bg = multiStopRgb(pal.stops, u);
        drawBlock(ctx, x, y, tileW, rowTileH, r, enter, bg);
      }
    }

    if (hasLangs) {
      const barY = rect.y + rect.h - 30;
      const barH = 8;
      const segGap = 4;
      const totalShare = langs.reduce((s, l) => s + l.share, 0) || 1;
      const barEnter = easeOutCubic((enterSec - 0.24) / 0.5);
      let bx = rect.x;
      const langColors = ["#0957FD", "#7C3AED", "#F43F5E"];

      langs.forEach((lang, idx) => {
        const segW = Math.max(
          10,
          (rect.w - segGap * (langs.length - 1)) * (lang.share / totalShare) * barEnter
        );
        ctx.fillStyle = langColors[idx] ?? "#3F3F46";
        ctx.beginPath();
        ctx.roundRect(bx, barY, segW, barH, 4);
        ctx.fill();
        bx += segW + segGap;
      });

      drawLegendSwatches(
        ctx,
        rect.x,
        barY + 21,
        langs.map((l, idx) => ({
          color: langColors[idx] ?? "#3F3F46",
          label: `${l.name} ${formatPercent(l.share)}`,
        })),
        surf.muted,
        sansFont
      );
    }
  } else if (kind === "hours") {
    // PRECISION CHRONOGRAPH 24H ARC DIAL (guided by Nick's watch-arc reference)
    // Outer radial tick ring + concentric shipping session arc bands + soft blue peak sector +
    // inner 24h hub + razor-sharp clock needle pointing through peak hour / cursor!
    const byHour = data.rhythm.byHour || Array(24).fill(0);
    const maxH = Math.max(1, ...byHour);
    let peakH = data.rhythm.peakHour;
    for (let h = 0; h < 24; h++) {
      if ((byHour[h] || 0) > (byHour[peakH] || 0)) peakH = h;
    }

    // Find peak 3-hour window start
    let peakWinStart = 17;
    let peakWinSum = -1;
    for (let h = 0; h < 24; h++) {
      const s =
        (byHour[h] || 0) + (byHour[(h + 1) % 24] || 0) + (byHour[(h + 2) % 24] || 0);
      if (s > peakWinSum) {
        peakWinSum = s;
        peakWinStart = h;
      }
    }
    const peakWinEnd = peakWinStart + 3;

    const cx = rect.x + rect.w * 0.5;
    const cy = rect.y + rect.h * 0.51;
    const outerR = Math.min(rect.w * 0.45, rect.h * 0.45);
    const arcR = outerR * 0.78;
    const arcThick = Math.max(15, outerR * 0.145);
    const innerHubR = outerR * 0.34;
    const hourToAngle = (h: number) => -Math.PI * 0.5 + (h / 24) * Math.PI * 2;
    const dialEnter = easeOutCubic(enterSec / 0.65);

    // Pointer hover angle -> live hour inspection
    let hovHour = -1;
    let hovAngle = -1;
    if (pointer) {
      const dx = pointer.x - cx;
      const dy = pointer.y - cy;
      const dist = Math.hypot(dx, dy);
      if (dist >= innerHubR * 0.5 && dist <= outerR * 1.15) {
        const ang = Math.atan2(dy, dx);
        hovAngle = ang;
        let norm = ang + Math.PI * 0.5;
        if (norm < 0) norm += Math.PI * 2;
        hovHour = Math.floor((norm / (Math.PI * 2)) * 24) % 24;
        hoverReadout = `${formatHourClock(hovHour)} · ${formatNumber(byHour[hovHour] || 0)} commits`;
      }
    }

    // 1. Soft translucent Electric Cobalt highlight sector wedge behind Peak Window (reference hallmark!)
    const pkA0 = hourToAngle(peakWinStart);
    const pkA1 = hourToAngle(peakWinStart + (peakWinEnd - peakWinStart) * dialEnter);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, outerR * 0.99, pkA0, pkA1);
    ctx.arc(cx, cy, arcR - arcThick * 0.5, pkA1, pkA0, true);
    ctx.closePath();
    ctx.fillStyle = "rgba(9, 87, 253, 0.16)";
    ctx.fill();
    ctx.restore();

    // 2. Crisp outer boundary hairline circle & 48 precision watch ticks
    ctx.save();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 48; i++) {
      const ang = -Math.PI * 0.5 + (i / 48) * Math.PI * 2;
      const isMajor = i % 6 === 0; // every 3 hours
      const isHour = i % 2 === 0;
      const hIdx = Math.floor(i / 2);
      const count = isHour ? byHour[hIdx] || 0 : 0;
      const tickIn = isMajor
        ? outerR - 8
        : isHour
          ? outerR - (4 + (count / maxH) * 5)
          : outerR - 3;

      ctx.strokeStyle = isMajor
        ? "rgba(255, 255, 255, 0.36)"
        : count > maxH * 0.45
          ? "rgba(56, 189, 248, 0.55)"
          : "rgba(255, 255, 255, 0.14)";
      ctx.lineWidth = isMajor ? 1.5 : 1;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * tickIn, cy + Math.sin(ang) * tickIn);
      ctx.lineTo(cx + Math.cos(ang) * outerR, cy + Math.sin(ang) * outerR);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Outer ring perimeter labels (12a, 3a, 6a, 9a, 12p, 3p, 6p, 9p) in crisp Inter
    ctx.save();
    ctx.font = `500 10.5px ${sansFont}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const lblR = outerR - 18;
    for (let h = 0; h < 24; h += 3) {
      const ang = hourToAngle(h);
      const inPeak = h >= peakWinStart && h <= peakWinEnd;
      ctx.fillStyle = inPeak ? "#60A5FA" : "rgba(255, 255, 255, 0.48)";
      ctx.fillText(formatHourShort(h), cx + Math.cos(ang) * lblR, cy + Math.sin(ang) * lblR);
    }
    ctx.restore();

    // 4. Concentric shipping session arc bands (like watch calendar blocks!)
    // Session A: Morning / Midday cadence (8a -> 4p) in crisp metallic graphite/silver
    const sessions: Array<{
      start: number;
      end: number;
      color: string;
      textColor: string;
      label: string;
      glow?: string;
    }> = [
      {
        start: 8,
        end: 16,
        color: "#27272A",
        textColor: "#D4D4D8",
        label: "Day flow",
      },
      {
        start: 22,
        end: 25.5,
        color: "#1F1F24",
        textColor: "#A1A1AA",
        label: "Late night",
      },
      {
        start: peakWinStart,
        end: peakWinEnd,
        color: "#0957FD",
        textColor: "#FFFFFF",
        label: `Peak · ${peakWinSum}`,
        glow: "rgba(9, 87, 253, 0.55)",
      },
    ];

    for (const s of sessions) {
      const a0 = hourToAngle(s.start);
      const a1 = hourToAngle(s.start + (s.end - s.start) * dialEnter);
      ctx.save();
      if (s.glow) {
        ctx.shadowColor = s.glow;
        ctx.shadowBlur = 18;
      }
      ctx.strokeStyle = s.color;
      ctx.lineWidth = arcThick;
      ctx.lineCap = "butt";
      ctx.beginPath();
      ctx.arc(cx, cy, arcR, a0, a1);
      ctx.stroke();
      ctx.restore();

      // Radial boundary connector lines from inner hub to Peak arc edges (clean architectural reference touch)
      if (s.glow && dialEnter > 0.5) {
        ctx.save();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.36)";
        ctx.lineWidth = 1.25;
        [a0, a1].forEach((edgeA) => {
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(edgeA) * (innerHubR + 6), cy + Math.sin(edgeA) * (innerHubR + 6));
          ctx.lineTo(cx + Math.cos(edgeA) * (arcR - arcThick * 0.5), cy + Math.sin(edgeA) * (arcR - arcThick * 0.5));
          ctx.stroke();
        });
        ctx.restore();
      }
    }

    // 5. Inner subtle concentric 24h hub band
    ctx.save();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = Math.max(10, outerR * 0.085);
    ctx.beginPath();
    ctx.arc(cx, cy, innerHubR, -Math.PI * 1.15, Math.PI * 0.15);
    ctx.stroke();

    ctx.font = `500 9px ${sansFont}`;
    ctx.fillStyle = "rgba(255, 255, 255, 0.42)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("12a", cx, cy - innerHubR);
    ctx.fillText("6a", cx + innerHubR, cy);
    ctx.fillText("12p", cx, cy + innerHubR);
    ctx.fillText("6p", cx - innerHubR, cy);
    ctx.restore();

    // 6. Razor-thin precision clock needle pointing from center to inner edge of outer ring
    const gentleOsc = Math.sin(t * 0.9) * 0.05;
    const needleAngle = hovHour >= 0 ? hovAngle : hourToAngle(peakH) + gentleOsc;
    ctx.save();
    ctx.strokeStyle = "#FAFAFA";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - Math.cos(needleAngle) * 12, cy - Math.sin(needleAngle) * 12);
    ctx.lineTo(cx + Math.cos(needleAngle) * (arcR - arcThick * 0.5 - 2), cy + Math.sin(needleAngle) * (arcR - arcThick * 0.5 - 2));
    ctx.stroke();

    // Crisp outer indicator dot right outside the arc
    ctx.fillStyle = "#38BDF8";
    ctx.beginPath();
    ctx.arc(
      cx + Math.cos(needleAngle) * (arcR + arcThick * 0.5 + 4),
      cy + Math.sin(needleAngle) * (arcR + arcThick * 0.5 + 4),
      3,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Center hub jewel pin
    ctx.fillStyle = "#FAFAFA";
    ctx.beginPath();
    ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#09090B";
    ctx.beginPath();
    ctx.arc(cx, cy, 1.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Draw curved session labels on top so text is always crisp & unobstructed
    if (dialEnter > 0.72) {
      for (const s of sessions) {
        const a0 = hourToAngle(s.start);
        const a1 = hourToAngle(s.start + (s.end - s.start) * dialEnter);
        drawCurvedText(
          ctx,
          s.label,
          cx,
          cy,
          arcR,
          (a0 + a1) * 0.5,
          s.textColor,
          `600 10.5px ${sansFont}`
        );
      }
    }

    // 7. Crisp center digital time pill above hub
    const displayHour = hovHour >= 0 ? hovHour : peakH;
    ctx.save();
    ctx.font = `600 11.5px ${sansFont}`;
    ctx.fillStyle = "#FAFAFA";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(formatHourClock(displayHour), cx, cy - innerHubR * 0.45);
    ctx.font = `500 9.5px ${sansFont}`;
    ctx.fillStyle = "#38BDF8";
    ctx.fillText(`${byHour[displayHour] || 0} commits`, cx, cy + innerHubR * 0.48);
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
 * in any of the 4 Collector Editions (Cobalt, Electric, Ember, Paper) in 4:5 or 16:9.
 */
export function renderFullPosterToCanvas(
  canvas: HTMLCanvasElement,
  data: WrappedData,
  edition: PosterEdition,
  format: CardFormat
) {
  const width = format === "portrait" ? 1080 : 1200;
  const height = format === "portrait" ? 1350 : 675; // true 16:9!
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

  if (format === "portrait") {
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
