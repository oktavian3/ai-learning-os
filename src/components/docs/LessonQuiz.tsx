"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/data/types";
import { PixelIcon } from "@/components/icons/PixelIcons";

export interface LessonQuizProps {
  questions: QuizQuestion[];
}

const OPTION_LETTERS = ["A", "B", "C", "D", "E"];

export function LessonQuiz({ questions }: LessonQuizProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  if (questions.length === 0) return null;

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.reduce(
    (sum, q, idx) => (answers[idx] === q.correctIndex ? sum + 1 : sum),
    0
  );

  const selectOption = (questionIndex: number, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }));
  };

  return (
    <section id="cek-pemahaman" className="scroll-mt-24">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="cek-pemahaman-heading">Cek Pemahaman</h2>
        {answeredCount > 0 && (
          <div className="flex items-center gap-3 font-mono text-[12px]">
            <span className="text-tech font-medium">
              Skor: {correctCount}/{questions.length} benar
            </span>
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="text-ink-muted underline underline-offset-4 hover:text-ink cursor-pointer"
            >
              Ulangi
            </button>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {questions.map((q, qIdx) => {
          const picked = answers[qIdx];
          const hasAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <div
              key={q.question}
              className="border border-hairline bg-paper p-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-2">
                Pertanyaan {String(qIdx + 1).padStart(2, "0")} /{" "}
                {String(questions.length).padStart(2, "0")}
              </p>
              <p className="text-[15.5px] font-semibold text-ink leading-[1.45] mb-3.5">
                {q.question}
              </p>

              <div className="space-y-2">
                {q.options.map((option, oIdx) => {
                  const isSelected = picked === oIdx;
                  const isAnswer = oIdx === q.correctIndex;

                  let stateClasses =
                    "border-hairline bg-surface/60 text-ink hover:border-hairline-strong hover:bg-surface";
                  if (hasAnswered) {
                    if (isAnswer) {
                      stateClasses = "border-tech bg-tech-tint text-ink font-medium";
                    } else if (isSelected && !isAnswer) {
                      stateClasses = "border-ink bg-surface text-ink-muted";
                    } else {
                      stateClasses = "border-hairline bg-paper text-ink-muted";
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => selectOption(qIdx, oIdx)}
                      aria-pressed={isSelected}
                      className={`w-full text-left px-3.5 py-2.5 border text-[14px] leading-[1.5] flex items-start justify-between gap-3 cursor-pointer ${stateClasses}`}
                    >
                      <span className="flex items-start gap-2.5 min-w-0">
                        <span className="font-mono text-[12px] text-ink-muted shrink-0 mt-0.5">
                          {OPTION_LETTERS[oIdx] ?? oIdx + 1}.
                        </span>
                        <span>{option}</span>
                      </span>

                      {hasAnswered && isAnswer && (
                        <PixelIcon
                          name="check"
                          size={14}
                          className="shrink-0 mt-1 text-tech"
                        />
                      )}
                      {hasAnswered && isSelected && !isAnswer && (
                        <PixelIcon
                          name="close"
                          size={14}
                          className="shrink-0 mt-1 text-ink-muted"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div
                  className={`mt-3.5 px-3.5 py-2.5 border border-hairline border-l-2 text-[13.5px] leading-[1.6] ${
                    isCorrect
                      ? "bg-tech-tint/35 border-l-tech"
                      : "bg-surface border-l-ink"
                  }`}
                >
                  <p
                    className={`font-mono text-[11px] uppercase tracking-[0.06em] font-semibold mb-1 ${
                      isCorrect ? "text-tech" : "text-ink"
                    }`}
                  >
                    {isCorrect ? "Tepat" : "Kurang tepat"}
                  </p>
                  <p className="text-ink m-0">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
