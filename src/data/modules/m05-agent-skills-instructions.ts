import type { CourseModule } from "../types";

export const m05AgentSkillsInstructions: CourseModule = {
  number: 5,
  slug: "agent-skills-instructions",
  title: "Agent Skills & Instruction Files",
  description:
    "Ubah aturan tim dan prosedur kerja berulang menjadi file AGENTS.md, CLAUDE.md, GEMINI.md, dan SKILL.md yang otomatis dipatuhi agent tanpa mengetik ulang instruksi setiap sesi.",
  level: "Menengah",
  icon: "skill-file",
  outcomes: [
    "Menulis repo-level instruction file (AGENTS.md / CLAUDE.md / GEMINI.md) yang padat dan langsung dipakai agent",
    "Membangun paket Agent Skill (SKILL.md) dengan prinsip progressive disclosure agar hemat context budget",
    "Merawat instruction files di repositori tim tanpa menumpuk aturan yang saling bertabrakan",
  ],
  lessons: [
    {
      code: "M5.1",
      slug: "repo-rules-agents-claude-gemini-md",
      title: "Repo Rules: AGENTS.md, CLAUDE.md & GEMINI.md",
      summary:
        "Daripada menjelaskan struktur proyek dan perintah build di setiap chat baru, simpan aturan permanen proyek di satu file Markdown di root repositori agar langsung dibaca setiap coding agent.",
      level: "Menengah",
      readMinutes: 9,
      takeaways: [
        "Instruction file di root repo dimuat otomatis di awal sesi sehingga menghemat puluhan prompt berulang.",
        "Fokus pada perintah terminal persis, arsitektur kunci, dan larangan keras · hindari nasihat normatif yang kabur.",
        "Jaga panjang file tetap di bawah 120–150 baris agar tidak menggerus context budget sebelum pekerjaan dimulai.",
      ],
      sections: [
        {
          id: "kenapa-butuh-instruction-file",
          heading: "Kenapa Perlu Instruction File di Root Repo",
          paragraphs: [
            "Kalau kamu membuka sesi coding agent baru lalu harus mengetik ulang 'pakai pnpm, bukan npm', 'jangan edit folder migrations', atau 'jalankan typecheck sebelum selesai', artinya proyekmu belum punya memori permanen. Setiap kali thread baru dimulai, model mulai dari nol dan menebak konvensi proyek berdasarkan pola umum di internet.",
            "Di alur kerja akhir 2026, hampir semua coding agent modern · baik lewat IDE maupun protokol terbuka ACP (Agent Client Protocol); membaca file instruksi otomatis di root repositori: `AGENTS.md` sebagai standar lintas-agent, `CLAUDE.md` untuk Claude Code, dan `GEMINI.md` untuk Gemini CLI dan Antigravity. Prinsipnya sama: satu sumber kebenaran yang menempel langsung bersama kode di Git, ikut di-review lewat pull request, dan selalu sinkron dengan kondisi terbaru repositori.",
            "Perbedaan dampaknya terasa langsung sejak hari pertama. Agent tidak lagi mengarang perintah test, tidak memasang library duplikat, dan tidak melanggar aturan gaya desain yang sudah kamu kunci bersama tim.",
          ],
          diagram: {
            id: "skills-progressive-disclosure",
            caption:
              "Progressive disclosure: AGENTS.md selalu aktif ringkas, sedangkan SKILL.md baru dimuat penuh saat relevan.",
          },
          callout: {
            label: "Aturan Praktis",
            text: "Jika timmu memakai beberapa agent berbeda, jadikan `AGENTS.md` sebagai file utama, lalu buat `CLAUDE.md` atau `GEMINI.md` cukup berisi referensi singkat atau symlink ke `AGENTS.md` agar tidak ada dua versi aturan yang berbeda.",
          },
        },
        {
          id: "isi-wajib-dan-yang-harus-dibuang",
          heading: "Isi Wajib dan Bagian yang Harus Dibuang",
          paragraphs: [
            "Kesalahan paling sering saat pertama kali menulis instruction file adalah menyalin seluruh README marketing atau menulis esai filosofis tentang 'clean code'. Model tidak butuh ceramah umum seperti 'tulis kode yang rapi dan maintainable' · kalimat seperti itu hanya membuang token tanpa mengubah perilaku nyata.",
            "Sebaliknya, isi instruction file dengan fakta spesifik yang tidak bisa ditebak hanya dengan melihat satu file kode. Setiap baris harus menjawab pertanyaan: 'Kesalahan apa yang pasti dibuat engineer baru atau agent jika aturan ini tidak ditulis?'",
          ],
          bullets: [
            "Perintah verifikasi persis: command untuk dev, lint, typecheck, unit test, dan build produksi.",
            "Peta singkat struktur folder penting (misalnya lokasi schema database, komponen UI utama, atau file konfigurasi rute).",
            "Konvensi teknis non-standar: package manager wajib, aturan state management, atau gaya penulisan copy bahasa Indonesia.",
            "Larangan keras (hard boundaries): file yang dilarang disentuh, library yang dilarang dipasang, atau perintah berbahaya yang tidak boleh dijalankan otomatis.",
          ],
        },
        {
          id: "template-agents-md-siap-pakai",
          heading: "Template AGENTS.md yang Ringkas dan Terukur",
          paragraphs: [
            "Target ukuran terbaik untuk `AGENTS.md` adalah 60 sampai 120 baris. Cukup pendek untuk selalu dibaca tuntas oleh model dengan perhatian penuh, tetapi cukup spesifik untuk mencegah 80% kesalahan berulang. Letakkan perintah terminal di bagian paling atas supaya agent langsung melihat cara memverifikasi pekerjaannya.",
          ],
          block: {
            title: "Starter AGENTS.md untuk Proyek Web",
            kind: "config",
            description:
              "Simpan di root repo sebagai `AGENTS.md` lalu sesuaikan variabel dalam kurung siku dengan proyekmu.",
            variables: [
              "NAMA_PROYEK",
              "STACK_UTAMA",
              "PERINTAH_LINT",
              "PERINTAH_TYPECHECK",
              "PERINTAH_TEST",
              "LARANGAN_REPO",
            ],
            code: `# AGENTS.md: [NAMA_PROYEK]

## Ringkasan Teknis
- Stack: [STACK_UTAMA]
- Bahasa UI & copy: Bahasa Indonesia natural (sapaan "kamu"), istilah teknis tetap Inggris.

## Perintah Wajib (Jalankan Sebelum Lapor Selesai)
- Lint: \`[PERINTAH_LINT]\`
- Typecheck: \`[PERINTAH_TYPECHECK]\`
- Test: \`[PERINTAH_TEST]\`

## Batasan Perubahan
- Baca file terkait terlebih dahulu sebelum mengedit; jangan ubah file di luar scope tugas.
- Jangan memasang dependency baru tanpa izin eksplisit.
- Larangan keras proyek: [LARANGAN_REPO]

## Definisi Selesai
- Semua perintah verifikasi di atas lulus tanpa error.
- Diff bersih: tanpa console.log sisa, komentar sampah, atau kode mati.`,
          },
          callout: {
            label: "Kesalahan Umum",
            text: "Menaruh semua detail SOP panjang (misalnya panduan migrasi database 300 baris) langsung di `AGENTS.md`. Itu membuat context window sesak bahkan saat kamu cuma memperbaiki typo CSS. Pindahkan prosedur situasional ke `SKILL.md`.",
          },
        },
      ],
      quiz: [
        {
          question: "Apa isi paling penting yang wajib ditaruh di bagian atas file `AGENTS.md`?",
          options: [
            "Sejarah berdirinya perusahaan dan profil pendiri.",
            "Perintah verifikasi persis (lint, typecheck, test), peta folder penting, dan larangan keras repositori.",
            "Nasihat umum seperti 'tulis kode yang bersih dan indah'.",
            "Daftar seluruh paket yang ada di dalam `node_modules`.",
          ],
          correctIndex: 1,
          explanation:
            "Agent tidak butuh kalimat filosofis. Perintah verifikasi persis dan larangan keras yang objektif langsung mencegah kesalahan berulang setiap sesi baru dibuka.",
        },
        {
          question: "Kenapa panjang `AGENTS.md` sebaiknya dijaga di bawah 120–150 baris?",
          options: [
            "Karena Git menolak file Markdown di atas 150 baris.",
            "Agar tidak menggerus context budget di setiap sesi baru dan mencegah aturan di bagian tengah terabaikan.",
            "Karena coding agent tidak bisa membaca lebih dari satu heading.",
            "Agar file terlihat kosong.",
          ],
          correctIndex: 1,
          explanation:
            "Instruction file di root selalu dimuat sejak awal sesi. File yang terlalu gemuk menghabiskan token dan menurunkan kepatuhan model pada aturan penting.",
        },
      ],
      practiceTask:
        "Buka satu proyek yang sedang kamu kerjakan, lalu buat file `AGENTS.md` maksimal 80 baris berisi stack, perintah build/test persis, 3 larangan keras, dan definisi selesai. Uji dengan membuka sesi coding agent baru dan cek apakah agent langsung menjalankan perintah test yang kamu tulis.",
      relatedGlossarySlugs: [
        "instruction-file",
        "context-budget",
        "context-engineering",
      ],
    },
    {
      code: "M5.2",
      slug: "membangun-reusable-skill-md",
      title: "Membangun Reusable SKILL.md (Progressive Disclosure)",
      summary:
        "Pelajari cara mengemas prosedur kerja berulang menjadi Agent Skill yang ringan di awal dan baru dimuat penuh ketika tugasnya benar-benar relevan.",
      level: "Menengah",
      readMinutes: 9,
      takeaways: [
        "SKILL.md menyimpan prosedur spesifik (seperti audit PR atau rilis changelog) terpisah dari aturan global repo.",
        "Progressive disclosure menjaga context budget tetap lega: agent hanya membaca judul dan deskripsi skill sampai benar-benar membutuhkannya.",
        "Skill yang kuat menyertakan pemicu jelas, langkah bernomor, dan bukti verifikasi akhir.",
      ],
      sections: [
        {
          id: "apa-bedanya-agents-md-dan-skill-md",
          heading: "Beda AGENTS.md dan SKILL.md",
          paragraphs: [
            "Bayangkan `AGENTS.md` sebagai buku aturan dasar kantor yang wajib dibaca setiap hari oleh semua orang: jam kerja, kode akses, dan aturan keselamatan. Sementara `SKILL.md` adalah buku panduan operasional untuk tugas tertentu · misalnya prosedur audit keamanan PR, migrasi skema database, atau pembuatan laporan mingguan.",
            "Kalau semua prosedur situasional kamu masukkan ke `AGENTS.md`, file itu akan membengkak menjadi ribuan token. Akibatnya, setiap kali agent diminta mengerjakan hal sederhana, perhatiannya terpecah membaca puluhan aturan yang tidak ada hubungannya dengan tugas saat itu.",
            "Dengan `SKILL.md`, kamu memisahkan prosedur ke dalam folder sendiri (misalnya `.agents/skills/pr-audit/SKILL.md`). Agent hanya memuat daftar nama dan deskripsi singkat semua skill yang tersedia; rata-rata cukup 30–50 token per skill. Begitu permintaanmu cocok dengan deskripsi tersebut, barulah agent membuka dan membaca isi lengkap `SKILL.md`.",
          ],
          callout: {
            label: "Contoh Nyata",
            text: "Sebuah tim produk menyimpan 12 skill berbeda (audit SQL, penulisan release notes, review aksesibilitas UI, cek SEO). Saat developer meminta 'cek query order yang lambat', agent hanya memuat skill `sql-audit` (~400 token) tanpa menyentuh 11 skill lainnya.",
          },
        },
        {
          id: "anatomi-skill-md-yang-bekerja",
          heading: "Anatomi SKILL.md dengan Progressive Disclosure",
          paragraphs: [
            "Agar skill benar-benar terpicu pada saat yang tepat · dan tidak salah aktif saat tidak dibutuhkan; bagian terpenting ada di frontmatter paling atas (`name` dan `description`). Tulis `description` secara konkret: sebutkan kata kunci tugas, situasi kapan skill harus dipakai, dan satu kalimat kapan skill TIDAK boleh dipakai.",
            "Di bagian isi, susun prosedur seperti checklist pilot pesawat: langkah bernomor yang tegas, titik cek bukti, dan format laporan akhir. Jika skill membutuhkan skrip atau template JSON yang panjang, simpan sebagai file terpisah di folder yang sama lalu rujuk dari `SKILL.md` supaya hanya dibaca jika diperlukan.",
          ],
          bullets: [
            "Frontmatter YAML (`name`, `description`): penentu utama apakah agent mengenali kapan harus memuat skill.",
            "Input wajib: data atau file yang harus dibaca agent sebelum mengambil kesimpulan.",
            "Prosedur bertahap: urutan aksi konkret dengan batasan mana yang boleh otomatis dan mana yang perlu konfirmasi.",
            "Format output & gate selesai: memastikan hasil skill seragam setiap kali dijalankan, siapa pun anggota tim yang memanggilnya.",
          ],
        },
        {
          id: "contoh-skill-md-siap-adaptasi",
          heading: "Contoh SKILL.md untuk Audit Pull Request",
          paragraphs: [
            "Berikut contoh struktur `SKILL.md` ringkas yang bisa langsung kamu simpan di repositori untuk menstandarkan review kode sebelum merge.",
          ],
          block: {
            title: "Template SKILL.md: Audit PR Sebelum Merge",
            kind: "config",
            description:
              "Simpan di `.agents/skills/pr-review/SKILL.md` dan sesuaikan perintah diff atau aturan proyekmu.",
            variables: [
              "BRANCH_UTAMA",
              "PERINTAH_TEST",
              "ATURAN_KHUSUS_TIM",
            ],
            code: `---
name: pr-review
description: Audit git diff sebelum merge ke [BRANCH_UTAMA] untuk menemukan bug logika, risiko keamanan, dan kode di luar scope. Jangan pakai untuk sekadar menjelaskan kode tanpa permintaan review.
---

# Prosedur Audit PR

## 1. Kumpulkan Bukti
- Jalankan \`git diff [BRANCH_UTAMA]...HEAD --stat\` untuk melihat daftar file berubah.
- Baca diff penuh file kode inti; abaikan file lock kecuali ada perubahan dependency.

## 2. Periksa 4 Kategori Kritis
1. Logika & edge case: input kosong, null/undefined, kondisi balapan (race condition).
2. Keamanan: validasi input, izin akses, tidak ada secret atau API key hardcode.
3. Kepatuhan tim: [ATURAN_KHUSUS_TIM]
4. Verifikasi: pastikan \`[PERINTAH_TEST]\` sudah mencakup kasus perubahan baru.

## 3. Format Laporan
Kelompokkan temuan hanya dalam [KRITIS], [SEDANG], [KECIL] lengkap dengan path file dan nomor baris. Jika tidak ada temuan kritis, tulis eksplisit: "Siap merge setelah test lulus."`,
          },
        },
      ],
      quiz: [
        {
          question: "Bagaimana mekanisme progressive disclosure pada `SKILL.md` menghemat context budget?",
          options: [
            "Dengan menghapus seluruh riwayat chat setiap 5 menit.",
            "Agent hanya memuat nama dan deskripsi singkat skill di awal, lalu membaca isi lengkap `SKILL.md` hanya ketika tugasnya relevan.",
            "Dengan mengompresi file kode menjadi format ZIP.",
            "Dengan menonaktifkan semua tool saat skill aktif.",
          ],
          correctIndex: 1,
          explanation:
            "Progressive disclosure menjaga konteks tetap ringan karena prosedur panjang hanya masuk ke context window pada tugas yang memang cocok dengan pemicunya.",
        },
        {
          question: "Bagian mana dari `SKILL.md` yang paling menentukan apakah agent akan mengaktifkannya pada saat yang tepat?",
          options: [
            "Jumlah baris kosong di akhir file.",
            "Frontmatter YAML `name` dan `description` yang menjelaskan kapan skill dipakai dan kapan TIDAK dipakai.",
            "Warna tema editor yang digunakan developer.",
            "Daftar nama kontributor di footer.",
          ],
          correctIndex: 1,
          explanation:
            "Frontmatter `description` adalah sinyal utama yang dibaca agent untuk mencocokkan permintaan pengguna dengan skill yang tersedia.",
        },
      ],
      practiceTask:
        "Pilih satu pekerjaan yang kamu ulang minimal seminggu sekali (misalnya review PR, merangkum changelog rilis, atau audit copy halaman). Kemas menjadi satu file `SKILL.md` lengkap dengan frontmatter trigger, 4 langkah prosedur, dan format laporan akhir.",
      relatedGlossarySlugs: [
        "agent-skill",
        "instruction-file",
        "context-budget",
      ],
    },
    {
      code: "M5.3",
      slug: "instruction-hygiene-dan-maintenance",
      title: "Instruction Hygiene & Perawatan Tim",
      summary:
        "Instruction file yang dibiarkan menumpuk tanpa dirawat cepat berubah menjadi sumber konflik dan context rot. Pelajari cara mengaudit, memangkas, dan memversi aturan agent bersama tim.",
      level: "Menengah",
      readMinutes: 8,
      takeaways: [
        "Aturan yang saling bertentangan membuat agent berperilaku acak dan sulit diprediksi.",
        "Perlakukan AGENTS.md dan SKILL.md seperti kode produksi: ada PR review, penghapusan aturan usang, dan uji regresi.",
        "Jangan menulis aturan yang sudah otomatis ditegakkan oleh linter, formatter, atau compiler TypeScript.",
      ],
      sections: [
        {
          id: "tanda-instruction-file-mulai-membusuk",
          heading: "Tanda Instruction File Mulai Membusuk",
          paragraphs: [
            "Setelah dua atau tiga bulan dipakai tim, `AGENTS.md` sering mengalami fenomena 'laci penuh kabel': setiap kali agent membuat satu kesalahan kecil, seseorang menambal satu kalimat baru di paling bawah tanpa membaca baris di atasnya. Hasilnya, file membengkak menjadi 500 baris penuh larangan reaktif yang sebagian sudah tidak relevan.",
            "Lebih parah lagi, aturan lama sering bertabrakan dengan arsitektur baru. Misalnya baris ke-18 masih memerintahkan memakai Pages Router, padahal baris ke-140 sudah berpindah ke App Router. Saat menerima instruksi kontradiktif, LLM tidak melempar error · ia malah memilih secara probabilistik, sehingga output terasa plin-plan.",
          ],
          bullets: [
            "Agent sering mengabaikan aturan di bagian tengah file (gejala langsung dari context budget yang terlalu gemuk).",
            "Ada aturan gaya penulisan seperti 'pakai 2 spasi dan tanda kutip ganda' yang seharusnya diurus ESLint/Prettier, bukan LLM.",
            "Menyebut nama folder, skrip, atau library yang sudah dihapus dari repositori.",
            "Dua skill berbeda punya deskripsi trigger tumpang tindih sehingga agent bingung memilih.",
          ],
          callout: {
            label: "Aturan Praktis",
            text: "Jika sebuah aturan bisa ditegakkan 100% deterministik oleh linter, TypeScript strict mode, atau pre-commit hook, pindahkan ke sana dan hapus dari `AGENTS.md`. Simpan slot konteks LLM hanya untuk keputusan desain yang tidak bisa dicek mesin statis.",
          },
        },
        {
          id: "siklus-perawatan-tim",
          heading: "Ritme Perawatan untuk Tim Kecil Maupun Besar",
          paragraphs: [
            "Agar instruction file tetap tajam, jadikan perubahan aturan agent sebagai bagian normal dari review pull request. Ketika seseorang mengubah struktur folder atau mengganti perintah test, reviewer mengecek apakah `AGENTS.md` ikut diperbarui di PR yang sama.",
            "Sebulan sekali, lakukan sesi pemangkasan 15 menit: baca seluruh file dari atas ke bawah, hapus aturan yang sudah otomatis ditangani tooling, gabungkan kalimat duplikat, dan uji dengan 2–3 tugas nyata untuk memastikan perilaku agent tetap konsisten.",
          ],
          block: {
            title: "Prompt Audit Instruction Hygiene",
            kind: "prompt",
            description:
              "Jalankan sebulan sekali untuk memangkas aturan usang atau bertabrakan di `AGENTS.md` dan daftar `SKILL.md` kamu.",
            variables: ["ISI_AGENTS_MD", "DAFTAR_FILE_REPO"],
            code: `Audit file \`AGENTS.md\` di bawah ini terhadap kondisi repositori aktual.

Isi \`AGENTS.md\`:
[ISI_AGENTS_MD]

Daftar folder & package.json repo saat ini:
[DAFTAR_FILE_REPO]

Laporkan hanya temuan konkret dalam 4 bagian:
1. Aturan yang bertentangan satu sama lain (kutip kedua barisnya).
2. Referensi folder, perintah, atau library yang sudah usang/tidak ada di repo.
3. Aturan gaya deterministik yang lebih baik dipindah ke ESLint/Prettier/tsconfig.
4. Versi ringkas hasil pemangkasan (target <= 100 baris) tanpa menghilangkan larangan kritis.`,
          },
        },
        {
          id: "hirarki-folder-untuk-monorepo",
          heading: "Hirarki Instruksi untuk Proyek Besar & Monorepo",
          paragraphs: [
            "Di proyek yang punya beberapa aplikasi sekaligus (misalnya `apps/web`, `apps/api`, dan `packages/ui`), kamu tidak perlu menjejalkan semua aturan ke satu file root. Letakkan aturan global saja di root `AGENTS.md`, lalu taruh `AGENTS.md` lokal di dalam sub-folder terkait.",
            "Dengan pola bertingkat ini, saat agent bekerja di `apps/api`, ia hanya memuat aturan root ditambah aturan backend tanpa terganggu konvensi CSS milik frontend. Konteks tetap bersih, fokus, dan jauh lebih hemat token.",
          ],
          callout: {
            label: "Kesalahan Umum",
            text: "Menambahkan kata-kata emosional seperti 'SANGAT PENTING!!! WAJIB DIPATUHI 1000%!!!' ketika agent melanggar aturan. Alih-alih berteriak dengan huruf kapital, pangkas aturan yang bertabrakan dan pindahkan aturan paling penting ke bagian atas atau bawah file.",
          },
        },
      ],
      quiz: [
        {
          question: "Jika sebuah aturan gaya kode (misalnya spasi 2 karakter atau larangan `any`) bisa dicek otomatis oleh ESLint dan TypeScript strict, di mana aturan itu sebaiknya ditempatkan?",
          options: [
            "Diulang 3 kali dengan huruf kapital di `AGENTS.md`.",
            "Ditegakkan oleh ESLint/Prettier/tsconfig, lalu hapus dari `AGENTS.md` agar slot konteks LLM dipakai untuk aturan desain.",
            "Disimpan di pesan commit saja.",
            "Ditulis ulang setiap kali mengetik prompt baru.",
          ],
          correctIndex: 1,
          explanation:
            "Tooling statis menegakkan aturan deterministik 100% tanpa biaya token dan tanpa risiko lupa, sehingga instruction file tetap padat sinyal.",
        },
        {
          question: "Apa yang terjadi ketika `AGENTS.md` berisi dua aturan lama dan baru yang saling bertentangan?",
          options: [
            "LLM otomatis menghentikan eksekusi dengan error kompilasi.",
            "Model memilih secara probabilistik sehingga perilaku agent menjadi tidak konsisten antar sesi.",
            "Model otomatis menghapus baris yang lebih lama dari Git.",
            "Tidak berpengaruh apa pun pada kualitas output.",
          ],
          correctIndex: 1,
          explanation:
            "Konflik instruksi membuat hasil agent plin-plan karena tidak ada mekanisme compile error; perawatan berkala mencegah aturan lama bertabrakan dengan arsitektur baru.",
        },
      ],
      practiceTask:
        "Ambil `AGENTS.md`, `CLAUDE.md`, atau prompt sistem terpanjang yang biasa kamu pakai. Jalankan prompt Audit Instruction Hygiene di atas, pangkas minimal 30% kalimat yang redundan atau bisa digantikan linter, lalu simpan versi barunya di Git.",
      relatedGlossarySlugs: [
        "instruction-file",
        "agent-skill",
        "context-rot",
      ],
    },
  ],
};
