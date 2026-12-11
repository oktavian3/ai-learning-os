import type { CourseModule } from "../types";

export const m06AgenticCoding: CourseModule = {
  number: 6,
  slug: "agentic-coding",
  title: "Agentic IDEs & Vibe Coding (Done Right)",
  description:
    "Bangun perangkat lunak lebih cepat bersama coding agent tanpa menghasilkan kode rapuh: kuasai alur Spec-First (Plan -> Execute -> Verify), review diff, dan debugging berbasis bukti.",
  level: "Menengah",
  icon: "ide-code",
  outcomes: [
    "Menjalankan siklus Spec-First Coding (Plan -> Execute -> Verify) agar perubahan tetap terukur",
    "Memilih kapan memakai Agentic IDE interaktif vs CLI coding agent secara efektif",
    "Mengaudit diff hasil AI untuk membuang kode slop sebelum masuk ke branch utama",
    "Mengunci bug menggunakan reproduksi berbasis bukti dan test-first loop",
  ],
  lessons: [
    {
      code: "M6.1",
      slug: "spec-first-plan-execute-verify",
      title: "Spec-First Coding: Plan -> Execute -> Verify",
      summary:
        "Vibe coding tanpa spesifikasi cepat menghasilkan demo yang memukau tetapi mustahil dirawat di hari ketujuh. Kunci kualitas ada pada alur tiga tahap: sepakati rencana, eksekusi kecil, lalu verifikasi.",
      level: "Menengah",
      readMinutes: 9,
      takeaways: [
        "Jangan izinkan coding agent langsung mengedit banyak file sebelum kontrak data dan daftar file terdampak disepakati.",
        "Pecah fitur besar menjadi slice kecil yang bisa diuji dan di-commit satu per satu.",
        "Tahap Verify wajib menggunakan bukti mesin (typecheck, test, build, atau inspeksi browser), bukan klaim 'sudah beres' dari model.",
      ],
      sections: [
        {
          id: "kenapa-vibe-coding-polos-gagal",
          heading: "Kenapa Vibe Coding Polos Cepat Berantakan",
          paragraphs: [
            "Vibe coding · mengetik keinginan kasar lalu menekan Accept di semua perubahan; sangat cepat untuk membuat prototipe sekali buang dalam 15 menit. Masalah muncul ketika proyek mulai tumbuh melewati 10 file dan fitur baru mulai saling bergantung.",
            "Tanpa spesifikasi tertulis, model harus mengisi sendiri puluhan keputusan desain yang ambigu: bentuk state, lokasi penyimpanan data, cara menangani error, hingga gaya penamaan komponen. Di giliran pertama hasilnya tampak jalan; di giliran kelima, perubahan di satu halaman diam-diam memutus logika di halaman lain karena tidak ada kontrak bersama.",
            "Spec-First Coding tidak berarti menulis dokumen PRD 20 halaman yang membosankan. Cukup 15–25 baris spesifikasi konkret sebelum satu baris kode pun ditulis: masalahnya apa, file mana yang disentuh, kontrak tipe datanya bagaimana, dan bagaimana cara membuktikan fitur sudah lulus.",
          ],
          diagram: {
            id: "spec-first-coding-loop",
            caption:
              "Siklus Spec-First Coding: Plan (mode baca), Execute (slice kecil), dan Verify (bukti test/build).",
          },
          callout: {
            label: "Contoh Nyata",
            text: "Saat membangun fitur filter harga di toko online, spec 15 baris yang mengunci format query URL (`?min=50000&max=200000`) dan edge case (`min > max`) mencegah agent membuat state lokal terpisah yang hilang saat halaman di-refresh.",
          },
        },
        {
          id: "siklus-plan-execute-verify",
          heading: "Siklus Tiga Tahap: Plan -> Execute -> Verify",
          paragraphs: [
            "Biasakan memisahkan percakapan coding menjadi tiga gerbang tegas. Jangan mencampur eksplorasi desain dengan eksekusi kode di satu prompt yang sama.",
          ],
          bullets: [
            "1. Plan (Mode Baca): Agent membaca file relevan, memetakan dependensi, menyebutkan edge case, dan mengusulkan daftar file yang akan diubah. Kamu mengoreksi rencana di sini · memperbaiki salah paham di fase rencana memakan waktu 20 detik, bukan 2 jam rollback.",
            "2. Execute (Potongan Kecil): Setelah rencana disetujui, agent mengeksekusi satu slice terfokus (misalnya lapisan data dulu, baru komponen UI) tanpa menyentuh file di luar daftar.",
            "3. Verify (Bukti Objektif): Agent menjalankan `tsc --noEmit`, linter, unit test, atau build lokal, lalu melaporkan keluaran terminal aslinya. Jika gagal, perbaiki sampai hijau sebelum lanjut ke slice berikutnya.",
          ],
        },
        {
          id: "prompt-spec-first-siap-pakai",
          heading: "Template Spec-First Sebelum Coding",
          paragraphs: [
            "Gunakan template singkat ini setiap kali kamu mulai mengerjakan fitur baru atau refactor yang menyentuh lebih dari dua file.",
          ],
          block: {
            title: "Prompt Spec-First Plan",
            kind: "prompt",
            description:
              "Paksa agent membaca codebase dan menyepakati rencana terlebih dahulu sebelum mengedit satu baris pun.",
            variables: [
              "DESKRIPSI_FITUR",
              "FILE_TERKAIT",
              "KRITERIA_LULUS",
              "PERINTAH_VERIFIKASI",
            ],
            code: `Mode PLAN dulu, jangan ubah file apa pun sebelum saya setuju.
Fitur yang ingin dibangun: [DESKRIPSI_FITUR]

Baca dulu file berikut agar konteksnya akurat: [FILE_TERKAIT].

Susun spec singkat berisi:
1. Kontrak data / props / tipe TypeScript yang perlu dibuat atau diubah.
2. Daftar file yang akan disentuh (maksimal 5 file untuk slice pertama).
3. Minimal 3 edge case yang wajib ditangani.
4. Kriteria lulus: [KRITERIA_LULUS]
5. Perintah verifikasi akhir: [PERINTAH_VERIFIKASI]`,
          },
          callout: {
            label: "Kesalahan Umum",
            text: "Menulis 'Oke lanjutkan semua 8 tahap sekaligus' setelah membaca rencana. Jauh lebih aman mengeksekusi 1–2 tahap dulu, cek diff dan commit di Git, lalu lanjut agar kamu selalu punya titik aman untuk revert.",
          },
        },
      ],
      quiz: [
        {
          question: "Mengapa tahap Plan (mode baca) harus dipisahkan sebelum coding agent mulai mengedit file?",
          options: [
            "Supaya jumlah token chat menjadi lebih besar.",
            "Agar kontrak data, daftar file terdampak, dan edge case disepakati dulu · mengoreksi rencana jauh lebih cepat daripada rollback banyak file rusak.",
            "Karena coding agent tidak bisa membaca dan menulis di hari yang sama.",
            "Supaya developer tidak perlu menjalankan unit test lagi.",
          ],
          correctIndex: 1,
          explanation:
            "Kesalahpahaman desain paling murah diperbaiki sebelum kode ditulis. Mode Plan mengunci scope agar diff tetap kecil dan terarah.",
        },
        {
          question: "Apa bukti selesai yang sah pada tahap Verify dalam siklus Plan -> Execute -> Verify?",
          options: [
            "Kalimat agent yang mengatakan 'semua sudah berjalan lancar'.",
            "Output nyata dari alat verifikasi seperti `tsc --noEmit`, linter, unit test, build lokal, atau pengecekan browser.",
            "Jumlah baris kode yang berhasil ditambahkan.",
            "Tidak adanya komentar TODO di dalam file.",
          ],
          correctIndex: 1,
          explanation:
            "Model bisa salah mengira kodenya sudah benar. Bukti mesin yang objektif memastikan tidak ada error kompilasi maupun regresi tersembunyi.",
        },
      ],
      practiceTask:
        "Pilih satu fitur kecil di proyekmu (misalnya tambah pencarian atau validasi form). Jalankan prompt Spec-First Plan di atas, koreksi minimal 1 asumsi agent pada rencananya, baru izinkan eksekusi dan jalankan perintah verifikasi.",
      relatedGlossarySlugs: [
        "spec-first-coding",
        "vibe-coding",
        "instruction-file",
      ],
    },
    {
      code: "M6.2",
      slug: "workflow-agentic-ide-dan-cli",
      title: "Workflow di Agentic IDE & CLI Coding Agent",
      summary:
        "Pahami cara memadukan Agentic IDE dan CLI coding agent dalam kerja harian: manajemen sesi, kapan melakukan compaction, dan disiplin Git checkpoint.",
      level: "Menengah",
      readMinutes: 9,
      takeaways: [
        "Agentic IDE unggul untuk edit visual, inspeksi diff per baris, dan iterasi UI; CLI agent unggul untuk refactor lintas-file, tes terminal, dan automasi berulang.",
        "Satu thread chat untuk satu tugas konkret · tutup dan buka sesi baru begitu tugas di-commit untuk mencegah context rot.",
        "Git checkpoint (commit kecil per langkah hijau) adalah jaring pengaman paling murah saat bekerja bersama coding agent.",
      ],
      sections: [
        {
          id: "memilih-ide-vs-cli-agent",
          heading: "Kapan Memakai Agentic IDE vs CLI Agent",
          paragraphs: [
            "Di akhir 2026, developer jarang hanya memakai satu antarmuka AI. Agentic IDE (seperti Cursor, Antigravity, atau Windsurf) memberikan visibilitas langsung ke file terbuka, inline diff, dan preview UI. Ini paling nyaman saat kamu sedang merancang komponen visual, meninjau perubahan baris demi baris, atau mengeksplorasi kode baru.",
            "Di sisi lain, CLI coding agent (seperti Claude Code, Grok Build, Codex CLI, atau Gemini CLI) hidup langsung di terminal. Ia jauh lebih gesit saat harus menelusuri puluhan file lewat ripgrep, menjalankan test suite, membaca log build, memperbaiki error TypeScript lintas 15 file, atau digabung dalam skrip kerja otomatis. Berkat standar terbuka ACP (Agent Client Protocol), editor dan terminal kini juga bisa terhubung ke berbagai coding agent dengan protokol seragam tanpa terkunci pada satu vendor.",
            "Keduanya tidak saling menggantikan. Banyak engineer memakai CLI agent untuk fase riset repo, migrasi terstruktur, dan menjalankan verifikasi, sambil membuka IDE untuk meninjau diff akhir dan merapikan detail UI secara presisi.",
          ],
          callout: {
            label: "Aturan Praktis",
            text: "Simpan semua aturan proyek di `AGENTS.md` (bukan di setting privat satu IDE saja) agar baik IDE agent maupun CLI agent mematuhi standar yang persis sama.",
          },
        },
        {
          id: "disiplin-sesi-dan-git-checkpoint",
          heading: "Disiplin Sesi & Git Checkpoint",
          paragraphs: [
            "Kesalahan yang paling sering menurunkan produktivitas adalah memakai satu jendela chat raksasa sepanjang hari untuk 6 fitur berbeda. Di giliran ke-25, riwayat error dari fitur pagi masih memenuhi context window dan memengaruhi keputusan kode di sore hari.",
            "Terapkan ritme '1 Tugas = 1 Sesi Bersih + 1 Commit'. Sebelum meminta agent melakukan refactor berisiko, pastikan `git status` bersih. Begitu satu slice selesai dan test hijau, langsung commit lokal. Jika percobaan berikutnya melenceng jauh, cukup `git checkout -- .` dan ulang dengan prompt lebih tajam daripada berdebat 10 giliran mencoba memperbaiki kode yang sudah kusut.",
          ],
          bullets: [
            "Berikan konteks file secara eksplisit (`@path/to/file`) daripada menyuruh agent menebak lokasi file.",
            "Gunakan compaction (`HANDOFF.md` atau perintah `/compact`) ketika tugas memang panjang dan melewati batas fase.",
            "Jalankan perintah terminal baca-saja (`git status`, `npm test`) secara otomatis, tetapi tahan perintah destruktif (`rm`, `git push --force`, migrasi DB produksi) untuk konfirmasi manual.",
          ],
        },
        {
          id: "checklist-harian-agentic-coding",
          heading: "Alur Kerja Harian yang Tenang dan Terkontrol",
          paragraphs: [
            "Gunakan urutan singkat ini sebagai kebiasaan standar setiap kali memulai tiket baru di IDE atau CLI agent.",
          ],
          block: {
            title: "Checklist Sesi Agentic Coding",
            kind: "checklist",
            description:
              "Urutan 6 langkah untuk menjaga codebase tetap bersih dan bebas context rot.",
            variables: ["NAMA_BRANCH", "PERINTAH_VERIFIKASI"],
            code: `1. Pastikan working tree bersih di branch kerja: \`git checkout -b [NAMA_BRANCH]\`
2. Buka sesi chat baru (jangan lanjutkan thread tugas kemarin).
3. Minta agent baca file terkait dan tulis rencana 5–10 baris (mode Plan).
4. Setujui rencana -> eksekusi 1 slice kecil -> jalankan \`[PERINTAH_VERIFIKASI]\`.
5. Baca \`git diff\` penuh secara sadar; buang kode berlebih di luar scope.
6. Commit perubahan hijau, lalu mulai sesi baru untuk tiket berikutnya.`,
          },
        },
      ],
      quiz: [
        {
          question: "Apa peran ACP (Agent Client Protocol) di alur kerja coding akhir 2026?",
          options: [
            "Menggantikan bahasa pemrograman TypeScript dengan Python.",
            "Menjadi protokol terbuka standar yang menghubungkan editor/terminal ke berbagai coding agent (seperti Claude Code, Grok Build, atau Codex CLI) secara seragam.",
            "Menyimpan gambar aset desain di cloud.",
            "Mengotomatiskan pembayaran tagihan server.",
          ],
          correctIndex: 1,
          explanation:
            "ACP menyatukan cara editor dan terminal berkomunikasi dengan coding agent, sehingga developer bebas mengganti agent sesuai tugas tanpa membangun ulang integrasi IDE.",
        },
        {
          question: "Mengapa disiplin '1 Tugas = 1 Sesi Bersih + 1 Commit' penting saat memakai Agentic IDE atau CLI agent?",
          options: [
            "Agar jumlah commit di grafik GitHub terlihat penuh.",
            "Untuk mencegah context rot dari error tugas sebelumnya dan memastikan selalu ada titik aman untuk revert jika percobaan berikutnya melenceng.",
            "Karena CLI agent hanya bisa membaca 1 file per hari.",
            "Agar file `AGENTS.md` tidak perlu dibaca lagi.",
          ],
          correctIndex: 1,
          explanation:
            "Memulai sesi bersih per tugas menjaga konteks tetap tajam, sementara commit kecil setelah test hijau menjadi jaring pengaman instan.",
        },
      ],
      practiceTask:
        "Pada tugas coding berikutnya, praktikkan disiplin '1 Slice = 1 Sesi + 1 Commit'. Catat berapa kali kamu perlu mengoreksi agent dibandingkan saat memakai satu thread chat panjang.",
      relatedGlossarySlugs: [
        "spec-first-coding",
        "acp-protocol",
        "context-rot",
      ],
    },
    {
      code: "M6.3",
      slug: "review-diff-anti-slop",
      title: "Review Diff, Bukan Terima Slop Mentah-Mentah",
      summary:
        "Kecepatan menulis kode tidak lagi menjadi bottleneck; bottleneck sekarang adalah kualitas review. Kenali pola kode slop khas AI dan cara menyaringnya dalam hitungan menit.",
      level: "Menengah",
      readMinutes: 9,
      takeaways: [
        "AI slop di codebase punya ciri khas: try/catch diam-diam, abstraksi premature, duplikasi utilitas, dan komentar yang hanya mengulang nama fungsi.",
        "Selalu cek `git diff --stat` terlebih dahulu untuk memastikan agent tidak ikut mengedit file di luar scope.",
        "Kamu bisa memakai sesi agent kedua yang bersih sebagai reviewer skeptis untuk membantu menangkap bug sebelum merge.",
      ],
      sections: [
        {
          id: "enam-ciri-ai-slop-di-diff",
          heading: "Enam Ciri Kode Slop Hasil AI yang Wajib Kamu Tangkap",
          paragraphs: [
            "Kode buatan AI sering terlihat meyakinkan pada pandangan pertama: indentasi rapi, nama variabel sopan, dan komentar lengkap. Namun di balik tampilan bersih itu, ada pola kecacatan berulang yang muncul karena model berusaha keras membuat test cepat lolos atau memuaskan permintaan tanpa memahami biaya perawatan jangka panjang.",
            "Melatih mata untuk langsung mengenali enam pola ini adalah keahlian inti engineer modern:",
          ],
          bullets: [
            "Error swallowing: membungkus blok besar dengan `try { ... } catch { return null; }` sehingga bug kritis hilang dari radar.",
            "Over-engineering & abstraksi satu pakai: membuat 3 layer interface, factory, dan wrapper padahal hanya dipanggil di satu file.",
            "Re-inventing utilitas repo: menulis fungsi `formatDate` atau `cn` baru karena agent malas mengecek helper yang sudah ada di `src/lib/`.",
            "Perubahan liar di luar scope: sekalian merapikan format file lain atau mengganti versi dependency tanpa diminta.",
            "Test palsu (tautological tests): menulis unit test yang men-mock seluruh fungsi yang sedang diuji sehingga test selalu hijau walau kode rusak.",
            "Komentar sampah: menaruh komentar `// increment counter` di atas baris `counter += 1`.",
          ],
          callout: {
            label: "Kesalahan Umum",
            text: "Hanya memeriksa apakah fitur tampil benar di layar tanpa membaca `git diff`. Banyak bug keamanan (seperti menghapus cek otorisasi atau menaruh API key di komponen client) tetap terlihat 'berjalan lancar' saat demo.",
          },
        },
        {
          id: "teknik-adversarial-second-pass",
          heading: "Teknik Second-Pass Review dengan Sesi Bersih",
          paragraphs: [
            "Kalau kamu meminta agent yang baru saja menulis kode untuk meninjau kodenya sendiri di thread yang sama, ia cenderung bias membenarkan pilihannya sendiri. Cara yang jauh lebih tajam adalah membuka sesi baru yang bersih (konteks kosong) lalu memberi peran reviewer yang skeptis hanya terhadap `git diff` dan tujuan fitur.",
            "Pola ini tidak menggantikan penilaianmu sebagai pemilik kode, tetapi sangat efektif menyoroti 2–3 edge case atau celah validasi yang terlewat saat kamu lelah membaca diff panjang.",
          ],
          block: {
            title: "Prompt Adversarial Diff Review",
            kind: "prompt",
            description:
              "Jalankan di sesi baru yang terpisah dari sesi penulisan kode untuk memburu bug dan slop.",
            variables: ["TUJUAN_FITUR", "OUTPUT_GIT_DIFF"],
            code: `Bertindak sebagai staff engineer yang skeptis. Jangan beri pujian; cari hanya masalah nyata.
Tujuan perubahan: [TUJUAN_FITUR]

Diff yang akan di-merge:
[OUTPUT_GIT_DIFF]

Periksa khusus 4 hal:
1. Apakah ada error yang ditelan diam-diam, null dereference, atau race condition?
2. Apakah ada celah keamanan, validasi hilang, atau data sensitif bocor ke client?
3. Apakah ada AI slop (abstraksi tak perlu, helper duplikat, file di luar scope)?
4. Apakah test yang ada benar-benar menguji perilaku nyata (bukan mock berlebihan)?

Tulis temuan dengan format: [KRITIS/SEDANG] path:baris (masalah) perbaikan minimal.`,
          },
        },
        {
          id: "aturan-ukuran-diff",
          heading: "Menjaga Diff Tetap Kecil agar Bisa Diaudit",
          paragraphs: [
            "Manusia mulai kehilangan ketelitian ketika satu pull request melewati 300–400 baris perubahan. Karena coding agent bisa menghasilkan 800 baris dalam 30 detik, tanggung jawab untuk memecah perubahan justru sepenuhnya ada di tanganmu.",
            "Kalau satu perubahan terasa terlalu besar untuk kamu pahami seluruhnya dalam 5 menit membaca diff, pecah menjadi dua PR terpisah: misalnya PR pertama khusus migrasi tipe/data, PR kedua khusus antarmuka pengguna.",
          ],
          callout: {
            label: "Aturan Praktis",
            text: "Aturan emas anti-slop: jangan pernah melakukan merge terhadap kode yang tidak sanggup kamu jelaskan alur utamanya ke rekan tim dalam dua menit.",
          },
        },
      ],
      quiz: [
        {
          question: "Manakah contoh pola AI slop yang paling berbahaya saat meninjau `git diff`?",
          options: [
            "Menggunakan nama variabel yang deskriptif.",
            "Membungkus blok logika besar dengan `try { ... } catch { return null; }` sehingga bug kritis hilang diam-diam tanpa log.",
            "Menambahkan tipe TypeScript ketat pada parameter fungsi.",
            "Menghapus import yang tidak terpakai.",
          ],
          correctIndex: 1,
          explanation:
            "Menelan error diam-diam membuat crash menghilang sementara di permukaan, tetapi menyembunyikan kerusakan data atau kegagalan bisnis di produksi.",
        },
        {
          question: "Mengapa teknik second-pass review sebaiknya dijalankan di sesi agent baru yang bersih, bukan di thread yang sama tempat kode ditulis?",
          options: [
            "Karena thread lama tidak bisa membaca diff.",
            "Karena agent di thread yang sama cenderung bias membenarkan keputusan kodenya sendiri; konteks segar membuat kritik jauh lebih objektif.",
            "Supaya gaya komentar kode berubah bahasa.",
            "Karena sesi baru otomatis men-deploy kode ke produksi.",
          ],
          correctIndex: 1,
          explanation:
            "Memisahkan konteks pembuat dan pemeriksa menghilangkan bias konfirmasi sehingga edge case dan kode di luar scope lebih mudah tertangkap.",
        },
      ],
      practiceTask:
        "Ambil diff dari satu fitur terakhir yang kamu buat bersama AI (`git diff HEAD~1`), lalu jalankan Prompt Adversarial Diff Review di sesi baru. Perbaiki minimal 2 temuan nyata (slop atau edge case) yang muncul.",
      relatedGlossarySlugs: ["vibe-coding", "spec-first-coding", "eval"],
    },
    {
      code: "M6.4",
      slug: "debugging-bukti-dan-test-loop",
      title: "Debugging Berbasis Bukti & Automated Test Loop",
      summary:
        "Hentikan kebiasaan menempel kalimat 'masih error, tolong perbaiki' berulang kali. Pelajari cara memberi bukti reproduksi presisi dan memanfaatkan test loop agar agent menyelesaikan bug secara deterministik.",
      level: "Menengah",
      readMinutes: 9,
      takeaways: [
        "Memberi pesan error utuh, langkah reproduksi, dan nilai input nyata memangkas 80% tebakan salah saat debugging.",
        "Memaksa agent menulis failing test sebelum menulis perbaikan mencegah bug yang sama muncul lagi di kemudian hari.",
        "Jika agent gagal memperbaiki bug dalam 2 kali percobaan, berhenti menambal · minta ia menambah logging untuk melihat data sebenarnya.",
      ],
      sections: [
        {
          id: "lingkaran-setan-tebak-tebakan",
          heading: "Keluar dari Lingkaran Setan 'Masih Error'",
          paragraphs: [
            "Salah satu pemandangan paling melelahkan dalam coding bersama AI adalah loop tebak-tebakan: error muncul → kamu tulis 'masih error' → agent mengubah file A → muncul error baru → agent mengubah file B sambil lupa mengembalikan file A. Setelah enam putaran, codebase sudah babak belur dan akar masalahnya belum pernah dipahami.",
            "Penyebabnya sederhana: model tidak punya mata di runtime aplikasimu kecuali kamu memberinya bukti. Tanpa stack trace lengkap, payload request, atau isi state saat crash, model hanya menebak penyebab paling populer secara statistik.",
          ],
          bullets: [
            "Selalu sertakan stack trace lengkap (termasuk nama file dan nomor baris), bukan hanya baris pertama error.",
            "Sertakan input pasti yang memicu bug (misalnya JSON body, URL query, atau langkah klik) dan hasil yang seharusnya keluar.",
            "Jika bug bersifat visual atau di browser, lampirkan console log dan status response Network (misalnya `400` atau `500`).",
          ],
        },
        {
          id: "pola-test-first-bug-fix",
          heading: "Pola Test-First Bug Fix Loop",
          paragraphs: [
            "Cara paling kuat membuat coding agent bekerja seperti engineer senior adalah memberinya umpan balik otomatis yang tidak bisa ia tipu: sebuah unit test atau integration test yang gagal (merah) tepat pada skenario bug tersebut.",
            "Begitu failing test ada, agent punya target kristal yang terukur. Ia menulis patch minimal, menjalankan test runner, melihat apakah test berubah menjadi hijau, dan memastikan seluruh test lama tetap hijau (tidak ada regresi). Setelah selesai, test itu tinggal permanen di repositori sebagai penjaga jangka panjang.",
          ],
          block: {
            title: "Prompt Debugging Berbasis Bukti + Test Loop",
            kind: "prompt",
            description:
              "Gunakan saat bug sudah punya jejak error atau bisa direproduksi agar perbaikan langsung terkunci dengan test.",
            variables: [
              "STACK_TRACE",
              "INPUT_PEMICU",
              "HASIL_SEHARUSNYA",
              "PERINTAH_TEST",
            ],
            code: `Investigasi dan perbaiki bug berikut secara sistematis:

Stack trace:
[STACK_TRACE]

Input/aksi pemicu: [INPUT_PEMICU]
Perilaku yang seharusnya: [HASIL_SEHARUSNYA]

Langkah wajib:
1. Tulis 2–3 hipotesis penyebab dan verifikasi mana yang benar dengan membaca kode (atau menambahkan log sementara jika perlu).
2. Tulis test yang mereproduksi bug ini dan pastikan test GAGAL dulu saat dijalankan lewat \`[PERINTAH_TEST]\`.
3. Terapkan perbaikan terkecil yang langsung menyelesaikan akar masalah.
4. Jalankan ulang \`[PERINTAH_TEST]\` dan pastikan test baru serta semua test lama LULUS.`,
          },
          callout: {
            label: "Aturan Praktis",
            text: "Terapkan aturan '2 Kali Gagal = Tambah Observability'. Jika dua percobaan perbaikan tidak menghilangkan bug, larang agent menebak lagi; minta ia mencetak nilai variabel atau payload aktual tepat sebelum baris crash agar fakta runtime terlihat jelas.",
          },
        },
        {
          id: "membedakan-gejala-dan-akar-masalah",
          heading: "Menghindari Perbaikan Tambal Sulam di Permukaan",
          paragraphs: [
            "Coding agent sangat suka memperbaiki gejala di titik error (misalnya menambah `if (!user) return;` di komponen UI) tanpa mengecek kenapa `user` bisa `undefined` sejak dari API atau hook state. Perbaikan permukaan seperti ini membuat error tidak lagi muncul di console, tetapi pengguna melihat layar kosong tanpa pesan apa pun.",
            "Saat membaca diff perbaikan bug, ajukan satu pertanyaan sederhana: 'Apakah perubahan ini mencegah kondisi rusak itu terjadi sejak awal, atau cuma menyembunyikan gejalanya?' Jawaban pertanyaan itu membedakan patch yang sehat dari bom waktu.",
          ],
          callout: {
            label: "Contoh Nyata",
            text: "Ketika fungsi format harga crash karena `price` bernilai `NaN`, perbaikan permukaan hanya mengembalikan `'Rp 0'`. Perbaikan akar masalah melacak ke parser API yang membaca string `'150.000'` tanpa menghapus titik ribuan sebelum `Number()`.",
          },
        },
      ],
      quiz: [
        {
          question: "Apa yang harus dilakukan jika coding agent gagal memperbaiki bug yang sama setelah 2 kali percobaan?",
          options: [
            "Terus mengetik 'masih error, coba lagi' sampai 10 kali.",
            "Berhenti menebak dan minta agent menambahkan logging atau cek payload aktual tepat sebelum titik crash agar fakta runtime terlihat jelas.",
            "Menghapus unit test yang gagal agar build menjadi hijau.",
            "Menulis ulang seluruh aplikasi dari awal.",
          ],
          correctIndex: 1,
          explanation:
            "Dua kali gagal menandakan asumsi model meleset dari kondisi runtime nyata. Mengumpulkan bukti data aktual langsung memutus lingkaran tebak-tebakan.",
        },
        {
          question: "Kenapa meminta agent menulis failing test terlebih dahulu sebelum menulis perbaikan sangat efektif?",
          options: [
            "Agar durasi pengerjaan terasa lebih lama.",
            "Karena failing test memberi target verifikasi objektif yang membuktikan bug benar-benar tereproduksi dan tidak akan muncul lagi setelah diperbaiki.",
            "Karena test runner tidak bisa berjalan tanpa error.",
            "Supaya patch menjadi lebih panjang.",
          ],
          correctIndex: 1,
          explanation:
            "Test-first fix memastikan perbaikan menyentuh akar masalah yang tepat sekaligus meninggalkan penjaga regresi permanen di repositori.",
        },
      ],
      practiceTask:
        "Cari satu bug nyata (atau buat satu edge case yang belum tertangani, misalnya input string kosong atau karakter khusus pada form/API) di proyekmu. Gunakan Prompt Debugging Berbasis Bukti untuk membuat failing test lebih dulu, lalu kunci perbaikannya hingga test suite hijau.",
      relatedGlossarySlugs: ["eval", "sandbox-tracing", "spec-first-coding"],
    },
  ],
};
