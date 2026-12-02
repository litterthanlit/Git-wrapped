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
    pageBg: "#07070A",
    pageGlow:
      "radial-gradient(68% 55% at 50% 30%, rgba(9, 87, 253, 0.22) 0%, rgba(255, 107, 43, 0.08) 45%, rgba(7, 7, 10, 0) 78%)",
    posterBg: "#0C0D12",
    posterGrad:
      "radial-gradient(85% 60% at 82% 24%, rgba(9, 87, 253, 0.28) 0%, rgba(9, 87, 253, 0) 64%), radial-gradient(70% 55% at 20% 42%, rgba(255, 107, 43, 0.14) 0%, rgba(255, 107, 43, 0) 62%), linear-gradient(180deg, #10121A 0%, #0A0B0F 100%)",
    posterBorder: "rgba(255, 255, 255, 0.11)",
    fg: "#FAFAF9",
    muted: "#C4C8D4",
    subtle: "#7D8598",
    accent: "#38BDF8",
    accentText: "#38BDF8",
    chromeBg: "rgba(255, 255, 255, 0.06)",
    chromeBorder: "rgba(255, 255, 255, 0.12)",
    chromeText: "#E4E6EE",
    primaryBtnBg: "#FAFAF9",
    primaryBtnText: "#0A0B0F",
    isLight: false,
    shadow:
      "0 1px 0 rgba(255,255,255,0.08) inset, 0 32px 84px -24px rgba(0, 0, 0, 0.9), 0 0 64px -24px rgba(9, 87, 253, 0.35)",
  },
  ember: {
    pageBg: "#0A0706",
    pageGlow:
      "radial-gradient(68% 55% at 50% 45%, rgba(255, 77, 28, 0.22) 0%, rgba(255, 46, 99, 0.1) 46%, rgba(10, 7, 6, 0) 78%)",
    posterBg: "#110C0A",
    posterGrad:
      "radial-gradient(85% 60% at 50% 62%, rgba(255, 77, 28, 0.24) 0%, rgba(255, 46, 99, 0.08) 46%, rgba(17, 12, 10, 0) 74%), linear-gradient(180deg, #150F0D 0%, #0D0908 100%)",
    posterBorder: "rgba(255, 184, 140, 0.14)",
    fg: "#FFFBF7",
    muted: "#D4C2B8",
    subtle: "#927B70",
    accent: "#FF6B2B",
    accentText: "#FF8C42",
    chromeBg: "rgba(255, 240, 230, 0.06)",
    chromeBorder: "rgba(255, 200, 170, 0.14)",
    chromeText: "#F2E6DF",
    primaryBtnBg: "#FF6B2B",
    primaryBtnText: "#0D0908",
    isLight: false,
    shadow:
      "0 1px 0 rgba(255,220,190,0.08) inset, 0 32px 84px -24px rgba(0, 0, 0, 0.9), 0 0 64px -24px rgba(255, 77, 28, 0.32)",
  },
  electric: {
    pageBg: "#051B5C",
    pageGlow:
      "radial-gradient(75% 65% at 50% 35%, rgba(9, 87, 253, 0.55) 0%, rgba(56, 189, 248, 0.18) 48%, rgba(5, 27, 92, 0) 80%)",
    posterBg: "#0957FD",
    posterGrad:
      "radial-gradient(90% 65% at 80% 18%, rgba(96, 185, 255, 0.45) 0%, rgba(9, 87, 253, 0) 62%), linear-gradient(165deg, #1464FF 0%, #0957FD 52%, #053BBF 100%)",
    posterBorder: "rgba(255, 255, 255, 0.26)",
    fg: "#FFFFFF",
    muted: "rgba(255, 255, 255, 0.86)",
    subtle: "rgba(220, 236, 255, 0.72)",
    accent: "#FEF08A",
    accentText: "#FEF08A",
    chromeBg: "rgba(255, 255, 255, 0.12)",
    chromeBorder: "rgba(255, 255, 255, 0.22)",
    chromeText: "#FFFFFF",
    primaryBtnBg: "#FFFFFF",
    primaryBtnText: "#063EC2",
    isLight: false,
    shadow:
      "0 1px 0 rgba(255,255,255,0.32) inset, 0 36px 90px -24px rgba(2, 16, 64, 0.85), 0 0 80px -20px rgba(9, 87, 253, 0.6)",
  },
  paper: {
    pageBg: "#EAE5DC",
    pageGlow:
      "radial-gradient(70% 60% at 50% 25%, rgba(255, 255, 255, 0.7) 0%, rgba(234, 229, 220, 0) 75%)",
    posterBg: "#F7F4EE",
    posterGrad:
      "radial-gradient(85% 55% at 18% 12%, rgba(9, 87, 253, 0.06) 0%, rgba(247, 244, 238, 0) 58%), radial-gradient(70% 55% at 88% 82%, rgba(255, 77, 28, 0.06) 0%, rgba(247, 244, 238, 0) 60%), linear-gradient(180deg, #FAF8F4 0%, #F4F0E8 100%)",
    posterBorder: "#DED8CE",
    fg: "#11100E",
    muted: "#4F4A44",
    subtle: "#7F786E",
    accent: "#0957FD",
    accentText: "#0957FD",
    chromeBg: "#FFFFFF",
    chromeBorder: "#D9D3C8",
    chromeText: "#1A1815",
    primaryBtnBg: "#11100E",
    primaryBtnText: "#FAF8F4",
    isLight: true,
    shadow:
      "0 1px 0 rgba(255,255,255,0.9) inset, 0 28px 70px -24px rgba(17, 15, 13, 0.18), 0 2px 6px rgba(17,15,13,0.06)",
  },
  dusk: {
    pageBg: "#070814",
    pageGlow:
      "radial-gradient(68% 58% at 45% 42%, rgba(99, 102, 241, 0.24) 0%, rgba(255, 107, 43, 0.14) 50%, rgba(7, 8, 20, 0) 78%)",
    posterBg: "#0B0D1D",
    posterGrad:
      "radial-gradient(75% 60% at 24% 48%, rgba(255, 107, 43, 0.22) 0%, rgba(255, 107, 43, 0) 60%), radial-gradient(80% 60% at 78% 28%, rgba(99, 102, 241, 0.26) 0%, rgba(11, 13, 29, 0) 68%), linear-gradient(180deg, #10132B 0%, #090B17 100%)",
    posterBorder: "rgba(180, 190, 255, 0.15)",
    fg: "#F8FAFC",
    muted: "#C4CBE0",
    subtle: "#818AA8",
    accent: "#FB923C",
    accentText: "#FBBF24",
    chromeBg: "rgba(255, 255, 255, 0.06)",
    chromeBorder: "rgba(180, 190, 255, 0.15)",
    chromeText: "#E6E9F5",
    primaryBtnBg: "#FBBF24",
    primaryBtnText: "#0B0D1D",
    isLight: false,
    shadow:
      "0 1px 0 rgba(200,210,255,0.08) inset, 0 32px 84px -24px rgba(0, 0, 0, 0.9), 0 0 64px -24px rgba(99, 102, 241, 0.35)",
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
    ctx.shadowBlur = 16;
  }
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(ox, oy, sw, sh, rad);
  ctx.fill();
  ctx.restore();

  // Crisp subtle top bevel sheen so blocks feel physical & sculptural
  if (highlightTop && scale > 0.6) {
    ctx.save();
    ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
    ctx.beginPath();
    ctx.roundRect(ox + 1.5, oy + 1, Math.max(0, sw - 3), Math.min(3, sh * 0.16), 2);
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
  monoFont: string
) {
  ctx.save();
  ctx.font = `500 10.5px ${monoFont}`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  let cx = x;
  for (const item of items) {
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.roundRect(cx, y - 4, 8.5, 8.5, 2.5);
    ctx.fill();
    cx += 13.5;
    ctx.fillStyle = textColor;
    ctx.fillText(item.label, cx, y + 0.5);
    cx += ctx.measureText(item.label).width + 16;
  }
  ctx.restore();
}

function formatHourShort(h: number): string {
  if (h === 0) return "12a";
  if (h === 12) return "12p";
  return h < 12 ? `${h}a` : `${h - 12}p`;
}

/**
 * Dynamic, colorful, editorial-grade kinetic visualization renderer.
 * Every chapter has its own unmistakable visual metaphor & curated color palette:
 * - horizon: Kinetic Solar-Amber -> Electric-Cobalt sculptural wave (adapts to all 4 collector editions)
 * - streak: Molten Thermal LED Matrix with travelling ember pulse & solar-gold peak halo
 * - months: Full-Bleed Electric Cobalt frosted glass monoliths + luminous peak spire
 * - repos: Swiss Gallery Paper multi-ink Braun-inspired repo tracks + vivid language bar
 * - hours: Kinetic 24-Hour Radial Dusk Clock with glowing sunset peak quadrant & radar sweep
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
  const monoFont =
    (typeof document !== "undefined" &&
      getComputedStyle(document.documentElement)
        .getPropertyValue("--font-mono")
        .trim()) ||
    "ui-monospace, SFMono-Regular, Menlo, monospace";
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

  const t = timeSec * 0.95; // expressive, living cadence
  let hoverReadout: string | null = null;

  if (kind === "horizon") {
    const legendH = 22;
    const axisH = 22;
    const availH = Math.max(120, rect.h - legendH - axisH);
    const tileH = (availH - gap * (rows - 1)) / rows;
    const gridH = rows * tileH + (rows - 1) * gap;
    const startY = rect.y + legendH + (availH - gridH) * 0.5;
    const baseY = startY + gridH;

    // Palette adapts cleanly across all 4 Collector Editions (cobalt, electric, ember, paper)
    const isElectric = mood === "electric";
    const isEmber = mood === "ember";
    const isPaper = mood === "paper";

    const springSwatch = isElectric
      ? "#FEF08A"
      : isEmber
        ? "#FACC15"
        : isPaper
          ? "#FF4D1C"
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
      monoFont
    );

    const fontSize = Math.max(8.5, Math.min(11, Math.min(tileH * 0.38, tileW * 0.28)));
    ctx.font = `600 ${fontSize.toFixed(1)}px ${monoFont}`;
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
            if (col === peakCol && row === topR) glow = "rgba(255, 255, 255, 0.55)";
          } else if (isSpringPeak) {
            bg = multiStopRgb([[253, 224, 71], [254, 240, 138], [255, 251, 235]], u);
            fg = "#063EC2";
          } else {
            bg = `rgba(255, 255, 255, ${(0.22 + u * 0.32).toFixed(2)})`;
            fg = "#FFFFFF";
          }
        } else if (isEmber) {
          if (isBlueBand) {
            bg = multiStopRgb([[185, 28, 28], [255, 77, 28], [255, 168, 0], [254, 240, 138]], u);
            fg = u > 0.62 ? "#110C0A" : "#FFFFFF";
            if (col === peakCol && row === topR) glow = "rgba(255, 153, 0, 0.55)";
          } else if (isSpringPeak) {
            bg = multiStopRgb([[120, 53, 15], [245, 158, 11], [253, 224, 71]], u);
            fg = "#110C0A";
          } else {
            bg = multiStopRgb([[38, 28, 24], [68, 52, 46], [110, 88, 78]], u);
            fg = "#FFFBF7";
          }
        } else if (isPaper) {
          if (isBlueBand) {
            bg = multiStopRgb([[96, 165, 250], [9, 87, 253], [6, 56, 178]], u);
            fg = "#FFFFFF";
          } else if (isSpringPeak) {
            bg = multiStopRgb([[253, 186, 116], [255, 77, 28], [217, 45, 0]], u);
            fg = "#FFFFFF";
          } else {
            bg = multiStopRgb([[226, 220, 210], [186, 177, 164], [38, 35, 32]], u * 0.8);
            fg = "#FAF8F4";
          }
        } else {
          // Signature Cobalt Edition: Warm Solar Amber spring -> Electric Cobalt & Cyan crescendo
          if (isBlueBand) {
            bg = multiStopRgb([[15, 42, 118], [9, 87, 253], [56, 189, 248], [186, 230, 253]], u);
            fg = u > 0.68 ? "#071026" : "#FFFFFF";
            if (col === peakCol && row === topR) glow = "rgba(56, 189, 248, 0.65)";
          } else if (isSpringPeak) {
            bg = multiStopRgb([[124, 45, 18], [234, 88, 12], [255, 128, 56], [254, 215, 170]], u);
            fg = u > 0.65 ? "#1A0B05" : "#FFFFFF";
            if (col === 3 && row === topR) glow = "rgba(255, 107, 43, 0.45)";
          } else {
            bg = multiStopRgb([[30, 32, 42], [56, 60, 76], [116, 122, 144]], u);
            fg = "#FAFAF9";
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

      ctx.font = `600 10px ${monoFont}`;
      ctx.fillStyle = col === peakCol || isHovCol ? surf.fg : surf.subtle;
      ctx.fillText(m.month.slice(0, 1), x + tileW * 0.5, baseY + 14);
      ctx.font = `600 ${fontSize.toFixed(1)}px ${monoFont}`;
    }
  } else if (kind === "streak") {
    // Molten Thermal LED Matrix: 96 chronological buckets + solar-gold peak + travelling ember ribbon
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
        { color: "#4E3E36", label: "Active" },
        { color: "#FACC15", label: `Peak (${data.calendar.peakDay.count})` },
        { color: "#FF4D1C", label: `${data.totals.longestStreak.days}d molten streak` },
      ],
      surf.subtle,
      monoFont
    );

    const fontSize = Math.max(8.5, Math.min(10.5, Math.min(tileH * 0.38, tileW * 0.27)));
    ctx.font = `600 ${fontSize.toFixed(1)}px ${monoFont}`;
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
    const runnerPos = ((t * 5.2) % (streakLen + 8)) - 4; // travelling luminous ember pulse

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

      // Subtle resting socket for zero-count days so the matrix feels like a precision instrument
      if (b.count === 0 && !b.inStreak) {
        ctx.fillStyle = "rgba(255, 220, 200, 0.035)";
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

        // Thermal ribbon: Deep Crimson -> Signal Vermilion -> Hot Coral -> Amber -> Solar Gold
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
        const fg = u > 0.58 ? "#140A06" : "#FFFFFF";
        const glow =
          pulseBoost > 0.16 || i === lastStreakIdx
            ? "rgba(255, 140, 30, 0.55)"
            : undefined;

        let label: string | undefined;
        if (i === firstStreakIdx) {
          label = formatShortDate(data.totals.longestStreak.startDate)
            .split(" ")[0]
            .toUpperCase();
        } else if (i === lastStreakIdx) {
          label = `${data.totals.longestStreak.days}d`;
        }
        drawBlock(ctx, x, y, tileW, tileH, r, enter, bg, fg, label, glow, true);
      } else if (b.isPeakDay) {
        // Blazing Solar Gold peak day with subtle breathing halo
        const pulse = 0.5 + 0.5 * Math.sin(t * 2.8);
        ctx.save();
        ctx.strokeStyle = `rgba(250, 204, 21, ${(0.25 + pulse * 0.45).toFixed(2)})`;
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
          "#140B05",
          String(data.calendar.peakDay.count),
          "rgba(250, 204, 21, 0.65)",
          true
        );
      } else {
        const u = Math.max(0.08, Math.min(1, 0.15 + vol * 0.78 + (isHov ? 0.25 : 0)));
        const bg = multiStopRgb(
          [
            [42, 32, 28],
            [74, 55, 47],
            [126, 92, 76],
            [180, 134, 108],
          ],
          u
        );
        drawBlock(ctx, x, y, tileW, tileH, r, enter, bg);
      }

      if (isHov && b.startDate) {
        hoverReadout = `${formatShortDate(b.startDate)} · ${formatNumber(b.count)}`;
      }
    }

    ctx.font = `500 10px ${monoFont}`;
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
    // Full-Bleed Electric Cobalt: frosted translucent glass pillars + blazing white November peak beam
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

    // Soft vertical luminous beam behind Peak Month column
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

    // Crisp white translucent average reference line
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
    ctx.font = `600 10px ${monoFont}`;
    ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText(`avg ${formatNumber(avgM)}/mo`, rect.x, avgY - 4);
    ctx.restore();

    const fontSize = Math.max(8.5, Math.min(10.5, Math.min(tileH * 0.38, tileW * 0.28)));
    ctx.font = `600 ${fontSize.toFixed(1)}px ${monoFont}`;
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
          if (isTopBlock) glow = "rgba(254, 240, 138, 0.6)";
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

      ctx.font = `600 10px ${monoFont}`;
      ctx.fillStyle = isPeak ? "#FEF08A" : isHov ? "#FFFFFF" : "rgba(255, 255, 255, 0.65)";
      ctx.fillText(m.month.slice(0, 1), x + tileW * 0.5, baseY + 14);
      ctx.font = `600 ${fontSize.toFixed(1)}px ${monoFont}`;
    }
  } else if (kind === "repos") {
    // Swiss Gallery Paper: Braun-inspired multi-ink repo tracks + vivid color-coded language bar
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

    // Curated Swiss Graphic Print palette — one clean ink per repository
    const repoPalettes: Array<{
      stops: Array<[number, number, number]>;
      labelHex: string;
    }> = [
      { stops: [[96, 165, 250], [9, 87, 253], [6, 56, 178]], labelHex: "#0957FD" }, // Cobalt
      { stops: [[253, 164, 130], [255, 77, 28], [194, 42, 4]], labelHex: "#D9380E" }, // Vermilion
      { stops: [[110, 231, 183], [0, 163, 108], [4, 120, 87]], labelHex: "#00875A" }, // Emerald
      { stops: [[252, 211, 77], [229, 148, 0], [180, 105, 0]], labelHex: "#B87300" }, // Ochre Amber
      { stops: [[140, 134, 126], [56, 52, 48], [23, 20, 18]], labelHex: "#4F4A44" }, // Ink Charcoal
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

    ctx.font = `600 11.5px ${monoFont}`;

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
      const langColors = ["#0957FD", "#E59400", "#FF4D1C"];

      langs.forEach((lang, idx) => {
        const segW = Math.max(
          10,
          (rect.w - segGap * (langs.length - 1)) * (lang.share / totalShare) * barEnter
        );
        ctx.fillStyle = langColors[idx] ?? "#4F4A44";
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
          color: langColors[idx] ?? "#4F4A44",
          label: `${l.name} ${formatPercent(l.share)}`,
        })),
        surf.muted,
        monoFont
      );
    }
  } else if (kind === "hours") {
    // KINETIC 24-HOUR RADIAL DUSK CLOCK!
    // Unforgettable distinct visual metaphor: 24 glowing radial wedges around a twilight dial
    const byHour = data.rhythm.byHour || Array(24).fill(0);
    const maxH = Math.max(1, ...byHour);
    let peakH = data.rhythm.peakHour;
    for (let h = 0; h < 24; h++) {
      if ((byHour[h] || 0) > (byHour[peakH] || 0)) peakH = h;
    }

    const cx = rect.x + rect.w * 0.5;
    const cy = rect.y + rect.h * 0.52;
    const maxR = Math.min(rect.w * 0.44, rect.h * 0.42);
    const innerR = maxR * 0.36;
    const outerSpan = maxR - innerR;

    // Quiet inline legend at top-left
    drawLegendSwatches(
      ctx,
      rect.x,
      rect.y + 8,
      [
        { color: "#6366F1", label: "24h cadence" },
        { color: "#FF6B2B", label: `Peak ${data.rhythm.peakWindowLabel.replace(" – ", "–")}` },
      ],
      surf.subtle,
      monoFont
    );

    // Subtle concentric twilight guide rings
    ctx.save();
    [0.36, 0.68, 1.0].forEach((frac, idx) => {
      ctx.strokeStyle =
        idx === 0 ? "rgba(255, 255, 255, 0.14)" : "rgba(180, 195, 255, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, maxR * frac, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.restore();

    // Pointer hit-testing by polar angle
    let hovHour = -1;
    if (pointer) {
      const dx = pointer.x - cx;
      const dy = pointer.y - cy;
      const dist = Math.hypot(dx, dy);
      if (dist >= innerR * 0.7 && dist <= maxR * 1.18) {
        let ang = Math.atan2(dy, dx) + Math.PI * 0.5; // 0 = top (12a)
        if (ang < 0) ang += Math.PI * 2;
        hovHour = Math.floor((ang / (Math.PI * 2)) * 24) % 24;
      }
    }

    // Subtle sweeping dusk radar beam
    const sweepAngle = -Math.PI * 0.5 + ((t * 0.45) % 1) * Math.PI * 2;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, maxR * 1.02, sweepAngle - 0.38, sweepAngle);
    ctx.closePath();
    const sweepGrad = ctx.createRadialGradient(cx, cy, innerR, cx, cy, maxR);
    sweepGrad.addColorStop(0, "rgba(251, 146, 60, 0.0)");
    sweepGrad.addColorStop(1, "rgba(251, 146, 60, 0.13)");
    ctx.fillStyle = sweepGrad;
    ctx.fill();
    ctx.restore();

    // Draw 24 radial rounded bars
    const stepAng = (Math.PI * 2) / 24;
    for (let h = 0; h < 24; h++) {
      const count = byHour[h] || 0;
      const angle = -Math.PI * 0.5 + h * stepAng;
      const enter = easeOutCubic((enterSec - h * 0.022) / 0.52);
      const norm = count === 0 ? 0.06 : Math.max(0.16, Math.pow(count / maxH, 0.72));
      const breath = Math.sin(h * 0.55 - t * 1.6) * 0.04;
      const barLen = outerSpan * Math.min(1.02, (norm + breath) * enter);

      const distToPeak = Math.min(
        Math.abs(h - peakH),
        24 - Math.abs(h - peakH)
      );
      const isPeakBand = distToPeak <= 2 && count >= maxH * 0.28;
      const isHov = h === hovHour;

      if (isHov) {
        hoverReadout = `${formatHourShort(h)}–${formatHourShort((h + 1) % 24)} · ${formatNumber(
          count
        )} commits`;
      }

      const barThickness = Math.max(5.5, Math.min(11, maxR * 0.072));
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);

      let fill: string;
      if (isPeakBand) {
        const u = Math.min(1, norm + (isHov ? 0.25 : 0));
        fill = multiStopRgb(
          [
            [234, 88, 12],
            [255, 107, 43],
            [251, 191, 36],
            [254, 240, 138],
          ],
          u
        );
        if (h === peakH || isHov) {
          ctx.shadowColor = "rgba(251, 146, 60, 0.75)";
          ctx.shadowBlur = 16;
        }
      } else if (count === 0) {
        fill = "rgba(129, 138, 168, 0.16)";
      } else {
        const u = Math.min(1, norm + (isHov ? 0.3 : 0));
        fill = multiStopRgb(
          [
            [49, 46, 129],
            [99, 102, 241],
            [129, 140, 248],
            [199, 210, 254],
          ],
          u
        );
      }

      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.roundRect(innerR + 3, -barThickness * 0.5, Math.max(4, barLen), barThickness, barThickness * 0.5);
      ctx.fill();
      ctx.restore();
    }

    // Crisp cardinal clock labels around outer rim
    const cardinals: Array<{ h: number; label: string; highlight?: boolean }> = [
      { h: 0, label: "12a" },
      { h: 6, label: "6a" },
      { h: 12, label: "12p" },
      { h: 18, label: "6p", highlight: true },
    ];
    ctx.font = `600 11px ${monoFont}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const labelR = maxR + 17;
    for (const c of cardinals) {
      const ang = -Math.PI * 0.5 + c.h * stepAng;
      ctx.fillStyle = c.highlight ? "#FBBF24" : surf.subtle;
      ctx.fillText(c.label, cx + Math.cos(ang) * labelR, cy + Math.sin(ang) * labelR);
    }

    // Center dial readout (shows hovered hour or peak hour live!)
    const activeH = hovHour >= 0 ? hovHour : peakH;
    const activeVal = byHour[activeH] || 0;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = surf.fg;
    ctx.font = `600 ${Math.round(Math.max(18, innerR * 0.46))}px ${sansFont}`;
    ctx.fillText(String(activeVal), cx, cy - 7);
    ctx.fillStyle = hovHour >= 0 ? "#FBBF24" : surf.subtle;
    ctx.font = `600 9.5px ${monoFont}`;
    ctx.fillText(
      hovHour >= 0 ? formatHourShort(activeH).toUpperCase() : "PEAK HR",
      cx,
      cy + 12
    );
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
 * Exports a collectible 2x high-DPI PNG poster in any of the 4 Collector Editions
 * (Cobalt, Electric, Ember, Paper) in 4:5 Portrait or 16:9 Wide.
 */
export function renderFullPosterToCanvas(
  canvas: HTMLCanvasElement,
  data: WrappedData,
  edition: PosterEdition,
  format: CardFormat
) {
  const width = format === "portrait" ? 1080 : 1200;
  const height = format === "portrait" ? 1350 : 630;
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
    "Inter, system-ui, -apple-system, sans-serif";
  const mono =
    (typeof document !== "undefined" &&
      getComputedStyle(document.documentElement)
        .getPropertyValue("--font-mono")
        .trim()) ||
    "ui-monospace, SFMono-Regular, monospace";

  // Rich editorial poster background + atmospheric radial glow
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
    const g1 = ctx.createRadialGradient(width * 0.8, height * 0.25, 20, width * 0.8, height * 0.25, width * 0.65);
    g1.addColorStop(0, "rgba(9, 87, 253, 0.30)");
    g1.addColorStop(1, "rgba(9, 87, 253, 0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, width, height);

    const g2 = ctx.createRadialGradient(width * 0.22, height * 0.42, 20, width * 0.22, height * 0.42, width * 0.55);
    g2.addColorStop(0, "rgba(255, 107, 43, 0.16)");
    g2.addColorStop(1, "rgba(255, 107, 43, 0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, width, height);
  } else if (edition === "ember") {
    const g1 = ctx.createRadialGradient(width * 0.5, height * 0.55, 20, width * 0.5, height * 0.55, width * 0.7);
    g1.addColorStop(0, "rgba(255, 77, 28, 0.28)");
    g1.addColorStop(0.5, "rgba(255, 46, 99, 0.10)");
    g1.addColorStop(1, "rgba(17, 12, 10, 0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, width, height);
  } else if (edition === "paper") {
    const g1 = ctx.createRadialGradient(width * 0.18, height * 0.14, 20, width * 0.18, height * 0.14, width * 0.6);
    g1.addColorStop(0, "rgba(9, 87, 253, 0.06)");
    g1.addColorStop(1, "rgba(247, 244, 238, 0)");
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
    ctx.font = `500 20px ${mono}`;
    const yearStr = `GIT WRAPPED ${data.year}`;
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
      ctx.font = `500 17px ${mono}`;
      ctx.fillText(st.label, sx, stripY + 66);
    });
  } else {
    const pad = 52;
    ctx.textBaseline = "top";
    ctx.textAlign = "left";

    ctx.fillStyle = surf.fg;
    ctx.font = `600 20px ${sans}`;
    ctx.fillText(`@${data.user.login}`, pad, pad);
    ctx.fillStyle = surf.subtle;
    ctx.font = `500 18px ${mono}`;
    const yearStr = `GIT WRAPPED ${data.year}`;
    ctx.fillText(yearStr, width - pad - ctx.measureText(yearStr).width, pad + 2);

    drawLittField(ctx, "horizon", data, edition, 1.2, 2.0, {
      x: width * 0.46,
      y: pad + 36,
      w: width * 0.54 - pad,
      h: height - pad * 2 - 44,
    });

    const leftW = width * 0.42 - pad;
    let fs = 56;
    ctx.textAlign = "left";
    ctx.fillStyle = surf.fg;
    ctx.font = `600 ${fs}px ${sans}`;
    while (ctx.measureText(data.personality.archetype).width > leftW && fs > 34) {
      fs -= 2;
      ctx.font = `600 ${fs}px ${sans}`;
    }
    ctx.textBaseline = "alphabetic";
    ctx.fillText(data.personality.archetype, pad - 1, height - pad - 208);

    ctx.textBaseline = "top";
    ctx.fillStyle = surf.muted;
    ctx.font = `400 21px ${sans}`;
    wrapText(ctx, data.personality.tagline, leftW, 3).forEach((l, i) =>
      ctx.fillText(l, pad, height - pad - 190 + i * 30)
    );

    const stripY = height - pad - 86;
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
      ctx.font = `600 26px ${sans}`;
      ctx.fillText(st.val, sx, stripY + 18);

      ctx.fillStyle = surf.subtle;
      ctx.font = `500 14px ${mono}`;
      ctx.fillText(st.label, sx, stripY + 54);
    });

    const range = formatDateRange(
      data.totals.longestStreak.startDate,
      data.totals.longestStreak.endDate
    );
    ctx.fillStyle = surf.subtle;
    ctx.font = `500 14px ${mono}`;
    ctx.fillText(range, width - pad - ctx.measureText(range).width, height - pad - 14);
  }

  ctx.restore();
}
