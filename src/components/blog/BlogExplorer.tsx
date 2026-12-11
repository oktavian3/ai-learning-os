"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { blogCategories, blogPosts } from "@/data/blog";
import type { BlogCategory } from "@/data/types";
import { PixelIcon } from "@/components/icons/PixelIcons";

type FilterCategory = "Semua" | BlogCategory;

const MONTHS_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

function formatDateId(iso: string): string {
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return iso;
  const year = match[1];
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  const month = MONTHS_ID[monthIdx] ?? match[2];
  return `${day} ${month} ${year}`;
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function BlogExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FilterCategory>("Semua");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: blogPosts.length };
    for (const cat of blogCategories) counts[cat] = 0;
    for (const post of blogPosts) {
      counts[post.category] = (counts[post.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const visiblePosts = useMemo(() => {
    const normQ = normalize(query);
    return blogPosts.filter((post) => {
      if (category !== "Semua" && post.category !== category) return false;
      if (!normQ) return true;
      const haystack = normalize(
        [
          post.title,
          post.summary,
          post.category,
          ...post.tags,
          ...post.sections.map((s) => s.heading),
        ].join(" ")
      );
      return normQ.split(/\s+/).every((token) => haystack.includes(token));
    });
  }, [query, category]);

  return (
    <div>
      {/* Search & Category Filter Toolbar */}
      <div className="border border-hairline bg-surface p-4 mb-6 space-y-3">
        <div className="flex items-center gap-2.5 bg-paper border border-hairline focus-within:border-ink px-3 py-2">
          <PixelIcon name="search" size={16} className="text-ink-muted shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari artikel... misalnya AI video, Grok Bot, Claude Duet, MCP, Ollama"
            aria-label="Cari artikel blog"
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

        <div
          role="tablist"
          aria-label="Filter kategori artikel"
          className="flex flex-wrap items-center gap-1.5"
        >
          {(["Semua", ...blogCategories] as FilterCategory[]).map((cat) => {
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
      </div>

      {/* Results Count */}
      <div className="mb-4 flex items-center justify-between font-mono text-[12px] text-ink-muted">
        <span>
          Menampilkan {visiblePosts.length} dari {blogPosts.length} artikel
        </span>
        {(query || category !== "Semua") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("Semua");
            }}
            className="underline underline-offset-4 hover:text-ink cursor-pointer"
          >
            Reset filter
          </button>
        )}
      </div>

      {/* Collapsed 1px Hairline Editorial Grid */}
      {visiblePosts.length === 0 ? (
        <div className="border border-hairline bg-surface p-8 text-center">
          <p className="text-[15px] font-medium text-ink">
            Artikel yang cocok tidak ditemukan.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("Semua");
            }}
            className="mt-4 px-3 py-1.5 font-mono text-[12px] border border-hairline bg-paper text-ink hover:border-hairline-strong cursor-pointer"
          >
            Tampilkan semua artikel
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-hairline">
          {visiblePosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col justify-between p-6 bg-paper hover:bg-surface border-r border-b border-hairline pixel-snap"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span
                    className={`font-mono text-[11px] px-2 py-0.5 border ${
                      post.category === "Tutorial"
                        ? "bg-tech-tint border-tech/40 text-tech"
                        : post.category === "Bedah Tool"
                        ? "bg-surface border-hairline text-ink"
                        : "bg-paper border-ink text-ink"
                    }`}
                  >
                    {post.category}
                  </span>
                  <span className="font-mono text-[11.5px] text-ink-muted">
                    {formatDateId(post.updatedAt)} · {post.readMinutes} mnt baca
                  </span>
                </div>

                <h2 className="text-[19px] font-semibold tracking-[-0.015em] leading-[1.3] text-ink group-hover:text-tech">
                  {post.title}
                </h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-ink-muted">
                  {post.summary}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-hairline flex items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10.5px] px-1.5 py-0.5 bg-surface border border-hairline text-ink-muted"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-tech font-medium shrink-0">
                  <span>Baca</span>
                  <PixelIcon name="arrow-right" size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
