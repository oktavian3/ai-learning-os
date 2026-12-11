import type { CourseModule } from "../types";

export const m10GenaiVisualAudio: CourseModule = {
  number: 4,
  slug: "genai-visual-audio",
  title: "GenAI Visual, Audio & Video",
  description:
    "Pahami cara kerja model gambar, suara, dan video modern, susun visual brief yang konsisten lintas aset, serta jaga standar kualitas dan etika hak cipta sebelum publikasi.",
  level: "Pemula",
  icon: "model-route",
  track: "GenAI & Konten",
  outcomes: [
    "Memahami cara kerja model generatif visual, audio, dan video beserta batas teknisnya",
    "Menulis prompt visual terstruktur dan menjaga konsistensi karakter, warna, serta gaya",
    "Menerapkan alur produksi aset kreatif lengkap dengan cek kualitas dan audit hak cipta",
  ],
  lessons: [
    {
      code: "M4.1",
      slug: "cara-kerja-genai-gambar-audio-video",
      title: "Cara Kerja GenAI Gambar, Audio & Video",
      summary:
        "Model visual, suara, dan video bekerja berbeda dari LLM teks. Memahami fondasi diffusion, kontrol referensi, serta batas teknisnya membuat kamu mengarahkan aset kreatif jauh lebih tepat.",
      level: "Pemula",
      readMinutes: 8,
      takeaways: [
        "Memahami perbedaan dasar cara kerja model gambar (diffusion/autoregressive), audio, dan video",
        "Mengenali tugas mana yang sudah siap produksi cepat dan mana yang masih butuh sentuhan editor manual",
        "Memilih kombinasi alat visual, suara, dan layout sesuai kebutuhan nyata, bukan cuma efek wow",
      ],
      sections: [
        {
          id: "cara-model-visual-bekerja",
          heading: "Bagaimana AI membuat gambar dari teks dan referensi",
          paragraphs: [
            "Berbeda dari LLM teks yang memprediksi token kata demi kata, sebagian besar generator gambar modern memakai pendekatan diffusion atau multimodal autoregressive: model mulai dari pola acak (noise) atau peta visual dasar, lalu secara bertahap membentuk objek, pencahayaan, komposisi, dan tekstur yang cocok dengan deskripsi teks serta gambar referensimu.",
            "Karena bekerja secara probabilistik, prompt yang sama hampir selalu menghasilkan variasi komposisi baru kecuali kamu mengunci parameter seperti seed, gambar referensi (image-to-image), atau sketsa tata letak. Memahami hal ini membuatmu berhenti berharap satu kali klik langsung sempurna · proses kreatif dengan AI adalah eksplorasi terarah lalu kurasi dan penyempurnaan.",
          ],
          diagram: {
            id: "genai-video-pipeline",
            caption:
              "Pipeline kreatif GenAI konsisten: brief visual, reference sheet, keyframe, hingga animasi dan audio.",
          },
          bullets: [
            "Text-to-Image: kuat untuk eksplorasi konsep, moodboard, ilustrasi editorial, dan latar produk.",
            "Image-to-Image & Inpainting: jauh lebih efektif untuk mengubah bagian tertentu (ganti latar, perbaiki prop) sambil mempertahankan struktur utama.",
            "Rendering teks di gambar sudah jauh lebih akurat di 2026, tetapi tipografi final poster tetap paling rapi dipasang di alat layout seperti Figma atau Canva.",
          ],
        },
        {
          id: "audio-dan-video-generatif",
          heading: "Audio (TTS, STT, musik) dan batas nyata video AI",
          paragraphs: [
            "Di ranah audio, teknologi Speech-to-Text (transkripsi rapat dan subtitle) serta Text-to-Speech (narasi voiceover natural) sudah sangat matang untuk pemakaian harian · kuncinya ada pada naskah bersih, tanda baca yang tepat untuk mengatur jeda napas, dan pengecekan pelafalan istilah lokal Indonesia.",
            "Sementara itu, video generatif (text-to-video dan image-to-video) sangat kuat untuk klip pendek 3–6 detik seperti B-roll, transisi konsep, atau animasi mockup produk. Namun untuk adegan panjang beruntun dengan kontinuitas wajah, tangan, atau teks kecil, pendekatan terbaik tetap memecah cerita menjadi shot pendek terpisah lalu merangkainya di editor video.",
          ],
          callout: {
            label: "Kesalahan Umum",
            text: "Meminta generator video membuat iklan 30 detik utuh dalam satu prompt panjang. Hasilnya hampir pasti berubah wajah, melenceng gerakannya, dan boros kredit. Pecah jadi 5–6 shot pendek 4 detik dengan gambar keyframe awal yang jelas.",
          },
        },
        {
          id: "brief-multimodal-eksplorasi",
          heading: "Template Creative Brief sebelum menyentuh generator",
          paragraphs: [
            "Sebelum membuka alat gambar, audio, atau video, tuliskan creative brief singkat 6 baris agar kamu tidak tersesat mencoba puluhan gaya acak.",
          ],
          block: {
            title: "Creative Brief Aset Visual / Video / Audio",
            kind: "checklist",
            description:
              "Isi brief ini sebelum membuat prompt di generator gambar, video, atau suara.",
            variables: ["TUJUAN_ASET", "PLATFORM_RASIO", "AUDIENS", "MOOD_WARNA", "ELEMEN_WAJIB", "YANG_DIHINDARI"],
            code: `Tujuan Aset: [TUJUAN_ASET]
Platform & Rasio: [PLATFORM_RASIO] (misal 9:16 Reels, 16:9 YouTube, 4:5 Feed)
Audiens Target: [AUDIENS]
Mood & Palet Warna: [MOOD_WARNA]
Elemen Wajib Muncul: [ELEMEN_WAJIB]
Elemen yang Harus Dihindari: [YANG_DIHINDARI]

Keputusan Alur Kerja:
- Bagian yang dibuat GenAI: (misal latar/ilustrasi utama, B-roll 4 detik, voiceover awal)
- Bagian yang dikerjakan manual: (misal logo resmi, tipografi harga/promo, color grading final)`,
          },
        },
      ],
      practiceTask:
        "Pilih satu kebutuhan konten nyatamu minggu ini (poster event, thumbnail video, atau klip promo pendek), lalu isi Creative Brief di atas dan pisahkan jelas bagian mana yang dibuat AI dan bagian mana yang tetap dipasang manual di editor.",
      relatedGlossarySlugs: ["llm", "context-engineering", "human-in-the-loop"],
      quiz: [
        {
          question:
            "Mengapa tipografi utama, harga, dan logo pada poster komersial tetap disarankan dipasang di alat layout seperti Figma atau Canva daripada mengandalkan hasil mentah generator gambar?",
          options: [
            "Karena alat layout memberi kendali presisi atas hierarki teks, ukuran file cetak, dan kemudahan revisi cepat",
            "Karena generator gambar tidak mendukung warna kontras",
            "Karena file dari generator gambar tidak bisa dibuka di browser",
            "Karena alat layout selalu gratis tanpa batas",
          ],
          correctIndex: 0,
          explanation:
            "Mengubah satu angka harga atau menggeser posisi logo jauh lebih cepat dan akurat di editor layout dibanding men-generate ulang seluruh gambar.",
        },
        {
          question:
            "Pendekatan paling stabil saat membuat video pendek 20 detik memakai video AI adalah...",
          options: [
            "Menulis satu prompt super panjang untuk satu take 20 detik penuh",
            "Memecah skrip menjadi beberapa shot pendek 3–5 detik berbasis gambar referensi (image-to-video) lalu menyusunnya di editor video",
            "Menghapus semua detail gerakan kamera dari prompt",
            "Memakai suara narasi otomatis tanpa mengecek pelafalan",
          ],
          correctIndex: 1,
          explanation:
            "Memecah ke shot pendek dengan keyframe referensi menjaga kontinuitas visual, menghemat kredit, dan memudahkan penyuntingan ritme.",
        },
      ],
    },
    {
      code: "M4.2",
      slug: "prompt-visual-terstruktur-dan-konsistensi",
      title: "Prompt Visual Terstruktur & Menjaga Konsistensi",
      summary:
        "Prompt gambar yang cuma berisi kata sifat seperti 'futuristik dan estetik' menghasilkan visual acak. Pelajari formula 6 elemen visual dan teknik menjaga konsistensi karakter serta gaya brand.",
      level: "Pemula",
      readMinutes: 8,
      takeaways: [
        "Menyusun prompt visual yang jelas lewat 6 elemen: subjek, aksi, latar, komposisi kamera, pencahayaan, dan gaya",
        "Menjaga konsistensi karakter dan identitas brand lintas banyak aset memakai style guide dan reference sheet",
        "Melakukan iterasi satu variabel dalam satu waktu agar perbaikan visual terarah",
      ],
      sections: [
        {
          id: "formula-enam-elemen-visual",
          heading: "Formula 6 elemen untuk mengarahkan visual secara presisi",
          paragraphs: [
            "Kesalahan paling sering saat menulis prompt visual adalah menumpuk kata pujian kosong seperti 'masterpiece, ultra detailed, cinematic, aesthetic' tanpa benar-benar menjelaskan apa yang ada di dalam bingkai gambar.",
            "Gunakan struktur 6 elemen yang konkret seperti cara fotografer atau art director memberi arahan di studio: (1) Subjek utama dengan ciri spesifik, (2) Aksi atau ekspresi, (3) Latar dan lingkungan sekitar, (4) Komposisi & sudut kamera (close-up, eye-level, rule of thirds, ruang kosong untuk teks), (5) Pencahayaan & palet warna, dan (6) Medium atau gaya visual (fotografi editorial, ilustrasi vektor datar, 3D low-poly).",
          ],
          bullets: [
            "Sisakan ruang kosong (negative space) secara eksplisit jika gambar akan ditempeli judul atau tombol CTA.",
            "Gunakan deskripsi positif ('latar kertas krem bersih tanpa teks') alih-alih daftar panjang kata negatif yang kadang diabaikan model.",
            "Saat iterasi, ubah hanya 1 elemen per percobaan (misal pencahayaan dulu, baru sudut kamera) supaya kamu tahu persis apa yang memperbaiki gambar.",
          ],
        },
        {
          id: "menjaga-konsistensi-karakter-dan-brand",
          heading: "Cara menjaga konsistensi lintas 10 aset kampanye",
          paragraphs: [
            "Satu gambar yang bagus mudah dibuat; membuat 8 gambar yang terasa berasal dari satu brand atau cerita yang sama jauh lebih menantang. Tanpa sistem, karakter bisa berganti baju di slide kedua dan warna latar berubah dari hangat ke dingin di slide ketiga.",
            "Kunci konsistensi adalah mengunci tiga aset acuan sebelum produksi massal: sebuah Character/Style Reference Sheet (3 sudut atau contoh pose pada gaya yang sama), blok teks deskripsi gaya yang selalu disalin persis (Style Anchor), dan fitur referensi gambar/karakter di alat yang kamu gunakan.",
          ],
          callout: {
            label: "Contoh Nyata",
            text: "Untuk seri edukasi 6 slide tentang keamanan digital, buat dulu 1 blok Style Anchor ('flat editorial illustration, warm off-white paper background #F6F5F0, crisp dark ink outlines, single cobalt blue accent, clean geometric shapes, no text'). Tempel blok yang sama persis di setiap prompt slide sambil hanya mengganti subjek adegannya.",
          },
        },
        {
          id: "template-prompt-visual-dan-style-anchor",
          heading: "Template Visual Prompt Builder siap salin",
          paragraphs: [
            "Kamu bisa memakai LLM teks untuk membantu merapikan ide visual mentahmu menjadi 3 variasi prompt terstruktur sebelum dimasukkan ke generator gambar atau video.",
          ],
          block: {
            title: "Visual Prompt Builder dengan Style Anchor Konsisten",
            kind: "prompt",
            description:
              "Jalankan di LLM untuk menghasilkan 3 variasi prompt gambar siap tempel dengan gaya yang terkunci.",
            variables: ["TOPIK_KAMPANYE", "STYLE_ANCHOR", "RASIO_GAMBAR", "RUANG_TEKS"],
            code: `Buat 3 prompt visual yang saling konsisten untuk seri konten: [TOPIK_KAMPANYE].

Aturan gaya yang WAJIB muncul persis di ketiga prompt (Style Anchor):
"[STYLE_ANCHOR]"

Spesifikasi teknis:
- Rasio: [RASIO_GAMBAR]
- Area kosong untuk pemasangan teks manual: [RUANG_TEKS]
- Jangan memasukkan teks atau huruf di dalam gambar.

Untuk setiap variasi, susun terstruktur:
1. Subject & Action (spesifik dan mudah dibayangkan)
2. Environment & Props
3. Camera Framing & Composition
4. Lighting & Color Mood
5. Prompt Final (1 paragraf siap salin dalam bahasa Inggris yang presisi)`,
          },
        },
      ],
      practiceTask:
        "Tentukan 1 Style Anchor 20 kata untuk brand atau proyek pribadimu, jalankan Visual Prompt Builder di atas untuk menghasilkan 3 adegan berbeda, lalu uji di alat generator gambar untuk mengecek apakah ketiganya terasa satu keluarga visual.",
      relatedGlossarySlugs: ["context-engineering", "eval", "grounding"],
      quiz: [
        {
          question:
            "Apa fungsi utama 'Style Anchor' saat membuat rangkaian 6–10 ilustrasi untuk satu kampanye?",
          options: [
            "Mempercepat proses download file gambar",
            "Mengunci deskripsi medium, palet warna, dan karakter garis agar semua aset terlihat seragam",
            "Menghapus kebutuhan memilih rasio gambar",
            "Memaksa generator menuliskan teks promosi otomatis",
          ],
          correctIndex: 1,
          explanation:
            "Menyalin blok Style Anchor yang identik (didukung gambar referensi) menjaga keseragaman warna, pencahayaan, dan gaya ilustrasi lintas aset.",
        },
        {
          question:
            "Saat hasil gambar pertama sudah bagus subjeknya tapi pencahayaannya terlalu gelap, langkah iterasi terbaik adalah...",
          options: [
            "Menulis ulang seluruh prompt dari nol dengan gaya yang benar-benar baru",
            "Menambahkan 15 kata sifat 'ultra realistic masterpiece'",
            "Mengubah hanya bagian pencahayaan sambil mempertahankan deskripsi subjek, framing, dan referensi yang sama",
            "Mengganti rasio gambar dari 16:9 ke 1:1",
          ],
          correctIndex: 2,
          explanation:
            "Mengubah satu variabel dalam satu iterasi membuat hasil lebih terkendali dan tidak merusak bagian komposisi yang sudah berhasil.",
        },
      ],
    },
    {
      code: "M4.3",
      slug: "workflow-aset-kreatif-dan-etika-hak-cipta",
      title: "Workflow Aset Kreatif, Lisensi & Etika Hak Cipta",
      summary:
        "Aset visual dan audio AI perlu lebih dari sekadar terlihat keren. Pelajari checklist QA artefak teknis, cara memeriksa lisensi komersial alat, dan batasan etika soal wajah serta suara manusia.",
      level: "Pemula",
      readMinutes: 7,
      takeaways: [
        "Menjalankan pemeriksaan QA teknis untuk menangkap artefak visual dan audio sebelum terbit",
        "Memeriksa syarat lisensi komersial dan kebijakan hak pakai pada setiap alat GenAI",
        "Menerapkan batas etis terkait kemiripan gaya seniman, wajah manusia nyata, dan kloning suara",
      ],
      sections: [
        {
          id: "qa-artefak-sebelum-publikasi",
          heading: "Inspeksi QA teknis: tangkap cacat halus sebelum audiens melihatnya",
          paragraphs: [
            "Di layar kecil, gambar atau klip AI sering terlihat mulus, padahal begitu diperbesar muncul cacat yang langsung menurunkan kepercayaan brand: jari atau prop aneh, huruf gibberish di papan belakang, bayangan tidak masuk akal, atau pantulan cermin yang keliru. Di audio, potongan napas yang janggal atau pelafalan singkatan lokal yang keliru langsung terasa mengganggu.",
            "Biasakan selalu memeriksa aset pada ukuran tayang sebenarnya (100% zoom desktop dan preview layar HP) sebelum masuk tahap ekspor final.",
          ],
          bullets: [
            "Cek detail anatomi, prop teks kecil di latar, pola simetri, dan tepian objek hasil inpainting.",
            "Cek keterbacaan kontras teks saat aset dibuka di layar HP lebar 375px.",
            "Untuk audio/voiceover, dengarkan ulang penuh memakai headphone untuk menangkap pengucapan angka, singkatan, dan nama merek lokal.",
          ],
        },
        {
          id: "lisensi-komersial-dan-etika",
          heading: "Lisensi komersial, hak cipta, dan batas etika wajah/suara",
          paragraphs: [
            "Kesalahan berisiko tinggi di dunia bisnis adalah menganggap semua output dari alat AI gratis bebas dipakai untuk iklan komersial atau dijual ulang ke klien. Setiap penyedia alat memiliki Terms of Service berbeda: ada paket gratis yang hanya mengizinkan pemakaian non-komersial, ada yang mewajibkan atribusi, dan ada yang secara default memakai hasilmu sebagai bahan publik.",
            "Di sisi etika dan hukum, ada tiga garis merah yang sebaiknya tidak pernah dilanggar: jangan mengkloning suara atau memakai kemiripan wajah (likeness) seseorang tanpa izin tertulis eksplisit, jangan meniru persis merek dagang atau logo terdaftar pihak lain, dan hindari menuliskan nama ilustrator atau fotografer hidup tertentu untuk menyalin gaya khas karyanya secara mentah.",
          ],
          callout: {
            label: "Aturan Praktis",
            text: "Jika aset dibuat untuk proyek klien berbayar, selalu dokumentasikan alat apa yang dipakai, paket langganan/lisensinya, serta keterbukaan bagian mana yang dibantu GenAI agar tidak menimbulkan sengketa hak pakai di kemudian hari.",
          },
        },
        {
          id: "checklist-pre-publish-kreatif",
          heading: "Pre-Publish QA & Legal Checklist untuk aset GenAI",
          paragraphs: [
            "Simpan checklist ringkas ini sebagai gerbang akhir sebelum poster, ilustrasi, video, atau audio diunggah ke kanal publik maupun diserahkan ke klien.",
          ],
          block: {
            title: "Pre-Publish QA & Lisensi Aset GenAI",
            kind: "checklist",
            description:
              "Jalankan 7 pemeriksaan ini pada setiap aset visual, audio, atau video sebelum publikasi.",
            variables: ["NAMA_KAMPANYE", "ALAT_YANG_DIPAKAI", "PAKET_LISENSI"],
            code: `Kampanye / Proyek: [NAMA_KAMPANYE]
Alat GenAI: [ALAT_YANG_DIPAKAI] | Paket/Lisensi: [PAKET_LISENSI]

Checklist Wajib Sebelum Publish / Kirim Klien:
[ ] 1. Terms of Service paket aktif mengizinkan pemakaian komersial / klien
[ ] 2. Tidak memakai wajah, suara, logo, atau merek dagang pihak lain tanpa izin tertulis
[ ] 3. Zoom 100% lulus cek artefak (tangan, objek latar, teks gibberish, sambungan edit)
[ ] 4. Teks utama, harga, dan CTA dipasang rapi dan terbaca jelas di layar HP
[ ] 5. Konsisten dengan warna, mood, dan standar brand pada aset lainnya
[ ] 6. Audio/voiceover sudah didengarkan penuh (pelafalan istilah Indonesia & jeda natural)
[ ] 7. File sumber, prompt final, dan catatan lisensi tersimpan rapi di folder proyek`,
          },
        },
      ],
      practiceTask:
        "Buka halaman Terms of Service dari satu alat gambar, video, atau audio AI yang paling sering kamu gunakan, lalu catat tiga hal: apakah tier gratisnya boleh dipakai komersial, apakah datamu jadi publik, dan siapa pemegang hak pakai hasilnya.",
      relatedGlossarySlugs: ["human-in-the-loop", "eval", "grounding"],
      quiz: [
        {
          question:
            "Tindakan mana yang termasuk pelanggaran etika dan berisiko hukum saat memproduksi konten audio/visual dengan GenAI?",
          options: [
            "Membuat moodboard konsep memakai deskripsi gaya pencahayaan dan palet warna",
            "Mengkloning suara narator atau tokoh nyata tanpa izin tertulis untuk iklan produk",
            "Menambahkan tipografi dan logo merek milik sendiri di Figma setelah gambar latar selesai",
            "Menyimpan catatan prompt dan paket lisensi alat di folder proyek",
          ],
          correctIndex: 1,
          explanation:
            "Mengkloning suara atau memakai kemiripan wajah seseorang tanpa persetujuan tertulis melanggar etika privasi dan berisiko tuntutan hukum.",
        },
        {
          question:
            "Mengapa paket gratis sebuah alat GenAI perlu dicek ulang sebelum dipakai untuk iklan klien?",
          options: [
            "Karena beberapa alat membatasi paket gratis hanya untuk penggunaan non-komersial atau memublikasikan aset secara terbuka",
            "Karena gambar dari paket gratis tidak bisa disimpan sebagai PNG",
            "Karena paket gratis tidak mendukung prompt bahasa Inggris",
            "Karena paket berbayar otomatis menghilangkan semua artefak visual",
          ],
          correctIndex: 0,
          explanation:
            "Banyak penyedia GenAI membedakan hak komersial dan visibilitas publik antara tier gratis dan tier berbayar di dalam Terms of Service mereka.",
        },
      ],
    },
  ],
};
