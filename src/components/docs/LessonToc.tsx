"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PixelIcon } from "@/components/icons/PixelIcons";

export interface TocHeading {
  id: string;
  label: string;
}

export interface RelatedGlossaryLink {
  slug: string;
  term: string;
}

export interface LessonTocProps {
  headings: TocHeading[];
  relatedGlossary?: RelatedGlossaryLink[];
  variant?: "sidebar" | "inline";
  onNavigate?: () => void;
}

export function LessonToc({
  headings,
  relatedGlossary = [],
  variant = "sidebar",
  onNavigate,
}: LessonTocProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    setActiveId(headings[0]?.id ?? "");
    if (typeof window === "undefined" || headings.length === 0) return;

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-84px 0px -68% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0 && relatedGlossary.length === 0) return null;

  if (variant === "inline") {
    return (
      <details className="border border-hairline bg-surface rounded-px mb-6">
        <summary className="list-none cursor-pointer px-4 py-2.5 flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.06em] text-ink">
          <span>Di halaman ini ({headings.length})</span>
          <PixelIcon name="chevron-down" size={14} className="text-ink-muted" />
        </summary>
        <nav aria-label="Daftar isi materi" className="px-4 pb-3 pt-1 border-t border-hairline">
          <ul className="space-y-1.5 m-0 p-0 list-none">
            {headings.map((heading) => {
              const active = activeId === heading.id;
              return (
                <li key={heading.id}>
                  <a
                    href={`#${heading.id}`}
                    onClick={onNavigate}
                    className={`block py-1 pl-3 text-[13px] leading-[1.4] border-l-2 ${
                      active
                        ? "border-tech text-ink font-medium"
                        : "border-hairline text-ink-muted hover:text-ink"
                    }`}
                  >
                    {heading.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </details>
    );
  }

  return (
    <aside
      aria-label="Navigasi halaman"
      className="sticky top-[80px] max-h-[calc(100vh-96px)] overflow-y-auto"
    >
      {headings.length > 0 && (
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-3">
            Di halaman ini
          </p>
          <nav aria-label="Daftar isi materi">
            <ul className="m-0 p-0 list-none space-y-1">
              {headings.map((heading) => {
                const active = activeId === heading.id;
                return (
                  <li key={heading.id}>
                    <a
                      href={`#${heading.id}`}
                      onClick={onNavigate}
                      aria-current={active ? "location" : undefined}
                      className={`block py-1 pl-3 text-[13px] leading-[1.45] border-l-2 ${
                        active
                          ? "border-tech text-ink font-medium"
                          : "border-hairline text-ink-muted hover:text-ink hover:border-hairline-strong"
                      }`}
                    >
                      {heading.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}

      {relatedGlossary.length > 0 && (
        <div className="mt-6 pt-5 border-t border-hairline">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-2.5">
            Istilah terkait
          </p>
          <div className="flex flex-wrap gap-1.5">
            {relatedGlossary.map((item) => (
              <Link
                key={item.slug}
                href={`/glossary#${item.slug}`}
                className="font-mono text-[11px] px-2 py-1 border border-hairline bg-surface text-ink-muted hover:border-tech hover:text-tech hover:bg-tech-tint"
              >
                {item.term}
              </Link>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
