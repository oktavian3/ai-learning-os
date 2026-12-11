"use client";

import { useMotion } from "./MotionContext";

export function MotionToggle({ className = "" }: { className?: string }) {
  const { motionEnabled, toggleMotion, hydrated } = useMotion();
  const isOn = hydrated ? motionEnabled : false;

  return (
    <button
      type="button"
      onClick={toggleMotion}
      aria-pressed={isOn}
      aria-label={isOn ? "Matikan animasi" : "Nyalakan animasi"}
      title={isOn ? "Matikan animasi hero" : "Nyalakan animasi hero"}
      className={`pixel-snap inline-flex h-8 items-center gap-1.5 rounded-px border border-hairline bg-surface px-2.5 font-mono text-[12px] font-medium tracking-[0.02em] text-ink hover:border-hairline-strong hover:bg-surface-hover ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-1.5 w-1.5 shrink-0 ${
          isOn ? "bg-tech" : "border border-ink-muted bg-transparent"
        }`}
      />
      <span>Motion: {isOn ? "ON" : "OFF"}</span>
    </button>
  );
}
