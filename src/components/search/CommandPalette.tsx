"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { blogPosts } from "@/data/blog";
import { courseModules } from "@/data/curriculum";
import { glossaryTerms } from "@/data/glossary";
import { promptTemplates } from "@/data/prompts";
import { skillCheckQuestions } from "@/data/skillCheck";
import { workflowPlaybooks } from "@/data/workflows";
import { PixelIcon, type PixelIconName } from "@/components/icons/PixelIcons";
import { useReadingProgress } from "@/lib/progressStore";
import {
  buildSearchIndex,
  searchEntries,
  type SearchCategory,
  type SearchEntry,
  type SearchGroup,
} from "@/lib/searchIndex";

const CATEGORY_ICON: Record<SearchCategory, PixelIconName> = {
  module: "layers",
  lesson: "arrow-right",
  blog: "skill-file",
  workflow: "workflow-pipe",
  glossary: "glossary-book",
  prompt: "prompt-lab",
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const router = useRouter();
  const pathname = usePathname();
  const { lastVisited } = useReadingProgress();

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const index = useMemo(() => buildSearchIndex(), []);

  const quickJumpGroups = useMemo<SearchGroup[]>(() => {
    const quickItems: SearchEntry[] = [];

    if (lastVisited) {
      quickItems.push({
        id: "quick:continue",
        category: "lesson",
        title: `Lanjutkan: ${lastVisited.lessonTitle}`,
        subtitle: lastVisited.moduleTitle,
        href: `/course/${lastVisited.moduleSlug}/${lastVisited.lessonSlug}`,
        keywords: "",
        meta: "Terakhir dibaca",
      });
    }

    const coreModules = courseModules.slice(0, 3).map<SearchEntry>((mod) => ({
      id: `quick:module:${mod.slug}`,
      category: "module",
      title: mod.title,
      subtitle: mod.description,
      href: `/course/${mod.slug}`,
      keywords: "",
      meta: `M${String(mod.number).padStart(2, "0")} · ${mod.level}`,
    }));

    const hubs: SearchEntry[] = [
      {
        id: "quick:hub:course",
        category: "module",
        title: "Semua Modul Kurikulum",
        subtitle: `${courseModules.length} modul dari AI Dasar, GenAI, Bisnis, sampai Coding & Agent`,
        href: "/course",
        keywords: "",
        meta: "/course",
      },
      {
        id: "quick:hub:blog",
        category: "blog",
        title: "Blog & Tutorial",
        subtitle: `${blogPosts.length} artikel tutorial, bedah tool, dan update AI terbaru`,
        href: "/blog",
        keywords: "",
        meta: "/blog",
      },
      {
        id: "quick:hub:workflows",
        category: "workflow",
        title: "Workflows Siap Tes",
        subtitle: `${workflowPlaybooks.length} alur kerja nyata dengan prompt & checklist verifikasi`,
        href: "/workflows",
        keywords: "",
        meta: "/workflows",
      },
      {
        id: "quick:hub:prompts",
        category: "prompt",
        title: "Prompt Lab",
        subtitle: `${promptTemplates.length} template prompt & workflow siap salin`,
        href: "/prompts",
        keywords: "",
        meta: "/prompts",
      },
      {
        id: "quick:hub:glossary",
        category: "glossary",
        title: "Glosarium AI Lengkap",
        subtitle: `${glossaryTerms.length} istilah AI modern dalam Bahasa Indonesia`,
        href: "/glossary",
        keywords: "",
        meta: "/glossary",
      },
      {
        id: "quick:hub:skill-check",
        category: "lesson",
        title: "Skill Check (2 Menit)",
        subtitle: `${skillCheckQuestions.length} pertanyaan untuk tahu mulai dari modul & workflow mana`,
        href: "/skill-check",
        keywords: "",
        meta: "/skill-check",
      },
    ];

    const groups: SearchGroup[] = [];
    if (quickItems.length > 0) {
      groups.push({ category: "lesson", label: "Lanjutkan Baca", items: quickItems });
    }
    groups.push({ category: "module", label: "Akses Cepat", items: hubs });
    groups.push({ category: "module", label: "Modul Awal", items: coreModules });
    return groups;
  }, [lastVisited]);

  const groups = useMemo<SearchGroup[]>(() => {
    if (!query.trim()) return quickJumpGroups;
    return searchEntries(query, index);
  }, [query, index, quickJumpGroups]);

  const flatItems = useMemo(
    () => groups.flatMap((group) => group.items),
    [groups]
  );

  const openModal = useCallback(() => {
    if (typeof document !== "undefined") {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
    }
    setOpen(true);
    setActiveIndex(0);
  }, []);

  const closeModal = useCallback((restoreFocus = true) => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
    if (restoreFocus) {
      const target = previousFocusRef.current;
      previousFocusRef.current = null;
      window.setTimeout(() => {
        target?.focus?.();
      }, 0);
    } else {
      previousFocusRef.current = null;
      inputRef.current?.blur();
    }
  }, []);

  const navigateTo = useCallback(
    (entry: SearchEntry) => {
      // Do NOT restore focus to the navbar trigger button when navigating
      closeModal(false);
      const [targetPath, hash] = entry.href.split("#");
      if (hash && targetPath === pathname) {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ block: "start" });
          window.history.replaceState(null, "", entry.href);
          return;
        }
      }
      router.push(entry.href);
    },
    [closeModal, pathname, router]
  );

  // Guarantee palette closes on any route change
  useEffect(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
    previousFocusRef.current = null;
  }, [pathname]);

  // Global keyboard shortcuts (Cmd+K / Ctrl+K / "/") & custom event from Navbar
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => {
          if (prev) {
            setQuery("");
            setActiveIndex(0);
            window.requestAnimationFrame(() => previousFocusRef.current?.focus?.());
            return false;
          }
          previousFocusRef.current = document.activeElement as HTMLElement | null;
          setActiveIndex(0);
          return true;
        });
        return;
      }

      if (event.key === "/" && !open && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const active = document.activeElement as HTMLElement | null;
        const tag = active?.tagName?.toLowerCase();
        const isEditable =
          tag === "input" ||
          tag === "textarea" ||
          tag === "select" ||
          Boolean(active?.isContentEditable);
        if (!isEditable) {
          event.preventDefault();
          openModal();
        }
      }
    };

    const onCustomOpen = () => openModal();

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("nurai:open-search", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("nurai:open-search", onCustomOpen);
    };
  }, [open, openModal]);

  // Body scroll lock + autofocus when opened
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  // Clamp activeIndex when result list changes
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Scroll active item into view on keyboard navigation
  useEffect(() => {
    if (!open || flatItems.length === 0) return;
    const activeItem = flatItems[activeIndex];
    if (!activeItem) return;
    const el = listRef.current?.querySelector<HTMLElement>(
      `[data-cmd-id="${CSS.escape(activeItem.id)}"]`
    );
    el?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, flatItems, open]);

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeModal(true);
      return;
    }
    if (flatItems.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      event.stopPropagation();
      setActiveIndex((prev) => (prev + 1) % flatItems.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      event.stopPropagation();
      setActiveIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();
      const target = flatItems[activeIndex];
      if (target) navigateTo(target);
    }
  };

  if (!open) return null;

  const activeEntry = flatItems[activeIndex];
  let runningIndex = 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pencarian NuraiLabs"
      onKeyDown={handleDialogKeyDown}
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-ink/35"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeModal(true);
      }}
    >
      <div className="w-full max-w-[600px] bg-paper border border-ink rounded-px overflow-hidden flex flex-col max-h-[72vh]">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 py-3 bg-surface border-b border-hairline">
          <PixelIcon name="search" size={16} className="text-ink-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="nurai-cmd-listbox"
            aria-activedescendant={activeEntry ? `cmd-opt-${activeEntry.id}` : undefined}
            aria-autocomplete="list"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari modul, materi, artikel blog, workflow, istilah, atau prompt..."
            className="w-full bg-transparent text-[15px] text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={() => closeModal(true)}
            aria-label="Tutup pencarian"
            className="shrink-0 inline-flex items-center gap-1 px-1.5 py-0.5 font-mono text-[11px] text-ink-muted border border-hairline bg-paper hover:border-hairline-strong hover:text-ink cursor-pointer"
          >
            <span>ESC</span>
          </button>
        </div>

        {/* Results List */}
        <div
          ref={listRef}
          id="nurai-cmd-listbox"
          role="listbox"
          aria-label="Hasil pencarian"
          className="overflow-y-auto divide-y divide-hairline"
        >
          {flatItems.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <p className="text-[14px] text-ink font-medium">
                Tidak ada hasil untuk &ldquo;{query}&rdquo;.
              </p>
              <p className="mt-1 text-[13px] text-ink-muted">
                Coba kata kunci lain seperti <span className="font-mono text-ink">MCP</span>,{" "}
                <span className="font-mono text-ink">Context Engineering</span>, atau{" "}
                <span className="font-mono text-ink">Eval</span>.
              </p>
            </div>
          ) : (
            groups.map((group) => (
              <div key={`${group.category}-${group.label}`} className="py-2">
                <div className="px-4 py-1 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                    {group.label}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {group.items.length}
                  </span>
                </div>
                <div>
                  {group.items.map((item) => {
                    const itemIndex = runningIndex;
                    runningIndex += 1;
                    const isActive = itemIndex === activeIndex;
                    return (
                      <button
                        key={item.id}
                        id={`cmd-opt-${item.id}`}
                        data-cmd-id={item.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onMouseEnter={() => setActiveIndex(itemIndex)}
                        onClick={() => navigateTo(item)}
                        className={`w-full text-left px-4 py-2.5 flex items-start justify-between gap-3 cursor-pointer border-l-2 ${
                          isActive
                            ? "bg-tech-tint border-tech text-ink"
                            : "bg-paper border-transparent text-ink hover:bg-surface"
                        }`}
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <PixelIcon
                            name={CATEGORY_ICON[item.category]}
                            size={16}
                            className={`mt-0.5 shrink-0 ${
                              isActive ? "text-tech" : "text-ink-muted"
                            }`}
                          />
                          <div className="min-w-0">
                            <div className="text-[14px] font-medium text-ink truncate">
                              {item.title}
                            </div>
                            <div className="text-[12px] text-ink-muted line-clamp-1 mt-0.5">
                              {item.subtitle}
                            </div>
                          </div>
                        </div>
                        {item.meta && (
                          <span className="font-mono text-[11px] text-ink-muted shrink-0 mt-0.5">
                            {item.meta}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Shortcut Strip */}
        <div className="px-4 py-2 bg-surface border-t border-hairline flex items-center justify-between gap-4 font-mono text-[11px] text-ink-muted">
          <div className="flex items-center gap-3">
            <span>↑↓ navigasi</span>
            <span>↵ buka</span>
            <span>esc tutup</span>
          </div>
          <span>NuraiLabs Search</span>
        </div>
      </div>
    </div>
  );
}
