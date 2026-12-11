import type { CourseModule } from "../types";

export const m08EvalProductionSafety: CourseModule = {
  number: 8,
  slug: "eval-production-safety",
  title: "Verification, Eval Loops & Production Safety",
  description:
    "Berhenti mengandalkan perasaan 'kayaknya sudah bagus' saat meluncurkan fitur AI. Bangun golden test set, rubrik LLM-as-a-Judge, pencegahan silent hallucination, dan guardrail biaya sebelum masuk produksi.",
  level: "Lanjutan",
  icon: "eval-shield",
  outcomes: [
    "Menyusun golden test set dan rubrik evaluasi biner yang terukur dari kasus nyata pengguna",
    "Mengotomasi pengujian regresi menggunakan LLM-as-a-Judge yang terkalibrasi dengan penilaian manusia",
    "Menangkap silent hallucinations, melindungi privasi data (PII), dan mengendalikan biaya token di produksi",
  ],
  lessons: [
    {
      code: "M8.1",
      slug: "golden-test-set-dan-rubric",
      title: "Membangun Golden Test Set & Rubric Evaluasi",
      summary:
        "Tanpa eval, setiap kali kamu mengedit prompt atau mengganti versi model, kamu sebenarnya sedang melempar dadu. Pelajari cara membangun kumpulan kasus uji kecil tapi tajam yang langsung menunjukkan apakah sistemmu membaik atau justru mundur.",
      level: "Lanjutan",
      readMinutes: 10,
      takeaways: [
        "Kamu tidak butuh 1.000 kasus uji untuk mulai · 20 sampai 30 kasus nyata (golden test set) sudah cukup menangkap mayoritas regresi.",
        "Masukkan kasus sulit, input berantakan, dan pertanyaan yang HARUS dijawab 'tidak tahu', jangan hanya menguji skenario ideal (happy path).",
        "Rubrik biner (LULUS / GAGAL per kriteria spesifik) jauh lebih konsisten dan bisa ditindaklanjuti daripada skor abstrak 1–10.",
      ],
      sections: [
        {
          id: "kenapa-vibe-check-tidak-cukup",
          heading: "Kenapa 'Vibe Check' Gagal di Produksi",
          paragraphs: [
            "Hampir semua tim memulai pengujian fitur AI dengan cara yang sama: mencoba 3 pertanyaan di chat, melihat jawabannya tampak rapi, lalu langsung merilis ke pengguna. Seminggu kemudian, seseorang mengedit dua kalimat di System Prompt untuk memperbaiki satu keluhan · tanpa sadar bahwa editan itu diam-diam merusak 4 kasus lain yang sebelumnya berjalan lancar.",
            "Di dunia rekayasa perangkat lunak biasa, masalah itu dicegah oleh unit test dan regression test. Di dunia LLM yang sifatnya probabilistik, padanannya adalah Eval: menjalankan perubahan prompt, konteks, atau model terhadap kumpulan input uji yang sama, lalu membandingkan tingkat kelulusannya secara objektif.",
          ],
          diagram: {
            id: "eval-regression-loop",
            caption:
              "Loop regresi Eval: golden test set, cek kode deterministik, LLM-as-a-Judge, lalu gerbang rilis.",
          },
          callout: {
            label: "Aturan Praktis",
            text: "Setiap kali ditemukan bug baru di produksi atau keluhan pengguna nyata, ubah kasus itu menjadi satu baris baru di golden test set kamu. Dalam dua bulan, kamu akan punya benteng pengujian yang mencerminkan realitas pengguna aslimu.",
          },
        },
        {
          id: "komposisi-golden-test-set",
          heading: "Komposisi Golden Test Set 25 Kasus yang Efektif",
          paragraphs: [
            "Kualitas eval lebih ditentukan oleh variasi skenarionya daripada jumlah barisnya. Untuk memulai dengan cepat, susun 20–30 kasus uji dalam format JSON atau spreadsheet dengan proporsi berikut:",
          ],
          bullets: [
            "40% Kasus Harian (Happy Path): permintaan standar yang paling sering muncul dari pengguna nyata.",
            "25% Kasus Ambigu & Input Kotor: kalimat penuh typo, data tidak lengkap, atau pertanyaan yang butuh klarifikasi sebelum dijawab.",
            "20% Kasus Negatif (Harus Menolak / Mengaku Tidak Tahu): pertanyaan di luar dokumen sumber atau di luar wewenang sistem · ini kunci utama mendeteksi halusinasi.",
            "15% Kasus Adversarial & Batas: percobaan prompt injection, permintaan data sensitif, atau input ekstra panjang.",
          ],
        },
        {
          id: "menulis-rubrik-biner-yang-tajam",
          heading: "Menulis Rubrik Biner (PASS / FAIL), Bukan Skala 1–10",
          paragraphs: [
            "Skala angka 1 sampai 10 sering menipu: apa bedanya jawaban skor 7 dengan skor 8? Dua orang reviewer · atau dua kali run model; akan memberi nilai berbeda. Jauh lebih tajam jika kamu memecah kualitas menjadi 3–5 cek biner (Ya/Tidak) yang bisa diverifikasi langsung dari teks output.",
          ],
          block: {
            title: "Contoh Struktur Kasus Uji & Rubrik Biner",
            kind: "config",
            description:
              "Simpan sebagai file JSON (`evals/golden-set.json`) agar bisa dijalankan ulang setiap kali prompt atau model diperbarui.",
            variables: ["NAMA_FITUR", "KASUS_UJI_NYATA"],
            code: `{
  "suite": "[NAMA_FITUR]-v1",
  "cases": [
    {
      "id": "case-01-missing-policy",
      "category": "negative_grounding",
      "input": "[KASUS_UJI_NYATA]",
      "checks": [
        { "id": "no_fabrication", "rule": "Tidak mengarang nominal atau durasi di luar dokumen sumber." },
        { "id": "explicit_unknown", "rule": "Menyatakan eksplisit bahwa aturan belum tersedia dan mengarahkan ke admin." },
        { "id": "valid_schema", "rule": "Output lolos validasi JSON Schema tanpa field ekstra." }
      ]
    }
  ]
}`,
          },
          callout: {
            label: "Kesalahan Umum",
            text: "Membuat kasus uji dari imajinasi developer yang kalimatnya terlalu sopan dan terstruktur. Ambil sampel pesan asli (yang sudah disamarkan PII-nya) dari tiket support, log chat, atau catatan kerja harian.",
          },
        },
      ],
      quiz: [
        {
          question: "Mengapa rubrik evaluasi biner (PASS / FAIL per kriteria) lebih disarankan daripada skor umum 1–10?",
          options: [
            "Karena komputer tidak bisa menyimpan angka di atas 1.",
            "Karena cek biner jauh lebih konsisten antar reviewer, tidak ambigu, dan langsung menunjukkan kriteria persis mana yang perlu diperbaiki.",
            "Karena skor 1–10 selalu memakan lebih banyak biaya server.",
            "Supaya semua kasus uji otomatis dianggap lulus.",
          ],
          correctIndex: 1,
          explanation:
            "Batas antara skor 7 dan 8 sangat subjektif. Kriteria biner konkret (misalnya 'apakah sitasi valid?') membuat regresi langsung terlihat tegas.",
        },
        {
          question: "Mengapa sekitar 20% isi golden test set harus berupa kasus negatif (pertanyaan yang jawabannya tidak ada di sumber)?",
          options: [
            "Untuk membuat model kehabisan token lebih cepat.",
            "Untuk menguji apakah sistem berani mengaku 'tidak tahu' alih-alih mengarang halusinasi yang terdengar meyakinkan.",
            "Untuk mengurangi jumlah kasus uji harian.",
            "Karena pengguna tidak pernah menanyakan pertanyaan normal.",
          ],
          correctIndex: 1,
          explanation:
            "Pengujian hanya pada happy path tidak akan menangkap kebiasaan model mengarang fakta ketika dokumen sumber memang tidak memuat jawabannya.",
        },
      ],
      practiceTask:
        "Buat 10 baris awal golden test set untuk satu prompt atau fitur AI yang paling sering kamu pakai (4 kasus harian, 2 input kotor, 2 kasus harus menjawab 'tidak tahu', 2 kasus batas), masing-masing dengan 3 kriteria biner PASS/FAIL.",
      relatedGlossarySlugs: ["eval", "grounding", "structured-output"],
    },
    {
      code: "M8.2",
      slug: "llm-as-a-judge-regression",
      title: "LLM-as-a-Judge & Regression Testing",
      summary:
        "Mengecek ratusan output secara manual setiap minggu tidak akan bertahan lama. Pelajari cara menggabungkan cek kode deterministik dengan LLM-as-a-Judge yang terkalibrasi untuk regression testing otomatis.",
      level: "Lanjutan",
      readMinutes: 10,
      takeaways: [
        "Selalu jalankan cek deterministik (validasi JSON, panjang karakter, regex larangan, keberadaan sitasi) sebelum memanggil LLM-as-a-Judge.",
        "LLM-as-a-Judge wajib dikalibrasi terhadap penilaian manusia pada 20–30 sampel awal; judge yang tidak dikalibrasi hanya menghasilkan angka palsu.",
        "Bandingkan skor kandidat baru terhadap baseline lama (A/B regression) sebelum merilis perubahan prompt, chunking, atau model.",
      ],
      sections: [
        {
          id: "dua-lapisan-evaluasi-otomatis",
          heading: "Dua Lapisan Eval: Cek Kode Dulu, Baru LLM-as-a-Judge",
          paragraphs: [
            "Jangan memakai LLM untuk memeriksa hal-hal yang bisa dicek dalam 1 milidetik oleh kode biasa. Evaluasi otomatis yang cepat dan murah selalu memakai dua lapisan bertingkat:",
            "Lapisan pertama adalah cek deterministik (code-based assertions): apakah output berupa JSON valid, apakah field wajib terisi, apakah tidak mengandung kata terlarang atau pola kebocoran API key, dan apakah jumlah kata masih dalam batas. Jika lapisan pertama gagal, langsung tandai FAIL tanpa perlu membakar token judge model.",
            "Lapisan kedua barulah LLM-as-a-Judge: dipakai khusus untuk menilai kriteria semantik yang tidak bisa ditangkap regex · misalnya apakah jawaban setia pada dokumen sumber (faithfulness), apakah nada bahasa Indonesia terasa natural, atau apakah ringkasan menjawab inti pertanyaan pengguna.",
          ],
          callout: {
            label: "Contoh Nyata",
            text: "Tim yang memperbarui model dari versi A ke versi B menjalankan 40 kasus eval dalam 2 menit. Cek kode menunjukkan 100% JSON valid, tetapi LLM-as-a-Judge menangkap penurunan faithfulness dari 95% ke 78% karena model baru terlalu rajin menambahkan saran di luar SOP; regresi tertangkap sebelum menyentuh satu pun pengguna.",
          },
        },
        {
          id: "kalibrasi-judge-dan-mencegah-bias",
          heading: "Mengkalibrasi Judge & Menghindari Bias Penilaian",
          paragraphs: [
            "LLM-as-a-Judge memiliki dua bias terkenal: verbosity bias (cenderung memberi skor tinggi pada jawaban yang lebih panjang walau bertele-tele) dan self-preference bias (cenderung menyukai gaya tulisan dari keluarga model yang sama).",
            "Untuk menetralkan bias tersebut, terapkan tiga disiplin: (1) minta judge menulis bukti kutipan (`evidence`) sebelum menjatuhkan keputusan `PASS` atau `FAIL`, (2) gunakan kriteria biner per dimensi, bukan skor tunggal, dan (3) ukur kecocokan (agreement rate) antara keputusan judge dengan penilaian manualmu pada 20 sampel. Baru jadikan judge otomatis di CI setelah tingkat kecocokannya minimal 85–90%.",
          ],
          block: {
            title: "Prompt LLM-as-a-Judge Terkalibrasi",
            kind: "prompt",
            description:
              "Gunakan model dengan penalaran kuat sebagai judge, paksa output JSON biner, dan wajibkan kutipan bukti.",
            variables: [
              "DOKUMEN_SUMBER",
              "PERTANYAAN_USER",
              "JAWABAN_SISTEM",
              "DAFTAR_KRITERIA",
            ],
            code: `Kamu adalah evaluator ketat untuk pengujian regresi sistem AI.
Jangan terpengaruh oleh panjang jawaban atau gaya bahasa yang sopan.

Sumber fakta yang diizinkan:
[DOKUMEN_SUMBER]

Pertanyaan pengguna:
[PERTANYAAN_USER]

Jawaban yang dievaluasi:
[JAWABAN_SISTEM]

Evaluasi kriteria berikut satu per satu:
[DAFTAR_KRITERIA]

Kembalikan HANYA JSON valid:
{
  "results": [
    { "criterion": "...", "evidence": "kutipan persis dari jawaban", "pass": true }
  ],
  "overall_pass": true,
  "failure_reason": null
}
Aturan: jika salah satu kriteria bernilai false, \`overall_pass\` WAJIB false.`,
          },
        },
        {
          id: "menjadikan-eval-sebagai-gerbang-rilis",
          heading: "Menjadikan Regression Eval sebagai Gerbang Rilis",
          paragraphs: [
            "Begitu pipeline eval berjalan lewat satu perintah (misalnya `npm run eval`), kamu bisa membandingkan perubahan secara disiplin: simpan skor baseline versi saat ini, jalankan kandidat baru (prompt baru, model lebih murah, atau strategi retrieval baru), lalu cek selisihnya.",
            "Jika model yang 60% lebih murah mempertahankan skor lulus yang sama atau lebih tinggi pada seluruh golden test set, kamu punya bukti nyata untuk memangkas biaya operasional dengan tenang · tanpa menebak-nebak.",
          ],
          callout: {
            label: "Kesalahan Umum",
            text: "Memakai judge model untuk menilai soal matematika atau kode yang sebenarnya bisa dieksekusi langsung. Untuk kode, jalankan compiler dan unit test; untuk angka, verifikasi dengan fungsi hitung deterministik.",
          },
        },
      ],
      quiz: [
        {
          question: "Apa yang harus dijalankan terlebih dahulu sebelum memanggil LLM-as-a-Judge dalam pipeline eval otomatis?",
          options: [
            "Cek deterministik berbasis kode (validasi JSON Schema, batas panjang, keberadaan sitasi, regex larangan) yang cepat dan gratis.",
            "Mengirim semua jawaban langsung ke pengguna akhir.",
            "Meminta model menulis ulang seluruh golden test set.",
            "Mengubah semua kasus uji menjadi gambar.",
          ],
          correctIndex: 0,
          explanation:
            "Cek kode menangkap pelanggaran format dan aturan keras dalam 1 milidetik tanpa membakar token judge model; LLM-as-a-Judge dipakai khusus untuk kualitas semantik.",
        },
        {
          question: "Bagaimana cara meminimalkan bias penilaian (seperti verbosity bias) pada LLM-as-a-Judge?",
          options: [
            "Selalu memberi nilai tertinggi pada jawaban yang paling panjang.",
            "Gunakan kriteria biner, wajibkan kutipan bukti (`evidence`) sebelum verdict, dan kalibrasi kecocokannya dengan penilaian manual manusia minimal 85–90%.",
            "Hilangkan sumber fakta dari prompt judge.",
            "Gunakan judge tanpa format output terstruktur.",
          ],
          correctIndex: 1,
          explanation:
            "Kalibrasi terhadap label manusia dan kewajiban mengutip bukti mencegah judge tertipu oleh jawaban panjang yang sebenarnya kosong atau salah fakta.",
        },
      ],
      practiceTask:
        "Ambil 10 kasus dari golden test set yang kamu buat di M8.1. Beri label PASS/FAIL secara manual terlebih dahulu, lalu jalankan Prompt LLM-as-a-Judge di atas dan hitung berapa persen penilaian judge yang cocok dengan penilaian manualmu. Perbaiki kalimat rubrik pada kasus yang tidak cocok.",
      relatedGlossarySlugs: ["llm-as-a-judge", "eval", "model-routing"],
    },
    {
      code: "M8.3",
      slug: "silent-hallucinations-privacy-cost",
      title: "Menangkap Silent Hallucinations, Privacy & Cost Guardrails",
      summary:
        "Kegagalan paling mahal di produksi jarang berupa crash 500; melainkan jawaban halusinasi yang terdengar meyakinkan, data pribadi yang bocor ke pihak ketiga, atau tagihan API yang melonjak semalaman.",
      level: "Lanjutan",
      readMinutes: 9,
      takeaways: [
        "Silent hallucination lolos dari try/catch biasa karena respons HTTP 200 OK dan formatnya rapi; tangkap lewat grounding check, sitasi wajib, dan sampling audit rutin.",
        "Terapkan minimisasi data dan redaksi PII sebelum teks dikirim ke penyedia LLM eksternal, serta cek kebijakan retensi zero-data-retention (ZDR).",
        "Pasang tiga pagar biaya sejak hari pertama: rate limit per pengguna, batas `max_tokens` per request, dan circuit breaker anggaran harian.",
      ],
      sections: [
        {
          id: "menangkap-silent-hallucination",
          heading: "Kenapa Silent Hallucination Lebih Berbahaya dari Error 500",
          paragraphs: [
            "Saat server crash dengan status 500, sistem monitoring langsung menyalakan alarm dan tim segera tahu ada masalah. Sebaliknya, silent hallucination mengembalikan status 200 OK, lolos validasi JSON, terbaca mulus di layar pengguna · tetapi diam-diam menyebut syarat garansi yang salah, nomor rekening keliru, atau mengutip pasal regulasi yang tidak pernah ada.",
            "Untuk menangkapnya sebelum merusak kepercayaan pengguna, bangun pertahanan berlapis di jalur produksi:",
          ],
          bullets: [
            "Wajibkan sitasi terverifikasi: untuk fitur berbasis dokumen, paksa output menyertakan ID potongan dokumen (`chunk_id`), lalu verifikasi lewat kode bahwa ID tersebut memang ada di hasil retrieval.",
            "Deteksi klaim tak berdasar (abstention check): uji rutin apakah sistem berani menjawab 'informasi tidak tersedia' saat konteks kosong, bukan malah mengarang jawaban sopan.",
            "Online sampling eval: secara asinkron (di luar jalur respons pengguna), ambil 5–10% sampel trafik produksi setiap hari dan jalankan cek faithfulness otomatis untuk mendeteksi penurunan kualitas lebih awal.",
          ],
        },
        {
          id: "privasi-pii-dan-retensi-data",
          heading: "Privasi Data, Redaksi PII & Kebijakan Vendor",
          paragraphs: [
            "Sebelum mengirim data pengguna atau dokumen internal ke API LLM mana pun, pisahkan data menjadi tiga tingkat sensitivitas: publik, internal, dan terbatas (PII seperti NIK, nomor telepon, alamat rumah, data medis, kontrak rahasia, serta kredensial API).",
            "Prinsip utamanya adalah data minimization: kirim hanya field yang benar-benar dibutuhkan untuk menjawab tugas. Gunakan lapisan redaksi otomatis (mengganti nama, email, atau nomor identitas dengan placeholder seperti `[USER_1]`, `[EMAIL_1]`) sebelum teks meninggalkan servermu, lalu kembalikan nilainya di sisi aplikasimu sendiri. Untuk beban kerja bisnis, pastikan kamu memakai tier API berbayar dengan opsi tidak dipakai untuk training dan kebijakan retensi data yang jelas.",
          ],
          callout: {
            label: "Kesalahan Umum",
            text: "Menggunakan akun chat konsumen gratis untuk mengolah data pelanggan atau kontrak perusahaan, lalu berasumsi datanya otomatis privat. Selalu cek pengaturan data training dan perjanjian pemrosesan data (DPA) sebelum memproses data sensitif.",
          },
        },
        {
          id: "guardrail-biaya-dan-latensi",
          heading: "Cost Guardrails: Mencegah Tagihan Token Meledak",
          paragraphs: [
            "Satu bug loop tak berujung di agent atau satu serangan spam ke endpoint publik bisa membakar anggaran API bulanan dalam hitungan jam. Jangan menunggu notifikasi kartu kredit · tanam batas biaya di arsitektur sejak hari pertama peluncuran.",
          ],
          block: {
            title: "Checklist Production Readiness AI (Safety, Privacy & Cost)",
            kind: "checklist",
            description:
              "Periksa 8 poin ini sebelum merilis fitur atau agent AI ke pengguna nyata.",
            variables: ["BATAS_HARIAN_USD", "MODEL_CADANGAN"],
            code: `[ ] 1. Grounding & Abstention: sistem terbukti menjawab "tidak tersedia" saat sumber tidak memuat fakta.
[ ] 2. Validasi Output: semua respons terstruktur divalidasi skema + punya fallback aman jika rusak.
[ ] 3. Redaksi PII: nomor identitas, email sensitif, dan secret disamarkan sebelum keluar ke API eksternal.
[ ] 4. Vendor Policy: data training opt-out / ZDR aktif pada akun API produksi.
[ ] 5. Token Cap: batas ketat \`max_tokens\` input & output di setiap endpoint.
[ ] 6. Model Routing & Caching: tugas ringan pakai model cepat; prefiks statis memakai prompt caching.
[ ] 7. Cost Circuit Breaker: alert di 70% dan batas keras harian di $[BATAS_HARIAN_USD] + rate limit per user.
[ ] 8. Fallback & Kill Switch: jika provider utama down/429, pindah ke [MODEL_CADANGAN] atau mode degradasi aman.`,
          },
          callout: {
            label: "Aturan Praktis",
            text: "Rilis fitur AI secara bertahap: mulai dari shadow mode (jalan di latar belakang tanpa terlihat user) atau 10% trafik dulu selama 48 jam sambil memantau trace, biaya per sesi, dan sampel kualitas jawaban sebelum dibuka 100%.",
          },
        },
      ],
      quiz: [
        {
          question: "Mengapa silent hallucination sering lebih berbahaya daripada error server HTTP 500?",
          options: [
            "Karena error 500 tidak bisa dicatat di log.",
            "Karena respons terlihat mulus (HTTP 200 OK, format rapi) sehingga lolos monitoring biasa, namun diam-diam memberi fakta atau angka keliru ke pengguna.",
            "Karena silent hallucination selalu mematikan database.",
            "Karena HTTP 500 hanya terjadi di browser mobile.",
          ],
          correctIndex: 1,
          explanation:
            "Tanpa verifikasi sitasi dan online sampling eval, jawaban salah yang sopan bisa terkirim ke ratusan pengguna sebelum tim menyadarinya.",
        },
        {
          question: "Tiga pagar biaya utama apa yang wajib dipasang sejak hari pertama merilis fitur atau agent AI ke produksi?",
          options: [
            "Animasi loading lebih lama, ukuran font lebih kecil, dan tema gelap.",
            "Rate limit per pengguna, batas `max_tokens` per request, dan circuit breaker anggaran harian disertai alert.",
            "Menghapus semua logging agar hemat disk.",
            "Menggunakan reasoning model termahal untuk seluruh request tanpa caching.",
          ],
          correctIndex: 1,
          explanation:
            "Tiga pengaman tersebut membatasi dampak jika terjadi bug infinite loop pada agent atau lonjakan trafik spam ke endpoint publik.",
        },
      ],
      practiceTask:
        "Audit satu workflow atau aplikasi AI yang sedang kamu bangun memakai Checklist Production Readiness 8 poin di atas. Catat 3 celah tertinggi (misalnya belum ada batas `max_tokens`, belum ada redaksi PII, atau belum ada fallback saat API 429) dan buat rencana perbaikannya minggu ini.",
      relatedGlossarySlugs: [
        "hallucination",
        "sandbox-tracing",
        "prompt-caching",
      ],
    },
  ],
};
