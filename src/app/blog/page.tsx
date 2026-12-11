import type { Metadata } from "next";
import { blogCategories, blogPosts } from "@/data/blog";
import { BlogExplorer } from "@/components/blog/BlogExplorer";

export const metadata: Metadata = {
  title: "Blog & Tutorial",
  description: `${blogPosts.length} artikel tutorial langkah demi langkah, bedah tool AI terbaru, dan update protokol agent dalam Bahasa Indonesia.`,
};

export default function BlogPage() {
  return (
    <div className="bg-paper">
      <header className="border-b border-hairline py-10 md:py-14">
        <div className="max-w-site mx-auto px-4 md:px-6">
          <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-ink-muted mb-3">
            Blog &amp; Tutorial · {blogPosts.length} Artikel · {blogCategories.length} Kategori
          </p>
          <h1 className="text-[30px] md:text-[38px] font-bold tracking-[-0.025em] leading-[1.15] text-ink max-w-[26ch]">
            Tutorial praktis, bedah tool, dan update AI terbaru.
          </h1>
          <p className="mt-3 text-[16px] leading-[1.65] text-ink-muted max-w-[64ch]">
            Catatan mendalam berbahasa Indonesia tentang workflow AI video, always-on
            cloud agent, setup MCP, local LLM offline, dan perkembangan protokol agent
            terkini. Lengkap dengan diagram arsitektur dan template siap salin.
          </p>
        </div>
      </header>

      <section className="py-10 md:py-12">
        <div className="max-w-site mx-auto px-4 md:px-6">
          <BlogExplorer />
        </div>
      </section>
    </div>
  );
}
