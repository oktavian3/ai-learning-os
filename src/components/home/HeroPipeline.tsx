"use client";

import { useEffect, useRef, useState } from "react";
import { PixelIcon, PixelIconName } from "@/components/icons/PixelIcons";
import { useMotion } from "@/components/motion/MotionContext";

interface PipelineNode {
  no: string;
  label: string;
  icon: PixelIconName;
  caption: string;
}

const PIPELINE_NODES: readonly PipelineNode[] = [
  {
    no: "01",
    label: "INPUT",
    icon: "prompt-lab",
    caption: "tugas nyata, data mentah & target jelas",
  },
  {
    no: "02",
    label: "CONTEXT",
    icon: "layers",
    caption: "dokumen relevan, aturan & contoh output",
  },
  {
    no: "03",
    label: "AGENT",
    icon: "mcp-plug",
    caption: "panggil tool lewat MCP & cek ulang hasil",
  },
  {
    no: "04",
    label: "OUTPUT",
    icon: "eval-shield",
    caption: "hasil terverifikasi, siap dipakai kerja",
  },
];

function PixelConnector({ active }: { active: boolean }) {
  const fill = active ? "#1D4ED8" : "#B8B3A4";
  return (
    <svg
      width={18}
      height={6}
      viewBox="0 0 9 3"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="pixel-art mx-0.5 shrink-0 sm:mx-1"
    >
      <rect x={0} y={1} width={1} height={1} fill={fill} />
      <rect x={3} y={1} width={1} height={1} fill={fill} />
      <rect x={6} y={1} width={1} height={1} fill={fill} />
      <rect x={7} y={0} width={1} height={1} fill={fill} />
      <rect x={8} y={1} width={1} height={1} fill={fill} />
      <rect x={7} y={2} width={1} height={1} fill={fill} />
    </svg>
  );
}

export function HeroPipeline() {
  const { motionEnabled } = useMotion();
  const [autoStep, setAutoStep] = useState(3);
  const [manualStep, setManualStep] = useState<number | null>(null);
  const resumeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!motionEnabled) {
      setAutoStep(3);
      return;
    }

    setAutoStep(0);
    const id = window.setInterval(() => {
      setAutoStep((prev) => (prev + 1) % PIPELINE_NODES.length);
    }, 900);

    return () => window.clearInterval(id);
  }, [motionEnabled]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  const handleSelectNode = (index: number) => {
    setManualStep(index);
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
    if (motionEnabled) {
      resumeTimerRef.current = window.setTimeout(() => {
        setManualStep(null);
        resumeTimerRef.current = null;
      }, 6000);
    }
  };

  const activeIndex = manualStep !== null ? manualStep : motionEnabled ? autoStep : 3;
  const activeNode = PIPELINE_NODES[activeIndex];

  return (
    <div aria-label="Alur kerja AI modern: Input, Context, Agent, Output">
      <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
        <span>Pipeline · Alur Kerja AI 2026</span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className={`inline-block h-1.5 w-1.5 ${
              motionEnabled && manualStep === null ? "bg-tech" : "bg-ink-muted"
            }`}
          />
          {motionEnabled && manualStep === null ? "STEP" : "STATIC"}
        </span>
      </div>

      <div className="flex items-center justify-between">
        {PIPELINE_NODES.map((node, index) => {
          const isActive = index === activeIndex;
          const isConnectorLit = motionEnabled
            ? index === activeIndex - 1 || (activeIndex === 0 && index === PIPELINE_NODES.length - 1)
            : index < activeIndex;

          return (
            <div key={node.label} className="flex min-w-0 flex-1 items-center">
              <button
                type="button"
                onClick={() => handleSelectNode(index)}
                aria-pressed={isActive}
                className={`pixel-snap flex w-full min-w-0 flex-col items-center gap-1.5 border px-1.5 py-2.5 text-center ${
                  isActive
                    ? "border-tech bg-tech-tint text-ink"
                    : "border-hairline bg-paper text-ink-muted hover:border-hairline-strong hover:text-ink"
                }`}
              >
                <span className="font-mono text-[10px] leading-none text-ink-muted">
                  {node.no}
                </span>
                <PixelIcon
                  name={node.icon}
                  size={20}
                  className={isActive ? "text-tech" : "text-ink-muted"}
                />
                <span
                  className={`truncate font-mono text-[10px] tracking-[0.03em] sm:text-[11px] ${
                    isActive ? "font-semibold text-ink" : "font-medium text-ink-muted"
                  }`}
                >
                  {node.label}
                </span>
              </button>
              {index < PIPELINE_NODES.length - 1 && (
                <PixelConnector active={isConnectorLit} />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-3 border-t border-hairline pt-2.5 font-mono text-[12px] leading-[1.45] text-ink">
        <span className="text-tech">&gt;</span>{" "}
        <span className="font-semibold">
          {activeNode.no}. {activeNode.label}:
        </span>{" "}
        <span className="text-ink-muted">{activeNode.caption}</span>
      </div>
    </div>
  );
}
