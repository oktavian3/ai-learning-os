import type {
  SkillArea,
  SkillCheckProfile,
  SkillCheckQuestion,
} from "./types";

export const skillAreaLabels: Record<
  SkillArea,
  { label: string; description: string }
> = {
  fondasi: {
    label: "Fondasi AI",
    description:
      "Pemahaman cara kerja LLM, batasan context window, privasi data, dan kebiasaan verifikasi fakta anti-halusinasi.",
  },
  context: {
    label: "Context & GenAI",
    description:
      "Merancang prompt terstruktur, menjaga suara tulisan tetap natural, serta mengarahkan aset visual/audio GenAI agar konsisten.",
  },
  coding: {
    label: "Coding & Agent",
    description:
      "Structured JSON outputs, RAG dengan sitasi, MCP, AGENTS.md/SKILL.md, agentic coding, dan evaluasi sistem berbasis kasus uji.",
  },
  bisnis: {
    label: "Bisnis & Workflow",
    description:
      "Memetakan bottleneck operasional, membangun automasi dengan fallback dan human approval, serta mendokumentasikan ROI nyata.",
  },
};

export const skillCheckQuestions: SkillCheckQuestion[] = [
  // === Area 1: Fondasi AI (2 questions) ===
  {
    id: "q1-verifikasi-fakta",
    area: "fondasi",
    prompt:
      "AI memberi ringkasan laporan lengkap dengan 4 angka statistik dan nama regulasi yang terdengar sangat meyakinkan. Apa kebiasaanmu?",
    scenario: "Verifikasi Fakta & Anti-Halusinasi",
    options: [
      {
        label:
          "Langsung pakai karena jawabannya rapi, terstruktur, dan terdengar masuk akal.",
        score: 0,
      },
      {
        label:
          "Membaca ulang sekilas lalu mengubah sedikit kalimatnya jika ada yang terasa aneh.",
        score: 1,
      },
      {
        label:
          "Mengecek manual angka dan regulasi penting di sumber resmi sebelum draf dikirim.",
        score: 2,
      },
      {
        label:
          "Sejak awal mengunci sumber primer di konteks, meminta kutipan verbatim, dan memecah klaim atomik untuk diverifikasi.",
        score: 3,
      },
    ],
  },
  {
    id: "q2-batas-model-privasi",
    area: "fondasi",
    prompt:
      "Kamu harus mengolah dokumen berisi data pribadi/keuangan (misalnya rekap gaji, KTP/NIK, atau kontrak rahasia) dan catatan rapat panjang yang sudah puluhan giliran chat.",
    scenario: "Privasi Akun, Local LLM & Context Window",
    options: [
      {
        label:
          "Menempelkan seluruh file apa adanya di akun chat gratis tanpa mengecek pengaturan training data opt-out.",
        score: 0,
      },
      {
        label:
          "Menghapus beberapa kolom rahasia, tapi tetap memakai satu thread panjang meski model mulai lupa instruksi awal.",
        score: 1,
      },
      {
        label:
          "Mematikan training opt-out akun, menyamarkan data sensitif (PII) sebelum upload, dan membuka sesi baru saat konteks memanjang.",
        score: 2,
      },
      {
        label:
          "Mengelompokkan dokumen berdasarkan tingkat rahasia (pakai Local LLM offline seperti Ollama/LM Studio untuk data sensitif) dan rutin melakukan session compaction saat konteks menebal.",
        score: 3,
      },
    ],
  },

  // === Area 2: Context & GenAI (3 questions) ===
  {
    id: "q3-struktur-prompt",
    area: "context",
    prompt:
      "Bagaimana caramu meminta AI mengerjakan tugas rutin mingguan (misalnya merapikan catatan rapat atau menyusun proposal)?",
    scenario: "Struktur Prompt & Context Engineering",
    options: [
      {
        label:
          "Mengetik 1–2 kalimat spontan setiap kali butuh, lalu bolak-balik merevisi kalau hasilnya melenceng.",
        score: 0,
      },
      {
        label:
          "Memberi peran dan beberapa poin instruksi, tapi format output dan larangannya sering terlewat.",
        score: 1,
      },
      {
        label:
          "Menyimpan template prompt reusable yang memuat konteks, format output persis, dan aturan untuk data yang kosong.",
        score: 2,
      },
      {
        label:
          "Merancang blok konteks terpisah (<context>, <task>, <rules>), menyertakan contoh output ideal, dan mengujinya pada beberapa input nyata.",
        score: 3,
      },
    ],
  },
  {
    id: "q4-riset-dan-suara",
    area: "context",
    prompt:
      "Saat memakai AI (atau mode Deep Research) untuk meriset topik baru, membandingkan kompetitor, atau membuat konten bahasa Indonesia, bagaimana hasil akhirnya?",
    scenario: "Deep Research Bersumber & Anti-Slop Copy",
    options: [
      {
        label:
          "Sering terasa kaku, penuh kalimat pembuka klise khas AI, dan tautan/fakta kompetitornya jarang dicek ulang.",
        score: 0,
      },
      {
        label:
          "Lumayan terbantu untuk kerangka awal, tapi saya masih harus menulis ulang hampir semua paragraf agar enak dibaca.",
        score: 1,
      },
      {
        label:
          "Saya memakai mode Deep Research dengan batasan tahun/wilayah, mengecek 2–3 sumber primer, dan melarang frasa klise di draf.",
        score: 2,
      },
      {
        label:
          "Saya memasok sumber primer atau framing Deep Research anti-bias, melampirkan voice sample, dan menurunkan satu riset tervalidasi ke beberapa kanal dengan sudut berbeda.",
        score: 3,
      },
    ],
  },
  {
    id: "q5-genai-kreatif",
    area: "context",
    prompt:
      "Kamu perlu menyiapkan 4 visual kampanye atau 1 skrip video pendek 60 detik memakai tool GenAI gambar/video/audio.",
    scenario: "Konsistensi Aset GenAI Kreatif",
    options: [
      {
        label:
          "Belum pernah mencoba atau hanya mengetik deskripsi singkat sampai kebetulan muncul gambar yang bagus.",
        score: 0,
      },
      {
        label:
          "Bisa menghasilkan gambar satuan yang menarik, tapi warna, pencahayaan, dan gaya antar gambar masih berubah-ubah.",
        score: 1,
      },
      {
        label:
          "Memakai struktur prompt konsisten (subjek, komposisi, pencahayaan, negative constraint) dan mengecek durasi skrip sebelum produksi.",
        score: 2,
      },
      {
        label:
          "Mengunci Visual Style Bible + reference image, memisahkan ruang teks untuk layout Figma/Canva, dan mengaudit lisensi hak cipta sebelum tayang komersial.",
        score: 3,
      },
    ],
  },

  // === Area 3: Coding & Agent (3 questions) ===
  {
    id: "q6-structured-json-api",
    area: "coding",
    prompt:
      "Output AI perlu masuk ke Google Sheets, database, atau aplikasi lain (misalnya klasifikasi tiket support atau ekstraksi invoice).",
    scenario: "Structured Outputs & Kontrak Data",
    options: [
      {
        label:
          "Masih menyalin teks jawaban AI satu per satu secara manual ke spreadsheet.",
        score: 0,
      },
      {
        label:
          "Meminta AI menjawab dalam bentuk tabel atau JSON di chat, tapi kadang gagal diparse karena ada teks tambahan.",
        score: 1,
      },
      {
        label:
          "Menentukan skema JSON ketat dengan enum tertutup lalu memvalidasi responsnya sebelum masuk ke sistem hilir.",
        score: 2,
      },
      {
        label:
          "Menggunakan Structured Outputs / tool calling dengan validasi skema (Zod/Pydantic), retry policy, dan jalur fallback saat field wajib gagal.",
        score: 3,
      },
    ],
  },
  {
    id: "q7-rag-mcp-skills",
    area: "coding",
    prompt:
      "Bagaimana caramu membuat AI memahami dokumen internal tim, repositori kode, atau terhubung ke tool eksternal seperti GitHub, Notion, dan editor?",
    scenario: "RAG, Protokol Agent (MCP/A2A/ACP) & Skills",
    options: [
      {
        label:
          "Selalu copy-paste isi dokumen atau kode yang relevan berulang kali setiap membuka percakapan baru.",
        score: 0,
      },
      {
        label:
          "Mengunggah beberapa PDF ke fitur Projects/Memory, tapi belum mengatur metadata, aturan sitasi, atau uji pertanyaan di luar dokumen.",
        score: 1,
      },
      {
        label:
          "Menyusun dokumen terstruktur (RAG dengan aturan sitasi) atau menaruh `AGENTS.md` / aturan proyek agar konteks tetap konsisten.",
        score: 2,
      },
      {
        label:
          "Merancang pipeline RAG bermetadata + eval retrieval, memisahkan `AGENTS.md` & `SKILL.md`, dan menghubungkan protokol terbuka (MCP/MCP Apps, A2A, ACP) dengan izin least-privilege + approval gate.",
        score: 3,
      },
    ],
  },
  {
    id: "q8-agentic-qa-eval",
    area: "coding",
    prompt:
      "Sebelum merilis kode buatan coding agent atau mengubah system prompt chatbot produksi, bagaimana cara kamu mengujinya?",
    scenario: "Agentic Coding, QA & Eval",
    options: [
      {
        label:
          "Mencoba 1–2 pertanyaan atau melihat tampilannya sekilas; jika kelihatan jalan, langsung dipakai.",
        score: 0,
      },
      {
        label:
          "Mengetes manual beberapa skenario yang terpikir di kepala lalu membetulkan jika ada error mencolok.",
        score: 1,
      },
      {
        label:
          "Menulis spec singkat sebelum agent mengedit file, mengecek `git diff`, dan menjalankan typecheck/test lokal.",
        score: 2,
      },
      {
        label:
          "Menerapkan spec-first & test-first diff review, QA browser multi-viewport, serta set evaluasi 20+ kasus uji (termasuk edge case & prompt injection) dengan LLM-as-a-Judge.",
        score: 3,
      },
    ],
  },

  // === Area 4: Bisnis & Workflow (2 questions) ===
  {
    id: "q9-workflow-automasi",
    area: "bisnis",
    prompt:
      "Ketika ingin menjalankan tugas rutin di latar belakang (seperti Morning Brief, inbox triage, atau event trigger lewat Always-On Cloud Agent seperti Claude Duet, OpenAI dots, Meta Muse, atau Grok Bot), bagaimana kamu mengatur batas amannya?",
    scenario: "Always-On Agent, Routines & Approval Gate",
    options: [
      {
        label:
          "Belum pernah membuat workflow berulang atau always-on routine; semua masih dilakukan manual lewat chat satu per satu.",
        score: 0,
      },
      {
        label:
          "Membagikan prompt di grup chat/Notion, tapi belum ada jadwal, contoh input, checklist cek kualitas, atau langkah kalau hasilnya gagal.",
        score: 1,
      },
      {
        label:
          "Mendokumentasikan input, langkah kerja, dan checklist verifikasi, atau memakai scheduled brief dengan izin baca/draf saja.",
        score: 2,
      },
      {
        label:
          "Merancang Routine/automasi dengan matriks izin Read/Draft/Act, batas eksekusi harian, jalur fallback, dan gerbang persetujuan manusia wajib sebelum kirim pesan, bayar, atau hapus data.",
        score: 3,
      },
    ],
  },
  {
    id: "q10-roi-portfolio",
    area: "bisnis",
    prompt:
      "Bagaimana caramu memilih proses bisnis yang layak memakai AI sekaligus membuktikan hasilnya ke atasan, klien, atau rekruter?",
    scenario: "Audit Bottleneck, ROI & Case Study",
    options: [
      {
        label:
          "Biasanya mulai dari mencoba tool AI yang sedang viral dulu, lalu baru mencari-cari bisa dipakai untuk apa.",
        score: 0,
      },
      {
        label:
          "Sudah bisa memakai AI untuk beberapa pekerjaan nyata, tapi belum pernah mencatat baseline waktu atau mendokumentasikan hasilnya.",
        score: 1,
      },
      {
        label:
          "Memilih tugas berulang dengan volume jelas, mencatat perbandingan sebelum-sesudah, dan menuliskan ringkasan proyeknya.",
        score: 2,
      },
      {
        label:
          "Melakukan audit bottleneck berbasis jam kerja & risiko privasi (termasuk menolak AI bila cukup pakai SOP), menjalankan pilot ber-kill criteria, dan menyajikan case study berbasis bukti.",
        score: 3,
      },
    ],
  },
];

export const skillCheckProfiles: SkillCheckProfile[] = [
  {
    id: "pemula-nol",
    title: "Pemula Nol",
    minScore: 0,
    maxScore: 8,
    summary:
      "Kamu berada di titik awal yang justru paling enak dibangun: belum terbebani kebiasaan rumit. Fokus terbesarmu sekarang adalah memahami peta ekosistem AI 2026, menjaga privasi akun, berhenti tertipu halusinasi/deepfake, dan membangun pola prompt terstruktur untuk kerja harian.",
    recommendedModuleSlugs: [
      "mulai-dari-nol",
      "fondasi-llm",
      "context-engineering",
      "kerja-harian-riset",
    ],
    recommendedWorkflowSlugs: [
      "deep-research-pemula-factcheck",
      "cek-fakta-dan-verifikasi-output-ai",
      "catatan-rapat-ke-action-items",
    ],
    nextAction:
      "Mulai dari Modul 1 (Mulai dari Nol) untuk memahami peta tools dan privasi akun, lalu langsung tes workflow 'Riset Mendalam Deep Research + Cek Sumber Primer' hari ini.",
  },
  {
    id: "pengguna-harian",
    title: "Pengguna Harian",
    minScore: 9,
    maxScore: 16,
    summary:
      "Kamu sudah rutin memakai AI untuk membantu pekerjaan, tetapi hasilnya masih sering bergantung pada percobaan bolak-balik. Langkah loncatanmu adalah mengubah kebiasaan chat ad-hoc menjadi sistem riset bersumber, Morning Brief aman lewat always-on agent, aset kreatif konsisten, dan workflow berulang.",
    recommendedModuleSlugs: [
      "always-on-agents",
      "context-engineering",
      "kerja-harian-riset",
      "genai-visual-audio",
      "tools-workflow-automation",
    ],
    recommendedWorkflowSlugs: [
      "always-on-morning-brief-triage",
      "riset-kompetitor-bersumber",
      "repurpose-riset-ke-tiga-kanal",
      "brief-dan-konsistensi-visual-genai",
    ],
    nextAction:
      "Kunci 1 rutinitas harian yang paling menyita waktu, lalu praktikkan modul Always-On Agents & Context Engineering lewat workflow 'Setup Morning Brief & Inbox Triage Aman'.",
  },
  {
    id: "builder-operator",
    title: "Builder & Operator",
    minScore: 17,
    maxScore: 23,
    summary:
      "Kamu sudah melampaui tahap chat biasa dan siap membangun sistem AI yang bisa dipakai tim atau klien. Prioritasmu sekarang adalah disiplin teknis dan keamanan: Routine berbasis event dengan approval gate, pemrosesan dokumen sensitif offline (Local LLM), skema JSON ketat, RAG bersitasi, dan audit ROI bisnis.",
    recommendedModuleSlugs: [
      "always-on-agents",
      "structured-outputs-tools",
      "rag-knowledge-base",
      "agent-skills-instructions",
      "ai-untuk-bisnis",
    ],
    recommendedWorkflowSlugs: [
      "event-triggered-routine-guardrail",
      "local-ai-offline-dokumen-sensitif",
      "triage-support-ticket-structured-json",
      "knowledge-base-tim-rag-citation",
    ],
    nextAction:
      "Bangun satu sistem kecil berbasis kontrak izin dan data (Event-Triggered Routine + Guardrail, Triage Ticket JSON, atau RAG Knowledge Base tim) lalu ukur akurasinya pada minimal 8 kasus uji nyata.",
  },
  {
    id: "ai-engineer-orchestrator",
    title: "AI Engineer & Orchestrator",
    minScore: 24,
    maxScore: 30,
    summary:
      "Fondasi, konteks, dan praktik workflow-mu sudah matang. Fokus level ini bukan lagi menambah lebih banyak tools, melainkan keandalan produksi: protokol terbuka MCP/A2A/ACP yang aman, agentic coding berbasis spec & diff review, browser QA, evaluasi otomatis (LLM-as-a-Judge), dan dokumentasi case study berstandar industri.",
    recommendedModuleSlugs: [
      "mcp-protocol",
      "agentic-coding",
      "multi-agent-browser",
      "eval-production-safety",
      "portfolio-case-study",
    ],
    recommendedWorkflowSlugs: [
      "spec-first-fitur-dan-bugfix-teruji",
      "mcp-github-notion-issue-triage",
      "qa-ui-responsive-browser-agent",
      "eval-chatbot-20-kasus-uji",
      "dokumentasi-portfolio-case-study",
    ],
    nextAction:
      "Pasang set evaluasi 20 kasus uji pada satu proyek AI aktifmu dan dokumentasikan hasilnya menjadi Portfolio Case Study berbasis metrik sebelum/sesudah.",
  },
];
