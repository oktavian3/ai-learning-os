import type { Metadata } from "next";
import { courseModules, courseTracks, getTotalLessonCount } from "@/data/curriculum";
import { CurriculumGrid } from "@/components/home/CurriculumGrid";

const moduleCount = courseModules.length;
const lessonCount = getTotalLessonCount();
const trackCount = courseTracks.length;

export const metadata: Metadata = {
  title: "Kurikulum",
  description: `Kurikulum AI gratis berbahasa Indonesia: ${moduleCount} modul dan ${lessonCount} materi terstruktur lintas ${trackCount} jalur (AI Dasar, GenAI & Konten, Coding & Agent, Bisnis & Workflow).`,
};

export default function CoursePage() {
  const totalMinutes = courseModules.reduce(
    (sum, mod) => sum + mod.lessons.reduce((acc, l) => acc + l.readMinutes, 0),
    0
  );
  const totalHours = (totalMinutes / 60).toFixed(1).replace(".0", "");

  return (
    <div className="bg-paper">
      <header className="border-b border-hairline py-10 md:py-14">
        <div className="max-w-site mx-auto px-4 md:px-6">
          <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-ink-muted mb-3">
            Kurikulum · {moduleCount} Modul · {lessonCount} Materi · ~{totalHours} Jam Baca · 100% Gratis
          </p>
          <h1 className="text-[30px] md:text-[38px] font-bold tracking-[-0.025em] leading-[1.15] text-ink max-w-[26ch]">
            Kurikulum AI Praktis 2026.
          </h1>
          <p className="mt-3 text-[16px] leading-[1.65] text-ink-muted max-w-[66ch]">
            Urutan belajar lengkap dari nol sampai production lintas {trackCount} jalur: AI
            Dasar &amp; Always-On Agents, GenAI &amp; Konten, Bisnis &amp; Workflow, sampai
            MCP, Vibe Coding, Multi-Agent, dan Eval. Filter jalur atau level yang paling
            dekat dengan kebutuhanmu sekarang.
          </p>
        </div>
      </header>

      <section className="py-10 md:py-12">
        <div className="max-w-site mx-auto px-4 md:px-6">
          <CurriculumGrid showSectionHeader={false} showReset />
        </div>
      </section>
    </div>
  );
}
