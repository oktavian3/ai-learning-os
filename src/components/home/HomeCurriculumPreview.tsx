"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { courseModules, courseTracks } from "@/data/curriculum";
import type { CourseTrack } from "@/data/types";
import { PixelIcon } from "@/components/icons/PixelIcons";
import { ContinueReadingBanner } from "@/components/ui/ContinueReadingBanner";
import { useReadingProgress } from "@/lib/progressStore";

export function HomeCurriculumPreview() {
  const [activeTrack, setActiveTrack] = useState<CourseTrack>("AI Dasar");
  const { getModuleProgress } = useReadingProgress();

  const trackModules = useMemo(
    () => courseModules.filter((m) => m.track === activeTrack),
    [activeTrack]
  );

  return (
    <section
      id="kurikulum"
      aria-labelledby="home-kurikulum-heading"
      className="border-b border-hairline bg-paper py-16 md:py-24"
    >
      <div className="mx-auto max-w-site px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 font-mono text-[12px] uppercase tracking-[0.08em] text-ink-muted">
              Kurikulum
            </p>
            <h2
              id="home-kurikulum-heading"
              className="text-[26px] font-semibold leading-[1.18] tracking-[-0.025em] text-ink md:text-[32px]"
            >
              Pilih jalur belajarmu.
            </h2>
          </div>

          <Link
            href="/course"
            className="pixel-snap inline-flex shrink-0 items-center gap-2 font-mono text-[12.5px] font-medium text-tech hover:text-tech-hover"
          >
            <span>Lihat semua {courseModules.length} modul</span>
            <PixelIcon name="arrow-right" size={14} />
          </Link>
        </div>

        <ContinueReadingBanner className="mb-6" />

        {/* Clean 4-Track Tabs */}
        <div
          role="tablist"
          aria-label="Pilih jalur kurikulum"
          className="mb-6 flex flex-wrap items-center gap-2"
        >
          {courseTracks.map((track) => {
            const active = activeTrack === track;
            const count = courseModules.filter((m) => m.track === track).length;
            return (
              <button
                key={track}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTrack(track)}
                className={`pixel-snap cursor-pointer rounded-px border px-3.5 py-2 font-mono text-[12px] ${
                  active
                    ? "border-ink bg-ink font-medium text-paper"
                    : "border-hairline bg-surface text-ink-muted hover:border-hairline-strong hover:text-ink"
                }`}
              >
                {track} <span className="opacity-70">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Sleek Scannable Module Cards (Zero Paragraph Walls) */}
        <div className="grid grid-cols-1 border-t border-l border-hairline md:grid-cols-2">
          {trackModules.map((mod) => {
            const modNum = `M${String(mod.number).padStart(2, "0")}`;
            const { done, total } = getModuleProgress(
              mod.slug,
              mod.lessons.map((l) => l.slug)
            );
            const readTotal = mod.lessons.reduce((sum, l) => sum + l.readMinutes, 0);

            return (
              <Link
                key={mod.slug}
                href={`/course/${mod.slug}`}
                className="pixel-snap group flex items-center justify-between gap-4 border-r border-b border-hairline bg-paper p-5 hover:bg-surface sm:p-6"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-hairline bg-surface group-hover:bg-paper">
                    <PixelIcon name={mod.icon} size={22} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
                      <span className="font-semibold text-ink">{modNum}</span>
                      <span>·</span>
                      <span>{mod.level}</span>
                      <span>·</span>
                      <span>
                        {total} materi ({readTotal} mnt)
                      </span>
                      {done > 0 && (
                        <>
                          <span>·</span>
                          <span className="font-medium text-tech">
                            {done}/{total}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-1 truncate text-[16px] font-semibold tracking-[-0.015em] text-ink group-hover:text-tech sm:text-[17px]">
                      {mod.title}
                    </h3>
                  </div>
                </div>

                <PixelIcon
                  name="arrow-right"
                  size={14}
                  className="shrink-0 text-ink-muted group-hover:text-tech"
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
