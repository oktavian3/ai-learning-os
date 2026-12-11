import type { CourseModule } from "../types";

export const m13AiUntukBisnis: CourseModule = {
  number: 13,
  slug: "ai-untuk-bisnis",
  track: "Bisnis & Workflow",
  title: "AI untuk Bisnis & Operasional Tim",
  description:
    "Terapkan AI di bisnis dan UMKM tanpa terjebak beli banyak langganan yang tidak terpakai: mulai dari audit bottleneck, susun SOP adopsi tim, jaga privasi data, dan ukur ROI secara jujur.",
  level: "Menengah",
  icon: "browser-agent",
  outcomes: [
    "Mengaudit proses operasional bisnis untuk memilih 1–2 bottleneck dengan dampak tertinggi bagi AI",
    "Menyusun SOP pemakaian AI yang realistis agar seluruh tim (termasuk non-teknis) bisa konsisten memakai workflow",
    "Menerapkan klasifikasi privasi data bisnis dan menghitung ROI nyata berdasarkan jam kerja dan error rate",
  ],
  lessons: [
    {
      code: "M13.1",
      slug: "audit-bottleneck-operasional-untuk-ai",
      title: "Audit Bottleneck Operasional Sebelum Beli Tool AI",
      summary:
        "Kesalahan paling mahal bisnis kecil saat mengadopsi AI adalah membeli alat dulu baru mencari masalahnya. Pelajari cara memetakan bottleneck nyata dan memilih pilot 2 minggu yang terukur.",
      level: "Menengah",
      readMinutes: 9,
      takeaways: [
        "Kandidat terbaik untuk AI adalah pekerjaan berulang berfrekuensi tinggi dengan input teks/data yang berantakan · bukan proyek kreatif satu kali pakai.",
        "Ukur kondisi baseline (waktu pengerjaan, jumlah revisi, tingkat salah ketik) sebelum menyentuh satu pun alat AI.",
        "Mulai dari satu pilot kecil yang punya satu pemilik proses jelas daripada proyek besar lintas semua divisi sekaligus.",
      ],
      sections: [
        {
          id: "kenapa-banyak-proyek-ai-bisnis-mandek",
          heading: "Kenapa Langganan AI Tim Sering Menganggur Setelah Bulan Pertama",
          paragraphs: [
            "Pola ini terjadi di banyak UMKM, agensi, hingga perusahaan menengah: pemilik bisnis membayar lisensi 4 alat AI sekaligus lalu berkata ke tim, 'Silakan dipakai biar kerjaan lebih cepat.' Dua minggu kemudian, hanya satu orang yang masih membukanya, itu pun cuma untuk membalas email sesekali. Sisanya kembali ke cara lama.",
            "Penyebabnya sederhana: AI ditempelkan tanpa peta proses. Tanpa tahu pekerjaan spesifik mana yang paling menyedot waktu dan tanpa mengubah SOP harian, alat AI hanya menjadi tab tambahan yang merepotkan.",
          ],
          diagram: {
            id: "business-roi-matrix",
            caption:
              "Matriks prioritas bisnis: fokus pada bottleneck rutin berisiko rendah sebelum skala ke seluruh tim.",
          },
          callout: {
            label: "Kesalahan Umum",
            text: "Memilih kasus pertama yang paling rumit (misalnya chatbot otomatis terhubung ke pembayaran dan gudang sekaligus). Mulailah dari proses internal dengan risiko rendah seperti merapikan laporan mingguan, klasifikasi keluhan pelanggan, atau pembuatan draft proposal.",
          },
        },
        {
          id: "empat-sinyal-bottleneck-layak-ai",
          heading: "Empat Sinyal Proses yang Layak Dibantu AI",
          paragraphs: [
            "Lakukan wawancara singkat 15 menit bersama admin, CS, sales, atau tim operasional untuk mencatat 10 tugas rutin mingguan mereka. Beri skor berdasarkan empat kriteria konkret berikut:",
          ],
          bullets: [
            "Frekuensi tinggi: dikerjakan setiap hari atau minimal puluhan kali per minggu (misalnya rekap chat order, cek kelengkapan dokumen, balas pertanyaan berulang).",
            "Pola berulang pada teks/data: melibatkan membaca, meringkas, mengklasifikasi, mengekstrak angka, atau menyusun draft dengan struktur tetap.",
            "Biaya salah yang bisa ditahan: ada ruang review manusia singkat sebelum hasil keluar ke pelanggan, sehingga error awal tidak langsung merugikan uang atau reputasi.",
            "Input sudah digital: bahan kerjanya sudah ada di WhatsApp, email, spreadsheet, PDF, atau CRM · bukan masih berupa nota kertas yang harus difoto satu per satu.",
          ],
        },
        {
          id: "matriks-audit-bottleneck",
          heading: "Template Audit Bottleneck Operasional 30 Menit",
          paragraphs: [
            "Gunakan prompt ini bersama catatan kerja harian timmu untuk memilih satu pilot proyek yang paling masuk akal dijalankan selama dua minggu ke depan.",
          ],
          block: {
            title: "Prompt Audit Bottleneck Bisnis untuk Pilot AI",
            kind: "prompt",
            description:
              "Peta prioritas untuk menemukan 1 proses berdampak tinggi dan berisiko rendah untuk diuji lebih dulu.",
            variables: ["JENIS_BISNIS", "DAFTAR_TUGAS_RUTIN", "JUMLAH_TIM"],
            code: `Bantu saya mengaudit peluang penerapan AI untuk bisnis: [JENIS_BISNIS] (ukuran tim: [JUMLAH_TIM]).

Daftar tugas rutin yang paling menyita waktu saat ini:
[DAFTAR_TUGAS_RUTIN]

Susun analisis terstruktur:
1. Tabel penilaian tiap tugas: Frekuensi | Estimasi Jam/Minggu | Risiko Jika Salah (Rendah/Sedang/Tinggi) | Cocok untuk AI? (Ya/Sebagian/Tidak).
2. Pilih 1 kandidat pilot terbaik untuk 14 hari ke depan beserta alasannya.
3. Pecah kandidat pilot itu menjadi: Input -> Langkah AI -> Titik Review Manusia -> Output Final.
4. Sebutkan 2 angka baseline yang harus saya ukur minggu ini sebelum mulai memakai AI.`,
          },
        },
      ],
      quiz: [
        {
          question: "Manakah kandidat pilot AI pertama yang paling sehat untuk sebuah tim operasional bisnis?",
          options: [
            "Otomasi transfer pembayaran supplier tanpa persetujuan finance.",
            "Merangkum 200 ulasan pelanggan mingguan menjadi tabel keluhan per kategori produk untuk ditinjau tim.",
            "Mengganti seluruh sistem ERP perusahaan dalam satu minggu.",
            "Membuat 1 video profil perusahaan setahun sekali.",
          ],
          correctIndex: 1,
          explanation:
            "Rekap ulasan pelanggan bersifat rutin, berbasis teks digital, menyita waktu manual, dan memiliki risiko rendah karena hasilnya ditinjau internal sebelum jadi keputusan.",
        },
        {
          question: "Mengapa angka baseline wajib dicatat sebelum menerapkan workflow AI di bisnis?",
          options: [
            "Agar terlihat rumit di laporan presentasi.",
            "Supaya kamu bisa membuktikan secara objektif apakah waktu kerja benar-benar turun dan kualitas output tidak merosot.",
            "Karena penyedia API mewajibkannya saat pendaftaran.",
            "Supaya tim tidak perlu melakukan review manusia lagi.",
          ],
          correctIndex: 1,
          explanation:
            "Tanpa baseline (misalnya waktu pengerjaan lama dan jumlah kesalahan), kamu hanya menebak-nebak apakah AI benar-benar menguntungkan bisnis.",
        },
      ],
      practiceTask:
        "Catat 5 pekerjaan berulang yang paling banyak memakan waktu di tim atau usahamu minggu ini beserta estimasi jam kerjanya. Jalankan Prompt Audit Bottleneck di atas untuk memilih 1 pilot 14 hari.",
      relatedGlossarySlugs: ["context-engineering", "human-in-the-loop", "eval"],
    },
    {
      code: "M13.2",
      slug: "sop-dan-adopsi-ai-untuk-tim-bisnis",
      title: "SOP & Adopsi AI agar Dipakai Seluruh Tim",
      summary:
        "Workflow AI yang hanya ada di kepala satu orang akan mati saat orang itu cuti. Pelajari cara mengubah prompt pribadi menjadi SOP tim lengkap dengan batas review dan ritme evaluasi.",
      level: "Menengah",
      readMinutes: 9,
      takeaways: [
        "Tim non-teknis tidak perlu belajar teori LLM · mereka butuh 3 hal: template siap klik, contoh output bagus, dan daftar hal yang wajib dicek manual.",
        "Tunjuk satu champion per divisi untuk merawat prompt library tim dan mengumpulkan kasus gagal setiap minggu.",
        "Hapus shadow AI (pemakaian akun pribadi sembarangan) dengan menyediakan jalur kerja resmi yang lebih mudah dipakai daripada cara diam-diam.",
      ],
      sections: [
        {
          id: "dari-keahlian-individu-ke-sop-tim",
          heading: "Mengubah Kebiasaan Individu Menjadi SOP Tim",
          paragraphs: [
            "Di banyak kantor, hanya ada satu atau dua karyawan yang mahir memakai AI, sementara sisanya takut salah atau merasa hasilnya selalu kaku. Jika keahlian itu tidak dituangkan menjadi SOP tertulis yang ringkas, produktivitas tim tetap timpang dan kualitas output ke pelanggan berbeda-beda antar admin.",
            "SOP AI yang efektif muat dalam satu halaman saja · jangan dibuat seperti buku pedoman 40 halaman yang tidak akan pernah dibuka saat jam sibuk. Cukup cantumkan: kapan SOP dipakai, bahan apa yang ditempel, template prompt siap salin, batas data yang dilarang masuk, dan 3 hal yang wajib diperiksa sebelum hasil dikirim.",
          ],
          callout: {
            label: "Contoh Nyata",
            text: "Sebuah toko online dengan 4 admin CS menyusun 1 halaman SOP 'Balas Komplain Pengiriman'. Di dalamnya ada 1 template prompt, daftar kebijakan ganti rugi terbaru, dan aturan wajib: jika nominal komplain di atas Rp 500.000, admin hanya boleh membuat draft lalu eskalasi ke supervisor.",
          },
        },
        {
          id: "mengatasi-shadow-ai-secara-realistis",
          heading: "Mengatasi Shadow AI Tanpa Melarang Membabi Buta",
          paragraphs: [
            "Melarang total pemakaian AI di kantor hampir selalu gagal: karyawan tetap akan membuka chatbot di HP pribadi mereka (shadow AI) dan menempelkan data klien diam-diam demi mengejar deadline. Risiko kebocoran data justru makin tak terpantau.",
            "Cara yang jauh lebih sehat adalah menyediakan satu jalur resmi yang aman, cepat, dan jelas batasannya. Jelaskan dengan bahasa sederhana data apa yang aman diproses, data apa yang harus disamarkan lebih dulu, dan sediakan 5 template siap pakai yang langsung meringankan pekerjaan harian mereka.",
          ],
          bullets: [
            "Sediakan satu ruang bersama (Notion, Google Docs, atau repo internal) berisi maksimal 5–10 template teruji per divisi.",
            "Sertakan contoh output 'Bagus' dan 'Gagal' di tiap SOP agar staf baru langsung paham standar kualitasnya.",
            "Jadwalkan evaluasi 20 menit setiap dua minggu untuk memperbarui template berdasarkan kasus nyata yang baru muncul.",
          ],
        },
        {
          id: "template-sop-ai-satu-halaman",
          heading: "Template SOP Pemakaian AI Satu Halaman",
          paragraphs: [
            "Gunakan kerangka ringkas ini untuk mendokumentasikan setiap workflow AI yang sudah lulus tahap pilot di timmu.",
          ],
          block: {
            title: "Template SOP AI Operasional Tim",
            kind: "workflow",
            description:
              "Format SOP satu halaman agar anggota tim non-teknis bisa langsung memakai workflow secara aman dan seragam.",
            variables: [
              "NAMA_PROSES",
              "PEMILIK_SOP",
              "DATA_DILARANG",
              "TEMPLATE_PROMPT_RESMI",
              "SYARAT_ESKALASI",
            ],
            code: `# SOP AI: [NAMA_PROSES]
Pemilik SOP: [PEMILIK_SOP] | Review rutin: tiap tanggal 1

## 1. Kapan Dipakai & Aturan Data
- Pakai hanya lewat akun workspace resmi tim.
- DILARANG memasukkan: [DATA_DILARANG] (samarkan dengan [NAMA_KLIEN] / [NOMOR_ORDER] dulu).

## 2. Template Resmi
[TEMPLATE_PROMPT_RESMI]

## 3. Checklist Sebelum Dikirim / Dipakai
- [ ] Semua angka, tanggal, dan nama sudah dicocokkan ulang dengan data asli.
- [ ] Nada bahasa sesuai standar komunikasi perusahaan.
- [ ] Tidak ada janji layanan di luar kebijakan resmi.

## 4. Jalur Eskalasi ke Manusia
Berhenti dan minta persetujuan supervisor jika: [SYARAT_ESKALASI].`,
          },
        },
      ],
      quiz: [
        {
          question: "Apa dampak paling umum jika perusahaan melarang total penggunaan AI tanpa menyediakan alternatif aman?",
          options: [
            "Karyawan otomatis berhenti memakai AI sepenuhnya.",
            "Muncul shadow AI: karyawan diam-diam memakai akun pribadi di ponsel sehingga risiko kebocoran data makin tidak terpantau.",
            "Kecepatan kerja manual langsung naik dua kali lipat.",
            "Biaya operasional turun hingga nol.",
          ],
          correctIndex: 1,
          explanation:
            "Larangan total tanpa solusi kerja yang praktis mendorong pemakaian diam-diam di akun konsumen gratis yang tidak punya kontrol privasi bisnis.",
        },
        {
          question: "Apa isi paling penting dalam SOP AI satu halaman untuk staf non-teknis?",
          options: [
            "Penjelasan matematis arsitektur Transformer dan attention head.",
            "Aturan data yang dilarang masuk, template prompt siap salin, checklist cek fakta, dan batas eskalasi ke supervisor.",
            "Daftar 50 berita AI terbaru bulan ini.",
            "Sejarah perkembangan machine learning sejak tahun 1950.",
          ],
          correctIndex: 1,
          explanation:
            "Staf operasional membutuhkan panduan konkret yang langsung bisa dijalankan di jam kerja: apa yang aman dimasukkan, template apa yang dipakai, apa yang wajib dicek, dan kapan harus eskalasi.",
        },
      ],
      practiceTask:
        "Pilih satu pekerjaan rutin yang dikerjakan minimal 2 orang di tim atau organisasimu. Tulis SOP AI satu halaman memakai template di atas lalu minta satu rekan mencobanya tanpa bantuan lisan darimu; catat bagian mana yang masih membingungkan.",
      relatedGlossarySlugs: ["human-in-the-loop", "context-engineering", "eval"],
    },
    {
      code: "M13.3",
      slug: "privasi-data-bisnis-dan-hitung-roi-nyata",
      title: "Privasi Data Bisnis & Menghitung ROI AI secara Jujur",
      summary:
        "Tidak semua otomatisasi menghemat uang jika biaya langganan, waktu review, dan perawatannya lebih mahal daripada cara manual. Pelajari klasifikasi data bisnis dan rumus ROI realistis.",
      level: "Menengah",
      readMinutes: 9,
      takeaways: [
        "Bagi data bisnis ke 3 zona privasi (Publik, Internal, Rahasia/PII) untuk menentukan apakah boleh masuk AI cloud, perlu redaksi, atau wajib lokal/terisolasi.",
        "ROI AI nyata harus menghitung biaya tersembunyi: waktu review manusia, langganan tools, biaya token API, dan jam maintenance bulanan.",
        "Hentikan atau sederhanakan workflow AI yang justru menambah waktu koreksi dibanding mengerjakannya langsung.",
      ],
      sections: [
        {
          id: "tiga-zona-privasi-data-bisnis",
          heading: "Peta Privasi Data Bisnis: Mana yang Boleh Masuk AI",
          paragraphs: [
            "Sebelum menempelkan laporan keuangan, daftar kontak pelanggan, atau draf kontrak ke layanan AI, bedakan data perusahaan ke tiga kelompok tegas agar tidak melanggar kepercayaan klien maupun regulasi perlindungan data pribadi (UU PDP):",
          ],
          bullets: [
            "Zona Publik (Aman di semua tool resmi): katalog produk publik, artikel blog, FAQ website, materi promosi yang memang sudah tayang.",
            "Zona Internal (Hanya akun bisnis/API dengan opt-out training): SOP internal, catatan rapat proyek, analisis penjualan agregat tanpa identitas individu.",
            "Zona Terbatas / PII & Rahasia (Wajib redaksi dulu atau tidak dikirim ke cloud umum): NIK, nomor HP/alamat pelanggan, data rekening, gaji karyawan, kontrak NDA ketat, kredensial API dan password.",
          ],
          callout: {
            label: "Aturan Praktis",
            text: "Sebelum menganalisis tabel pelanggan di AI, hapus kolom Nama, Email, Nomor HP, dan Alamat; cukup sisakan `customer_id` anonim, kategori produk, nominal, dan tanggal transaksi. Kualitas analisis angkanya 100% sama, sementara risiko kebocoran PII turun menjadi nol.",
          },
        },
        {
          id: "rumus-roi-jujur-tanpa-angka-bombastis",
          heading: "Menghitung ROI AI secara Jujur (Termasuk Biaya Review)",
          paragraphs: [
            "Banyak klaim ROI AI yang menipu karena hanya menghitung waktu saat AI mengetik (misalnya 30 detik), tetapi pura-pura lupa menghitung 15 menit waktu staf memperbaiki kesalahan, biaya langganan per kursi, biaya API, dan waktu tim teknis membetulkan workflow saat format input berubah.",
            "Gunakan rumus sederhana yang jujur setiap akhir bulan: bandingkan total jam kerja bersih yang dihemat (setelah dikurangi waktu review dan perbaikan error) dikalikan nilai biaya kerja tim, ditambah pengurangan kesalahan mahal, lalu kurangi total biaya langganan, token, dan perawatan.",
          ],
          block: {
            title: "Template Kalkulasi ROI Pilot AI (30 Hari)",
            kind: "checklist",
            description:
              "Isi dengan angka nyata dari pilot 30 hari sebelum memutuskan memperluas anggaran AI.",
            variables: ["NAMA_WORKFLOW", "BIAYA_PER_JAM_IDR"],
            code: `Evaluasi ROI 30 Hari: [NAMA_WORKFLOW]

A. Baseline Manual (Sebelum AI):
- Volume tugas per bulan: ___ kali
- Waktu manual rata-rata per tugas: ___ menit -> Total ___ jam/bulan
- Tingkat kesalahan/revisi awal: ___%

B. Kondisi Setelah AI (Aktual 30 Hari):
- Waktu pengerjaan + waktu review manusia per tugas: ___ menit -> Total ___ jam/bulan
- Jam bersih dihemat per bulan: (Jam A - Jam B) = ___ jam
- Nilai penghematan waktu: ___ jam x Rp [BIAYA_PER_JAM_IDR] = Rp ___

C. Total Biaya AI Bulanan:
- Langganan tools + pemakaian token API: Rp ___
- Waktu perawatan/perbaikan workflow (jam x biaya/jam): Rp ___

D. Keputusan Akhir:
- Net bulanan = Nilai B - Total C.
- Lanjutkan & skala HANYA jika Net positif jelas ATAU kualitas/kecepatan respon pelanggan meningkat terukur.`,
          },
        },
        {
          id: "kapan-harus-mematikan-proyek-ai",
          heading: "Keberanian Mematikan Workflow yang Tidak Efektif",
          paragraphs: [
            "Salah satu tanda kematangan operasional adalah berani mematikan workflow AI yang setelah 30 hari ternyata lebih merepotkan daripada dikerjakan manual atau pakai rumus spreadsheet biasa. Tidak semua masalah butuh LLM: validasi format angka, pengingat jadwal tetap, dan perhitungan stok dasar jauh lebih murah dan 100% akurat memakai kode deterministik biasa.",
          ],
          callout: {
            label: "Kesalahan Umum",
            text: "Memakai LLM berbayar untuk tugas yang sebenarnya cukup diselesaikan satu rumus `SUMIFS` di Google Sheets atau satu filter email biasa; membayar biaya token bulanan sambil menambah risiko kesalahan probabilistik.",
          },
        },
      ],
      quiz: [
        {
          question: "Apa cara paling praktis dan aman sebelum meminta AI menganalisis tren pembelian dari spreadsheet pelanggan?",
          options: [
            "Mengunggah seluruh file beserta nama lengkap, alamat, dan nomor HP agar analisis lebih personal.",
            "Menghapus kolom PII (nama, email, nomor HP, alamat) dan hanya mengirim ID anonim, kategori, tanggal, serta nominal transaksi.",
            "Mengubah warna font kolom nama menjadi putih.",
            "Mengirim file dalam format ZIP terkompresi.",
          ],
          correctIndex: 1,
          explanation:
            "Menghapus kolom PII sebelum analisis mempertahankan 100% informasi pola bisnis sambil menghilangkan risiko kebocoran data pribadi pelanggan.",
        },
        {
          question: "Komponen biaya mana yang paling sering terlupakan saat menghitung ROI penerapan AI?",
          options: [
            "Waktu review manusia, perbaikan kesalahan output, dan jam perawatan workflow saat format input berubah.",
            "Harga monitor komputer kantor.",
            "Jumlah baris pada logo perusahaan.",
            "Biaya listrik lampu ruangan rapat.",
          ],
          correctIndex: 0,
          explanation:
            "AI hampir selalu butuh pengawasan manusia dan pemeliharaan berkala. Mengabaikan waktu review membuat angka penghematan tampak jauh lebih besar daripada kenyataannya.",
        },
      ],
      practiceTask:
        "Ambil satu workflow AI yang sudah kamu pakai (atau rencanakan di M13.1), isi Template Kalkulasi ROI 30 Hari di atas dengan angka riil, dan periksa apakah ada kolom data PII yang bisa dibuang sebelum masuk ke prompt.",
      relatedGlossarySlugs: ["model-routing", "prompt-caching", "eval"],
    },
  ],
};
