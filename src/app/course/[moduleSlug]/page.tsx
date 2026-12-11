import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { courseModules, getModule } from "@/data/curriculum";
import { PixelIcon } from "@/components/icons/PixelIcons";
import { ModuleLessonList } from "@/components/docs/ModuleLessonList";
import { ModuleMiniLab } from "@/components/docs/ModuleMiniLab";

export function generateStaticParams() {
  return courseModules.map((mod) => ({ moduleSlug: mod.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ moduleSlug: string }>;
}): Promise<Metadata> {
  const { moduleSlug } = await params;
  const mod = getModule(moduleSlug);
  if (!mod) return { title: "Modul Tidak Ditemukan" };
  const modNum = `M${String(mod.number).padStart(2, "0")}`;
  return {
    title: `${modNum} · ${mod.title}`,
    description: mod.description,
  };
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ moduleSlug: string }>;
}) {
  const { moduleSlug } = await params;
  const mod = getModule(moduleSlug);
  if (!mod) notFound();

  const modNum = `M${String(mod.number).padStart(2, "0")}`;
  const totalMinutes = mod.lessons.reduce((sum, l) => sum + l.readMinutes, 0);
  const currentIndex = courseModules.findIndex((m) => m.slug === mod.slug);
  const prevModule = currentIndex > 0 ? courseModules[currentIndex - 1] : null;
  const nextModule =
    currentIndex < courseModules.length - 1 ? courseModules[currentIndex + 1] : null;

  return (
    <div className="bg-paper">
      {/* Editorial Module Header */}
      <header className="border-b border-hairline py-10 md:py-14">
        <div className="max-w-site mx-auto px-4 md:px-6">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[12px] text-ink-muted mb-6"
          >
            <Link
              href="/course"
              className="inline-flex items-center gap-1.5 hover:text-ink"
            >
              <PixelIcon name="arrow-left" size={14} />
              <span>Kurikulum</span>
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">Modul {String(mod.number).padStart(2, "0")}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center justify-center w-10 h-10 border border-hairline bg-surface">
              <PixelIcon name={mod.icon} size={24} />
            </span>
            <span className="font-mono text-[12px] font-semibold text-ink-muted">
              {modNum}
            </span>
            <span
              className={`font-mono text-[11px] px-2 py-0.5 border ${
                mod.level === "Pemula"
                  ? "bg-surface border-hairline text-ink"
                  : mod.level === "Menengah"
                  ? "bg-tech-tint border-tech/40 text-tech"
                  : "bg-paper border-ink text-ink"
              }`}
            >
              {mod.level}
            </span>
            <span className="font-mono text-[12px] text-ink-muted">
              {mod.lessons.length} materi · {totalMinutes} menit baca
            </span>
          </div>

          <h1 className="text-[28px] md:text-[36px] font-bold tracking-[-0.025em] leading-[1.15] text-ink max-w-[28ch]">
            {mod.title}
          </h1>
          <p className="mt-3 text-[16px] leading-[1.65] text-ink-muted max-w-[64ch]">
            {mod.description}
          </p>
        </div>
      </header>

      {/* Main Module Body */}
      <section className="py-10 md:py-12">
        <div className="max-w-site mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Outcomes Summary */}
          <div className="lg:col-span-4 border border-hairline bg-surface p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-3">
              Setelah menyelesaikan modul ini
            </p>
            <ul className="m-0 p-0 list-none space-y-2.5">
              {mod.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-ink"
                >
                  <PixelIcon
                    name="check"
                    size={14}
                    className="mt-1 shrink-0 text-tech"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Interactive Module Mini-Lab + Ordered Lesson List */}
          <div className="lg:col-span-8">
            <ModuleMiniLab moduleSlug={mod.slug} />
            <ModuleLessonList module={mod} />

            {/* Adjacent Module Navigation */}
            {(prevModule || nextModule) && (
              <div className="mt-8 pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-3">
                {prevModule ? (
                  <Link
                    href={`/course/${prevModule.slug}`}
                    className="group border border-hairline bg-paper hover:border-tech hover:bg-surface p-4 flex flex-col gap-1"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                      <PixelIcon name="arrow-left" size={12} />
                      <span>Modul Sebelumnya</span>
                    </span>
                    <span className="text-[14px] font-semibold text-ink group-hover:text-tech">
                      M{String(prevModule.number).padStart(2, "0")} · {prevModule.title}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}

                {nextModule && (
                  <Link
                    href={`/course/${nextModule.slug}`}
                    className="group border border-hairline bg-paper hover:border-tech hover:bg-surface p-4 flex flex-col items-end text-right gap-1"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                      <span>Modul Berikutnya</span>
                      <PixelIcon name="arrow-right" size={12} />
                    </span>
                    <span className="text-[14px] font-semibold text-ink group-hover:text-tech">
                      M{String(nextModule.number).padStart(2, "0")} · {nextModule.title}
                    </span>
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
