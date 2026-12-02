import {
  formatCompact,
  formatDateRange,
  formatNumber,
  formatPercent,
  formatShortDate,
} from "@/lib/format";
import type { CardFormat, LittTheme, WrappedData } from "@/lib/types";

export type FieldKind = "horizon" | "streak" | "months" | "repos" | "hours";

interface Tone {
  bg: string;
  fg: string;
}

interface LittPalette {
  posterBg: string;
  posterBorder: string;
  fg: string;
  muted: string;
  subtle: string;
  accent: string;
  monoTones: [Tone, Tone, Tone, Tone];
  blueTones: [Tone, Tone, Tone, Tone];
}

const PALETTES: Record<LittTheme, LittPalette> = {
  dark: {
    posterBg: "#11100F",
    posterBorder: "#24211E",
    fg: "#F9F8F7",
    muted: "#B3ABA4",
    subtle: "#78716C",
    accent: "#3B82F6",
    monoTones: [
      { bg: "#1D1B19", fg: "#8A827B" },
      { bg: "#302C29", fg: "#C4BCB5" },
      { bg: "#504A45", fg: "#F2EEEA" },
      { bg: "#ECE8E3", fg: "#110F0D" },
    ],
    blueTones: [
      { bg: "#0E1F45", fg: "#7CA4FF" },
      { bg: "#133991", fg: "#CEDEFF" },
      { bg: "#0957FD", fg: "#FFFFFF" },
      { bg: "#548EFF", fg: "#0A0908" },
    ],
  },
  light: {
    posterBg: "#FFFFFF",
    posterBorder: "#E8E4E1",
    fg: "#110F0D",
    muted: "#57514C",
    subtle: "#8C857F",
    accent: "#0957FD",
    monoTones: [
      { bg: "#F2EFEA", fg: "#78716C" },
      { bg: "#E0DAD3", fg: "#443F3B" },
      { bg: "#B8B0A8", fg: "#110F0D" },
      { bg: "#171412", fg: "#F9F8F7" },
    ],
    blueTones: [
      { bg: "#E0EBFF", fg: "#0957FD" },
      { bg: "#BDD3FF", fg: "#083EB3" },
      { bg: "#0957FD", fg: "#FFFFFF" },
      { bg: "#073EBA", fg: "#FFFFFF" },
    ],
  },
};

function easeOutCubic(x: number): number {
  const c = Math.max(0, Math.min(1, x));
  return 1 - Math.pow(1 - c, 3);
}

function build12BinHours(
  byHour: number[]
): Array<{ count: number; startHour: number; label: string }> {
  const bins: Array<{ count: number; startHour: number; label: string }> = [];
  for (let h = 0; h < 24; h += 2) {
    const sum = (byHour[h] || 0) + (byHour[h + 1] || 0);
    const label =
      h === 0 ? "12a" : h === 12 ? "12p" : h < 12 ? `${h}a` : `${h - 12}p`;
    bins.push({ count: sum, startHour: h, label });
  }
  return bins;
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
  text?: string
) {
  if (scale <= 0.02) return;
  const sw = w * scale;
  const sh = h * scale;
  const ox = x + (w - sw) * 0.5;
  const oy = y + (h - sh) * 0.5;

  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(ox, oy, sw, sh, Math.min(r, sw * 0.5, sh * 0.5));
  ctx.fill();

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
    ctx.roundRect(cx, y - 4, 8, 8, 2);
    ctx.fill();
    cx += 13;
    ctx.fillStyle = textColor;
    ctx.fillText(item.label, cx, y + 0.5);
    cx += ctx.measureText(item.label).width + 16;
  }
  ctx.restore();
}

/**
 * Quiet, legible `litt` living block-mosaic renderer.
 * Spacious 12x8 tactile rounded blocks floating in open canvas, silent monochrome +
 * one earned `litt` blue (#0957fd), grounded by real chronological data, quiet inline keys,
 * and average/axis references so every plate reads in two seconds without needing to hover.
 */
export function drawLittField(
  ctx: CanvasRenderingContext2D,
  kind: FieldKind,
  data: WrappedData,
  theme: LittTheme,
  timeSec: number,
  enterSec: number,
  rect: { x: number; y: number; w: number; h: number },
  pointer?: { x: number; y: number } | null
): string | null {
  const pal = PALETTES[theme];
  const monoFont =
    (typeof document !== "undefined" &&
      getComputedStyle(document.documentElement)
        .getPropertyValue("--font-mono")
        .trim()) ||
    "ui-monospace, SFMono-Regular, Menlo, monospace";

  const cols = 12;
  const rows = kind === "repos" ? 5 : 8;
  const gap = Math.max(5, Math.round(rect.w / 76));
  const tileW = (rect.w - gap * (cols - 1)) / cols;
  const r = 4;

  const t = timeSec * 0.4;
  let hoverReadout: string | null = null;

  if (kind === "horizon") {
    // 12 months x 8 rows floating tide + quiet top legend & bottom month ticks
    const legendH = 22;
    const axisH = 20;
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
        { color: pal.monoTones[2].bg, label: "Jan–Jul" },
        { color: pal.blueTones[2].bg, label: `Aug–Dec (${data.totals.longestStreak.days}d streak)` },
      ],
      pal.subtle,
      monoFont
    );

    const fontSize = Math.max(8.5, Math.min(11, Math.min(tileH * 0.38, tileW * 0.28)));
    ctx.font = `500 ${fontSize.toFixed(1)}px ${monoFont}`;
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
      const norm = m.count === 0 ? 0 : Math.pow(m.count / maxM, 0.68);
      const spanRows = Math.max(1, Math.round(norm * (rows - 0.5)));
      const centerRow = rows * 0.52 + Math.sin(col * 0.55 - t * 0.85) * 0.28;
      const topR = Math.max(0, Math.round(centerRow - spanRows * 0.56));
      const botR = Math.min(rows - 1, topR + spanRows - 1);
      const isBlueBand = col >= 7 && col <= 11;
      const isHovCol = col === hCol;

      if (isHovCol) {
        hoverReadout = `${m.month} · ${formatNumber(m.count)}`;
      }

      for (let row = topR; row <= botR; row++) {
        const y = startY + row * (tileH + gap);
        const enter = easeOutCubic((enterSec - (col * 0.03 + (row - topR) * 0.02)) / 0.5);
        const breath = Math.sin(col * 0.65 - t * 1.05 + row * 0.4) * 0.14;
        const distFromMid = 1 - Math.abs(row - (topR + botR) * 0.5) / Math.max(1, spanRows * 0.65);
        const intensity = Math.max(
          0.14,
          Math.min(1, 0.25 + distFromMid * 0.62 + breath + (isHovCol ? 0.22 : 0))
        );

        const tones = isBlueBand ? pal.blueTones : pal.monoTones;
        const tone = tones[Math.max(0, Math.min(3, Math.floor(intensity * 3.99)))];

        let anchorText: string | undefined;
        if (col === peakCol && row === topR) {
          anchorText = formatCompact(m.count);
        } else if (col === 3 && row === topR && m.count > 0) {
          anchorText = formatCompact(m.count);
        } else if (isHovCol && row === topR && m.count > 0) {
          anchorText = formatCompact(m.count);
        }

        drawBlock(ctx, x, y, tileW, tileH, r, enter, tone.bg, tone.fg, anchorText);
      }

      // Quiet month ticks along bottom so left->right is immediately readable
      ctx.font = `500 10px ${monoFont}`;
      ctx.fillStyle = col === peakCol || isHovCol ? pal.fg : pal.subtle;
      ctx.fillText(m.month.slice(0, 1), x + tileW * 0.5, baseY + 13);
      ctx.font = `500 ${fontSize.toFixed(1)}px ${monoFont}`;
    }
  } else if (kind === "streak") {
    // Real chronological 96-bucket calendar (Jan -> Dec) from data.calendar.days
    const legendH = 22;
    const axisH = 20;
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
        { color: pal.monoTones[2].bg, label: "Active days" },
        { color: pal.monoTones[3].bg, label: `Peak (${data.calendar.peakDay.count})` },
        { color: pal.blueTones[2].bg, label: `${data.totals.longestStreak.days}d streak` },
      ],
      pal.subtle,
      monoFont
    );

    const fontSize = Math.max(8.5, Math.min(10.5, Math.min(tileH * 0.38, tileW * 0.27)));
    ctx.font = `500 ${fontSize.toFixed(1)}px ${monoFont}`;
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

    let hovIdx = -1;
    if (pointer) {
      const c = Math.floor((pointer.x - rect.x) / (tileW + gap));
      const rw = Math.floor((pointer.y - startY) / (tileH + gap));
      if (c >= 0 && c < cols && rw >= 0 && rw < rows) hovIdx = rw * cols + c;
    }

    for (let i = 0; i < buckets.length; i++) {
      const b = buckets[i];
      if (b.count === 0 && !b.inStreak) continue;

      const row = Math.floor(i / cols);
      const col = i % cols;
      const x = rect.x + col * (tileW + gap);
      const y = startY + row * (tileH + gap);

      const enter = easeOutCubic((enterSec - i * 0.005) / 0.45);
      const pulse = Math.sin(i * 0.32 - t * 1.25) * 0.1;
      const isHov = i === hovIdx;
      const vol = Math.pow(b.count / maxBucket, 0.55);

      if (b.inStreak) {
        const streakProg =
          (i - firstStreakIdx) / Math.max(1, lastStreakIdx - firstStreakIdx);
        const intensity = Math.min(
          1,
          0.35 + streakProg * 0.35 + vol * 0.28 + pulse + (isHov ? 0.2 : 0)
        );
        const tone = pal.blueTones[Math.max(0, Math.min(3, Math.floor(intensity * 3.99)))];
        let label: string | undefined;
        if (i === firstStreakIdx) {
          label = formatShortDate(data.totals.longestStreak.startDate)
            .split(" ")[0]
            .toUpperCase();
        } else if (i === lastStreakIdx) {
          label = `${data.totals.longestStreak.days}d`;
        }
        drawBlock(ctx, x, y, tileW, tileH, r, enter, tone.bg, tone.fg, label);
      } else if (b.isPeakDay) {
        const tone = pal.monoTones[3];
        drawBlock(
          ctx,
          x,
          y,
          tileW,
          tileH,
          r,
          enter,
          tone.bg,
          tone.fg,
          String(data.calendar.peakDay.count)
        );
      } else {
        const intensity = Math.max(
          0.08,
          Math.min(0.76, 0.14 + vol * 0.62 + pulse + (isHov ? 0.22 : 0))
        );
        const tone = pal.monoTones[Math.max(0, Math.min(2, Math.floor(intensity * 3.2)))];
        drawBlock(ctx, x, y, tileW, tileH, r, enter, tone.bg);
      }

      if (isHov && b.startDate) {
        hoverReadout = `${formatShortDate(b.startDate)} · ${formatNumber(b.count)}`;
      }
    }

    // Quiet chronological anchors below matrix
    ctx.font = `500 10px ${monoFont}`;
    ctx.fillStyle = pal.subtle;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillText("Jan 1", rect.x, baseY + 13);
    ctx.textAlign = "center";
    ctx.fillText("Chronological year (each block ≈ 3.5 days)", rect.x + rect.w * 0.5, baseY + 13);
    ctx.textAlign = "right";
    const lastDate = data.calendar.days[data.calendar.days.length - 1]?.date;
    ctx.fillText(lastDate ? formatShortDate(lastDate) : "Dec 31", rect.x + rect.w, baseY + 13);
  } else if (kind === "months") {
    // 12 monthly stacked block columns + subtle monthly average reference hairline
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

    // Quiet dashed average reference line
    const avgNorm = Math.pow(avgM / maxM, 0.74);
    const avgY = baseY - avgNorm * gridH;
    ctx.save();
    ctx.strokeStyle = pal.posterBorder;
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(rect.x, avgY);
    ctx.lineTo(rect.x + rect.w, avgY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = `500 10px ${monoFont}`;
    ctx.fillStyle = pal.subtle;
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText(`avg ${formatNumber(avgM)}/mo`, rect.x, avgY - 4);
    ctx.restore();

    const fontSize = Math.max(8.5, Math.min(10.5, Math.min(tileH * 0.38, tileW * 0.28)));
    ctx.font = `500 ${fontSize.toFixed(1)}px ${monoFont}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const hCol =
      pointer && pointer.x >= rect.x && pointer.x <= rect.x + rect.w
        ? Math.max(0, Math.min(11, Math.floor((pointer.x - rect.x) / (tileW + gap))))
        : -1;

    for (let col = 0; col < 12; col++) {
      const m = months[col] || { month: "", count: 0 };
      const x = rect.x + col * (tileW + gap);
      const isPeak = col === data.calendar.peakMonth.monthIndex;
      const isHov = col === hCol;
      const norm = m.count === 0 ? 0 : Math.pow(m.count / maxM, 0.74);
      const countRows = m.count === 0 ? 1 : Math.max(1, Math.round(norm * rows));

      if (isHov) hoverReadout = `${m.month} · ${formatNumber(m.count)}`;

      for (let k = 0; k < countRows; k++) {
        const row = rows - 1 - k;
        const y = topY + row * (tileH + gap);
        const enter = easeOutCubic((enterSec - (col * 0.03 + k * 0.035)) / 0.46);
        const hFrac = (k + 1) / Math.max(1, countRows);
        const shimmer = Math.sin(col * 0.6 - t * 1.15 + k * 0.5) * 0.08;
        const intensity = Math.max(
          0.14,
          Math.min(1, 0.24 + hFrac * 0.7 + shimmer + (isHov ? 0.2 : 0))
        );
        const tones = isPeak ? pal.blueTones : pal.monoTones;
        const tone = tones[Math.max(0, Math.min(3, Math.floor(intensity * 3.99)))];

        // Label every standout above-average month + peak + hovered
        const isTopBlock = k === countRows - 1;
        const showVal = isTopBlock && (isPeak || m.count >= avgM || isHov);
        drawBlock(
          ctx,
          x,
          y,
          tileW,
          tileH,
          r,
          enter,
          tone.bg,
          tone.fg,
          showVal ? formatCompact(m.count) : undefined
        );
      }

      ctx.font = `500 10px ${monoFont}`;
      ctx.fillStyle = isPeak || isHov ? pal.fg : pal.subtle;
      ctx.fillText(m.month.slice(0, 1), x + tileW * 0.5, baseY + 14);
      ctx.font = `500 ${fontSize.toFixed(1)}px ${monoFont}`;
    }
  } else if (kind === "repos") {
    // 5 proportional block rows + quiet language composition bar at the bottom
    const repos = data.topRepos.slice(0, 5);
    const maxC = Math.max(1, repos[0]?.commits || 1);
    const langs = data.languages.slice(0, 3);
    const hasLangs = langs.length > 0;
    const langAreaH = hasLangs ? 38 : 0;
    const availH = Math.max(130, rect.h - langAreaH);

    const labelHead = 18;
    const rowBlockGap = Math.max(22, Math.min(28, Math.round(availH * 0.088)));
    const rowTileH = Math.max(
      14,
      Math.min(
        30,
        Math.floor((availH - labelHead - (repos.length - 1) * rowBlockGap) / Math.max(1, repos.length))
      )
    );
    const totalH = labelHead + repos.length * rowTileH + (repos.length - 1) * rowBlockGap;
    const startY = rect.y + Math.max(labelHead, (availH - totalH) * 0.5 + labelHead);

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

    ctx.font = `500 11.5px ${monoFont}`;

    for (let i = 0; i < repos.length; i++) {
      const repo = repos[i];
      const isTop = i === 0;
      const isHov = i === hRow;
      const y = startY + i * (rowTileH + rowBlockGap);
      const countCols = Math.max(2, Math.round((repo.commits / maxC) * cols));

      if (isHov) hoverReadout = `${repo.name} · ${formatNumber(repo.commits)} commits (${formatPercent(repo.share)})`;

      ctx.textAlign = "left";
      ctx.textBaseline = "bottom";
      ctx.fillStyle = isTop || isHov ? pal.fg : pal.muted;
      ctx.fillText(repo.name, rect.x, y - 5);

      ctx.textAlign = "right";
      ctx.fillStyle = isTop ? pal.accent : pal.subtle;
      ctx.fillText(
        `${formatNumber(repo.commits)} · ${formatPercent(repo.share)}`,
        rect.x + rect.w,
        y - 5
      );

      for (let col = 0; col < countCols; col++) {
        const x = rect.x + col * (tileW + gap);
        const enter = easeOutCubic((enterSec - (i * 0.055 + col * 0.022)) / 0.44);
        const flow = Math.sin(col * 0.55 - t * (1.05 - i * 0.1) + i) * 0.14;
        const prog = (col + 1) / Math.max(1, countCols);
        const intensity = Math.max(
          0.16,
          Math.min(1, 0.3 + prog * 0.58 + flow + (isHov ? 0.2 : 0))
        );
        const tones = isTop ? pal.blueTones : pal.monoTones;
        const tone = tones[Math.max(0, Math.min(3, Math.floor(intensity * 3.99)))];
        drawBlock(ctx, x, y, tileW, rowTileH, r, enter, tone.bg);
      }
    }

    // Quiet language composition strip beneath repos
    if (hasLangs) {
      const barY = rect.y + rect.h - 28;
      const barH = 6;
      const segGap = 3;
      const totalShare = langs.reduce((s, l) => s + l.share, 0) || 1;
      const barEnter = easeOutCubic((enterSec - 0.25) / 0.5);
      let bx = rect.x;
      const langColors = [pal.blueTones[2].bg, pal.monoTones[2].bg, pal.monoTones[1].bg];

      langs.forEach((lang, idx) => {
        const segW = Math.max(
          8,
          ((rect.w - segGap * (langs.length - 1)) * (lang.share / totalShare)) * barEnter
        );
        ctx.fillStyle = langColors[idx] ?? pal.monoTones[1].bg;
        ctx.beginPath();
        ctx.roundRect(bx, barY, segW, barH, 3);
        ctx.fill();
        bx += segW + segGap;
      });

      drawLegendSwatches(
        ctx,
        rect.x,
        barY + 19,
        langs.map((l, idx) => ({
          color: langColors[idx] ?? pal.monoTones[1].bg,
          label: `${l.name} ${formatPercent(l.share)}`,
        })),
        pal.subtle,
        monoFont
      );
    }
  } else if (kind === "hours") {
    // 12 two-hour stacked block columns + inline key & time-of-day anchors
    const bins = build12BinHours(data.rhythm.byHour);
    const maxB = Math.max(1, ...bins.map((b) => b.count));
    let peakBinIdx = 0;
    for (let i = 1; i < bins.length; i++) {
      if (bins[i].count > bins[peakBinIdx].count) peakBinIdx = i;
    }

    const legendH = 22;
    const axisH = 22;
    const availH = Math.max(120, rect.h - legendH - axisH);
    const tileH = (availH - gap * (rows - 1)) / rows;
    const gridH = rows * tileH + (rows - 1) * gap;
    const topY = rect.y + legendH + (availH - gridH) * 0.5;
    const baseY = topY + gridH;

    drawLegendSwatches(
      ctx,
      rect.x,
      rect.y + 8,
      [
        { color: pal.monoTones[2].bg, label: "All hours (2h blocks)" },
        { color: pal.blueTones[2].bg, label: `Peak ${data.rhythm.peakWindowLabel.replace(" – ", "–")}` },
      ],
      pal.subtle,
      monoFont
    );

    const fontSize = Math.max(8.5, Math.min(10.5, Math.min(tileH * 0.38, tileW * 0.28)));
    ctx.font = `500 ${fontSize.toFixed(1)}px ${monoFont}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const hCol =
      pointer && pointer.x >= rect.x && pointer.x <= rect.x + rect.w
        ? Math.max(0, Math.min(11, Math.floor((pointer.x - rect.x) / (tileW + gap))))
        : -1;

    for (let col = 0; col < 12; col++) {
      const bin = bins[col];
      const x = rect.x + col * (tileW + gap);
      const isPeak =
        col === peakBinIdx ||
        (col === (peakBinIdx + 11) % 12 && bin.count >= maxB * 0.42);
      const isHov = col === hCol;
      const norm = bin.count === 0 ? 0 : Math.pow(bin.count / maxB, 0.78);
      const countRows = bin.count === 0 ? 0 : Math.max(1, Math.round(norm * rows));

      if (isHov) hoverReadout = `${bin.label}–${bins[(col + 1) % 12].label} · ${formatNumber(bin.count)} commits`;

      for (let k = 0; k < countRows; k++) {
        const row = rows - 1 - k;
        const y = topY + row * (tileH + gap);
        const enter = easeOutCubic((enterSec - (col * 0.03 + k * 0.035)) / 0.46);
        const hFrac = (k + 1) / Math.max(1, countRows);
        const shimmer = Math.sin(col * 0.65 - t * 1.05 + k * 0.45) * 0.08;
        const intensity = Math.max(
          0.16,
          Math.min(1, 0.25 + hFrac * 0.7 + shimmer + (isHov ? 0.2 : 0))
        );
        const tones = isPeak ? pal.blueTones : pal.monoTones;
        const tone = tones[Math.max(0, Math.min(3, Math.floor(intensity * 3.99)))];
        const showVal =
          k === countRows - 1 && (isPeak || bin.count >= maxB * 0.35 || isHov);
        drawBlock(
          ctx,
          x,
          y,
          tileW,
          tileH,
          r,
          enter,
          tone.bg,
          tone.fg,
          showVal ? String(bin.count) : undefined
        );
      }

      if (col % 3 === 0 || col === 11) {
        ctx.font = `500 10px ${monoFont}`;
        ctx.fillStyle = isPeak || isHov ? pal.fg : pal.subtle;
        ctx.fillText(bin.label, x + tileW * 0.5, baseY + 14);
        ctx.font = `500 ${fontSize.toFixed(1)}px ${monoFont}`;
      }
    }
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
 * Exports a calm, legible 2x high-DPI PNG poster with the quiet 12x8 block tide
 * and a scannable 4-column stat strip.
 */
export function renderFullPosterToCanvas(
  canvas: HTMLCanvasElement,
  data: WrappedData,
  theme: LittTheme,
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

  const pal = PALETTES[theme];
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

  ctx.fillStyle = pal.posterBg;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = pal.posterBorder;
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
    ctx.fillStyle = pal.fg;
    ctx.font = `500 22px ${sans}`;
    ctx.fillText(`@${data.user.login}`, pad, pad);

    ctx.fillStyle = pal.subtle;
    ctx.font = `500 20px ${mono}`;
    const yearStr = `GIT WRAPPED ${data.year}`;
    ctx.fillText(yearStr, width - pad - ctx.measureText(yearStr).width, pad + 2);

    // Centerpiece: 12x8 quiet block tide
    drawLittField(ctx, "horizon", data, theme, 1.2, 2.0, {
      x: pad,
      y: pad + 110,
      w: innerW,
      h: 590,
    });

    // Headline first, then crisp readable description
    const hero = data.personality.archetype;
    let fs = 86;
    ctx.fillStyle = pal.fg;
    ctx.font = `600 ${fs}px ${sans}`;
    while (ctx.measureText(hero).width > innerW && fs > 52) {
      fs -= 3;
      ctx.font = `600 ${fs}px ${sans}`;
    }
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    ctx.fillText(hero, pad - 2, height - pad - 246);

    ctx.textBaseline = "top";
    ctx.fillStyle = pal.muted;
    ctx.font = `400 29px ${sans}`;
    wrapText(ctx, data.personality.tagline, innerW * 0.9, 2).forEach((l, i) =>
      ctx.fillText(l, pad, height - pad - 224 + i * 40)
    );

    // Scannable 4-column stat strip
    const stripY = height - pad - 110;
    ctx.strokeStyle = pal.posterBorder;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, stripY);
    ctx.lineTo(width - pad, stripY);
    ctx.stroke();

    const colW = innerW / 4;
    stats.forEach((st, i) => {
      const sx = pad + i * colW;
      ctx.fillStyle = st.accent ? pal.accent : pal.fg;
      ctx.font = `600 30px ${sans}`;
      ctx.textBaseline = "top";
      ctx.fillText(st.val, sx, stripY + 24);

      ctx.fillStyle = pal.subtle;
      ctx.font = `500 17px ${mono}`;
      ctx.fillText(st.label, sx, stripY + 66);
    });
  } else {
    const pad = 52;
    ctx.textBaseline = "top";
    ctx.textAlign = "left";

    ctx.fillStyle = pal.fg;
    ctx.font = `500 20px ${sans}`;
    ctx.fillText(`@${data.user.login}`, pad, pad);
    ctx.fillStyle = pal.subtle;
    ctx.font = `500 18px ${mono}`;
    const yearStr = `GIT WRAPPED ${data.year}`;
    ctx.fillText(yearStr, width - pad - ctx.measureText(yearStr).width, pad + 2);

    drawLittField(ctx, "horizon", data, theme, 1.2, 2.0, {
      x: width * 0.46,
      y: pad + 36,
      w: width * 0.54 - pad,
      h: height - pad * 2 - 44,
    });

    const leftW = width * 0.42 - pad;
    let fs = 56;
    ctx.textAlign = "left";
    ctx.fillStyle = pal.fg;
    ctx.font = `600 ${fs}px ${sans}`;
    while (ctx.measureText(data.personality.archetype).width > leftW && fs > 34) {
      fs -= 2;
      ctx.font = `600 ${fs}px ${sans}`;
    }
    ctx.textBaseline = "alphabetic";
    ctx.fillText(data.personality.archetype, pad - 1, height - pad - 208);

    ctx.textBaseline = "top";
    ctx.fillStyle = pal.muted;
    ctx.font = `400 21px ${sans}`;
    wrapText(ctx, data.personality.tagline, leftW, 3).forEach((l, i) =>
      ctx.fillText(l, pad, height - pad - 190 + i * 30)
    );

    const stripY = height - pad - 86;
    ctx.strokeStyle = pal.posterBorder;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, stripY);
    ctx.lineTo(pad + leftW, stripY);
    ctx.stroke();

    const colW = leftW / 2;
    stats.slice(0, 2).forEach((st, i) => {
      const sx = pad + i * colW;
      ctx.fillStyle = st.accent ? pal.accent : pal.fg;
      ctx.font = `600 26px ${sans}`;
      ctx.fillText(st.val, sx, stripY + 18);

      ctx.fillStyle = pal.subtle;
      ctx.font = `500 14px ${mono}`;
      ctx.fillText(st.label, sx, stripY + 54);
    });

    const range = formatDateRange(
      data.totals.longestStreak.startDate,
      data.totals.longestStreak.endDate
    );
    ctx.fillStyle = pal.subtle;
    ctx.font = `500 14px ${mono}`;
    ctx.fillText(range, width - pad - ctx.measureText(range).width, height - pad - 14);
  }

  ctx.restore();
}
