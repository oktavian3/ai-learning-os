import { m00MulaiDariNol } from "./modules/m00-mulai-dari-nol";
import { m01FondasiLlm } from "./modules/m01-fondasi-llm";
import { m02ContextEngineering } from "./modules/m02-context-engineering";
import { m03StructuredOutputsTools } from "./modules/m03-structured-outputs-tools";
import { m04McpProtocol } from "./modules/m04-mcp-protocol";
import { m05AgentSkillsInstructions } from "./modules/m05-agent-skills-instructions";
import { m06AgenticCoding } from "./modules/m06-agentic-coding";
import { m07MultiAgentBrowser } from "./modules/m07-multi-agent-browser";
import { m08EvalProductionSafety } from "./modules/m08-eval-production-safety";
import { m09KerjaHarianRiset } from "./modules/m09-kerja-harian-riset";
import { m10GenaiVisualAudio } from "./modules/m10-genai-visual-audio";
import { m11ToolsWorkflowAutomation } from "./modules/m11-tools-workflow-automation";
import { m12RagKnowledgeBase } from "./modules/m12-rag-knowledge-base";
import { m13AiUntukBisnis } from "./modules/m13-ai-untuk-bisnis";
import { m14PortfolioCaseStudy } from "./modules/m14-portfolio-case-study";
import { m15AlwaysOnAgents } from "./modules/m15-always-on-agents";
import type { CourseModule, CourseTrack, Lesson } from "./types";

export const courseTracks: CourseTrack[] = [
  "AI Dasar",
  "GenAI & Konten",
  "Coding & Agent",
  "Bisnis & Workflow",
];

const orderedModuleSpecs: Array<{ mod: CourseModule; track: CourseTrack }> = [
  { mod: m00MulaiDariNol, track: "AI Dasar" },
  { mod: m01FondasiLlm, track: "AI Dasar" },
  { mod: m02ContextEngineering, track: "AI Dasar" },
  { mod: m15AlwaysOnAgents, track: "AI Dasar" },
  { mod: m09KerjaHarianRiset, track: "GenAI & Konten" },
  { mod: m10GenaiVisualAudio, track: "GenAI & Konten" },
  { mod: m11ToolsWorkflowAutomation, track: "Bisnis & Workflow" },
  { mod: m03StructuredOutputsTools, track: "Coding & Agent" },
  { mod: m12RagKnowledgeBase, track: "Coding & Agent" },
  { mod: m04McpProtocol, track: "Coding & Agent" },
  { mod: m05AgentSkillsInstructions, track: "Coding & Agent" },
  { mod: m06AgenticCoding, track: "Coding & Agent" },
  { mod: m07MultiAgentBrowser, track: "Coding & Agent" },
  { mod: m08EvalProductionSafety, track: "Coding & Agent" },
  { mod: m13AiUntukBisnis, track: "Bisnis & Workflow" },
  { mod: m14PortfolioCaseStudy, track: "Bisnis & Workflow" },
];

export const courseModules: Array<CourseModule & { track: CourseTrack }> =
  orderedModuleSpecs.map(({ mod, track }, modIdx) => {
    const num = modIdx + 1;
    return {
      ...mod,
      number: num,
      track,
      lessons: mod.lessons.map((lesson, lessonIdx) => ({
        ...lesson,
        code: `M${num}.${lessonIdx + 1}`,
      })),
    };
  });

export interface LessonRef {
  moduleSlug: string;
  moduleTitle: string;
  lessonSlug: string;
  lessonTitle: string;
  code: string;
  href: string;
}

export function getModule(
  slug: string
): (CourseModule & { track: CourseTrack }) | undefined {
  return courseModules.find((mod) => mod.slug === slug);
}

export function getLesson(
  moduleSlug: string,
  lessonSlug: string
):
  | {
      module: CourseModule & { track: CourseTrack };
      lesson: Lesson;
      index: number;
    }
  | undefined {
  const mod = getModule(moduleSlug);
  if (!mod) return undefined;
  const index = mod.lessons.findIndex((item) => item.slug === lessonSlug);
  if (index === -1) return undefined;
  return { module: mod, lesson: mod.lessons[index], index };
}

function toFlatLessons(): LessonRef[] {
  return courseModules.flatMap((mod) =>
    mod.lessons.map((lesson) => ({
      moduleSlug: mod.slug,
      moduleTitle: mod.title,
      lessonSlug: lesson.slug,
      lessonTitle: lesson.title,
      code: lesson.code,
      href: `/course/${mod.slug}/${lesson.slug}`,
    }))
  );
}

export function getPrevNextLesson(
  moduleSlug: string,
  lessonSlug: string
): { prev: LessonRef | null; next: LessonRef | null } {
  const flat = toFlatLessons();
  const idx = flat.findIndex(
    (item) => item.moduleSlug === moduleSlug && item.lessonSlug === lessonSlug
  );
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? flat[idx - 1] : null,
    next: idx < flat.length - 1 ? flat[idx + 1] : null,
  };
}

export function getTotalLessonCount(): number {
  return courseModules.reduce((sum, mod) => sum + mod.lessons.length, 0);
}

function isCompletedKey(
  completed: Record<string, string | boolean> | Iterable<string>,
  key: string
): boolean {
  if (completed instanceof Set) return completed.has(key);
  if (Array.isArray(completed)) return completed.includes(key);
  if (Symbol.iterator in Object(completed)) {
    for (const item of completed as Iterable<string>) {
      if (item === key) return true;
    }
    return false;
  }
  return Boolean((completed as Record<string, string | boolean>)[key]);
}

export function getNextUncompletedLesson(
  completed: Record<string, string | boolean> | Iterable<string>
): (LessonRef & {
  id: string;
  module: CourseModule & { track: CourseTrack };
  lesson: Lesson;
}) | null {
  for (const mod of courseModules) {
    for (const lesson of mod.lessons) {
      const id = `${mod.slug}/${lesson.slug}`;
      if (!isCompletedKey(completed, id)) {
        return {
          id,
          module: mod,
          lesson,
          moduleSlug: mod.slug,
          moduleTitle: mod.title,
          lessonSlug: lesson.slug,
          lessonTitle: lesson.title,
          code: lesson.code,
          href: `/course/${mod.slug}/${lesson.slug}`,
        };
      }
    }
  }
  return null;
}
