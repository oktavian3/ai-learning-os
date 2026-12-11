"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { courseModules } from "@/data/curriculum";
import type { CourseModule, CourseTrack, Level } from "@/data/types";
import { PixelIcon } from "@/components/icons/PixelIcons";
import { ContinueReadingBanner } from "@/components/ui/ContinueReadingBanner";
import { useReadingProgress } from "@/lib/progressStore";

type FilterTrack = "Semua Jalur" | CourseTrack;
type FilterLevel = "Semua" | Level;

const TRACK_FILTERS: FilterTrack[] = [
  "Semua Jalur",
  "AI Dasar",
  "GenAI & Konten",
  "Coding & Agent",
  "Bisnis & Workflow",
];

const LEVEL_FILTERS: FilterLevel[] = ["Semua", "Pemula", "Menengah", "Lanjutan"];

export interface CurriculumGridProps {
  modules?: CourseModule[];
  showSectionHeader?: boolean;
  showReset?: boolean;
}

export function CurriculumGrid({
  modules = courseModules,
  showSectionHeader = true,
  showReset = false,
}: CurriculumGridProps) {
  const [trackFilter, setTrackFilter] = useState<FilterTrack>("Semua Jalur");
  const [levelFilter, setLevelFilter] = useState<FilterLevel>("Semua");
  const [confirmReset, setConfirmReset] = useState(false);

  const { getModuleProgress, totalDone, resetProgress } = useReadingProgress();

  const totalLessons = useMemo(
    () => modules.reduce((sum, mod) => sum + mod.lessons.length, 0),
    [modules]
  );

  const countsByTrack = useMemo(() => {
    const counts: Record<FilterTrack, number> = {
      "Semua Jalur": modules.length,
      "AI Dasar": 0,
      "GenAI & Konten": 0,
      "Coding & Agent": 0,
      "Bisnis & Workflow": 0,
    };
    for (const mod of modules) {
      if (mod.track) counts[mod.track] += 1;
    }
    return counts;
  }, [modules]);

  const countsByLevel = useMemo(() => {
    const counts: Record<FilterLevel, number> = {
      Semua: modules.length,
      Pemula: 0,
      Menengah: 0,
      Lanjutan: 0,
    };
    for (const mod of modules) {
      counts[mod.level] += 1;
    }
    return counts;
  }, [modules]);

  const visibleModules = useMemo(() => {
    return modules.filter((mod) => {
      if (trackFilter !== "Semua Jalur" && mod.track !== trackFilter) return false;
      if (levelFilter !== "Semua" && mod.level !== levelFilter) return false;
      return true;
    });
  }, [trackFilter, levelFilter, modules]);

  return (
    <div>
      {showSectionHeader && (
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-ink-muted mb-2">
              02 / KURIKULUM LENGKAP
            </p>
            <h2 className="text-[24px] md:text-[28px] font-semibold tracking-[-0.02em] leading-[1.2] text-ink">
              Dari AI Dasar, GenAI, Bisnis, sampai Agent &amp; Eval.
            </h2>
          </div>
          {totalDone > 0 && (
            <span className="font-mono text-[12px] text-tech">
              Progress: {totalDone}/{totalLessons} selesai
            </span>
          )}
        </div>
      )}

      {/* Optional Resume Banner (client-only when history exists) */}
      <ContinueReadingBanner className="mb-4" />

      {/* Dual Filter Bar: Jalur Belajar (Track) + Level */}
      <div className="border border-hairline bg-surface p-3.5 mb-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Jalur Belajar Filter */}
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter jalur belajar">
            {TRACK_FILTERS.map((track) => {
              const active = trackFilter === track;
              return (
                <button
                  key={track}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTrackFilter(track)}
                  className={`pixel-snap px-2.5 py-1.5 font-mono text-[12px] border rounded-px cursor-pointer ${
                    active
                      ? "bg-ink text-paper border-ink font-medium"
                      : "bg-paper text-ink-muted border-hairline hover:text-ink hover:border-hairline-strong"
                  }`}
                >
                  {track} ({countsByTrack[track]})
                </button>
              );
            })}
          </div>

          {/* Level Filter */}
          <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Filter level modul">
            {LEVEL_FILTERS.map((level) => {
              const active = levelFilter === level;
              return (
                <button
                  key={level}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setLevelFilter(level)}
                  className={`pixel-snap px-2.5 py-1 font-mono text-[11px] border rounded-px cursor-pointer ${
                    active
                      ? "bg-tech-tint text-tech border-tech font-medium"
                      : "bg-paper text-ink-muted border-hairline hover:text-ink"
                  }`}
                >
                  {level} ({countsByLevel[level]})
                </button>
              );
            })}
          </div>
        </div>

        {!showSectionHeader && totalDone > 0 && (
          <div className="pt-2 border-t border-hairline flex items-center justify-between font-mono text-[12px]">
            <span className="text-ink-muted">
              Menampilkan {visibleModules.length} dari {modules.length} modul
            </span>
            <span className="text-tech font-medium">
              {totalDone}/{totalLessons} materi selesai
            </span>
          </div>
        )}
      </div>

      {/* Collapsed 1px Hairline Architectural Grid */}
      {visibleModules.length === 0 ? (
        <div className="border border-hairline bg-surface p-8 text-center">
          <p className="text-[15px] font-medium text-ink">
            Tidak ada modul untuk kombinasi jalur dan level ini.
          </p>
          <button
            type="button"
            onClick={() => {
              setTrackFilter("Semua Jalur");
              setLevelFilter("Semua");
            }}
            className="mt-4 px-3 py-1.5 font-mono text-[12px] border border-hairline bg-paper text-ink hover:border-hairline-strong cursor-pointer"
          >
            Tampilkan semua {modules.length} modul
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-hairline">
          {visibleModules.map((mod) => {
            const modNum = `M${String(mod.number).padStart(2, "0")}`;
            const lessonSlugs = mod.lessons.map((l) => l.slug);
            const { done, total } = getModuleProgress(mod.slug, lessonSlugs);
            const readTotal = mod.lessons.reduce((sum, l) => sum + l.readMinutes, 0);
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;

            return (
              <Link
                key={mod.slug}
                href={`/course/${mod.slug}`}
                className="group relative flex flex-col justify-between p-6 bg-paper hover:bg-surface border-r border-b border-hairline pixel-snap"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex items-center justify-center w-9 h-9 border border-hairline bg-surface group-hover:bg-paper shrink-0">
                        <PixelIcon name={mod.icon} size={24} />
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                        <span className="font-mono text-[12px] font-semibold text-ink-muted">
                          {modNum}
                        </span>
                        {mod.track && (
                          <span className="font-mono text-[10.5px] px-1.5 py-0.5 bg-surface border border-hairline text-ink-muted truncate">
                            {mod.track}
                          </span>
                        )}
                      </div>
                    </div>
                    <span
                      className={`font-mono text-[11px] px-2 py-0.5 border shrink-0 ${
                        mod.level === "Pemula"
                          ? "bg-surface border-hairline text-ink"
                          : mod.level === "Menengah"
                          ? "bg-tech-tint border-tech/40 text-tech"
                          : "bg-paper border-ink text-ink"
                      }`}
                    >
                      {mod.level}
                    </span>
                  </div>

                  <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-ink group-hover:text-tech">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-ink-muted">
                    {mod.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-hairline flex items-center justify-between gap-3 font-mono text-[12px]">
                  <span className="text-ink-muted">
                    {total} materi · {readTotal} mnt
                  </span>
                  <span className="inline-flex items-center gap-2">
                    {done > 0 && (
                      <span className="text-tech font-medium">
                        {done}/{total} selesai
                      </span>
                    )}
                    <PixelIcon
                      name="arrow-right"
                      size={14}
                      className="text-ink-muted group-hover:text-tech"
                    />
                  </span>
                </div>

                {done > 0 && (
                  <div
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-hairline"
                  >
                    <div
                      className="h-full bg-tech"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      )}

      {/* Quiet Progress Reset on /course */}
      {showReset && totalDone > 0 && (
        <div className="mt-4 flex items-center justify-end gap-3 font-mono text-[12px] text-ink-muted">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="underline underline-offset-4 hover:text-ink cursor-pointer"
            >
              Reset progres lokal
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 border border-hairline bg-surface px-3 py-1">
              <span>Hapus {totalDone} progres?</span>
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                }}
                className="text-tech font-medium hover:underline cursor-pointer"
              >
                Ya, hapus
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-ink-muted hover:text-ink cursor-pointer"
              >
                Batal
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
