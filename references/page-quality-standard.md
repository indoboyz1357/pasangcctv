# Standar kualitas halaman

Alur wajib untuk setiap halaman baru (layanan, area, artikel, atau jenis lain). Tujuannya agar tiap halaman punya peluang masuk halaman 1 Google untuk keyword utamanya. Langkah dikerjakan berurutan. Langkah berikutnya tidak boleh dimulai sebelum langkah sebelumnya selesai.

Dokumen ini melengkapi `CLAUDE.md`, `on-page-seo.md`, dan `page-brief-template.md`. Kalau ada aturan yang bertentangan, ikuti yang lebih ketat.

---

## Langkah 1. Keyword dan intent

- Tentukan **1 keyword utama** dan **3 sampai 5 keyword turunan**.
- Tentukan intent pencari: informasi, membandingkan, mencari jasa, atau siap pesan.
- Cek `references/keywords.md`:
  - Keyword utama belum dipakai halaman lain.
  - Keyword turunan tidak sama dengan keyword utama halaman lain.
  - Intent tidak tumpang tindih dengan halaman yang sudah ada. Dua halaman dengan intent sama untuk topik yang sama akan saling bersaing di Google (kanibalisasi).
- Kalau ada bentrok, jangan lanjut. Laporkan ke pemilik beserta pilihannya: ganti keyword, gabungkan ke halaman lama, atau ubah sudut pandang halaman.
- Tambahkan baris halaman baru di `keywords.md` setelah brief disetujui.

## Langkah 2. Riset SERP

Pertama, cek apakah alat `WebSearch` atau `WebFetch` tersedia di sesi ini.

**Kalau tersedia:** cari keyword utama dan analisis 5 sampai 10 hasil teratas Google. Catat:
- Topik yang dibahas hampir semua hasil (wajib ada di halaman kita juga).
- Struktur H2 yang umum dipakai.
- Pertanyaan di "People also ask" (PAA).
- Jenis halaman yang menang: halaman jasa, artikel, daftar harga, atau marketplace. Ini tanda intent yang dipilih Google.
- Celah: topik atau pertanyaan yang belum dibahas, dibahas dangkal, atau datanya tidak jelas.

**Kalau tidak tersedia:** minta pemilik menempelkan hasil pencarian atau daftar URL kompetitor. Jangan lanjut sebelum datanya ada.

Aturan riset:
- Jangan menyalin kalimat, struktur kata per kata, atau angka dari kompetitor.
- Angka dari kompetitor tidak boleh dipakai di halaman. Angka hanya dari `stats.md`.
- Catatan SERP masuk ke brief (bagian "Catatan SERP" dan "Celah kompetitor").

## Langkah 3. Information gain

Tulis apa yang membuat halaman ini lebih bernilai daripada hasil teratas yang ada. Dasarnya harus data asli milik kita:
- Angka dan fakta dari `references/stats.md`.
- Cerita nyata dari `references/stories.md`.
- Opini tegas dari `references/opinions.md`.
- Foto asli dari `stok-gambar/` (lewat katalog di `references/katalog-gambar.md`).
- Bagian "kapan tidak perlu jasa kami", yang jarang dimiliki kompetitor.

Kalau data asli tidak cukup untuk membuat halaman ini berbeda dari kompetitor, tanyakan ke pemilik (lihat Langkah 4). Jangan menutupinya dengan teks umum yang panjang.

## Langkah 4. Aturan bertanya

- Kalau ada fakta, harga, area, garansi, atau klaim yang dibutuhkan tapi tidak ada di `references/`, kumpulkan **semua** pertanyaan dalam **satu pesan** ke pemilik, lalu **berhenti**.
- Catat pertanyaan yang sama di `references/owner-data-needed.md`.
- Dilarang menebak. Dilarang juga mengisi kekosongan dengan kalimat umum seperti "harga bersaing", "pengalaman bertahun-tahun", atau "melayani seluruh wilayah".
- Lanjutkan hanya setelah pemilik menjawab dan jawabannya sudah dicatat di file `references/` yang sesuai, misalnya angka di `stats.md` dan klaim di `claims.md`.

## Langkah 5. Brief, persetujuan, gambar, lalu tulis

Urutannya tetap:
1. Isi brief dari `references/page-brief-template.md`, termasuk hasil Langkah 1 sampai 4.
2. Kirim brief ke pemilik dan **tunggu persetujuan**. Tidak ada kode dan tidak ada teks halaman sebelum brief disetujui.
3. Jalankan alur gambar dari `references/images.md` bagian "Alur gambar dari stok-gambar/". Kalau stok kurang atau ada slot tanpa gambar yang cocok, berhenti dan minta tambahan.
4. Baru tulis halaman. Ikuti `references/voice.md`, `references/claims.md`, dan `on-page-seo.md`.

## Langkah 6. Gerbang kualitas sebelum bilang selesai

Semua poin harus lolos. Laporkan hasil **tiap poin** ke pemilik (lolos atau gagal, beserta buktinya). Poin bertanda (otomatis) diperiksa oleh `node scripts/seo-check.mjs`. Sisanya dicek manual.

| No | Poin | Cara cek |
|---|---|---|
| 1 | Isi halaman cocok dengan intent di brief dan dengan jenis halaman yang menang di SERP | Manual |
| 2 | Keyword utama ada di H1, title, meta description, dan 100 kata pertama | Otomatis |
| 3 | Jawaban langsung di awal halaman: paragraf pertama menjawab pertanyaan utama pencari | Manual |
| 4 | Minimal 3 link internal kontekstual keluar dari isi halaman (di luar navbar, footer, dan breadcrumb) | Otomatis |
| 5 | Minimal 1 halaman lain menautkan ke halaman ini dari isi halamannya (link masuk kontekstual) | Otomatis |
| 6 | Anchor semua link internal tercatat di `references/internal-links.md` | Manual |
| 7 | Schema JSON-LD valid, dan isinya sama dengan teks yang tampil | Otomatis (valid JSON) dan manual (isi, Rich Results Test atau validator.schema.org) |
| 8 | Semua gambar punya `alt`, `width`, dan `height`, dan jumlah gambar isi memenuhi tabel "Jumlah gambar per halaman" di `references/images.md` | Otomatis |
| 9 | Title dan meta description unik, tidak sama dengan halaman lain | Otomatis |
| 10 | Tidak ada klaim tanpa bukti: semua angka dari `stats.md`, tidak ada klaim terlarang di `claims.md` | Manual |
| 11 | Cek suara: tidak ada yang cocok dengan "Tells that it's AI-written" di `references/voice.md` | Manual |
| 12 | `npm run build` lolos dan semua rute `○ (Static)` | Otomatis (log build) |
| 13 | `node scripts/seo-check.mjs` lolos tanpa kegagalan | Otomatis |

Kalau satu poin saja gagal, halaman belum selesai.
