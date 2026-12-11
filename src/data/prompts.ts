import type { PromptCategory, PromptTemplate } from "./types";

export const promptCategories: PromptCategory[] = [
  "Kerja Harian",
  "Riset & Konten",
  "GenAI Kreatif",
  "Context & Skills",
  "Coding & Review",
  "Agent, Bisnis & Eval",
];

export const promptTemplates: PromptTemplate[] = [
  // =========================================================================
  // 1. KERJA HARIAN (6)
  // =========================================================================
  {
    slug: "notulen-rapat-ke-action-items",
    title: "Notulen Rapat ke Keputusan & Action Items",
    category: "Kerja Harian",
    level: "Pemula",
    whenToUse:
      "Saat selesai rapat panjang dengan catatan atau transkrip berantakan dan kamu butuh daftar keputusan serta penanggung jawab yang siap dibagikan ke tim.",
    variables: ["TOPIK_RAPAT", "DAFTAR_HADIR", "CATATAN_MENTAH"],
    template: `Ubah catatan mentah rapat berikut menjadi ringkasan kerja yang bisa langsung dibagikan.

Topik rapat: [TOPIK_RAPAT]
Hadir: [DAFTAR_HADIR]
Catatan mentah:
[CATATAN_MENTAH]

Susun output dalam 4 bagian ringkas:
1. Keputusan final (maksimal 5 poin konkret).
2. Tabel Action Items: Tugas | PIC | Deadline | Dependensi.
3. Pertanyaan terbuka yang belum diputuskan hari ini.
4. Draft pesan follow-up singkat (maksimal 80 kata) untuk grup chat tim.

Aturan: Jangan mengarang keputusan, nama PIC, atau deadline yang tidak ada di catatan. Jika PIC atau tanggal belum disebut, tulis eksplisit "Belum ditentukan".`,
    goodOutputSign:
      "Semua keputusan terpisah dari opini diskusi, setiap tugas punya PIC/deadline atau label 'Belum ditentukan', dan pesan grup siap tempel.",
  },
  {
    slug: "email-follow-up-ringkas",
    title: "Email Kerja & Follow-Up Anti Kaku",
    category: "Kerja Harian",
    level: "Pemula",
    whenToUse:
      "Saat harus mengirim email penting ke klien, atasan, atau vendor dalam Bahasa Indonesia yang sopan dan langsung ke inti tanpa kalimat formal bertele-tele.",
    variables: ["PENERIMA_DAN_RELASI", "TUJUAN_EMAIL", "POIN_KONTEKS", "NEXT_STEP_DAN_TENGGAT"],
    template: `Tulis email Bahasa Indonesia yang sopan, natural, dan langsung ke inti.

Penerima & hubungan kerja: [PENERIMA_DAN_RELASI]
Tujuan utama email: [TUJUAN_EMAIL]
Fakta/konteks penting:
[POIN_KONTEKS]
Tindakan yang diminta & tenggat: [NEXT_STEP_DAN_TENGGAT]

Aturan gaya:
- Panjang maksimal 140 kata (tidak termasuk subjek).
- Hindari frasa pembuka kaku seperti "Dengan hormat, semoga Bapak/Ibu selalu dalam keadaan sehat walafiat".
- Sertakan 2 pilihan subjek email yang spesifik dan mudah dipindai di ponsel.
- Tutup dengan satu kalimat next step yang jelas.`,
    goodOutputSign:
      "Email terbaca seperti ditulis rekan kerja sungguhan dalam 15 detik, memuat satu permintaan aksi jelas, dan bebas klise surat resmi.",
  },
  {
    slug: "matriks-keputusan-trade-off",
    title: "Matriks Keputusan & Analisis Trade-Off",
    category: "Kerja Harian",
    level: "Pemula",
    whenToUse:
      "Saat kamu bingung memilih di antara 2–4 opsi kerja, vendor, atau rencana karier dan ingin membandingkan risiko serta konsekuensinya secara jernih.",
    variables: ["KEPUTUSAN_UTAMA", "DAFTAR_OPSI", "BATASAN_WAKTU_ANGGARAN"],
    template: `Bantu saya membandingkan pilihan secara objektif untuk keputusan berikut:
Keputusan: [KEPUTUSAN_UTAMA]
Opsi yang dipertimbangkan: [DAFTAR_OPSI]
Batasan utama (waktu, biaya, tenaga): [BATASAN_WAKTU_ANGGARAN]

Susun memo keputusan satu halaman berisi:
1. Tabel perbandingan: Opsi | Keunggulan Utama | Risiko Terbesar | Biaya/Effort | Mudah Dibatalkan? (Ya/Tidak).
2. Asumsi tersembunyi yang belum saya cek untuk tiap opsi.
3. Rekomendasi bersyarat ("Pilih A jika..., pilih B jika...").
4. Satu langkah tes murah yang bisa saya lakukan minggu ini sebelum mengunci keputusan.`,
    goodOutputSign:
      "Trade-off tiap opsi terlihat gamblang, risiko tersembunyi terangkat, dan rekomendasi disajikan secara bersyarat tanpa menggurui.",
  },
  {
    slug: "bedah-dokumen-sop-anti-halusinasi",
    title: "Audit PDF / SOP & Cari Celah Aturan",
    category: "Kerja Harian",
    level: "Pemula",
    whenToUse:
      "Saat harus membaca kontrak, kebijakan internal, atau PDF panjang dengan cepat sambil memastikan setiap poin merujuk persis ke pasal aslinya.",
    variables: ["PERAN_PEMBACA", "TEKS_DOKUMEN", "PERTANYAAN_KHUSUS"],
    template: `<source>
[TEKS_DOKUMEN]
</source>

Kamu membantu [PERAN_PEMBACA] membedah dokumen di atas.
Pertanyaan prioritas: [PERTANYAAN_KHUSUS]

Format output:
1. Ringkasan 5 poin terpenting dalam bahasa sehari-hari.
2. Tabel aturan/kewajiban: Poin Aturan | Batas Waktu/Angka | Syarat | Rujukan Pasal/Bagian.
3. Daftar maksimal 5 klausul ambigu atau potensi risiko yang perlu ditanyakan balik.

Aturan ketat: Jawab hanya berdasarkan <source>. Jika pertanyaan prioritas tidak dijawab oleh dokumen, tulis eksplisit "Tidak diatur di dokumen."`,
    goodOutputSign:
      "Setiap angka dan syarat menyertakan rujukan pasal/bagian asli, dan poin yang absen dari teks diakui secara jujur.",
  },
  {
    slug: "asisten-rumus-dan-analisis-spreadsheet",
    title: "Rumus Spreadsheet & Analisis Tabel Ringan",
    category: "Kerja Harian",
    level: "Pemula",
    whenToUse:
      "Saat butuh rumus Google Sheets/Excel yang tepat atau ingin membaca pola dari data tabel tanpa membiarkan LLM menghitung angka penting secara manual.",
    variables: ["APLIKASI_SPREADSHEET", "STRUKTUR_KOLOM", "TUJUAN_ANALISIS"],
    template: `Saya bekerja di [APLIKASI_SPREADSHEET] dengan tabel yang memiliki kolom berikut:
[STRUKTUR_KOLOM]

Tujuan analisis / perhitungan saya: [TUJUAN_ANALISIS]

Berikan output dalam 4 bagian:
1. Daftar pengecekan kebersihan data yang harus saya lakukan dulu (duplikat, format tanggal/angka, sel kosong).
2. Rumus [APLIKASI_SPREADSHEET] siap salin untuk setiap metrik yang dibutuhkan, lengkap dengan penjelasan tiap argumen.
3. Contoh skenario input kosong atau error (#DIV/0!, #N/A) dan cara membungkus rumusnya agar aman.
4. Tiga pertanyaan lanjutan untuk membedakan observasi angka dari dugaan penyebab.`,
    goodOutputSign:
      "Rumus langsung berjalan di Google Sheets/Excel tanpa syntax error, aman dari pembagian nol, dan tidak mengarang hasil hitungan manual.",
  },
  {
    slug: "tutor-belajar-topik-baru-interaktif",
    title: "Tutor Konsep Baru + Uji Pemahaman",
    category: "Kerja Harian",
    level: "Pemula",
    whenToUse:
      "Saat mempelajari konsep teknis atau domain baru dari nol dan ingin penjelasan bertahap dengan analogi lokal plus latihan aktif, bukan tembok teks panjang.",
    variables: ["TOPIK_BELAJAR", "LATAR_BELAKANG_SAYA", "TARGET_PRAKTIK"],
    template: `Ajari saya konsep [TOPIK_BELAJAR] dengan pendekatan aktif.
Latar belakang saya saat ini: [LATAR_BELAKANG_SAYA]
Target praktik yang ingin saya capai: [TARGET_PRAKTIK]

Ikuti struktur berikut:
1. Gambaran besar dalam 3 kalimat sederhana (tanpa jargon yang belum dijelaskan).
2. Satu analogi konkret dari aktivitas sehari-hari di Indonesia, sekaligus jelaskan batas di mana analogi itu tidak lagi berlaku.
3. Tiga kesalahan pemahaman yang paling sering dialami pemula.
4. Satu latihan mikro 5 menit dan 1 pertanyaan cek pemahaman. Berhenti setelah pertanyaan tersebut dan tunggu jawaban saya sebelum lanjut ke konsep berikutnya.`,
    goodOutputSign:
      "Penjelasan mudah dicerna tanpa menyederhanakan fakta secara keliru, dan sesi berhenti untuk menguji pemahamanmu secara aktif.",
  },
  {
    slug: "morning-brief-proactive-spec",
    title: "Spec Morning Brief & Inbox Triage (Always-On Agent)",
    category: "Kerja Harian",
    level: "Pemula",
    whenToUse:
      "Saat menyetel ringkasan pagi proaktif di always-on cloud agent (seperti Claude Duet, OpenAI dots, atau Tasks in Gemini) agar memilah email, kalender, dan chat penting tanpa mengirim balasan otomatis sembarangan.",
    variables: ["JAM_KIRIM_WIB", "KANAL_SUMBER", "KRITERIA_PRIORITAS_TINGGI", "BATAS_AKSI_OTOMATIS"],
    template: `Atur rutinitas Morning Brief harian setiap hari kerja pukul [JAM_KIRIM_WIB].

Sumber yang boleh dibaca (mode read-only): [KANAL_SUMBER]
Kriteria pesan prioritas tinggi: [KRITERIA_PRIORITAS_TINGGI]

Format laporan pagi (maksimal 220 kata):
1. Agenda hari ini: 3 jadwal terpenting beserta dokumen/link rapat terkait.
2. Inbox triage: daftar pesan mendesak (Pengirim | Inti Masalah | Saran Aksi).
3. Draft balasan: siapkan draft hanya untuk pesan prioritas tinggi (simpan di folder Draft).
4. Info ditunda: ringkas pesan non-mendesak dalam 2 baris saja.

Aturan keamanan keras:
- [BATAS_AKSI_OTOMATIS]
- DILARANG mengirim email, menghapus pesan, atau mengubah jadwal kalender tanpa persetujuan eksplisit saya terlebih dahulu.`,
    goodOutputSign:
      "Ringkasan pagi muat dalam 1 layar HP, pesan mendesak terpisah jelas dari noise, dan tidak ada satu pun pesan yang terkirim tanpa persetujuanmu.",
  },
  {
    slug: "pemula-privacy-audit-prompt",
    title: "Checklist Privasi Data & Pilih Mode AI yang Tepat",
    category: "Kerja Harian",
    level: "Pemula",
    whenToUse:
      "Sebelum mengunggah dokumen kerja atau pribadi ke alat AI, untuk mengecek data apa yang harus disamarkan serta memilih apakah cukup Chat biasa, Deep Research, Always-On Agent, atau Local LLM offline.",
    variables: ["JENIS_TUGAS_DAN_DOKUMEN", "ADA_DATA_PRIBADI_ATAU_RAHASIA", "KEBUTUHAN_DATA_TERBARU"],
    template: `Bantu saya menentukan cara kerja paling aman dan efisien sebelum memproses tugas berikut dengan AI:
- Jenis tugas & dokumen: [JENIS_TUGAS_DAN_DOKUMEN]
- Apakah memuat data pribadi/rahasia (KTP, rekening, kontrak NDA, kontak klien): [ADA_DATA_PRIBADI_ATAU_RAHASIA]
- Apakah butuh pencarian web terbaru atau berjalan otomatis di latar belakang: [KEBUTUHAN_DATA_TERBARU]

Berikan rekomendasi konkret dalam 4 poin:
1. Pilihan mode AI paling pas (Chat Biasa / Deep Research / Voice Live / Always-On Cloud Agent / Local LLM Offline) beserta alasannya.
2. Daftar bagian teks yang WAJIB disamarkan atau dihapus sebelum ditempel ke AI cloud.
3. Pengaturan privasi akun yang perlu saya cek dulu (seperti mematikan opsi pelatihan model / opt-out training).
4. Satu langkah verifikasi akhir sebelum hasil dipakai.`,
    goodOutputSign:
      "Kamu langsung tahu mode AI yang paling hemat dan aman, field sensitif mana yang harus dihapus, dan kapan sebaiknya memakai model lokal offline.",
  },

  // =========================================================================
  // 2. RISET & KONTEN (6)
  // =========================================================================
  {
    slug: "research-synthesis-evidence-matrix",
    title: "Research Synthesis & Evidence Matrix",
    category: "Riset & Konten",
    level: "Pemula",
    whenToUse:
      "Saat membandingkan beberapa artikel, laporan, atau dokumentasi produk agar kamu bisa memisahkan fakta bersumber dari opini sebelum mengambil keputusan.",
    variables: ["PERTANYAAN_KEPUTUSAN", "SUMBER_TERKUMPUL"],
    template: `Bantu saya menyintesis beberapa sumber untuk menjawab pertanyaan keputusan ini:
[PERTANYAAN_KEPUTUSAN]

Sumber yang tersedia:
[SUMBER_TERKUMPUL]

Susun output dalam 3 bagian:
1. Ringkasan eksekutif (maksimal 5 kalimat) yang langsung menjawab pertanyaan.
2. Matriks bukti (tabel): Klaim Utama | Sumber & Tanggal | Status (Sepakat / Konflik / Belum Terverifikasi) | Catatan Batasan.
3. Gap riset: maksimal 3 pertanyaan penting yang jawabannya belum ada di sumber di atas.

Aturan: Jangan menggabungkan opini penulis sebagai fakta. Jika dua sumber bertentangan, tampilkan keduanya secara berdampingan.`,
    goodOutputSign:
      "Setiap angka dan klaim merujuk ke sumber spesifik, konflik antar-sumber terlihat jelas, dan area yang belum terbukti tidak ditutup dengan tebakan.",
  },
  {
    slug: "editor-bahasa-indonesia-anti-slop",
    title: "Editor Bahasa Indonesia Natural (Anti-Slop)",
    category: "Riset & Konten",
    level: "Pemula",
    whenToUse:
      "Saat kamu punya draft tulisan dari AI atau catatan kasar yang terasa kaku, bertele-tele, atau terdengar seperti terjemahan Inggris lalu ingin dirapikan tanpa kehilangan suaramu.",
    variables: ["PLATFORM_TARGET", "PEMBACA_UTAMA", "TEKS_DRAFT"],
    template: `Edit teks berikut agar terbaca seperti ditulis praktisi Indonesia yang tajam untuk [PEMBACA_UTAMA] di [PLATFORM_TARGET].

Teks asli:
[TEKS_DRAFT]

Aturan penyuntingan:
- Pertahankan seluruh fakta, angka, dan sudut pandang asli penulis.
- Pangkas kalimat pembuka basa-basi, pengulangan ide, klise korporat, dan pola kontras generik khas teks AI.
- Ganti terjemahan kaku dengan kalimat aktif Bahasa Indonesia yang ringkas; pertahankan istilah teknis standar dalam Bahasa Inggris.
- Di bagian bawah, tulis 3 perubahan utama yang kamu lakukan dan tandai klaim mana yang masih butuh sumber fakta.`,
    goodOutputSign:
      "Tulisan lebih pendek 20–30%, ritme kalimat enak dibaca keras-keras, dan tidak ada klaim baru yang diselipkan diam-diam.",
  },
  {
    slug: "audit-klaim-dan-fact-check-draft",
    title: "Audit Klaim & Fact-Check Sebelum Publish",
    category: "Riset & Konten",
    level: "Pemula",
    whenToUse:
      "Sebelum menerbitkan artikel, thread X, newsletter, atau laporan publik agar setiap angka, tanggal, dan pernyataan teknis terverifikasi ke sumber primer.",
    variables: ["JENIS_KONTEN", "DRAFT_KONTEN"],
    template: `Lakukan audit klaim pada [JENIS_KONTEN] di bawah ini sebelum dipublikasikan.

Draft:
[DRAFT_KONTEN]

Susun laporan audit dalam bentuk tabel:
Kolom: Kutipan Klaim | Jenis (Angka / Nama Fitur / Regulasi / Perbandingan / Opini) | Tingkat Risiko (Tinggi / Sedang / Rendah) | Sumber Primer yang Wajib Dicek.

Aturan:
- Tandai kalimat yang terdengar seperti fakta padahal sebenarnya asumsi atau generalisasi berlebihan.
- Jangan mengonfirmasi kebenaran angka dari memorimu, fokus mendaftar apa saja yang harus saya buka sumber resminya.`,
    goodOutputSign:
      "Semua angka, tanggal, dan klaim fitur terekstrak rapi beserta sumber primer spesifik yang perlu kamu buka untuk verifikasi.",
  },
  {
    slug: "repurpose-satu-riset-ke-tiga-kanal",
    title: "Repurpose 1 Riset ke 3 Kanal Konten",
    category: "Riset & Konten",
    level: "Menengah",
    whenToUse:
      "Saat kamu sudah punya satu catatan riset atau artikel panjang yang kuat dan ingin menurunkannya ke beberapa kanal tanpa mengulang kalimat mentah.",
    variables: ["BAHAN_RISET_UTAMA", "AUDIENS_TARGET", "GAYA_SUARA"],
    template: `Ubah bahan riset utama berikut menjadi 3 format distribusi untuk [AUDIENS_TARGET] dengan gaya suara: [GAYA_SUARA].

Bahan riset utama:
[BAHAN_RISET_UTAMA]

Buat 3 aset dengan sudut pandang yang tetap setia pada fakta sumber:
1. Thread X / LinkedIn (5–6 poin pendek): pembuka tajam tanpa clickbait, 1 ide per poin, penutup berupa langkah praktik.
2. Outline Carousel 6 Slide: judul slide maksimal 7 kata + isi maksimal 25 kata per slide.
3. Draft Newsletter Ringkas (maksimal 220 kata): 1 masalah nyata, 1 insight inti, 1 contoh konkret, 1 tautan/pertanyaan penutup.

Dilarang menambah statistik atau klaim baru di luar bahan riset.`,
    goodOutputSign:
      "Ketiga format terasa alami untuk kanalnya masing-masing, tetap menjaga satu pesan inti, dan bebas angka karangan.",
  },
  {
    slug: "bedah-paper-dan-dokumentasi-teknis",
    title: "Ringkas Paper & Docs Teknis Tanpa Hilang Batasan",
    category: "Riset & Konten",
    level: "Menengah",
    whenToUse:
      "Saat membaca paper riset AI, whitepaper, atau dokumentasi rilis panjang dan ingin cepat menangkap mekanisme inti, hasil evaluasi, serta batasannya.",
    variables: ["LEVEL_PEMBACA", "TEKS_PAPER_ATAU_DOCS"],
    template: `Bedah dokumen teknis berikut untuk pembaca level [LEVEL_PEMBACA].

Dokumen:
[TEKS_PAPER_ATAU_DOCS]

Susun ringkasan terstruktur dalam 6 poin:
1. Masalah utama yang ingin diselesaikan (2 kalimat).
2. Cara kerja / arsitektur inti dalam langkah berurutan.
3. Bukti evaluasi & benchmark utama (kutip angka persis dari teks).
4. Keterbatasan, trade-off, dan kondisi di mana metode ini gagal.
5. Apa yang TIDAK boleh disimpulkan secara berlebihan dari dokumen ini.
6. Satu cara menerapkan idenya di proyek kecil minggu ini.`,
    goodOutputSign:
      "Ringkasan tidak melebih-lebihkan hasil paper, memisahkan kontribusi nyata dari batasan eksperimen, dan memberi implikasi praktis.",
  },
  {
    slug: "peta-kompetitor-berbasis-fakta",
    title: "Analisis Kompetitor Berbasis Bukti Publik",
    category: "Riset & Konten",
    level: "Menengah",
    whenToUse:
      "Saat membandingkan positioning, harga, dan fitur 2–4 produk pesaing dari halaman landing page, dokumentasi, atau ulasan publik yang sudah kamu kumpulkan.",
    variables: ["PRODUK_KITA", "DATA_KOMPETITOR", "SEGMEN_PELANGGAN"],
    template: `Bandingkan [PRODUK_KITA] terhadap kompetitor di bawah ini khusus untuk segmen [SEGMEN_PELANGGAN].

Data publik kompetitor (halaman produk, harga, ulasan):
[DATA_KOMPETITOR]

Susun output dalam 3 bagian:
1. Matriks perbandingan: Produk | Target Utama | Model Harga | Kekuatan Terlihat | Keluhan / Celah yang Muncul di Data.
2. Tiga peluang diferensiasi konkret yang paling masuk akal bagi [PRODUK_KITA].
3. Daftar klaim kompetitor yang masih perlu saya uji langsung (misalnya lewat akun free trial).

Aturan: Gunakan hanya informasi dari data yang saya berikan; tandai kolom dengan "Tidak ada di data" jika belum tersedia.`,
    goodOutputSign:
      "Perbandingan bersih dari spekulasi, menyoroti celah produk nyata dari data, dan menunjukkan bagian mana yang perlu dicek langsung.",
  },
  {
    slug: "deep-research-framing",
    title: "Framing Pertanyaan Deep Research Multi-Sumber",
    category: "Riset & Konten",
    level: "Pemula",
    whenToUse:
      "Sebelum menyalakan Deep Research Mode agar penelusuran puluhan sumber fokus ke pertanyaan keputusanmu, memprioritaskan dokumen primer, dan menampilkan sudut pandang pembanding.",
    variables: ["KEPUTUSAN_ATAU_TOPIK", "RENTANG_TAHUN_DATA", "SUMBER_YANG_DIPRIORITASKAN", "FORMAT_LAPORAN"],
    template: `Jalankan Deep Research untuk menjawab pertanyaan keputusan berikut:
[KEPUTUSAN_ATAU_TOPIK]

Batasan riset:
- Rentang waktu data yang relevan: [RENTANG_TAHUN_DATA]
- Prioritaskan sumber primer: [SUMBER_YANG_DIPRIORITASKAN] (hindari blog SEO generik atau opini tanpa data).

Susun laporan akhir dalam format [FORMAT_LAPORAN] dengan 4 bagian wajib:
1. Jawaban langsung & kesimpulan utama (maksimal 5 poin).
2. Bukti pendukung dengan tautan sumber dan tanggal publikasi di setiap klaim angka.
3. Sudut pandang kontra / risiko / batasan yang jarang dibahas.
4. Daftar informasi yang belum ditemukan atau datanya saling bertentangan antar-sumber.`,
    goodOutputSign:
      "Laporan Deep Research tidak melebar ke hal umum, menyertakan tautan dokumen resmi terbaru, dan jujur menampilkan konflik data antar-sumber.",
  },

  // =========================================================================
  // 3. GENAI KREATIF (6)
  // =========================================================================
  {
    slug: "creative-brief-dan-prompt-visual",
    title: "Creative Brief & Prompt Visual Terstruktur",
    category: "GenAI Kreatif",
    level: "Pemula",
    whenToUse:
      "Sebelum membuat gambar dengan model text-to-image agar komposisi, pencahayaan, palet warna, dan ruang kosong untuk teks terkendali sesuai kebutuhan desain.",
    variables: ["TUJUAN_ASET", "RASIO_DAN_PLATFORM", "MOOD_DAN_PALET", "HAL_YANG_DIHINDARI"],
    template: `Susun creative brief dan 3 variasi prompt image generation yang presisi.

Tujuan aset: [TUJUAN_ASET]
Platform & rasio gambar: [RASIO_DAN_PLATFORM]
Mood & palet warna brand: [MOOD_DAN_PALET]
Elemen yang dilarang muncul: [HAL_YANG_DIHINDARI]

Format output:
1. Arahan visual singkat: subjek utama, sudut kamera, pencahayaan, tekstur, dan area negatif (ruang kosong untuk teks overlay).
2. 3 variasi prompt Bahasa Inggris siap tempel (1: editorial bersih, 2: fotografi natural, 3: ilustrasi grafis) lengkap dengan rasio dan negative prompt.
3. Checklist QA 4 poin sebelum aset dipakai publik (termasuk cek artefak tangan/teks dan lisensi).`,
    goodOutputSign:
      "Prompt menyebut subjek, komposisi, cahaya, dan ruang teks secara eksplisit, bukan cuma tumpukan kata kunci gaya generik.",
  },
  {
    slug: "character-consistency-style-sheet",
    title: "Character Sheet & Konsistensi Visual Seri",
    category: "GenAI Kreatif",
    level: "Menengah",
    whenToUse:
      "Saat membuat maskot brand, komik edukasi, atau seri visual kampanye yang membutuhkan karakter dan gaya gambar konsisten lintas banyak adegan.",
    variables: ["DESKRIPSI_KARAKTER", "GAYA_VISUAL", "DAFTAR_ADEGAN"],
    template: `Buat panduan konsistensi karakter (character bible) agar visual tetap seragam di berbagai adegan.

Karakter inti: [DESKRIPSI_KARAKTER]
Gaya visual yang dikunci: [GAYA_VISUAL]
Adegan yang dibutuhkan: [DAFTAR_ADEGAN]

Susun output berisi:
1. Blok "Locked Attributes" (ciri fisik, pakaian, aksesori, dan palet hex/warna yang WAJIB muncul persis sama di setiap prompt).
2. Prompt lembar referensi (character turnaround sheet: tampak depan, samping, dan 3 ekspresi).
3. Prompt terpisah untuk setiap adegan di daftar dengan menempelkan blok Locked Attributes secara konsisten.
4. Tips menjaga konsistensi saat melakukan iterasi (seed, reference image, dan pembatasan perubahan satu variabel per percobaan).`,
    goodOutputSign:
      "Blok atribut tetap konsisten di semua prompt adegan sehingga karakter tidak berubah warna baju, rambut, atau gaya gambar.",
  },
  {
    slug: "script-dan-storyboard-video-pendek",
    title: "Script & Shot List Video Pendek (30–60 Detik)",
    category: "GenAI Kreatif",
    level: "Pemula",
    whenToUse:
      "Saat merancang Reels, TikTok, atau Shorts edukasi/produk yang padat ritme lengkap dengan arahan visual per shot, teks layar, dan voiceover natural.",
    variables: ["TOPIK_VIDEO", "DURASI_DETIK", "TARGET_PENONTON", "PESAN_INTI"],
    template: `Tulis script dan storyboard video pendek berdurasi [DURASI_DETIK] detik tentang [TOPIK_VIDEO].

Target penonton: [TARGET_PENONTON]
Satu pesan inti yang harus menempel: [PESAN_INTI]

Susun dalam tabel shot-by-shot:
Kolom: Detik | Visual / Gerakan Kamera | Teks di Layar (maks 6 kata) | Narasi Voiceover (Bahasa Indonesia lisan natural).

Aturan ketat:
- 3 detik pertama langsung masuk ke konflik, pertanyaan nyata, atau demonstrasi, dilarang membuka dengan "Halo guys, di video kali ini...".
- Total kata voiceover disesuaikan dengan ritme bicara santai (~2,2 kata/detik).
- Akhiri dengan satu CTA ringan yang nyambung dengan isi video.`,
    goodOutputSign:
      "Narasi terasa alami saat dibaca lantang, pas dengan batas durasi, dan setiap detik punya arahan visual yang bisa langsung direkam atau di-generate.",
  },
  {
    slug: "naskah-voiceover-dan-arahan-audio",
    title: "Naskah Voiceover & Arahan Text-to-Speech",
    category: "GenAI Kreatif",
    level: "Pemula",
    whenToUse:
      "Saat menyiapkan skrip narasi untuk direkam sendiri atau diproses dengan model Text-to-Speech (TTS) agar jeda, pelafalan istilah teknis, dan intonasinya tidak terdengar robotik.",
    variables: ["BAHAN_TEKS", "DURASI_TARGET", "KARAKTER_SUARA"],
    template: `Ubah teks tertulis berikut menjadi naskah voiceover siap baca / siap proses TTS dengan karakter suara: [KARAKTER_SUARA] (target durasi: [DURASI_TARGET]).

Bahan teks:
[BAHAN_TEKS]

Aturan adaptasi audio:
- Pecah kalimat panjang menjadi kalimat pendek (maksimal 14 kata) agar mudah diucapkan dalam satu tarikan napas.
- Tandai jeda natural dengan tanda baca jelas dan sisipkan penanda [JEDA 0.5s] di pergantian ide penting.
- Buat daftar ejaan fonetik untuk singkatan atau istilah Inggris agar tidak salah dilafalkan mesin TTS (contoh: SQL, API, Claude, MCP).
- Lampirkan 3 catatan arahan emosi/tempo untuk bagian pembuka, inti, dan penutup.`,
    goodOutputSign:
      "Naskah bebas kalimat belibet, istilah teknis punya panduan pelafalan, dan tempo jedanya natural saat dites di alat TTS.",
  },
  {
    slug: "ui-wireframe-dan-design-direction-brief",
    title: "Brief Arah Desain UI & Sistem Visual",
    category: "GenAI Kreatif",
    level: "Menengah",
    whenToUse:
      "Sebelum meminta AI coding/design tool membangun halaman web agar tampilannya punya hierarki visual jelas, kontras terbaca, dan tidak berakhir seperti template generik.",
    variables: ["JENIS_HALAMAN", "KARAKTER_BRAND", "KONTEN_UTAMA", "LARANGAN_VISUAL"],
    template: `Susun spesifikasi arah desain UI (design direction brief) untuk halaman: [JENIS_HALAMAN].

Karakter brand: [KARAKTER_BRAND]
Konten & aksi utama di halaman: [KONTEN_UTAMA]
Gaya yang dilarang: [LARANGAN_VISUAL]

Susun output dalam 5 bagian teknis:
1. Palet warna dengan kode hex & peran (background utama, surface sekunder, border, teks primer/sekunder, aksen) yang memenuhi kontras WCAG AA.
2. Pasangan tipografi (font UI/body + font mono/aksen) beserta skala ukuran H1, H2, body, dan caption.
3. Wireframe ASCII struktur layout untuk Desktop (1440px) dan Mobile (390px).
4. Daftar komponen kunci beserta state interaktifnya (default, hover, active, focus, empty).
5. Checklist anti-klise untuk mengecek hasil render sebelum rilis.`,
    goodOutputSign:
      "Brief memberi angka warna, ukuran tipografi, dan struktur layout konkret yang bisa langsung diterjemahkan ke Tailwind/CSS tanpa tebak-tebakan.",
  },
  {
    slug: "checklist-etika-lisensi-aset-genai",
    title: "Audit Hak Cipta & Kelaikan Komersial Aset GenAI",
    category: "GenAI Kreatif",
    level: "Pemula",
    whenToUse:
      "Sebelum menayangkan gambar, video, atau audio hasil GenAI untuk iklan berbayar, kemasan produk, atau proyek klien agar bebas risiko sengketa merek dan likeness.",
    variables: ["JENIS_ASET", "TOOLS_YANG_DIPAKAI", "KANAL_PENGGUNAAN"],
    template: `Buat audit risiko lisensi dan kelaikan publikasi untuk aset kreatif hasil AI berikut:
- Jenis aset: [JENIS_ASET]
- Tool & paket (Free/Paid) yang dipakai: [TOOLS_YANG_DIPAKAI]
- Kanal penggunaan (organik, iklan berbayar, klien, cetak): [KANAL_PENGGUNAAN]

Susun checklist pemeriksaan praktis mencakup:
1. Status hak pakai komersial yang wajib diverifikasi di Terms of Service tool terkait.
2. Pemeriksaan risiko kemiripan: merek dagang, logo tak sengaja, gaya artis spesifik, serta wajah atau suara orang nyata (likeness).
3. Pemeriksaan kualitas teknis (resolusi, artefak visual/audio, keterbacaan teks di layar ponsel).
4. Catatan transparansi/disclosure yang disarankan bila aset diserahkan ke klien.`,
    goodOutputSign:
      "Tim kreatif punya daftar cek risiko konkret sebelum publish dan tahu klausul lisensi mana yang wajib dikonfirmasi terlebih dahulu.",
  },

  // =========================================================================
  // 4. CONTEXT & SKILLS (6)
  // =========================================================================
  {
    slug: "context-engineering-brief",
    title: "Context Engineering Brief",
    category: "Context & Skills",
    level: "Pemula",
    whenToUse:
      "Saat memulai tugas kerja yang butuh akurasi tinggi dan kamu ingin mengunci peran, sumber fakta, batasan, serta format output sejak giliran pertama.",
    variables: [
      "TUJUAN_AKHIR",
      "AUDIENS",
      "SUMBER_DATA",
      "FORMAT_OUTPUT",
      "BATASAN_KERAS",
    ],
    template: `<context>
Tujuan akhir: [TUJUAN_AKHIR]
Pembaca/pengguna hasil: [AUDIENS]
Sumber data yang boleh dipakai:
[SUMBER_DATA]
</context>

<task>
Susun output yang langsung menjawab tujuan di atas dalam format:
[FORMAT_OUTPUT]
</task>

<rules>
- Gunakan hanya fakta dari <context>. Jangan menambah angka, tanggal, atau asumsi diam-diam.
- Jika ada informasi penting yang kurang, kumpulkan di bagian akhir berjudul "Perlu Konfirmasi".
- Batasan tambahan: [BATASAN_KERAS]
</rules>`,
    goodOutputSign:
      "Output mengikuti struktur persis seperti yang diminta, bebas kalimat basa-basi, dan secara jujur menandai informasi yang belum tersedia di sumber.",
  },
  {
    slug: "session-compaction-handoff",
    title: "Session Compaction & Handoff",
    category: "Context & Skills",
    level: "Pemula",
    whenToUse:
      "Ketika percakapan panjang mulai melambat atau model mulai melupakan instruksi awal (context rot), dan kamu ingin pindah ke sesi baru tanpa kehilangan status kerja.",
    variables: ["NAMA_PROYEK", "TARGET_BERIKUTNYA"],
    template: `Sesi ini sudah panjang dan akan dipindahkan ke thread baru untuk [NAMA_PROYEK].
Ringkas seluruh status kerja kita saat ini menjadi dokumen handoff padat (maksimal 250 kata) dengan 5 bagian wajib:

1. Keputusan yang sudah final (jangan dibahas ulang).
2. File, artefak, atau output yang sudah selesai dibuat beserta lokasinya.
3. Masalah, bug, atau pertanyaan yang masih terbuka.
4. Larangan dan batasan teknis yang tetap berlaku.
5. Satu langkah konkret pertama untuk target berikutnya: [TARGET_BERIKUTNYA].

Tulis ringkas dalam bullet point. Buang percobaan gagal yang sudah tidak relevan.`,
    goodOutputSign:
      "Ringkasan cukup ditempel ke sesi baru dan model langsung paham posisi kerja tanpa bertanya ulang keputusan lama.",
  },
  {
    slug: "agents-md-repo-starter",
    title: "AGENTS.md / CLAUDE.md Repo Starter",
    category: "Context & Skills",
    level: "Menengah",
    whenToUse:
      "Saat menyiapkan instruction file permanen di root repositori agar coding agent langsung memahami stack, perintah verifikasi, dan aturan tim tanpa kamu ulang setiap sesi.",
    variables: [
      "NAMA_REPO",
      "TECH_STACK",
      "PERINTAH_BUILD_TEST",
      "ATURAN_ARSITEKTUR",
      "LARANGAN_KERAS",
    ],
    template: `Buatkan file \`AGENTS.md\` yang ringkas (maksimal 120 baris) untuk repositori [NAMA_REPO].

Fakta repositori:
- Tech stack: [TECH_STACK]
- Perintah dev, lint, typecheck, dan test: [PERINTAH_BUILD_TEST]
- Pola arsitektur dan struktur folder: [ATURAN_ARSITEKTUR]
- Larangan keras (file sensitif, pola yang dilarang): [LARANGAN_KERAS]

Aturan penulisan:
- Gunakan kalimat imperatif langsung, tanpa paragraf pengantar panjang.
- Kelompokkan dalam 5 heading: Ringkasan Repo, Perintah Wajib, Konvensi Kode, Batasan Perubahan, dan Definisi Selesai.
- Jangan menulis nasihat umum seperti "tulis kode yang bersih"; semua aturan harus bisa dicek secara objektif.`,
    goodOutputSign:
      "File berada di bawah 120 baris, berisi perintah terminal persis yang bisa dijalankan agent, dan setiap larangannya spesifik serta terukur.",
  },
  {
    slug: "skill-md-workflow-builder",
    title: "SKILL.md Workflow Builder",
    category: "Context & Skills",
    level: "Menengah",
    whenToUse:
      "Ketika kamu punya prosedur kerja berulang (misalnya audit PR, migrasi komponen, atau rilis changelog) yang ingin dikemas menjadi Agent Skill agar dimuat hanya saat dibutuhkan.",
    variables: [
      "NAMA_SKILL",
      "PEMICU_AKTIVASI",
      "LANGKAH_PROSEDUR",
      "KRITERIA_SELESAI",
    ],
    template: `Susun file \`SKILL.md\` untuk skill bernama \`[NAMA_SKILL]\` dengan prinsip progressive disclosure.

Detail skill:
- Kapan skill ini harus dipakai (trigger): [PEMICU_AKTIVASI]
- Urutan langkah kerja: [LANGKAH_PROSEDUR]
- Bukti selesai (verification gate): [KRITERIA_SELESAI]

Struktur output wajib:
1. Frontmatter YAML (\`name\` dan \`description\` 2 kalimat yang menjelaskan kapan dipakai dan kapan TIDAK dipakai).
2. Daftar input yang wajib dikumpulkan sebelum eksekusi.
3. Prosedur bernomor dengan titik cek di setiap tahap.
4. Daftar kesalahan umum yang harus dihindari.
5. Checklist verifikasi akhir sebelum melapor selesai.`,
    goodOutputSign:
      "Frontmatter `description` cukup jelas untuk memicu aktivasi otomatis pada tugas yang tepat, tanpa memuat aturan tidak relevan di luar konteks tugas.",
  },
  {
    slug: "audit-instruction-hygiene",
    title: "Audit & Pangkas Instruction File (Anti Context Rot)",
    category: "Context & Skills",
    level: "Menengah",
    whenToUse:
      "Sebulan sekali saat `AGENTS.md`, `CLAUDE.md`, atau System Prompt tim mulai membengkak, berisi aturan usang, atau mulai sering diabaikan model.",
    variables: ["ISI_INSTRUCTION_FILE", "KONDISI_REPO_SAAT_INI"],
    template: `Audit instruction file berikut terhadap kondisi repositori saat ini agar kembali padat sinyal.

Instruction file saat ini:
[ISI_INSTRUCTION_FILE]

Ringkasan struktur folder & tooling repo aktual:
[KONDISI_REPO_SAAT_INI]

Hasilkan 4 bagian:
1. Daftar aturan yang saling bertentangan (kutip kedua barisnya).
2. Referensi folder, skrip, atau library yang sudah tidak ada.
3. Aturan gaya deterministik yang lebih tepat dipindah ke linter/formatter/tsconfig.
4. Versi hasil pemangkasan (target <= 100 baris) yang mempertahankan seluruh larangan kritis.`,
    goodOutputSign:
      "Panjang file menyusut minimal 30% tanpa kehilangan batasan penting, dan konflik instruksi terdeteksi sebelum membuat agent plin-plan.",
  },
  {
    slug: "desain-rag-chunking-dan-metadata",
    title: "Perancang Chunking & Metadata RAG",
    category: "Context & Skills",
    level: "Menengah",
    whenToUse:
      "Sebelum mengindeks kumpulan PDF, SOP, atau wiki ke sistem RAG agar potongan dokumen tidak memutus makna dan mudah difilter berdasarkan versi maupun izin.",
    variables: ["JENIS_KOLEKSI_DOKUMEN", "CONTOH_STRUKTUR_HALAMAN", "PERTANYAAN_UTAMA_USER"],
    template: `Rancang strategi ingestion RAG untuk koleksi dokumen berikut:
- Koleksi dokumen: [JENIS_KOLEKSI_DOKUMEN]
- Karakter struktur halaman (tabel, pasal, lampiran): [CONTOH_STRUKTUR_HALAMAN]
- Contoh pertanyaan pengguna: [PERTANYAAN_UTAMA_USER]

Susun blueprint teknis mencakup:
1. Langkah pembersihan sebelum chunking (duplikat, dokumen arsip, noise header/footer).
2. Strategi chunking (batas potong, ukuran token, overlap, dan contextual prefix judul/heading).
3. Skema metadata JSON untuk pre-filtering (versi, tanggal berlaku, kategori, hak akses).
4. Rekomendasi pencarian (hybrid search BM25 + embedding + re-ranking) dan 5 contoh pertanyaan uji negatif.`,
    goodOutputSign:
      "Skema metadata siap diimplementasikan di database, tabel tidak terpotong di tengah, dan kasus dokumen usang sudah ditangani sejak awal.",
  },

  // =========================================================================
  // 5. CODING & REVIEW (6)
  // =========================================================================
  {
    slug: "spec-first-implementation-plan",
    title: "Spec-First Implementation Plan",
    category: "Coding & Review",
    level: "Menengah",
    whenToUse:
      "Sebelum meminta coding agent mengubah banyak file, agar kamu dan agent menyepakati kontrak data, scope file, serta rencana verifikasi terlebih dahulu.",
    variables: [
      "FITUR_ATAU_PERUBAHAN",
      "FILE_TERKAIT",
      "BATASAN_STACK",
      "PERINTAH_VERIFIKASI",
    ],
    template: `Jangan edit file apa pun dulu. Kita pakai alur Spec-First untuk: [FITUR_ATAU_PERUBAHAN].

Konteks repo:
- File yang perlu dibaca terlebih dahulu: [FILE_TERKAIT]
- Batasan teknis & desain: [BATASAN_STACK]

Susun rencana ringkas berisi:
1. Asumsi dan edge case yang perlu diklarifikasi (jika ada).
2. Daftar pasti file yang akan dibuat/diubah dan tanggung jawab tiap file.
3. Kontrak tipe data / antarmuka fungsi yang berubah.
4. Urutan langkah eksekusi dalam potongan kecil.
5. Cara verifikasi setelah selesai menggunakan: [PERINTAH_VERIFIKASI].

Berhenti setelah rencana selesai dan tunggu persetujuan saya sebelum menulis kode.`,
    goodOutputSign:
      "Agent membaca file asli dulu, menyebut nama file dan fungsi secara presisi, dan tidak langsung mengedit codebase sebelum rencananya disetujui.",
  },
  {
    slug: "adversarial-diff-anti-slop-review",
    title: "Adversarial Diff & Anti-Slop Review",
    category: "Coding & Review",
    level: "Menengah",
    whenToUse:
      "Setelah coding agent selesai membuat perubahan atau sebelum kamu merge PR, untuk menangkap bug tersembunyi, kode sampah, atau perubahan di luar scope.",
    variables: ["TUJUAN_PR", "GIT_DIFF_ATAU_FILE"],
    template: `Bertindak sebagai reviewer senior yang skeptis terhadap kode hasil AI.
Tujuan perubahan ini: [TUJUAN_PR]

Diff / kode yang perlu diperiksa:
[GIT_DIFF_ATAU_FILE]

Audit hanya temuan nyata (jangan beri pujian kosong):
1. Bug logika, race condition, atau edge case yang belum ditangani.
2. Risiko keamanan, kebocoran data, atau validasi input yang hilang.
3. AI slop: abstraksi berlebihan, duplikasi kode, komentar tidak berguna, atau file di luar scope tujuan PR.
4. Test yang hilang untuk membuktikan perubahan benar-benar bekerja.

Format per temuan: [Severity: Kritis/Sedang/Kecil] | File & Baris | Akar Masalah | Saran Perbaikan Minimal.`,
    goodOutputSign:
      "Setiap temuan menunjuk baris kode spesifik dan dampak nyatanya, bukan daftar saran gaya kosmetik yang generik.",
  },
  {
    slug: "evidence-based-debug-test-first",
    title: "Evidence-Based Debug & Test-First Fix",
    category: "Coding & Review",
    level: "Menengah",
    whenToUse:
      "Saat menghadapi bug yang sulit direproduksi atau ketika agent sebelumnya hanya menebak-nebak dan merusak bagian kode lain.",
    variables: [
      "PESAN_ERROR_STACK_TRACE",
      "LANGKAH_REPRODUKSI",
      "FILE_DICURIGAI",
      "PERINTAH_TEST",
    ],
    template: `Kita akan memperbaiki bug dengan pendekatan berbasis bukti.

Bukti error:
[PESAN_ERROR_STACK_TRACE]

Langkah reproduksi:
[LANGKAH_REPRODUKSI]

File terkait: [FILE_DICURIGAI]

Ikuti urutan wajib ini:
1. Rumuskan maksimal 3 hipotesis akar masalah dan tunjukkan bukti yang membedakan ketiganya.
2. Konfirmasi akar masalah pasti dari kode atau log sebelum mengubah logika.
3. Tulis test reproduksi yang gagal dulu (failing test) untuk mengunci bug.
4. Terapkan patch paling minimal tanpa merombak kode di luar cakupan bug.
5. Jalankan \`[PERINTAH_TEST]\` dan laporkan hasilnya.`,
    goodOutputSign:
      "Agent membuktikan bug lewat failing test terlebih dahulu, lalu memperbaiki akar masalahnya dengan diff kecil tanpa menyentuh file tak terkait.",
  },
  {
    slug: "generator-test-cases-edge-case",
    title: "Test Matrix & Edge-Case Generator",
    category: "Coding & Review",
    level: "Menengah",
    whenToUse:
      "Setelah menyelesaikan spesifikasi fitur atau sebelum refactor modul penting agar pengujian mencakup input kosong, batas nilai, dan izin akses, bukan hanya happy path.",
    variables: ["NAMA_FITUR_ATAU_FUNGSI", "KONTRAK_INPUT_OUTPUT", "FRAMEWORK_TEST"],
    template: `Susun daftar dan kode unit/integration test memakai [FRAMEWORK_TEST] untuk: [NAMA_FITUR_ATAU_FUNGSI].

Kontrak perilaku (input, output, aturan bisnis):
[KONTRAK_INPUT_OUTPUT]

Wajib mencakup 5 kategori pengujian:
1. Happy path utama.
2. Boundary & input kosong (string kosong, spasi saja, nol, nilai maksimum, karakter khusus).
3. Invalid input & format rusak (pastikan mengembalikan error terstruktur, bukan crash 500).
4. Otorisasi / permission (pengguna tanpa hak akses ditolak).
5. Idempotency atau kondisi duplikat (jika relevan).

Aturan: Jangan men-mock fungsi inti yang justru sedang diuji. Buat nama test menjelaskan perilaku bisnis dengan jelas.`,
    goodOutputSign:
      "Test langsung bisa dijalankan di runner proyek, benar-benar gagal jika logika inti rusak, dan menangkap edge case nyata.",
  },
  {
    slug: "refactor-aman-tanpa-ubah-perilaku",
    title: "Refactor Terkendali Tanpa Mengubah Perilaku",
    category: "Coding & Review",
    level: "Lanjutan",
    whenToUse:
      "Saat harus merapikan file legacy yang terlalu panjang atau duplikat tanpa mematahkan fungsi produksi yang sudah berjalan.",
    variables: ["FILE_TARGET_REFACTOR", "MASALAH_KODE_SAAT_INI", "PERINTAH_TEST_EXISTING"],
    template: `Kita akan melakukan refactor aman pada [FILE_TARGET_REFACTOR].
Masalah yang ingin dibereskan: [MASALAH_KODE_SAAT_INI]

Aturan keras refactor:
- DILARANG mengubah perilaku eksternal, signature public API, atau menambah fitur baru dalam PR ini.
- Sebelum menyentuh kode, cek apakah test saat ini (\`[PERINTAH_TEST_EXISTING]\`) lulus dan catat bagian mana yang belum punya characterization test.
- Pecah refactor menjadi maksimal 3 langkah kecil yang masing-masing bisa diverifikasi hijau.
- Setelah selesai, sajikan ringkasan: baris dihapus vs ditambah, fungsi yang diekstrak, dan hasil \`[PERINTAH_TEST_EXISTING]\`.`,
    goodOutputSign:
      "Semua test lama tetap hijau, perilaku publik 100% identik, dan kompleksitas kode benar-benar berkurang tanpa abstraksi berlebihan.",
  },
  {
    slug: "audit-keamanan-api-dan-fitur-ai",
    title: "Audit Keamanan Endpoint & Integrasi LLM",
    category: "Coding & Review",
    level: "Lanjutan",
    whenToUse:
      "Sebelum merilis endpoint API baru atau fitur yang memanggil LLM/tool eksternal untuk memburu celah auth, kebocoran secret, prompt injection, dan penyalahgunaan biaya.",
    variables: ["RINGKASAN_ARSITEKTUR", "KODE_ROUTE_ATAU_HANDLER"],
    template: `Lakukan audit keamanan praktis terhadap fitur/endpoint berikut sebelum rilis produksi.

Arsitektur singkat: [RINGKASAN_ARSITEKTUR]
Kode handler / integrasi:
[KODE_ROUTE_ATAU_HANDLER]

Periksa secara sistematis 6 vektor risiko:
1. Autentikasi, otorisasi, dan potensi IDOR (akses data milik user lain).
2. Validasi skema input & output (SQL/NoSQL injection, XSS, insecure output handling).
3. Kebocoran secret, API key, atau PII ke log, error message, maupun bundle client.
4. Prompt injection (jika membaca input user atau dokumen eksternal) dan excessive agency pada tool call.
5. Abuse biaya: ketiadaan rate limit, batas ukuran input, atau batas \`max_tokens\`.
6. Rekomendasi patch prioritas tertinggi dengan potongan kode perbaikannya.`,
    goodOutputSign:
      "Temuan diprioritaskan dari risiko paling berdampak (bukan checklist teoritis) dan disertai kode mitigasi yang langsung bisa diterapkan.",
  },

  // =========================================================================
  // 6. AGENT, BISNIS & EVAL (6)
  // =========================================================================
  {
    slug: "structured-json-extractor",
    title: "Structured JSON Extractor",
    category: "Agent, Bisnis & Eval",
    level: "Menengah",
    whenToUse:
      "Saat mengubah teks tidak terstruktur (email, invoice, form, chat pelanggan) menjadi JSON konsisten yang siap masuk ke API, database, atau automasi.",
    variables: ["SKEMA_JSON", "TEKS_MENTAH"],
    template: `Ekstrak informasi dari teks mentah di bawah menjadi JSON valid yang persis mengikuti skema berikut:
[SKEMA_JSON]

Aturan ketat:
- Kembalikan HANYA objek JSON murni tanpa blok penjelasan tambahan.
- Jika nilai sebuah field tidak ditemukan di teks mentah, isi \`null\` (jangan menebak atau mengarang).
- Pertahankan format tanggal ISO 8601 (\`YYYY-MM-DD\`) dan angka tanpa simbol mata uang.
- Tambahkan field \`confidence_notes\` berisi daftar field yang ambigu (kosongkan array \`[]\` jika semua jelas).

Teks mentah:
[TEKS_MENTAH]`,
    goodOutputSign:
      "Output lolos `JSON.parse()` dan validasi skema pada percobaan pertama, serta mengisi `null` secara jujur untuk field yang memang kosong.",
  },
  {
    slug: "mcp-tool-permission-spec",
    title: "MCP Tool & Permission Spec",
    category: "Agent, Bisnis & Eval",
    level: "Lanjutan",
    whenToUse:
      "Sebelum menghubungkan MCP server baru (database, GitHub, email, filesystem) ke agent agar izin akses tetap minimal dan aman dari penyalahgunaan.",
    variables: ["NAMA_INTEGRASI", "TUJUAN_AGENT", "DATA_SENSITIF"],
    template: `Susun spesifikasi keamanan untuk menghubungkan MCP server \`[NAMA_INTEGRASI]\` guna membantu agent melakukan: [TUJUAN_AGENT].
Data sensitif yang ada di sistem: [DATA_SENSITIF].

Buat tabel dan checklist berisi:
1. Daftar tool yang diizinkan (pisahkan \`read-only\` vs \`write\`).
2. Batasan argumen wajib (folder allowlist, tabel terbatas, batas jumlah baris, atau rate limit).
3. Aksi yang WAJIB berhenti untuk persetujuan manusia (Human-in-the-Loop).
4. Skenario serangan Prompt Injection atau Tool Poisoning yang mungkin muncul dan cara mitigasinya.
5. Informasi minimum yang wajib dicatat di audit log tiap kali tool dipanggil.`,
    goodOutputSign:
      "Default izin dimulai dari mode read-only, aksi destruktif memiliki gerbang persetujuan manusia, dan jalur kebocoran data sensitif terpetakan jelas.",
  },
  {
    slug: "multi-agent-swarm-decomposition",
    title: "Multi-Agent Swarm Decomposition",
    category: "Agent, Bisnis & Eval",
    level: "Lanjutan",
    whenToUse:
      "Ketika tugas besar layak dipecah ke beberapa worker agent paralel dan kamu perlu memastikan tidak ada bentrokan file (file collision) serta ada jalur verifikasi.",
    variables: ["TUJUAN_BESAR", "DAFTAR_MODUL_ATAU_FILE", "DEFINISI_SELESAI"],
    template: `Rancang rencana delegasi multi-agent untuk pekerjaan berikut:
Tujuan: [TUJUAN_BESAR]
Area kode/dokumen terlibat: [DAFTAR_MODUL_ATAU_FILE]
Definisi selesai: [DEFINISI_SELESAI]

Buat blueprint dengan 4 bagian:
1. Cek kelayakan: apakah tugas ini benar-benar lebih cepat paralel, atau cukup 1 agent?
2. Kontrak antarmuka bersama (shared types/API) yang harus dikunci sebelum worker mulai.
3. Pembagian worker (maksimal 4 worker): nama peran, daftar file EKSKLUSIF yang boleh diedit (zero overlap), dan output wajib.
4. Brief untuk 1 Verifier independen (hanya baca + jalankan tes/build, tidak ikut mengedit fitur).`,
    goodOutputSign:
      "Tidak ada satu pun file yang dimiliki dua worker sekaligus, kontrak tipe dikunci di awal, dan kriteria lulus verifier bisa diverifikasi secara objektif.",
  },
  {
    slug: "llm-as-a-judge-eval-rubric",
    title: "LLM-as-a-Judge Eval Rubric",
    category: "Agent, Bisnis & Eval",
    level: "Lanjutan",
    whenToUse:
      "Saat kamu ingin menilai kualitas output prompt atau agent secara otomatis lintas puluhan kasus uji menggunakan rubrik biner (LULUS/GAGAL) yang konsisten.",
    variables: [
      "TUGAS_SISTEM",
      "KRITERIA_WAJIB",
      "INPUT_UJI",
      "OUTPUT_YANG_DINILAI",
    ],
    template: `Kamu adalah evaluator objektif untuk sistem AI dengan tugas: [TUGAS_SISTEM].

Nilai output di bawah berdasarkan kriteria wajib ini:
[KRITERIA_WAJIB]

Input uji:
[INPUT_UJI]

Output yang dinilai:
[OUTPUT_YANG_DINILAI]

Kembalikan penilaian dalam format JSON:
{
  "verdict": "PASS" | "FAIL",
  "checks": [
    { "criterion": "nama kriteria", "passed": true | false, "evidence": "kutipan singkat dari output" }
  ],
  "fatal_failure": "isi jika ada halusinasi, kebocoran data, atau pelanggaran aturan keras; jika tidak ada isi null"
}

Jangan memberi nilai tinggi hanya karena gaya bahasa rapi. Jika satu kriteria wajib gagal, verdict wajib "FAIL".`,
    goodOutputSign:
      "Penilaian menyertakan kutipan bukti dari output, tegas menjatuhkan FAIL saat ada klaim tak berdasar, dan konsisten saat dijalankan ulang.",
  },
  {
    slug: "audit-bottleneck-operasional-bisnis",
    title: "Audit Bottleneck Bisnis & Rencana Pilot AI",
    category: "Agent, Bisnis & Eval",
    level: "Menengah",
    whenToUse:
      "Saat pemilik UMKM, konsultan, atau manajer ops ingin memilih 1 proses kerja yang paling layak dijadikan pilot AI 14 hari sebelum mengeluarkan biaya langganan.",
    variables: ["PROFIL_BISNIS", "DAFTAR_PROSES_RUTIN", "BATASAN_PRIVASI"],
    template: `Audit peluang penerapan AI yang realistis untuk bisnis berikut:
- Profil bisnis & ukuran tim: [PROFIL_BISNIS]
- Proses rutin yang paling menyita waktu: [DAFTAR_PROSES_RUTIN]
- Data sensitif / batasan privasi: [BATASAN_PRIVASI]

Susun rekomendasi konkret:
1. Matriks prioritas: Proses | Jam/Minggu | Risiko Error | Layak AI? (Ya/Sebagian/Lebih Baik Kode Biasa).
2. Pilih 1 pilot terbaik berdurasi 14 hari beserta alur Input -> Langkah AI -> Titik Review Manusia -> Output.
3. Daftar metrik baseline yang wajib dicatat sebelum pilot dimulai (waktu, error rate, biaya).
4. Satu peringatan risiko utama yang bisa menggagalkan adopsi tim.`,
    goodOutputSign:
      "Rekomendasi memilih proses kecil yang terukur, berani menyarankan 'lebih baik kode/spreadsheet biasa' jika tidak butuh LLM, dan punya angka baseline jelas.",
  },
  {
    slug: "scope-of-work-dan-case-study-proyek-ai",
    title: "Scope of Work & Proposal Proyek AI Realistis",
    category: "Agent, Bisnis & Eval",
    level: "Menengah",
    whenToUse:
      "Saat merumuskan batas pekerjaan, acceptance criteria, tanggung jawab biaya API, dan dokumen handover untuk proyek klien atau tim internal.",
    variables: ["MASALAH_OPERASIONAL", "DELIVERABLES_INTI", "DURASI_PROYEK", "KASUS_UJI_SERAH_TERIMA"],
    template: `Susun draft Scope of Work (SOW) satu halaman yang jernih untuk proyek AI berikut:
- Masalah operasional: [MASALAH_OPERASIONAL]
- Deliverables inti: [DELIVERABLES_INTI]
- Estimasi durasi: [DURASI_PROYEK]
- Patokan pengujian serah terima: [KASUS_UJI_SERAH_TERIMA]

Wajib memuat 6 bagian tegas:
1. Ringkasan tujuan (fokus pada output operasional, tanpa janji angka omzet di luar kendali teknis).
2. Daftar deliverables konkret + SOP penggunaan untuk tim.
3. Daftar OUT-OF-SCOPE (minimal 4 hal yang eksplisit tidak termasuk).
4. Kepemilikan akun, privasi data, dan tanggung jawab biaya token API.
5. Acceptance criteria berbasis kasus uji nyata.
6. Batas dukungan pasca-serah terima (masa garansi bug vs perawatan bulanan).`,
    goodOutputSign:
      "Batas pekerjaan dan tanggung jawab biaya API tertulis hitam di atas putih sehingga melindungi kedua belah pihak dari scope creep.",
  },
  {
    slug: "always-on-routine-guardrail",
    title: "Blueprint Event-Triggered Routine & Guardrail Matrix",
    category: "Agent, Bisnis & Eval",
    level: "Menengah",
    whenToUse:
      "Saat merancang Routine otomatis berbasis event (email masuk, issue GitHub, pesan WhatsApp/Slack) di always-on cloud agent seperti Grok Bot atau Meta Muse lengkap dengan batas izin aman.",
    variables: ["NAMA_ROUTINE", "EVENT_PEMICU", "AKSI_DRAFT_OTOMATIS", "AKSI_WAJIB_APPROVAL"],
    template: `Rancang spesifikasi Routine event-triggered yang aman untuk always-on cloud agent.

Nama Routine: [NAMA_ROUTINE]
Event pemicu (trigger): [EVENT_PEMICU]
Aksi baca/draft yang boleh berjalan otomatis: [AKSI_DRAFT_OTOMATIS]
Aksi berdampak besar yang WAJIB berhenti untuk approval manusia: [AKSI_WAJIB_APPROVAL]

Susun blueprint dalam 5 blok tegas:
1. Syarat aktivasi & filter anti-spam (kapan event diabaikan agar tidak boros eksekusi).
2. Alur kerja langkah demi langkah di cloud VM / tools terhubung.
3. Matriks izin: Read-Only Otomatis | Draft/Sandbox | Wajib Konfirmasi Manusia | Hard Deny.
4. Langkah cadangan (fallback) jika sumber/API error atau konteks ambigu.
5. Format ringkasan notifikasi approval (maksimal 5 baris) agar saya bisa memutuskan Setujui/Tolak dalam 10 detik.`,
    goodOutputSign:
      "Routine punya filter pemicu ketat, tidak bisa mengeksekusi aksi eksternal permanen secara diam-diam, dan mengirim ringkasan approval yang padat.",
  },
];
