import type { Metadata } from "next";
import { promptCategories, promptTemplates } from "@/data/prompts";
import { PromptLabExplorer } from "@/components/prompts/PromptLabExplorer";

export const metadata: Metadata = {
  title: "Prompt Lab",
  description:
    "Template prompt dan workflow siap salin untuk Context Engineering, AGENTS.md, SKILL.md, Spec-First Coding, dan Eval.",
};

export default function PromptsPage() {
  return (
    <div className="bg-paper">
      <header className="border-b border-hairline py-10 md:py-14">
        <div className="max-w-site mx-auto px-4 md:px-6">
          <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-ink-muted mb-3">
            Prompt Lab · {promptTemplates.length} Template · {promptCategories.length} Kategori
          </p>
          <h1 className="text-[30px] md:text-[38px] font-bold tracking-[-0.025em] leading-[1.15] text-ink max-w-[26ch]">
            Template prompt yang langsung bisa dipakai kerja.
          </h1>
          <p className="mt-3 text-[16px] leading-[1.65] text-ink-muted max-w-[64ch]">
            Salin template, ganti variabel di dalam{" "}
            <span className="font-mono text-[14px] px-1 py-0.5 bg-tech-tint text-tech">
              [KURUNG_SIKU]
            </span>{" "}
            dengan konteks kerjamu, lalu cek hasilnya dengan indikator kualitas di tiap
            kartu.
          </p>
        </div>
      </header>

      <section className="py-10 md:py-12">
        <div className="max-w-site mx-auto px-4 md:px-6">
          <PromptLabExplorer />
        </div>
      </section>
    </div>
  );
}
