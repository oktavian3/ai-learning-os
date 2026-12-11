"use client";

import { useMemo, useState } from "react";
import { promptCategories, promptTemplates } from "@/data/prompts";
import type { Level, PromptCategory } from "@/data/types";
import { PixelIcon } from "@/components/icons/PixelIcons";
import { PromptBlock } from "@/components/ui/PromptBlock";

type FilterCategory = "Semua" | PromptCategory;
type FilterLevel = "Semua" | Level;

const LEVELS: FilterLevel[] = ["Semua", "Pemula", "Menengah", "Lanjutan"];

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function PromptLabExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FilterCategory>("Semua");
  const [level, setLevel] = useState<FilterLevel>("Semua");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: promptTemplates.length };
    for (const cat of promptCategories) counts[cat] = 0;
    for (const p of promptTemplates) counts[p.category] = (counts[p.category] ?? 0) + 1;
    return counts;
  }, []);

  const visiblePrompts = useMemo(() => {
    const normQ = normalize(query);
    return promptTemplates.filter((item) => {
      if (category !== "Semua" && item.category !== category) return false;
      if (level !== "Semua" && item.level !== level) return false;
      if (!normQ) return true;
      const haystack = normalize(
        [
          item.title,
          item.category,
          item.level,
          item.whenToUse,
          item.goodOutputSign,
          item.template,
          ...item.variables,
        ].join(" ")
      );
      return normQ.split(/\s+/).every((token) => haystack.includes(token));
    });
  }, [query, category, level]);

  return (
    <div>
      {/* Search + Category + Level Filter Toolbar */}
      <div className="border border-hairline bg-surface p-4 mb-6 space-y-3">
        <div className="flex items-center gap-2.5 bg-paper border border-hairline focus-within:border-ink px-3 py-2">
          <PixelIcon name="search" size={16} className="text-ink-muted shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari template... misalnya AGENTS.md, rapat, visual, diff review, SOP"
            aria-label="Cari template di Prompt Lab"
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
            aria-label="Filter kategori prompt"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(["Semua", ...promptCategories] as FilterCategory[]).map((cat) => {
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
            aria-label="Filter level prompt"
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

      {/* Count Header */}
      <div className="mb-4 flex items-center justify-between font-mono text-[12px] text-ink-muted">
        <span>
          Menampilkan {visiblePrompts.length} dari {promptTemplates.length} template siap salin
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

      {/* Prompt Cards */}
      {visiblePrompts.length === 0 ? (
        <div className="border border-hairline bg-surface p-8 text-center">
          <p className="text-[15px] font-medium text-ink">
            Tidak ada template untuk filter atau kata kunci ini.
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
            Tampilkan semua {promptTemplates.length} template
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {visiblePrompts.map((item) => (
            <article
              key={item.slug}
              id={item.slug}
              className="scroll-mt-20 border border-hairline bg-paper p-5 md:p-6"
            >
              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2 className="text-[19px] font-semibold tracking-[-0.015em] text-ink">
                    {item.title}
                  </h2>
                  <a
                    href={`#${item.slug}`}
                    aria-label={`Tautan langsung ke ${item.title}`}
                    className="font-mono text-[12px] text-ink-muted hover:text-tech"
                  >
                    #
                  </a>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="font-mono text-[11px] px-2 py-0.5 bg-surface border border-hairline text-ink-muted">
                    {item.category}
                  </span>
                  <span
                    className={`font-mono text-[11px] px-2 py-0.5 border ${
                      item.level === "Pemula"
                        ? "bg-paper border-hairline text-ink"
                        : item.level === "Menengah"
                        ? "bg-tech-tint border-tech/40 text-tech"
                        : "bg-paper border-ink text-ink"
                    }`}
                  >
                    {item.level}
                  </span>
                </div>
              </div>

              {/* When to Use */}
              <p className="text-[14.5px] leading-[1.6] text-ink-muted max-w-[72ch] mb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink font-semibold mr-2">
                  Kapan dipakai:
                </span>
                {item.whenToUse}
              </p>

              {/* Variables Pill List */}
              {item.variables.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 mb-4">
                  <span className="font-mono text-[11px] text-ink-muted mr-1">
                    Variabel:
                  </span>
                  {item.variables.map((variable) => (
                    <span
                      key={variable}
                      className="font-mono text-[11px] px-1.5 py-0.5 bg-tech-tint text-tech border border-tech/30"
                    >
                      [{variable.replace(/^\[|\]$/g, "")}]
                    </span>
                  ))}
                </div>
              )}

              {/* Unified Copyable PromptBlock */}
              <PromptBlock
                label={item.category.toUpperCase()}
                title={item.title}
                content={item.template}
                highlightVars
              />

              {/* Good Output Sign */}
              <div className="mt-4 px-3.5 py-2.5 bg-surface border-l-2 border-tech text-[13.5px] leading-[1.6]">
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-tech font-semibold mr-2">
                  Ciri hasil bagus:
                </span>
                <span className="text-ink">{item.goodOutputSign}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
