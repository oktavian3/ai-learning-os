import type { ReactNode } from "react";
import type { DiagramId } from "@/data/types";

interface LessonDiagramProps {
  id: DiagramId;
  caption?: string;
}

const INK = "#141414";
const MUTED = "#5A5852";
const PAPER = "#F6F5F0";
const SURFACE = "#EFECE4";
const HAIRLINE = "#DCD9CE";
const ACCENT = "#1D4ED8";
const TINT = "#DBEAFE";

const MONO = "var(--font-mono), ui-monospace, monospace";
const SANS = "var(--font-sans), system-ui, sans-serif";

function Box({
  x,
  y,
  w,
  h,
  title,
  sub,
  tag,
  accent = false,
  fill,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  tag?: string;
  accent?: boolean;
  fill?: string;
}) {
  const bg = fill ?? (accent ? TINT : PAPER);
  const stroke = accent ? ACCENT : INK;
  const cx = x + w / 2;
  const hasTag = Boolean(tag);
  const hasSub = Boolean(sub);

  const titleY = hasTag && hasSub ? y + h * 0.54 : hasTag ? y + h * 0.64 : hasSub ? y + h * 0.44 : y + h * 0.56;

  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={bg} stroke={stroke} strokeWidth={1.25} />
      {tag && (
        <text
          x={cx}
          y={y + 16}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={9.5}
          fontWeight={600}
          fill={accent ? ACCENT : MUTED}
        >
          {tag}
        </text>
      )}
      <text
        x={cx}
        y={titleY}
        textAnchor="middle"
        fontFamily={SANS}
        fontSize={12}
        fontWeight={600}
        fill={INK}
      >
        {title}
      </text>
      {sub && (
        <text
          x={cx}
          y={titleY + 16}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={9.5}
          fill={accent ? ACCENT : MUTED}
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function HArrow({
  x1,
  x2,
  y,
  accent = false,
  label,
}: {
  x1: number;
  x2: number;
  y: number;
  accent?: boolean;
  label?: string;
}) {
  const color = accent ? ACCENT : INK;
  const dir = x2 >= x1 ? 1 : -1;
  const tipX = x2;
  return (
    <g>
      <line x1={x1} y1={y} x2={x2 - dir * 5} y2={y} stroke={color} strokeWidth={1.25} />
      <polygon
        points={`${tipX},${y} ${tipX - dir * 6},${y - 3.5} ${tipX - dir * 6},${y + 3.5}`}
        fill={color}
      />
      {label && (
        <text
          x={(x1 + x2) / 2}
          y={y - 6}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={9}
          fill={accent ? ACCENT : MUTED}
        >
          {label}
        </text>
      )}
    </g>
  );
}

function VArrow({
  x,
  y1,
  y2,
  accent = false,
  label,
}: {
  x: number;
  y1: number;
  y2: number;
  accent?: boolean;
  label?: string;
}) {
  const color = accent ? ACCENT : INK;
  const dir = y2 >= y1 ? 1 : -1;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={y2 - dir * 5} stroke={color} strokeWidth={1.25} />
      <polygon
        points={`${x},${y2} ${x - 3.5},${y2 - dir * 6} ${x + 3.5},${y2 - dir * 6}`}
        fill={color}
      />
      {label && (
        <text
          x={x + 8}
          y={(y1 + y2) / 2 + 3}
          textAnchor="start"
          fontFamily={MONO}
          fontSize={9}
          fill={accent ? ACCENT : MUTED}
        >
          {label}
        </text>
      )}
    </g>
  );
}

const DIAGRAM_TITLES: Record<DiagramId, string> = {
  "ai-ecosystem-map": "PETA 6 MODE AI MODERN (2026)",
  "llm-token-routing": "FAST VS REASONING MODEL ROUTING",
  "context-engineering-layers": "LAPISAN CONTEXT ENGINEERING",
  "always-on-cloud-vm": "ARSITEKTUR ALWAYS-ON CLOUD AGENT",
  "daily-research-loop": "ALUR RISET HARIAN BERBASIS SUMBER",
  "genai-video-pipeline": "PIPELINE PRODUKSI AI VIDEO KONSISTEN",
  "workflow-automation-flow": "ALUR AUTOMATION DENGAN GUARDRAIL",
  "structured-json-tool": "STRUCTURED OUTPUT & TOOL CALLING",
  "rag-architecture": "ARSITEKTUR RAG MODERN & HYBRID SEARCH",
  "mcp-a2a-acp-stack": "TIGA PROTOKOL AGENT TERBUKA 2026",
  "skills-progressive-disclosure": "PROGRESSIVE DISCLOSURE: AGENTS.MD & SKILL.MD",
  "spec-first-coding-loop": "SIKLUS SPEC-FIRST AGENTIC CODING",
  "multi-agent-swarm": "KOORDINASI MULTI-AGENT & ISOLASI FILE",
  "eval-regression-loop": "EVAL LOOP & REGRESSION TESTING",
  "business-roi-matrix": "MATRIKS PRIORITAS ADOPSI AI BISNIS",
  "portfolio-case-study-flow": "STRUKTUR PORTFOLIO CASE STUDY BERBASIS BUKTI",
};

function renderDiagramContent(id: DiagramId): ReactNode {
  switch (id) {
    case "ai-ecosystem-map":
      return (
        <>
          <Box x={24} y={24} w={184} h={84} tag="01 · REAKTIF" title="Chat Cepat" sub="Draft, tanya jawab, edit" />
          <Box x={228} y={24} w={184} h={84} tag="02 · MULTI-SUMBER" title="Deep Research" sub="Telusur puluhan sumber" />
          <Box x={432} y={24} w={184} h={84} tag="03 · MULTIMODAL" title="Voice & Live AI" sub="Suara, kamera, layar" />
          <Box x={24} y={132} w={184} h={84} tag="04 · ASET" title="GenAI Kreatif" sub="Gambar, audio, video" />
          <Box x={228} y={132} w={184} h={84} tag="05 · REPO" title="Coding Agent" sub="Plan, edit, test, diff" />
          <Box x={432} y={132} w={184} h={84} tag="06 · 24/7 CLOUD VM" title="Always-On Agent" sub="dots, Duet, Muse, Grok" accent />
        </>
      );

    case "llm-token-routing":
      return (
        <>
          <Box x={20} y={84} w={122} h={72} tag="INPUT" title="Tugas Masuk" sub="Teks / file / kode" />
          <HArrow x1={142} x2={182} y={120} />
          <Box x={182} y={84} w={126} h={72} tag="ROUTER" title="Cek Kompleksitas" sub="Biaya vs akurasi" accent />
          <path d="M 308 104 H 334 V 58 H 352" fill="none" stroke={INK} strokeWidth={1.25} />
          <polygon points="358,58 352,54.5 352,61.5" fill={INK} />
          <path d="M 308 136 H 334 V 182 H 352" fill="none" stroke={ACCENT} strokeWidth={1.25} />
          <polygon points="358,182 352,178.5 352,185.5" fill={ACCENT} />
          <Box x={358} y={24} w={156} h={68} tag="CEPAT & HEMAT" title="Fast Model" sub="Ringkas, klasifikasi" />
          <Box x={358} y={148} w={156} h={68} tag="ANALISIS DALAM" title="Reasoning Model" sub="Arsitektur, debug sulit" accent />
          <path d="M 514 58 H 536 V 110 H 548" fill="none" stroke={INK} strokeWidth={1.25} />
          <path d="M 514 182 H 536 V 130 H 548" fill="none" stroke={ACCENT} strokeWidth={1.25} />
          <Box x={548} y={84} w={74} h={72} tag="HASIL" title="Output" sub="Terukur" />
        </>
      );

    case "context-engineering-layers":
      return (
        <>
          <rect x={24} y={20} width={286} height={200} fill={SURFACE} stroke={HAIRLINE} strokeWidth={1.25} />
          <text x={36} y={38} fontFamily={MONO} fontSize={10} fontWeight={600} fill={MUTED}>
            CONTEXT WINDOW (KELOLA BUDGET)
          </text>
          <Box x={36} y={48} w={262} h={34} title="1. System Rules & Batasan" />
          <Box x={36} y={88} w={262} h={34} title="2. Grounding: Dokumen & Memory" accent />
          <Box x={36} y={128} w={262} h={34} title="3. Contoh Format Output (Few-Shot)" />
          <Box x={36} y={168} w={262} h={38} title="4. Tugas Spesifik + Compaction" />
          <HArrow x1={310} x2={364} y={120} accent label="Rapi" />
          <Box x={364} y={76} w={112} h={88} tag="PROSES" title="Model LLM" sub="Minim noise" accent />
          <HArrow x1={476} x2={514} y={120} />
          <Box x={514} y={76} w={104} h={88} tag="OUTPUT" title="Konsisten" sub="Bebas rot" />
        </>
      );

    case "always-on-cloud-vm":
      return (
        <>
          <Box x={18} y={34} w={122} h={50} tag="EVENT" title="Jadwal / Cron" />
          <Box x={18} y={96} w={122} h={50} tag="EVENT" title="Email / Slack" />
          <Box x={18} y={158} w={122} h={50} tag="EVENT" title="GitHub / Web" />
          <HArrow x1={140} x2={178} y={121} />
          <rect x={178} y={28} width={196} height={186} fill={TINT} stroke={ACCENT} strokeWidth={1.25} />
          <text x={276} y={48} textAnchor="middle" fontFamily={MONO} fontSize={10} fontWeight={600} fill={ACCENT}>
            CLOUD VM 24/7 (AKTIF)
          </text>
          <Box x={194} y={60} w={164} h={36} title="Persistent Memory" />
          <Box x={194} y={104} w={164} h={36} title="Browser & Terminal" />
          <Box x={194} y={148} w={164} h={46} title="Routines Engine" sub="Jalan saat laptop mati" />
          <HArrow x1={374} x2={412} y={121} accent />
          <Box x={412} y={70} w={104} h={102} tag="GUARDRAIL" title="Cek Risiko" sub="Ask before act" accent />
          <HArrow x1={516} x2={546} y={121} />
          <Box x={546} y={70} w={76} h={102} tag="AKSI" title="Draft" sub="Aman" />
        </>
      );

    case "daily-research-loop":
      return (
        <>
          <Box x={20} y={78} w={106} h={84} tag="01" title="Rumuskan" sub="Pertanyaan" />
          <HArrow x1={126} x2={150} y={120} />
          <Box x={150} y={78} w={112} h={84} tag="02" title="Sumber Primer" sub="Deep Research" accent />
          <HArrow x1={262} x2={286} y={120} />
          <Box x={286} y={78} w={106} h={84} tag="03" title="Ekstrak" sub="Fakta + sitasi" />
          <HArrow x1={392} x2={416} y={120} />
          <Box x={416} y={78} w={98} h={84} tag="04" title="Cek Silang" sub="Audit klaim" accent />
          <HArrow x1={514} x2={536} y={120} />
          <Box x={536} y={78} w={86} h={84} tag="05" title="Siap Pakai" sub="Ringkasan" />
          <path d="M 465 162 V 196 H 206 V 168" fill="none" stroke={MUTED} strokeWidth={1.25} strokeDasharray="4 3" />
          <polygon points="206,162 202.5,168 209.5,168" fill={MUTED} />
          <text x={335} y={212} textAnchor="middle" fontFamily={MONO} fontSize={9.5} fill={MUTED}>
            Jika sumber lemah atau bertentangan, ulangi penelusuran
          </text>
        </>
      );

    case "genai-video-pipeline":
      return (
        <>
          <Box x={18} y={66} w={108} h={92} tag="STEP 01" title="Script &" sub="Shot List" />
          <HArrow x1={126} x2={148} y={112} />
          <Box x={148} y={66} w={110} h={92} tag="STEP 02" title="Reference" sub="Sheet visual" accent />
          <HArrow x1={258} x2={280} y={112} />
          <Box x={280} y={66} w={106} h={92} tag="STEP 03" title="Keyframe" sub="Lock gaya" />
          <HArrow x1={386} x2={408} y={112} />
          <Box x={408} y={66} w={106} h={92} tag="STEP 04" title="Img-to-Video" sub="Klip 3-5 dtk" accent />
          <HArrow x1={514} x2={534} y={112} />
          <Box x={534} y={66} w={88} h={92} tag="STEP 05" title="Audio &" sub="Final Cut" />
          <rect x={18} y={182} width={604} height={32} fill={SURFACE} stroke={HAIRLINE} strokeWidth={1} />
          <text x={320} y={202} textAnchor="middle" fontFamily={MONO} fontSize={10} fill={MUTED}>
            Kunci karakter, pencahayaan, dan rasio aspek sejak Step 02 agar video konsisten
          </text>
        </>
      );

    case "workflow-automation-flow":
      return (
        <>
          <Box x={20} y={40} w={108} h={72} tag="TRIGGER" title="Input Masuk" sub="Form / webhook" />
          <HArrow x1={128} x2={156} y={76} />
          <Box x={156} y={40} w={108} h={72} tag="VALIDASI" title="Cek Format" sub="Tolak data cacat" />
          <HArrow x1={264} x2={292} y={76} />
          <Box x={292} y={40} w={112} h={72} tag="AI STEP" title="Proses LLM" sub="Prompt terukur" accent />
          <HArrow x1={404} x2={432} y={76} accent />
          <Box x={432} y={40} w={100} h={72} tag="APPROVAL" title="Review" sub="Human gate" accent />
          <HArrow x1={532} x2={554} y={76} />
          <Box x={554} y={40} w={68} h={72} tag="DONE" title="Kirim" sub="Log" />
          <VArrow x={348} y1={112} y2={154} label="Gagal / timeout" />
          <Box x={228} y={154} w={240} h={58} tag="FALLBACK AMAN" title="Retry / Notifikasi Manual" sub="Jangan kirim output rusak otomatis" />
        </>
      );

    case "structured-json-tool":
      return (
        <>
          <Box x={20} y={46} w={132} h={64} tag="INPUT" title="Prompt + Data" sub="Teks tidak terstruktur" />
          <Box x={20} y={132} w={132} h={64} tag="KONTRAK" title="JSON Schema" sub="Tipe & enum wajib" accent />
          <HArrow x1={152} x2={198} y={118} />
          <Box x={198} y={74} w={128} h={88} tag="CONSTRAINED" title="Model LLM" sub="Structured Output" accent />
          <HArrow x1={326} x2={364} y={118} accent />
          <Box x={364} y={74} w={118} h={88} tag="VALID" title="JSON Pasti" sub="Tanpa teks liar" />
          <HArrow x1={482} x2={514} y={118} />
          <Box x={514} y={74} w={106} h={88} tag="EKSEKUSI" title="Tool / API" sub="Deterministik" />
        </>
      );

    case "rag-architecture":
      return (
        <>
          <Box x={18} y={32} w={106} h={68} tag="INDEX" title="Dokumen" sub="PDF, SOP, wiki" />
          <HArrow x1={124} x2={152} y={66} />
          <Box x={152} y={32} w={118} h={68} tag="PREP" title="Chunk + Embed" sub="Potongan bermakna" />
          <HArrow x1={270} x2={298} y={66} />
          <Box x={298} y={32} w={128} h={68} tag="STORE" title="Hybrid Index" sub="Vector + Keyword" accent />
          <Box x={18} y={142} w={124} h={68} tag="QUERY" title="Pertanyaan" sub="Input pengguna" />
          <HArrow x1={142} x2={298} y={176} />
          <VArrow x={362} y1={100} y2={142} accent />
          <Box x={298} y={142} w={128} h={68} tag="RETRIEVE" title="Rerank Top-K" sub="Ambil bukti kuat" accent />
          <HArrow x1={426} x2={466} y={176} accent />
          <Box x={466} y={92} w={154} h={118} tag="GROUNDED OUTPUT" title="Jawaban + Sitasi" sub="Rujuk pasal & halaman" accent />
        </>
      );

    case "mcp-a2a-acp-stack":
      return (
        <>
          <Box x={180} y={18} w={280} h={52} tag="INTI" title="AI Agent / Aplikasi Host" sub="Butuh alat, editor, dan kolaborasi" accent />
          <VArrow x={112} y1={70} y2={114} />
          <VArrow x={320} y1={70} y2={114} accent />
          <VArrow x={528} y1={70} y2={114} />
          <line x1={112} y1={70} x2={528} y2={70} stroke={INK} strokeWidth={1.25} />
          <Box x={20} y={114} w={184} h={104} tag="ACP · EDITOR <-> AGENT" title="Agent Client Protocol" sub="IDE/CLI ke Coding Agent" />
          <Box x={228} y={114} w={184} h={104} tag="MCP · AGENT <-> TOOLS" title="MCP + MCP Apps" sub="File, DB, API & UI chat" accent />
          <Box x={436} y={114} w={184} h={104} tag="A2A · AGENT <-> AGENT" title="Agent-to-Agent" sub="Delegasi lintas vendor" />
        </>
      );

    case "skills-progressive-disclosure":
      return (
        <>
          <Box x={24} y={24} w={172} h={192} tag="LEVEL 1 · SELALU MUAT" title="AGENTS.md" sub="Aturan singkat repo" />
          <HArrow x1={196} x2={232} y={120} />
          <Box x={232} y={24} w={176} h={192} tag="LEVEL 2 · INDEKS RINGAN" title="Daftar SKILL.md" sub="Nama + deskripsi trigger" accent />
          <HArrow x1={408} x2={444} y={120} accent label="Cocok" />
          <Box x={444} y={24} w={172} h={192} tag="LEVEL 3 · ON-DEMAND" title="Isi Skill Penuh" sub="Hemat context budget" accent />
        </>
      );

    case "spec-first-coding-loop":
      return (
        <>
          <Box x={18} y={64} w={106} h={84} tag="01" title="Tulis Spec" sub="Scope & kontrak" accent />
          <HArrow x1={124} x2={148} y={106} />
          <Box x={148} y={64} w={102} h={84} tag="02" title="Plan" sub="Daftar file" />
          <HArrow x1={250} x2={274} y={106} />
          <Box x={274} y={64} w={104} h={84} tag="03" title="Patch" sub="Edit minimal" />
          <HArrow x1={378} x2={402} y={106} />
          <Box x={402} y={64} w={106} h={84} tag="04" title="Review Diff" sub="Cek slop/bug" accent />
          <HArrow x1={508} x2={530} y={106} />
          <Box x={530} y={64} w={92} h={84} tag="05" title="Test" sub="Build & lint" />
          <path d="M 576 148 V 192 H 326 V 154" fill="none" stroke={ACCENT} strokeWidth={1.25} strokeDasharray="4 3" />
          <polygon points="326,148 322.5,154 329.5,154" fill={ACCENT} />
          <text x={451} y={208} textAnchor="middle" fontFamily={MONO} fontSize={9.5} fill={ACCENT}>
            Jika test atau diff gagal, perbaiki patch sebelum lanjut
          </text>
        </>
      );

    case "multi-agent-swarm":
      return (
        <>
          <Box x={20} y={76} w={128} h={88} tag="KOORDINATOR" title="Pecah Tugas" sub="Kontrak & batas file" accent />
          <path d="M 148 120 H 180 M 180 54 V 186" fill="none" stroke={INK} strokeWidth={1.25} />
          <HArrow x1={180} x2={212} y={54} />
          <HArrow x1={180} x2={212} y={120} />
          <HArrow x1={180} x2={212} y={186} />
          <Box x={212} y={24} w={164} h={56} tag="ISOLASI A" title="Worker A" sub="Hanya file folder A" />
          <Box x={212} y={92} w={164} h={56} tag="ISOLASI B" title="Worker B" sub="Hanya file folder B" />
          <Box x={212} y={160} w={164} h={56} tag="ISOLASI C" title="Worker C" sub="Hanya file folder C" />
          <path d="M 376 54 H 410 V 186 H 376 M 376 120 H 410" fill="none" stroke={INK} strokeWidth={1.25} />
          <HArrow x1={410} x2={444} y={120} accent />
          <Box x={444} y={64} w={174} h={112} tag="VERIFIER INDEPENDEN" title="Audit & Integrasi" sub="Cek konflik & build" accent />
        </>
      );

    case "eval-regression-loop":
      return (
        <>
          <Box x={18} y={56} w={116} h={88} tag="DATASET" title="Golden Set" sub="20-50 kasus nyata" accent />
          <HArrow x1={134} x2={166} y={100} />
          <Box x={166} y={56} w={116} h={88} tag="RUN" title="Uji Prompt" sub="Model / versi baru" />
          <HArrow x1={282} x2={314} y={100} />
          <Box x={314} y={56} w={132} h={88} tag="SCORING" title="Rubric & Judge" sub="Cek akurasi & format" accent />
          <HArrow x1={446} x2={478} y={100} />
          <Box x={478} y={56} w={142} h={88} tag="GATE" title="Bandingkan Skor" sub="Lulus -> rilis aman" />
          <path d="M 549 144 V 192 H 224 V 150" fill="none" stroke={ACCENT} strokeWidth={1.25} strokeDasharray="4 3" />
          <polygon points="224,144 220.5,150 227.5,150" fill={ACCENT} />
          <text x={386} y={208} textAnchor="middle" fontFamily={MONO} fontSize={9.5} fill={ACCENT}>
            Skor turun (regresi)? Inspeksi trace, perbaiki, uji ulang
          </text>
        </>
      );

    case "business-roi-matrix":
      return (
        <>
          <text x={44} y={124} textAnchor="middle" fontFamily={MONO} fontSize={9.5} fill={MUTED} transform="rotate(-90 44 124)">
            DAMPAK BISNIS
          </text>
          <text x={346} y={228} textAnchor="middle" fontFamily={MONO} fontSize={9.5} fill={MUTED}>
            RISIKO & KOMPLEKSITAS SETUP
          </text>
          <Box x={76} y={20} w={262} h={92} tag="PRIORITAS 1 · MULAI DI SINI" title="Quick Wins (Otomasi Dulu)" sub="Tugas berulang, dampak tinggi, risiko rendah" accent />
          <Box x={350} y={20} w={262} h={92} tag="PRIORITAS 2 · WAJIB HITL" title="Proyek Strategis + Approval" sub="Dampak besar, wajib review manusia" />
          <Box x={76} y={120} w={262} h={86} tag="OPSIONAL" title="Asisten Ringan" sub="Pakai template prompt, tanpa setup berat" fill={SURFACE} />
          <Box x={350} y={120} w={262} h={86} tag="TUNDA / HINDARI" title="Jangan Diotomasi Dulu" sub="Risiko tinggi, hasil tidak sepadan" fill={SURFACE} />
        </>
      );

    case "portfolio-case-study-flow":
      return (
        <>
          <Box x={18} y={66} w={106} h={92} tag="01" title="Masalah" sub="Bottleneck nyata" />
          <HArrow x1={124} x2={146} y={112} />
          <Box x={146} y={66} w={106} h={92} tag="02" title="Baseline" sub="Waktu & error lama" />
          <HArrow x1={252} x2={274} y={112} />
          <Box x={274} y={66} w={112} h={92} tag="03" title="Sistem AI" sub="Arsitektur & batas" accent />
          <HArrow x1={386} x2={408} y={112} />
          <Box x={408} y={66} w={104} h={92} tag="04" title="Bukti Uji" sub="Before vs after" accent />
          <HArrow x1={512} x2={534} y={112} />
          <Box x={534} y={66} w={88} h={92} tag="05" title="Demo" sub="Bisa dites" />
          <rect x={18} y={182} width={604} height={32} fill={SURFACE} stroke={HAIRLINE} strokeWidth={1} />
          <text x={320} y={202} textAnchor="middle" fontFamily={MONO} fontSize={10} fill={MUTED}>
            Bukti kerja terukur selalu lebih dipercaya daripada daftar nama tool
          </text>
        </>
      );
  }
}

export function LessonDiagram({ id, caption }: LessonDiagramProps) {
  const title = DIAGRAM_TITLES[id];

  return (
    <figure className="my-6 border border-hairline bg-surface">
      <div className="flex items-center justify-between gap-2 border-b border-hairline px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.05em] text-ink-muted">
        <span>DIAGRAM · {title}</span>
        <span>STATIC</span>
      </div>

      <div className="bg-paper p-3 sm:p-4">
        <svg
          viewBox="0 0 640 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={caption ? `${title}: ${caption}` : title}
          className="block h-auto w-full"
        >
          {renderDiagramContent(id)}
        </svg>
      </div>

      {caption && (
        <figcaption className="border-t border-hairline bg-surface px-3.5 py-2.5 font-mono text-[12px] leading-[1.5] text-ink-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
