# Template page brief

Isi brief ini dan minta persetujuan pemilik sebelum membuat halaman baru (Rule 2 di CLAUDE.md). Satu brief satu halaman. Alur lengkapnya ada di `references/page-quality-standard.md`.

## 1. Dasar halaman
- Nama halaman:
- URL (huruf kecil, dipisah tanda hubung, garis miring di akhir):
- Jenis halaman: layanan / area / artikel / kontak / tentang
- Tujuan halaman (satu kalimat):

## 2. Keyword dan intent
- Keyword utama (satu, belum dipakai halaman lain, cek `keywords.md`):
- Keyword turunan (3 sampai 5):
- Intent pencari: informasi / membandingkan / mencari jasa / siap pesan
- Alasan intent ini (dari hasil SERP di bagian 3):
- Cek kanibalisasi: halaman yang ada dengan keyword atau intent mirip, dan alasan halaman baru ini tetap berbeda:

## 3. Catatan SERP
- Sumber riset: WebSearch / WebFetch / hasil yang ditempel pemilik
- Tanggal riset:
- Hasil yang dianalisis (5 sampai 10 URL, jenis halaman masing-masing):
- Topik yang dibahas hampir semua hasil:
- Struktur H2 yang umum:
- Pertanyaan "People also ask":
- Jenis halaman yang menang (halaman jasa, artikel, daftar harga, marketplace):

## 4. Celah kompetitor
- Topik atau pertanyaan yang belum dibahas:
- Topik yang dibahas dangkal:
- Data yang tidak jelas atau tidak ada (harga, rincian, area, garansi):

## 5. Information gain
- Apa yang membuat halaman ini lebih bernilai dari hasil teratas (satu sampai tiga kalimat):
- Data asli yang dipakai, sebut sumbernya (`stats.md`, `stories.md`, `opinions.md`, foto asli dari katalog):
- Bagian "kapan tidak perlu jasa kami":
- Kalau data asli belum cukup, tulis di bagian 11 (Pertanyaan untuk pemilik):

## 6. Isi
- H1 (hanya satu, memuat keyword utama):
- Title tag (60 karakter atau kurang, format "[Judul] | PasangCCTV", memuat keyword utama, unik):
- Meta description (140 sampai 155 karakter, memuat keyword utama, ada ajakan bertindak, unik):
- Jawaban langsung di paragraf pertama (tulis kalimatnya):
- Jumlah kata (wajib 800 sampai 2.000 kata):
- Target keyword density (0,5% sampai 1,5%, maksimal 2%):
- Posisi keyword utama (wajib ada di: title, H1, meta description, URL, 100 kata pertama, minimal satu H2, paragraf penutup):
- Outline H2 dan H3 (jawaban langsung di kalimat pertama tiap bagian):
- Bagian "kapan tidak perlu jasa kami" (ya atau tidak, alasan):
- FAQ (ambil dari `faq-bank.md`, status disetujui; tambahkan pertanyaan PAA yang relevan sebagai usulan):

## 7. Data
- Angka dan fakta yang dipakai (semua dari `stats.md`):
- Klaim yang dipakai (cek `claims.md`, tidak ada yang dilarang):
- Cerita atau opini yang dipakai (dari `stories.md` atau `opinions.md`, maksimal satu cerita dan satu opini, kalau ada):
- Byline (artikel): "Tim PasangCCTV", schema `author` bertipe Organization. Tanpa nama pribadi dan tanpa author box.
- Nama klien: tidak ditulis. Pakai bentuk umum (hotel, instansi pemerintah, pabrik).

## 8. Link
- Link internal keluar (minimal 3, kontekstual di isi halaman, beserta anchor):
- Link internal masuk (halaman lain yang akan menautkan ke halaman ini, beserta anchor):
- Semua anchor dicatat di `internal-links.md`, tidak ada broken link.
- Link eksternal (hanya artikel, sudah dibuka dan dicek):

## 9. Gambar
- Alur: `references/images.md` bagian "Alur gambar dari stok-gambar/" (4 gambar dari katalog)
- Gambar yang dipakai dan slotnya (tanpa foto orang dan tanpa foto klien):
- Alt tiap gambar:
- Ukuran file (wajib di bawah 200 KB, format WebP atau SVG):

## 10. Schema
- Jenis schema (sesuai jenis halaman, misal: WebPage, AboutPage, BreadcrumbList, FAQPage):
- Data schema sama dengan teks yang tampil: ya / tidak

## 11. Pertanyaan untuk pemilik
Semua fakta, harga, area, garansi, atau klaim yang dibutuhkan tapi tidak ada di `references/`. Kirim dalam satu pesan, lalu berhenti sampai dijawab. Salin juga ke `owner-data-needed.md`.
-

## 12. Selesai bila
Semua poin gerbang kualitas di `references/page-quality-standard.md` (Langkah 6) lolos, termasuk:
- Jumlah kata 800 sampai 2.000 kata.
- Keyword density 0,5% sampai 2,0%.
- Semua link internal valid (tidak ada link 404).
- `npm run build` dan `node scripts/seo-check.mjs` lolos tanpa kegagalan.
