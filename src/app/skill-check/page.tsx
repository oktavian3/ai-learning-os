import type { Metadata } from "next";
import { skillCheckQuestions } from "@/data/skillCheck";
import { SkillCheckApp } from "@/components/skillcheck/SkillCheckApp";

export const metadata: Metadata = {
  title: "Skill Check",
  description:
    "Tes diagnostik 2 menit (10 pertanyaan) untuk memetakan posisimu dan mendapatkan rekomendasi modul kurikulum serta workflow pertama yang paling pas.",
};

export default function SkillCheckPage() {
  return (
    <div className="bg-paper">
      <header className="border-b border-hairline py-10 md:py-14">
        <div className="max-w-site mx-auto px-4 md:px-6">
          <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-ink-muted mb-3">
            Skill Check · {skillCheckQuestions.length} Pertanyaan · ~2 Menit · Tanpa Login
          </p>
          <h1 className="text-[30px] md:text-[38px] font-bold tracking-[-0.025em] leading-[1.15] text-ink max-w-[26ch]">
            Bingung mulai dari modul mana? Cek posisimu dulu.
          </h1>
          <p className="mt-3 text-[16px] leading-[1.65] text-ink-muted max-w-[64ch]">
            Bukan ujian hafalan. Jawab 10 pertanyaan singkat tentang kebiasaan kerjamu
            dengan AI, lalu lihat peta kekuatan per area beserta rekomendasi modul dan
            workflow pertama untuk dites.
          </p>
        </div>
      </header>

      <section className="py-10 md:py-12">
        <div className="max-w-[780px] mx-auto px-4 md:px-6">
          <SkillCheckApp />
        </div>
      </section>
    </div>
  );
}
