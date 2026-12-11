import type { CourseModule } from "../types";

export const m02ContextEngineering: CourseModule = {
  number: 2,
  slug: "context-engineering",
  title: "Context Engineering",
  description:
    "Tinggalkan trik prompt satu kalimat seperti 'act as an expert'. Pelajari cara merancang paket konteks, menjaga context budget, mencegah context rot, dan memilih antara Long Context vs RAG.",
  level: "Pemula",
  icon: "layers",
  outcomes: [
    "Menyusun brief terstruktur dengan 4 pilar Context Engineering",
    "Mengelola context budget dan memotong context rot lewat teknik compaction",
    "Menentukan kapan cukup memakai Long Context + Prompt Caching dan kapan butuh RAG",
  ],
  lessons: [
    {
      code: "M2.1",
      slug: "dari-prompt-tricks-ke-context-engineering",
      title: "Dari Prompt Tricks ke Context Engineering",
      summary:
        "Trik lama seperti 'bertindaklah sebagai pakar kelas dunia' tidak lagi menentukan kualitas output. Di 2026, hasil kerja AI ditentukan oleh seberapa rapi kamu merekayasa seluruh konteks yang masuk ke model.",
      level: "Pemula",
      readMinutes: 8,
      takeaways: [
        "Memahami alasan trik persona tunggal gagal pada pekerjaan nyata",
        "Menguasai 4 pilar Context Engineering: instruksi, data grounding, tools, dan state/memory",
        "Menggunakan pemisah struktur (XML/Markdown tags) agar instruksi tidak bercampur dengan data mentah",
      ],
      sections: [
        {
          id: "kenapa-prompt-tricks-usang",
          heading: "Kenapa 'act as an expert' sudah tidak cukup",
          paragraphs: [
            "Pada 2023–2024, banyak panduan berputar di sekitar mantra pembuka seperti 'Bertindaklah sebagai konsultan strategi dengan pengalaman 20 tahun'. Pada model modern 2026, kalimat seperti itu hampir tidak menambah kecerdasan baru · ia paling hanya sedikit mengubah pilihan kosakata menjadi lebih formal.",
            "Alasan output AI meleset di dunia kerja hampir selalu karena kekurangan konteks operasional: model tidak tahu siapa penerimanya, aturan bisnis mana yang berlaku, format apa yang dibutuhkan sistem berikutnya, dan contoh seperti apa yang dianggap bagus oleh timmu. Memoles satu kalimat perintah tanpa memberi bahan kerja yang tepat sama seperti menyuruh desainer membuat poster tanpa brief produk.",
          ],
          diagram: {
            id: "context-engineering-layers",
            caption:
              "Lapisan Context Engineering: instruksi sistem, dokumen grounded, memori, tools, dan format output.",
          },
          callout: {
            label: "Kesalahan Umum",
            text: "Menulis prompt sepanjang 3 paragraf penuh kata sifat ('sangat tajam, kreatif, mendalam, komprehensif') sambil lupa menyertakan data aktual, target pembaca, dan batasan output.",
          },
        },
        {
          id: "empat-pilar-context-engineering",
          heading: "Empat pilar Context Engineering",
          paragraphs: [
            "Context Engineering adalah disiplin memilih, menyusun, dan membatasi seluruh informasi yang masuk ke context window pada momen tepat agar model bisa menyelesaikan tugas dengan konsisten. Ada empat komponen yang selalu perlu kamu periksa:",
          ],
          bullets: [
            "Instructions (Aturan Kerja): tugas utama, batasan keras, format output, dan kriteria selesai.",
            "Grounding Data (Bahan Sumber): dokumen resmi, potongan kode, riwayat tiket, atau data angka yang jadi acuan tunggal.",
            "Examples & Standards (Standar Kualitas): 1–3 contoh output yang terbukti bagus (few-shot) atau tone guide ringkas.",
            "State & Tools (Posisi Kerja & Akses): keputusan yang sudah diambil di langkah sebelumnya serta tool apa saja yang boleh dipakai model.",
          ],
        },
        {
          id: "struktur-pemisah-xml",
          heading: "Pisahkan aturan dari data dengan tag eksplisit",
          paragraphs: [
            "Ketika kamu menempelkan instruksi dan teks dokumen dalam satu blok paragraf datar, model bisa bingung membedakan mana perintah yang harus diikuti dan mana teks mentah yang cuma perlu diolah. Menggunakan pembungkus eksplisit seperti XML tags (`<task>`, `<grounding_data>`, `<rules>`, `<output_format>`) atau heading Markdown yang konsisten membuat batas peran tiap bagian terbaca tegas.",
            "Struktur ini juga mempermudah kamu menguji ulang prompt: kalau hasilnya terlalu panjang atau meleset formatnya, kamu tahu persis blok mana yang perlu diperbaiki tanpa membongkar semuanya.",
          ],
          block: {
            title: "Template 4-Layer Context Brief",
            kind: "prompt",
            description:
              "Kerangka dasar Context Engineering yang bisa dipakai ulang untuk hampir semua tugas kerja.",
            variables: ["TUJUAN_TUGAS", "AUDIENS", "DATA_SUMBER", "LARANGAN", "FORMAT_OUTPUT"],
            code: `<task>
[TUJUAN_TUGAS]
Target pembaca/pengguna: [AUDIENS]
</task>

<grounding_data>
[DATA_SUMBER]
</grounding_data>

<rules>
- Gunakan HANYA fakta dari <grounding_data>. Jangan menambah data dari luar.
- Jika informasi penting tidak tersedia, tulis di bagian "Perlu Klarifikasi".
- Hindari: [LARANGAN]
</rules>

<output_format>
[FORMAT_OUTPUT]
</output_format>`,
          },
        },
      ],
      practiceTask:
        "Ambil satu prompt satu kalimat yang terakhir kamu pakai dan hasilnya kurang memuaskan, lalu susun ulang memakai Template 4-Layer Context Brief di atas. Jalankan keduanya dan bandingkan kualitas hasilnya.",
      relatedGlossarySlugs: ["context-engineering", "grounding", "context-window"],
      quiz: [
        {
          question:
            "Apa fungsi utama membungkus bagian prompt dengan tag eksplisit seperti <task>, <grounding_data>, dan <rules>?",
          options: [
            "Agar prompt bisa dijalankan sebagai halaman HTML di browser",
            "Memisahkan tegas mana instruksi kerja, mana data mentah acuan, dan mana batasan sehingga model tidak mencampuradukkannya",
            "Mengurangi jumlah token menjadi setengahnya secara otomatis",
            "Menggantikan kebutuhan menuliskan format output",
          ],
          correctIndex: 1,
          explanation:
            "Delimiter eksplisit membuat batas peran tiap blok informasi jelas bagi model dan memudahkan kamu men-debug bagian tertentu jika hasil meleset.",
        },
        {
          question:
            "Mengapa kalimat pembuka seperti 'Bertindaklah sebagai pakar berpengalaman 20 tahun' saja tidak cukup menjamin hasil kerja AI yang akurat?",
          options: [
            "Karena tanpa data grounding, audiens jelas, format output, dan aturan bisnis, model tetap hanya menebak konteks operasionalmu",
            "Karena model 2026 menolak instruksi peran sama sekali",
            "Karena kalimat peran selalu menyebabkan error sintaks",
            "Karena kualitas hasil hanya ditentukan oleh panjang prompt",
          ],
          correctIndex: 0,
          explanation:
            "Kualitas output ditentukan oleh kelengkapan konteks operasional (data sumber, aturan, standar kualitas, dan state), bukan hanya label persona.",
        },
      ],
    },
    {
      code: "M2.2",
      slug: "context-budget-dan-context-rot",
      title: "Context Budget & Mencegah Context Rot",
      summary:
        "Chat yang terlalu panjang membuat kualitas jawaban diam-diam menurun jauh sebelum batas token penuh. Pelajari cara mengatur context budget dan memotong noise lewat compaction.",
      level: "Pemula",
      readMinutes: 9,
      takeaways: [
        "Mengenali gejala context rot pada percakapan panjang atau sesi coding",
        "Mengelola context budget dengan memangkas output tool dan dokumen yang tidak relevan",
        "Menerapkan teknik compaction untuk memindahkan state bersih ke sesi baru",
      ],
      sections: [
        {
          id: "mengenal-context-rot",
          heading: "Apa itu Context Rot dan tanda-tandanya",
          paragraphs: [
            "Pernah merasa di awal percakapan AI sangat tajam, lalu setelah 25 kali revisi bolak-balik jawabannya mulai melupakan aturan awal, mengulang kesalahan yang sudah diperbaiki, atau mencampur keputusan versi lama dengan versi baru? Fenomena itulah yang disebut context rot.",
            "Context rot terjadi bahkan ketika total token kamu baru 20–30% dari batas maksimum context window. Penyebabnya adalah rasio sinyal terhadap noise yang memburuk: di dalam riwayat chat menumpuk ide yang sudah dibatalkan, pesan error lama, revisi gagal, dan log panjang. Model harus membagi perhatiannya (attention) ke seluruh tumpukan tersebut, sehingga instruksi aktif tenggelam di tengah.",
          ],
          bullets: [
            "Tanda 1: Model mulai melanggar larangan yang sudah kamu tulis jelas di pesan pertama.",
            "Tanda 2: Model menghidupkan kembali kode atau paragraf lama yang sudah kamu minta hapus.",
            "Tanda 3: Jawaban makin panjang dan defensif, tapi tidak benar-benar menyelesaikan masalah inti.",
          ],
        },
        {
          id: "mengelola-context-budget",
          heading: "Mengelola Context Budget secara sadar",
          paragraphs: [
            "Anggap ruang konteks sebagai anggaran terbatas · bukan cuma soal biaya API, melainkan anggaran fokus model. Setiap kali kamu menempelkan dokumen 20 halaman padahal hanya butuh 2 pasal di dalamnya, atau membiarkan 500 baris stack trace berulang masuk ke chat, kamu sedang memboroskan context budget pada noise.",
            "Ada tiga kebiasaan sederhana menjaga budget tetap sehat: potong input hanya ke bagian relevan sebelum dikirim, rapikan output tool/log yang terlalu panjang, dan pisahkan fase eksplorasi (brainstorming) dari fase eksekusi (penulisan final atau coding).",
          ],
          callout: {
            label: "Aturan Praktis",
            text: "Jika kamu sudah dua kali mengoreksi kesalahan yang sama di satu thread chat, jangan terus berdebat di thread itu. Ringkas keputusan finalnya, tutup thread lama, dan mulai sesi baru yang bersih.",
          },
        },
        {
          id: "teknik-compaction",
          heading: "Teknik Compaction: reset bersih tanpa kehilangan progres",
          paragraphs: [
            "Compaction adalah praktik merangkum seluruh percakapan panjang menjadi satu blok state padat (150–250 kata) yang hanya memuat fakta final, keputusan yang sudah dikunci, dan tugas berikutnya. Blok itulah yang kamu bawa ke sesi chat baru.",
            "Dengan compaction, seluruh jalan buntu dan revisi gagal ditinggalkan di sesi lama. Sesi baru mulai dengan rasio sinyal hampir 100%, biaya token per giliran langsung turun drastis, dan akurasi model kembali tajam.",
          ],
          block: {
            title: "Session Compaction & Handoff Summary",
            kind: "prompt",
            description:
              "Jalankan di akhir sesi diskusi/debugging panjang sebelum pindah ke sesi baru yang bersih.",
            variables: ["TUJUAN_AKHIR", "STATUS_TERAKHIR"],
            code: `Percakapan ini sudah cukup panjang. Sebelum saya pindah ke sesi baru agar konteks tetap bersih, buat ringkasan handoff padat (maksimal 250 kata) untuk tujuan: [TUJUAN_AKHIR].

Format wajib:
1. Keputusan Final (hanya yang sudah disepakati; buang semua opsi yang batal)
2. Artefak / File Aktif (nama file, struktur, atau versi draft terakhir)
3. Masalah & Kendala yang Masih Terbuka
4. 1–3 Langkah Berikutnya yang Harus Langsung Dikerjakan

Catatan status terakhir: [STATUS_TERAKHIR]`,
          },
        },
      ],
      practiceTask:
        "Buka salah satu thread chat AI terpanjangmu yang sedang dipakai mengerjakan proyek, jalankan prompt Session Compaction di atas, lalu tempelkan hasilnya ke chat baru dan bandingkan ketajaman responsnya.",
      relatedGlossarySlugs: ["context-budget", "context-rot", "compaction"],
      quiz: [
        {
          question:
            "Mengapa Context Rot bisa terjadi padahal jumlah token percakapanmu baru 25% dari kapasitas maksimum context window?",
          options: [
            "Karena rasio sinyal terhadap noise memburuk akibat tumpukan revisi gagal, ide yang dibatalkan, dan log panjang yang memecah perhatian model",
            "Karena penyedia AI sengaja membatasi kualitas setelah 10 pesan",
            "Karena context window hanya bisa dipakai sekali sehari",
            "Karena model menghapus pesan pertama secara otomatis setelah 5 menit",
          ],
          correctIndex: 0,
          explanation:
            "Context rot disebabkan oleh polusi noise dan instruksi yang saling tumpang tindih di riwayat chat, bukan semata-mata karena batas token penuh.",
        },
        {
          question:
            "Langkah paling efektif saat kamu sudah dua kali mengoreksi kesalahan yang sama di thread chat yang panjang adalah...",
          options: [
            "Menulis koreksi ketiga dengan huruf kapital semua di thread yang sama",
            "Menjalankan Compaction untuk meringkas keputusan final & status aktif, lalu melanjutkan di sesi chat baru yang bersih",
            "Menempelkan seluruh dokumentasi perusahaan ke thread tersebut",
            "Membiarkan model mengulang lagi tanpa mengubah konteks",
          ],
          correctIndex: 1,
          explanation:
            "Compaction membuang seluruh jalan buntu lama dan memulai sesi segar dengan rasio sinyal tinggi.",
        },
      ],
    },
    {
      code: "M2.3",
      slug: "grounding-memory-files-struktur-input",
      title: "Grounding, Memory Files & Struktur Input",
      summary:
        "Jangan mengetik ulang konteks bisnis, gaya bahasa, atau aturan kerja di setiap chat. Kemas pengetahuan permanen menjadi memory file ringkas dan kuatkan dengan few-shot terkurasi.",
      level: "Pemula",
      readMinutes: 9,
      takeaways: [
        "Membuat file memori pribadi atau proyek (<300 kata) yang mudah disuntikkan ke sesi mana pun",
        "Memilih 2–3 contoh few-shot yang tepat untuk mengunci format dan nada bahasa",
        "Menjaga batas tegas antara memory permanen dan konteks sementara agar tidak saling bentrok",
      ],
      sections: [
        {
          id: "mengapa-memory-file-penting",
          heading: "Memory file: satu sumber kebenaran lintas sesi",
          paragraphs: [
            "Sebagian besar pekerja mengulang cerita yang sama puluhan kali tiap minggu: menjelaskan produknya, siapa pelanggannya, gaya bahasa brand-nya, dan hal yang tidak boleh dikatakan. Fitur auto-memory bawaan aplikasi chat sering kali menyimpan potongan acak yang sudah usang tanpa kamu sadari.",
            "Solusi yang jauh lebih terkendali adalah merawat satu file teks/Markdown eksplisit (misalnya `project-context.md` atau `brand-voice.md`) di folder lokal atau Project/Workspace AI-mu. Karena kamu yang menulis dan mengeditnya langsung, kamu tahu persis apa yang sedang dibaca model · tidak ada memori hantu yang diam-diam merusak hasil.",
          ],
          bullets: [
            "Jaga tetap ringkas: idealnya di bawah 300 kata agar hemat context budget di setiap sesi.",
            "Isi hanya fakta stabil: audiens, produk, aturan gaya, definisi istilah internal, dan larangan keras.",
            "Perbarui sebulan sekali: hapus promo lama, fitur yang sudah mati, atau aturan yang tidak relevan.",
          ],
        },
        {
          id: "kekuatan-few-shot-terkurasi",
          heading: "Few-shot terkurasi mengalahkan deskripsi panjang",
          paragraphs: [
            "Menjelaskan format atau gaya tulisan lewat puluhan kata sifat sering tetap meleset. Memberikan 2 contoh konkret pasangan input dan output yang benar-benar kamu sukai (few-shot) memberi pola langsung yang bisa ditiru model dengan akurasi jauh lebih tinggi.",
            "Pilih contoh yang mewakili variasi nyata: misalnya satu contoh kasus normal dan satu contoh kasus agak sulit (input tidak lengkap atau nada pelanggan marah). Jangan memasukkan contoh yang kualitasnya sendiri masih setengah matang, karena model akan ikut meniru kelemahannya.",
          ],
          callout: {
            label: "Kesalahan Umum",
            text: "Memasukkan 10 contoh few-shot yang semuanya mirip dan serba mulus. Dua atau tiga contoh yang kontras (normal, singkat, dan edge case) jauh lebih efektif dan jauh lebih hemat token.",
          },
        },
        {
          id: "template-memory-file",
          heading: "Template Memory File siap pakai",
          paragraphs: [
            "Simpan template di bawah ini sebagai file Markdown di folder kerjamu atau di menu Custom Instructions / Project Knowledge. Setiap kali memulai sesi baru yang terkait, cukup lampirkan file ini sebagai fondasi grounding.",
          ],
          block: {
            title: "Project / Brand Memory File (<300 Kata)",
            kind: "config",
            description:
              "Simpan sebagai `context.md` untuk dilampirkan di awal sesi atau dipasang di workspace proyek.",
            variables: ["NAMA_PRODUK_TIM", "TARGET_AUDIENS", "GAYA_BAHASA", "LARANGAN_KERAS", "CONTOH_OUTPUT_BAGUS"],
            code: `# Context Memory; [NAMA_PRODUK_TIM]

## Profil Ringkas
- Produk/Fokus: [NAMA_PRODUK_TIM]
- Audiens Utama: [TARGET_AUDIENS]

## Standar Komunikasi
- Gaya bahasa: [GAYA_BAHASA]
- Gunakan istilah teknis standar dalam bahasa Inggris; verba dan penjelasan tetap Bahasa Indonesia natural.

## Larangan Keras
- [LARANGAN_KERAS]
- Jangan membuat klaim angka, promo, atau fitur di luar bahan yang diberikan di sesi ini.

## Referensi Contoh Output yang Bagus
"""
[CONTOH_OUTPUT_BAGUS]
"""`,
          },
        },
      ],
      practiceTask:
        "Buat satu file `context.md` berdurasi baca di bawah 1 menit (maksimal 250 kata) untuk pekerjaan atau proyek utamamu saat ini, lengkapi dengan 1 contoh output terbaik yang pernah kamu buat sendiri.",
      relatedGlossarySlugs: ["grounding", "context-engineering", "instruction-file"],
      quiz: [
        {
          question:
            "Mengapa file memori proyek (`context.md`) sebaiknya dijaga tetap ringkas (di bawah ~300 kata) dan ditinjau rutin?",
          options: [
            "Agar hemat context budget di setiap sesi dan tidak membawa aturan proyek lama yang sudah usang",
            "Karena file Markdown di atas 300 kata tidak bisa dibaca LLM",
            "Agar bisa menggantikan seluruh database perusahaan",
            "Karena model hanya membaca 3 baris pertama setiap file",
          ],
          correctIndex: 0,
          explanation:
            "Memory file yang ringkas dan selalu mutakhir menjaga fokus model tetap tajam tanpa memboroskan token di tiap giliran percakapan.",
        },
        {
          question:
            "Pilihan contoh few-shot mana yang paling efektif untuk mengunci konsistensi output model?",
          options: [
            "10 contoh yang hampir identik dan semuanya kasus paling mudah",
            "2–3 contoh terkurasi yang mencakup kasus normal dan edge case/input sulit",
            "Contoh draft mentah yang masih banyak kesalahannya agar model tahu mana yang buruk",
            "Tidak perlu contoh asalkan daftar kata sifatnya panjang",
          ],
          correctIndex: 1,
          explanation:
            "Dua hingga tiga contoh kontras (normal + edge case) sudah cukup memberi pola kuat tanpa membebani context budget.",
        },
      ],
    },
    {
      code: "M2.4",
      slug: "rag-modern-vs-long-context",
      title: "RAG Modern vs Long Context",
      summary:
        "Di 2026 kamu tidak selalu harus membangun pipeline vector database hanya untuk tanya-jawab dokumen. Pahami kapan Long Context + Prompt Caching menang dan kapan RAG tetap wajib.",
      level: "Pemula",
      readMinutes: 8,
      takeaways: [
        "Membandingkan trade-off Long Context + Prompt Caching vs arsitektur RAG",
        "Memahami komponen inti RAG modern: chunking rapi, hybrid search, dan grounding citation",
        "Menulis instruksi Q&A dokumen yang menolak mengarang jawaban saat sumber tidak tersedia",
      ],
      sections: [
        {
          id: "kapan-long-context-cukup",
          heading: "Kapan Long Context + Prompt Caching sudah cukup",
          paragraphs: [
            "Dua tahun lalu, hampir setiap kebutuhan tanya-jawab dokumen langsung diarahkan membangun RAG lengkap dengan chunking, embedding, dan vector database. Di late-2026, ketika context window besar sudah matang dan didukung Prompt Caching (bagian dokumen yang sama disimpan sementara oleh penyedia model sehingga biaya baca ulang turun drastis), pendekatan itu sering kali berlebihan untuk kumpulan dokumen kecil.",
            "Jika seluruh bahan kerjamu muat nyaman di bawah 50.000–100.000 token (sekitar 30–80 halaman teks bersih), jarang berubah per menit, dan semua pembaca punya hak akses yang sama, memasukkan dokumen utuh ke konteks sering menghasilkan pemahaman lintas-bagian yang lebih baik karena tidak ada informasi yang terpotong chunking.",
          ],
          callout: {
            label: "Contoh Nyata",
            text: "Untuk menganalisis 1 buku panduan SOP 25 halaman atau membandingkan 3 proposal vendor, unggah langsung dokumen bersihnya ke sesi atau workspace dengan Prompt Caching, tidak perlu repot membangun vector database.",
          },
        },
        {
          id: "kapan-rag-tetap-wajib",
          heading: "Kapan arsitektur RAG tetap tak tergantikan",
          paragraphs: [
            "RAG (Retrieval-Augmented Generation) bekerja dengan mencari hanya beberapa potongan dokumen paling relevan dari basis pengetahuan, lalu menyuntikkannya ke konteks LLM sebelum jawaban dibuat. RAG tetap menjadi pilihan wajib pada empat situasi nyata:",
          ],
          bullets: [
            "Skala besar: ratusan hingga jutaan dokumen, katalog produk, atau arsip tiket support yang mustahil muat di satu context window.",
            "Data berubah cepat: harga, stok, atau kebijakan diperbarui tiap hari dan harus langsung tercermin tanpa mengulang seluruh paket konteks.",
            "Kontrol izin (permission-aware): staf gudang dan tim finance tidak boleh menerima potongan dokumen rahasia yang bukan hak aksesnya.",
            "Efisiensi biaya skala tinggi: mengirim 4 potongan relevan (2.000 token) jauh lebih murah daripada mengirim 80.000 token untuk setiap pertanyaan pelanggan.",
          ],
        },
        {
          id: "kunci-rag-tidak-halusinasi",
          heading: "Kunci RAG modern: Hybrid Search & Citation Ketat",
          paragraphs: [
            "RAG tidak otomatis menghapus hallucination. Kalau potongan dokumen yang ditarik (retrieval) salah atau terpotong di tengah tabel, jawaban LLM ikut keliru. Praktik modern menggabungkan pencarian semantik (embedding) dengan pencarian kata kunci eksak (BM25/keyword) · disebut Hybrid Search, agar kode produk, nomor pasal, dan nama unik tidak meleset.",
            "Di sisi generasi jawaban, selalu kunci model agar menyertakan rujukan sumber (citation) dan wajib mengaku tidak tahu jika jawaban tidak ada di potongan sumber.",
          ],
          block: {
            title: "Grounded Document Q&A dengan Citation Ketat",
            kind: "prompt",
            description:
              "Gunakan untuk tanya-jawab dokumen (baik via Long Context maupun hasil potongan RAG).",
            variables: ["POTONGAN_DOKUMEN", "PERTANYAAN_PENGGUNA"],
            code: `Jawab pertanyaan berikut HANYA berdasarkan fakta di dalam <documents>.

Aturan ketat:
1. Setiap poin jawaban WAJIB menyertakan rujukan [Nama Dokumen / Bagian] di akhir kalimat.
2. Jika jawaban tidak tertulis secara eksplisit di <documents>, balas persis: "Informasi ini tidak tersedia di dokumen sumber yang diberikan."
3. Jangan menggabungkan aturan dari dokumen berbeda jika syarat berlakunya tidak sama.

<documents>
[POTONGAN_DOKUMEN]
</documents>

Pertanyaan: [PERTANYAAN_PENGGUNA]`,
          },
          callout: {
            label: "Aturan Praktis",
            text: "Selalu uji sistem tanya-jawab dokumenmu dengan 3 pertanyaan jebakan yang jawabannya memang TIDAK ada di dokumen. Kalau model tetap mencoba menjawab dengan percaya diri, perbaiki dulu aturan grounding-nya sebelum dipakai tim.",
          },
        },
      ],
      practiceTask:
        "Ambil satu dokumen kebijakan atau panduan kerja (3–10 halaman), tempelkan ke prompt Grounded Document Q&A di atas, lalu ajukan 2 pertanyaan yang ada jawabannya dan 1 pertanyaan jebakan yang tidak dibahas di dokumen tersebut.",
      relatedGlossarySlugs: ["rag", "prompt-caching", "embedding"],
      quiz: [
        {
          question:
            "Dalam skenario mana arsitektur RAG tetap jauh lebih tepat dibanding sekadar memasukkan dokumen mentah ke Long Context?",
          options: [
            "Membaca 1 file kontrak 15 halaman untuk dianalisis sekali oleh satu orang",
            "Sistem tanya-jawab atas 10.000 dokumen SOP yang berubah tiap minggu dengan izin akses berbeda per departemen",
            "Merangkum satu artikel PDF 5 halaman",
            "Membandingkan 2 proposal vendor dalam satu rapat",
          ],
          correctIndex: 1,
          explanation:
            "Skala ribuan dokumen, pembaruan rutin, efisiensi biaya per query, dan kontrol izin per peran adalah alasan utama arsitektur RAG tetap wajib.",
        },
        {
          question:
            "Apa keunggulan Hybrid Search dibanding pencarian vektor (embedding) murni di sistem RAG modern?",
          options: [
            "Menggabungkan kedekatan makna (embedding) dengan kecocokan kata kunci eksak (BM25) sehingga kode produk, nomor pasal, dan nama unik tidak meleset",
            "Menghapus kebutuhan menyimpan metadata dokumen",
            "Membuat LLM tidak lagi membutuhkan sitasi sumber",
            "Mengganti semua dokumen PDF menjadi file gambar",
          ],
          correctIndex: 0,
          explanation:
            "Embedding kuat di sinonim/makna, sementara pencarian kata kunci kuat di istilah persis seperti kode SKU atau nomor regulasi; menggabungkan keduanya meningkatkan akurasi retrieval.",
        },
      ],
    },
  ],
};
