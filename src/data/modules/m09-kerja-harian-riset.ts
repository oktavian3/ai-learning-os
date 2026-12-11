import type { CourseModule } from "../types";

export const m09KerjaHarianRiset: CourseModule = {
  number: 3,
  slug: "kerja-harian-riset",
  title: "Kerja Harian, Riset & Konten",
  description:
    "Pakai AI secara sistematis untuk riset bersumber primer, menulis Bahasa Indonesia yang natural, mengolah rapat dan spreadsheet, sampai membangun sistem konten tanpa mulai dari nol.",
  level: "Pemula",
  icon: "glossary-book",
  track: "GenAI & Konten",
  outcomes: [
    "Menyusun riset berbasis sumber primer dengan matriks bukti yang bisa diaudit",
    "Menulis email, dokumen, dan artikel Bahasa Indonesia tanpa gaya kaku atau klise AI",
    "Mengubah catatan rapat, spreadsheet, dan 1 riset utama menjadi paket konten terukur",
  ],
  lessons: [
    {
      code: "M3.1",
      slug: "riset-sumber-primer-anti-halusinasi",
      title: "Riset Sumber Primer Anti-Halusinasi",
      summary:
        "Riset yang cepat tetap tidak berguna kalau sumbernya kabur atau kedaluwarsa. Pelajari alur menyusun pertanyaan riset, memprioritaskan sumber primer, dan membangun matriks bukti.",
      level: "Pemula",
      readMinutes: 8,
      takeaways: [
        "Merumuskan pertanyaan riset yang terhubung langsung ke keputusan nyata",
        "Memisahkan sumber primer, sumber sekunder, dan opini sebelum masuk ke AI",
        "Menggunakan Evidence Matrix untuk mengaudit klaim, tanggal, dan kontra-bukti",
      ],
      sections: [
        {
          id: "mulai-dari-pertanyaan-keputusan",
          heading: "Mulai dari pertanyaan keputusan, bukan topik lebar",
          paragraphs: [
            "Banyak sesi riset dengan AI mentok jadi rangkuman ensiklopedia panjang yang tidak membantu mengambil keputusan. Akar masalahnya sederhana: pertanyaannya terlalu lebar, misalnya 'riset pasar kopi susu di Indonesia'.",
            "Riset yang tajam selalu terikat pada keputusan konkret dan batasan waktu. Bandingkan dengan pertanyaan ini: 'Bandingkan skema harga, porsi, dan kanal penjualan 4 brand kopi siap minum di Jakarta selama 12 bulan terakhir untuk menentukan positioning produk baru.' Ketika tujuan dan batasannya jelas, kamu langsung tahu data apa yang harus dicari dan data mana yang cukup diabaikan.",
          ],
          diagram: {
            id: "daily-research-loop",
            caption:
              "Alur riset harian bersumber: pertanyaan keputusan, sumber primer, matriks bukti, lalu verifikasi.",
          },
          bullets: [
            "Tentukan 1 keputusan utama yang ingin dibantu oleh riset ini.",
            "Pecah menjadi 3–4 sub-pertanyaan spesifik yang bisa dijawab dengan data, bukan hanya opini.",
            "Kunci rentang tanggal data (misalnya 2025–2026) agar angka lama tidak ikut tercampur.",
          ],
        },
        {
          id: "hierarki-sumber-dan-grounding",
          heading: "Hierarki sumber: utamakan dokumen primer",
          paragraphs: [
            "Alat pencarian berbantuan AI bisa menarik puluhan tautan dalam hitungan detik, tetapi tidak semua tautan punya bobot yang sama. Artikel blog SEO atau rangkuman media sosial sering hanya mengutip ulang laporan lama tanpa menyertakan konteks metode pengukurannya.",
            "Biasakan memberi aturan hierarki sumber kepada AI: nomor satu adalah sumber primer (dokumentasi resmi produk, laporan keuangan, regulasi, changelog, data survei asli), nomor dua adalah laporan media kredibel yang menautkan data primer, dan paling akhir adalah opini pihak ketiga yang wajib diberi label opini.",
          ],
          callout: {
            label: "Kesalahan Umum",
            text: "Menyalin kesimpulan dari fitur web search AI lalu langsung membuang tautan sumbernya. Jika atasan atau klien menanyakan dari mana sebuah angka berasal, kamu tidak lagi punya jejak pembuktiannya.",
          },
        },
        {
          id: "matriks-bukti-anti-halusinasi",
          heading: "Membangun Evidence Matrix yang bisa diaudit",
          paragraphs: [
            "Cara paling rapi menyimpan hasil riset adalah meminta AI mengubah kumpulan sumbermu menjadi matriks bukti (Evidence Matrix). Matriks ini memaksa setiap klaim berdampingan dengan sumber, tanggal publikasi, kontra-bukti, serta celah informasi yang belum terjawab.",
          ],
          block: {
            title: "Prompt Sintesis Riset & Evidence Matrix",
            kind: "prompt",
            description:
              "Tempelkan potongan dari 2–5 sumber primer yang sudah kamu kumpulkan agar AI menyusun matriks bukti tanpa mengarang.",
            variables: ["PERTANYAAN_KEPUTUSAN", "KUMPULAN_SUMBER"],
            code: `Saya perlu mengambil keputusan berbasis bukti untuk pertanyaan: [PERTANYAAN_KEPUTUSAN].

Analisis bahan di dalam <sources> dan susun output dalam 3 bagian:
1. Evidence Matrix (tabel): Klaim Utama | Nama Sumber & Tanggal | Tipe (Primer/Sekunder) | Status (Sepakat / Konflik / Perlu Cek)
2. Kontra-Bukti & Gap Data: poin penting apa yang belum dijawab atau saling bertentangan di sumber-sumber tersebut.
3. Ringkasan Keputusan Bersyarat: maksimal 4 poin rekomendasi lengkap dengan asumsi yang mendasarinya.

Aturan ketat:
- Jangan menutup celah data dengan tebakan. Jika informasi tidak ada di <sources>, tulis eksplisit "[BELUM ADA DATA]".

<sources>
[KUMPULAN_SUMBER]
</sources>`,
          },
        },
      ],
      practiceTask:
        "Pilih satu topik perbandingan nyata (misalnya memilih 2 vendor SaaS atau 2 skema harga kompetitor), kumpulkan teks dari halaman resmi keduanya, lalu jalankan prompt Evidence Matrix di atas untuk menemukan minimal 2 celah data yang masih perlu dicek.",
      relatedGlossarySlugs: ["grounding", "hallucination", "context-engineering"],
      quiz: [
        {
          question:
            "Kenapa sumber primer harus diprioritaskan di atas rangkuman blog atau thread media sosial saat riset dengan AI?",
          options: [
            "Karena sumber primer selalu lebih pendek sehingga hemat token",
            "Karena sumber primer memuat angka, definisi, dan tanggal asli tanpa distorsi kutipan ulang",
            "Karena LLM tidak bisa membaca artikel blog",
            "Karena sumber primer tidak pernah perlu dicek tanggalnya",
          ],
          correctIndex: 1,
          explanation:
            "Sumber primer seperti dokumentasi resmi, regulasi, atau laporan asli meminimalkan distorsi tafsir dan memastikan angka serta tanggalnya bisa dipertanggungjawabkan.",
        },
        {
          question:
            "Apa fungsi utama kolom 'Kontra-Bukti & Gap Data' dalam sebuah Evidence Matrix?",
          options: [
            "Memperpanjang laporan agar terlihat komprehensif",
            "Membuat LLM otomatis mencari data tambahan ke database internal",
            "Menunjukkan konflik antar sumber dan hal yang belum terbukti agar keputusan tidak diambil secara buta",
            "Menggantikan kebutuhan review manusia",
          ],
          correctIndex: 2,
          explanation:
            "Menampilkan celah data dan konflik antar sumber mencegah kamu menarik kesimpulan terlalu percaya diri dari bukti yang belum lengkap.",
        },
      ],
    },
    {
      code: "M3.2",
      slug: "menulis-bahasa-indonesia-natural",
      title: "Menulis Bahasa Indonesia Natural & Tanpa Gaya Robot",
      summary:
        "Tulisan AI berbahasa Indonesia sering terdengar seperti terjemahan kaku penuh basa-basi. Pelajari cara merancang tone guide singkat, menyuntikkan contoh gaya asli, dan mengedit tanpa menghilangkan suaramu.",
      level: "Pemula",
      readMinutes: 7,
      takeaways: [
        "Mengidentifikasi 4 pola bahasa yang langsung menandai sebuah teks sebagai tulisan mentah AI",
        "Menyusun tone guide 5 baris yang konkret bagi pembaca Indonesia",
        "Menggunakan AI sebagai editor tajam yang merapikan struktur tanpa menghapus fakta dan karakter tulisan",
      ],
      sections: [
        {
          id: "ciri-tulisan-mentah-ai",
          heading: "Kenapa tulisan AI Bahasa Indonesia mudah ketahuan",
          paragraphs: [
            "Pembaca Indonesia sangat cepat mengenali teks yang disalin mentah dari chatbot. Ciri utamanya bukan kesalahan tata bahasa, melainkan ritme yang terlalu seragam, pembukaan klise yang berputar-putar, dan terjemahan harfiah dari idiom bahasa Inggris.",
            "Contohnya kalimat pembuka yang selalu membahas tren global sebelum masuk ke inti pesan, pemakaian kata sifat berlebihan tanpa bukti, atau struktur kalimat pasif beruntun yang tidak pernah diucapkan orang saat berbicara normal. Semakin umum instruksimu ('buat artikel yang menarik dan profesional'), semakin kental pola generik ini muncul.",
          ],
          bullets: [
            "Pembukaan berputar-putar: menghabiskan satu paragraf penuh sebelum menyampaikan maksud utama.",
            "Terjemahan kaku: frasa idiom bahasa Inggris yang dipaksakan kata per kata ke Bahasa Indonesia.",
            "Klaim bombastis tanpa angka: terlalu banyak kata 'optimal', 'signifikan', dan 'komprehensif' tanpa contoh konkret.",
          ],
        },
        {
          id: "tone-guide-dan-contoh-suara",
          heading: "Tone guide singkat plus 1 contoh asli buatanmu",
          paragraphs: [
            "Untuk mematahkan gaya robot, jangan cuma menulis 'gaya santai' atau 'gaya formal'. Berikan tiga patokan yang bisa diukur: sapaan yang dipakai (`kamu` vs `Bapak/Ibu` vs `Mas/Mbak`), batas panjang kalimat dan total kata, serta satu paragraf contoh tulisan aslimu yang paling sesuai dengan kanal target (WhatsApp, email kerja, blog, atau memo tim).",
            "Saat model melihat ritme contoh tulisanmu secara langsung, ia otomatis meniru panjang kalimat, pilihan kosakata, dan tingkat keakraban yang jauh lebih meyakinkan daripada sekadar membaca daftar sifat gaya.",
          ],
          callout: {
            label: "Aturan Praktis",
            text: "Gunakan alur dua tahap: tahap 1 susun kerangka dan poin fakta bersama AI; tahap 2 tulis ulang atau edit dengan tone guide ketat. Memisahkan penyusunan isi dari pemolesan gaya membuat tulisan tetap padat dan tidak melebar.",
          },
        },
        {
          id: "prompt-editor-natural",
          heading: "Prompt Editor Bahasa Indonesia Natural",
          paragraphs: [
            "Daripada meminta AI mengarang dari kertas kosong, tulis dulu poin kasarmu · meski masih berantakan, lalu pakai prompt editor di bawah ini untuk merapikan alurnya sambil menjaga suara dan fakta tetap utuh.",
          ],
          block: {
            title: "Editor Bahasa Indonesia Natural (Anti-Gaya Robot)",
            kind: "prompt",
            description:
              "Cocok untuk merapikan email penting, pesan WhatsApp klien, laporan tim, atau draft artikel.",
            variables: ["KANAL_TARGET", "PEMBACA", "BATAS_KATA", "DRAFT_KASAR"],
            code: `Edit <draft_kasar> agar enak dibaca untuk kanal [KANAL_TARGET] dengan pembaca [PEMBACA].

Aturan edit:
- Batas panjang maksimal: [BATAS_KATA] kata.
- Kalimat pertama langsung masuk ke inti pesan (tanpa paragraf basa-basi pembuka).
- Pertahankan seluruh fakta, angka, dan nama persis seperti di draft, jangan menambah klaim baru.
- Gunakan Bahasa Indonesia natural yang biasa dipakai rekan kerja; biarkan istilah teknis standar tetap dalam bahasa Inggris.
- Buang kata pengisi yang tidak menambah makna.

Setelah teks revisi, cantumkan maksimal 3 perubahan utama yang kamu lakukan dan tandai jika ada kalimat yang masih terasa ambigu.

<draft_kasar>
[DRAFT_KASAR]
</draft_kasar>`,
          },
        },
      ],
      practiceTask:
        "Ambil satu email atau pengumuman kerja yang pernah kamu tulis (atau draft AI yang terasa kaku), jalankan prompt Editor Bahasa Indonesia Natural di atas dengan batas 120 kata, lalu cek apakah kalimat pertamanya langsung tepat sasaran.",
      relatedGlossarySlugs: ["context-engineering", "grounding", "llm"],
      quiz: [
        {
          question:
            "Cara paling efektif membuat LLM meniru gaya bahasa tulisanmu untuk sebuah kanal tertentu adalah...",
          options: [
            "Menambahkan lebih banyak kata sifat seperti 'menarik, elegan, dan profesional'",
            "Menyertakan 1–2 paragraf contoh tulisan aslimu beserta batas panjang dan target pembaca",
            "Meminta model menulis dalam bahasa Inggris dulu lalu menerjemahkannya",
            "Menaikkan panjang output minimal 1.000 kata",
          ],
          correctIndex: 1,
          explanation:
            "Contoh konkret (few-shot) ditambah batasan pembaca dan panjang kata memberi pola ritme nyata yang langsung ditiru model.",
        },
        {
          question:
            "Mengapa sebaiknya kamu menulis poin fakta kasarmu lebih dulu sebelum menyuruh AI mengedit gaya bahasa?",
          options: [
            "Agar model tidak mengarang argumen atau fakta generik di luar konteks nyatamu",
            "Karena LLM tidak mampu membuat draft dari awal",
            "Agar jumlah token selalu di bawah 50 token",
            "Karena proses editing tidak memerlukan review manusia",
          ],
          correctIndex: 0,
          explanation:
            "Memulai dari poin fakta milikmu sendiri menjaga akurasi, keaslian sudut pandang, dan mencegah tulisan jatuh menjadi paragraf umum.",
        },
      ],
    },
    {
      code: "M3.3",
      slug: "olah-dokumen-rapat-dan-spreadsheet",
      title: "Olah Dokumen, Catatan Rapat & Spreadsheet",
      summary:
        "Hemat berjam-jam kerja administratif setiap minggu dengan mengubah transkrip rapat panjang, dokumen PDF, dan tabel spreadsheet kotor menjadi keputusan dan tindak lanjut yang jelas.",
      level: "Pemula",
      readMinutes: 8,
      takeaways: [
        "Mengubah catatan atau transkrip rapat panjang menjadi keputusan, pemilik tugas, dan pertanyaan terbuka",
        "Membersihkan dan menganalisis spreadsheet ringan sambil tetap memverifikasi angka lewat rumus asli",
        "Memisahkan observasi angka dari interpretasi penyebab agar laporan bisnis tidak menyesatkan",
      ],
      sections: [
        {
          id: "rapat-menjadi-tindak-lanjut",
          heading: "Dari catatan rapat berantakan ke action tracker",
          paragraphs: [
            "Masalah utama rapat panjang bukan kurangnya diskusi, melainkan keputusan dan pemilik tugas yang hilang di tengah obrolan 45 menit. LLM sangat kuat mengekstrak struktur dari transkrip kasar atau catatan acak · asalkan kamu melarangnya mengarang keputusan yang sebenarnya belum disepakati.",
            "Pisahkan hasil ekstraksi menjadi empat kotak tegas: Keputusan Final (yang benar-benar disetujui), Action Items (tugas + owner + deadline), Pertanyaan Terbuka (hal yang masih butuh konfirmasi), dan Risiko/Blocker. Jika owner atau deadline tidak disebut di transkrip, paksa model menulis `[BELUM DITENTUKAN]` alih-alih menebak.",
          ],
          callout: {
            label: "Contoh Nyata",
            text: "Dari transkrip meeting mingguan 30 menit, AI mengekstrak 6 action items dalam 20 detik dan menandai 2 tugas yang belum punya deadline. Kamu cukup mengirim daftar itu ke grup tim untuk konfirmasi sebelum hari berakhir.",
          },
        },
        {
          id: "spreadsheet-dan-validasi-angka",
          heading: "Memakai AI untuk spreadsheet tanpa percaya buta pada hitungan mentalnya",
          paragraphs: [
            "LLM adalah model bahasa, bukan kalkulator presisi. Kalau kamu menempelkan tabel 200 baris lalu bertanya 'berapa total margin bersih kategori B?', model bisa saja meleset beberapa digit jika hanya menghitung di dalam teks. Cara yang benar adalah meminta AI menuliskan rumus spreadsheet (`SUMIFS`, `XLOOKUP`, `QUERY`, atau Pivot) atau script Python singkat agar komputasinya dijalankan oleh mesin hitung yang deterministik.",
            "Sebelum menganalisis angka, selalu jalankan tahap pembersihan data ringan: cek duplikasi baris, inkonsistensi nama kategori (misal `'Jakarta'`, `'DKI Jakarta'`, `'Jkt'`), nilai kosong, dan format tanggal yang campur aduk.",
          ],
          bullets: [
            "Minta AI merancang rumus spreadsheet beserta penjelasan tiap argumennya, lalu tempel rumus itu langsung ke Google Sheets atau Excel.",
            "Minta pemisahan tegas antara Observasi ('penjualan minggu ke-3 turun 14% dibanding minggu ke-2') dan Hipotesis Penyebab ('perlu cek apakah stok SKU utama habis').",
            "Selalu samarkan data pribadi pelanggan (nomor telepon, alamat, NIK) sebelum menempelkan sampel tabel ke layanan AI publik.",
          ],
        },
        {
          id: "prompt-notulen-dan-analisis-tabel",
          heading: "Template olah transkrip rapat siap salin",
          paragraphs: [
            "Pakai template ini setiap selesai rapat tim atau panggilan klien agar tidak ada satu pun tindak lanjut yang tercecer.",
          ],
          block: {
            title: "Transkrip Rapat ke Keputusan & Action Tracker",
            kind: "prompt",
            description:
              "Tempel catatan kasar atau transkrip rapat untuk menghasilkan notulen yang langsung siap dibagikan ke tim.",
            variables: ["JUDUL_RAPAT", "TANGGAL", "DAFTAR_HADIR", "CATATAN_MENTAH"],
            code: `Ubah <catatan_rapat> berikut untuk rapat "[JUDUL_RAPAT]" ([TANGGAL], hadir: [DAFTAR_HADIR]) menjadi notulen kerja ringkas.

Struktur wajib:
1. Ringkasan 3 Kalimat (apa tujuan dan hasil utama rapat)
2. Keputusan yang Disepakati (hanya yang eksplisit disetujui)
3. Tabel Action Items: Tugas | Pemilik | Deadline | Dependensi
4. Pertanyaan Terbuka / Butuh Konfirmasi (hal yang belum final)

Aturan:
- Jika pemilik atau deadline tidak disebut di catatan, tulis "[BELUM DITENTUKAN]", jangan menebak.
- Jangan menambahkan rekomendasi atau keputusan baru di luar isi rapat.

<catatan_rapat>
[CATATAN_MENTAH]
</catatan_rapat>`,
          },
        },
      ],
      practiceTask:
        "Ambil satu catatan rapat terakhir atau satu sampel 15 baris tabel spreadsheet kerjamu. Jika rapat, ubah menjadi Action Tracker dengan prompt di atas; jika spreadsheet, minta AI membuatkan 2 rumus Google Sheets/Excel untuk mengecek anomali lalu uji langsung rumusnya.",
      relatedGlossarySlugs: ["structured-output", "grounding", "human-in-the-loop"],
      quiz: [
        {
          question:
            "Cara paling akurat memakai AI saat perlu menghitung total, rata-rata, atau margin dari tabel ratusan baris adalah...",
          options: [
            "Menempel semua baris ke chat dan meminta LLM menghitung langsung secara mental",
            "Meminta AI menulis rumus spreadsheet atau script analisis agar hitungan dijalankan oleh mesin deterministik",
            "Meminta LLM memperkirakan angka kasar tanpa rumus",
            "Membagi tabel menjadi gambar screenshot agar lebih akurat dihitung",
          ],
          correctIndex: 1,
          explanation:
            "LLM rawan salah hitung aritmetika pada tabel besar, tetapi sangat kuat menulis rumus Excel/Sheets atau script Python yang hasilnya 100% akurat saat dieksekusi.",
        },
        {
          question:
            "Apa yang harus ditulis model ketika transkrip rapat tidak menyebutkan siapa penanggung jawab sebuah tugas?",
          options: [
            "Menunjuk orang yang paling banyak berbicara di transkrip",
            "Menghapus tugas tersebut dari daftar",
            "Menandai eksplisit sebagai [BELUM DITENTUKAN] agar dikonfirmasi manusia",
            "Mengisi otomatis dengan nama manajer proyek",
          ],
          correctIndex: 2,
          explanation:
            "Menandai informasi yang hilang secara eksplisit mencegah kesalahan delegasi dan langsung menunjukkan apa yang perlu dikonfirmasi ke tim.",
        },
      ],
    },
    {
      code: "M3.4",
      slug: "sistem-konten-tanpa-mulai-dari-nol",
      title: "Sistem Konten Tanpa Mulai dari Nol",
      summary:
        "Alih-alih membuka halaman kosong tiap hari lalu meminta AI mengarang ide generik, bangun pipeline konten yang mengubah 1 bahan riset atau studi kasus menjadi beberapa format terarah.",
      level: "Pemula",
      readMinutes: 8,
      takeaways: [
        "Merancang pipeline konten dari bahan mentah nyata (riset, catatan kerja, FAQ klien) bukan dari tren kosong",
        "Mengubah 1 dokumen sumber menjadi variasi format (artikel, carousel, thread, newsletter) tanpa kehilangan pesan inti",
        "Menerapkan quality gate editorial sebelum konten dipublikasikan",
      ],
      sections: [
        {
          id: "bahan-nyata-mengalahkan-ide-generik",
          heading: "Mulai dari bahan nyata, bukan prompt 'kasih 20 ide konten'",
          paragraphs: [
            "Konten buatan AI terasa hambar ketika sumbernya hanya prompt seperti 'buatkan 10 ide postingan tentang produktivitas'. Hasilnya pasti daftar tips klise yang sudah ditulis ribuan akun lain.",
            "Sistem konten yang tahan lama selalu berawal dari bahan primer milikmu sendiri: pertanyaan yang paling sering ditanyakan pelanggan, catatan masalah yang baru kamu pecahkan di kantor, hasil riset minggu ini, atau rekaman obrolan 10 menit. AI bertugas membantu menggali sudut pandang (angle) yang tajam dan mengadaptasi satu pesan inti ke beberapa format kanal.",
          ],
          bullets: [
            "Kumpulkan 1 bahan induk per minggu (memo riset, studi kasus, atau daftar 5 pertanyaan nyata audiens).",
            "Pilih 1 pesan utama dan 1 audiens spesifik sebelum mulai membuat draft.",
            "Turunkan bahan induk tersebut ke 3–4 format distribusi sesuai karakter tiap platform.",
          ],
        },
        {
          id: "pipeline-repurpose-terkontrol",
          heading: "Alur Repurpose 4 Langkah yang Konsisten",
          paragraphs: [
            "Daripada meminta AI langsung menulis 5 format sekaligus dalam satu jawaban super panjang (yang biasanya membuat kualitas bagian akhir merosot), jalankan pipeline bertahap: (1) ekstrak poin kunci dan bukti dari bahan induk, (2) pilih 3 angle paling konkret, (3) tulis draft per kanal memakai batas panjang dan tone guide, lalu (4) jalankan cek fakta dan cek klaim sebelum dijadwalkan.",
          ],
          callout: {
            label: "Kesalahan Umum",
            text: "Memakai satu teks persis untuk semua platform tanpa menyesuaikan cara baca audiens. Ringkasan LinkedIn/blog butuh konteks dan bukti, sedangkan skrip video 45 detik butuh kalimat pembuka lugas dan satu contoh visual konkret.",
          },
        },
        {
          id: "prompt-content-multiplier",
          heading: "Template Repurpose 1 Bahan Induk ke 3 Format",
          paragraphs: [
            "Gunakan prompt ini setelah kamu memiliki 1 catatan riset, artikel, atau studi kasus nyata agar produksimu cepat namun tetap berbobot.",
          ],
          block: {
            title: "Content Multiplier dari 1 Bahan Induk",
            kind: "prompt",
            description:
              "Mengubah 1 sumber nyata menjadi 3 format siap edit dengan satu pesan inti yang konsisten.",
            variables: ["AUDIENS_TARGET", "PESAN_INTI", "BAHAN_INDUK"],
            code: `Ubah <bahan_induk> berikut menjadi 3 format konten untuk audiens [AUDIENS_TARGET] dengan satu pesan inti: [PESAN_INTI].

Format yang diminta:
1. Post Singkat (maks 180 kata): 1 kalimat pembuka konkret tanpa clickbait, 3 poin bukti dari bahan induk, dan 1 pertanyaan diskusi di akhir.
2. Outline Carousel 6 Slide: Slide 1 (judul maks 8 kata), Slide 2–5 (1 ide + 1 contoh per slide), Slide 6 (langkah praktis yang bisa langsung dicoba).
3. Skrip Video Pendek 45 Detik (~110 kata): kalimat lisan natural, langsung masuk masalah di 3 detik pertama, 1 contoh nyata, penutup singkat.

Aturan kualitas:
- Semua angka, fitur, dan studi kasus wajib berasal dari <bahan_induk>.
- Hindari jargon promosi kosong dan kalimat pembuka klise.

<bahan_induk>
[BAHAN_INDUK]
</bahan_induk>`,
          },
        },
      ],
      practiceTask:
        "Ambil satu catatan kerja, ringkasan riset, atau pertanyaan pelanggan nyatamu minggu ini, jalankan prompt Content Multiplier di atas, lalu pilih satu format dan sunting manual 20% bagiannya agar terasa 100% suaramu.",
      relatedGlossarySlugs: ["context-engineering", "grounding", "eval"],
      quiz: [
        {
          question:
            "Apa perbedaan utama antara sistem konten berbasis bahan induk dengan sekadar meminta 'buatkan 20 ide konten'?",
          options: [
            "Bahan induk menghasilkan konten yang berakar pada fakta, kasus nyata, dan masalah spesifik audiens",
            "Meminta 20 ide konten selalu memakai lebih banyak token",
            "Bahan induk tidak memerlukan proses editing manusia",
            "Sistem berbasis bahan induk hanya cocok untuk artikel blog panjang",
          ],
          correctIndex: 0,
          explanation:
            "Konten yang diturunkan dari catatan nyata, riset, atau pertanyaan pelanggan memiliki kekhasan dan bukti konkret yang mustahil didapat dari prompt ide generik.",
        },
        {
          question:
            "Mengapa sebaiknya memisahkan tahap ekstraksi poin bukti dari tahap penulisan variasi format?",
          options: [
            "Agar model tetap fokus pada akurasi fakta dulu sebelum mengadaptasi gaya tiap platform",
            "Karena LLM tidak bisa menulis lebih dari 100 kata dalam satu respons",
            "Untuk menghilangkan kebutuhan tone guide",
            "Agar semua platform mendapat teks yang 100% identik",
          ],
          correctIndex: 0,
          explanation:
            "Memecah ekstraksi fakta dan adaptasi format mencegah penurunan kualitas serta memudahkan pengecekan akurasi sebelum konten disebar ke banyak kanal.",
        },
      ],
    },
  ],
};
