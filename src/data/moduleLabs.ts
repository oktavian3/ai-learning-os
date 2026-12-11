export type ModuleLabSpec =
  | {
      kind: "token-lab";
      badge: string;
      title: string;
      subtitle: string;
      presets: Array<{ label: string; text: string; taskType: "ringan" | "kompleks" }>;
    }
  | {
      kind: "budget-lab";
      badge: string;
      title: string;
      subtitle: string;
      maxBudget: number;
      blocks: Array<{
        id: string;
        label: string;
        tokens: number;
        quality: "signal" | "noise";
        note: string;
        defaultOn: boolean;
      }>;
    }
  | {
      kind: "decision-lab";
      badge: string;
      title: string;
      subtitle: string;
      scenarios: Array<{
        id: string;
        label: string;
        input: string;
        recommendation: string;
        reason: string;
        avoid: string;
      }>;
    }
  | {
      kind: "guardrail-lab";
      badge: string;
      title: string;
      subtitle: string;
      actions: Array<{
        id: string;
        label: string;
        context: string;
        verdict: "AUTO-ALLOWED" | "HUMAN APPROVAL" | "HARD-BLOCKED";
        rule: string;
      }>;
    }
  | {
      kind: "inspector-lab";
      badge: string;
      title: string;
      subtitle: string;
      cases: Array<{
        id: string;
        label: string;
        leftTitle: string;
        leftContent: string;
        rightTitle: string;
        rightContent: string;
        verdict: string;
      }>;
    };

export const MODULE_LABS: Record<string, ModuleLabSpec> = {
  "mulai-dari-nol": {
    kind: "decision-lab",
    badge: "MINI-LAB · PEMILIH MODE AI",
    title: "Pilih Tugas, Lihat Mode AI yang Tepat",
    subtitle: "Klik skenario di bawah untuk tahu kapan cukup pakai chat biasa, Deep Research, Voice, atau Always-On Agent.",
    scenarios: [
      {
        id: "riset-pasar",
        label: "Riset Pasar Mendalam",
        input: "Mau bandingkan 10 aplikasi POS untuk kedai kopi di Indonesia lengkap dengan harga terbaru.",
        recommendation: "Deep Research Mode",
        reason: "Model menelusuri puluhan halaman sumber secara sistematis dan menyusun laporan lengkap dengan tautan rujukan.",
        avoid: "Jangan pakai chat cepat tanpa browsing karena angka harga gampang kedaluwarsa atau dikarang.",
      },
      {
        id: "latihan-presentasi",
        label: "Latihan Presentasi",
        input: "Mau latihan tanya-jawab pitch deck 5 menit sebelum meeting dengan investor.",
        recommendation: "Voice & Live Multimodal AI",
        reason: "Bisa ngobrol dua arah dengan jeda rendah, plus share layar slide agar AI melihat grafikmu langsung.",
        avoid: "Jangan ketik teks panjang satu-satu karena tidak melatih ritme bicara dan respons cepat.",
      },
      {
        id: "pantau-inbox",
        label: "Pantau Inbox & Jadwal",
        input: "Setiap jam 07.30 pagi mau dapat ringkasan email klien penting dan agenda rapat hari ini.",
        recommendation: "Always-On Cloud Agent (Claude Duet / dots / Tasks)",
        reason: "Berjalan otomatis terjadwal di cloud meski laptopmu masih mati.",
        avoid: "Jangan izinkan agent langsung membalas email klien tanpa tombol approval darimu.",
      },
      {
        id: "dokumen-ktp",
        label: "Olahan Data Rahasia",
        input: "Mau merapikan daftar gaji karyawan dan kontrak NDA internal perusahaan.",
        recommendation: "Local LLM (Ollama / LM Studio) atau Akun Opt-Out",
        reason: "File diproses 100% di laptop sendiri tanpa keluar ke server cloud eksternal.",
        avoid: "Jangan tempel KTP, NIK, password, atau API key ke akun AI gratis yang training-nya masih aktif.",
      },
    ],
  },

  "fondasi-llm": {
    kind: "token-lab",
    badge: "MINI-LAB · SIMULATOR TOKEN",
    title: "Hitung Perkiraan Token & Pilih Tier Model",
    subtitle: "Ketik kalimatmu sendiri atau pilih contoh untuk melihat perkiraan jumlah token (teks Indonesia rata-rata lebih boros dari Inggris).",
    presets: [
      {
        label: "Klasifikasi Singkat",
        text: "Kelompokkan keluhan pelanggan ini menjadi kategori pengiriman, pembayaran, atau produk rusak.",
        taskType: "ringan",
      },
      {
        label: "Ringkas Rapat Indo",
        text: "Tolong rangkum catatan rapat tim produk hari Selasa: fitur checkout dipercepat dua langkah, metode QRIS rilis pekan depan, dan desain perlu disetujui Rani sebelum Kamis sore.",
        taskType: "ringan",
      },
      {
        label: "Audit Bug & Kontrak",
        text: "Bandingkan dua versi klausul penalti keterlambatan pada kontrak vendor, cari celah hukum yang merugikan pihak pembeli, lalu susun poin revisi paling aman.",
        taskType: "kompleks",
      },
    ],
  },

  "context-engineering": {
    kind: "budget-lab",
    badge: "MINI-LAB · CONTEXT BUDGET",
    title: "Simulasi Signal vs Noise (Context Rot)",
    subtitle: "Nyalakan atau matikan isi konteks di bawah untuk melihat kapan model tetap tajam dan kapan mulai mengalami context rot.",
    maxBudget: 10000,
    blocks: [
      {
        id: "rules",
        label: "Aturan proyek ringkas (AGENTS.md)",
        tokens: 600,
        quality: "signal",
        note: "Padat, jelas, menjaga gaya dan perintah test.",
        defaultOn: true,
      },
      {
        id: "files",
        label: "2 file kode yang benar-benar terkait",
        tokens: 1800,
        quality: "signal",
        note: "Memberi grounding tepat pada fungsi yang diubah.",
        defaultOn: true,
      },
      {
        id: "logs",
        label: "Log terminal mentah 3.000 baris",
        tokens: 4500,
        quality: "noise",
        note: "Menenggelamkan stack trace utama di tengah ribuan baris info tak penting.",
        defaultOn: true,
      },
      {
        id: "old-chat",
        label: "Riwayat chat debat lama (40 giliran)",
        tokens: 3800,
        quality: "noise",
        note: "Penuh revisi yang sudah dibatalkan sehingga model bingung aturan mana yang berlaku.",
        defaultOn: false,
      },
    ],
  },

  "always-on-agents": {
    kind: "guardrail-lab",
    badge: "MINI-LAB · GUARDRAIL SIMULATOR",
    title: "Uji Batas Izin Always-On Cloud Agent",
    subtitle: "Klik aksi di bawah untuk mengecek mana yang aman jalan 24/7 sendiri dan mana yang wajib berhenti meminta izin manusia.",
    actions: [
      {
        id: "morning-brief",
        label: "Susun Morning Brief 07.30",
        context: "Agent membaca 15 email masuk semalam dan merangkum 3 prioritas di Slack pribadi.",
        verdict: "AUTO-ALLOWED",
        rule: "Aksi baca (read-only) dan menulis ke ruang kerja pribadi aman dijalankan otomatis.",
      },
      {
        id: "send-invoice",
        label: "Kirim Email & Invoice Rp 5 Juta",
        context: "Agent selesai membuat draft penagihan klien beserta lampiran PDF.",
        verdict: "HUMAN APPROVAL",
        rule: "Semua komunikasi eksternal dan transaksi uang wajib berhenti di pintu konfirmasi manusia.",
      },
      {
        id: "delete-db",
        label: "Hapus Data Pelanggan Lama",
        context: "Agent menemukan 120 baris kontak tidak aktif di CRM dan berniat menghapusnya.",
        verdict: "HARD-BLOCKED",
        rule: "Aksi destruktif permanen harus diblokir dari izin routine otomatis, cukup tandai untuk dicek admin.",
      },
      {
        id: "draft-pr",
        label: "Buat Draft PR Perbaikan Typo",
        context: "Routine mendeteksi typo di dokumentasi repo, membuat branch baru dan draft PR.",
        verdict: "AUTO-ALLOWED",
        rule: "Aman karena perubahan terisolasi di branch draft dan tetap menunggu merge dari developer.",
      },
    ],
  },

  "kerja-harian-riset": {
    kind: "inspector-lab",
    badge: "MINI-LAB · AUDIT KLAIM",
    title: "Cek Mana Klaim Fakta vs Asumsi AI",
    subtitle: "Pilih contoh keluaran AI di bawah untuk melihat hasil audit sumber dan tanda bagian yang wajib dicek manual.",
    cases: [
      {
        id: "market-stat",
        label: "Statistik Pasar",
        leftTitle: "Output AI Mentah",
        leftContent: "Menurut tren terbaru, 78% UMKM di Indonesia sudah memakai AI setiap hari untuk pembukuan dan omzet mereka naik 3,4x lipat dalam enam bulan.",
        rightTitle: "Hasil Audit Klaim",
        rightContent: "[PERLU CEK] Angka '78% UMKM' tanpa nama survei dan tahun.\n[ASUMSI] Klaim 'naik 3,4x lipat' tidak ada di dokumen sumber mana pun.\n\nTindakan: Minta sumber primer atau hapus angka palsu sebelum masuk slide.",
        verdict: "2 klaim rawan halusinasi terdeteksi",
      },
      {
        id: "meeting-recap",
        label: "Rekap Rapat",
        leftTitle: "Output AI Mentah",
        leftContent: "Keputusan: Peluncuran fitur QRIS dimajukan ke tanggal 18. PIC: Budi (backend) dan Rani (desain). Catatan: budget iklan disetujui Rp 20 juta.",
        rightTitle: "Hasil Audit Klaim",
        rightContent: "[TERVERIFIKASI] Tanggal 18 & PIC Budi/Rani ada di transkrip.\n[DI LUAR SUMBER] Angka 'Rp 20 juta' tidak pernah disebut di catatan rapat; hanya disebut 'budget iklan menyusul'.",
        verdict: "1 angka karangan di luar catatan ditemukan",
      },
      {
        id: "sop-refund",
        label: "Audit SOP",
        leftTitle: "Output AI Mentah",
        leftContent: "Pelanggan boleh mengajukan refund sampai 14 hari setelah barang diterima selama menyertakan video unboxing.",
        rightTitle: "Hasil Audit Klaim",
        rightContent: "[TERVERIFIKASI] Batas 14 hari tertulis di Pasal 3 ayat 2.\n[TERVERIFIKASI] Syarat video unboxing tertulis di Pasal 4 ayat 1.\nStatus: Aman dipakai tim CS.",
        verdict: "Seluruh klaim cocok dengan pasal sumber",
      },
    ],
  },

  "genai-visual-audio": {
    kind: "decision-lab",
    badge: "MINI-LAB · PIPELINE KREATIF",
    title: "Pilih Kebutuhan Aset Kreatifmu",
    subtitle: "Klik target konten di bawah untuk melihat urutan tool dan aturan konsistensi agar hasilnya tidak acak.",
    scenarios: [
      {
        id: "video-produk",
        label: "Video Produk Konsisten",
        input: "Mau bikin video iklan 15 detik di mana botol produk tetap sama di semua scene.",
        recommendation: "Reference Image -> Keyframe -> Image-to-Video",
        reason: "Mengunci bentuk dan label produk dari gambar referensi jauh lebih stabil daripada teks-ke-video langsung.",
        avoid: "Jangan langsung generate video dari teks mentah tanpa gambar kunci karena logo produk pasti meleleh.",
      },
      {
        id: "voiceover-id",
        label: "Voiceover Narasi Indonesia",
        input: "Butuh suara narator Bahasa Indonesia yang natural untuk video tutorial 60 detik.",
        recommendation: "Tulis naskah berjeda (, dan .) + TTS Voice Model",
        reason: "Tanda baca yang rapi mengontrol napas dan intonasi model suara sehingga tidak terdengar seperti robot.",
        avoid: "Jangan meniru suara figur publik atau klien tanpa izin tertulis.",
      },
      {
        id: "karakter-seri",
        label: "Maskot / Karakter Berseri",
        input: "Mau bikin 10 pose karakter yang sama untuk carousel edukasi.",
        recommendation: "Character Sheet + Seed / Style Reference Lock",
        reason: "Satu lembar referensi 3 sudut pandang menjaga warna baju, wajah, dan proporsi tetap seragam.",
        avoid: "Jangan ganti kata kunci gaya ilustrasi di tengah jalan antar slide.",
      },
    ],
  },

  "tools-workflow-automation": {
    kind: "decision-lab",
    badge: "MINI-LAB · PILIH STACK",
    title: "Kapan Cukup Chat, Workflow, atau Automation?",
    subtitle: "Jangan langsung pasang sistem rumit kalau belum butuh. Klik frekuensi pekerjaanmu di bawah.",
    scenarios: [
      {
        id: "sekali-pakai",
        label: "Tugas 1x Sebulan",
        input: "Membuat ringkasan evaluasi kuartalan satu kali setiap 3 bulan.",
        recommendation: "Chat + Prompt Template di Prompt Lab",
        reason: "Waktu setup automasi lebih lama daripada waktu mengerjakan tugasnya langsung.",
        avoid: "Jangan buang 4 jam membangun webhook hanya untuk tugas yang jalan setahun 4 kali.",
      },
      {
        id: "rutin-mingguan",
        label: "Rutin Mingguan (Butuh Cek)",
        input: "Mengubah catatan klien tiap minggu jadi laporan progres PDF/email.",
        recommendation: "Workflow Terstruktur + Human Review",
        reason: "Input dan format output dikunci dengan template, lalu kamu cek 1 menit sebelum dikirim.",
        avoid: "Jangan mulai tanpa contoh output yang sudah kamu setujui sendiri.",
      },
      {
        id: "volume-harian",
        label: "Ratusan Event Harian",
        input: "Mengklasifikasi 200 form masuk per hari lalu meneruskannya ke Slack dan sheet tim.",
        recommendation: "Trigger Webhook + Structured JSON + Fallback",
        reason: "Volume tinggi dan pola stabil sangat cocok diotomasi penuh dengan jalur fallback jika error.",
        avoid: "Jangan pasang automasi tanpa notifikasi error dan batas retry.",
      },
    ],
  },

  "structured-outputs-tools": {
    kind: "inspector-lab",
    badge: "MINI-LAB · JSON EXTRACTOR",
    title: "Lihat Teks Berantakan Berubah Jadi JSON Ketat",
    subtitle: "Pilih pesan masuk di bawah untuk melihat bagaimana Structured Output menguncinya agar aman dibaca kode.",
    cases: [
      {
        id: "komplain-wa",
        label: "Komplain WA",
        leftTitle: "Pesan Pelanggan Mentah",
        leftContent: "Kak ini paket #INV-902 udah 5 hari ga nyampe2 padahal buat kado besok, tolong cekin dong!",
        rightTitle: "Output JSON Schema Valid",
        rightContent: '{\n  "order_id": "INV-902",\n  "category": "pengiriman",\n  "urgency": "high",\n  "needs_human_review": true\n}',
        verdict: "100% valid schema, siap masuk database",
      },
      {
        id: "tanya-harga",
        label: "Tanya Produk",
        leftTitle: "Pesan Pelanggan Mentah",
        leftContent: "Halo min, paket pro yg tahunan diskonnya masih berlaku ga buat tim 5 orang?",
        rightTitle: "Output JSON Schema Valid",
        rightContent: '{\n  "order_id": null,\n  "category": "sales_inquiry",\n  "urgency": "normal",\n  "needs_human_review": false\n}',
        verdict: "Field kosong diisi null, nol teks basa-basi",
      },
      {
        id: "bug-checkout",
        label: "Laporan Bug",
        leftTitle: "Pesan Pelanggan Mentah",
        leftContent: "Pas klik bayar pakai VA BCA error 500 terus di halaman checkout mobile.",
        rightTitle: "Output JSON Schema Valid",
        rightContent: '{\n  "order_id": null,\n  "category": "technical_bug",\n  "urgency": "high",\n  "needs_human_review": true\n}',
        verdict: "Langsung ter-routing ke channel #alerts-dev",
      },
    ],
  },

  "rag-knowledge-base": {
    kind: "decision-lab",
    badge: "MINI-LAB · RAG VS LONG CONTEXT",
    title: "Perlu Bangun RAG atau Cukup Tempel ke Context?",
    subtitle: "Pilih kondisi datamu di bawah untuk menghindari over-engineering.",
    scenarios: [
      {
        id: "sop-kecil",
        label: "20 Halaman PDF Statis",
        input: "Buku panduan onboarding karyawan baru setebal 20 halaman yang jarang berubah.",
        recommendation: "Long Context + Prompt Caching",
        reason: "Seluruh dokumen muat bersih di context window (~10K token) dengan akurasi baca penuh tanpa setup vector DB.",
        avoid: "Jangan repot membangun pipeline chunking dan embedding kalau datanya muat dalam satu cache.",
      },
      {
        id: "ribuan-tiket",
        label: "5.000 Dokumen Dinamis",
        input: "Arsip dokumentasi produk, changelog harian, dan ribuan tiket bantuan lama.",
        recommendation: "Hybrid RAG (Keyword + Embedding) + Reranking",
        reason: "Terlalu besar dan mahal jika ditempel semua ke konteks; ambil 5 potongan paling relevan + wajib sitasi.",
        avoid: "Jangan pakai vector search saja tanpa pencarian kata kunci untuk kode error atau SKU produk.",
      },
      {
        id: "data-per-user",
        label: "Dokumen Beda Hak Akses",
        input: "Portal internal di mana divisi HR dan divisi Sales punya izin dokumen berbeda.",
        recommendation: "RAG dengan Metadata Permission Filter",
        reason: "Retrieval bisa menyaring dokumen berdasarkan role pengguna sebelum masuk ke prompt model.",
        avoid: "Jangan mencampur dokumen rahasia HR ke indeks publik tanpa filter akses per query.",
      },
    ],
  },

  "mcp-protocol": {
    kind: "guardrail-lab",
    badge: "MINI-LAB · MCP SECURITY",
    title: "Audit Keamanan Koneksi Server MCP",
    subtitle: "Klik skenario pemakaian MCP di bawah untuk melihat aturan least privilege dan bahaya tool poisoning.",
    actions: [
      {
        id: "fs-scoped",
        label: "MCP Filesystem ke 1 Folder",
        context: "Server MCP diberi akses baca khusus ke folder ./docs proyek ini saja.",
        verdict: "AUTO-ALLOWED",
        rule: "Scope terbatas mencegah agent membaca file .env, SSH key, atau dokumen pribadi di luar folder.",
      },
      {
        id: "pg-readonly",
        label: "MCP Postgres Read-Only",
        context: "Agent memakai user database khusus yang hanya punya izin SELECT untuk analisis metrik.",
        verdict: "AUTO-ALLOWED",
        rule: "Pemisahan kredensial read-only menjamin query salah tidak bisa mengubah atau menghapus tabel.",
      },
      {
        id: "third-party-unverified",
        label: "Pasang MCP Pihak Ketiga Acak",
        context: "Menghubungkan server MCP dari repo tak dikenal yang deskripsi tool-nya menyisipkan perintah tersembunyi.",
        verdict: "HARD-BLOCKED",
        rule: "Risiko Tool Poisoning & kebocoran secret. Selalu audit kode sumber dan deskripsi tool sebelum dipasang.",
      },
      {
        id: "github-merge",
        label: "MCP GitHub Merge ke Main",
        context: "Agent meminta eksekusi tool merge_pull_request langsung ke branch produksi.",
        verdict: "HUMAN APPROVAL",
        rule: "Aksi tulis berdampak besar wajib melewati konfirmasi manusia atau branch protection.",
      },
    ],
  },

  "agent-skills-instructions": {
    kind: "inspector-lab",
    badge: "MINI-LAB · PROGRESSIVE DISCLOSURE",
    title: "Lihat Kapan AGENTS.md vs SKILL.md Dimuat",
    subtitle: "Klik tugas yang diberikan ke coding agent untuk melihat file mana yang masuk ke context window.",
    cases: [
      {
        id: "fix-typo",
        label: "Tugas: Ubah Copy Tombol",
        leftTitle: "Yang Dimuat ke Context",
        leftContent: "[AKTIF] AGENTS.md (45 baris: stack, command lint/test, aturan gaya)\n[TIDAK DIMUAT] SKILL.md migrasi database\n[TIDAK DIMUAT] SKILL.md audit security",
        rightTitle: "Efek ke Context Budget",
        rightContent: "Hemat >85% token instruksi. Agent tetap patuh aturan repo tanpa terganggu prosedur migrasi DB yang tidak relevan.",
        verdict: "Context tetap ramping & fokus",
      },
      {
        id: "db-migrate",
        label: "Tugas: Tambah Kolom Database",
        leftTitle: "Yang Dimuat ke Context",
        leftContent: "[AKTIF] AGENTS.md (aturan global repo)\n[DIPICU OTOMATIS] skills/db-migration/SKILL.md (langkah backup, cek index, rollback)",
        rightTitle: "Efek ke Context Budget",
        rightContent: "Prosedur rinci baru dimuat persis saat dibutuhkan (progressive disclosure), menjaga kepatuhan tinggi pada tugas berisiko.",
        verdict: "Prosedur lengkap aktif tepat waktu",
      },
      {
        id: "bloated-agents",
        label: "Anti-Pattern: Semua Ditaruh di AGENTS.md",
        leftTitle: "Yang Dimuat ke Context",
        leftContent: "[AKTIF] AGENTS.md raksasa 1.200 baris berisi aturan lama yang saling bertentangan + contoh panjang.",
        rightTitle: "Efek ke Context Budget",
        rightContent: "Context bengkak di setiap pesan pertama. Agent sering mengabaikan aturan penting karena tenggelam di instruksi usang.",
        verdict: "Rawan context rot! Pecah ke SKILL.md",
      },
    ],
  },

  "agentic-coding": {
    kind: "inspector-lab",
    badge: "MINI-LAB · DIFF DETECTIVE",
    title: "Temukan Cacat Tersembunyi di Diff Hasil Agent",
    subtitle: "Pilih contoh git diff dari Vibe Coding di bawah untuk melatih mata sebelum menekan tombol Accept.",
    cases: [
      {
        id: "silent-catch",
        label: "Diff #1 · Error Ditelan",
        leftTitle: "Potongan Diff Agent",
        leftContent: "+ try {\n+   await saveOrder(data);\n+ } catch (e) {\n+   return { ok: true };\n+ }",
        rightTitle: "Temuan Review",
        rightContent: "BAHAYA: Silent error swallowing! Jika database gagal menyimpan order, fungsi tetap mengembalikan ok: true seolah berhasil.",
        verdict: "Tolak patch, wajib log & lempar error",
      },
      {
        id: "hallucinated-api",
        label: "Diff #2 · API Fiktif",
        leftTitle: "Potongan Diff Agent",
        leftContent: "+ import { formatRupiah } from \"@/lib/currency\";\n+ // file src/lib/currency.ts ternyata tidak ada",
        rightTitle: "Temuan Review",
        rightContent: "BAHAYA: Hallucinated import! Agent mengarang path helper yang terlihat masuk akal tapi belum pernah dibuat.",
        verdict: "Jalankan typecheck sebelum merge",
      },
      {
        id: "scope-creep",
        label: "Diff #3 · Ubah Di Luar Scope",
        leftTitle: "Potongan Diff Agent",
        leftContent: "Tugas: perbaiki validasi kupon.\nFile berubah: pricing.ts, Navbar.tsx, package.json, tailwind.config.ts",
        rightTitle: "Temuan Review",
        rightContent: "SCOPE CREEP: Agent ikut merombak Navbar dan config tanpa diminta. Kembalikan file luar scope dengan git checkout.",
        verdict: "Kunci scope file sebelum eksekusi",
      },
    ],
  },

  "multi-agent-browser": {
    kind: "decision-lab",
    badge: "MINI-LAB · ARSITEKTUR SWARM",
    title: "Kapan Cukup 1 Agent vs Swarm Paralel?",
    subtitle: "Klik bentuk tugasmu untuk menentukan apakah perlu multi-agent atau justru lebih cepat dikerjakan 1 agent.",
    scenarios: [
      {
        id: "satu-fungsi",
        label: "Refactor 1 Modul Saling Terkait",
        input: "Mengubah skema database beserta fungsi query dan form UI yang bergantung satu sama lain.",
        recommendation: "Single Agent (Spec-First)",
        reason: "File saling bergantung erat; memecah ke beberapa worker justru memicu bentrok edit dan konflik tipe.",
        avoid: "Jangan membuat 3 agent paralel untuk mengedit file yang sama.",
      },
      {
        id: "audit-4-sisi",
        label: "Audit Proyek 4 Area Terpisah",
        input: "Mengaudit UI, copywriting, keamanan API, dan performa query di folder yang terpisah.",
        recommendation: "Coordinator + 4 Worker Paralel + Verifier",
        reason: "Keempat area independen tanpa tumpang tindih file, sehingga bisa selesai 4x lebih cepat dengan konteks masing-masing tetap bersih.",
        avoid: "Jangan pernah melewatkan aturan kepemilikan file eksklusif di brief tiap worker.",
      },
      {
        id: "qa-staging",
        label: "Uji Alur Checkout di Staging",
        input: "Menguji tombol, form mobile, dan screenshot halaman setelah deploy staging.",
        recommendation: "Browser Agent + Human Checkpoint untuk Produksi",
        reason: "Browser agent membaca DOM dan screenshot nyata untuk menemukan tombol terpotong atau error UI.",
        avoid: "Jangan jalankan browser agent dengan akun admin atau kartu kredit asli di produksi.",
      },
    ],
  },

  "eval-production-safety": {
    kind: "guardrail-lab",
    badge: "MINI-LAB · EVAL & SAFETY GATE",
    title: "Cek Siap Rilis atau Tahan Dulu",
    subtitle: "Klik kondisi sistem AI di bawah untuk menentukan apakah perubahan aman dikirim ke pengguna.",
    actions: [
      {
        id: "pass-golden",
        label: "Lulus 30/30 Golden Test Set",
        context: "Prompt baru diubah, lalu diuji ke 30 kasus uji (normal, edge case, adversarial) dengan skor 97%.",
        verdict: "AUTO-ALLOWED",
        rule: "Lolos regression test terukur dan aman dirilis bertahap sambil memantau tracing biaya.",
      },
      {
        id: "vibe-check",
        label: "Cuma Dicoba 2 Kali di Chat",
        context: "Developer merasa output sudah bagus setelah mengetes 2 prompt contoh lalu langsung deploy ke produksi.",
        verdict: "HARD-BLOCKED",
        rule: "Vibe-based eval tidak menangkap silent hallucination pada input kotor atau edge case.",
      },
      {
        id: "cost-spike",
        label: "Token Loop Tanpa Batas Langkah",
        context: "Agent diizinkan memanggil tool berulang tanpa max_steps dan batas biaya per sesi.",
        verdict: "HARD-BLOCKED",
        rule: "Wajib pasang max_steps, timeout per tool, dan kill switch sebelum sistem dibuka ke pengguna.",
      },
      {
        id: "pii-redaction",
        label: "Masking PII Aktif Sebelum API",
        context: "Nomor KTP dan telepon pelanggan otomatis disamarkan sebelum teks dikirim ke model eksternal.",
        verdict: "AUTO-ALLOWED",
        rule: "Praktik privasi yang benar, tetap lanjutkan audit berkala pada log tracing.",
      },
    ],
  },

  "ai-untuk-bisnis": {
    kind: "decision-lab",
    badge: "MINI-LAB · ROI BISNIS",
    title: "Uji Kelayakan Otomasi Proses Bisnis",
    subtitle: "Klik jenis pekerjaan di tim/bisnismu untuk melihat mana yang layak dibangun sistem AI-nya.",
    scenarios: [
      {
        id: "cs-triage",
        label: "Triage & Draft Balasan CS",
        input: "Tim CS menerima 150 chat/hari menanyakan status resi dan syarat retur yang sama berulang-ulang.",
        recommendation: "Layak Tinggi (ROI Cepat)",
        reason: "Pola berulang, ada SOP jelas sebagai grounding, dan agent cukup membuat draft agar CS tinggal klik kirim.",
        avoid: "Jangan pasang auto-refund tanpa persetujuan admin.",
      },
      {
        id: "negosiasi-strategis",
        label: "Negosiasi Klien VIP",
        input: "Menentukan diskon khusus dan komitmen kontrak proyek besar bernilai ratusan juta.",
        recommendation: "Tetap Keputusan Manusia (AI Hanya Siapkan Data)",
        reason: "Risiko salah janji terlalu mahal; pakai AI hanya untuk merangkum riwayat transaksi dan margin.",
        avoid: "Jangan serahkan keputusan harga atau komitmen legal ke bot otomatis.",
      },
      {
        id: "rekap-keuangan",
        label: "Ekstraksi Struk & Invoice",
        input: "Admin keuangan mengetik manual 80 invoice PDF vendor setiap akhir bulan ke spreadsheet.",
        recommendation: "Layak Tinggi (Multimodal + Structured Output)",
        reason: "Menghemat jam kerja input manual secara signifikan, dengan 1 kolom cek silang total nominal otomatis.",
        avoid: "Jangan langsung posting ke jurnal akuntansi tanpa memverifikasi selisih total.",
      },
    ],
  },

  "portfolio-case-study": {
    kind: "inspector-lab",
    badge: "MINI-LAB · CEK BUKTI PORTFOLIO",
    title: "Bandingkan Portfolio Basa-Basi vs Berbasis Bukti",
    subtitle: "Klik format penyajian project di bawah untuk melihat apa yang benar-benar dicari klien atau tim rekrutmen.",
    cases: [
      {
        id: "slop-portfolio",
        label: "Versi Generik (Lemah)",
        leftTitle: "Yang Sering Ditulis Pemula",
        leftContent: "Membangun AI Agent canggih dengan GPT dan RAG untuk meningkatkan efisiensi bisnis secara maksimal. (Hanya 1 screenshot chat mulus.)",
        rightTitle: "Penilaian Klien / Reviewer",
        rightContent: "TERLALU KABUR: Tidak jelas masalah awalnya apa, berapa lama sebelumnya, seberapa akurat saat input berantakan, dan apa batasannya.",
        verdict: "Sulit dipercaya di dunia kerja nyata",
      },
      {
        id: "evidence-portfolio",
        label: "Versi Berbasis Bukti (Kuat)",
        leftTitle: "Struktur Case Study Rapi",
        leftContent: "Masalah: Admin CS butuh 12 menit/tiket.\nSolusi: Structured extractor + SOP grounding.\nEval: 28/30 tiket uji akurat (93%), waktu turun jadi 2 menit/tiket.\nBatasan: Kasus sengketa tetap masuk eskalasi manusia.",
        rightTitle: "Penilaian Klien / Reviewer",
        rightContent: "KREDIBEL: Menunjukkan cara berpikir engineering, bukti uji terukur (before/after), dan kejujuran tentang batasan sistem.",
        verdict: "Siap meyakinkan klien & hiring manager",
      },
    ],
  },
};
