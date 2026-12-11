export type Level = "Pemula" | "Menengah" | "Lanjutan";

export type CourseTrack =
  | "AI Dasar"
  | "GenAI & Konten"
  | "Coding & Agent"
  | "Bisnis & Workflow";

export type ModulePixelIcon =
  | "brain-chip"
  | "layers"
  | "json-schema"
  | "mcp-plug"
  | "skill-file"
  | "ide-code"
  | "swarm-nodes"
  | "eval-shield"
  | "browser-agent"
  | "model-route"
  | "rag-db"
  | "workflow-pipe"
  | "glossary-book"
  | "prompt-lab";

export type DiagramId =
  | "ai-ecosystem-map"
  | "llm-token-routing"
  | "context-engineering-layers"
  | "always-on-cloud-vm"
  | "daily-research-loop"
  | "genai-video-pipeline"
  | "workflow-automation-flow"
  | "structured-json-tool"
  | "rag-architecture"
  | "mcp-a2a-acp-stack"
  | "skills-progressive-disclosure"
  | "spec-first-coding-loop"
  | "multi-agent-swarm"
  | "eval-regression-loop"
  | "business-roi-matrix"
  | "portfolio-case-study-flow";

export interface LessonPromptBlock {
  title: string;
  kind: "prompt" | "config" | "workflow" | "checklist";
  description?: string;
  variables?: string[];
  code: string;
}

export interface LessonSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  diagram?: {
    id: DiagramId;
    caption: string;
  };
  callout?: {
    label: "Contoh Nyata" | "Kesalahan Umum" | "Aturan Praktis";
    text: string;
  };
  block?: LessonPromptBlock;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  code: string;
  slug: string;
  title: string;
  summary: string;
  level: Level;
  readMinutes: number;
  takeaways: string[];
  sections: LessonSection[];
  practiceTask: string;
  relatedGlossarySlugs: string[];
  quiz?: QuizQuestion[];
}

export interface CourseModule {
  number: number;
  slug: string;
  title: string;
  description: string;
  level: Level;
  icon: ModulePixelIcon;
  outcomes: string[];
  lessons: Lesson[];
  track?: CourseTrack;
}

export type BlogCategory = "Tutorial" | "Bedah Tool" | "Update AI";

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  publishedAt: string;
  updatedAt: string;
  readMinutes: number;
  summary: string;
  tags: string[];
  sections: LessonSection[];
  relatedModuleSlug?: string;
  relatedGlossarySlugs: string[];
}

export type GlossaryCategory =
  | "Fondasi AI & ML"
  | "LLM & Prompting"
  | "Context & RAG"
  | "GenAI Visual & Audio"
  | "Agent, MCP & Skills"
  | "Coding & Automasi"
  | "Eval, Bisnis & Keamanan";

export interface GlossaryTerm {
  slug: string;
  term: string;
  category: GlossaryCategory;
  level: Level;
  definition: string;
  example: string;
  relatedSlugs: string[];
  lessonRef?: string;
}

export type PromptCategory =
  | "Kerja Harian"
  | "Riset & Konten"
  | "GenAI Kreatif"
  | "Context & Skills"
  | "Coding & Review"
  | "Agent, Bisnis & Eval";

export interface PromptTemplate {
  slug: string;
  title: string;
  category: PromptCategory;
  level: Level;
  whenToUse: string;
  variables: string[];
  template: string;
  goodOutputSign: string;
}

export type WorkflowCategory =
  | "Kerja Harian"
  | "Riset & Konten"
  | "GenAI Kreatif"
  | "Coding & QA"
  | "Bisnis & Ops"
  | "Agent & Automasi";

export interface WorkflowStep {
  step: number;
  title: string;
  detail: string;
  toolHint?: string;
}

export interface WorkflowPlaybook {
  slug: string;
  title: string;
  category: WorkflowCategory;
  level: Level;
  estimatedMinutes: number;
  summary: string;
  inputsNeeded: string[];
  steps: WorkflowStep[];
  promptTitle: string;
  testPrompt: string;
  testChecklist: string[];
  expectedOutput: string;
  relatedModuleSlug: string;
}

export type SkillArea = "fondasi" | "context" | "coding" | "bisnis";

export interface SkillCheckOption {
  label: string;
  score: number;
}

export interface SkillCheckQuestion {
  id: string;
  area: SkillArea;
  prompt: string;
  scenario: string;
  options: SkillCheckOption[];
}

export interface SkillCheckProfile {
  id: string;
  title: string;
  minScore: number;
  maxScore: number;
  summary: string;
  recommendedModuleSlugs: string[];
  recommendedWorkflowSlugs: string[];
  nextAction: string;
}

export interface ComparisonScenario {
  id: string;
  label: string;
  task: string;
  pemula: {
    prompt: string;
    outputPreview: string;
    verdictLabel: string;
    annotations: [string, string, string];
  };
  pro: {
    prompt: string;
    outputPreview: string;
    verdictLabel: string;
    annotations: [string, string, string];
  };
}
