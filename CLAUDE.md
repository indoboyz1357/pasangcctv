# Gambaran proyek

Situs Next.js yang dioptimalkan untuk SEO: PasangCCTV (pasangcctv.my.id), jasa pasang CCTV di Jabodetabek. Halaman dirender menjadi HTML statis saat build.

Halaman saat ini:
- Beranda (`/`)
- Paket CCTV (`/paket-cctv/`) dan halaman per seri: `/paket-cctv/loewix-2mp/`, `/paket-cctv/hilook-2mp/`, `/paket-cctv/hilook-5mp/`, `/paket-cctv/hikvision-2mp/`, `/paket-cctv/hikvision-5mp/`
- Area (`/area/`)
- Kontak (`/kontak/`)
- Tentang (`/tentang/`)
- Harga pasang CCTV (`/harga-pasang-cctv/`) dan per jumlah kamera: `/harga-pasang-cctv-2-kamera/`, `/harga-pasang-cctv-4-kamera/`, `/harga-pasang-cctv-8-kamera/`, `/harga-pasang-cctv-16-kamera/`
- Jenis tempat: `/pasang-cctv-rumah/`, `/pasang-cctv-ruko/`, `/pasang-cctv-kantor/`, `/pasang-cctv-gudang/`, `/pasang-cctv-restoran-cafe/`, `/pasang-cctv-perumahan/`, `/pasang-cctv-kos-kosan/`, `/pasang-cctv-sekolah/`, `/pasang-cctv-pabrik/`, `/pasang-cctv-hotel/`, `/pasang-cctv-toko/`, `/pasang-cctv-proyek/`, `/pasang-cctv-parkiran/`, `/pasang-cctv-salon/`, `/pasang-cctv-apartemen/`, `/pasang-cctv-masjid/`
- Layanan tambahan: `/upgrade-cctv-lama/`, `/jasa-setting-cctv-ke-hp/`, `/ganti-hard-disk-cctv/`
- IP camera dengan NVR: `/paket-cctv/loewix-ip-4mp/`, `/paket-cctv/hikvision-ip-2mp/` (data di `IP_SERIES`, terpisah dari `SERIES` analog; isi di `content/ip-pages.ts`)
- Testimoni beranda: `content/testimonials.ts`, hanya dari pelanggan asli. Kosong berarti tidak tampil
- Kamera satuan tanpa DVR: `/paket-cctv-wifi/`, `/cctv-4g-tanpa-wifi/`, `/cctv-untuk-banyak-outlet/`, `/cctv-tenaga-surya/` (isi di `content/wireless-pages.ts`, harga di `WIRELESS_CAMERAS`). Setiap tipe punya halaman sendiri di bawah induknya, misalnya `/paket-cctv-wifi/ezviz-c6n/` dan `/cctv-4g-tanpa-wifi/jaify-m3/` (isi di `content/wireless-products.ts`, permintaan pemilik 2026-12-31). Halaman per merek belum dibuat
- Merek kamera kabel hanya punya halaman seri di bawah `/paket-cctv/` (keputusan pemilik 2027-01-02). Halaman `/cctv-<merek>/` dihapus dan dialihkan lewat `vercel.json`, jangan dibuat lagi
- Informasi: `/garansi-cctv/`, `/cara-pemesanan/`, `/faq/`, `/checklist-survei-cctv/`, `/kebijakan-privasi/` (isi halaman informasi di `content/info-pages.ts`)
- Area sekitar kantor: `/jasa-pasang-cctv-kabupaten-tangerang/`, `-bsd-serpong/`, `-bintaro/`, `-pamulang/`, `-ciputat/` (isi di `content/area-cities-tangerang-raya.ts`)
- Survei lokasi gratis (`/survei-lokasi-gratis/`)
- Layanan: `/jasa-service-cctv/`, `/tambah-kamera-cctv/`, `/pindah-lokasi-cctv/`
- Area per lokasi: `/jasa-pasang-cctv-ciledug/`, `/jasa-pasang-cctv-jakarta-utara/`, `-selatan/`, `-timur/`, `-barat/`, `-pusat/`, `/jasa-pasang-cctv-bogor/`, `-depok/`, `-bekasi/`, `-tangerang/`, `-tangerang-selatan/`
- Blog (`/blog/`): artikel dari `content/blog.ts`

Bahasa: semua teks yang dibaca pengunjung dan semua dokumen di `references/` ditulis dalam Bahasa Indonesia. Nama variabel dan kode memakai bahasa Inggris. Komentar kode memakai Bahasa Indonesia.

---

# Suara dan isi: baca sebelum menulis konten

Sebelum menulis **artikel, halaman layanan, FAQ, atau teks apa pun yang dibaca pelanggan**, baca file di `./references/`:

| File | Isi |
|------|-----|
| `references/voice.md` | Gaya tulis, ritme kalimat, kosakata, format, dan ciri tulisan AI yang harus dihapus |
| `references/humour.md` | Cara brand memakai humor |
| `references/stats.md` | Satu-satunya sumber angka dan fakta: harga, paket, alamat, garansi |
| `references/claims.md` | Klaim yang boleh, dilarang, dan menunggu konfirmasi pemilik |
| `references/stories.md` | Cerita nyata yang disetujui pemilik (saat ini kosong) |
| `references/opinions.md` | Opini tegas yang disetujui pemilik (saat ini kosong) |
| `references/keywords.md` | Peta keyword, keyword sekunder, intent, calon halaman |
| `references/faq-bank.md` | Pertanyaan FAQ yang disetujui beserta sumber jawabannya |
| `references/images.md` | Inventaris gambar, status izin pakai, aturan gambar |
| `references/internal-links.md` | Daftar anchor link internal per halaman |
| `references/page-brief-template.md` | Template brief untuk halaman baru |
| `references/owner-data-needed.md` | Pertanyaan yang hanya bisa dijawab pemilik |

**Aturan konten:**

- Jangan memakai frasa khas tulisan AI (misalnya "solusi terbaik", "terpercaya", "berkualitas tinggi", "di era digital saat ini"), tanda seru, atau emoji
- Mulai dengan jawaban, konteks menyusul
- Pakai angka asli dari `stats.md`, jangan dibulatkan. Jika angkanya tidak ada di `stats.md`, jangan menulis angka
- Harga tidak ditulis manual di halaman. Ambil dari `content/packages.ts`
- Maksimal satu cerita per tulisan (dari `stories.md`, jangan mengarang). Jika file kosong, lewati
- Maksimal satu opini tegas per tulisan (dari `opinions.md`). Jika file kosong, lewati
- Beri tahu pembaca kapan mereka tidak perlu memakai jasa kami. Ini ciri suara yang paling penting
- Fakta yang hanya berlaku untuk paket Loewix tidak boleh ditulis seolah berlaku untuk HiLook dan Hikvision
- Jika ada data yang kurang, tanyakan ke pemilik. Jangan menebak. Catat pertanyaannya di `references/owner-data-needed.md`

Sebelum mengirim tulisan, baca ulang `references/voice.md` bagian "Tells that it's AI-written" dan hapus semua yang cocok.

---

# SEO on-page

Saat membuat atau mengubah **halaman mana pun** (beranda, paket, layanan, area, kontak, artikel), baca `on-page-seo.md` di root. Semua butir yang berlaku untuk jenis halaman itu harus terpenuhi.

Wajib untuk setiap halaman:
- Metadata dibuat lewat `buildMetadata()` di `content/seo.ts` (title, description, canonical, Open Graph, Twitter Card)
- Satu H1 yang memuat keyword utama, sesuai `references/keywords.md`
- Jumlah kata wajib antara **800 sampai 2.000 kata** (diuji otomatis di `seo-check.mjs`)
- Keyword density antara **0,5% sampai 1,5%** (maksimal 2,0%), wajib ada di 100 kata pertama dan penutup
- Schema JSON-LD lewat komponen `JsonLd`, isinya sama dengan teks yang tampil
- Link internal valid (tanpa broken link / 404) dengan anchor yang dicatat di `references/internal-links.md`
- Halaman lokal baru (`/jasa-pasang-cctv-[lokasi]/`): isi `localArea` di `content/seo.ts` supaya otomatis tampil di hub `/area/`. Halaman orphan ditolak oleh `seo-check.mjs`
- Gambar hanya dari `references/images.md` yang berstatus "boleh", dengan `alt`, `width`, dan `height`, ukuran file di bawah 200 KB. Nama file berbahasa Indonesia yang menjelaskan isi, disimpan di `public/images/`, tidak memuat "cctvgo"
- **Tanpa author box personal**: byline dan entitas hanya atas nama "Tim PasangCCTV" (schema Organization)

Tambahan untuk artikel panjang:
- FAQ dengan FAQPage schema (JSON-LD)
- Breadcrumb dan BreadcrumbList schema
- Daftar isi dengan anchor link
- 3 sampai 5 link internal, 2 sampai 3 link eksternal ke sumber otoritatif yang sudah dicek

**Halaman baru:** isi page brief dari `references/page-brief-template.md` dan minta persetujuan pemilik sebelum menulis kode.

**Standar kualitas halaman baru (wajib):** ikuti `references/page-quality-standard.md` langkah demi langkah. Ringkasnya:
1. Tentukan 1 keyword utama, 3 sampai 5 turunan, dan intent. Cek `keywords.md` agar tidak bentrok dengan halaman lain
2. Riset SERP lewat WebSearch/WebFetch (5 sampai 10 hasil teratas, tanpa menyalin). Kalau alatnya tidak ada, minta pemilik menempelkan hasilnya
3. Tulis information gain dari data asli (`stats.md`, `stories.md`, `opinions.md`, foto asli)
4. Kalau ada data yang kurang, kumpulkan semua pertanyaan dalam satu pesan lalu berhenti. Dilarang menebak
5. Brief disetujui, lalu alur gambar, lalu menulis. Sebelum bilang selesai, laporkan hasil tiap poin gerbang kualitas

---

# SEO teknis

Berlaku untuk seluruh situs:
- `app/sitemap.ts`: sitemap otomatis untuk semua rute, tanggal ubah dari `content/seo.ts`
- `app/robots.ts`: mengizinkan semua crawler dan menunjuk ke sitemap
- URL canonical di setiap halaman lewat `buildMetadata()`
- Gambar Open Graph 1200x630 PNG di `/public/og/`, dibuat dengan `node scripts/generate-og.mjs`
- Atribut `width` dan `height` pada gambar untuk mencegah CLS
- HTML semantik (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`)
- Pre-render statis: `output: 'export'` di `next.config.ts`
- Viewport lewat `export const viewport` di `app/layout.tsx`
- Analitik: `components/Analytics.tsx` memuat Google Tag Manager (`GTM_ID` di `content/site.ts`) yang sudah berisi GA4. Jangan memasang tag GA4 terpisah. Event: `klik_whatsapp`, `klik_telepon`, `klik_peta`. Isi form tidak boleh dikirim
- Konten tidak boleh tersembunyi di HTML hasil build. Animasi `ScrollReveal` hanya dipasang di browser
- Favicon (gambar kamera CCTV) dan `apple-touch-icon` sudah ada, dibuat dengan `node scripts/generate-icons.mjs`. Logo nama (`public/logo.png`) dipakai di schema

Target kinerja di URL produksi: LCP di bawah 2,5 detik, CLS di bawah 0,1, INP di bawah 200 ms, Lighthouse SEO, Accessibility, dan Best Practices di atas 90.

Setelah rilis: verifikasi Google Search Console, kirim sitemap, cek status indeks, validasi schema dengan Rich Results Test atau validator.schema.org.

---

# Gambar

Detail lengkap ada di `references/images.md` bagian "Alur gambar dari stok-gambar/".

- Gambar mentah ada di `stok-gambar/` dan arsipnya di `gambar-terpakai/`. Keduanya tidak masuk git
- Katalog ada di `references/katalog-gambar.md`. Saat stok bertambah, tambahkan hanya file baru
- Setiap halaman wajib punya gambar isi di `<main>`: minimal 1 untuk beranda, harga, paket, tentang, kontak, dan area; minimal 4 untuk halaman jenis tempat dan area per kota; minimal 2 untuk artikel. Tabel lengkap di `references/images.md` bagian "Jumlah gambar per halaman", diperiksa otomatis oleh `seo-check.mjs`
- Gambar dipilih dari katalog. Setelah dipakai, file asli dipindahkan ke `gambar-terpakai/`, tidak dihapus. Gambar utama halaman harus baru. Gambar kedua dan seterusnya boleh memakai ulang gambar di `public/images/`
- Kalau tidak ada gambar baru untuk gambar utama, berhenti dan minta tambahan ke pemilik
- Hanya gambar yang tercatat di `references/images.md` yang boleh tampil di halaman

---

# Desain

Premium, modern, elegan. Animasi halus, jarak yang rapi, hierarki visual yang jelas. Tanpa ikon emoji. Tanpa gradasi generik. Satu warna aksen (kuning `#F5C518`), jangan ditambah.

Di halaman paket, semua seri kamera (Loewix, HiLook, Hikvision) memakai komponen `PackageSeriesCard` agar tampilannya sama. Di beranda, semua produk memakai `ProductCard`, dibagi dua bagian: kabel (`WiredShowcase`) dan WiFi/4G (`WirelessShowcase`), sesuai contoh pemilik 2027-01-01. Teks dan gambarnya di `content/product-cards.ts`. Jangan membuat tampilan khusus untuk satu seri.

---

# Aturan pengembangan

**Aturan 1: Baca dulu.** Sebelum tindakan apa pun, baca `CLAUDE.md`.

**Aturan 2: Definisikan sebelum membangun.** Tidak ada kode sebelum spesifikasi disetujui. Untuk halaman baru, spesifikasinya adalah page brief.

**Aturan 3: Lihat sebelum membuat.** Periksa file yang sudah ada sebelum membuat file baru.

**Aturan 4: Uji sebelum menjawab.** Jalankan `npm run build` dan `node scripts/seo-check.mjs` sebelum mengatakan "selesai".

**Aturan inti:** kerjakan persis yang diminta. Tidak kurang, tidak lebih. Jika permintaannya hanya saran, jangan ubah file apa pun.

**Aturan data:** jangan menebak fakta, angka, atau klaim. Kalau tidak ada di `stats.md`, tanyakan ke pemilik.

---

# Tumpukan teknologi

- **Bahasa:** TypeScript
- **Framework:** Next.js 15 (App Router)
- **Rendering:** Static Site Generation lewat `output: 'export'`. Folder `out/` adalah hasil yang di-deploy
- **Gaya:** Tailwind CSS
- **Konten:** File TypeScript datar di `/content/*.ts`. Tanpa database
- **Deploy:** Vercel (hosting statis dari `out/`)

**Batasan SSG, jangan dilanggar:**
- Tidak memakai `cookies()`, `headers()`, atau `searchParams` di server component
- Tidak memakai `fetch(..., { cache: 'no-store' })` atau `export const dynamic = 'force-dynamic'`
- Tidak ada API route saat runtime
- Route dinamis (`[slug]`) wajib memakai `generateStaticParams`
- Semua data diambil saat **build**, bukan saat permintaan

---

# Struktur data konten

| File | Isi |
|------|-----|
| `content/site.ts` | Nama brand, kontak, lokasi, garansi, nama halaman untuk pesan WhatsApp |
| `content/packages.ts` | Semua paket dan harga (turunan dari `stats.md`). Harga diformat otomatis |
| `content/seo.ts` | Title, description, canonical, Open Graph, dan tanggal ubah per halaman |
| `content/faq.ts` | FAQ beranda dan halaman paket (turunan dari `faq-bank.md`) |
| `content/place-pages.ts` | Isi halaman restoran, perumahan, kos, sekolah, pabrik, dan hotel, memakai kerangka `AreaCityPage.tsx` |
| `content/area-cities.ts`, `content/area-cities-bodetabek.ts` | Isi halaman kota Jakarta dan Bodetabek, ditampilkan oleh `components/AreaCityPage.tsx`. Tiap kota wajib punya bahasan sendiri |

Urutan saat harga atau fakta berubah: ubah `references/stats.md`, lalu `content/*.ts`, lalu build ulang dan jalankan pemeriksa SEO. Jangan menulis harga langsung di `page.tsx` atau `layout.tsx`.

---

# Menjalankan proyek

1. `npm install`
2. `npm run dev` membuka `http://localhost:3000`
3. Untuk rilis: `npm run build`, lalu folder `out/` adalah situs yang di-deploy
4. `node scripts/seo-check.mjs` memeriksa hasil build (title, meta description, canonical, H1, JSON-LD, gambar, sitemap, robots)
5. `node scripts/generate-og.mjs` membuat ulang gambar OG di `public/og/`
6. `node scripts/generate-icons.mjs` membuat ulang logo (`public/logo.*`) dan favicon (`app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`)

Catatan: jika `npm run build` gagal dengan error `ENOTEMPTY` di `.next`, atau macet lama di tahap "Linting and checking validity of types", hentikan semua proses `node` (termasuk `npm run dev`), hapus folder `.next`, lalu build ulang.

---

# Aturan organisasi

- Satu komponen satu file
- Komponen bersama ada di `/components/`
- Konten khusus halaman ada di `/content/*.ts`
- Skrip bantu ada di `/scripts/`
- Jangan membuat folder tingkat atas baru tanpa bertanya

---

# Pengujian

Sebelum menandai tugas selesai:
- `npm run build` selesai tanpa error
- Setiap rute berstatus `○ (Static)` di log build
- `node scripts/seo-check.mjs` lolos
- **Cek view-source:** HTML berisi konten yang dirender dan JSON-LD
- **Cek suara** (untuk perubahan konten): baca ulang `references/voice.md` bagian "Tells that it's AI-written" dan hapus semua yang cocok
- **Cek klaim:** tidak ada klaim terlarang di `references/claims.md`, dan tidak ada angka di luar `stats.md`

Jangan pernah bilang "selesai" jika build gagal, ada error di konsol, suaranya terdengar seperti AI, atau fiturnya belum diuji di browser.

---

# Lingkup

Bangun hanya yang diminta. Jika ada yang tidak jelas, tanyakan sebelum mulai.
