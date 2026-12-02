"use client";

import { useEffect, useRef, useState } from "react";
import { isValidWrappedData } from "@/lib/format";
import type { WrappedData } from "@/lib/types";

interface LocalSkillSheetProps {
  open: boolean;
  onClose: () => void;
  hasLocalArchive: boolean;
  isShowingDemo: boolean;
  onLoadData: (data: WrappedData) => void;
  onSwitchSource: (useDemo: boolean) => void;
}

const COLLECT_CMD =
  "node skills/git-wrapped/scripts/collect.mjs --year 2026 --repos ~/code";

export function LocalSkillSheet({
  open,
  onClose,
  hasLocalArchive,
  isShowingDemo,
  onLoadData,
  onSwitchSource,
}: LocalSkillSheetProps) {
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(COLLECT_CMD);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!isValidWrappedData(parsed)) {
        setError("That file does not match the Git Wrapped JSON format.");
        return;
      }
      onLoadData(parsed);
      onClose();
    } catch {
      setError("Could not read JSON from that file.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55"
      role="dialog"
      aria-modal="true"
      aria-labelledby="local-skill-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-[8px] border border-[var(--line)] bg-[var(--surface-1)] text-[var(--fg)] p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="local-skill-title"
              className="text-base font-semibold tracking-[-0.02em]"
            >
              Run Git Wrapped locally
            </h2>
            <p className="mt-1 text-xs text-[var(--fg-muted)]">
              No OAuth apps, no cloud upload — runs on your machine.
            </p>
          </div>
          <button
            id="btn-close-skill-sheet"
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-7 h-7 rounded-[4px] border border-[var(--line)] inline-flex items-center justify-center font-tabular text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
          >
            &times;
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="font-tabular text-xs text-[var(--fg-muted)]">
              1. Collect locally
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="font-tabular text-xs text-[var(--accent-text)] hover:underline cursor-pointer"
            >
              {copiedCmd ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="rounded-[4px] border border-[var(--line)] bg-[var(--surface-2)] p-3 font-tabular text-xs whitespace-pre-wrap break-words leading-relaxed">
            <code>{COLLECT_CMD}</code>
          </pre>
          <p className="text-xs text-[var(--fg-muted)] leading-relaxed">
            Add <code className="font-tabular text-[var(--fg)]">--no-private-names</code>{" "}
            to redact private repos, or{" "}
            <code className="font-tabular text-[var(--fg)]">--local-only</code>{" "}
            for offline mode. Skill:{" "}
            <code className="font-tabular text-[var(--fg)]">
              skills/git-wrapped/SKILL.md
            </code>
          </p>
        </div>

        <div className="space-y-2.5 border-t border-[var(--line)] pt-4">
          <span className="font-tabular text-xs text-[var(--fg-muted)] block">
            2. Load a wrapped.json file
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            <button
              id="btn-load-json-file"
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-[4px] bg-[var(--fg)] text-[var(--canvas)] px-3.5 py-1.5 font-tabular text-xs font-medium hover:opacity-90 cursor-pointer"
            >
              Choose wrapped.json
            </button>

            {hasLocalArchive && (
              <button
                id="btn-toggle-data-source"
                type="button"
                onClick={() => {
                  onSwitchSource(!isShowingDemo);
                  onClose();
                }}
                className="rounded-[4px] border border-[var(--line)] px-3.5 py-1.5 font-tabular text-xs text-[var(--fg)] hover:border-[var(--line-strong)] cursor-pointer"
              >
                {isShowingDemo ? "Your local archive" : "Preview sample"}
              </button>
            )}
          </div>
          {error && (
            <p className="font-tabular text-xs text-[var(--neg)]" role="alert">
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
