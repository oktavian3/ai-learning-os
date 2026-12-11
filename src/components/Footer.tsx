import Link from "next/link";
import { NuraiPixelMark, PixelIcon } from "@/components/icons/PixelIcons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-paper">
      <div className="mx-auto max-w-site px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-start">
          {/* Left Column: Brand & Practical Positioning */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[15px] font-bold tracking-[-0.03em] text-ink"
            >
              <NuraiPixelMark size={20} />
              <span>NuraiLabs</span>
            </Link>
            <p className="mt-2.5 max-w-[44ch] text-[14px] leading-[1.6] text-ink-muted">
              Ensiklopedia dan panduan praktik AI berbahasa Indonesia yang gratis,
              terstruktur, dan dibuat untuk pembelajar yang memilih hasil nyata daripada
              hype.
            </p>
          </div>

          {/* Right Column: All 6 Hubs & Socials */}
          <div className="flex flex-col gap-4 md:items-end">
            <nav
              aria-label="Navigasi materi"
              className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-medium text-ink"
            >
              <Link href="/course" className="pixel-snap hover:text-tech">
                Kurikulum
              </Link>
              <Link href="/blog" className="pixel-snap hover:text-tech">
                Blog
              </Link>
              <Link href="/workflows" className="pixel-snap hover:text-tech">
                Workflows
              </Link>
              <Link href="/prompts" className="pixel-snap hover:text-tech">
                Prompt Lab
              </Link>
              <Link href="/glossary" className="pixel-snap hover:text-tech">
                Glosarium
              </Link>
              <Link href="/skill-check" className="pixel-snap hover:text-tech">
                Skill Check
              </Link>
            </nav>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[12px] text-ink-muted">
              <a
                href="https://x.com/satyaxbt"
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-snap inline-flex items-center gap-1 hover:text-ink"
              >
                <span>X</span>
                <PixelIcon name="arrow-up-right" size={12} />
              </a>
              <a
                href="https://github.com/oktavian3"
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-snap inline-flex items-center gap-1 hover:text-ink"
              >
                <span>GitHub</span>
                <PixelIcon name="arrow-up-right" size={12} />
              </a>
              <span aria-hidden="true">·</span>
              <span>Tekan ⌘K untuk cari cepat</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-5 font-mono text-[12px] text-ink-muted">
          <span>© {year} NuraiLabs · 100% gratis &amp; terbuka</span>
          <span>
            Built by{" "}
            <a
              href="https://x.com/satyaXBT"
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-snap text-ink hover:text-tech"
            >
              Satya
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
