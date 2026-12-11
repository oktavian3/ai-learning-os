"use client";

import Link from "next/link";
import type { CourseModule } from "@/data/types";
import { PixelIcon } from "@/components/icons/PixelIcons";
import { useReadingProgress } from "@/lib/progressStore";

export interface ModuleLessonListProps {
  module: CourseModule;
}

export function ModuleLessonList({ module }: ModuleLessonListProps) {
  const { isDone, getModuleProgress } = useReadingProgress();

  const { done, total } = getModuleProgress(
    module.slug,
    module.lessons.map((l) => l.slug)
  );
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const firstUncompleted = module.lessons.find(
    (lesson) => !isDone(`${module.slug}/${lesson.slug}`)
  );
  const ctaLesson = firstUncompleted ?? module.lessons[0];
  const ctaLabel =
    done === 0
      ? "Mulai Modul"
      : done === total
      ? "Baca Ulang Modul"
      : `Lanjutkan: ${ctaLesson?.code ?? ""}`;

  return (
    <div>
      {/* Action + Progress Strip */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border border-hairline bg-surface px-4 py-3">
        <div className="flex items-center gap-3">
          {ctaLesson && (
            <Link
              href={`/course/${module.slug}/${ctaLesson.slug}`}
              className="pixel-snap inline-flex items-center gap-2 px-4 py-2 bg-tech hover:bg-tech-hover text-paper font-mono text-[13px] font-medium rounded-px"
            >
              <span>{ctaLabel}</span>
              <PixelIcon name="arrow-right" size={14} />
            </Link>
          )}
        </div>

        <div className="flex items-center gap-3 font-mono text-[12px]">
          <span className={done > 0 ? "text-tech font-medium" : "text-ink-muted"}>
            {done}/{total} materi selesai
          </span>
          {done > 0 && (
            <div
              aria-hidden="true"
              className="w-24 h-1.5 bg-hairline overflow-hidden"
            >
              <div className="h-full bg-tech" style={{ width: `${pct}%` }} />
            </div>
          )}
        </div>
      </div>

      {/* Ordered Lesson Rows */}
      <div className="border-t border-l border-r border-hairline bg-paper">
        {module.lessons.map((lesson, idx) => {
          const completed = isDone(`${module.slug}/${lesson.slug}`);
          return (
            <Link
              key={lesson.slug}
              href={`/course/${module.slug}/${lesson.slug}`}
              className="group flex items-start justify-between gap-4 px-5 py-4 border-b border-hairline hover:bg-surface"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <span className="mt-0.5 shrink-0">
                  <PixelIcon
                    name={completed ? "check" : "checkbox-empty"}
                    size={16}
                    className={completed ? "text-tech" : "text-ink-muted"}
                  />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-mono text-[11px] font-semibold text-tech">
                      {lesson.code}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      Materi {String(idx + 1).padStart(2, "0")}
                    </span>
                    {completed && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.06em] px-1.5 py-0.5 bg-tech-tint text-tech border border-tech/40">
                        Selesai
                      </span>
                    )}
                  </div>
                  <h3 className="text-[16px] font-semibold text-ink group-hover:text-tech leading-[1.35]">
                    {lesson.title}
                  </h3>
                  <p className="mt-1 text-[14px] text-ink-muted leading-[1.55]">
                    {lesson.summary}
                  </p>
                </div>
              </div>

              <div className="shrink-0 flex items-center gap-2 font-mono text-[12px] text-ink-muted mt-1">
                <span className="whitespace-nowrap">{lesson.readMinutes} mnt</span>
                <PixelIcon
                  name="arrow-right"
                  size={14}
                  className="text-ink-muted group-hover:text-tech"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
