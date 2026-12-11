import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPost } from "@/data/blog";
import { getModule } from "@/data/curriculum";
import { getGlossaryTerm } from "@/data/glossary";
import { PixelIcon } from "@/components/icons/PixelIcons";
import { LessonDiagram } from "@/components/docs/LessonDiagram";
import {
  LessonToc,
  type RelatedGlossaryLink,
  type TocHeading,
} from "@/components/docs/LessonToc";
import { PromptBlock } from "@/components/ui/PromptBlock";

const MONTHS_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function formatDateLongId(iso: string): string {
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return iso;
  const year = match[1];
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  const month = MONTHS_ID[monthIdx] ?? match[2];
  return `${day} ${month} ${year}`;
}

const KIND_LABELS: Record<"prompt" | "config" | "workflow" | "checklist", string> = {
  prompt: "PROMPT",
  config: "CONFIG",
  workflow: "WORKFLOW",
  checklist: "CHECKLIST",
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Artikel Tidak Ditemukan" };
  return {
    title: post.title,
    description: post.summary,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const currentIdx = blogPosts.findIndex((item) => item.slug === post.slug);
  const prevPost = currentIdx > 0 ? blogPosts[currentIdx - 1] : null;
  const nextPost =
    currentIdx >= 0 && currentIdx < blogPosts.length - 1
      ? blogPosts[currentIdx + 1]
      : null;

  const relatedModule = post.relatedModuleSlug
    ? getModule(post.relatedModuleSlug)
    : undefined;

  const tocHeadings: TocHeading[] = post.sections.map((section) => ({
    id: section.id,
    label: section.heading,
  }));

  const relatedGlossary: RelatedGlossaryLink[] = post.relatedGlossarySlugs
    .map((gSlug) => getGlossaryTerm(gSlug))
    .filter((term): term is NonNullable<typeof term> => Boolean(term))
    .map((term) => ({ slug: term.slug, term: term.term }));

  return (
    <div className="bg-paper">
      <div className="max-w-[1040px] mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="flex items-start gap-10">
          {/* Left: Static 68ch Editorial Reading Column */}
          <div className="flex-1 min-w-0">
            {/* Inline TOC on Mobile / Tablet (< lg) */}
            <div className="lg:hidden">
              <LessonToc
                headings={tocHeadings}
                relatedGlossary={relatedGlossary}
                variant="inline"
              />
            </div>

            <article className="lesson-prose">
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-1.5 font-mono text-[12px] text-ink-muted mb-5"
              >
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 hover:text-ink"
                >
                  <PixelIcon name="arrow-left" size={14} />
                  <span>Blog &amp; Tutorial</span>
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-ink">{post.category}</span>
              </nav>

              {/* Metadata Row */}
              <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] mb-4">
                <span
                  className={`px-2 py-0.5 border text-[11px] ${
                    post.category === "Tutorial"
                      ? "bg-tech-tint border-tech/40 text-tech"
                      : post.category === "Bedah Tool"
                      ? "bg-surface border-hairline text-ink"
                      : "bg-paper border-ink text-ink"
                  }`}
                >
                  {post.category}
                </span>
                <span className="text-ink-muted">
                  Diperbarui {formatDateLongId(post.updatedAt)}
                </span>
                <span className="text-hairline-strong" aria-hidden="true">
                  ·
                </span>
                <span className="text-ink-muted">{post.readMinutes} menit baca</span>
              </div>

              {/* Title & Summary */}
              <h1 className="text-[28px] md:text-[36px] font-bold tracking-[-0.025em] leading-[1.16] text-ink mb-4">
                {post.title}
              </h1>
              <p className="text-[16.5px] leading-[1.68] text-ink-muted mb-5">
                {post.summary}
              </p>

              {/* Tags */}
              {post.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 mb-8">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] px-2 py-0.5 bg-surface border border-hairline text-ink-muted"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Article Sections */}
              {post.sections.map((section) => (
                <section key={section.id} className="mb-2">
                  <h2 id={section.id}>{section.heading}</h2>

                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="my-4 pl-5 space-y-2 list-disc marker:text-tech">
                      {section.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="text-[15.5px] leading-[1.68] text-ink"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.diagram && (
                    <LessonDiagram
                      id={section.diagram.id}
                      caption={section.diagram.caption}
                    />
                  )}

                  {section.callout && (
                    <div
                      className={`my-6 p-4 border border-hairline border-l-2 ${
                        section.callout.label === "Aturan Praktis"
                          ? "bg-tech-tint/35 border-l-tech"
                          : "bg-surface border-l-ink"
                      }`}
                    >
                      <p
                        className={`font-mono text-[11px] uppercase tracking-[0.06em] font-semibold mb-1.5 ${
                          section.callout.label === "Aturan Praktis"
                            ? "text-tech"
                            : "text-ink"
                        }`}
                      >
                        {section.callout.label}
                      </p>
                      <p className="text-[14.5px] leading-[1.65] text-ink m-0">
                        {section.callout.text}
                      </p>
                    </div>
                  )}

                  {section.block && (
                    <div className="my-6">
                      {section.block.description && (
                        <p className="text-[14px] text-ink-muted mb-2.5">
                          {section.block.description}
                        </p>
                      )}
                      <PromptBlock
                        label={KIND_LABELS[section.block.kind]}
                        title={section.block.title}
                        content={section.block.code}
                        highlightVars
                      />
                    </div>
                  )}
                </section>
              ))}

              {/* Related Module & Glossary on Mobile/Tablet (< lg) */}
              {(relatedModule || relatedGlossary.length > 0) && (
                <div className="lg:hidden mt-10 pt-6 border-t border-hairline space-y-5">
                  {relatedModule && (
                    <Link
                      href={`/course/${relatedModule.slug}`}
                      className="group block border border-hairline bg-surface hover:border-tech p-4"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-1">
                        Lanjut belajar di kurikulum
                      </p>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[15px] font-semibold text-ink group-hover:text-tech">
                          M{String(relatedModule.number).padStart(2, "0")} ·{" "}
                          {relatedModule.title}
                        </span>
                        <PixelIcon
                          name="arrow-right"
                          size={14}
                          className="text-ink-muted group-hover:text-tech shrink-0"
                        />
                      </div>
                    </Link>
                  )}

                  {relatedGlossary.length > 0 && (
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-2.5">
                        Istilah terkait
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {relatedGlossary.map((item) => (
                          <Link
                            key={item.slug}
                            href={`/glossary#${item.slug}`}
                            className="font-mono text-[12px] px-2.5 py-1 border border-hairline bg-surface text-ink-muted hover:border-tech hover:text-tech hover:bg-tech-tint"
                          >
                            {item.term}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Previous / Next Article Hairline Cards */}
              <nav
                aria-label="Navigasi artikel sebelumnya dan berikutnya"
                className="mt-10 pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                {prevPost ? (
                  <Link
                    href={`/blog/${prevPost.slug}`}
                    className="group border border-hairline bg-paper hover:border-tech hover:bg-surface p-4 flex flex-col gap-1"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                      <PixelIcon name="arrow-left" size={12} />
                      <span>Artikel Sebelumnya</span>
                    </span>
                    <span className="text-[14px] font-semibold text-ink group-hover:text-tech leading-[1.35]">
                      {prevPost.title}
                    </span>
                  </Link>
                ) : (
                  <Link
                    href="/blog"
                    className="group border border-hairline bg-paper hover:border-tech hover:bg-surface p-4 flex flex-col gap-1"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                      <PixelIcon name="arrow-left" size={12} />
                      <span>Semua Artikel</span>
                    </span>
                    <span className="text-[14px] font-semibold text-ink group-hover:text-tech leading-[1.35]">
                      Kembali ke indeks Blog &amp; Tutorial
                    </span>
                  </Link>
                )}

                {nextPost ? (
                  <Link
                    href={`/blog/${nextPost.slug}`}
                    className="group border border-hairline bg-paper hover:border-tech hover:bg-surface p-4 flex flex-col items-end text-right gap-1"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                      <span>Artikel Berikutnya</span>
                      <PixelIcon name="arrow-right" size={12} />
                    </span>
                    <span className="text-[14px] font-semibold text-ink group-hover:text-tech leading-[1.35]">
                      {nextPost.title}
                    </span>
                  </Link>
                ) : (
                  <Link
                    href="/course"
                    className="group border border-tech bg-tech-tint/40 hover:bg-tech-tint p-4 flex flex-col items-end text-right gap-1"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-tech">
                      <span>Lanjut Belajar</span>
                      <PixelIcon name="arrow-right" size={12} />
                    </span>
                    <span className="text-[14px] font-semibold text-ink leading-[1.35]">
                      Buka Kurikulum Lengkap
                    </span>
                  </Link>
                )}
              </nav>
            </article>
          </div>

          {/* Right: Sticky TOC + Related Module + Related Glossary (>= lg) */}
          <div className="hidden lg:block w-[228px] shrink-0 self-stretch">
            <div className="sticky top-[80px] space-y-6">
              <LessonToc
                headings={tocHeadings}
                relatedGlossary={relatedGlossary}
                variant="sidebar"
              />

              {relatedModule && (
                <div className="pt-5 border-t border-hairline">
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-2.5">
                    Modul terkait
                  </p>
                  <Link
                    href={`/course/${relatedModule.slug}`}
                    className="group block border border-hairline bg-surface hover:border-tech hover:bg-tech-tint/30 p-3.5"
                  >
                    <p className="font-mono text-[11px] text-tech font-medium m-0">
                      M{String(relatedModule.number).padStart(2, "0")} ·{" "}
                      {relatedModule.level}
                    </p>
                    <p className="text-[13.5px] font-semibold text-ink group-hover:text-tech m-0 mt-1 leading-[1.35]">
                      {relatedModule.title}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted group-hover:text-tech">
                      <span>Buka modul</span>
                      <PixelIcon name="arrow-right" size={12} />
                    </span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
