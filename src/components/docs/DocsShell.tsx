"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { CourseModule, Lesson } from "@/data/types";
import { PixelIcon } from "@/components/icons/PixelIcons";
import { markVisited, useReadingProgress } from "@/lib/progressStore";
import { LessonSidebar } from "./LessonSidebar";
import {
  LessonToc,
  type RelatedGlossaryLink,
  type TocHeading,
} from "./LessonToc";

const SIDEBAR_STORAGE_KEY = "nurai:sidebar-collapsed";

export interface DocsShellProps {
  modules: CourseModule[];
  currentModule: CourseModule;
  currentLesson: Lesson;
  headings: TocHeading[];
  relatedGlossary?: RelatedGlossaryLink[];
  children: React.ReactNode;
}

export function DocsShell({
  modules,
  currentModule,
  currentLesson,
  headings,
  relatedGlossary = [],
  children,
}: DocsShellProps) {
  const pathname = usePathname();
  const { getModuleProgress } = useReadingProgress();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const mobileTriggerRef = useRef<HTMLButtonElement>(null);

  const { done, total } = getModuleProgress(
    currentModule.slug,
    currentModule.lessons.map((l) => l.slug)
  );

  // Hydrate desktop sidebar collapsed preference after mount (SSR-safe)
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SIDEBAR_STORAGE_KEY);
      if (saved === "1") setSidebarCollapsed(true);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  // Record last visited lesson for "Lanjutkan baca"
  useEffect(() => {
    markVisited({
      moduleSlug: currentModule.slug,
      lessonSlug: currentLesson.slug,
      moduleTitle: currentModule.title,
      lessonTitle: currentLesson.title,
    });
  }, [
    currentModule.slug,
    currentModule.title,
    currentLesson.slug,
    currentLesson.title,
  ]);

  // Close mobile overlays on route change
  useEffect(() => {
    setMobileDrawerOpen(false);
    setMobileTocOpen(false);
  }, [pathname]);

  // Lock body scroll & bind Escape when mobile drawer is open
  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileDrawerOpen(false);
        window.requestAnimationFrame(() => mobileTriggerRef.current?.focus());
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileDrawerOpen]);

  const toggleDesktopSidebar = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SIDEBAR_STORAGE_KEY, next ? "1" : "0");
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <div className="bg-paper min-h-[calc(100vh-56px)]">
      {/* Mobile (<768px) Sticky Sub-bar directly below 56px Navbar */}
      <div className="md:hidden sticky top-[56px] z-30 h-[44px] bg-surface border-b border-hairline px-4 flex items-center justify-between gap-2">
        <button
          ref={mobileTriggerRef}
          type="button"
          onClick={() => {
            setMobileTocOpen(false);
            setMobileDrawerOpen(true);
          }}
          aria-expanded={mobileDrawerOpen}
          aria-controls="mobile-lesson-drawer"
          className="inline-flex items-center gap-2 font-mono text-[12px] text-ink cursor-pointer"
        >
          <PixelIcon name="sidebar" size={14} className="text-ink-muted" />
          <span>Daftar Materi</span>
          <span className="text-ink-muted">
            {done}/{total}
          </span>
        </button>

        {headings.length > 0 && (
          <button
            type="button"
            onClick={() => setMobileTocOpen((prev) => !prev)}
            aria-expanded={mobileTocOpen}
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-ink-muted hover:text-ink cursor-pointer"
          >
            <span>Di halaman ini</span>
            <PixelIcon name="chevron-down" size={12} />
          </button>
        )}
      </div>

      {/* Mobile Inline TOC Dropdown */}
      {mobileTocOpen && headings.length > 0 && (
        <div className="md:hidden sticky top-[100px] z-20 bg-surface border-b border-hairline px-4 py-3">
          <nav aria-label="Daftar isi materi mobile">
            <ul className="m-0 p-0 list-none space-y-1.5">
              {headings.map((h) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    onClick={() => setMobileTocOpen(false)}
                    className="block py-1 pl-3 text-[13px] border-l border-hairline text-ink hover:border-tech hover:text-tech"
                  >
                    {h.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}

      {/* Mobile Slide-Over Drawer */}
      {mobileDrawerOpen && (
        <div
          id="mobile-lesson-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Daftar materi kurikulum"
          className="md:hidden fixed inset-0 z-50 bg-ink/35 flex"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setMobileDrawerOpen(false);
              window.requestAnimationFrame(() => mobileTriggerRef.current?.focus());
            }
          }}
        >
          <div className="w-[min(300px,85vw)] h-full bg-surface border-r border-ink">
            <LessonSidebar
              modules={modules}
              currentModuleSlug={currentModule.slug}
              currentLessonSlug={currentLesson.slug}
              isDrawer
              onNavigate={() => setMobileDrawerOpen(false)}
              onCollapse={() => {
                setMobileDrawerOpen(false);
                window.requestAnimationFrame(() => mobileTriggerRef.current?.focus());
              }}
            />
          </div>
        </div>
      )}

      {/* Desktop & Tablet Multi-Column Static Docs Grid */}
      <div className="max-w-docs mx-auto flex items-start">
        {/* Left Collapsible Sidebar (>=768px) */}
        {!sidebarCollapsed && (
          <aside className="hidden md:block w-[236px] xl:w-[256px] shrink-0 sticky top-[56px] h-[calc(100vh-56px)] border-r border-hairline bg-surface">
            <LessonSidebar
              modules={modules}
              currentModuleSlug={currentModule.slug}
              currentLessonSlug={currentLesson.slug}
              onCollapse={toggleDesktopSidebar}
            />
          </aside>
        )}

        {/* Center Reading Column (Static 68ch measure) */}
        <div className="flex-1 min-w-0 px-4 md:px-6 lg:px-8 xl:px-12 py-8 md:py-10">
          <div className="max-w-reading mx-auto">
            {sidebarCollapsed && (
              <div className="hidden md:block mb-5">
                <button
                  type="button"
                  onClick={toggleDesktopSidebar}
                  className="inline-flex items-center gap-2 px-2.5 py-1.5 font-mono text-[12px] border border-hairline bg-surface text-ink hover:border-hairline-strong cursor-pointer"
                >
                  <PixelIcon name="sidebar" size={14} className="text-ink-muted" />
                  <span>Tampilkan Daftar Materi</span>
                </button>
              </div>
            )}

            {/* Tablet (768–1023px) Inline Collapsible TOC */}
            <div className="hidden md:block lg:hidden">
              <LessonToc
                headings={headings}
                relatedGlossary={relatedGlossary}
                variant="inline"
              />
            </div>

            {children}
          </div>
        </div>

        {/* Right Sticky TOC Rail (>=1024px) */}
        <div className="hidden lg:block w-[204px] xl:w-[224px] shrink-0 self-stretch pr-4 xl:pr-6 py-10">
          <LessonToc
            headings={headings}
            relatedGlossary={relatedGlossary}
            variant="sidebar"
          />
        </div>
      </div>
    </div>
  );
}
