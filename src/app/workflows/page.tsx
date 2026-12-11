import type { Metadata } from "next";
import { workflowCategories, workflowPlaybooks } from "@/data/workflows";
import { WorkflowsExplorer } from "@/components/workflows/WorkflowsExplorer";

export const metadata: Metadata = {
  title: "Workflows Siap Tes",
  description: `${workflowPlaybooks.length} alur kerja AI nyata yang bisa langsung kamu uji: bahan persiapan, langkah kerja, prompt siap salin, dan checklist verifikasi hasil.`,
};

export default function WorkflowsPage() {
  return (
    <div className="bg-paper">
      <header className="border-b border-hairline py-10 md:py-14">
        <div className="max-w-site mx-auto px-4 md:px-6">
          <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-ink-muted mb-3">
            Workflows Lab · {workflowPlaybooks.length} Playbook ·{" "}
            {workflowCategories.length} Kategori
          </p>
          <h1 className="text-[30px] md:text-[38px] font-bold tracking-[-0.025em] leading-[1.15] text-ink max-w-[26ch]">
            Workflow AI yang bisa langsung kamu tes hari ini.
          </h1>
          <p className="mt-3 text-[16px] leading-[1.65] text-ink-muted max-w-[64ch]">
            Setiap playbook berisi bahan yang perlu disiapkan, langkah kerja berurutan,
            prompt siap salin, dan checklist tes interaktif untuk memastikan output AI
            benar-benar layak dipakai kerja.
          </p>
        </div>
      </header>

      <section className="py-10 md:py-12">
        <div className="max-w-site mx-auto px-4 md:px-6">
          <WorkflowsExplorer />
        </div>
      </section>
    </div>
  );
}
