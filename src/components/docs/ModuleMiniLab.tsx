"use client";

import { useMemo, useState } from "react";
import { MODULE_LABS, type ModuleLabSpec } from "@/data/moduleLabs";
import { PixelIcon } from "@/components/icons/PixelIcons";

function TokenLabView({ spec }: { spec: Extract<ModuleLabSpec, { kind: "token-lab" }> }) {
  const [text, setText] = useState(spec.presets[1]?.text ?? spec.presets[0]?.text ?? "");
  const [taskType, setTaskType] = useState<"ringan" | "kompleks">("ringan");

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = trimmed.length;
    const estIndonesianTokens = trimmed ? Math.max(1, Math.ceil(chars / 3.4)) : 0;
    const estEnglishTokens = trimmed ? Math.max(1, Math.ceil(words * 1.3)) : 0;
    return { words, chars, estIndonesianTokens, estEnglishTokens };
  }, [text]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5">
        {spec.presets.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => {
              setText(preset.text);
              setTaskType(preset.taskType);
            }}
            className="pixel-snap cursor-pointer rounded-px border border-hairline bg-paper px-2.5 py-1 font-mono text-[11px] text-ink-muted hover:border-hairline-strong hover:text-ink"
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div>
        <label htmlFor="token-lab-input" className="sr-only">
          Teks uji token
        </label>
        <textarea
          id="token-lab-input"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ketik kalimat Bahasa Indonesia di sini..."
          className="w-full rounded-px border border-hairline bg-paper p-3 font-mono text-[12.5px] leading-[1.6] text-ink focus:border-tech focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-[1px] border border-hairline bg-hairline sm:grid-cols-4">
        <div className="bg-paper p-3">
          <div className="font-mono text-[10.5px] uppercase text-ink-muted">Kata</div>
          <div className="mt-1 font-mono text-[18px] font-semibold text-ink">{stats.words}</div>
        </div>
        <div className="bg-paper p-3">
          <div className="font-mono text-[10.5px] uppercase text-ink-muted">Est. Token Indo</div>
          <div className="mt-1 font-mono text-[18px] font-semibold text-tech">
            ~{stats.estIndonesianTokens}
          </div>
        </div>
        <div className="bg-paper p-3">
          <div className="font-mono text-[10.5px] uppercase text-ink-muted">Jika Inggris</div>
          <div className="mt-1 font-mono text-[18px] font-semibold text-ink">
            ~{stats.estEnglishTokens}
          </div>
        </div>
        <div className="bg-paper p-3">
          <div className="font-mono text-[10.5px] uppercase text-ink-muted">Saran Model</div>
          <div className="mt-1 font-mono text-[12px] font-semibold text-ink">
            {taskType === "kompleks" ? "Reasoning Model" : "Fast Model"}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 font-mono text-[11.5px]">
        <span className="text-ink-muted">Jenis tugas:</span>
        <button
          type="button"
          onClick={() => setTaskType("ringan")}
          className={`pixel-snap cursor-pointer border px-2 py-0.5 ${
            taskType === "ringan"
              ? "border-tech bg-tech-tint font-medium text-tech"
              : "border-hairline bg-paper text-ink-muted"
          }`}
        >
          Ringan / Cepat
        </button>
        <button
          type="button"
          onClick={() => setTaskType("kompleks")}
          className={`pixel-snap cursor-pointer border px-2 py-0.5 ${
            taskType === "kompleks"
              ? "border-tech bg-tech-tint font-medium text-tech"
              : "border-hairline bg-paper text-ink-muted"
          }`}
        >
          Analisis / Bug Berlapis
        </button>
      </div>
    </div>
  );
}

function BudgetLabView({ spec }: { spec: Extract<ModuleLabSpec, { kind: "budget-lab" }> }) {
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    for (const block of spec.blocks) {
      init[block.id] = block.defaultOn;
    }
    return init;
  });

  const totals = useMemo(() => {
    let signal = 0;
    let noise = 0;
    for (const b of spec.blocks) {
      if (!enabled[b.id]) continue;
      if (b.quality === "signal") signal += b.tokens;
      else noise += b.tokens;
    }
    const total = signal + noise;
    const pct = Math.min(100, Math.round((total / spec.maxBudget) * 100));
    const status =
      total === 0
        ? "Kosong: model belum punya konteks"
        : noise > signal
        ? "Waspada Context Rot: noise lebih besar dari sinyal"
        : "Context Tajam: sinyal tinggi, hemat token";
    return { signal, noise, total, pct, status };
  }, [enabled, spec.blocks, spec.maxBudget]);

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {spec.blocks.map((block) => {
          const isOn = Boolean(enabled[block.id]);
          return (
            <button
              key={block.id}
              type="button"
              onClick={() => setEnabled((prev) => ({ ...prev, [block.id]: !prev[block.id] }))}
              className={`pixel-snap flex w-full cursor-pointer items-start justify-between gap-3 border p-3 text-left ${
                isOn ? "border-hairline-strong bg-paper" : "border-hairline bg-surface opacity-75"
              }`}
            >
              <div className="flex items-start gap-2.5">
                <PixelIcon
                  name={isOn ? "check" : "checkbox-empty"}
                  size={15}
                  className={`mt-0.5 shrink-0 ${isOn ? "text-tech" : "text-ink-muted"}`}
                />
                <div>
                  <div className="text-[13.5px] font-semibold text-ink">{block.label}</div>
                  <div className="mt-0.5 text-[12.5px] text-ink-muted">{block.note}</div>
                </div>
              </div>
              <div className="shrink-0 text-right font-mono text-[11px]">
                <div className="font-semibold text-ink">{block.tokens} tok</div>
                <div className={block.quality === "signal" ? "text-tech" : "text-ink-muted"}>
                  {block.quality === "signal" ? "SINYAL" : "NOISE"}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="border border-hairline bg-paper p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12px]">
          <span className="font-semibold text-ink">{totals.status}</span>
          <span className="text-ink-muted">
            {totals.total.toLocaleString("id-ID")} / {spec.maxBudget.toLocaleString("id-ID")} token
          </span>
        </div>
        <div className="mt-2 h-2 w-full bg-surface">
          <div
            className={`h-full ${totals.noise > totals.signal ? "bg-ink" : "bg-tech"}`}
            style={{ width: `${totals.pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function DecisionLabView({ spec }: { spec: Extract<ModuleLabSpec, { kind: "decision-lab" }> }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = spec.scenarios[activeIdx] ?? spec.scenarios[0];
  if (!current) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilih skenario">
        {spec.scenarios.map((sc, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIdx(idx)}
              className={`pixel-snap cursor-pointer rounded-px border px-3 py-1.5 font-mono text-[11.5px] ${
                active
                  ? "border-ink bg-ink font-medium text-paper"
                  : "border-hairline bg-paper text-ink-muted hover:border-hairline-strong hover:text-ink"
              }`}
            >
              {sc.label}
            </button>
          );
        })}
      </div>

      <div className="border border-hairline bg-paper p-4 space-y-3">
        <div>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-muted">
            Situasi
          </span>
          <p className="mt-1 m-0 text-[14px] text-ink">{current.input}</p>
        </div>

        <div className="border-t border-hairline pt-3">
          <span className="inline-block border border-tech bg-tech-tint px-2 py-0.5 font-mono text-[11px] font-semibold text-tech">
            Rekomendasi: {current.recommendation}
          </span>
          <p className="mt-2 m-0 text-[13.5px] leading-[1.6] text-ink">{current.reason}</p>
        </div>

        <div className="border-t border-hairline pt-2.5 text-[13px] text-ink-muted">
          <span className="font-mono text-[11px] font-semibold text-ink">Hindari: </span>
          {current.avoid}
        </div>
      </div>
    </div>
  );
}

function GuardrailLabView({ spec }: { spec: Extract<ModuleLabSpec, { kind: "guardrail-lab" }> }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = spec.actions[activeIdx] ?? spec.actions[0];
  if (!current) return null;

  const badgeStyle =
    current.verdict === "AUTO-ALLOWED"
      ? "border-tech bg-tech-tint text-tech"
      : current.verdict === "HUMAN APPROVAL"
      ? "border-ink bg-surface text-ink"
      : "border-ink bg-ink text-paper";

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {spec.actions.map((act, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`pixel-snap cursor-pointer border px-3 py-2 text-left font-mono text-[11.5px] ${
                active
                  ? "border-tech bg-tech-tint font-medium text-tech"
                  : "border-hairline bg-paper text-ink-muted hover:border-hairline-strong hover:text-ink"
              }`}
            >
              {act.label}
            </button>
          );
        })}
      </div>

      <div className="border border-hairline bg-paper p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
            Simulasi Aksi
          </span>
          <span className={`border px-2 py-0.5 font-mono text-[11px] font-semibold ${badgeStyle}`}>
            {current.verdict}
          </span>
        </div>
        <p className="m-0 text-[14px] text-ink">{current.context}</p>
        <p className="m-0 border-t border-hairline pt-2.5 text-[13px] leading-[1.6] text-ink-muted">
          <strong className="font-semibold text-ink">Aturan: </strong>
          {current.rule}
        </p>
      </div>
    </div>
  );
}

function InspectorLabView({ spec }: { spec: Extract<ModuleLabSpec, { kind: "inspector-lab" }> }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = spec.cases[activeIdx] ?? spec.cases[0];
  if (!current) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {spec.cases.map((item, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`pixel-snap cursor-pointer rounded-px border px-3 py-1.5 font-mono text-[11.5px] ${
                active
                  ? "border-ink bg-ink font-medium text-paper"
                  : "border-hairline bg-paper text-ink-muted hover:border-hairline-strong hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 border border-hairline bg-paper md:grid-cols-2">
        <div className="p-4">
          <div className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-muted">
            {current.leftTitle}
          </div>
          <pre className="m-0 whitespace-pre-wrap break-words font-mono text-[12px] leading-[1.6] text-ink">
            {current.leftContent}
          </pre>
        </div>
        <div className="border-t border-hairline bg-surface/50 p-4 md:border-t-0 md:border-l">
          <div className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.06em] text-tech">
            {current.rightTitle}
          </div>
          <pre className="m-0 whitespace-pre-wrap break-words font-mono text-[12px] leading-[1.6] text-ink">
            {current.rightContent}
          </pre>
        </div>
      </div>

      <div className="border border-hairline bg-paper px-3.5 py-2 font-mono text-[11.5px] text-tech">
        Kesimpulan: {current.verdict}
      </div>
    </div>
  );
}

export function ModuleMiniLab({
  moduleSlug,
  id,
}: {
  moduleSlug: string;
  id?: string;
}) {
  const spec = MODULE_LABS[moduleSlug];
  if (!spec) return null;

  return (
    <section
      id={id}
      aria-label={spec.title}
      className="my-8 border border-hairline bg-surface p-5"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-tech">
            {spec.badge}
          </span>
          <h3 className="mt-1 text-[17px] font-semibold tracking-[-0.01em] text-ink">
            {spec.title}
          </h3>
          <p className="mt-1 m-0 text-[13.5px] leading-[1.55] text-ink-muted">
            {spec.subtitle}
          </p>
        </div>
      </div>

      {spec.kind === "token-lab" && <TokenLabView spec={spec} />}
      {spec.kind === "budget-lab" && <BudgetLabView spec={spec} />}
      {spec.kind === "decision-lab" && <DecisionLabView spec={spec} />}
      {spec.kind === "guardrail-lab" && <GuardrailLabView spec={spec} />}
      {spec.kind === "inspector-lab" && <InspectorLabView spec={spec} />}
    </section>
  );
}
