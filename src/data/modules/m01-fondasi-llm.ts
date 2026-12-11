import type { CourseModule } from "../types";

export const m01FondasiLlm: CourseModule = {
  number: 1,
  slug: "fondasi-llm",
  title: "Fondasi Mental LLM & Kerja Harian",
  description:
    "Pahami cara kerja model bahasa tanpa mitos, pilih model cepat vs reasoning sesuai tugas, dan bangun kebiasaan kerja harian yang selalu terverifikasi.",
  level: "Pemula",
  icon: "brain-chip",
  outcomes: [
    "Memahami mekanisme prediksi token dan penyebab utama hallucination",
    "Memilih model cepat vs reasoning model sesuai kompleksitas, latency, dan biaya",
    "Menjalankan alur kerja harian berbasis sumber primer dengan verifikasi fakta",
  ],
  lessons: [
    {
      code: "M1.1",
      slug: "cara-kerja-llm-tanpa-mitos",
      title: "Cara Kerja LLM Tanpa Mitos",
      summary:
        "LLM adalah mesin prediksi token probabilistik, bukan database kebenaran. Memahami model mental ini membuat kamu tahu kapan harus percaya dan kapan wajib memeriksa ulang.",
      level: "Pemula",
      readMinutes: 7,
      takeaways: [
        "Membedakan cara kerja mesin prediksi bahasa dari mesin pencari atau database fakta",
        "Mengenali pola tugas yang cocok dan tidak cocok diserahkan ke LLM",
        "Memetakan satu pekerjaan rutin menjadi bagian aman untuk AI dan bagian wajib manusia",
      ],
      sections: [
        {
          id: "mesin-prediksi-probabilistik",
          heading: "LLM adalah mesin prediksi token, bukan otak atau database",
          paragraphs: [
            "Kesalahan paling umum saat mulai memakai AI adalah menganggap LLM seperti karyawan serba tahu yang menyimpan ensiklopedia lengkap di kepalanya. Secara teknis, LLM membaca seluruh teks yang kamu kirim sebagai deretan token, lalu menghitung probabilitas token berikutnya yang paling masuk akal untuk melanjutkan pola tersebut.",
            "Karena bekerja secara probabilistik, LLM sangat kuat saat mengolah struktur bahasa: meringkas dokumen panjang, mengubah catatan mentah menjadi tabel, menerjemahkan gaya komunikasi, menulis kode dari spesifikasi jelas, atau memetakan argumen dari bahan yang kamu berikan. Namun ketika diminta menjawab fakta spesifik yang tidak ada di konteks · misalnya tarif pajak terbaru bulan ini atau nomor pasal kontrak internal, model tetap merangkai kalimat yang terdengar rapi meski isinya tebakan.",
            "Model mental yang jauh lebih akurat adalah melihat LLM sebagai mesin penalaran bahasa (reasoning engine) yang bekerja di atas bahan yang kamu taruh di mejanya. Kalau mejanya kosong, model akan mengarang dari ingatan statistik masa latihannya. Kalau mejanya berisi dokumen resmi dan aturan kerja yang jelas, hasilnya melonjak drastis.",
          ],
          diagram: {
            id: "llm-token-routing",
            caption:
              "Alur pemrosesan token LLM dan pemilihan jalur antara model cepat dan reasoning model.",
          },
          bullets: [
            "Kuat di transformasi: merangkum, merestrukturisasi, membandingkan, dan menyusun draft dari bahan konkret.",
            "Lemah tanpa grounding: angka terbaru, harga live, regulasi yang baru berubah, atau data internal perusahaan.",
            "Output selalu probabilistik: prompt yang sama bisa menghasilkan susunan kalimat berbeda pada dua percobaan.",
          ],
        },
        {
          id: "kenapa-hallucination-terjadi",
          heading: "Kenapa hallucination terasa sangat meyakinkan",
          paragraphs: [
            "Hallucination terjadi ketika model mengeluarkan klaim palsu, kutipan jurnal fiktif, atau nama fungsi library yang tidak pernah ada, tetapi ditulis dengan nada penuh keyakinan. Model tidak sedang 'berbohong' dengan niat buruk · ia hanya menjalankan fungsi objektifnya untuk menghasilkan kelanjutan kalimat yang paling mulus secara bahasa.",
            "Bahaya terbesarnya ada pada gaya bahasa yang terlalu mulus. Otak manusia cenderung mengaitkan kalimat terstruktur dan sopan dengan akurasi faktual. Akibatnya, kesalahan kecil seperti tanggal rilis meleset satu tahun atau parameter API yang dikarang sering lolos saat kamu cuma membaca sekilas.",
          ],
          callout: {
            label: "Kesalahan Umum",
            text: "Menganggap jawaban yang menyertakan nomor pasal, persentase, atau tautan URL pasti akurat. Tanpa tool pencarian aktif atau dokumen sumber yang kamu lampirkan langsung, angka dan URL sering kali dirangkai dari pola statistik semata.",
          },
        },
        {
          id: "memilah-tugas-harian",
          heading: "Memilah tugas yang layak dibantu AI",
          paragraphs: [
            "Sebelum membuka chat AI untuk sebuah pekerjaan, pecah tugas itu menjadi tiga lapisan: bagian pengolahan bahan (baca, ekstrak, bandingkan, susun draft), bagian verifikasi fakta atau aturan bisnis, dan bagian keputusan akhir yang membawa risiko reputasi, hukum, atau finansial.",
            "AI idealnya mengambil beban di lapisan pertama agar waktumu pindah ke lapisan kedua dan ketiga. Gunakan prompt audit di bawah ini setiap kali kamu ragu seberapa jauh sebuah pekerjaan rutin boleh didelegasikan.",
          ],
          block: {
            title: "Audit Pembagian Kerja AI vs Manusia",
            kind: "prompt",
            description:
              "Gunakan untuk memetakan satu pekerjaan berulang sebelum membangun workflow atau automasi.",
            variables: ["DESKRIPSI_PEKERJAAN", "OUTPUT_AKHIR", "RISIKO_UTAMA"],
            code: `Saya ingin memecah satu pekerjaan rutin agar dibantu AI secara aman tanpa mengorbankan akurasi.

Pekerjaan: [DESKRIPSI_PEKERJAAN]
Output akhir yang dibutuhkan: [OUTPUT_AKHIR]
Risiko terbesar jika salah: [RISIKO_UTAMA]

Susun analisis dalam 4 bagian singkat:
1. Alur kerja saat ini (Input -> Proses -> Output)
2. Bagian yang aman dibantu LLM sebagai draft/ekstraksi
3. Bagian yang WAJIB dicek atau diputuskan manusia (human-in-the-loop)
4. Bahan/dokumen sumber yang harus selalu saya tempelkan agar model tidak menebak`,
          },
          callout: {
            label: "Aturan Praktis",
            text: "Perlakukan LLM seperti asisten analis junior yang sangat cepat membaca dan menyusun draft, tetapi tidak pernah boleh mengirim email klien, mengubah data produksi, atau menerbitkan angka publik tanpa tanda tanganmu.",
          },
        },
      ],
      practiceTask:
        "Pilih satu pekerjaan mingguanmu (misalnya membuat laporan progres, membalas komplain, atau merangkum meeting), jalankan prompt Audit Pembagian Kerja di atas, lalu tandai minimal dua titik verifikasi yang wajib tetap di tanganmu.",
      relatedGlossarySlugs: ["llm", "hallucination", "grounding"],
      quiz: [
        {
          question:
            "Mengapa LLM tetap bisa menulis angka, pasal, atau tautan yang salah dengan gaya bahasa sangat meyakinkan?",
          options: [
            "Karena LLM sengaja memalsukan jawaban agar pengguna cepat selesai",
            "Karena LLM memprediksi kelanjutan token paling mulus secara probabilistik, bukan mengambil fakta terverifikasi dari database kebenaran",
            "Karena LLM hanya bisa membaca teks di bawah 100 kata",
            "Karena hallucination hanya terjadi pada teks bahasa Inggris",
          ],
          correctIndex: 1,
          explanation:
            "Model bahasa dioptimalkan untuk menghasilkan kelanjutan pola bahasa yang masuk akal, sehingga tanpa grounding data sumber ia tetap merangkai kalimat rapi meski faktanya meleset.",
        },
        {
          question:
            "Di antara 3 lapisan pekerjaan rutin, bagian mana yang paling tepat diserahkan terlebih dulu ke LLM?",
          options: [
            "Langsung menandatangani dan mengirim kontrak hukum tanpa dibaca",
            "Pengolahan bahan awal seperti merangkum, mengekstrak poin, dan menyusun draft dari dokumen sumber",
            "Menyetujui transfer pembayaran vendor secara otomatis",
            "Menghapus data pelanggan lama tanpa konfirmasi",
          ],
          correctIndex: 1,
          explanation:
            "LLM unggul di pengolahan bahasa dan penyusunan draft awal, sementara verifikasi fakta dan keputusan berisiko tinggi tetap berada di tangan manusia.",
        },
      ],
    },
    {
      code: "M1.2",
      slug: "token-context-window-multimodal",
      title: "Token, Context Window & Input Multimodal",
      summary:
        "Memahami cara teks dihitung sebagai token, batas kerja context window, serta cara memanfaatkan gambar, PDF, dan screenshot agar konteks kerjamu jauh lebih presisi.",
      level: "Pemula",
      readMinutes: 7,
      takeaways: [
        "Menghitung dampak panjang teks Bahasa Indonesia terhadap konsumsi token dan biaya",
        "Memahami kenapa context window besar tidak berarti kamu bebas menumpuk bahan tanpa struktur",
        "Menggunakan input multimodal (screenshot UI, tabel, PDF) untuk mempercepat analisis",
      ],
      sections: [
        {
          id: "cara-token-bekerja",
          heading: "Token bukan sama persis dengan kata",
          paragraphs: [
            "LLM tidak membaca kalimat kata demi kata seperti manusia, melainkan memecahnya menjadi potongan karakter yang disebut token. Pada teks bahasa Inggris, rata-rata 100 token setara dengan sekitar 75 kata. Namun untuk Bahasa Indonesia, banyak imbuhan dan kosakata lokal dipecah menjadi lebih banyak sub-kata, sehingga 100 kata Bahasa Indonesia sering memakan 150 hingga 190 token.",
            "Perbedaan ini penting karena tiga hal langsung bergantung pada token: biaya API, kecepatan respons (latency), dan kapasitas ruang kerja model. Dokumen PDF 40 halaman penuh tabel atau log terminal berulang bisa menghabiskan puluhan ribu token dalam sekali kirim, membuat jawaban lebih lambat sekaligus lebih mahal.",
          ],
          callout: {
            label: "Contoh Nyata",
            text: "Menempelkan seluruh file ekspor CSV 2.000 baris ke chat biasa sering menghabiskan 40.000+ token hanya untuk menanyakan tren 5 produk teratas. Ringkas dulu lewat filter spreadsheet atau kirim 20 baris sampel + agregasi ringkasnya.",
          },
        },
        {
          id: "batas-context-window",
          heading: "Context window adalah meja kerja, bukan gudang arsip",
          paragraphs: [
            "Context window adalah total kapasitas token yang bisa dilihat model dalam satu percakapan · mencakup instruksi sistem, seluruh riwayat pesan sebelumnya, dokumen yang kamu unggah, output tool, hingga jawaban yang sedang ditulis model. Model modern late-2026 banyak yang menawarkan context window 200K sampai 1 juta token.",
            "Meski mejanya sangat lebar, kualitas penalaran model tetap menurun ketika terlalu banyak dokumen tidak relevan atau percakapan lama yang sudah berubah arah menumpuk di sana. Gejala ini disebut context rot dan akan kamu bedah tuntas di Modul 02. Intinya sederhana: masukkan hanya bagian yang dibutuhkan untuk tugas saat ini, dan beri label jelas di tiap bagian.",
          ],
          bullets: [
            "Setiap balasan di chat mengirim ulang seluruh riwayat sebelumnya ke dalam context window.",
            "Informasi di awal dan akhir konteks biasanya dibaca lebih tajam daripada detail kecil yang terkubur di tengah.",
            "Saat topik berubah drastis, membuka sesi chat baru jauh lebih bersih daripada meneruskan thread lama.",
          ],
        },
        {
          id: "kekuatan-input-multimodal",
          heading: "Memanfaatkan input multimodal untuk kerja nyata",
          paragraphs: [
            "Banyak pekerjaan harian tidak berbentuk teks mulus: bug layout UI, grafik dashboard penjualan, foto nota pembelian, slide presentasi, atau rekaman rapat. Model multimodal modern bisa membaca gambar, PDF, audio, dan teks sekaligus dalam satu ruang konteks.",
            "Kunci memakai input visual agar tidak meleset adalah memisahkan antara observasi (apa yang benar-benar terlihat di gambar) dan interpretasi (dugaan penyebab atau saran perbaikan). Dengan begitu, kamu cepat sadar jika model salah membaca angka kecil di screenshot.",
          ],
          block: {
            title: "Ekstraksi & Audit dari Screenshot atau Dokumen",
            kind: "prompt",
            description:
              "Tempelkan bersama screenshot dashboard, tabel PDF, atau tampilan UI yang ingin dianalisis.",
            variables: ["JENIS_GAMBAR", "PERTANYAAN_UTAMA"],
            code: `Analisis lampiran [JENIS_GAMBAR] ini untuk menjawab: [PERTANYAAN_UTAMA].

Ikuti struktur output berikut secara ketat:
1. Observasi Langsung: catat angka, label, atau elemen yang TERLIHAT JELAS di gambar (tulis "[TIDAK TERBACA]" jika buram/terpotong, jangan menebak).
2. Temuan Utama: 3 pola atau anomali paling penting berdasarkan observasi di atas.
3. Pertanyaan Lanjutan: data tambahan apa yang masih dibutuhkan sebelum mengambil keputusan.`,
          },
        },
      ],
      practiceTask:
        "Ambil satu screenshot halaman web, grafik laporan, atau tabel PDF dari pekerjaanmu, unggah ke LLM multimodal dengan prompt Ekstraksi di atas, lalu cek apakah ada satu pun angka yang salah dibaca model.",
      relatedGlossarySlugs: ["token", "context-window", "context-rot"],
      quiz: [
        {
          question:
            "Mengapa 100 kata teks Bahasa Indonesia umumnya memakan lebih banyak token dibanding 100 kata bahasa Inggris?",
          options: [
            "Karena Bahasa Indonesia memakai huruf kapital lebih banyak",
            "Karena banyak imbuhan dan kosakata Bahasa Indonesia dipecah menjadi beberapa sub-kata oleh tokenizer model",
            "Karena model menggandakan setiap kalimat non-Inggris",
            "Karena token selalu dihitung per huruf",
          ],
          correctIndex: 1,
          explanation:
            "Tokenizer sebagian besar LLM lebih sering memecah kata berimbuhan Bahasa Indonesia menjadi beberapa potongan token, sehingga konsumsi token lebih tinggi.",
        },
        {
          question:
            "Saat menganalisis screenshot dashboard atau tabel PDF memakai LLM multimodal, mengapa penting memisahkan bagian 'Observasi Langsung' dari 'Temuan/Interpretasi'?",
          options: [
            "Agar kamu cepat mendeteksi jika model salah membaca angka kecil atau label sebelum menarik kesimpulan dari angka keliru tersebut",
            "Karena model multimodal tidak bisa menuliskan lebih dari satu bagian",
            "Agar ukuran file gambar otomatis mengecil",
            "Untuk menghapus kebutuhan membaca gambar aslinya",
          ],
          correctIndex: 0,
          explanation:
            "Memisahkan apa yang terbaca di gambar dari analisis penyebabnya membuat kesalahan pembacaan OCR/visual langsung terlihat.",
        },
      ],
    },
    {
      code: "M1.3",
      slug: "fast-vs-reasoning-model-routing",
      title: "Fast vs Reasoning Model Routing",
      summary:
        "Tidak ada satu model yang optimal untuk semua tugas. Pelajari kapan memakai model cepat yang hemat dan kapan mengaktifkan reasoning model agar kualitas, biaya, dan kecepatan seimbang.",
      level: "Pemula",
      readMinutes: 8,
      takeaways: [
        "Memahami perbedaan arsitektur kerja model cepat (fast/non-reasoning) vs reasoning model",
        "Menggunakan decision matrix untuk memilih tier model sesuai risiko dan kerumitan tugas",
        "Menghindari pemborosan biaya dan waktu tunggu akibat memakai reasoning model untuk tugas mekanis",
      ],
      sections: [
        {
          id: "dua-kelas-model-2026",
          heading: "Dua kelas utama model AI di 2026",
          paragraphs: [
            "Salah satu perubahan terbesar cara kerja praktisi AI di 2026 adalah pemisahan jelas antara Fast Model dan Reasoning Model. Fast model (tier ringan/cepat seperti kelas Flash, Mini, atau Haiku) merespons hampir instan dengan biaya token sangat rendah. Model ini langsung mengeluarkan jawaban tanpa menghabiskan ribuan token berpikir internal.",
            "Sebaliknya, Reasoning Model mengalokasikan 'thinking budget' · langkah penalaran internal untuk menguji hipotesis, mengecek kontradiksi, dan menyusun rencana sebelum mencetak jawaban akhir. Hasilnya jauh lebih akurat untuk debugging berlapis, desain arsitektur sistem, analisis klausul kontrak, atau soal logika multi-syarat. Harganya jelas: latency beberapa detik hingga menit lebih lama dan biaya token yang bisa 5 hingga 20 kali lebih tinggi.",
          ],
          bullets: [
            "Fast Model: ideal untuk klasifikasi tiket, ekstraksi JSON, merapikan catatan rapat, terjemahan, dan autocomplete kode.",
            "Reasoning Model: ideal untuk merancang spesifikasi fitur, mencari root cause bug sulit, audit keamanan, dan evaluasi output (LLM-as-a-Judge).",
            "Kesalahan umum: memakai reasoning model untuk merapikan typo email (lambat dan boros) atau memakai fast model untuk merancang migrasi database (rawan cacat logika).",
          ],
        },
        {
          id: "pola-model-routing",
          heading: "Pola Model Routing: gunakan otak tepat di tahap tepat",
          paragraphs: [
            "Dalam workflow profesional · baik saat bekerja manual di chat maupun saat membangun aplikasi AI, kamu tidak harus memilih satu model untuk seluruh alur. Model Routing berarti memasang model berbeda pada tiap langkah sesuai tingkat kesulitannya.",
            "Pola yang paling sering berhasil di lapangan adalah 'Reason First, Execute Fast': pakai reasoning model sekali di awal untuk menyusun rencana, rubrik, atau spesifikasi ketat; lalu serahkan eksekusi repetitif (misalnya memproses 100 baris data sesuai schema atau menulis komponen boilerplate) ke fast model yang cepat dan murah.",
          ],
          callout: {
            label: "Contoh Nyata",
            text: "Saat membangun pipeline klasifikasi 500 feedback pelanggan: pakai Reasoning Model sekali untuk merancang taksonomi kategori dan 6 contoh few-shot yang tajam, lalu jalankan 500 klasifikasinya memakai Fast Model dengan Structured Output. Biaya turun lebih dari 80% dengan akurasi hampir setara.",
          },
        },
        {
          id: "matriks-keputusan-routing",
          heading: "Matriks praktis memilih tier model",
          paragraphs: [
            "Sebelum menjalankan tugas, tanyakan tiga hal: apakah kesalahan di tugas ini mahal dampaknya, apakah masalahnya butuh lebih dari 2 langkah logika, dan seberapa sering tugas ini diulang per hari. Gunakan panduan checklist berikut sebagai standar tim atau kebiasaan pribadimu.",
          ],
          block: {
            title: "Decision Matrix: Fast vs Reasoning Model",
            kind: "checklist",
            description:
              "Gunakan aturan ini saat menentukan model di aplikasi chat, agentic IDE, atau pipeline API.",
            variables: ["NAMA_TUGAS", "VOLUME_HARIAN", "DAMPAK_SALAH"],
            code: `Tugas: [NAMA_TUGAS] | Volume: [VOLUME_HARIAN] | Dampak jika salah: [DAMPAK_SALAH]

PILIH FAST MODEL jika sebagian besar benar:
[ ] Input sudah jelas dan aturan pengerjaan eksplisit (transformasi, ekstraksi, ringkasan)
[ ] Butuh respons real-time (< 2 detik) atau volume eksekusi tinggi
[ ] Kesalahan mudah terdeteksi oleh validasi schema / lint / review cepat

PILIH REASONING MODEL jika salah satu benar:
[ ] Butuh perencanaan multi-langkah, trade-off arsitektur, atau debugging tanpa petunjuk jelas
[ ] Dokumen penuh syarat bersilang (kontrak, kebijakan, audit keamanan, spec teknis)
[ ] Dipakai sebagai verifier / reviewer (LLM-as-a-Judge) untuk memeriksa output model lain`,
          },
          callout: {
            label: "Aturan Praktis",
            text: "Jangan percaya klaim benchmark umum secara mentah. Ambil 5 contoh tugas nyatamu, jalankan di Fast Model dan Reasoning Model, lalu bandingkan langsung: jika Fast Model sudah lolos 5/5 setelah konteksnya dirapikan, kamu tidak perlu membayar biaya Reasoning Model.",
          },
        },
      ],
      practiceTask:
        "Daftar 5 tugas yang paling sering kamu lempar ke AI minggu ini, lalu kelompokkan mana yang cukup pakai Fast Model dan mana yang benar-benar butuh Reasoning Model berdasarkan Decision Matrix di atas.",
      relatedGlossarySlugs: ["reasoning-model", "model-routing", "token"],
      quiz: [
        {
          question:
            "Kamu perlu mengklasifikasikan 1.000 pesan feedback pelanggan ke dalam 5 kategori jelas dengan format JSON ketat. Pilihan model paling efisien adalah...",
          options: [
            "Reasoning Model paling lambat dan mahal untuk semua 1.000 pesan",
            "Fast Model dengan Structured Output (setelah aturan dan contohnya disusun rapi)",
            "Model generator gambar multimodal",
            "Memproses manual satu per satu tanpa schema",
          ],
          correctIndex: 1,
          explanation:
            "Klasifikasi bervolume tinggi dengan aturan jelas adalah kekuatan utama Fast Model, jauh lebih cepat dan hemat biaya tanpa mengorbankan akurasi.",
        },
        {
          question:
            "Apa inti dari pola Model Routing 'Reason First, Execute Fast'?",
          options: [
            "Memakai Reasoning Model sekali di awal untuk menyusun rencana, skema, atau rubrik, lalu memakai Fast Model untuk eksekusi repetitifnya",
            "Selalu memakai dua model secara acak untuk setiap pertanyaan",
            "Menghindari Reasoning Model di semua kondisi demi menghemat biaya",
            "Memakai Fast Model untuk merancang arsitektur keamanan lalu Reasoning Model untuk memperbaiki typo",
          ],
          correctIndex: 0,
          explanation:
            "Menempatkan Reasoning Model di tahap perencanaan dan Fast Model di eksekusi berulang memberi keseimbangan optimal antara kualitas, kecepatan, dan biaya.",
        },
      ],
    },
    {
      code: "M1.4",
      slug: "alur-kerja-harian-dan-verifikasi",
      title: "Alur Kerja Harian & Verifikasi Fakta",
      summary:
        "Bangun alur kerja harian yang konsisten untuk riset bersumber, ringkasan rapat, dan tulisan Bahasa Indonesia yang natural, selalu ditutup dengan verifikasi cepat.",
      level: "Pemula",
      readMinutes: 8,
      takeaways: [
        "Membedakan sumber primer dan sekunder sebelum menyuruh AI merangkum riset",
        "Menghasilkan tulisan kerja Bahasa Indonesia yang ringkas, natural, dan bebas gaya kaku",
        "Menjalankan protokol fact-check 60 detik sebelum mengirim atau menerbitkan output AI",
      ],
      sections: [
        {
          id: "riset-berbasis-sumber-primer",
          heading: "Riset cepat dimulai dari sumber primer, bukan pertanyaan kabur",
          paragraphs: [
            "Banyak orang memakai AI untuk riset dengan mengetik pertanyaan lebar seperti 'jelaskan tren pembayaran digital di Indonesia'. Hasilnya hampir pasti rangkuman generik tanpa tanggal, tanpa sumber yang bisa dibuka, dan sering mencampur data lama dengan kondisi sekarang.",
            "Workflow riset yang jauh lebih kuat membalik urutan kerjanya: kumpulkan dulu 2–4 sumber primer (dokumentasi resmi, laporan tahunan, halaman pricing, atau regulasi resmi), lalu minta AI mengekstrak fakta, menandai konflik antar sumber, dan menyusun tabel perbandingan. AI bertugas mempercepat pembacaan dan sintesis · bukan menggantikan sumber.",
          ],
          bullets: [
            "Sumber primer: dokumentasi resmi produk, laporan resmi, data langsung, changelog, teks kebijakan.",
            "Sumber sekunder: rangkuman blog, thread media sosial, atau opini analis · berguna untuk konteks, tidak cukup untuk angka final.",
            "Wajib minta tanggal data dan kutipan bagian sumber di setiap klaim penting.",
          ],
        },
        {
          id: "menulis-bahasa-indonesia-natural",
          heading: "Membuat tulisan Bahasa Indonesia tidak terasa seperti terjemahan",
          paragraphs: [
            "Output Bahasa Indonesia dari LLM sering terasa kaku, berbasa-basi, dan penuh frasa klise terjemahan dari bahasa Inggris. Penyebabnya bukan karena model tidak bisa menulis natural, melainkan karena instruksinya hanya menyebut kata kabur seperti 'buat santai tapi profesional'.",
            "Cara tercepat memperbaikinya adalah memberi tiga pagar konkret: siapa pembacanya, batas panjang maksimal (misalnya 150 kata), dan 1–2 contoh kalimat asli buatanmu sendiri sebagai acuan ritme. Tambahkan juga daftar kata terlarang agar model membuang pembukaan basa-basi.",
          ],
          callout: {
            label: "Contoh Nyata",
            text: "Untuk email follow-up klien Indonesia, instruksi yang bekerja jauh lebih baik adalah: 'Maksimal 130 kata. Langsung masuk ke 3 keputusan rapat di paragraf pertama. Gunakan sapaan Mas/Mbak, tanpa paragraf pembuka basa-basi.'",
          },
        },
        {
          id: "protokol-verifikasi-60-detik",
          heading: "Protokol verifikasi fakta 60 detik sebelum kirim",
          paragraphs: [
            "Sebelum menyalin hasil AI ke email klien, laporan tim, atau dokumen publik, jalankan satu kali putaran audit klaim. Mintalah model sendiri menandai setiap fakta keras · angka, nama orang/produk, tanggal, harga, dan janji deadline, lalu periksa hanya poin yang bertanda perlu cek.",
            "Pendekatan ini menghemat banyak waktu karena kamu tidak perlu curiga pada setiap kata sambung, cukup memverifikasi klaim yang benar-benar bisa merusak kredibilitas jika meleset.",
          ],
          block: {
            title: "Audit Klaim & Anti-Hallucination Sebelum Kirim",
            kind: "prompt",
            description:
              "Jalankan pada draft email, laporan, atau ringkasan riset sebelum kamu mengirimkannya ke orang lain.",
            variables: ["SUMBER_ASLI", "DRAFT_OUTPUT"],
            code: `Bandingkan <draft> terhadap <sumber_asli>. Tugasmu hanya mengaudit akurasi, bukan menulis ulang gaya bahasa.

Buat tabel dengan kolom:
Klaim di Draft | Status | Bukti / Catatan

Aturan status:
- [TERVERIFIKASI]: didukung langsung oleh <sumber_asli>
- [ASUMSI / TAMBAHAN]: tidak tertulis di <sumber_asli>, ditambahkan oleh model
- [KONFLIK]: bertentangan dengan angka, tanggal, atau aturan di <sumber_asli>

<sumber_asli>
[SUMBER_ASLI]
</sumber_asli>

<draft>
[DRAFT_OUTPUT]
</draft>`,
          },
        },
      ],
      practiceTask:
        "Ambil satu catatan rapat atau dokumen singkat, minta AI membuat draft email tindak lanjut maksimal 130 kata, lalu jalankan prompt Audit Klaim di atas untuk melihat apakah ada satu pun detail yang dikarang di luar catatan aslimu.",
      relatedGlossarySlugs: ["grounding", "hallucination", "human-in-the-loop"],
      quiz: [
        {
          question:
            "Apa langkah paling efektif menjalankan protokol verifikasi cepat 60 detik sebelum mengirim draft hasil AI ke klien?",
          options: [
            "Membaca ulang tanda baca saja tanpa melihat dokumen sumber",
            "Mengaudit semua fakta keras (angka, tanggal, nama, harga, janji deadline) terhadap sumber asli dan menandai klaim tambahan yang tidak ada di sumber",
            "Meminta model yang sama menjawab 'apakah tulisan ini sudah benar?' tanpa melampirkan sumber",
            "Menghapus seluruh angka dari email agar aman",
          ],
          correctIndex: 1,
          explanation:
            "Membandingkan klaim keras di draft secara eksplisit terhadap dokumen sumber langsung menangkap tambahan atau asumsi yang disisipkan model.",
        },
        {
          question:
            "Mengapa menambahkan batas panjang kata dan 1 contoh kalimat aslimu jauh lebih ampuh daripada hanya menulis 'gunakan bahasa Indonesia yang santai'?",
          options: [
            "Karena model tidak mengerti arti kata 'santai'",
            "Karena batas panjang dan contoh nyata memberi patokan ritme serta struktur konkret yang langsung ditiru model",
            "Agar output selalu berbentuk tabel",
            "Karena contoh kalimat menggantikan kebutuhan menyebutkan pembaca target",
          ],
          correctIndex: 1,
          explanation:
            "Patokan terukur (batas kata, contoh gaya, larangan pembuka klise) membuang ambiguitas sehingga hasil tulisan Bahasa Indonesia terasa jauh lebih natural.",
        },
      ],
    },
  ],
};
