import type { CourseModule } from "../types";

export const m11ToolsWorkflowAutomation: CourseModule = {
  number: 5,
  slug: "tools-workflow-automation",
  title: "Tools, Workflow & No-Code Automation",
  description:
    "Berhenti mengejar puluhan tools AI baru tiap minggu. Pelajari cara memilih AI stack yang ramping, merangkai prompt menjadi workflow berulang, dan membangun no-code automation yang aman.",
  level: "Pemula",
  icon: "workflow-pipe",
  track: "Bisnis & Workflow",
  outcomes: [
    "Menilai dan memilih AI tools berdasarkan fungsi, biaya, privasi, dan integrasi tanpa FOMO",
    "Mengubah prompt sekali pakai menjadi workflow berulang dengan input, langkah, dan review jelas",
    "Merancang no-code automation lengkap dengan trigger, percabangan, fallback, log, dan human approval",
  ],
  lessons: [
    {
      code: "M5.1",
      slug: "kerangka-memilih-ai-tools-tanpa-fomo",
      title: "Kerangka Memilih AI Tools Tanpa FOMO",
      summary:
        "Alat AI baru muncul hampir setiap hari, tapi menumpuk langganan hanya bikin kerja makin terpecah. Pelajari cara menilai tool lewat kategori fungsi, risiko privasi, dan biaya nyata.",
      level: "Pemula",
      readMinutes: 7,
      takeaways: [
        "Mengelompokkan AI tools berdasarkan 6 kategori fungsi inti daripada menghafal merek",
        "Mengaudit tool baru dengan 5 kriteria: kualitas di data sendiri, privasi, integrasi, biaya, dan risiko lock-in",
        "Menyusun personal AI stack ramping berisi 3–4 alat inti yang benar-benar dipakai rutin",
      ],
      sections: [
        {
          id: "kategori-bukan-hafalan-merek",
          heading: "Pahami kategori fungsinya, bukan hafalan nama aplikasi",
          paragraphs: [
            "Mengejar daftar '50 AI tools wajib coba minggu ini' hampir selalu berakhir dengan 12 akun baru, beberapa tagihan langganan yang lupa dibatalkan, dan pekerjaan yang tetap berjalan lambat. Nama produk cepat berubah, tetapi kategori masalah yang diselesaikan AI sangat stabil.",
            "Cukup pahami enam kategori utama: (1) General Assistant & Reasoning untuk berpikir, menulis, dan analisis; (2) Research & Knowledge Workspace untuk riset sumber dan dokumen; (3) Visual/Audio/Video untuk eksplorasi kreatif; (4) Coding & Builder untuk membangun aplikasi; (5) Automation & Integration untuk menyambungkan aplikasi; dan (6) Evaluasi/Monitoring untuk menjaga kualitas di skala tim.",
          ],
          diagram: {
            id: "workflow-automation-flow",
            caption:
              "Struktur workflow otomatis yang aman: trigger, validasi, langkah AI, review manusia, dan fallback.",
          },
          bullets: [
            "Satu orang pekerja harian biasanya cukup memakai 1–2 alat inti utama + 1 alat khusus sesuai profesi.",
            "Jika sebuah alat baru hanya meniru fitur yang sudah ada di alat utamamu dengan kemasan berbeda, lewati saja.",
            "Ganti alat hanya ketika ia memotong waktu kerja secara nyata atau menyelesaikan bottleneck yang benar-benar menghambatmu.",
          ],
        },
        {
          id: "lima-kriteria-audit-tool",
          heading: "Lima kriteria menguji alat sebelum berlangganan",
          paragraphs: [
            "Jangan pernah memutuskan berlangganan hanya dari video demo 30 detik. Demo selalu memakai input paling bersih. Uji alat tersebut dengan 3 pekerjaan nyata milikmu sendiri memakai lima tolok ukur berikut: akurasi di data nyatamu (termasuk Bahasa Indonesia), kebijakan privasi data (apakah data dipakai melatih model secara default), kemudahan ekspor atau integrasi ke alat kerjamu sekarang, total biaya per bulan, dan apakah ada cara keluar (export) jika suatu hari layanannya tutup.",
          ],
          callout: {
            label: "Kesalahan Umum",
            text: "Menumpuk 5 aplikasi dengan fungsi tumpang tindih (misalnya 3 chatbot berbayar sekaligus) sementara dokumen kerja dan prompt terbaik masih tercecer di riwayat chat acak.",
          },
        },
        {
          id: "matriks-seleksi-ai-stack",
          heading: "Template Audit Personal AI Stack",
          paragraphs: [
            "Jalankan audit singkat ini setiap tiga bulan agar alat yang kamu bayar benar-benar menghasilkan dampak nyata dan tidak ada celah kebocoran data.",
          ],
          block: {
            title: "Tool Selection & AI Stack Audit",
            kind: "checklist",
            description:
              "Gunakan untuk menyaring alat baru atau memangkas langganan AI yang tidak terpakai.",
            variables: ["NAMA_TOOL", "TUGAS_SPESIFIK", "BIAYA_BULANAN"],
            code: `Kandidat Tool: [NAMA_TOOL] | Untuk tugas: [TUGAS_SPESIFIK] | Biaya: [BIAYA_BULANAN]

Uji 5 Pertanyaan Wajib:
[ ] 1. Sudah diuji minimal pada 3 input kerja NYATA (bukan contoh demo)?
[ ] 2. Apakah menggantikan atau secara jelas mengalahkan alat yang sudah saya punya?
[ ] 3. Kebijakan data & privasi jelas (opsi opt-out training tersedia untuk data kerja)?
[ ] 4. Output mudah diekspor (Markdown, JSON, CSV, API, atau MCP) tanpa lock-in?
[ ] 5. Penghematan waktu/kualitasnya sepadan dengan biaya bulanan + waktu belajarnya?

Keputusan: PAKAI SEBAGAI CORE STACK | CUKUP FREE TIER | LEWATI`,
          },
        },
      ],
      practiceTask:
        "Daftar semua akun atau langganan AI yang kamu punya hari ini, kelompokkan ke 6 kategori fungsi, lalu pilih maksimal 3–4 alat yang jadi stack utamamu dan tandai alat duplikat yang bisa dihentikan.",
      relatedGlossarySlugs: ["model-routing", "mcp", "context-engineering"],
      quiz: [
        {
          question:
            "Cara paling objektif menilai apakah sebuah AI tool baru layak dibayar setiap bulan adalah...",
          options: [
            "Melihat seberapa viral video demonya di media sosial",
            "Mengujinya langsung pada 3 tugas nyata milikmu, mengecek kebijakan privasi, dan membandingkannya dengan alat yang sudah dimiliki",
            "Memastikan alat tersebut punya fitur paling banyak meski jarang dipakai",
            "Langsung membeli paket tahunan agar lebih murah",
          ],
          correctIndex: 1,
          explanation:
            "Uji langsung pada data kerja nyata dan pemeriksaan kebijakan privasi mencegah pemborosan biaya dan masalah kebocoran data.",
        },
        {
          question:
            "Apa risiko utama tidak memeriksa kemampuan ekspor data (lock-in) pada sebuah alat AI?",
          options: [
            "Prompt, dokumen, dan alur kerjamu sulit dipindahkan jika harga naik drastis atau layanannya berhenti",
            "Alat tersebut otomatis tidak mendukung Bahasa Indonesia",
            "Token yang dipakai menjadi dua kali lebih mahal",
            "Alat tidak bisa dibuka di browser mobile",
          ],
          correctIndex: 0,
          explanation:
            "Menyimpan aset penting dalam format terbuka seperti Markdown, CSV, atau JSON menjaga kemandirian kerjamu lintas alat.",
        },
      ],
    },
    {
      code: "M5.2",
      slug: "dari-prompt-ke-workflow-berulang",
      title: "Dari Prompt Sekali Pakai ke Workflow Berulang",
      summary:
        "Prompt bagus yang hanya hidup di satu riwayat chat cepat hilang. Ubah pekerjaan berulang menjadi workflow tertulis dengan input, tahapan, titik review, dan output yang konsisten.",
      level: "Pemula",
      readMinutes: 8,
      takeaways: [
        "Membedakan prompt ad-hoc sekali pakai dari workflow berulang yang terdokumentasi",
        "Memetakan satu pekerjaan ke 5 elemen inti: Input -> Langkah -> Titik Review -> Output -> Arsip",
        "Membangun Personal AI Playbook ringan agar pekerjaan cepat didelegasikan atau diotomasi",
      ],
      sections: [
        {
          id: "kenapa-prompt-saja-mudah-hilang",
          heading: "Beda prompt sekali pakai dan workflow berulang",
          paragraphs: [
            "Sebagian besar pengguna AI bekerja secara ad-hoc: setiap kali butuh membuat laporan mingguan atau membalas proposal klien, mereka membuka chat baru lalu mengetik instruksi dari ingatan. Minggu ini hasilnya rapi, minggu depan berantakan karena lupa menyertakan batasan penting.",
            "Workflow mengubah keberhasilan yang kebetulan menjadi sistem yang bisa diulang siapa saja. Sebelum memikirkan software automasi apa pun, workflow dimulai dari peta proses tertulis yang jelas: bahan apa yang wajib masuk, langkah apa saja yang dijalankan AI vs manusia, di mana titik cek kualitasnya, dan ke mana hasil akhirnya disimpan.",
          ],
          bullets: [
            "Input: bahan konkret yang harus siap sebelum proses dimulai (misal transkrip rapat + daftar proyek aktif).",
            "Transformasi: 2–4 langkah kecil terpisah yang masing-masing punya satu tugas jelas.",
            "Review Point: pemeriksaan cepat sebelum hasil dipakai pihak luar atau masuk langkah berikutnya.",
            "Output & Arsip: bentuk hasil akhir yang seragam dan lokasi penyimpanan yang tetap.",
          ],
        },
        {
          id: "pecah-tugas-besar-jadi-langkah-kecil",
          heading: "Pecah 1 prompt raksasa jadi 3 langkah kecil",
          paragraphs: [
            "Menjejalkan 6 pekerjaan berbeda ke dalam satu prompt panjang ('baca 5 review ini, cari pola keluhan, buat strategi produk, tulis 5 copy iklan, lalu bikin email ke bos') hampir selalu menghasilkan jawaban dangkal di semua bagian.",
            "Workflow yang kuat memecahnya menjadi rangkaian langkah kecil (prompt chaining): Langkah 1 hanya mengekstrak daftar keluhan dan frekuensinya; kamu cek sebentar apakah pengelompokannya akurat; Langkah 2 menyusun prioritas perbaikan dari tabel yang sudah kamu setujui; Langkah 3 baru menulis memo ringkas untuk tim. Setiap langkah mudah diaudit dan mudah diperbaiki kalau ada satu tahap yang meleset.",
          ],
          callout: {
            label: "Aturan Praktis",
            text: "Jangan pernah mengotomasi proses yang masih berantakan secara manual. Jalankan workflow-mu secara manual-terstruktur minimal 3 kali sampai langkah dan checklist-nya stabil, baru pertimbangkan untuk mengotomasinya.",
          },
        },
        {
          id: "template-peta-workflow",
          heading: "Blueprint mengubah pekerjaan rutin menjadi AI Workflow",
          paragraphs: [
            "Gunakan prompt perancang workflow di bawah ini untuk memetakan satu tugas mingguanmu menjadi SOP yang siap dijalankan berulang kali.",
          ],
          block: {
            title: "Perancang Workflow dari Pekerjaan Rutin",
            kind: "workflow",
            description:
              "Ubah satu pekerjaan berulang menjadi peta workflow terstruktur lengkap dengan titik review.",
            variables: ["NAMA_PEKERJAAN", "INPUT_YANG_ADA", "OUTPUT_FINAL", "BATAS_WAKTU"],
            code: `Ubah pekerjaan berulang berikut menjadi AI Workflow yang bisa dijalankan konsisten setiap minggu.

Pekerjaan: [NAMA_PEKERJAAN]
Input yang biasanya tersedia: [INPUT_YANG_ADA]
Output final yang dibutuhkan: [OUTPUT_FINAL]
Target durasi kerja: [BATAS_WAKTU]

Susun blueprint dalam 5 bagian:
1. Syarat Input Minimum (apa yang harus lengkap sebelum mulai)
2. Alur 3–5 Langkah Berurutan (tandai tiap langkah: [AI] atau [MANUSIA])
3. Prompt Ringkas untuk setiap langkah [AI]
4. Titik Review & Checklist Kualitas sebelum output dipakai
5. Lokasi Arsip & Metrik Sederhana untuk tahu workflow ini bekerja lebih baik dari cara lama`,
          },
        },
      ],
      practiceTask:
        "Pilih satu tugas yang kamu kerjakan minimal sekali seminggu, susun blueprint 3–5 langkahnya memakai template di atas, lalu simpan di satu halaman catatan agar minggu depan kamu tinggal menjalankannya tanpa mulai dari nol.",
      relatedGlossarySlugs: ["context-engineering", "human-in-the-loop", "eval"],
      quiz: [
        {
          question:
            "Mengapa memecah tugas kompleks menjadi 3 langkah kecil (chaining) biasanya menghasilkan output jauh lebih kuat dibanding 1 prompt raksasa?",
          options: [
            "Karena kamu bisa memverifikasi output tiap tahap sebelum menjadi input tahap berikutnya, dan tiap langkah fokus pada satu tugas jelas",
            "Karena LLM tidak mampu membaca prompt lebih dari 2 paragraf",
            "Karena cara ini menghilangkan semua kebutuhan data sumber",
            "Karena jumlah kata output selalu menjadi lebih sedikit",
          ],
          correctIndex: 0,
          explanation:
            "Memecah tugas mencegah kesalahan kecil di awal menjalar ke seluruh hasil akhir serta memudahkan debugging tahap mana yang kurang tajam.",
        },
        {
          question:
            "Kapan waktu terbaik mulai mengotomasi sebuah workflow kerja dengan alat no-code?",
          options: [
            "Segera setelah ide muncul sebelum pernah dicoba manual",
            "Setelah workflow dijalankan manual beberapa kali, input/output-nya konsisten, dan titik review-nya jelas",
            "Hanya jika workflow memiliki lebih dari 20 langkah",
            "Ketika kamu belum tahu format output akhir yang diinginkan",
          ],
          correctIndex: 1,
          explanation:
            "Mengotomasi proses yang belum stabil hanya mempercepat produksi kekacauan; validasi manual dulu sampai pola dan pengecualiannya terlihat.",
        },
      ],
    },
    {
      code: "M5.3",
      slug: "no-code-automation-trigger-dan-fallback",
      title: "No-Code Automation: Trigger, Condition & Fallback",
      summary:
        "Hubungkan form, spreadsheet, email, dan LLM tanpa harus jadi backend engineer penuh. Pahami blok dasar automation modern: trigger, filter, langkah AI terstruktur, dan fallback.",
      level: "Pemula",
      readMinutes: 8,
      takeaways: [
        "Memahami anatomi dasar no-code automation: Trigger -> Normalisasi -> Condition -> AI Step -> Action",
        "Menggunakan filter dan condition agar panggilan LLM tidak terbuang pada data sampah atau duplikat",
        "Menyusun jalur fallback agar automation tetap aman saat input kosong atau API gagal",
      ],
      sections: [
        {
          id: "empat-blok-dasar-automation",
          heading: "Empat blok dasar yang sama di n8n, Make, maupun Zapier",
          paragraphs: [
            "Nama platform no-code automation bisa berganti · hari ini kamu mungkin memakai n8n, Make, Zapier, atau otomatisasi bawaan workspace, tetapi cara kerjanya selalu dibangun dari empat blok yang sama:",
          ],
          bullets: [
            "Trigger (Pemicu): peristiwa yang memulai alur, seperti form baru masuk, baris baru di spreadsheet, jadwal tiap Senin pagi, atau webhook dari aplikasi lain.",
            "Validation & Filter: menyaring data duplikat, kolom kosong, atau spam SEBELUM memanggil AI agar biaya tidak bocor.",
            "Transform / AI Step: langkah LLM yang dibatasi pada tugas jelas (klasifikasi kategori, ringkasan 3 poin, atau ekstraksi JSON terstruktur).",
            "Condition & Action: percabangan if/else yang menentukan aksi tujuan · misalnya simpan ke CRM, kirim notifikasi tim, atau arahkan ke antrean review manual.",
          ],
        },
        {
          id: "filter-sebelum-panggil-ai",
          heading: "Aturan hemat biaya: pakai logika biasa dulu, baru AI",
          paragraphs: [
            "Kesalahan pemula saat membangun automation adalah melemparkan setiap keputusan ke LLM. Kalau kamu cuma ingin mengecek apakah alamat email kosong, apakah nilai pesanan di atas Rp 5 juta, atau memformat tanggal, gunakan node Condition / Formula biasa · gratis, instan, dan 100% deterministik.",
            "Gunakan node LLM hanya di titik yang memang butuh pemahaman bahasa manusia, seperti membaca keluhan bebas pelanggan untuk menentukan tingkat urgensi dan merangkum intinya.",
          ],
          callout: {
            label: "Contoh Nyata",
            text: "Pada automation intake lead: Trigger form masuk -> cek duplikat email di CRM (logika biasa) -> LLM mengklasifikasi kebutuhan & menyusun ringkasan 2 kalimat (Structured Output) -> jika anggaran >= batas prioritas, kirim notifikasi ke Slack/WhatsApp sales; jika data kurang jelas, masuk folder review manual.",
          },
        },
        {
          id: "desain-jalur-fallback",
          heading: "Merancang jalur Fallback sebelum menekan tombol aktif",
          paragraphs: [
            "Di dunia nyata, data masuk jarang serapi contoh uji. Orang mengisi kolom nomor telepon dengan huruf, mengirim pesan cuma berisi 'halo kak', atau API pihak ketiga mendadak lambat. Tanpa jalur fallback (cabang cadangan), automation akan berhenti total atau mengirim pesan aneh ke pelanggan.",
          ],
          block: {
            title: "Spesifikasi Mini No-Code Automation",
            kind: "config",
            description:
              "Tulis spesifikasi ini di kertas atau dokumen sebelum mulai menarik node di n8n, Make, atau Zapier.",
            variables: ["NAMA_AUTOMATION", "TRIGGER_EVENT", "TUGAS_AI_STEP", "AKSI_NORMAL", "AKSI_FALLBACK"],
            code: `Automation: [NAMA_AUTOMATION]

1. Trigger: [TRIGGER_EVENT]
2. Filter Awal (non-AI): tolak/tangguhkan jika field wajib kosong atau ID sudah pernah diproses (deduplikasi)
3. AI Step (Structured Output): [TUGAS_AI_STEP] + wajib kembalikan field "needs_review": true/false
4. Branch Normal (needs_review == false):
   -> [AKSI_NORMAL]
5. Branch Fallback (needs_review == true ATAU API error/timeout):
   -> [AKSI_FALLBACK] (misal simpan ke sheet/queue "Perlu Cek Admin" + kirim alert error)
6. Catatan Log: simpan timestamp, input_id, status (success/fallback/error), dan pesan error singkat`,
          },
        },
      ],
      practiceTask:
        "Pilih satu alur repetitif (misalnya form pendaftaran masuk ke spreadsheet + ringkasan notifikasi tim), lalu lengkapi 6 baris Spesifikasi Mini No-Code Automation di atas beserta apa yang terjadi jika ada pengguna mengirim form hampir kosong.",
      relatedGlossarySlugs: ["structured-output", "ai-agent", "human-in-the-loop"],
      quiz: [
        {
          question:
            "Untuk mengecek apakah nilai transaksi di atas Rp 5.000.000 dan apakah email sudah terdaftar sebelumnya, blok mana yang sebaiknya dipakai di automation?",
          options: [
            "Reasoning Model agar lebih teliti membandingkan angka",
            "Node Condition / filter logika deterministik biasa sebelum memanggil AI",
            "Generator gambar untuk memvisualisasikan transaksi",
            "Prompt terbuka tanpa batas output",
          ],
          correctIndex: 1,
          explanation:
            "Aturan angka pasti dan pengecekan duplikat jauh lebih cepat, gratis, dan 100% konsisten jika dijalankan lewat logika deterministik biasa.",
        },
        {
          question:
            "Apa fungsi utama jalur Fallback di dalam sebuah no-code automation?",
          options: [
            "Menghapus data pelanggan yang tidak lengkap",
            "Memaksa AI menebak jawaban meskipun datanya kurang",
            "Menampung kasus ambigu, input kosong, atau API error ke antrean aman agar sistem tidak mengirim hasil ngawur",
            "Memperbanyak jumlah panggilan API",
          ],
          correctIndex: 2,
          explanation:
            "Fallback memastikan kegagalan teknis atau data kotor dialihkan ke penanganan aman/review manusia alih-alih gagal diam-diam atau merusak pengalaman pelanggan.",
        },
      ],
    },
    {
      code: "M5.4",
      slug: "error-handling-dan-human-approval",
      title: "Error Handling, Logging & Human Approval",
      summary:
        "Automation tanpa rem bisa mengirim ratusan pesan salah dalam semenit. Pelajari cara memasang batas rate, retry aman, log audit, dan tombol persetujuan manusia pada aksi berisiko.",
      level: "Pemula",
      readMinutes: 8,
      takeaways: [
        "Mengidentifikasi 4 jenis kegagalan paling sering pada automation berbasis AI",
        "Memasang log sederhana, batas retry, dan proteksi duplikasi (idempotency)",
        "Menentukan aksi mana yang boleh otomatis penuh dan mana yang wajib Human-in-the-Loop approval",
      ],
      sections: [
        {
          id: "empat-kegagalan-klasik-automation",
          heading: "Empat kegagalan automation yang sering baru sadar setelah terlambat",
          paragraphs: [
            "Bahaya terbesar automation bukan saat ia langsung menampilkan error merah di layar · bahaya terbesarnya adalah ketika ia gagal diam-diam selama tiga hari atau berjalan terlalu agresif tanpa batas. Empat skenario berikut adalah penyebab insiden paling umum:",
          ],
          bullets: [
            "Silent failure: token API kedaluwarsa, tidak ada notifikasi error, lalu 80 lead baru hilang tidak pernah masuk CRM.",
            "Duplicate execution: webhook terkirim dua kali akibat jaringan lambat, lalu sistem mengirim dua invoice atau dua email follow-up identik ke klien yang sama.",
            "Infinite loop & tagihan membengkak: dua automation saling memicu satu sama lain (misal update row memicu trigger update row lagi) sehingga menghabiskan kuota API dalam hitungan menit.",
            "Over-automation pada aksi sensitif: AI langsung membalas email marah atau menjanjikan diskon ke pelanggan tanpa dicek manusia.",
          ],
        },
        {
          id: "human-approval-boundary",
          heading: "Garis batas Human Approval: draft otomatis, kirim tetap manusia",
          paragraphs: [
            "Aturan paling aman untuk tim kecil maupun bisnis berkembang adalah memisahkan tahap persiapan dari tahap eksekusi eksternal. Biarkan automation berjalan 100% otomatis untuk pekerjaan internal yang mudah dibatalkan · seperti merangkum tiket, memberi label kategori, memperbarui catatan internal, dan menyiapkan draft balasan.",
            "Begitu aksi menyentuh uang, data hukum, penghapusan data permanen, atau komunikasi ke pelanggan di luar organisasi, pasang titik Human-in-the-Loop (HITL): kirim preview hasil beserta konteks singkat ke Slack, email, atau dashboard approval agar manusia cukup mengklik Setujui atau Edit.",
          ],
          callout: {
            label: "Aturan Praktis",
            text: "Gunakan pola 'Draft-First Automation' selama 2 minggu pertama. Biarkan sistem hanya menyimpan draft balasan atau rekomendasi di antrean. Setelah akurasinya terbukti stabil di atas 95% pada kasus nyata, barulah buka otomatisasi penuh hanya untuk kategori risiko rendah.",
          },
        },
        {
          id: "checklist-uji-sebelum-live",
          heading: "Checklist uji wajib sebelum automation dinyalakan",
          paragraphs: [
            "Sebelum mengubah status workflow dari Draft ke Active, uji minimal lima skenario ekstrem ini agar kamu tidur nyenyak saat sistem berjalan sendiri.",
          ],
          block: {
            title: "Pre-Activation Test & Safety Checklist Automation",
            kind: "checklist",
            description:
              "Jalankan pengujian ini pada setiap no-code automation sebelum dipakai untuk data nyata.",
            variables: ["NAMA_WORKFLOW", "OWNER_ALERT", "BATAS_HARIAN"],
            code: `Workflow: [NAMA_WORKFLOW]
Pemilik Notifikasi Error: [OWNER_ALERT]
Batas Eksekusi / Budget Harian: [BATAS_HARIAN]

5 Kasus Uji Wajib Sebelum Live:
[ ] 1. Happy Path: data normal menghasilkan output & log sesuai format
[ ] 2. Input Kosong / Aneh: kolom kosong, emoji saja, atau teks super panjang masuk jalur Fallback dengan rapi
[ ] 3. Input Duplikat: mengirim event yang sama 2x berturut-turut TIDAK membuat record/pesan ganda
[ ] 4. Simulasi Error API: saat kredensial salah/timeout, retry berhenti di batas aman & alert terkirim ke [OWNER_ALERT]
[ ] 5. Batas Approval: aksi kirim eksternal / uang / hapus data terkunci di mode Draft atau butuh konfirmasi manusia`,
          },
        },
      ],
      practiceTask:
        "Ambil satu skenario automation yang kamu rancang di lesson sebelumnya, lalu tuliskan apa yang harus dilakukan sistem pada 3 kasus uji: input kosong, event masuk 2 kali bersamaan, dan API LLM timeout.",
      relatedGlossarySlugs: ["human-in-the-loop", "sandbox-tracing", "eval"],
      quiz: [
        {
          question:
            "Apa manfaat utama menerapkan pola 'Draft-First Automation' selama 2 minggu pertama?",
          options: [
            "Kamu bisa mengukur akurasi sistem di data nyata tanpa risiko mengirim pesan atau aksi keliru langsung ke pelanggan",
            "Draft-First membuat biaya token menjadi nol",
            "Draft-First menggantikan kebutuhan log error",
            "Draft-First hanya bisa dipakai untuk email internal",
          ],
          correctIndex: 0,
          explanation:
            "Mode draft membiarkanmu melihat pola kegagalan nyata dan menyempurnakan prompt/filter sebelum memberi izin kirim otomatis.",
        },
        {
          question:
            "Bagaimana cara mencegah automation membuat 2 invoice atau mengirim 2 email identik saat webhook terkirim ganda?",
          options: [
            "Menghapus trigger webhook",
            "Mencatat ID unik transaksi/event (idempotency check) dan melewati proses jika ID tersebut sudah pernah selesai diproses",
            "Mengganti model LLM ke model yang lebih besar",
            "Menambah jumlah retry menjadi 10 kali",
          ],
          correctIndex: 1,
          explanation:
            "Pengecekan ID unik (idempotency) sebelum mengeksekusi aksi memastikan pengiriman ulang event yang sama tidak menciptakan efek ganda.",
        },
      ],
    },
  ],
};
