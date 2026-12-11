import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  courseModules,
  getLesson,
  getPrevNextLesson,
} from "@/data/curriculum";
import { getGlossaryTerm } from "@/data/glossary";
import { PixelIcon } from "@/components/icons/PixelIcons";
import { DocsShell } from "@/components/docs/DocsShell";
import { LessonDiagram } from "@/components/docs/LessonDiagram";
import { LessonQuiz } from "@/components/docs/LessonQuiz";
import { ModuleMiniLab } from "@/components/docs/ModuleMiniLab";
import type {
  RelatedGlossaryLink,
  TocHeading,
} from "@/components/docs/LessonToc";
import { LessonCompleteButton } from "@/components/ui/LessonCompleteButton";
import { PromptBlock } from "@/components/ui/PromptBlock";

export function generateStaticParams() {
  return courseModules.flatMap((mod) =>
    mod.lessons.map((lesson) => ({
      moduleSlug: mod.slug,
      lessonSlug: lesson.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ moduleSlug: string; lessonSlug: string }>;
}): Promise<Metadata> {
  const { moduleSlug, lessonSlug } = await params;
  const found = getLesson(moduleSlug, lessonSlug);
  if (!found) return { title: "Materi Tidak Ditemukan" };
  return {
    title: `${found.lesson.code} · ${found.lesson.title}`,
    description: found.lesson.summary,
  };
}

const KIND_LABELS: Record<"prompt" | "config" | "workflow" | "checklist", string> = {
  prompt: "PROMPT",
  config: "CONFIG",
  workflow: "WORKFLOW",
  checklist: "CHECKLIST",
};

export default async function LessonPage({
  params,
}: {
  params: Promise<{ moduleSlug: string; lessonSlug: string }>;
}) {
  const { moduleSlug, lessonSlug } = await params;
  const found = getLesson(moduleSlug, lessonSlug);
  if (!found) notFound();

  const { module: mod, lesson, index } = found;
  const { prev, next } = getPrevNextLesson(mod.slug, lesson.slug);
  const lessonKey = `${mod.slug}/${lesson.slug}`;
  const modNum = `M${String(mod.number).padStart(2, "0")}`;

  const hasQuiz = Boolean(lesson.quiz && lesson.quiz.length > 0);
  const showModuleLab = index === 0;

  const tocHeadings: TocHeading[] = [
    ...lesson.sections.map((section) => ({
      id: section.id,
      label: section.heading,
    })),
    ...(showModuleLab ? [{ id: "mini-lab", label: "Mini-Lab Interaktif" }] : []),
    ...(hasQuiz ? [{ id: "cek-pemahaman", label: "Cek Pemahaman" }] : []),
    { id: "latihan-praktis", label: "Latihan Praktis" },
  ];

  const relatedGlossary: RelatedGlossaryLink[] = lesson.relatedGlossarySlugs
    .map((slug) => getGlossaryTerm(slug))
    .filter((term): term is NonNullable<typeof term> => Boolean(term))
    .map((term) => ({ slug: term.slug, term: term.term }));

  return (
    <DocsShell
      modules={courseModules}
      currentModule={mod}
      currentLesson={lesson}
      headings={tocHeadings}
      relatedGlossary={relatedGlossary}
    >
      <article className="lesson-prose">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 font-mono text-[12px] text-ink-muted mb-5"
        >
          <Link href="/course" className="hover:text-ink">
            Kurikulum
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/course/${mod.slug}`} className="hover:text-ink">
            {modNum} {mod.title}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{lesson.code}</span>
        </nav>

        {/* Metadata & Synced Completion Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[12px]">
            <span
              className={`px-2 py-0.5 border text-[11px] ${
                lesson.level === "Pemula"
                  ? "bg-surface border-hairline text-ink"
                  : lesson.level === "Menengah"
                  ? "bg-tech-tint border-tech/40 text-tech"
                  : "bg-paper border-ink text-ink"
              }`}
            >
              {lesson.level}
            </span>
            <span className="text-ink-muted">
              Materi {index + 1}/{mod.lessons.length}
            </span>
            <span className="text-hairline-strong" aria-hidden="true">
              ·
            </span>
            <span className="text-ink-muted">{lesson.readMinutes} menit baca</span>
          </div>
          <LessonCompleteButton lessonKey={lessonKey} />
        </div>

        {/* Lesson Title & Summary */}
        <h1 className="text-[28px] md:text-[34px] font-bold tracking-[-0.025em] leading-[1.18] text-ink mb-4">
          {lesson.title}
        </h1>
        <p className="text-[16.5px] leading-[1.68] text-ink-muted mb-6">
          {lesson.summary}
        </p>

        {/* Key Takeaways Box */}
        {lesson.takeaways.length > 0 && (
          <div className="border border-hairline bg-surface p-5 mb-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-3">
              Yang kamu pelajari di materi ini
            </p>
            <ul className="m-0 p-0 list-none space-y-2">
              {lesson.takeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-ink"
                >
                  <PixelIcon
                    name="check"
                    size={14}
                    className="mt-1 shrink-0 text-tech"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Lesson Sections (100% static reading prose) */}
        {lesson.sections.map((section) => (
          <section key={section.id} className="mb-2">
            <h2 id={section.id}>{section.heading}</h2>

            {section.paragraphs.map((paragraph, pIdx) => (
              <p key={pIdx}>{paragraph}</p>
            ))}

            {section.bullets && section.bullets.length > 0 && (
              <ul className="my-4 pl-5 space-y-2 list-disc marker:text-tech">
                {section.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="text-[15.5px] leading-[1.68] text-ink">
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

        {/* Module Interactive Mini-Lab on primary lesson */}
        {showModuleLab && (
          <div id="mini-lab" className="scroll-mt-24">
            <ModuleMiniLab moduleSlug={mod.slug} />
          </div>
        )}

        {/* Interactive Quick Check Quiz (when authored for this lesson) */}
        {lesson.quiz && lesson.quiz.length > 0 && (
          <LessonQuiz questions={lesson.quiz} />
        )}

        {/* Practice Task */}
        <section id="latihan-praktis" className="scroll-mt-24">
          <h2 id="latihan-praktis-heading">Latihan Praktis</h2>
          <div className="border border-hairline bg-surface p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-tech font-semibold mb-2">
              COBA LANGSUNG (10–15 MENIT)
            </p>
            <p className="text-[15px] leading-[1.68] text-ink m-0">
              {lesson.practiceTask}
            </p>
          </div>
        </section>

        {/* Related Glossary Chips on Mobile / Tablet (lg+ shows them in right TOC) */}
        {relatedGlossary.length > 0 && (
          <div className="lg:hidden mt-8 pt-5 border-t border-hairline">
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

        {/* Bottom Completion Control */}
        <div className="mt-10 pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[12px] text-ink-muted">
            Selesai membaca {lesson.code}?
          </span>
          <LessonCompleteButton lessonKey={lessonKey} />
        </div>

        {/* Cross-Module Previous / Next Lesson Navigation */}
        <nav
          aria-label="Navigasi materi sebelumnya dan berikutnya"
          className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {prev ? (
            <Link
              href={prev.href}
              className="group border border-hairline bg-paper hover:border-tech hover:bg-surface p-4 flex flex-col gap-1"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                <PixelIcon name="arrow-left" size={12} />
                <span>Sebelumnya · {prev.code}</span>
              </span>
              <span className="text-[14px] font-semibold text-ink group-hover:text-tech leading-[1.35]">
                {prev.lessonTitle}
              </span>
              {prev.moduleSlug !== mod.slug && (
                <span className="font-mono text-[11px] text-ink-muted">
                  {prev.moduleTitle}
                </span>
              )}
            </Link>
          ) : (
            <Link
              href={`/course/${mod.slug}`}
              className="group border border-hairline bg-paper hover:border-tech hover:bg-surface p-4 flex flex-col gap-1"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                <PixelIcon name="arrow-left" size={12} />
                <span>Ringkasan Modul</span>
              </span>
              <span className="text-[14px] font-semibold text-ink group-hover:text-tech leading-[1.35]">
                {mod.title}
              </span>
            </Link>
          )}

          {next ? (
            <Link
              href={next.href}
              className="group border border-hairline bg-paper hover:border-tech hover:bg-surface p-4 flex flex-col items-end text-right gap-1"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                <span>Berikutnya · {next.code}</span>
                <PixelIcon name="arrow-right" size={12} />
              </span>
              <span className="text-[14px] font-semibold text-ink group-hover:text-tech leading-[1.35]">
                {next.lessonTitle}
              </span>
              {next.moduleSlug !== mod.slug && (
                <span className="font-mono text-[11px] text-ink-muted">
                  Lanjut ke {next.moduleTitle}
                </span>
              )}
            </Link>
          ) : (
            <Link
              href="/prompts"
              className="group border border-tech bg-tech-tint/40 hover:bg-tech-tint p-4 flex flex-col items-end text-right gap-1"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-tech">
                <span>Kurikulum Selesai</span>
                <PixelIcon name="arrow-right" size={12} />
              </span>
              <span className="text-[14px] font-semibold text-ink leading-[1.35]">
                Lanjut praktik di Prompt Lab
              </span>
            </Link>
          )}
        </nav>
      </article>
    </DocsShell>
  );
}
