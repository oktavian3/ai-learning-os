import type { CourseModule } from "../types";

export const m03StructuredOutputsTools: CourseModule = {
  number: 3,
  slug: "structured-outputs-tools",
  title: "Structured Outputs & Tool Calling",
  description:
    "Ubah LLM dari generator paragraf bebas menjadi komponen sistem yang deterministik, tervalidasi JSON Schema, dan aman memanggil tool eksternal.",
  level: "Menengah",
  icon: "json-schema",
  outcomes: [
    "Mengunci respons LLM dengan JSON Schema ketat agar langsung aman diproses kode",
    "Merancang kontrak Tool Calling yang deskriptif, tervalidasi, dan tahan error",
    "Membedakan kapan cukup membangun workflow deterministik dan kapan perlu agent otonom",
  ],
  lessons: [
    {
      code: "M3.1",
      slug: "structured-outputs-json-schema",
      title: "Structured Outputs & JSON Schema",
      summary:
        "Memakai regex untuk memotong paragraf bebas dari LLM selalu rapuh di produksi. Structured Outputs mengunci output model ke JSON Schema ketat sehingga aplikasi bisa langsung memakainya tanpa drama parsing.",
      level: "Menengah",
      readMinutes: 9,
      takeaways: [
        "Memahami kenapa instruksi 'balas dengan JSON' di prompt saja tidak cukup untuk sistem produksi",
        "Merancang JSON Schema ketat lengkap dengan enum, tipe data, nullable field, dan sinyal eskalasi",
        "Menangani kasus data tidak lengkap secara aman tanpa memaksa model mengarang isi field",
      ],
      sections: [
        {
          id: "masalah-parsing-teks-bebas",
          heading: "Kenapa parsing teks bebas selalu pecah di produksi",
          paragraphs: [
            "Ketika kamu membangun fitur nyata · misalnya mengekstrak item dari invoice PDF, mengelompokkan tiket komplain, atau mengubah form pelanggan jadi entri CRM, kamu butuh data yang langsung bisa dibaca oleh kode, bukan paragraf pembuka 'Tentu! Berikut adalah hasil ekstraksinya...'.",
            "Di masa awal, developer hanya menulis 'kembalikan JSON valid' di prompt lalu memotongnya pakai regex. Masalahnya, sekali dari 30 request model tetap menyelipkan komentar, mengubah nama key dari `order_id` jadi `orderId`, atau mengembalikan string `'Rp 150.000'` padahal kode mengharapkan angka `150000`. Satu kegagalan kecil seperti ini langsung menjatuhkan pipeline.",
            "Dengan Structured Outputs modern (memakai JSON Schema di level API, atau library validasi seperti Zod di TypeScript dan Pydantic di Python), penyedia model menerapkan constrained decoding: model secara teknis dibatasi hanya boleh mengeluarkan token yang valid terhadap schema yang kamu kunci.",
          ],
          diagram: {
            id: "structured-json-tool",
            caption:
              "Mengunci output LLM memakai JSON Schema agar langsung lolos validasi dan siap dipanggil sebagai tool.",
          },
          callout: {
            label: "Kesalahan Umum",
            text: "Membuat semua field bersifat wajib (`required`) tanpa memperbolehkan `null`. Akibatnya, saat input pelanggan tidak mencantumkan nomor invoice atau tanggal, model terpaksa mengarang nilai palsu demi memenuhi schema.",
          },
        },
        {
          id: "anatomi-schema-tahan-banting",
          heading: "Anatomi JSON Schema yang tahan terhadap data kotor",
          paragraphs: [
            "Schema yang bagus bukan cuma mendefinisikan nama kolom, melainkan ikut memandu penalaran model. Gunakan empat pola desain ini agar ekstraksi dan klasifikasi tetap stabil pada data dunia nyata yang sering tidak rapi:",
          ],
          bullets: [
            "Pakai `enum` ketat untuk kategori (misal: `billing | pengiriman | teknis | lainnya`) agar tidak muncul variasi ejaan baru tiap minggu.",
            "Sediakan field `reason` atau `evidence_quote` SEBELUM field keputusan akhir (`category` atau `priority`) · urutan ini memaksa model melihat bukti dulu sebelum mengambil label.",
            "Tambahkan field eksplisit `needs_human_review: boolean` dan `missing_fields: string[]` untuk menangani input ambigu tanpa menebak.",
            "Tetap jalankan validasi sisi aplikasi (business rules) setelah JSON diterima: schema menjamin bentuk data benar, bukan otomatis menjamin angka bisnisnya logis.",
          ],
        },
        {
          id: "contoh-schema-tiket-support",
          heading: "Contoh Schema & Prompt Ekstraksi Tiket Support",
          paragraphs: [
            "Di bawah ini contoh pasangan JSON Schema dan instruksi ekstraksi untuk mengubah pesan WhatsApp atau email pelanggan menjadi objek terstruktur yang langsung aman masuk ke queue helpdesk.",
          ],
          block: {
            title: "JSON Schema & Prompt Triage Tiket Support",
            kind: "config",
            description:
              "Pasang schema ini di parameter `response_format` / Zod / Pydantic, lalu kirim pesan pelanggan sebagai input.",
            variables: ["PESAN_PELANGGAN"],
            code: `// JSON Schema Target
{
  "type": "object",
  "additionalProperties": false,
  "required": ["order_id", "evidence_summary", "category", "urgency", "needs_human_review", "missing_fields"],
  "properties": {
    "order_id": { "type": ["string", "null"] },
    "evidence_summary": { "type": "string", "description": "Ringkasan 1 kalimat murni dari fakta pesan" },
    "category": { "type": "string", "enum": ["pengiriman", "refund", "produk_rusak", "billing", "lainnya"] },
    "urgency": { "type": "string", "enum": ["rendah", "sedang", "tinggi"] },
    "needs_human_review": { "type": "boolean" },
    "missing_fields": { "type": "array", "items": { "type": "string" } }
  }
}

// Prompt Pendamping
Ekstrak pesan pelanggan berikut ke schema di atas.
- Isi order_id dengan null jika tidak disebut eksplisit.
- Set needs_human_review = true jika ada ancaman hukum, nominal refund besar, atau konteks tidak jelas.
Pesan: [PESAN_PELANGGAN]`,
          },
        },
      ],
      practiceTask:
        "Ambil 3 pesan pelanggan, email masuk, atau catatan kerja nyatamu yang formatnya berantakan, lalu rancang satu JSON Schema (maksimal 6 field) lengkap dengan enum dan field `needs_human_review` untuk mengekstrak ketiganya.",
      relatedGlossarySlugs: ["structured-output", "tool-calling", "eval"],
      quiz: [
        {
          question:
            "Apa risiko jika semua field di JSON Schema ekstraksi dibuat wajib tanpa memperbolehkan nilai `null`?",
          options: [
            "JSON Schema menjadi tidak valid secara sintaks",
            "Ketika input asli tidak mencantumkan data tersebut (misal nomor order kosong), model terpaksa mengarang nilai palsu agar lolos schema",
            "Biaya token menjadi tiga kali lipat",
            "Model akan selalu mengembalikan teks kosong",
          ],
          correctIndex: 1,
          explanation:
            "Mengizinkan `null` (atau menyediakan `missing_fields`) memberi jalan jujur bagi model saat data memang tidak ada di teks sumber.",
        },
        {
          question:
            "Mengapa menaruh field `evidence_summary` sebelum field `category` dan `urgency` di dalam JSON Schema sering meningkatkan ketepatan klasifikasi?",
          options: [
            "Karena urutan key memengaruhi cara model menalar token per token · merangkum bukti lebih dulu membantu pilihan kategori berikutnya lebih akurat",
            "Karena parser JSON hanya membaca dua field pertama",
            "Karena field string harus selalu berada sebelum enum",
            "Agar aplikasi tidak perlu melakukan validasi aturan bisnis",
          ],
          correctIndex: 0,
          explanation:
            "Karena LLM menghasilkan token secara berurutan, menuliskan ringkasan bukti lebih dulu memberi konteks tambahan sebelum token label kategori dipilih.",
        },
      ],
    },
    {
      code: "M3.2",
      slug: "tool-calling-dan-kontrak-fungsi",
      title: "Tool Calling & Kontrak Fungsi yang Aman",
      summary:
        "Tool Calling membuat model bisa meminta data aktual dan menjalankan aksi lewat fungsi terstruktur. Kualitas sebuah agent sangat ditentukan oleh seberapa jelas dan aman kontrak tool yang kamu desain.",
      level: "Menengah",
      readMinutes: 9,
      takeaways: [
        "Memahami siklus lengkap Tool Calling: deklarasi schema -> permintaan model -> eksekusi kode -> observasi",
        "Menulis deskripsi tool dan parameter yang bebas ambigu sehingga model tidak salah memilih fungsi",
        "Menerapkan validasi server-side, idempotency, dan pesan error yang dapat ditindaklanjuti model",
      ],
      sections: [
        {
          id: "siklus-kerja-tool-calling",
          heading: "Model tidak mengeksekusi fungsi · kodemu yang mengeksekusinya",
          paragraphs: [
            "Kesalahpahaman umum tentang Tool Calling (atau Function Calling) adalah mengira LLM langsung terhubung dan menekan tombol di database. Faktanya, LLM hanya mengembalikan objek JSON terstruktur berisi nama fungsi dan argumen, misalnya `lookup_invoice({ invoice_number: \"INV-2026-041\" })`.",
            "Aplikasi milikmulah yang menerima JSON tersebut, memeriksa izin pengguna, memvalidasi argumen, memanggil API atau database, lalu mengembalikan hasilnya ke model sebagai pesan observasi (tool result). Pemisahan ini adalah lapisan keamanan paling penting: kamu memegang kendali penuh atas apa yang benar-benar dieksekusi.",
          ],
          bullets: [
            "Langkah 1: Kamu mendaftarkan daftar tool (nama, deskripsi kapan dipakai, dan JSON Schema argumen) ke konteks model.",
            "Langkah 2: Model memutuskan apakah cukup menjawab langsung atau perlu memanggil satu/beberapa tool.",
            "Langkah 3: Aplikasi memvalidasi izin & argumen, menjalankan fungsi, dan mengembalikan hasil atau pesan error terstruktur.",
            "Langkah 4: Model membaca hasil tool tersebut untuk menyusun jawaban final atau langkah berikutnya.",
          ],
        },
        {
          id: "desain-kontrak-tool-anti-ambigu",
          heading: "Menulis kontrak tool yang mudah dipahami model",
          paragraphs: [
            "Model memilih tool berdasarkan nama fungsi dan teks deskripsinya. Jika kamu mendaftarkan 30 tool sekaligus dengan nama samar seperti `run_query`, `update_item`, atau `process_data`, model akan sering salah pilih dan context budget langsung habis hanya untuk memuat definisi tool.",
            "Prinsip emas desain tool adalah buat sedikit fungsi yang spesifik, berorientasi pada maksud kerja (intent), dan batasi parameter dengan tipe ketat. Lebih baik menyediakan `get_order_status(order_id)` daripada memberi akses `execute_raw_sql(query)` yang terbuka lebar terhadap salah sintaks maupun serangan injeksi.",
          ],
          callout: {
            label: "Aturan Praktis",
            text: "Untuk tool yang mengubah data atau mengirim aksi eksternal (buat tiket, kirim email, proses refund), selalu pisahkan aksi `read` dan `write`, gunakan `idempotency_key` agar retry tidak menciptakan duplikasi, dan wajibkan konfirmasi manusia untuk aksi berdampak tinggi.",
          },
        },
        {
          id: "error-message-yang-membantu",
          heading: "Kembalikan error yang bisa dibaca dan diperbaiki model",
          paragraphs: [
            "Saat eksekusi tool gagal, jangan cuma mengembalikan `Error 500` atau `null`. Berikan pesan terstruktur singkat yang menjelaskan apa yang salah dan apakah model boleh mencoba lagi dengan argumen berbeda atau harus berhenti dan meminta bantuan manusia.",
          ],
          block: {
            title: "Template Spesifikasi Kontrak Tool yang Aman",
            kind: "config",
            description:
              "Gunakan format ini setiap kali merancang satu tool baru sebelum menuliskannya ke kode atau MCP server.",
            variables: ["NAMA_FUNGSI", "TUJUAN_SPESIFIK", "NAMA_PARAMETER", "ATURAN_VALIDASI"],
            code: `Tool Name: [NAMA_FUNGSI]
Access Level: READ_ONLY | WRITE_WITH_APPROVAL
When to Use: [TUJUAN_SPESIFIK] (sebutkan juga kapan TIDAK boleh dipakai)

Input Schema:
- [NAMA_PARAMETER]: string (format wajib, contoh valid, batas panjang)
- idempotency_key: string (wajib jika Access Level = WRITE_WITH_APPROVAL)

Server-Side Validation:
- [ATURAN_VALIDASI]
- Verifikasi user_id / scope izin sebelum menjalankan query

Error Response Format (yang dikembalikan ke model):
{ "ok": false, "error_code": "NOT_FOUND | INVALID_ARG | PERMISSION_DENIED", "hint": "Jelaskan langkah aman berikutnya" }`,
          },
        },
      ],
      practiceTask:
        "Pilih satu aksi kerja yang ingin kamu hubungkan ke AI (misalnya cek stok produk atau buat jadwal meeting), lalu tulis kontrak lengkapnya memakai Template Spesifikasi Kontrak Tool di atas termasuk format error-nya.",
      relatedGlossarySlugs: ["tool-calling", "structured-output", "human-in-the-loop"],
      quiz: [
        {
          question:
            "Saat fitur Tool Calling aktif, pihak mana yang sebenarnya mengeksekusi query ke database atau panggilan API eksternal?",
          options: [
            "Server LLM yang langsung membuka koneksi ke database milikmu",
            "Kode aplikasimu sendiri yang menerima nama fungsi dan argumen JSON dari model, memvalidasi izin, lalu menjalankan fungsinya",
            "Browser pengguna tanpa melalui backend",
            "Tidak ada eksekusi fungsi; model hanya menebak hasilnya",
          ],
          correctIndex: 1,
          explanation:
            "LLM hanya mengeluarkan permintaan panggilan fungsi terstruktur; kode aplikasimu tetap menjadi penjaga gerbang yang memvalidasi izin dan mengeksekusi aksi.",
        },
        {
          question:
            "Mengapa menyediakan fungsi spesifik seperti `get_order_status(order_id)` jauh lebih aman dan andal daripada mengekspos `execute_raw_sql(query)` ke agent?",
          options: [
            "Fungsi spesifik membatasi ruang lingkup akses (least privilege), mengurangi salah sintaks, dan mencegah injeksi query berbahaya",
            "Karena LLM tidak pernah bisa menulis SQL",
            "Karena fungsi spesifik tidak membutuhkan validasi server",
            "Agar model bisa mengakses seluruh tabel database sekaligus",
          ],
          correctIndex: 0,
          explanation:
            "Tool berorientasi maksud kerja (intent-based) memperkecil permukaan serangan sekaligus membuat pemilihan argumen jauh lebih akurat.",
        },
      ],
    },
    {
      code: "M3.3",
      slug: "workflow-deterministik-vs-agent",
      title: "Workflow Deterministik vs Agent Otonom",
      summary:
        "Tidak semua proses butuh agent yang bebas memilih langkah sendiri. Pahami kapan pipeline deterministik dengan langkah LLM terstruktur jauh lebih cepat, murah, dan mudah diaudit.",
      level: "Menengah",
      readMinutes: 9,
      takeaways: [
        "Membedakan workflow deterministik (jalur dikunci kode) dari agent otonom (jalur dipilih LLM)",
        "Menggunakan checklist arsitektur agar tidak over-engineering tugas sederhana menjadi agent",
        "Membangun fallback, batas retry, dan logging agar workflow tidak pernah gagal diam-diam",
      ],
      sections: [
        {
          id: "jebakan-semua-dijadikan-agent",
          heading: "Jebakan 2026: menjadikan semua hal sebagai agent",
          paragraphs: [
            "Karena istilah AI Agent sangat populer, banyak builder langsung membangun loop agent otonom untuk masalah yang sebenarnya punya alur kerja tetap. Akibatnya sistem jadi lambat, biaya token tidak terprediksi, dan sulit ditebak kenapa kemarin berhasil tetapi hari ini melenceng.",
            "Di arsitektur produksi, ada spektrum kontrol yang jelas. Pada Workflow Deterministik, kodemu yang menentukan urutan langkah (Langkah 1 ambil data -> Langkah 2 panggil LLM dengan Structured Output -> Langkah 3 cabang if/else -> Langkah 4 simpan ke database). LLM hanya bekerja sebagai komponen cerdas di titik yang memang butuh pemahaman bahasa. Sebaliknya, pada Agent Otonom, LLM sendiri yang memutuskan tool mana yang dipanggil, berapa kali mengulang, dan kapan berhenti.",
          ],
          bullets: [
            "Pilih Workflow Deterministik jika langkah kerja bisa digambar sebagai flowchart pasti (intake lead, ekstraksi invoice, ringkas laporan mingguan).",
            "Pilih Agent Otonom jika jumlah langkah dan tool tidak bisa ditebak sejak awal (debugging codebase tak dikenal, riset terbuka lintas sumber, navigasi UI dinamis).",
            "Pola hibrida terbaik: bungkus agent kecil di dalam satu tahap workflow deterministik, dengan batas langkah maksimum dan validasi output di pintu keluarnya.",
          ],
        },
        {
          id: "desain-fallback-dan-observabilitas",
          heading: "Fallback, batas retry, dan log wajib ada sejak hari pertama",
          paragraphs: [
            "Perbedaan antara prototipe akhir pekan dan workflow yang benar-benar dipakai tim ada pada cara ia menangani kegagalan. API penyedia model suatu saat akan timeout, rate-limited (HTTP 429), atau menerima dokumen kosong dari pengguna.",
            "Setiap langkah AI di workflow wajib memiliki tiga pengaman dasar: timeout & retry terbatas (misal maksimal 2 kali dengan jeda), jalur fallback yang aman (simpan ke antrean review manusia daripada mengirim jawaban ngawur), dan log ringkas yang mencatat input ID, versi prompt, model yang dipakai, latency, serta status akhir.",
          ],
          callout: {
            label: "Contoh Nyata",
            text: "Pada workflow klasifikasi email masuk ke CRM: jika API model timeout 2 kali atau `confidence` rendah, workflow tidak menebak kategori secara paksa, ia cukup memberi tag `needs-triage` dan meneruskan notifikasi ke admin dengan ringkasan error.",
          },
        },
        {
          id: "checklist-arsitektur",
          heading: "Checklist memilih arsitektur sebelum menulis kode",
          paragraphs: [
            "Gunakan daftar cek singkat berikut setiap kali kamu merancang solusi AI baru agar selalu mulai dari desain paling sederhana yang benar-benar menyelesaikan masalah.",
          ],
          block: {
            title: "Architecture Check: Prompt vs Workflow vs Agent",
            kind: "workflow",
            description:
              "Isi 5 pertanyaan ini untuk menentukan level kompleksitas minimal yang kamu butuhkan.",
            variables: ["NAMA_PROSES", "FREKUENSI", "TOLERANSI_ERROR"],
            code: `Proses: [NAMA_PROSES] | Frekuensi: [FREKUENSI] | Toleransi error: [TOLERANSI_ERROR]

1. Apakah cukup 1 prompt + konteks rapi yang dijalankan manusia?
   -> YA: Jangan bangun automasi dulu; simpan di Prompt Lab / SKILL.md.

2. Apakah urutan langkah & percabangannya bisa ditulis sebagai flowchart pasti?
   -> YA: Bangun WORKFLOW DETERMINISTIK (kode mengatur alur, LLM hanya di step ekstraksi/klasifikasi dengan Structured Output).

3. Apakah jumlah langkah & pilihan tool sangat bergantung pada temuan di tengah jalan?
   -> YA: Baru gunakan AI AGENT dengan:
      - Permission read-only dulu
      - Max steps (misal 8 langkah) & batas biaya
      - Approval manusia untuk aksi eksternal/write
      - Log/trace setiap tool call`,
          },
        },
      ],
      practiceTask:
        "Ambil satu ide automasi atau agent yang sedang kamu rencanakan, jalankan lewat 3 tahap Architecture Check di atas, lalu tuliskan jalur fallback yang terjadi jika panggilan LLM gagal atau inputnya kosong.",
      relatedGlossarySlugs: ["ai-agent", "structured-output", "sandbox-tracing"],
      quiz: [
        {
          question:
            "Kapan kamu sebaiknya memilih Workflow Deterministik (kode mengatur urutan langkah + LLM di step terstruktur) daripada Agent Otonom penuh?",
          options: [
            "Saat urutan langkah dan percabangannya sudah pasti bisa digambar sebagai flowchart, sehingga butuh biaya terprediksi dan mudah diaudit",
            "Saat jumlah langkah dan sumber pencarian sama sekali tidak bisa ditebak sejak awal",
            "Hanya jika tidak ada API yang tersedia",
            "Ketika kamu ingin model bebas mengulang langkah tanpa batas",
          ],
          correctIndex: 0,
          explanation:
            "Untuk proses dengan alur jelas, workflow deterministik jauh lebih cepat, murah, konsisten, dan mudah dilacak saat terjadi error.",
        },
        {
          question:
            "Tiga pengaman dasar yang wajib dipasang pada setiap langkah AI di pipeline produksi adalah...",
          options: [
            "Timeout & retry terbatas, jalur fallback aman ke review manusia, dan log/trace eksekusi",
            "Retry tak terbatas, tanpa timeout, dan langsung kirim hasil ke pelanggan",
            "Prompt super panjang tanpa schema dan tanpa pencatatan error",
            "Mengganti semua model menjadi Reasoning Model tanpa monitoring",
          ],
          correctIndex: 0,
          explanation:
            "Batas retry, fallback aman, dan logging mencegah kegagalan diam-diam maupun tagihan API membengkak saat layanan eksternal bermasalah.",
        },
      ],
    },
  ],
};
