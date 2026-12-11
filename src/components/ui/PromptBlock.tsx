"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PixelIcon } from "@/components/icons/PixelIcons";

export interface PromptBlockProps {
  label?: string;
  title?: string;
  content: string;
  highlightVars?: boolean;
  id?: string;
  className?: string;
}

const VARIABLE_REGEX = /(\[[A-Z0-9_ /:-]{2,48}\]|\{\{[a-zA-Z0-9_ -]{2,48}\}\})/g;

async function copyTextFallback(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (typeof document === "undefined") return false;
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function renderHighlightedContent(content: string) {
  const parts = content.split(VARIABLE_REGEX);
  return parts.map((part, index) => {
    if (!part) return null;
    if (
      (part.startsWith("[") && part.endsWith("]") && part.length >= 4) ||
      (part.startsWith("{{") && part.endsWith("}}") && part.length >= 6)
    ) {
      return (
        <mark
          key={index}
          className="bg-tech-tint text-tech px-1 py-0.5 rounded-px font-medium not-italic"
        >
          {part}
        </mark>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export function PromptBlock({
  label = "PROMPT",
  title,
  content,
  highlightVars = true,
  id,
  className = "",
}: PromptBlockProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = useCallback(async () => {
    const ok = await copyTextFallback(content);
    if (!ok) return;
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, 1800);
  }, [content]);

  return (
    <div
      id={id}
      className={`border border-hairline bg-paper rounded-px scroll-mt-24 ${className}`.trim()}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-2 bg-surface border-b border-hairline">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted shrink-0">
            {label}
          </span>
          {title && (
            <>
              <span className="text-hairline-strong shrink-0" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-[12px] text-ink font-medium truncate">
                {title}
              </span>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Teks tersalin" : `Salin ${title || label}`}
          className={`pixel-snap shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[12px] border rounded-px cursor-pointer ${
            copied
              ? "bg-tech-tint border-tech text-tech font-medium"
              : "bg-paper border-hairline text-ink hover:border-hairline-strong hover:bg-surface-hover"
          }`}
        >
          <PixelIcon name={copied ? "check" : "copy"} size={14} />
          <span>{copied ? "Tersalin ✓" : "Salin"}</span>
        </button>
      </div>
      <pre className="p-4 m-0 overflow-x-auto font-mono text-[13px] leading-[1.65] text-ink whitespace-pre-wrap break-words">
        {highlightVars ? renderHighlightedContent(content) : content}
      </pre>
      <span className="sr-only" aria-live="polite">
        {copied ? "Prompt berhasil disalin ke clipboard" : ""}
      </span>
    </div>
  );
}
