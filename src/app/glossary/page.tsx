import type { Metadata } from "next";
import { Suspense } from "react";
import { glossaryCategories, glossaryTerms } from "@/data/glossary";
import { GlossaryExplorer } from "@/components/glossary/GlossaryExplorer";

export const metadata: Metadata = {
  title: "Glosarium AI",
  description:
    "Istilah kunci AI modern, dari Token dan Context Engineering sampai MCP dan Eval, dijelaskan ringkas dalam Bahasa Indonesia dengan contoh nyata.",
};

export default function GlossaryPage() {
  return (
    <div className="bg-paper">
      <header className="border-b border-hairline py-10 md:py-14">
        <div className="max-w-site mx-auto px-4 md:px-6">
          <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-ink-muted mb-3">
            Glosarium · {glossaryTerms.length} Istilah · {glossaryCategories.length} Kategori
          </p>
          <h1 className="text-[30px] md:text-[38px] font-bold tracking-[-0.025em] leading-[1.15] text-ink max-w-[26ch]">
            Glosarium AI tanpa bahasa buku teks.
          </h1>
          <p className="mt-3 text-[16px] leading-[1.65] text-ink-muted max-w-[64ch]">
            Istilah kunci AI modern, dari Token dan Context Engineering sampai MCP dan
            Eval, dijelaskan ringkas dalam Bahasa Indonesia dengan contoh pemakaian nyata.
          </p>
        </div>
      </header>

      <section className="py-10 md:py-12">
        <div className="max-w-site mx-auto px-4 md:px-6">
          <Suspense
            fallback={
              <div className="border border-hairline bg-surface p-6 font-mono text-[13px] text-ink-muted">
                Memuat glosarium...
              </div>
            }
          >
            <GlossaryExplorer />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
