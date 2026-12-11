"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NuraiPixelMark, PixelIcon } from "@/components/icons/PixelIcons";
import { MotionToggle } from "@/components/motion/MotionToggle";

const DESKTOP_NAV_LINKS = [
  { label: "Kurikulum", href: "/course" },
  { label: "Blog", href: "/blog" },
  { label: "Workflows", href: "/workflows" },
  { label: "Prompt Lab", href: "/prompts" },
  { label: "Glosarium", href: "/glossary" },
] as const;

const MOBILE_NAV_LINKS = [
  ...DESKTOP_NAV_LINKS,
  { label: "Skill Check", href: "/skill-check" },
] as const;

function isRouteActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const openSearch = () => {
    setMobileOpen(false);
    window.dispatchEvent(new CustomEvent("nurai:open-search"));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-paper">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:border focus:border-tech focus:bg-tech focus:px-3 focus:py-2 focus:font-mono focus:text-[12px] focus:text-paper"
      >
        Langsung ke konten
      </a>

      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-14 max-w-site items-center justify-between gap-4 px-4 sm:px-6"
      >
        {/* Brand */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2.5 text-[15px] font-bold tracking-[-0.03em] text-ink"
          aria-label="Beranda NuraiLabs"
        >
          <NuraiPixelMark size={24} />
          <span>NuraiLabs</span>
        </Link>

        {/* Desktop Links (5 focused hubs) */}
        <div className="hidden h-full items-center gap-1 md:flex">
          {DESKTOP_NAV_LINKS.map((link) => {
            const active = isRouteActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`pixel-snap inline-flex h-full items-center border-b-2 px-2.5 text-[14px] font-medium lg:px-3 ${
                  active
                    ? "border-tech text-tech"
                    : "border-transparent text-ink-muted hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop Utility Controls */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Buka pencarian cepat (Command K)"
            className="pixel-snap inline-flex h-8 items-center gap-2 rounded-px border border-hairline bg-surface px-2.5 text-[13px] text-ink-muted hover:border-hairline-strong hover:bg-surface-hover hover:text-ink"
          >
            <PixelIcon name="search" size={14} />
            <span className="font-sans text-[12.5px]">Cari…</span>
            <kbd className="rounded-px border border-hairline bg-paper px-1.5 py-0.5 font-mono text-[11px] leading-none text-ink-muted">
              ⌘K
            </kbd>
          </button>
          <MotionToggle />
        </div>

        {/* Mobile Utility Controls */}
        <div className="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Cari materi, artikel, workflow, istilah, atau prompt"
            className="inline-flex h-9 w-9 items-center justify-center rounded-px border border-hairline bg-surface text-ink"
          >
            <PixelIcon name="search" size={16} />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-px border border-hairline bg-surface text-ink"
          >
            <PixelIcon name={mobileOpen ? "close" : "menu"} size={16} />
          </button>
        </div>
      </nav>

      {/* Mobile Flat Paper Drawer (zero backdrop blur) */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-hairline bg-paper md:hidden"
        >
          <div className="mx-auto max-w-site px-4 py-3 sm:px-6">
            <div className="flex flex-col divide-y divide-hairline border-b border-hairline">
              {MOBILE_NAV_LINKS.map((link) => {
                const active = isRouteActive(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between py-3 text-[15px] font-medium ${
                      active ? "text-tech" : "text-ink"
                    }`}
                  >
                    <span>{link.label}</span>
                    <PixelIcon
                      name="arrow-right"
                      size={14}
                      className={active ? "text-tech" : "text-ink-muted"}
                    />
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-3">
              <span className="font-mono text-[12px] text-ink-muted">
                Animasi Hero
              </span>
              <MotionToggle />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
