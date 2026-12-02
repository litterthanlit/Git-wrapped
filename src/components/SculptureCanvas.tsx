"use client";

import { useEffect, useRef } from "react";
import { drawLittField, type FieldKind } from "@/lib/poster-engine";
import type { LittTheme, WrappedData } from "@/lib/types";

interface SculptureCanvasProps {
  kind: FieldKind;
  data: WrappedData;
  theme: LittTheme;
  ariaLabel: string;
  onHoverChange?: (label: string | null) => void;
}

export function SculptureCanvas({
  kind,
  data,
  theme,
  ariaLabel,
  onHoverChange,
}: SculptureCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  const lastHoverRef = useRef<string | null>(null);
  const onHoverRef = useRef(onHoverChange);

  useEffect(() => {
    onHoverRef.current = onHoverChange;
  }, [onHoverChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 480;
    let height = 340;
    let dpr = Math.min(2, window.devicePixelRatio || 1);

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(240, Math.round(rect.width));
      height = Math.max(200, Math.round(rect.height));
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    let rafId = 0;
    const mountTime = performance.now();

    const drawFrame = (now: number) => {
      const elapsedSec = reduced ? 1.2 : (now - mountTime) / 1000;
      const enterSec = reduced ? 2.0 : elapsedSec;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const hovered = drawLittField(
        ctx,
        kind,
        data,
        theme,
        elapsedSec,
        enterSec,
        { x: 0, y: 0, w: width, h: height },
        pointerRef.current
      );
      ctx.restore();

      if (hovered !== lastHoverRef.current) {
        lastHoverRef.current = hovered;
        onHoverRef.current?.(hovered);
      }

      if (!reduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      lastHoverRef.current = null;
      onHoverRef.current?.(null);
    };
  }, [kind, data, theme]);

  return (
    <div
      ref={wrapRef}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current = null;
      }}
      className="w-full h-full min-h-[240px] sm:min-h-[320px]"
    >
      <canvas
        ref={canvasRef}
        aria-label={ariaLabel}
        className="block w-full h-full"
      />
    </div>
  );
}
