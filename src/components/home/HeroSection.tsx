import Link from "next/link";
import { PixelIcon } from "@/components/icons/PixelIcons";
import { PixelMascot } from "@/components/mascot/PixelMascot";
import { HeroPipeline } from "./HeroPipeline";

interface HeroSectionProps {
  moduleCount: number;
  lessonCount: number;
  glossaryCount: number;
}

export function HeroSection({
  moduleCount,
  lessonCount,
  glossaryCount,
}: HeroSectionProps) {
  return (
    <section className="border-b border-hairline bg-paper">
      <div className="mx-auto max-w-site px-4 py-16 sm:px-6 md:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Airy Editorial Display & Single-Sentence Value Prop */}
          <div className="lg:col-span-7">
            <p className="mb-5 font-mono text-[12px] uppercase tracking-[0.08em] text-tech">
              NuraiLabs · Edisi 2026
            </p>

            <h1 className="max-w-[15ch] text-[clamp(2.25rem,4.4vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.035em] text-ink">
              Belajar AI dari nol sampai bangun agent.
            </h1>

            <p className="mt-5 max-w-[46ch] text-[1.0625rem] leading-[1.65] text-ink-muted">
              Panduan praktis Bahasa Indonesia untuk kerja harian, GenAI, coding, dan
              automasi bisnis. Gratis, tanpa login.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/course"
                className="pixel-snap inline-flex h-11 items-center gap-2 rounded-px border border-tech bg-tech px-5 text-[14px] font-semibold text-paper hover:border-tech-hover hover:bg-tech-hover"
              >
                <span>Mulai Belajar</span>
                <PixelIcon name="arrow-right" size={14} />
              </Link>
              <Link
                href="/skill-check"
                className="pixel-snap inline-flex h-11 items-center gap-2 rounded-px border border-hairline bg-surface px-5 text-[14px] font-medium text-ink hover:border-hairline-strong hover:bg-surface-hover"
              >
                <PixelIcon name="eval-shield" size={14} />
                <span>Cek Level</span>
              </Link>
            </div>

            <p className="mt-8 font-mono text-[12px] text-ink-muted">
              {moduleCount} modul · {lessonCount} materi · {glossaryCount} istilah ·
              100% gratis
            </p>
          </div>

          {/* Right Column: Clean Pixel Mascot & AI Pipeline Frame */}
          <div className="lg:col-span-5">
            <div className="border border-hairline bg-surface">
              <div className="p-5 sm:p-6">
                <PixelMascot />
              </div>
              <div className="border-t border-hairline px-5 py-4 sm:px-6">
                <HeroPipeline />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
