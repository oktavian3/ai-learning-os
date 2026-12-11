import { blogPosts } from "@/data/blog";
import { courseModules } from "@/data/curriculum";
import { glossaryTerms } from "@/data/glossary";
import { promptTemplates } from "@/data/prompts";
import { workflowPlaybooks } from "@/data/workflows";

export type SearchCategory =
  | "module"
  | "lesson"
  | "blog"
  | "workflow"
  | "glossary"
  | "prompt";

export interface SearchEntry {
  id: string;
  category: SearchCategory;
  title: string;
  subtitle: string;
  href: string;
  keywords: string;
  meta?: string;
}

export interface SearchGroup {
  category: SearchCategory;
  label: string;
  items: SearchEntry[];
}

export const SEARCH_CATEGORY_ORDER: SearchCategory[] = [
  "module",
  "lesson",
  "blog",
  "workflow",
  "glossary",
  "prompt",
];

export const SEARCH_CATEGORY_LABELS: Record<SearchCategory, string> = {
  module: "Modul",
  lesson: "Materi",
  blog: "Blog",
  workflow: "Workflow",
  glossary: "Glosarium",
  prompt: "Prompt Lab",
};

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

let cachedIndex: SearchEntry[] | null = null;

export function buildSearchIndex(): SearchEntry[] {
  if (cachedIndex) return cachedIndex;

  const entries: SearchEntry[] = [];

  for (const mod of courseModules) {
    const modNum = `M${String(mod.number).padStart(2, "0")}`;
    entries.push({
      id: `module:${mod.slug}`,
      category: "module",
      title: mod.title,
      subtitle: mod.description,
      href: `/course/${mod.slug}`,
      meta: `${modNum} · ${mod.track ?? mod.level}`,
      keywords: normalize(
        [
          modNum,
          mod.title,
          mod.description,
          mod.level,
          mod.track ?? "",
          ...mod.outcomes,
        ].join(" ")
      ),
    });

    for (const lesson of mod.lessons) {
      entries.push({
        id: `lesson:${mod.slug}/${lesson.slug}`,
        category: "lesson",
        title: lesson.title,
        subtitle: `${modNum} ${mod.title}`,
        href: `/course/${mod.slug}/${lesson.slug}`,
        meta: `${lesson.code} · ${lesson.readMinutes} mnt`,
        keywords: normalize(
          [
            lesson.code,
            lesson.title,
            lesson.summary,
            lesson.level,
            mod.title,
            mod.track ?? "",
            ...lesson.takeaways,
            ...lesson.relatedGlossarySlugs,
          ].join(" ")
        ),
      });
    }
  }

  for (const post of blogPosts) {
    entries.push({
      id: `blog:${post.slug}`,
      category: "blog",
      title: post.title,
      subtitle: post.summary,
      href: `/blog/${post.slug}`,
      meta: `${post.category} · ${post.readMinutes} mnt`,
      keywords: normalize(
        [
          post.title,
          post.summary,
          post.category,
          ...post.tags,
          ...post.relatedGlossarySlugs,
          ...post.sections.map((s) => s.heading),
        ].join(" ")
      ),
    });
  }

  for (const wf of workflowPlaybooks) {
    entries.push({
      id: `workflow:${wf.slug}`,
      category: "workflow",
      title: wf.title,
      subtitle: wf.summary,
      href: `/workflows#${wf.slug}`,
      meta: `${wf.category} · ${wf.estimatedMinutes} mnt`,
      keywords: normalize(
        [
          wf.title,
          wf.summary,
          wf.category,
          wf.level,
          wf.promptTitle,
          wf.expectedOutput,
          ...wf.inputsNeeded,
          ...wf.steps.map((s) => `${s.title} ${s.toolHint ?? ""}`),
        ].join(" ")
      ),
    });
  }

  for (const term of glossaryTerms) {
    entries.push({
      id: `glossary:${term.slug}`,
      category: "glossary",
      title: term.term,
      subtitle: term.definition,
      href: `/glossary#${term.slug}`,
      meta: term.category,
      keywords: normalize(
        [
          term.term,
          term.slug.replace(/-/g, " "),
          term.category,
          term.level,
          term.definition,
          term.example,
          ...term.relatedSlugs,
        ].join(" ")
      ),
    });
  }

  for (const prompt of promptTemplates) {
    entries.push({
      id: `prompt:${prompt.slug}`,
      category: "prompt",
      title: prompt.title,
      subtitle: prompt.whenToUse,
      href: `/prompts#${prompt.slug}`,
      meta: `${prompt.category} · ${prompt.level}`,
      keywords: normalize(
        [
          prompt.title,
          prompt.category,
          prompt.level,
          prompt.whenToUse,
          prompt.goodOutputSign,
          ...prompt.variables,
        ].join(" ")
      ),
    });
  }

  cachedIndex = entries;
  return entries;
}

function scoreEntry(entry: SearchEntry, rawQuery: string, tokens: string[]): number {
  for (const token of tokens) {
    if (!entry.keywords.includes(token)) return 0;
  }

  const titleNorm = normalize(entry.title);
  const subtitleNorm = normalize(entry.subtitle);
  const metaNorm = entry.meta ? normalize(entry.meta) : "";

  let score = 10;
  if (titleNorm === rawQuery) score += 100;
  else if (titleNorm.startsWith(rawQuery)) score += 60;
  else if (titleNorm.includes(rawQuery)) score += 40;

  for (const token of tokens) {
    if (titleNorm.includes(token)) score += 18;
    else if (metaNorm.includes(token)) score += 10;
    else if (subtitleNorm.includes(token)) score += 6;
  }

  return score;
}

export function searchEntries(
  query: string,
  entries: SearchEntry[] = buildSearchIndex()
): SearchGroup[] {
  const normQuery = normalize(query);
  if (!normQuery) return [];

  const tokens = normQuery.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const scored: Array<{ entry: SearchEntry; score: number }> = [];
  for (const entry of entries) {
    const score = scoreEntry(entry, normQuery, tokens);
    if (score > 0) scored.push({ entry, score });
  }

  scored.sort((a, b) => b.score - a.score);

  const byCategory: Record<SearchCategory, SearchEntry[]> = {
    module: [],
    lesson: [],
    blog: [],
    workflow: [],
    glossary: [],
    prompt: [],
  };

  for (const { entry } of scored) {
    byCategory[entry.category].push(entry);
  }

  const capPerGroup = scored.length <= 15 ? 15 : 5;

  return SEARCH_CATEGORY_ORDER.map((category) => ({
    category,
    label: SEARCH_CATEGORY_LABELS[category],
    items: byCategory[category].slice(0, capPerGroup),
  })).filter((group) => group.items.length > 0);
}
