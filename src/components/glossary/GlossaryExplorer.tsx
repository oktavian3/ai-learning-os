"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { glossaryCategories, glossaryTerms } from "@/data/glossary";
import type { GlossaryCategory } from "@/data/types";
import { PixelIcon } from "@/components/icons/PixelIcons";

type FilterCategory = "Semua" | GlossaryCategory;

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function firstLetterOf(term: string): string {
  const match = term.trim().toUpperCase().match(/[A-Z]/);
  return match ? match[0] : "#";
}

export function GlossaryExplorer() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<FilterCategory>("Semua");
  const [letter, setLetter] = useState<string>("Semua");
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);

  // Support legacy /glossary/:slug -> /glossary?q=:slug redirects
  useEffect(() => {
    const qParam = searchParams.get("q");
    if (!qParam) return;

    const cleanSlug = qParam.trim().toLowerCase();
    const exactMatch = glossaryTerms.find((t) => t.slug === cleanSlug);
    if (exactMatch) {
      setCategory("Semua");
      setLetter("Semua");
      setQuery("");
      setHighlightedSlug(exactMatch.slug);
      window.requestAnimationFrame(() => {
        const el = document.getElementById(exactMatch.slug);
        el?.scrollIntoView({ block: "start" });
      });
    } else {
      setQuery(qParam.replace(/-/g, " "));
    }
  }, [searchParams]);

  // Also highlight when navigating directly via #hash
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash.replace(/^#/, "");
    if (hash && glossaryTerms.some((t) => t.slug === hash)) {
      setHighlightedSlug(hash);
    }
  }, []);

  const termBySlug = useMemo(() => {
    const map = new Map<string, string>();
    for (const t of glossaryTerms) map.set(t.slug, t.term);
    return map;
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: glossaryTerms.length };
    for (const cat of glossaryCategories) counts[cat] = 0;
    for (const t of glossaryTerms) counts[t.category] = (counts[t.category] ?? 0) + 1;
    return counts;
  }, []);

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    for (const term of glossaryTerms) {
      if (category !== "Semua" && term.category !== category) continue;
      set.add(firstLetterOf(term.term));
    }
    return set;
  }, [category]);

  const filteredTerms = useMemo(() => {
    const normQ = normalize(query);
    return glossaryTerms
      .filter((term) => {
        if (category !== "Semua" && term.category !== category) return false;
        if (letter !== "Semua" && firstLetterOf(term.term) !== letter) return false;
        if (!normQ) return true;
        const haystack = normalize(
          [
            term.term,
            term.slug.replace(/-/g, " "),
            term.category,
            term.level,
            term.definition,
            term.example,
            ...term.relatedSlugs,
          ].join(" ")
        );
        return normQ.split(/\s+/).every((token) => haystack.includes(token));
      })
      .sort((a, b) => a.term.localeCompare(b.term, "id"));
  }, [category, letter, query]);

  const jumpToRelated = (slug: string) => {
    setCategory("Semua");
    setLetter("Semua");
    setQuery("");
    setHighlightedSlug(slug);
    window.requestAnimationFrame(() => {
      const el = document.getElementById(slug);
      if (el) {
        el.scrollIntoView({ block: "start" });
        window.history.replaceState(null, "", `/glossary#${slug}`);
      }
    });
  };

  return (
    <div>
      {/* Search + Category + A-Z Filter Bar */}
      <div className="border border-hairline bg-surface p-4 mb-6 space-y-3">
        <div className="flex items-center gap-2.5 bg-paper border border-hairline focus-within:border-ink px-3 py-2">
          <PixelIcon name="search" size={16} className="text-ink-muted shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Cari dari ${glossaryTerms.length} istilah... misalnya MCP, RAG, Claude Duet, A2A, Eval`}
            aria-label="Cari istilah di glosarium"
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

        {/* 7 Category Pills */}
        <div
          role="tablist"
          aria-label="Filter kategori glosarium"
          className="flex flex-wrap items-center gap-1.5"
        >
          {(["Semua", ...glossaryCategories] as FilterCategory[]).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat);
                  setLetter("Semua");
                }}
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

        {/* A-Z Compact Quick-Jump Filter */}
        <div
          role="tablist"
          aria-label="Filter huruf awal A sampai Z"
          className="pt-2.5 border-t border-hairline flex flex-wrap items-center gap-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={letter === "Semua"}
            onClick={() => setLetter("Semua")}
            className={`px-2 py-0.5 font-mono text-[11px] border rounded-px cursor-pointer ${
              letter === "Semua"
                ? "bg-tech-tint text-tech border-tech font-medium"
                : "bg-paper text-ink-muted border-hairline hover:text-ink"
            }`}
          >
            A–Z
          </button>
          {ALPHABET.map((ch) => {
            const hasItems = availableLetters.has(ch);
            const active = letter === ch;
            return (
              <button
                key={ch}
                type="button"
                role="tab"
                disabled={!hasItems}
                aria-selected={active}
                onClick={() => setLetter(ch)}
                className={`w-6 py-0.5 text-center font-mono text-[11px] border rounded-px ${
                  active
                    ? "bg-tech-tint text-tech border-tech font-semibold cursor-pointer"
                    : hasItems
                    ? "bg-paper text-ink border-hairline hover:border-hairline-strong cursor-pointer"
                    : "bg-surface text-ink-muted/40 border-hairline/60 cursor-not-allowed"
                }`}
              >
                {ch}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] text-ink-muted">
        <span>
          Menampilkan {filteredTerms.length} dari {glossaryTerms.length} istilah
          {letter !== "Semua" ? ` · Huruf ${letter}` : ""}
        </span>
        <div className="flex items-center gap-3">
          {(query || category !== "Semua" || letter !== "Semua") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("Semua");
                setLetter("Semua");
              }}
              className="underline underline-offset-4 hover:text-ink cursor-pointer"
            >
              Reset filter
            </button>
          )}
          {highlightedSlug && (
            <button
              type="button"
              onClick={() => setHighlightedSlug(null)}
              className="underline underline-offset-4 hover:text-ink cursor-pointer"
            >
              Hapus sorotan
            </button>
          )}
        </div>
      </div>

      {/* Terms List */}
      {filteredTerms.length === 0 ? (
        <div className="border border-hairline bg-surface p-8 text-center">
          <p className="text-[15px] font-medium text-ink">
            Istilah yang cocok tidak ditemukan.
          </p>
          <p className="mt-1 text-[13px] text-ink-muted">
            Coba kata kunci lebih pendek atau reset filter kategori dan huruf.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("Semua");
              setLetter("Semua");
            }}
            className="mt-4 px-3 py-1.5 font-mono text-[12px] border border-hairline bg-paper text-ink hover:border-hairline-strong cursor-pointer"
          >
            Reset semua filter
          </button>
        </div>
      ) : (
        <div className="border-t border-l border-r border-hairline bg-paper">
          {filteredTerms.map((term) => {
            const isHighlighted = highlightedSlug === term.slug;
            return (
              <article
                key={term.slug}
                id={term.slug}
                className={`scroll-mt-20 p-5 md:p-6 border-b border-hairline ${
                  isHighlighted ? "bg-tech-tint/40 border-l-2 border-l-tech" : "bg-paper"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h2 className="text-[18px] font-semibold tracking-[-0.015em] text-ink">
                      {term.term}
                    </h2>
                    <a
                      href={`#${term.slug}`}
                      aria-label={`Tautan langsung ke ${term.term}`}
                      className="font-mono text-[12px] text-ink-muted hover:text-tech"
                    >
                      #
                    </a>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="font-mono text-[11px] px-2 py-0.5 bg-surface border border-hairline text-ink-muted">
                      {term.category}
                    </span>
                    <span
                      className={`font-mono text-[11px] px-2 py-0.5 border ${
                        term.level === "Pemula"
                          ? "bg-paper border-hairline text-ink"
                          : term.level === "Menengah"
                          ? "bg-tech-tint border-tech/40 text-tech"
                          : "bg-paper border-ink text-ink"
                      }`}
                    >
                      {term.level}
                    </span>
                  </div>
                </div>

                <p className="text-[15px] leading-[1.65] text-ink max-w-[72ch]">
                  {term.definition}
                </p>

                <div className="mt-3 px-3.5 py-2.5 bg-surface border-l-2 border-hairline-strong text-[13.5px] leading-[1.6] text-ink-muted max-w-[72ch]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink font-semibold mr-2">
                    Contoh:
                  </span>
                  <span className="text-ink">{term.example}</span>
                </div>

                {(term.relatedSlugs.length > 0 || term.lessonRef) && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {term.relatedSlugs.length > 0 && (
                        <>
                          <span className="font-mono text-[11px] text-ink-muted mr-1">
                            Terkait:
                          </span>
                          {term.relatedSlugs.map((relSlug) => (
                            <button
                              key={relSlug}
                              type="button"
                              onClick={() => jumpToRelated(relSlug)}
                              className="font-mono text-[11px] px-2 py-0.5 border border-hairline bg-surface text-ink-muted hover:border-tech hover:text-tech hover:bg-tech-tint cursor-pointer"
                            >
                              {termBySlug.get(relSlug) ?? relSlug}
                            </button>
                          ))}
                        </>
                      )}
                    </div>

                    {term.lessonRef && (
                      <Link
                        href={`/course/${term.lessonRef}`}
                        className="inline-flex items-center gap-1.5 font-mono text-[12px] text-tech hover:text-tech-hover font-medium shrink-0"
                      >
                        <span>Pelajari di materi</span>
                        <PixelIcon name="arrow-right" size={14} />
                      </Link>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
