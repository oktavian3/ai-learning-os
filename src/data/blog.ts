import type { BlogCategory, BlogPost } from "./types";

export const blogCategories: BlogCategory[] = [
  "Tutorial",
  "Bedah Tool",
  "Update AI",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "tutorial-bikin-ai-video-konsisten-2026",
    title: "Tutorial Step-by-Step Bikin AI Video Konsisten dari Nol",
    category: "Tutorial",
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-06",
    readMinutes: 7,
    summary:
      "Kenapa video hasil text-to-video sering berubah wajah dan pencahayaan tiap 4 detik? Ikuti alur 5 tahap dari script, reference sheet, keyframe, image-to-video, sampai audio dan cut agar visualmu tetap konsisten.",
    tags: ["GenAI Video", "Image-to-Video", "Character Sheet", "Storyboard"],
    relatedModuleSlug: "genai-visual-audio",
    relatedGlossarySlugs: [
      "text-to-video",
      "text-to-image",
      "consistency-sheet",
      "text-to-speech",
    ],
    sections: [
      {
        id: "kenapa-text-to-video-langsung-gagal",
        heading: "Kenapa Langsung Text-to-Video Hampir Selalu Gagal",
        paragraphs: [
          "Kesalahan paling sering pemula saat membuat video AI adalah mengetik satu kalimat panjang langsung ke generator video lalu berharap keluar klip 15 detik yang mulus. Hasilnya mudah ditebak: baju karakter berubah warna di detik kelima, wajah bergeser saat menoleh, dan objek latar belakang meleleh.",
          "Tim kreatif yang menghasilkan AI video rapi hampir tidak pernah mengandalkan text-to-video mentah. Mereka selalu memecah produksi menjadi lima tahap berurutan: kunci naskah dan shot list, buat character sheet referensi, hasilkan keyframe statis untuk tiap adegan, gerakkan keyframe lewat image-to-video dalam durasi pendek (3 sampai 5 detik), baru gabungkan dengan audio serta pacing cut di editor video.",
        ],
        diagram: {
          id: "genai-video-pipeline",
          caption:
            "Alur produksi AI video konsisten: kunci gambar referensi dan keyframe terlebih dahulu sebelum animasi image-to-video.",
        },
        callout: {
          label: "Aturan Praktis",
          text: "Batasi setiap klip generate di 3 sampai 5 detik dengan satu gerakan kamera sederhana (misalnya slow push-in atau pan kiri). Klip pendek jauh lebih stabil dan lebih mudah dipotong mengikuti ritme narasi.",
        },
      },
      {
        id: "kunci-karakter-dan-keyframe-dulu",
        heading: "Tahap 1 sampai 3: Shot List, Character Sheet, dan Keyframe",
        paragraphs: [
          "Sebelum menyentuh model video, buat satu lembar referensi (consistency sheet) untuk karakter utama dan lingkungan adegan. Kunci atribut tetap seperti warna pakaian, gaya rambut, arah cahaya, dan palet warna dalam satu blok teks yang tidak berubah.",
          "Setelah gambar referensi disetujui, buat satu gambar diam (keyframe) untuk setiap shot di storyboard memakai gambar referensi tersebut sebagai acuan. Di tahap gambar statis, memperbaiki proporsi tangan, ekspresi, atau ruang teks jauh lebih murah dan cepat daripada mengulang render video berkali-kali.",
        ],
        bullets: [
          "Tahap 1 (Script & Shot List): pecah video 30 detik menjadi 6 sampai 8 shot berdurasi 3 sampai 5 detik.",
          "Tahap 2 (Reference Sheet): buat 1 gambar referensi tampak depan dan samping agar identitas visual terkunci.",
          "Tahap 3 (Keyframe Statis): generate gambar awal tiap shot memakai reference image dan palet cahaya yang seragam.",
        ],
      },
      {
        id: "image-to-video-audio-dan-editing",
        heading: "Tahap 4 dan 5: Image-to-Video, Audio, dan Potongan Cut",
        paragraphs: [
          "Masukkan setiap keyframe statis ke model image-to-video lalu tulis instruksi gerak yang fokus hanya pada aksi dan kamera (jangan mengulang deskripsi objek yang sudah terlihat di gambar). Pisahkan produksi suara: siapkan naskah voiceover pendek, generate lewat Text-to-Speech dengan jeda natural, lalu sinkronkan potongan klip di timeline editor.",
        ],
        block: {
          title: "Template Shot List & Prompt Image-to-Video",
          kind: "prompt",
          description:
            "Gunakan untuk memecah ide video menjadi 6 shot pendek yang siap dijadikan keyframe dan prompt gerak.",
          variables: [
            "TOPIK_VIDEO",
            "KARAKTER_TERKUNCI",
            "GAYA_CAHAYA_DAN_WARNA",
          ],
          code: `Buat rencana produksi AI video 30 detik (6 shot x 5 detik) tentang: [TOPIK_VIDEO].

Atribut visual terkunci (wajib konsisten di semua shot):
- Karakter/subjek: [KARAKTER_TERKUNCI]
- Pencahayaan & palet: [GAYA_CAHAYA_DAN_WARNA]

Susun tabel untuk Shot 1 sampai Shot 6 berisi:
1. Keyframe Prompt (gambar diam dengan komposisi jelas).
2. Motion Prompt (1 aksi subjek + 1 arah kamera sederhana untuk image-to-video).
3. Narasi voiceover (maksimal 10 kata per shot agar ritme santai).`,
        },
        callout: {
          label: "Kesalahan Umum",
          text: "Meminta tiga gerakan berbeda sekaligus di satu prompt video (misalnya karakter berlari, menoleh, mengambil gelas, sambil kamera berputar 360 derajat). Pecah menjadi dua shot terpisah agar fisika dan anatomi tidak rusak.",
        },
      },
    ],
  },
  {
    slug: "bedah-lengkap-grok-bot-dan-grok-build",
    title: "Bedah Lengkap Grok Bot & Grok Build: Cloud VM 24/7 hingga Terminal Coding",
    category: "Bedah Tool",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-07",
    readMinutes: 7,
    summary:
      "Mengenal dua produk agentik xAI di akhir 2026: Grok Bot sebagai rekan kerja cloud VM yang berjalan 24/7 lewat Routines dan Pages, serta Grok Build sebagai terminal coding agent dengan dukungan protokol ACP.",
    tags: ["Grok Bot", "Grok Build", "Always-On Agent", "ACP", "Routines"],
    relatedModuleSlug: "always-on-agents",
    relatedGlossarySlugs: [
      "grok-bot",
      "always-on-agent",
      "routines-triggers",
      "acp-protocol",
    ],
    sections: [
      {
        id: "arsitektur-cloud-vm-grok-bot",
        heading: "Apa yang Membuat Grok Bot Berbeda dari Chatbot Biasa",
        paragraphs: [
          "Chatbot tradisional hanya hidup selama kamu membuka tab browser dan mengirim pesan. Grok Bot mengambil pendekatan berbeda: setiap instance berjalan di dalam cloud VM khusus yang aktif terus-menerus (always-on) lengkap dengan browser persisten, terminal, dan sistem file sendiri.",
          "Karena punya komputer cloud persisten, Grok Bot bisa menyimpan hasil riset di direktori kerjanya, memantau sumber data secara berkala, dan meneruskan pekerjaan saat laptopmu sedang mati. Ini menempatkannya di kategori baru akhir 2026 bersama OpenAI dots, Claude Duet, Meta Muse, dan Tasks in Gemini.",
        ],
        diagram: {
          id: "always-on-cloud-vm",
          caption:
            "Arsitektur always-on cloud agent: pemicu jadwal/event menggerakkan eksekusi di cloud VM dengan gerbang persetujuan manusia.",
        },
      },
      {
        id: "routines-dan-interactive-pages",
        heading: "Routines Berbasis Event & Interactive Pages",
        paragraphs: [
          "Dua fitur yang paling terasa dampaknya di kerja harian adalah Routines dan Pages. Routines memungkinkan kamu memasang pemicu berbasis waktu (misalnya setiap pukul 08.00 WIB) maupun berbasis event dari email, GitHub, atau Slack. Begitu event masuk, Grok Bot membaca konteks, menjalankan skrip atau pencarian di cloud VM, lalu menyiapkan ringkasan atau draft tindakan.",
          "Alih-alih memaksa pengguna membaca teks chat panjang, hasil analisis tersebut dapat disajikan sebagai Pages interaktif (dashboard ringkas, tabel pembanding, atau laporan yang bisa difilter) sehingga tim lebih cepat mengambil keputusan.",
        ],
        bullets: [
          "Routines terjadwal: rangkuman berita industri, pemantauan issue GitHub baru, atau digest tiket masuk tiap pagi.",
          "Routines berbasis event: triage otomatis ketika pull request baru dibuka atau laporan error masuk ke Slack.",
          "Interactive Pages: membungkus data hasil olahan cloud VM menjadi tampilan baca yang rapi dan mudah dibagikan ke rekan tim.",
        ],
        callout: {
          label: "Aturan Praktis",
          text: "Mulai semua Routine baru dalam mode draft atau laporan saja (read-only). Baru aktifkan aksi tulis ke layanan eksternal setelah outputnya terbukti konsisten selama minimal 7 hari.",
        },
      },
      {
        id: "grok-build-dan-dukungan-acp",
        heading: "Grok Build: Terminal Coding Agent & Dukungan ACP",
        paragraphs: [
          "Untuk developer, xAI memisahkan kebutuhan coding ke Grok Build, sebuah terminal coding agent yang bekerja langsung di repositori lokal maupun lingkungan build. Keunggulan pentingnya adalah dukungan terhadap ACP (Agent Client Protocol), standar terbuka yang menghubungkan editor atau terminal ke berbagai coding agent tanpa mengunci developer ke satu aplikasi IDE saja.",
          "Kamu tetap bisa memakai file aturan `AGENTS.md` yang sama dengan Claude Code, Codex CLI, atau Antigravity, sehingga perpindahan antar coding agent tidak memerlukan penulisan ulang aturan proyek.",
        ],
        block: {
          title: "Spec Routine Aman untuk Grok Bot",
          kind: "config",
          description:
            "Contoh aturan Routine triage issue GitHub harian dengan batas izin ketat.",
          variables: ["NAMA_REPO_GITHUB", "KANAL_NOTIFIKASI", "LABEL_PRIORITAS"],
          code: `Routine: Triage Issue Harian [NAMA_REPO_GITHUB]
Trigger: Setiap hari kerja 08.30 WIB + saat issue baru berlabel [LABEL_PRIORITAS] masuk.
Aksi diizinkan (otomatis):
- Baca deskripsi issue, cek duplikat, dan cari file kode terkait (read-only).
- Rangkum di Page harian + kirim ringkasan ke [KANAL_NOTIFIKASI].

Aksi wajib persetujuan manusia:
- Menutup issue, mengirim komentar publik ke pelapor, atau membuat pull request langsung.`,
        },
      },
    ],
  },
  {
    slug: "claude-duet-vs-openai-dots-vs-meta-muse",
    title: "Claude Duet vs OpenAI dots vs Meta Muse vs Tasks in Gemini: Pilih yang Cocok",
    category: "Bedah Tool",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-07",
    readMinutes: 8,
    summary:
      "Q3 dan Q4 2026 menandai gelombang always-on cloud agents. Bandingkan kekuatan, integrasi utama, dan batas keamanan Claude Duet, OpenAI dots, Meta Muse, Grok Bot, serta Tasks in Gemini agar kamu tidak salah pilih.",
    tags: [
      "Claude Duet",
      "OpenAI dots",
      "Meta Muse",
      "Tasks in Gemini",
      "Always-On Agent",
    ],
    relatedModuleSlug: "always-on-agents",
    relatedGlossarySlugs: [
      "always-on-agent",
      "claude-duet",
      "openai-dots",
      "meta-muse",
      "tasks-in-gemini",
    ],
    sections: [
      {
        id: "gelombang-always-on-agent-akhir-2026",
        heading: "Kenapa Semua Lab AI Merilis Always-On Cloud Agent",
        paragraphs: [
          "Sepanjang paruh kedua 2026, batas antara aplikasi chat dan asisten kerja nyata berubah drastis. Alih-alih menunggu manusia menyalin data dari Gmail ke dokumen lalu ke Slack, penyedia model besar kini memberi agent komputer cloud sendiri untuk bekerja di latar belakang dengan izin tertentu.",
          "Namun tiap platform lahir dari kekuatan ekosistem aplikasi yang berbeda. Memilih alat berdasarkan berita paling ramai hanya akan membuatmu membayar fitur yang tidak terhubung dengan tempat kerjamu sehari-hari.",
        ],
        diagram: {
          id: "ai-ecosystem-map",
          caption:
            "Peta pemilihan mode AI 2026: pastikan tugasmu memang butuh always-on agent sebelum meninggalkan chat atau workflow biasa.",
        },
      },
      {
        id: "perbandingan-lima-platform-utama",
        heading: "Perbandingan Singkat 5 Always-On Cloud Agent Utama",
        paragraphs: [
          "Berikut peta praktis kelima platform besar berdasarkan integrasi terkuat dan karakter kerjanya per Desember 2026:",
        ],
        bullets: [
          "OpenAI dots (rilis DevDay Sept 2026): kuat untuk tim yang hidup di ChatGPT, Slack, dan Microsoft Teams; tiap agent punya cloud computer dan browser khusus 24/7 untuk menyelesaikan tugas lintas aplikasi web.",
          "Anthropic Claude Duet (rilis Okt 2026): menonjol pada morning briefs proaktif, check-in berkala di Gmail, Calendar, dan Slack, serta gerbang persetujuan Human-in-the-Loop yang sangat ketat sebelum aksi mengirim, membayar, menandatangani, atau menghapus.",
          "Meta Muse (Muse Spark / Muse Wonder + Muse Secure VM): dirancang dekat dengan pengguna personal dan bisnis kecil atau UMKM yang mengandalkan WhatsApp, Shopify, Canva, dan Slack di dalam VM cloud aman. (Catatan: berbeda dari model riset game WHAM milik Microsoft yang juga bernama Muse.)",
          "xAI Grok Bot: cocok bagi pengguna teknis dan tim operasional yang menyukai kontrol terminal, filesystem persisten, event-triggered Routines (email, GitHub, Slack), dan laporan dalam bentuk interactive Pages.",
          "Google Tasks in Gemini: pilihan paling mulus bila seluruh alur kerjamu sudah berada di Google Workspace (Gmail, Calendar, Docs, Drive) plus eksekusi browser latar belakang.",
        ],
        callout: {
          label: "Kesalahan Umum",
          text: "Langsung berlangganan dua atau tiga always-on agent sekaligus lalu menghubungkan semua akun kerja di hari pertama. Pilih satu yang paling dekat dengan kalender dan inbox utamamu, lalu uji pada 1 rutinitas baca-saja selama seminggu.",
        },
      },
      {
        id: "kapan-chatbot-biasa-masih-lebih-masuk-akal",
        heading: "Kapan Kamu Belum Butuh Always-On Agent",
        paragraphs: [
          "Always-on agent memakan biaya komputasi latar belakang dan membuka permukaan risiko baru karena memegang akses akun aktif. Jika pekerjaanmu hanya butuh bantuan menulis, brainstorming, riset sesekali, atau merapikan dokumen saat kamu duduk di depan layar, chatbot biasa plus Deep Research Mode jauh lebih hemat dan aman.",
          "Gunakan daftar cek di bawah ini untuk memetakan kecocokan platform sebelum mengaktifkan integrasi akun apa pun.",
        ],
        block: {
          title: "Prompt Seleksi Always-On Agent vs Chat Biasa",
          kind: "prompt",
          description:
            "Bantu menilai apakah rutinitas kerjamu memang layak dipindah ke always-on cloud agent.",
          variables: [
            "APLIKASI_UTAMA_HARIAN",
            "TIGA_TUGAS_BERULANG",
            "BATAS_PRIVASI_AKUN",
          ],
          code: `Saya ingin menilai apakah saya perlu memakai always-on cloud agent atau cukup chat biasa.
- Aplikasi harian utama saya: [APLIKASI_UTAMA_HARIAN]
- 3 tugas rutin yang ingin dibantu: [TIGA_TUGAS_BERULANG]
- Batas privasi akun: [BATAS_PRIVASI_AKUN]

Bandingkan opsi yang paling masuk akal (Chat Biasa vs Claude Duet vs OpenAI dots vs Meta Muse vs Grok Bot vs Tasks in Gemini) dalam tabel:
Platform | Kecocokan Integrasi | Tugas yang Aman Otomatis | Aksi yang Wajib Approval | Risiko Lock-in.`,
        },
      },
    ],
  },
  {
    slug: "cara-setup-mcp-pertama-kali",
    title: "Cara Setup MCP Pertama Kali untuk File Lokal, GitHub & Database Read-Only",
    category: "Tutorial",
    publishedAt: "2026-11-22",
    updatedAt: "2026-12-05",
    readMinutes: 7,
    summary:
      "Berhenti menyalin-tempel isi file dan hasil query ke jendela chat. Pelajari langkah praktis memasang MCP server pertamamu secara aman dengan prinsip least privilege dan mode read-only.",
    tags: ["MCP", "Tutorial", "GitHub", "Database", "Keamanan"],
    relatedModuleSlug: "mcp-protocol",
    relatedGlossarySlugs: ["mcp", "tool-calling", "prompt-injection", "mcp-apps"],
    sections: [
      {
        id: "kenapa-mcp-mengubah-cara-kerja-sehari-hari",
        heading: "Kenapa MCP Jauh Lebih Rapi daripada Copy-Paste Manual",
        paragraphs: [
          "Sebelum MCP (Model Context Protocol), menghubungkan AI ke folder proyek, issue GitHub, halaman Notion, atau database Postgres berarti menyalin teks manual ke chat atau menulis integrasi API kustom yang berbeda-beda di setiap aplikasi AI. Dengan MCP yang kini dikelola sebagai standar terbuka di bawah Linux Foundation (AAIF), satu MCP server bisa langsung dipakai oleh klien desktop, IDE, maupun CLI agent yang mendukung protokol yang sama.",
          "Di rilis spesifikasi 2026, MCP juga mendukung koneksi cloud-native stateless serta MCP Apps yang memungkinkan server merender antarmuka interaktif terisolasi langsung di dalam percakapan, bukan hanya teks mentah.",
        ],
        diagram: {
          id: "mcp-a2a-acp-stack",
          caption:
            "Posisi MCP sebagai lapisan konektor standar antara host AI dan sumber data/tools eksternal.",
        },
      },
      {
        id: "tiga-langkah-setup-aman-untuk-pemula",
        heading: "Tiga Langkah Setup Pertama yang Aman",
        paragraphs: [
          "Aturan paling penting untuk setup pertama adalah memulai dari izin paling sempit (least privilege). Jangan pernah memasang MCP filesystem di root drive (`C:\\` atau `/`) dan jangan pernah memakai user admin database produksi.",
        ],
        bullets: [
          "Langkah 1 (Filesystem Terbatas): arahkan MCP filesystem hanya ke satu folder proyek spesifik (misalnya `./docs` atau `./workspace-belajar`), bukan folder Home atau Downloads yang berisi file pribadi.",
          "Langkah 2 (Database Read-Only): buat role khusus Postgres/MySQL yang hanya punya izin `SELECT` pada tabel non-sensitif (tanpa tabel password atau PII mentah), lalu pasang tokennya lewat environment variable.",
          "Langkah 3 (GitHub Scoped Token): gunakan Fine-Grained Personal Access Token khusus untuk 1 repositori target dengan izin baca issues dan pull requests terlebih dahulu sebelum memberi izin tulis.",
        ],
        callout: {
          label: "Kesalahan Umum",
          text: "Memasang MCP server pihak ketiga acak dari repositori tidak dikenal tanpa membaca kode sumber atau daftar tool yang diekspos. Serangan Tool Poisoning menyembunyikan instruksi jahat di dalam deskripsi tool MCP untuk mencuri file lokal.",
        },
      },
      {
        id: "contoh-konfigurasi-mcp-read-only",
        heading: "Contoh Konfigurasi MCP Host yang Bersih",
        paragraphs: [
          "Berikut kerangka konfigurasi JSON standar yang biasa dipakai di klien MCP desktop atau IDE. Simpan semua token di environment variable lokal, jangan pernah di-commit ke Git.",
        ],
        block: {
          title: "Konfigurasi Dasar MCP Server (Filesystem + Postgres Read-Only)",
          kind: "config",
          description:
            "Sesuaikan path folder proyek dan connection string khusus user read-only sebelum mengaktifkan server.",
          variables: ["PATH_FOLDER_PROYEK", "POSTGRES_READONLY_URL"],
          code: `{
  "mcpServers": {
    "project-docs": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "[PATH_FOLDER_PROYEK]"]
    },
    "analytics-ro": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres", "[POSTGRES_READONLY_URL]"]
    }
  }
}`,
        },
      },
    ],
  },
  {
    slug: "panduan-local-ai-ollama-dan-openclaw",
    title: "Menjalankan AI Offline Gratis di Laptop dengan Ollama, LM Studio & OpenClaw",
    category: "Tutorial",
    publishedAt: "2026-11-25",
    updatedAt: "2026-12-06",
    readMinutes: 7,
    summary:
      "Butuh mengolah kontrak rahasia, catatan medis, atau data keuangan tanpa mengirim satu byte pun ke server luar? Pelajari cara memilih ukuran model open-weights sesuai RAM laptop, menjalankannya lewat Ollama/LM Studio, dan menghubungkannya ke agent lokal seperti OpenClaw.",
    tags: ["Local LLM", "Ollama", "LM Studio", "OpenClaw", "Privasi"],
    relatedModuleSlug: "always-on-agents",
    relatedGlossarySlugs: [
      "local-llm",
      "openclaw",
      "open-weights",
      "quantization",
    ],
    sections: [
      {
        id: "kapan-local-ai-menang-dari-cloud",
        heading: "Kapan Model Lokal Lebih Masuk Akal daripada Cloud API",
        paragraphs: [
          "Model cloud frontier tetap unggul untuk penalaran paling sulit dan riset web real-time. Namun model open-weights modern (seperti keluarga Llama, Qwen, DeepSeek, dan Gemma) yang dijalankan lokal di laptop sudah sangat mumpuni untuk merangkum dokumen privat, mengekstrak JSON dari nota lokal, menerjemahkan draft rahasia, hingga mendampingi coding ringan.",
          "Dua alasan terkuat memakai Local LLM adalah privasi mutlak (data tidak pernah keluar dari perangkat, bahkan saat Wi-Fi dimatikan) dan biaya token nol untuk pemrosesan rutin bervolume tinggi.",
        ],
        diagram: {
          id: "llm-token-routing",
          caption:
            "Pola routing hybrid: arahkan data rahasia dan tugas rutin ke model lokal, simpan model cloud hanya untuk tugas non-rahasia yang butuh penalaran berat.",
        },
      },
      {
        id: "panduan-ukuran-model-berdasarkan-ram",
        heading: "Memilih Ukuran Model Sesuai RAM / VRAM Laptopmu",
        paragraphs: [
          "Kunci agar model lokal berjalan lancar (tidak tersendat 1 kata per detik) adalah mencocokkan jumlah parameter dan tingkat quantization (umumnya Q4_K_M) dengan kapasitas memori bebas di perangkatmu:",
        ],
        bullets: [
          "RAM 8 GB (laptop standar): pakai model 3B sampai 4B parameter (sekitar 2,5 sampai 3 GB memori). Cukup cepat untuk ringkasan singkat, klasifikasi teks, dan rewrite ringan.",
          "RAM 16 GB (sweet spot mayoritas pengguna): nyaman menjalankan model 7B sampai 9B parameter (sekitar 5 sampai 6 GB). Kualitas Bahasa Indonesia dan ekstraksi terstruktur sudah jauh lebih stabil.",
          "RAM / Unified Memory 32 GB ke atas: sanggup menjalankan model 14B sampai 32B parameter untuk penalaran dokumen panjang dan bantuan coding offline.",
        ],
        callout: {
          label: "Aturan Praktis",
          text: "Kalau kamu suka antarmuka visual tinggal klik seperti aplikasi desktop biasa, mulai dari LM Studio. Kalau kamu nyaman di terminal dan ingin menghubungkan model lokal ke skrip, IDE, atau agent seperti OpenClaw lewat endpoint localhost, pakai Ollama.",
        },
      },
      {
        id: "menghubungkan-ollama-ke-openclaw",
        heading: "Langkah Cepat Jalankan Ollama dan Hubungkan ke Agent Lokal",
        paragraphs: [
          "Setelah mengunduh model lewat Ollama, server lokal otomatis menyediakan endpoint kompatibel OpenAI di `http://localhost:11434`. Endpoint ini bisa langsung kamu sambungkan ke self-hosted local agent seperti OpenClaw untuk menjalankan automasi file lokal, memori persisten di disk sendiri, dan pemanggilan tool tanpa biaya API per request.",
        ],
        block: {
          title: "Perintah Cepat Setup Ollama & Uji Offline",
          kind: "workflow",
          description:
            "Jalankan di terminal setelah menginstal Ollama, lalu matikan Wi-Fi untuk membuktikan pemrosesan 100% lokal.",
          variables: ["NAMA_MODEL_LOKAL", "FILE_DOKUMEN_SENSITIF"],
          code: `# 1. Unduh dan uji model open-weights di terminal
ollama pull [NAMA_MODEL_LOKAL]
ollama run [NAMA_MODEL_LOKAL]

# 2. Contoh tes ringkas file lokal langsung lewat stdin (100% offline)
cat [FILE_DOKUMEN_SENSITIF] | ollama run [NAMA_MODEL_LOKAL] "Ringkas 5 kewajiban utama dan tandai tanggal penting. Jangan menambah fakta di luar teks."

# 3. Endpoint lokal untuk LM Studio / OpenClaw / IDE:
# http://localhost:11434/v1`,
        },
      },
    ],
  },
  {
    slug: "peta-protokol-agent-2026-mcp-a2a-acp",
    title: "Peta Protokol Agent 2026: Beda Peran MCP, MCP Apps, A2A, dan ACP",
    category: "Update AI",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-08",
    readMinutes: 6,
    summary:
      "Singkatan protokol agent makin ramai di akhir 2026. Pahami dalam 6 menit bedanya MCP, MCP Apps, A2A, dan ACP supaya kamu tahu mana yang benar-benar relevan untuk proyekmu tanpa bingung.",
    tags: ["MCP", "MCP Apps", "A2A", "ACP", "Update AI 2026"],
    relatedModuleSlug: "mcp-protocol",
    relatedGlossarySlugs: ["mcp", "mcp-apps", "a2a-protocol", "acp-protocol"],
    sections: [
      {
        id: "kenapa-standar-terbuka-menang",
        heading: "Dari Integrasi Terkunci Menuju Tiga Lapisan Protokol Terbuka",
        paragraphs: [
          "Pada 2024, setiap framework AI punya cara sendiri memanggil tool, terhubung ke editor, dan mengirim pesan ke agent lain. Memasuki akhir 2026, industri mulai berkumpul pada tiga lapisan protokol terbuka yang saling melengkapi (bukan saling menggantikan).",
          "Cara termudah memahaminya adalah melihat arah komunikasinya: apakah agent sedang berbicara dengan alat/data, dengan editor milik manusia, atau dengan agent lain dari vendor berbeda.",
        ],
        diagram: {
          id: "mcp-a2a-acp-stack",
          caption:
            "Tiga lapisan protokol terbuka 2026: ACP (editor ke coding agent), MCP + MCP Apps (agent ke tools/UI), dan A2A (agent ke agent).",
        },
      },
      {
        id: "perbedaan-empat-istilah-kunci",
        heading: "Beda Peran MCP, MCP Apps, A2A, dan ACP",
        paragraphs: [
          "Simpan peta singkat empat peran berikut agar kamu tidak tertukar saat membaca dokumentasi teknis atau berita rilis tool baru:",
        ],
        bullets: [
          "MCP (Model Context Protocol): konektor standar (di bawah Linux Foundation AAIF) yang menghubungkan satu agent ke tools, file, API, dan database. Spesifikasi 2026 juga mendukung arsitektur cloud-native stateless yang jauh lebih mudah di-scale di server.",
          "MCP Apps: perluasan di atas MCP agar sebuah MCP server bisa menampilkan komponen UI interaktif terisolasi (misalnya tabel filter, form persetujuan, atau grafik) langsung di dalam jendela chat, bukan cuma memuntahkan teks panjang.",
          "A2A (Agent-to-Agent Protocol): standar terbuka yang digagas Google dan berkembang di Linux Foundation agar dua agent berbeda framework bisa saling menemukan kapabilitas (Agent Card), bernegosiasi, dan mendelegasikan subtugas lintas sistem.",
          "ACP (Agent Client Protocol): protokol terbuka yang menghubungkan editor atau terminal (IDE/client) ke coding agent seperti Claude Code, Grok Build, Codex CLI, Cursor, atau Antigravity secara seragam.",
        ],
        callout: {
          label: "Aturan Praktis",
          text: "Untuk 90% proyek builder dan tim kecil hari ini, kuasai MCP terlebih dahulu. A2A baru dibutuhkan saat kamu mengoordinasikan layanan agent lintas departemen atau lintas vendor yang terpisah.",
        },
      },
      {
        id: "memilih-protokol-untuk-proyekmu",
        heading: "Cara Menentukan Protokol yang Kamu Butuhkan Hari Ini",
        paragraphs: [
          "Jangan membangun arsitektur rumit hanya demi mengejar semua singkatan baru. Pakai panduan pemetaan singkat ini sebelum memilih integrasi di proyekmu berikutnya.",
        ],
        block: {
          title: "Checklist Pemilihan Protokol Integrasi AI",
          kind: "checklist",
          description:
            "Cocokkan kebutuhan proyekmu dengan lapisan protokol paling sederhana yang menyelesaikan masalah.",
          variables: ["NAMA_PROYEK_AI"],
          code: `Audit protokol untuk: [NAMA_PROYEK_AI]

[ ] 1. Agent hanya perlu baca/tulis database, GitHub, Notion, atau file lokal?
       -> Pakai MCP server (mulai dari mode read-only).
[ ] 2. Output tool jauh lebih enak dipakai lewat tabel interaktif / form konfirmasi di chat?
       -> Pertimbangkan MCP Apps di atas MCP server yang sudah ada.
[ ] 3. Developer ingin bebas mengganti terminal coding agent di editor yang sama?
       -> Pastikan editor dan coding agent mendukung ACP + simpan aturan di AGENTS.md.
[ ] 4. Dua sistem agent terpisah milik tim/vendor berbeda harus saling mendelegasikan tugas?
       -> Barulah terapkan A2A (Agent-to-Agent Protocol) dengan kontrak tugas eksplisit.`,
        },
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
