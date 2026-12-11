"use client";

import Link from "next/link";
import { courseModules } from "@/data/curriculum";
import { PixelIcon } from "@/components/icons/PixelIcons";
import { useReadingProgress } from "@/lib/progressStore";

export interface ContinueReadingBannerProps {
  className?: string;
}

export function ContinueReadingBanner({ className = "" }: ContinueReadingBannerProps) {
  const { lastVisited, completed, totalDone } = useReadingProgress();

  // Hidden during SSR and for first-time visitors with no progress/history
  if (!lastVisited && totalDone === 0) return null;

  const totalLessons = courseModules.reduce((acc, mod) => acc + mod.lessons.length, 0);

  // Determine best target lesson:
  // 1. If lastVisited exists, is still valid in curriculum, and not yet completed -> resume it
  // 2. Otherwise pick the first uncompleted lesson across courseModules
  let label = "Lanjutkan baca";
  let href = "/course";
  let detail = "";
  let badge = "";

  if (lastVisited) {
    const key = `${lastVisited.moduleSlug}/${lastVisited.lessonSlug}`;
    const validMod = courseModules.find((m) => m.slug === lastVisited.moduleSlug);
    const validLesson = validMod?.lessons.find((l) => l.slug === lastVisited.lessonSlug);
    if (validMod && validLesson && !completed[key]) {
      href = `/course/${validMod.slug}/${validLesson.slug}`;
      badge = validLesson.code;
      detail = validLesson.title;
    }
  }

  if (!detail) {
    let foundNext = false;
    for (const mod of courseModules) {
      for (const lesson of mod.lessons) {
        if (!completed[`${mod.slug}/${lesson.slug}`]) {
          label = "Materi berikutnya";
          href = `/course/${mod.slug}/${lesson.slug}`;
          badge = lesson.code;
          detail = lesson.title;
          foundNext = true;
          break;
        }
      }
      if (foundNext) break;
    }

    if (!foundNext) {
      label = "Kurikulum selesai";
      href = "/prompts";
      badge = `${totalDone}/${totalLessons}`;
      detail = "Lanjut praktik di Prompt Lab";
    }
  }

  return (
    <div
      className={`border border-hairline bg-surface px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 ${className}`.trim()}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="font-mono text-[11px] uppercase tracking-[0.06em] px-1.5 py-0.5 bg-tech-tint text-tech border border-tech/30 shrink-0">
          {label}
        </span>
        <span className="font-mono text-[12px] text-ink-muted shrink-0">{badge}</span>
        <span className="text-[14px] font-medium text-ink truncate">{detail}</span>
      </div>
      <Link
        href={href}
        className="pixel-snap shrink-0 inline-flex items-center gap-1.5 font-mono text-[12px] text-tech hover:text-tech-hover font-medium"
      >
        <span>Buka</span>
        <PixelIcon name="arrow-right" size={14} />
      </Link>
    </div>
  );
}
