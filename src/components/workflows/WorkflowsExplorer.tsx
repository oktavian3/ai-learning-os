"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { courseModules } from "@/data/curriculum";
import { workflowCategories, workflowPlaybooks } from "@/data/workflows";
import type { Level, WorkflowCategory } from "@/data/types";
import { PixelIcon } from "@/components/icons/PixelIcons";
import { PromptBlock } from "@/components/ui/PromptBlock";

type FilterCategory = "Semua" | WorkflowCategory;
type FilterLevel = "Semua" | Level;

const LEVELS: FilterLevel[] = ["Semua", "Pemula", "Menengah", "Lanjutan"];

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function WorkflowsExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FilterCategory>("Semua");
  const [level, setLevel] = useState<FilterLevel>("Semua");
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});

  const moduleTitleBySlug = useMemo(() => {
    const map = new Map<string, string>();
    for (const mod of courseModules) {
      map.set(mod.slug, `M${String(mod.number).padStart(2, "0")} · ${mod.title}`);
    }
    return map;
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: workflowPlaybooks.length };
    for (const cat of workflowCategories) counts[cat] = 0;
    for (const wf of workflowPlaybooks) {
      counts[wf.category] = (counts[wf.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const visibleWorkflows = useMemo(() => {
    const normQ = normalize(query);
    return workflowPlaybooks.filter((wf) => {
      if (category !== "Semua" && wf.category !== category) return false;
      if (level !== "Semua" && wf.level !== level) return false;
      if (!normQ) return true;
      const haystack = normalize(
        [
          wf.title,
          wf.summary,
          wf.category,
          wf.level,
          wf.promptTitle,
          wf.expectedOutput,
          ...wf.inputsNeeded,
          ...wf.steps.map((s) => `${s.title} ${s.detail} ${s.toolHint ?? ""}`),
        ].join(" ")
      );
      return normQ.split(/\s+/).every((token) => haystack.includes(token));
    });
  }, [query, category, level]);

  const toggleCheck = (key: string) => {
    setCheckedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetWorkflowChecks = (slug: string, count: number) => {
    setCheckedMap((prev) => {
      const next = { ...prev };
      for (let i = 0; i < count; i += 1) {
        delete next[`${slug}:${i}`];
      }
      return next;
    });
  };

  return (
    <div>
      {/* Search + Category + Level Filter Bar */}
      <div className="border border-hairline bg-surface p-4 mb-6 space-y-3">
        <div className="flex items-center gap-2.5 bg-paper border border-hairline focus-within:border-ink px-3 py-2">
          <PixelIcon name="search" size={16} className="text-ink-muted shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari workflow... misalnya rapat, konten, visual, diff review, RAG, MCP"
            aria-label="Cari workflow siap tes"
            className="w-full bg-transparent text-[14px] text-ink placeholder:text-ink-muted focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="font-mono text-[11px] text-ink-muted hover:text-ink cursor-pointer shrink-0"
            >
              Hapus
            </button>
          )}
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filter kategori workflow"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(["Semua", ...workflowCategories] as FilterCategory[]).map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`pixel-snap px-2.5 py-1 font-mono text-[12px] border rounded-px cursor-pointer ${
                    active
                      ? "bg-ink text-paper border-ink font-medium"
                      : "bg-paper text-ink-muted border-hairline hover:text-ink hover:border-hairline-strong"
                  }`}
                >
                  {cat} ({categoryCounts[cat] ?? 0})
                </button>
              );
            })}
          </div>

          <div
            role="tablist"
            aria-label="Filter level workflow"
            className="flex flex-wrap items-center gap-1"
          >
            {LEVELS.map((lvl) => {
              const active = level === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setLevel(lvl)}
                  className={`pixel-snap px-2.5 py-1 font-mono text-[11px] border rounded-px cursor-pointer ${
                    active
                      ? "bg-tech-tint text-tech border-tech font-medium"
                      : "bg-paper text-ink-muted border-hairline hover:text-ink"
                  }`}
                >
                  {lvl}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4 flex items-center justify-between font-mono text-[12px] text-ink-muted">
        <span>
          Menampilkan {visibleWorkflows.length} dari {workflowPlaybooks.length} workflow siap tes
        </span>
        {(query || category !== "Semua" || level !== "Semua") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("Semua");
              setLevel("Semua");
            }}
            className="underline underline-offset-4 hover:text-ink cursor-pointer"
          >
            Reset filter
          </button>
        )}
      </div>

      {/* Workflow Cards */}
      {visibleWorkflows.length === 0 ? (
        <div className="border border-hairline bg-surface p-8 text-center">
          <p className="text-[15px] font-medium text-ink">
            Tidak ada workflow untuk filter atau kata kunci ini.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("Semua");
              setLevel("Semua");
            }}
            className="mt-4 px-3 py-1.5 font-mono text-[12px] border border-hairline bg-paper text-ink hover:border-hairline-strong cursor-pointer"
          >
            Tampilkan semua {workflowPlaybooks.length} workflow
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {visibleWorkflows.map((wf) => {
            const passedCount = wf.testChecklist.reduce(
              (sum, _, idx) => (checkedMap[`${wf.slug}:${idx}`] ? sum + 1 : sum),
              0
            );
            const totalChecks = wf.testChecklist.length;
            const allPassed = passedCount === totalChecks && totalChecks > 0;

            return (
              <article
                key={wf.slug}
                id={wf.slug}
                className="scroll-mt-20 border border-hairline bg-paper"
              >
                {/* Header Band */}
                <div className="p-5 md:p-6 border-b border-hairline bg-surface/60">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">
                        {wf.title}
                      </h2>
                      <a
                        href={`#${wf.slug}`}
                        aria-label={`Tautan langsung ke ${wf.title}`}
                        className="font-mono text-[12px] text-ink-muted hover:text-tech"
                      >
                        #
                      </a>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      <span className="font-mono text-[11px] px-2 py-0.5 bg-paper border border-hairline text-ink-muted">
                        {wf.category}
                      </span>
                      <span
                        className={`font-mono text-[11px] px-2 py-0.5 border ${
                          wf.level === "Pemula"
                            ? "bg-paper border-hairline text-ink"
                            : wf.level === "Menengah"
                            ? "bg-tech-tint border-tech/40 text-tech"
                            : "bg-paper border-ink text-ink"
                        }`}
                      >
                        {wf.level}
                      </span>
                      <span className="font-mono text-[11px] px-2 py-0.5 bg-paper border border-hairline text-ink-muted">
                        ~{wf.estimatedMinutes} mnt
                      </span>
                    </div>
                  </div>
                  <p className="text-[15px] leading-[1.6] text-ink-muted max-w-[72ch]">
                    {wf.summary}
                  </p>
                </div>

                {/* Body: Inputs + Steps */}
                <div className="p-5 md:p-6 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Inputs Needed */}
                    <div className="lg:col-span-4 border border-hairline bg-surface p-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-3">
                        Bahan yang disiapkan
                      </p>
                      <ul className="m-0 p-0 list-none space-y-2">
                        {wf.inputsNeeded.map((input) => (
                          <li
                            key={input}
                            className="flex items-start gap-2 text-[13.5px] leading-[1.55] text-ink"
                          >
                            <span
                              className="font-mono text-[11px] text-tech mt-0.5 shrink-0"
                              aria-hidden="true"
                            >
                              ▪
                            </span>
                            <span>{input}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Numbered Steps */}
                    <div className="lg:col-span-8">
                      <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-3">
                        Langkah kerja ({wf.steps.length} tahap)
                      </p>
                      <ol className="m-0 p-0 list-none border-t border-l border-r border-hairline bg-paper">
                        {wf.steps.map((s) => (
                          <li
                            key={s.step}
                            className="px-4 py-3 border-b border-hairline flex items-start gap-3"
                          >
                            <span className="font-mono text-[12px] font-semibold text-tech shrink-0 mt-0.5">
                              {String(s.step).padStart(2, "0")}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[14px] font-semibold text-ink">
                                  {s.title}
                                </span>
                                {s.toolHint && (
                                  <span className="font-mono text-[10.5px] px-1.5 py-0.5 bg-surface border border-hairline text-ink-muted">
                                    {s.toolHint}
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-[13.5px] leading-[1.55] text-ink-muted m-0">
                                {s.detail}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {/* Copyable Test Prompt */}
                  <div>
                    <PromptBlock
                      label="PROMPT TES WORKFLOW"
                      title={wf.promptTitle}
                      content={wf.testPrompt}
                      highlightVars
                    />
                  </div>

                  {/* Interactive Verification Checklist + Expected Output */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    <div className="lg:col-span-7 border border-hairline bg-surface p-4">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink font-semibold m-0">
                          Checklist tes (klik untuk verifikasi)
                        </p>
                        <div className="flex items-center gap-2 font-mono text-[11px]">
                          <span
                            className={
                              allPassed
                                ? "px-1.5 py-0.5 bg-tech-tint text-tech border border-tech font-medium"
                                : passedCount > 0
                                ? "text-tech font-medium"
                                : "text-ink-muted"
                            }
                          >
                            {passedCount}/{totalChecks} lulus
                          </span>
                          {passedCount > 0 && (
                            <button
                              type="button"
                              onClick={() => resetWorkflowChecks(wf.slug, totalChecks)}
                              className="text-ink-muted hover:text-ink underline underline-offset-2 cursor-pointer"
                            >
                              Reset
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        {wf.testChecklist.map((checkItem, idx) => {
                          const key = `${wf.slug}:${idx}`;
                          const checked = Boolean(checkedMap[key]);
                          return (
                            <button
                              key={checkItem}
                              type="button"
                              role="checkbox"
                              aria-checked={checked}
                              onClick={() => toggleCheck(key)}
                              className={`w-full text-left px-3 py-2 border text-[13.5px] leading-[1.5] flex items-start gap-2.5 cursor-pointer ${
                                checked
                                  ? "bg-tech-tint/50 border-tech text-ink"
                                  : "bg-paper border-hairline text-ink hover:border-hairline-strong"
                              }`}
                            >
                              <PixelIcon
                                name={checked ? "check" : "checkbox-empty"}
                                size={14}
                                className={`mt-0.5 shrink-0 ${
                                  checked ? "text-tech" : "text-ink-muted"
                                }`}
                              />
                              <span className={checked ? "line-through text-ink-muted" : ""}>
                                {checkItem}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="lg:col-span-5 space-y-4">
                      <div className="border border-hairline border-l-2 border-l-tech bg-paper p-4">
                        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-tech font-semibold mb-1.5">
                          Output yang diharapkan
                        </p>
                        <p className="text-[13.5px] leading-[1.6] text-ink m-0">
                          {wf.expectedOutput}
                        </p>
                      </div>

                      <Link
                        href={`/course/${wf.relatedModuleSlug}`}
                        className="group border border-hairline bg-surface hover:border-tech hover:bg-tech-tint/30 p-3.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-muted m-0">
                            Modul terkait
                          </p>
                          <p className="text-[13.5px] font-semibold text-ink group-hover:text-tech truncate m-0 mt-0.5">
                            {moduleTitleBySlug.get(wf.relatedModuleSlug) ??
                              wf.relatedModuleSlug}
                          </p>
                        </div>
                        <PixelIcon
                          name="arrow-right"
                          size={14}
                          className="shrink-0 text-ink-muted group-hover:text-tech"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
