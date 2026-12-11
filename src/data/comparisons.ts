import type { ComparisonScenario } from "./types";

export const comparisonScenarios: ComparisonScenario[] = [
  {
    id: "kerja-harian",
    label: "Kerja Harian",
    task: "Ubah catatan rapat berantakan jadi email follow-up klien",
    pemula: {
      prompt: `Tolong buatkan email follow-up dari catatan meeting ini biar rapi dan profesional:

[tempel catatan mentah rapat klien]`,
      outputPreview: `Subjek: Tindak Lanjut Rapat Kita Hari Ini

Dengan hormat Ibu Rani,

Terima kasih banyak atas waktu dan diskusi yang sangat produktif hari ini. Menindaklanjuti pertemuan kita, kami berkomitmen untuk segera menyelesaikan seluruh kebutuhan proyek sesuai ekspektasi Anda pada minggu ini.

Kami akan terus berkoordinasi secara intensif agar kolaborasi kita berjalan lancar dan optimal.

Hormat kami,
Tim Anda`,
      verdictLabel: "Kaku & Mengarang Janji",
      annotations: [
        "Nada terlalu kaku seperti surat resmi, tidak cocok dengan gaya komunikasi klien sehari-hari.",
        "Mengarang tenggat 'minggu ini' padahal catatan rapat belum menyepakati jadwal final.",
        "Tidak merinci keputusan konkret maupun daftar tugas siapa mengerjakan apa.",
      ],
    },
    pro: {
      prompt: `<context>
Penerima: [NAMA_KLIEN] (Product Lead klien, komunikasi kita santai-profesional).
Tujuan: Konfirmasi 3 keputusan rapat hari ini dan minta approval desain sebelum [TENGGAT_WIB].
Catatan mentah: [TEMPEL_CATATAN]
</context>

<rules>
- Maksimal 140 kata, bahasa Indonesia natural (tanpa "Dengan hormat" atau basa-basi pembuka).
- Pisahkan menjadi 3 blok: (1) Keputusan final, (2) Action item + PIC, (3) Yang butuh konfirmasi.
- Dilarang menambah tanggal, angka, atau janji di luar catatan mentah. Jika ada poin ambigu, taruh di bagian "Perlu Konfirmasi".
</rules>`,
      outputPreview: `Subjek: Rekap rapat hari ini & approval desain (sebelum Kamis 17.00)

Halo Rani, ini rekap singkat dari obrolan kita tadi:

Keputusan final:
- Halaman checkout pakai alur 2 langkah, bukan 3.
- Metode pembayaran fase 1 fokus ke VA & QRIS dulu.

Action item:
- Tim kami: kirim revisi prototype Figma besok 14.00 WIB.
- Rani: konfirmasi copy syarat refund dari tim legal.

Perlu konfirmasi:
- Mohon approval desain final sebelum Kamis 17.00 WIB supaya sprint Senin bisa langsung jalan.`,
      verdictLabel: "Siap Kirim dalam 15 Detik",
      annotations: [
        "Konteks penerima dan tenggat dikunci sejak awal, jadi nada tulisannya langsung pas.",
        "Struktur 3 blok memaksa keputusan, PIC, dan hal yang belum jelas terpisah rapi.",
        "Aturan anti-halusinasi mencegah model mengarang janji atau tanggal di luar catatan.",
      ],
    },
  },
  {
    id: "coding-debug",
    label: "Coding & Debug",
    task: "Perbaiki bug API checkout Next.js tanpa merusak file lain",
    pemula: {
      prompt: `Error 500 waktu submit form checkout di Next.js, tolong benerin kodenya.`,
      outputPreview: `Saya sudah merapikan alur checkout dan mengubah 4 file:
- src/app/api/checkout/route.ts (menghapus validasi kupon sementara)
- src/lib/pricing.ts (menambahkan try/catch global mengembalikan 0)
- src/components/CheckoutForm.tsx (mengubah state form)
- prisma/schema.prisma (membuat kolom coupon opsional)

Silakan dicoba lagi, seharusnya error 500 sudah hilang.`,
      verdictLabel: "Menebak & Merusak Scope",
      annotations: [
        "Tanpa stack trace, model menebak akar masalah dan menyentuh 4 file yang tidak perlu.",
        "Menyembunyikan bug dengan try/catch yang diam-diam mengembalikan angka 0.",
        "Tidak ada bukti unit test · error memang hilang, tetapi logika diskon bisa rusak diam-diam.",
      ],
    },
    pro: {
      prompt: `<problem>
POST /api/checkout mengembalikan 500 saat field \`couponCode\` kosong ("").
Stack trace: TypeError: Cannot read properties of undefined (reading 'discount') di [LOKASI_FILE_BARIS].
</problem>

<scope>
- Baca dulu [FILE_ROUTE] dan [FILE_PRICING].
- Jangan ubah skema database atau file UI.
</scope>

<workflow>
1. Jelaskan akar masalahnya dalam 2 kalimat.
2. Tulis patch minimal agar \`couponCode\` kosong atau spasi saja ditangani aman.
3. Tambahkan 2 unit test (kupon kosong & kupon tidak valid), lalu jalankan \`npm test\`.
</workflow>`,
      outputPreview: `Akar masalah: \`applyCoupon("")\` memanggil \`coupons.find()\` dengan string kosong lalu langsung membaca \`.discount\` dari hasil \`undefined\`.

Patch minimal (src/lib/pricing.ts):
- Trim \`couponCode\`; jika kosong, kembalikan harga dasar tanpa lookup kupon.
- Jika kode tidak ditemukan, kembalikan error 400 terstruktur \`INVALID_COUPON\`.

Verifikasi (\`npm test\`):
✓ checkout dengan couponCode kosong -> 200 OK
✓ checkout dengan couponCode tidak valid -> 400 INVALID_COUPON
(0 file DB/UI disentuh)`,
      verdictLabel: "Patch Minimal & Terverifikasi",
      annotations: [
        "Stack trace dan lokasi file menghilangkan tebak-tebakan sejak langkah pertama.",
        "Batasan <scope> melarang agent menyentuh skema database maupun komponen UI.",
        "Wajib menambah unit test dan menjalankan `npm test` memastikan bug tidak kembali.",
      ],
    },
  },
  {
    id: "riset-dokumen",
    label: "Riset & Dokumen",
    task: "Audit dokumen SOP refund toko online tanpa halusinasi",
    pemula: {
      prompt: `Ringkas PDF kebijakan refund ini dan kasih saran perbaikannya.`,
      outputPreview: `Ringkasan Kebijakan Refund:
Toko menerima pengembalian barang dalam 7 hari jika produk rusak atau tidak sesuai pesanan. Pelanggan umumnya dapat menghubungi CS melalui WhatsApp dan dana akan diproses dalam 3–5 hari kerja.

Saran perbaikan: sebaiknya tambahkan jaminan uang kembali 30 hari dan chatbot 24 jam agar kepuasan pelanggan meningkat.`,
      verdictLabel: "Campur Fakta & Opini Bebas",
      annotations: [
        "Angka '3–5 hari kerja' tidak jelas apakah benar dari dokumen atau karangan model.",
        "Tidak ada rujukan pasal/bagian sehingga tim CS tidak bisa mengecek ulang ke SOP asli.",
        "Saran generik ('30 hari money-back') mengabaikan konteks margin dan operasional toko.",
      ],
    },
    pro: {
      prompt: `<source>
[TEMPEL_TEKS_DOKUMEN_SOP]
</source>

<task>
Audit dokumen SOP refund di atas untuk [TIM_PENGGUNA].
</task>

<output_format>
1. Tabel aturan utama: Kondisi | Batas Hari | Syarat Bukti | Kutipan Pasal/Bagian.
2. Daftar celah ambiguitas (maksimal 5 poin) yang berisiko membuat admin CS salah mengambil keputusan.
</output_format>

<guardrail>
Gunakan hanya fakta dari <source>. Jika sebuah aturan tidak tertulis di dokumen, tulis eksplisit: "Tidak diatur di dokumen."
</guardrail>`,
      outputPreview: `1. Aturan Utama SOP Refund
| Kondisi | Batas Hari | Syarat Bukti | Rujukan |
| Barang cacat | 3 hari sejak diterima | Video unboxing utuh | Pasal 2.1 |
| Salah kirim varian | 3 hari sejak diterima | Foto resi + produk | Pasal 2.3 |
| Pengembalian dana | Tidak diatur di dokumen | - | - |

2. Celah Ambiguitas untuk Tim CS:
- Durasi transfer dana balik belum ditulis (admin rawan memberi janji berbeda).
- Ongkir retur untuk kasus "salah ukuran oleh pembeli" tidak disebut siapa penanggungnya.`,
      verdictLabel: "Grounded & Bisa Diaudit",
      annotations: [
        "Tag <source> dan guardrail eksplisit memaksa model mengaku jika aturan memang belum tertulis.",
        "Kolom rujukan pasal membuat setiap baris tabel bisa diverifikasi dalam hitungan detik.",
        "Temuan celah langsung menyoroti masalah operasional nyata yang bikin admin CS bingung.",
      ],
    },
  },
];
