"use client";

import { PixelIcon } from "@/components/icons/PixelIcons";
import { useReadingProgress } from "@/lib/progressStore";

export interface LessonCompleteButtonProps {
  lessonKey: string;
  className?: string;
}

export function LessonCompleteButton({
  lessonKey,
  className = "",
}: LessonCompleteButtonProps) {
  const { isDone, toggleLesson } = useReadingProgress();
  const done = isDone(lessonKey);

  return (
    <button
      type="button"
      onClick={() => toggleLesson(lessonKey)}
      aria-pressed={done}
      className={`pixel-snap inline-flex items-center gap-2 px-3 py-1.5 font-mono text-[13px] border rounded-px cursor-pointer ${
        done
          ? "bg-tech-tint border-tech text-tech font-medium"
          : "bg-paper border-hairline text-ink hover:border-hairline-strong hover:bg-surface"
      } ${className}`.trim()}
    >
      <PixelIcon
        name={done ? "check" : "checkbox-empty"}
        size={14}
        className={done ? "text-tech" : "text-ink-muted"}
      />
      <span>{done ? "Selesai" : "Tandai selesai"}</span>
    </button>
  );
}
