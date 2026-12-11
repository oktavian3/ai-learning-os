"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { courseModules } from "@/data/curriculum";
import {
  skillAreaLabels,
  skillCheckProfiles,
  skillCheckQuestions,
} from "@/data/skillCheck";
import { workflowPlaybooks } from "@/data/workflows";
import type { CourseModule, SkillArea, WorkflowPlaybook } from "@/data/types";
import { PixelIcon } from "@/components/icons/PixelIcons";

const AREAS: SkillArea[] = ["fondasi", "context", "coding", "bisnis"];

export function SkillCheckApp() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const totalQuestions = skillCheckQuestions.length;
  const maxTotalScore = totalQuestions * 3;
  const currentQuestion = skillCheckQuestions[stepIndex];

  const totalScore = useMemo(
    () => Object.values(answers).reduce((sum, score) => sum + score, 0),
    [answers]
  );

  const areaScores = useMemo(() => {
    const result: Record<SkillArea, { score: number; max: number }> = {
      fondasi: { score: 0, max: 0 },
      context: { score: 0, max: 0 },
      coding: { score: 0, max: 0 },
      bisnis: { score: 0, max: 0 },
    };
    for (const q of skillCheckQuestions) {
      result[q.area].max += 3;
      result[q.area].score += answers[q.id] ?? 0;
    }
    return result;
  }, [answers]);

  const matchedProfile = useMemo(() => {
    return (
      skillCheckProfiles.find(
        (p) => totalScore >= p.minScore && totalScore <= p.maxScore
      ) ?? skillCheckProfiles[0]
    );
  }, [totalScore]);

  const recommendedModules = useMemo<CourseModule[]>(() => {
    if (!matchedProfile) return [];
    return matchedProfile.recommendedModuleSlugs
      .map((slug) => courseModules.find((m) => m.slug === slug))
      .filter((m): m is NonNullable<typeof m> => Boolean(m));
  }, [matchedProfile]);

  const recommendedWorkflows = useMemo<WorkflowPlaybook[]>(() => {
    if (!matchedProfile) return [];
    return matchedProfile.recommendedWorkflowSlugs
      .map((slug) => workflowPlaybooks.find((w) => w.slug === slug))
      .filter((w): w is WorkflowPlaybook => Boolean(w));
  }, [matchedProfile]);

  const selectOption = (questionId: string, score: number) => {
    const nextAnswers = { ...answers, [questionId]: score };
    setAnswers(nextAnswers);
    if (stepIndex < totalQuestions - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      setFinished(true);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setStepIndex(0);
    setFinished(false);
  };

  if (finished && matchedProfile) {
    return (
      <div className="space-y-6">
        {/* Result Summary Card */}
        <div className="border border-hairline bg-paper p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] px-2 py-0.5 bg-tech-tint text-tech border border-tech font-semibold">
              Hasil Diagnostik
            </span>
            <span className="font-mono text-[13px] text-ink-muted">
              Skor total:{" "}
              <strong className="text-ink">
                {totalScore}/{maxTotalScore}
              </strong>
            </span>
          </div>

          <h2 className="text-[26px] md:text-[32px] font-bold tracking-[-0.025em] text-ink">
            {matchedProfile.title}
          </h2>
          <p className="mt-2.5 text-[15.5px] leading-[1.65] text-ink-muted max-w-[64ch]">
            {matchedProfile.summary}
          </p>

          <div className="mt-5 px-4 py-3 bg-surface border-l-2 border-tech">
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-tech font-semibold mb-1">
              Langkah pertama yang disarankan
            </p>
            <p className="text-[14.5px] leading-[1.6] text-ink m-0">
              {matchedProfile.nextAction}
            </p>
          </div>

          {/* 4-Area Score Breakdown */}
          <div className="mt-6 pt-6 border-t border-hairline">
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-4">
              Peta kekuatan per area
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {AREAS.map((area) => {
                const { score, max } = areaScores[area];
                const pct = max > 0 ? Math.round((score / max) * 100) : 0;
                const meta = skillAreaLabels[area];
                return (
                  <div
                    key={area}
                    className="border border-hairline bg-surface p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[14px] font-semibold text-ink">
                        {meta.label}
                      </span>
                      <span className="font-mono text-[12px] text-tech font-medium">
                        {score}/{max} ({pct}%)
                      </span>
                    </div>
                    <div
                      aria-hidden="true"
                      className="w-full h-1.5 bg-hairline overflow-hidden mb-2"
                    >
                      <div
                        className="h-full bg-tech"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="text-[12.5px] text-ink-muted leading-[1.45] m-0">
                      {meta.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recommended Modules */}
        {recommendedModules.length > 0 && (
          <div className="border border-hairline bg-paper p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-3">
              Rekomendasi modul mulai
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {recommendedModules.map((mod) => (
                <Link
                  key={mod.slug}
                  href={`/course/${mod.slug}`}
                  className="group border border-hairline bg-surface hover:border-tech hover:bg-tech-tint/30 p-4 flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="inline-flex items-center justify-center w-8 h-8 border border-hairline bg-paper shrink-0 mt-0.5">
                      <PixelIcon name={mod.icon} size={20} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-ink-muted m-0">
                        M{String(mod.number).padStart(2, "0")} · {mod.level}
                      </p>
                      <p className="text-[15px] font-semibold text-ink group-hover:text-tech m-0 mt-0.5">
                        {mod.title}
                      </p>
                      <p className="text-[13px] text-ink-muted line-clamp-2 m-0 mt-1">
                        {mod.description}
                      </p>
                    </div>
                  </div>
                  <PixelIcon
                    name="arrow-right"
                    size={14}
                    className="shrink-0 mt-1 text-ink-muted group-hover:text-tech"
                  />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Recommended Workflows to Test */}
        {recommendedWorkflows.length > 0 && (
          <div className="border border-hairline bg-paper p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-3">
              Workflow pertama untuk langsung dites
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {recommendedWorkflows.map((wf) => (
                <Link
                  key={wf.slug}
                  href={`/workflows#${wf.slug}`}
                  className="group border border-hairline bg-surface hover:border-tech hover:bg-tech-tint/30 p-4 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-ink-muted m-0">
                      {wf.category} · ~{wf.estimatedMinutes} mnt
                    </p>
                    <p className="text-[15px] font-semibold text-ink group-hover:text-tech m-0 mt-0.5">
                      {wf.title}
                    </p>
                    <p className="text-[13px] text-ink-muted line-clamp-2 m-0 mt-1">
                      {wf.summary}
                    </p>
                  </div>
                  <PixelIcon
                    name="arrow-right"
                    size={14}
                    className="shrink-0 mt-1 text-ink-muted group-hover:text-tech"
                  />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={resetQuiz}
            className="pixel-snap inline-flex items-center gap-2 px-4 py-2 border border-hairline bg-surface hover:border-hairline-strong font-mono text-[13px] text-ink cursor-pointer"
          >
            <PixelIcon name="arrow-left" size={14} />
            <span>Ulangi Tes</span>
          </button>

          <Link
            href="/course"
            className="pixel-snap inline-flex items-center gap-2 px-4 py-2 bg-tech hover:bg-tech-hover text-paper font-mono text-[13px] font-medium"
          >
            <span>Lihat Semua Kurikulum</span>
            <PixelIcon name="arrow-right" size={14} />
          </Link>
        </div>
      </div>
    );
  }

  if (!currentQuestion) return null;

  const progressPct = Math.round(((stepIndex + 1) / totalQuestions) * 100);
  const areaMeta = skillAreaLabels[currentQuestion.area];
  const selectedScore = answers[currentQuestion.id];

  return (
    <div className="border border-hairline bg-paper">
      {/* Step Header & Hairline Progress Bar */}
      <div className="px-5 py-3.5 bg-surface border-b border-hairline flex flex-wrap items-center justify-between gap-2 font-mono text-[12px]">
        <span className="text-ink font-medium">
          Pertanyaan {stepIndex + 1} / {totalQuestions}
        </span>
        <span className="px-2 py-0.5 bg-paper border border-hairline text-ink-muted text-[11px]">
          Area: {areaMeta.label}
        </span>
      </div>
      <div aria-hidden="true" className="w-full h-1 bg-hairline">
        <div className="h-full bg-tech" style={{ width: `${progressPct}%` }} />
      </div>

      {/* Question Body */}
      <div className="p-6 md:p-8">
        <p className="font-mono text-[12px] text-ink-muted mb-2">
          Situasi: {currentQuestion.scenario}
        </p>
        <h2 className="text-[20px] md:text-[24px] font-semibold tracking-[-0.02em] leading-[1.3] text-ink mb-6">
          {currentQuestion.prompt}
        </h2>

        <div className="space-y-2.5">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedScore === option.score;
            return (
              <button
                key={option.label}
                type="button"
                onClick={() => selectOption(currentQuestion.id, option.score)}
                aria-pressed={isSelected}
                className={`pixel-snap w-full text-left p-4 border flex items-start justify-between gap-3 cursor-pointer ${
                  isSelected
                    ? "border-tech bg-tech-tint text-ink font-medium"
                    : "border-hairline bg-surface/50 text-ink hover:border-hairline-strong hover:bg-surface"
                }`}
              >
                <span className="flex items-start gap-3 min-w-0">
                  <span className="font-mono text-[12px] text-ink-muted shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="text-[14.5px] leading-[1.5]">
                    {option.label}
                  </span>
                </span>
                <PixelIcon
                  name={isSelected ? "check" : "arrow-right"}
                  size={14}
                  className={`mt-1 shrink-0 ${
                    isSelected ? "text-tech" : "text-ink-muted"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Navigation Footer */}
        <div className="mt-6 pt-5 border-t border-hairline flex items-center justify-between gap-3">
          {stepIndex > 0 ? (
            <button
              type="button"
              onClick={() => setStepIndex(stepIndex - 1)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[12px] border border-hairline bg-surface text-ink hover:border-hairline-strong cursor-pointer"
            >
              <PixelIcon name="arrow-left" size={14} />
              <span>Kembali</span>
            </button>
          ) : (
            <span className="font-mono text-[12px] text-ink-muted">
              Pilih jawaban yang paling jujur
            </span>
          )}

          {selectedScore !== undefined && (
            <button
              type="button"
              onClick={() => {
                if (stepIndex < totalQuestions - 1) {
                  setStepIndex(stepIndex + 1);
                } else {
                  setFinished(true);
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 font-mono text-[12px] bg-tech text-paper hover:bg-tech-hover cursor-pointer"
            >
              <span>
                {stepIndex < totalQuestions - 1 ? "Lanjut" : "Lihat Hasil"}
              </span>
              <PixelIcon name="arrow-right" size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
