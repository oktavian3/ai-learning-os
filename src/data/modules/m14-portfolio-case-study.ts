import type { CourseModule } from "../types";

export const m14PortfolioCaseStudy: CourseModule = {
  number: 14,
  slug: "portfolio-case-study",
  track: "Bisnis & Workflow",
  title: "Portfolio, Capstone & Case Study",
  description:
    "Ubah hasil belajarmu menjadi bukti kerja yang bisa dibuka, diuji, dan dipertanggungjawabkan: rancang capstone project realistis, tulis case study berbasis metrik, dan kemas layanan tanpa janji kosong.",
  level: "Menengah",
  icon: "prompt-lab",
  outcomes: [
    "Merancang satu capstone project AI berukuran realistis lengkap dengan batas scope dan bukti pengujian",
    "Menulis case study satu halaman yang menunjukkan masalah, arsitektur, evaluasi, dan batasan secara jujur",
    "Mengemas keahlian AI menjadi layanan productized atau produk kecil dengan scope dan acceptance criteria jelas",
  ],
  lessons: [
    {
      code: "M14.1",
      slug: "merancang-capstone-project-yang-teruji",
      title: "Merancang Capstone Project yang Bisa Dibuka & Diuji",
      summary:
        "Sertifikat kursus dan daftar nama tools di CV jarang meyakinkan recruiter maupun klien. Satu proyek kecil yang jalan nyata, punya repositori atau demo, dan disertai laporan eval jauh lebih kuat.",
      level: "Menengah",
      readMinutes: 9,
      takeaways: [
        "Capstone yang kuat menyelesaikan satu masalah sempit sampai tuntas · bukan tiruan platform raksasa yang setengah jalan.",
        "Proyek AI baru dianggap selesai jika disertai test set nyata (termasuk contoh kasus gagal) dan dokumentasi cara kerjanya.",
        "Mulai dari versi minimal yang bisa diselesaikan dalam 7–14 hari agar benar-benar terbit, bukan mandek di 80%.",
      ],
      sections: [
        {
          id: "apa-bedanya-latihan-tutorial-dan-capstone",
          heading: "Beda Proyek Tutorial dan Capstone yang Layak Portfolio",
          paragraphs: [
            "Banyak portfolio AI terlihat identik: tangkapan layar chatbot polos tanpa konteks yang dibuat dengan mengikuti tutorial 20 menit. Masalahnya, calon pemberi kerja atau klien tidak bisa melihat kemampuan berpikir sistemmu dari tangkapan layar seperti itu.",
            "Capstone yang menonjol menunjukkan empat hal nyata: (1) masalah konkret dengan pengguna spesifik, (2) keputusan arsitektur yang masuk akal (kenapa pakai RAG atau Structured Output, bukan multi-agent berlebihan), (3) bukti pengujian terhadap kasus sulit dan edge case, serta (4) artefak yang benar-benar bisa dicoba atau dibaca (link demo, repo GitHub, atau rekaman singkat 2 menit).",
          ],
          diagram: {
            id: "portfolio-case-study-flow",
            caption:
              "Alur mengubah proyek nyata menjadi portfolio kuat: masalah, arsitektur, bukti eval, dan batasan jujur.",
          },
          callout: {
            label: "Contoh Nyata",
            text: "Daripada membuat 'AI Assistant Serba Bisa', jauh lebih meyakinkan membangun 'Audit SOP Refund UMKM berbasis RAG' yang menyertakan 5 dokumen contoh anonim, tampilan sitasi per pasal, dan tabel hasil pengujian terhadap 20 pertanyaan (termasuk 5 pertanyaan jebakan yang dijawab 'tidak diatur di SOP').",
          },
        },
        {
          id: "memilih-jalur-capstone-sesuai-latar-belakang",
          heading: "Memilih Bentuk Capstone Sesuai Jalurmu",
          paragraphs: [
            "Kamu tidak wajib membangun aplikasi web kompleks jika fokusmu bukan software engineering. Sesuaikan bentuk artefak capstone dengan peran yang kamu tuju:",
          ],
          bullets: [
            "Jalur Operasional & Bisnis: satu workflow end-to-end (misalnya triage keluhan pelanggan ke Google Sheets/Notion + draft balasan + SOP 1 halaman + kalkulasi waktu sebelum-sesudah).",
            "Jalur Konten & Riset: satu sistem riset-ke-konten dengan Evidence Matrix, panduan gaya Bahasa Indonesia, dan bukti konsistensi lintas 5 output nyata.",
            "Jalur Coding & Builder: satu microtool atau aplikasi RAG/MCP di GitHub lengkap dengan `AGENTS.md`, validasi JSON Schema, unit test, dan skrip eval otomatis.",
            "Jalur AI Engineer: satu pipeline agent dengan tracing, guardrail biaya, dan laporan perbandingan skor (A/B eval) antara 2 model atau 2 strategi retrieval.",
          ],
        },
        {
          id: "blueprint-capstone-14-hari",
          heading: "Blueprint Scope Capstone 14 Hari",
          paragraphs: [
            "Kunci scope capstone sejak hari pertama agar proyek tidak melebar tanpa ujung. Gunakan template brief ini sebelum mulai membangun.",
          ],
          block: {
            title: "Prompt Kunci Scope Capstone 14 Hari",
            kind: "prompt",
            description:
              "Pecah ide proyekmu menjadi MVP 14 hari lengkap dengan batas out-of-scope dan kriteria pengujian.",
            variables: ["IDE_PROJECT", "JALUR_KARIR", "WAKTU_HARIAN"],
            code: `Bantu saya mengunci scope capstone project AI yang realistis diselesaikan dalam 14 hari.
- Ide awal: [IDE_PROJECT]
- Jalur/peran target: [JALUR_KARIR]
- Waktu tersedia per hari: [WAKTU_HARIAN]

Susun blueprint ringkas berisi:
1. Masalah spesifik & siapa penggunanya (1–2 kalimat).
2. Fitur inti V1 (maksimal 3 fitur wajib) dan daftar tegas OUT-OF-SCOPE (yang sengaja tidak dibangun dulu).
3. Arsitektur paling sederhana (input -> proses AI/tool -> verifikasi -> output).
4. Rencana pengujian: 10–15 kasus uji nyata (termasuk 3 kasus gagal/batas).
5. Jadwal kerja 14 hari dibagi ke 4 milestone kecil.`,
          },
          callout: {
            label: "Kesalahan Umum",
            text: "Menambahkan login, sistem pembayaran, dan dashboard admin di versi pertama capstone. Fokuslah pada alur inti AI dan bukti kualitas outputnya; fitur pendukung hanya memakan waktu tanpa menambah nilai pembuktian skill AI.",
          },
        },
      ],
      quiz: [
        {
          question: "Apa yang paling membedakan capstone project yang kuat dari sekadar hasil mengikuti tutorial?",
          options: [
            "Jumlah animasi dan gradien warna pada halaman depannya.",
            "Adanya masalah konkret, alasan keputusan arsitektur, bukti hasil pengujian terhadap kasus sulit, dan demo/repo yang bisa dicek.",
            "Jumlah model LLM yang digabung dalam satu proyek minimal 5 model.",
            "Panjang kode minimal 10.000 baris.",
          ],
          correctIndex: 1,
          explanation:
            "Perekrut dan klien menilai cara berpikirmu menyelesaikan masalah nyata, bagaimana kamu menguji kelemahan sistem, dan apakah proyeknya benar-benar berjalan.",
        },
        {
          question: "Mengapa daftar OUT-OF-SCOPE perlu ditulis di awal pengerjaan capstone?",
          options: [
            "Agar proyek terlihat pendek dan malas.",
            "Untuk mencegah scope melebar pada fitur sekunder sehingga alur inti dan pengujiannya selesai tepat waktu.",
            "Karena GitHub membatasi jumlah file dalam repositori.",
            "Agar tidak perlu membuat dokumentasi.",
          ],
          correctIndex: 1,
          explanation:
            "Menentukan apa yang TIDAK dibangun menjaga fokus pada penyelesaian MVP yang utuh, teruji, dan siap dipublikasikan.",
        },
      ],
      practiceTask:
        "Jalankan Prompt Kunci Scope Capstone 14 Hari untuk satu ide proyek yang dekat dengan bidang kerjamu. Simpan hasilnya sebagai `CAPSTONE_SPEC.md` dan jadwalkan milestone hari 1–3 minggu ini.",
      relatedGlossarySlugs: ["spec-first-coding", "eval", "sandbox-tracing"],
    },
    {
      code: "M14.2",
      slug: "dokumentasi-case-study-berbasis-bukti",
      title: "Dokumentasi Case Study Berbasis Bukti",
      summary:
        "Proyek bagus sering gagal dilirik karena dokumentasinya hanya berisi daftar tools. Pelajari struktur case study satu halaman yang memperlihatkan masalah, proses, trade-off, dan hasil terukur secara jujur.",
      level: "Menengah",
      readMinutes: 8,
      takeaways: [
        "Pembaca case study ingin melihat cara kamu mengambil keputusan teknis dan mengatasi kasus gagal, bukan cuma screenshot akhir.",
        "Selalu sebutkan cara pengukuran metrik (misalnya 'diukur pada 20 dokumen uji') agar angka before-after bisa dipercaya.",
        "Menuliskan batasan sistem secara jujur justru meningkatkan kredibilitasmu di mata engineer dan klien serius.",
      ],
      sections: [
        {
          id: "struktur-case-study-satu-halaman",
          heading: "Enam Bagian Wajib Case Study yang Meyakinkan",
          paragraphs: [
            "Saat hiring manager atau calon klien membuka halaman portfolio, mereka rata-rata hanya memindai 60 sampai 90 detik pertama. Jangan kubur inti karyamu di balik cerita pembuka yang panjang. Susun case study dalam enam blok pendek yang mudah dipindai:",
          ],
          bullets: [
            "1. Masalah & Baseline: apa pekerjaan yang bermasalah sebelumnya, berapa lama waktu yang terbuang, atau error apa yang sering terjadi.",
            "2. Solusi & Keputusan Arsitektur: diagram alur singkat (Input -> Proses -> Review -> Output) plus 1–2 alasan kenapa kamu memilih desain tersebut (misalnya kenapa cukup single agent + JSON Schema daripada multi-agent).",
            "3. Bukti Demo & Artefak: link live demo, repo GitHub, atau video pendek 90 detik tanpa musik berisik yang memperlihatkan input asli sampai output akhir.",
            "4. Hasil Evaluasi (Before vs After): angka konkret beserta metodologi ukurnya (berapa kasus uji, berapa pass rate, biaya per proses, dan waktu eksekusi).",
            "5. Kasus Gagal & Perbaikan: tunjukkan minimal 1 contoh kegagalan yang kamu temukan saat uji coba dan bagaimana kamu memperbaikinya.",
            "6. Batasan Jujur: nyatakan secara transparan di situasi apa sistem ini tidak cocok dipakai dan tetap butuh manusia.",
          ],
          callout: {
            label: "Aturan Praktis",
            text: "Jika proyekmu adalah demo pribadi (belum dipakai klien nyata), tulis secara jujur di atas: 'Demo Project; diuji pada 25 data sampel anonim'. Kejujuran jauh lebih dihargai daripada berpura-pura memiliki klien fiktif.",
          },
        },
        {
          id: "menghindari-angka-kosong-dan-jargon",
          heading: "Menghindari Klaim Kosong dalam Penulisan Portfolio",
          paragraphs: [
            "Kalimat seperti 'meningkatkan efisiensi secara signifikan dengan teknologi AI terdepan' tidak memberi informasi apa pun. Bandingkan dengan kalimat berbasis bukti: 'Waktu pembuatan ringkasan evaluasi 30 tiket support turun dari 45 menit manual menjadi 8 menit (termasuk 5 menit verifikasi manual), dengan akurasi kategori 92% pada 25 tiket uji.'",
            "Kalimat kedua langsung membuktikan dua hal sekaligus: kamu benar-benar menguji sistemmu, dan kamu mengerti bahwa verifikasi manusia adalah bagian nyata dari waktu kerja.",
          ],
          block: {
            title: "Prompt Penyusun Case Study Berbasis Bukti",
            kind: "prompt",
            description:
              "Ubah catatan mentah proyekmu menjadi case study satu halaman yang rapi, jujur, dan siap tayang.",
            variables: [
              "NAMA_PROJECT",
              "MASALAH_AWAL",
              "ARSITEKTUR_DAN_TOOLS",
              "HASIL_UJI_DAN_ANGKA",
              "KASUS_GAGAL_DAN_BATASAN",
            ],
            code: `Susun case study portfolio satu halaman (maksimal 500 kata) dalam Bahasa Indonesia yang langsung, objektif, dan bebas jargon marketing.

Bahan mentah proyek:
- Nama proyek: [NAMA_PROJECT]
- Masalah & kondisi awal: [MASALAH_AWAL]
- Alur kerja & keputusan teknis: [ARSITEKTUR_DAN_TOOLS]
- Hasil uji & metrik terukur: [HASIL_UJI_DAN_ANGKA]
- Kasus gagal yang ditemui & batasan sistem: [KASUS_GAGAL_DAN_BATASAN]

Aturan penulisan:
- Gunakan 6 sub-judul: Masalah, Arsitektur, Hasil Uji, Pelajaran dari Kasus Gagal, Batasan Sistem, dan Tautan Bukti.
- Jangan menambah angka atau klaim yang tidak ada di bahan mentah.
- Tulis juga 1 versi ringkas (maksimal 4 kalimat) untuk deskripsi pinned repo GitHub atau profil LinkedIn.`,
          },
        },
        {
          id: "video-walkthrough-90-detik",
          heading: "Rekaman Walkthrough 90 Detik yang Mengalahkan 10 Slide",
          paragraphs: [
            "Jika proyekmu berupa workflow internal, automation, atau CLI agent yang tidak bisa dibuka bebas oleh publik, buat rekaman layar 60–90 detik. Bagi durasinya secara disiplin: 15 detik menjelaskan masalah, 45 detik menjalankan satu input nyata sampai hasil keluar, dan 30 detik memperlihatkan cara sistem menangani error atau meminta review manusia.",
          ],
          callout: {
            label: "Kesalahan Umum",
            text: "Menyembunyikan keterbatasan proyek di case study. Pewawancara teknis pasti akan menanyakan 'di mana sistem ini bisa gagal?'; menuliskannya sejak awal membuktikan pemahaman teknik yang matang.",
          },
        },
      ],
      quiz: [
        {
          question: "Manakah cara menulis metrik hasil proyek AI yang paling kredibel di case study?",
          options: [
            "'Meningkatkan produktivitas tim hingga 1000% secara instan.'",
            "'Waktu rekap laporan mingguan turun dari 90 menit menjadi 20 menit (termasuk review manual), diuji selama 4 minggu.'",
            "'Menggunakan teknologi LLM tercanggih untuk hasil maksimal.'",
            "'Hampir tidak pernah salah menurut perasaan tim.'",
          ],
          correctIndex: 1,
          explanation:
            "Metrik yang kuat menyebut angka before-after konkret, menyertakan waktu review manusia, dan menjelaskan durasi atau jumlah sampel pengujiannya.",
        },
        {
          question: "Mengapa bagian 'Kasus Gagal & Batasan Sistem' sebaiknya disertakan dalam case study portfolio?",
          options: [
            "Supaya panjang halaman bertambah.",
            "Karena menunjukkan bahwa kamu benar-benar menguji sistem secara kritis dan memahami batas keamanan AI.",
            "Supaya calon klien membatalkan proyek.",
            "Karena semua portfolio wajib punya minimal 5 error.",
          ],
          correctIndex: 1,
          explanation:
            "Transparansi mengenai edge case dan batasan adalah sinyal kuat kedewasaan teknis, terutama untuk sistem AI yang bersifat probabilistik.",
        },
      ],
      practiceTask:
        "Ambil satu proyek atau workflow AI terbaik yang sudah kamu buat. Kumpulkan bahan mentahnya lalu susun case study satu halaman memakai prompt di atas, lengkap dengan minimal 1 contoh kasus gagal dan batasannya.",
      relatedGlossarySlugs: ["eval", "sandbox-tracing", "human-in-the-loop"],
    },
    {
      code: "M14.3",
      slug: "mengemas-layanan-dan-produk-ai-realistis",
      title: "Mengemas Layanan & Produk AI secara Realistis",
      summary:
        "Klien tidak membayar kalimat 'saya jago AI'; mereka membayar masalah operasional yang beres dengan batas pekerjaan jelas. Pelajari cara menyusun paket layanan productized, scope of work, dan handover yang rapi.",
      level: "Menengah",
      readMinutes: 9,
      takeaways: [
        "Jual hasil operasional yang terukur dan punya scope terkunci (productized service), bukan jam kerja kabur atau janji hasil bisnis di luar kendalimu.",
        "Setiap kesepakatan layanan AI wajib mencantumkan siapa yang menanggung biaya token API, batas revisi, dan aturan perawatan setelah serah terima.",
        "Mulai dari paket starter kecil berdurasi 1–2 minggu untuk membangun kepercayaan sebelum menawarkan implementasi sistem besar.",
      ],
      sections: [
        {
          id: "jual-masalah-yang-beres-bukan-nama-tool",
          heading: "Fokus ke Masalah yang Beres, Bukan Daftar Tool",
          paragraphs: [
            "Saat menawarkan jasa ke bisnis kecil, agensi, atau tim produk, jangan membuka percakapan dengan 'Saya bisa bikin agent pakai MCP, RAG, dan LangGraph.' Pemilik bisnis tidak peduli nama arsitekturnya · mereka peduli apakah admin mereka bisa berhenti lembur menyalin data order manual, atau apakah tim CS bisa membalas pertanyaan standar dengan akurat tanpa salah sebut kebijakan.",
            "Terjemahkan kemampuan teknismu menjadi paket dengan batas yang jelas (productized service): masalah spesifik yang dibereskan, daftar artefak yang diterima klien (deliverables), apa yang tidak termasuk di paket (out-of-scope), estimasi durasi, dan syarat pengujian selesai (acceptance criteria).",
          ],
          callout: {
            label: "Contoh Nyata",
            text: "Paket Starter yang sehat: 'Audit & Setup Knowledge Base FAQ + 1 Workflow Draft Balasan CS (Durasi 10 hari kerja). Termasuk: pembersihan hingga 30 dokumen FAQ, 1 interface tanya-jawab bersitasi, 20 test cases, dan 1 sesi pelatihan admin 60 menit. Tidak termasuk: integrasi pembayaran otomatis atau biaya API bulanan.'",
          },
        },
        {
          id: "empat-klausul-wajib-di-scope-of-work-ai",
          heading: "Empat Klausul Wajib di Scope of Work Proyek AI",
          paragraphs: [
            "Proyek AI punya karakter khusus yang sering memicu salah paham di tengah jalan jika tidak ditulis hitam di atas putih sejak awal:",
          ],
          bullets: [
            "Kepemilikan akun & biaya API: selalu minta klien memakai akun API/cloud atas nama mereka sendiri agar tagihan pemakaian token transparan dan sistem tetap berjalan saat kontrakmu selesai.",
            "Kesiapan data klien: tentukan tenggat kapan klien menyerahkan dokumen sumber atau akses sistem; proyek tidak bisa memenuhi target akurasi jika dokumen sumbernya belum rapi.",
            "Kriteria selesai berbasis test set: sepakati 15–20 contoh input nyata di awal sebagai patokan serah terima, bukan penilaian subjektif tanpa akhir.",
            "Batas perawatan (handover vs retainer): bedakan tegas antara masa garansi bug singkat setelah handover dengan paket maintenance bulanan untuk update dokumen, model, dan monitoring error.",
          ],
        },
        {
          id: "template-paket-layanan-dan-handover",
          heading: "Template Penyusun Offer & Scope of Work AI",
          paragraphs: [
            "Gunakan template ini saat menyiapkan proposal layanan pertama atau merancang produk digital kecil (template/microtool) dari keahlian AI-mu.",
          ],
          block: {
            title: "Prompt Penyusun Scope of Work & Paket Layanan AI",
            kind: "prompt",
            description:
              "Ubah keahlian AI dan hasil discovery klien menjadi paket layanan yang jernih, aman dari scope creep, dan realistis.",
            variables: [
              "MASALAH_KLIEN",
              "SOLUSI_YANG_DIBANGUN",
              "BUKTI_PORTFOLIO",
              "DURASI_KERJA",
            ],
            code: `Susun draft Scope of Work (SOW) yang ringkas dan profesional untuk proyek AI berikut:
- Masalah klien: [MASALAH_KLIEN]
- Solusi yang akan dibangun: [SOLUSI_YANG_DIBANGUN]
- Bukti portfolio terkait: [BUKTI_PORTFOLIO]
- Estimasi durasi: [DURASI_KERJA]

Susun dalam 6 bagian tegas:
1. Tujuan & lingkup masalah yang diselesaikan (tanpa janji hasil finansial di luar kendali teknis).
2. Deliverables konkret yang diterima klien (termasuk SOP & dokumen handover).
3. Daftar OUT-OF-SCOPE (minimal 4 poin yang jelas tidak termasuk).
4. Ketergantungan input klien & tanggung jawab biaya API/tools.
5. Acceptance criteria berbasis contoh kasus uji.
6. Opsi lanjutan setelah serah terima (selesai putus vs perawatan bulanan).`,
          },
          callout: {
            label: "Kesalahan Umum",
            text: "Menjanjikan akurasi 100% tanpa salah atau peningkatan omzet tertentu dalam proposal AI. Sistem berbasis LLM selalu probabilistik; janjikan proses engineering, guardrail, titik review manusia, dan target hasil uji yang transparan.",
          },
        },
      ],
      quiz: [
        {
          question: "Mengapa pada proyek jasa AI sebaiknya akun API dan cloud didaftarkan atas nama klien sejak awal?",
          options: [
            "Supaya developer bisa memakai kredit klien untuk proyek lain.",
            "Agar biaya pemakaian token transparan, kepemilikan data tetap di klien, dan sistem tidak mati saat kontrak selesai.",
            "Karena penyedia API melarang freelancer membuat akun.",
            "Agar tidak perlu membuat dokumen handover.",
          ],
          correctIndex: 1,
          explanation:
            "Akun atas nama klien menjamin transparansi biaya operasional, kepatuhan privasi data, serta kelancaran operasional jangka panjang pasca-handover.",
        },
        {
          question: "Bagaimana cara paling objektif menentukan bahwa proyek AI untuk klien sudah selesai dan siap serah terima?",
          options: [
            "Menunggu sampai klien merasa puas tanpa batas revisi.",
            "Menyepakati acceptance criteria berbasis 15–20 contoh kasus uji nyata sejak awal Scope of Work.",
            "Cukup mengirim link GitHub tanpa demonstrasi.",
            "Menjalankan 1 pertanyaan contoh di depan klien.",
          ],
          correctIndex: 1,
          explanation:
            "Acceptance criteria berbasis kasus uji nyata melindungi kedua belah pihak dari ekspektasi kabur dan revisi tak berujung.",
        },
      ],
      practiceTask:
        "Ambil satu kemampuan dari capstone project-mu di M14.1, lalu susun satu draft Scope of Work paket starter berdurasi 7–14 hari menggunakan template di atas lengkap dengan daftar out-of-scope dan syarat serah terima.",
      relatedGlossarySlugs: ["eval", "human-in-the-loop", "spec-first-coding"],
    },
  ],
};
