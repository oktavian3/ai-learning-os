"use client";

import Link from "next/link";
import { useState } from "react";
import type { CourseModule } from "@/data/types";
import { PixelIcon } from "@/components/icons/PixelIcons";
import { useReadingProgress } from "@/lib/progressStore";

export interface LessonSidebarProps {
  modules: CourseModule[];
  currentModuleSlug: string;
  currentLessonSlug: string;
  onNavigate?: () => void;
  onCollapse?: () => void;
  isDrawer?: boolean;
}

export function LessonSidebar({
  modules,
  currentModuleSlug,
  currentLessonSlug,
  onNavigate,
  onCollapse,
  isDrawer = false,
}: LessonSidebarProps) {
  const { isDone, getModuleProgress } = useReadingProgress();
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});

  const currentModule = modules.find((m) => m.slug === currentModuleSlug);
  const otherModules = modules.filter((m) => m.slug !== currentModuleSlug);

  const toggleModuleAccordion = (slug: string) => {
    setExpandedModules((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  return (
    <div className="flex flex-col h-full bg-surface text-ink">
      {/* Top Header / Collapse Control */}
      <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-hairline shrink-0">
        {isDrawer ? (
          <span className="font-mono text-[12px] uppercase tracking-[0.06em] font-semibold text-ink">
            Daftar Materi
          </span>
        ) : (
          <Link
            href="/course"
            onClick={onNavigate}
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-ink-muted hover:text-ink"
          >
            <PixelIcon name="arrow-left" size={14} />
            <span>Semua Modul</span>
          </Link>
        )}

        {onCollapse && (
          <button
            type="button"
            onClick={onCollapse}
            aria-label={isDrawer ? "Tutup daftar materi" : "Sembunyikan sidebar"}
            className="inline-flex items-center gap-1 px-2 py-1 font-mono text-[11px] text-ink-muted border border-hairline bg-paper hover:border-hairline-strong hover:text-ink cursor-pointer"
          >
            <PixelIcon name={isDrawer ? "close" : "sidebar"} size={14} />
            {!isDrawer && <span>Tutup</span>}
          </button>
        )}
      </div>

      {/* Scrollable Module & Lesson Tree */}
      <nav
        aria-label="Navigasi kurikulum"
        className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
      >
        {/* Active Module Pinned Open */}
        {currentModule && (
          <div>
            {(() => {
              const modNum = `M${String(currentModule.number).padStart(2, "0")}`;
              const { done, total } = getModuleProgress(
                currentModule.slug,
                currentModule.lessons.map((l) => l.slug)
              );
              return (
                <>
                  <div className="px-2 mb-2 flex items-center justify-between gap-2">
                    <Link
                      href={`/course/${currentModule.slug}`}
                      onClick={onNavigate}
                      className="font-mono text-[11px] uppercase tracking-[0.06em] text-tech font-semibold hover:underline truncate"
                    >
                      {modNum} · {currentModule.title}
                    </Link>
                    <span className="font-mono text-[11px] text-ink-muted shrink-0">
                      {done}/{total}
                    </span>
                  </div>
                  <ul className="m-0 p-0 list-none space-y-0.5">
                    {currentModule.lessons.map((lesson, idx) => {
                      const key = `${currentModule.slug}/${lesson.slug}`;
                      const completed = isDone(key);
                      const isCurrent = lesson.slug === currentLessonSlug;
                      return (
                        <li key={lesson.slug}>
                          <Link
                            href={`/course/${currentModule.slug}/${lesson.slug}`}
                            onClick={onNavigate}
                            aria-current={isCurrent ? "page" : undefined}
                            className={`flex items-start gap-2 px-2.5 py-2 text-[13px] leading-[1.4] border-l-2 ${
                              isCurrent
                                ? "border-tech bg-tech-tint text-ink font-medium"
                                : "border-transparent text-ink-muted hover:text-ink hover:bg-surface-hover"
                            }`}
                          >
                            <PixelIcon
                              name={completed ? "check" : "checkbox-empty"}
                              size={14}
                              className={`mt-0.5 shrink-0 ${
                                completed
                                  ? "text-tech"
                                  : isCurrent
                                  ? "text-ink"
                                  : "text-ink-muted"
                              }`}
                            />
                            <span className="min-w-0">
                              <span className="font-mono text-[11px] text-ink-muted mr-1.5">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span>{lesson.title}</span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </>
              );
            })()}
          </div>
        )}

        {/* Other Modules Accordion */}
        {otherModules.length > 0 && (
          <div className="pt-4 border-t border-hairline">
            <p className="px-2 mb-2 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
              Modul lainnya
            </p>
            <div className="space-y-1">
              {otherModules.map((mod) => {
                const modNum = `M${String(mod.number).padStart(2, "0")}`;
                const expanded = Boolean(expandedModules[mod.slug]);
                const { done, total } = getModuleProgress(
                  mod.slug,
                  mod.lessons.map((l) => l.slug)
                );

                return (
                  <div key={mod.slug}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => toggleModuleAccordion(mod.slug)}
                      className="w-full flex items-center justify-between gap-2 px-2 py-1.5 text-left text-[13px] text-ink-muted hover:text-ink hover:bg-surface-hover cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5 min-w-0">
                        <PixelIcon
                          name={expanded ? "chevron-down" : "chevron-right"}
                          size={12}
                          className="shrink-0 text-ink-muted"
                        />
                        <span className="font-mono text-[11px] shrink-0">{modNum}</span>
                        <span className="truncate">{mod.title}</span>
                      </span>
                      {done > 0 && (
                        <span className="font-mono text-[11px] text-tech shrink-0">
                          {done}/{total}
                        </span>
                      )}
                    </button>

                    {expanded && (
                      <ul className="m-0 pl-4 pr-1 py-1 list-none space-y-0.5">
                        {mod.lessons.map((lesson) => {
                          const completed = isDone(`${mod.slug}/${lesson.slug}`);
                          return (
                            <li key={lesson.slug}>
                              <Link
                                href={`/course/${mod.slug}/${lesson.slug}`}
                                onClick={onNavigate}
                                className="flex items-start gap-2 px-2 py-1.5 text-[12.5px] leading-[1.4] text-ink-muted hover:text-ink hover:bg-surface-hover"
                              >
                                <PixelIcon
                                  name={completed ? "check" : "checkbox-empty"}
                                  size={12}
                                  className={`mt-0.5 shrink-0 ${
                                    completed ? "text-tech" : "text-ink-muted"
                                  }`}
                                />
                                <span className="min-w-0">{lesson.title}</span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
