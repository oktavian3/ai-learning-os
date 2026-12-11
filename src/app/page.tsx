import Link from "next/link";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeCurriculumPreview } from "@/components/home/HomeCurriculumPreview";
import { PixelIcon, type PixelIconName } from "@/components/icons/PixelIcons";
import { blogPosts } from "@/data/blog";
import { courseModules, getTotalLessonCount } from "@/data/curriculum";
import { glossaryTerms } from "@/data/glossary";
import { promptTemplates } from "@/data/prompts";
import { skillCheckQuestions } from "@/data/skillCheck";
import { workflowPlaybooks } from "@/data/workflows";

interface QuickTile {
  href: string;
  icon: PixelIconName;
  count: number;
  title: string;
  caption: string;
}

export default function HomePage() {
  const moduleCount = courseModules.length;
  const lessonCount = getTotalLessonCount();
  const glossaryCount = glossaryTerms.length;
  const workflowCount = workflowPlaybooks.length;
  const promptCount = promptTemplates.length;
  const blogCount = blogPosts.length;
  const skillQuestionCount = skillCheckQuestions.length;

  const latestPosts = blogPosts.slice(0, 3);

  const quickTiles: QuickTile[] = [
    {
      href: "/workflows",
      icon: "workflow-pipe",
      count: workflowCount,
      title: "Workflows",
      caption: "Alur kerja siap tes & checklist",
    },
    {
      href: "/prompts",
      icon: "prompt-lab",
      count: promptCount,
      title: "Prompt Lab",
      caption: "Template siap salin satu klik",
    },
    {
      href: "/glossary",
      icon: "glossary-book",
      count: glossaryCount,
      title: "Glosarium",
      caption: "Istilah AI lengkap A-Z",
    },
    {
      href: "/skill-check",
      icon: "eval-shield",
      count: skillQuestionCount,
      title: "Skill Check",
      caption: "Tes 2 menit untuk tahu level",
    },
  ];

  return (
    <>
      {/* Band 1: Airy Editorial Hero + Pixel Mascot & Pipeline */}
      <HeroSection
        moduleCount={moduleCount}
        lessonCount={lessonCount}
        glossaryCount={glossaryCount}
      />

      {/* Band 2: Clean 4-Column Swiss Utility Strip */}
      <section aria-label="Akses cepat alat belajar" className="border-b border-hairline bg-paper">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="grid grid-cols-2 border-x border-hairline lg:grid-cols-4">
            {quickTiles.map((tile, idx) => (
              <Link
                key={tile.href}
                href={tile.href}
                className={`pixel-snap group flex flex-col justify-between bg-paper p-5 hover:bg-surface sm:p-6 ${
                  idx % 2 === 0 ? "border-r border-hairline" : ""
                } ${idx < 2 ? "border-b border-hairline lg:border-b-0" : ""} ${
                  idx < 3 ? "lg:border-r lg:border-hairline" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <PixelIcon name={tile.icon} size={20} className="text-ink" />
                  <span className="font-mono text-[22px] font-semibold tracking-[-0.03em] text-ink group-hover:text-tech">
                    {tile.count}
                  </span>
                </div>
                <div className="mt-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[15px] font-semibold text-ink group-hover:text-tech">
                      {tile.title}
                    </span>
                    <PixelIcon
                      name="arrow-right"
                      size={12}
                      className="text-ink-muted group-hover:text-tech"
                    />
                  </div>
                  <p className="mt-1 text-[12.5px] leading-[1.45] text-ink-muted">
                    {tile.caption}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3: Clean Tabbed Curriculum Preview (By Track) */}
      <HomeCurriculumPreview />

      {/* Band 4: Minimal Editorial Blog Index */}
      <section aria-labelledby="home-blog-heading" className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 font-mono text-[12px] uppercase tracking-[0.08em] text-ink-muted">
                Blog
              </p>
              <h2
                id="home-blog-heading"
                className="text-[26px] font-semibold leading-[1.18] tracking-[-0.025em] text-ink md:text-[32px]"
              >
                Tutorial &amp; bedah tool terbaru.
              </h2>
            </div>

            <Link
              href="/blog"
              className="pixel-snap inline-flex shrink-0 items-center gap-2 font-mono text-[12.5px] font-medium text-tech hover:text-tech-hover"
            >
              <span>Semua artikel ({blogCount})</span>
              <PixelIcon name="arrow-right" size={14} />
            </Link>
          </div>

          <div className="border-t border-hairline">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="pixel-snap group flex flex-col gap-2 border-b border-hairline py-5 hover:bg-surface sm:flex-row sm:items-center sm:justify-between sm:px-4"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
                  <span className="inline-flex w-fit shrink-0 border border-hairline bg-surface px-2 py-0.5 font-mono text-[11px] text-tech">
                    {post.category}
                  </span>
                  <h3 className="text-[16px] font-medium tracking-[-0.01em] text-ink group-hover:text-tech sm:text-[17px]">
                    {post.title}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-3 font-mono text-[12px] text-ink-muted">
                  <span>{post.readMinutes} mnt</span>
                  <PixelIcon
                    name="arrow-right"
                    size={13}
                    className="text-ink-muted group-hover:text-tech"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
