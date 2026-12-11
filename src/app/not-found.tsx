import Link from "next/link";
import { PixelIcon } from "@/components/icons/PixelIcons";
import { PixelMascot } from "@/components/mascot/PixelMascot";

export default function NotFound() {
  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-site px-4 sm:px-6">
        <div className="mx-auto max-w-[680px] border border-hairline bg-surface p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between border-b border-hairline pb-3 font-mono text-[12px] uppercase tracking-[0.06em] text-ink-muted">
            <span>STATUS 404</span>
            <span>NURAILABS</span>
          </div>

          <PixelMascot
            initialMessage="halaman ini tidak ketemu, balik ke kurikulum?"
            compact
          />

          <h1 className="mt-8 text-[28px] font-bold leading-[1.2] tracking-[-0.025em] text-ink sm:text-[32px]">
            Halaman tidak ditemukan.
          </h1>
          <p className="mt-3 max-w-[54ch] text-[15px] leading-[1.7] text-ink-muted">
            Alamat yang kamu buka mungkin sudah dipindahkan saat pembaruan kurikulum,
            atau ada salah ketik pada URL. Pilih tujuan di bawah atau tekan{" "}
            <kbd className="rounded-px border border-hairline bg-paper px-1.5 py-0.5 font-mono text-[12px] text-ink">
              ⌘K
            </kbd>{" "}
            untuk mencari langsung.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/course"
              className="pixel-snap inline-flex h-10 items-center gap-2 rounded-px border border-tech bg-tech px-4 text-[14px] font-semibold text-paper hover:border-tech-hover hover:bg-tech-hover"
            >
              <span>Buka Kurikulum</span>
              <PixelIcon name="arrow-right" size={14} />
            </Link>
            <Link
              href="/glossary"
              className="pixel-snap inline-flex h-10 items-center gap-2 rounded-px border border-hairline bg-paper px-4 text-[14px] font-medium text-ink hover:border-hairline-strong hover:bg-surface-hover"
            >
              <PixelIcon name="glossary-book" size={14} />
              <span>Glosarium</span>
            </Link>
            <Link
              href="/prompts"
              className="pixel-snap inline-flex h-10 items-center gap-2 rounded-px border border-hairline bg-paper px-4 text-[14px] font-medium text-ink hover:border-hairline-strong hover:bg-surface-hover"
            >
              <PixelIcon name="prompt-lab" size={14} />
              <span>Prompt Lab</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
