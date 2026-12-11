"use client";

import { useState } from "react";
import { comparisonScenarios } from "@/data/comparisons";
import { PromptBlock } from "@/components/ui/PromptBlock";

type Mode = "pemula" | "pro";

export function PemulaVsPro() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [mode, setMode] = useState<Mode>("pro");

  const scenario = comparisonScenarios[scenarioIdx] ?? comparisonScenarios[0];
  if (!scenario) return null;

  const active = mode === "pro" ? scenario.pro : scenario.pemula;

  const handleModeKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      setMode((prev) => (prev === "pro" ? "pemula" : "pro"));
    }
  };

  return (
    <section
      aria-labelledby="pemula-vs-pro-heading"
      className="border-b border-hairline bg-paper py-16 md:py-24"
    >
      <div className="mx-auto max-w-site px-4 sm:px-6">
        {/* Clean Minimal Header + Controls on One Row */}
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 font-mono text-[12px] uppercase tracking-[0.08em] text-ink-muted">
              Contoh Nyata
            </p>
            <h2
              id="pemula-vs-pro-heading"
              className="text-[26px] font-semibold leading-[1.18] tracking-[-0.025em] text-ink md:text-[32px]"
            >
              Prompt asal ketik vs Context Engineering.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label="Pilih skenario perbandingan"
              className="inline-flex flex-wrap items-center gap-1"
            >
              {comparisonScenarios.map((item, index) => {
                const selected = index === scenarioIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setScenarioIdx(index)}
                    className={`pixel-snap cursor-pointer rounded-px border px-3 py-1.5 font-mono text-[12px] ${
                      selected
                        ? "border-ink bg-ink font-medium text-paper"
                        : "border-hairline bg-surface text-ink-muted hover:border-hairline-strong hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div
              role="tablist"
              aria-label="Pilih pendekatan prompt"
              onKeyDown={handleModeKeyDown}
              className="inline-flex border border-hairline bg-surface p-0.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === "pemula"}
                onClick={() => setMode("pemula")}
                className={`pixel-snap cursor-pointer px-3 py-1 font-mono text-[12px] ${
                  mode === "pemula"
                    ? "border border-hairline-strong bg-paper font-medium text-ink"
                    : "border border-transparent text-ink-muted hover:text-ink"
                }`}
              >
                Pemula
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "pro"}
                onClick={() => setMode("pro")}
                className={`pixel-snap cursor-pointer px-3 py-1 font-mono text-[12px] ${
                  mode === "pro"
                    ? "border border-tech bg-tech-tint font-medium text-tech"
                    : "border border-transparent text-ink-muted hover:text-ink"
                }`}
              >
                Pro
              </button>
            </div>
          </div>
        </div>

        {/* Clean 2-Pane Frame */}
        <div className="border border-hairline bg-paper">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col lg:col-span-7">
              {mode === "pro" ? (
                <PromptBlock
                  label="PRO · CONTEXT ENGINEERING"
                  title={scenario.label}
                  content={active.prompt}
                  highlightVars
                  className="flex flex-1 flex-col border-0"
                />
              ) : (
                <div className="flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-2 border-b border-hairline bg-surface px-4 py-2.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                      PEMULA · PROMPT GENERIK
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      Tanpa konteks
                    </span>
                  </div>
                  <pre className="m-0 flex-1 whitespace-pre-wrap break-words p-5 font-mono text-[13px] leading-[1.65] text-ink-muted">
                    {active.prompt}
                  </pre>
                </div>
              )}
            </div>

            <div className="flex flex-col border-t border-hairline bg-surface/50 lg:col-span-5 lg:border-t-0 lg:border-l">
              <div className="flex items-center justify-between gap-2 border-b border-hairline bg-surface px-4 py-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                  OUTPUT
                </span>
                <span
                  className={`border px-2 py-0.5 font-mono text-[11px] ${
                    mode === "pro"
                      ? "border-tech bg-tech-tint font-medium text-tech"
                      : "border-hairline-strong bg-paper text-ink-muted"
                  }`}
                >
                  {active.verdictLabel}
                </span>
              </div>
              <div
                className={`flex-1 whitespace-pre-line p-5 text-[14px] leading-[1.65] ${
                  mode === "pro" ? "text-ink" : "text-ink-muted"
                }`}
              >
                {active.outputPreview}
              </div>
            </div>
          </div>

          {/* Crisp 3-Point Takeaway Strip */}
          <div className="grid grid-cols-1 divide-y divide-hairline border-t border-hairline bg-surface md:grid-cols-3 md:divide-x md:divide-y-0">
            {active.annotations.map((note, idx) => (
              <div key={idx} className="flex items-start gap-2.5 px-4 py-3.5">
                <span
                  className={`shrink-0 font-mono text-[11.5px] font-semibold ${
                    mode === "pro" ? "text-tech" : "text-ink-muted"
                  }`}
                >
                  0{idx + 1}
                </span>
                <p className="m-0 text-[13px] leading-[1.5] text-ink">{note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
