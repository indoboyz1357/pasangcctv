# Brief tahap 1: Fondasi Blog CCTV

Status: disetujui pemilik 2026-12-21. Lingkup tahap ini hanya blog. Hub area, pilot kota, dan internal linking lintas hub dikerjakan pada tahap terpisah.

## 1. Dasar halaman
- URL: `/blog/`. Jenis: indeks editorial, bukan halaman layanan atau artikel tunggal.
- Tujuan: pembaca menemukan artikel yang sudah terbit dan mendapat arahan awal ke informasi CCTV yang sudah ada ketika belum ada artikel terbit.
- Siapkan template `/blog/{slug}/` dan satu contoh teknis berlabel Draf. Jangan membuat artikel pengisi atau konten massal.

## 2. Keyword dan intent
- Keyword utama usulan: `blog cctv`.
- Turunan: `artikel cctv`, `panduan memilih kamera cctv`, `tips cctv untuk rumah`.
- Intent: mencari bacaan dan panduan, bukan mencari vendor atau harga. `/paket-cctv/`, halaman harga, dan `/area/` tetap menjadi tujuan untuk kebutuhan komersial dan lokal. Topik yang mendetail seperti DVR vs NVR disimpan untuk artikel yang disetujui terpisah.

## 3. Catatan SERP
- Sumber: WebSearch, 2026-12-21, kueri eksplorasi panduan CCTV berbahasa Indonesia. Sampel dari hasil ringkas, bukan laporan posisi Google: [Anugrah Pratama](https://blog.anugrahpratama.com/cctv-panduan-lengkap-pilih-pasang-dan-manfaatkan-sistem-keamanan-terbaik-anda/), [Distributor CCTV](https://blog.distributor-cctv.com/2025/06/18/panduan-memilih-cctv-untuk-rumah-kantor-dan-toko/), [BIGI CCTV](https://bigicctv.id/blog/category/artikel), [Imou](https://www.imou.com/id/blog/instalasi-cctv), [Geido](https://geido.id/blog/networking/cctv/panduan-membeli-cctv), [ITERA](https://blog.itera.ac.id/kamera-pengawas-fungsi-jenis-dan-cara-memilih-cctv-untuk-rumah/).
- Sampel memuat indeks editorial dan artikel panduan. Topik berulang: pilihan kamera, titik pemasangan, penyimpanan, dan pemantauan. Panel People also ask tidak terverifikasi.

## 4. Celah
- Indeks yang hanya menampilkan daftar kosong belum membantu pembaca. Jangan membuat kartu artikel palsu agar terlihat ramai. Tampilkan status daftar yang sebenarnya serta arahkan pembaca ke informasi yang sudah ada.

## 5. Nilai tambah
- Buat pengantar editorial yang mengelompokkan pertanyaan sebelum memilih CCTV: apa yang perlu dipantau, kapan cukup kamera WiFi, dan bagaimana membandingkan paket terpasang. Gunakan hanya keputusan dan data yang sudah dicatat di `stats.md`, `claims.md`, dan `opinions.md`.
- Tidak menjanjikan tanggal terbit artikel atau mengaku sudah memiliki koleksi artikel.

## 6. Isi dan tampilan
- H1: Blog CCTV. Judul SEO usulan: `Blog CCTV: Panduan Memilih Kamera | PasangCCTV`. Deskripsi ditulis setelah pengantar disetujui, sesuai batas metadata proyek.
- Indeks publik: pembuka yang menjawab tujuan halaman, daftar terbit (atau pesan kosong yang jelas), pengantar memilih titik pantau, kapan tidak perlu jasa kami, dan langkah berikutnya ke paket, harga, serta wilayah layanan. Tulis konten berguna dalam batas 800–2.000 kata; jangan isi dengan deskripsi artikel yang belum ada.
- Satu sumber data TypeScript: judul, slug, tanggal, kategori, ringkasan, gambar, status, isi, serta relasi artikel dan area. Urutkan artikel terbit dari terbaru, dengan slug sebagai pemecah seri.
- Pagination statis: `/blog/` sebagai halaman pertama, `/blog/halaman/{n}/` mulai halaman kedua bila ada cukup artikel terbit. Belum ada halaman lanjutan yang diekspor sekarang. URL di luar rentang tidak dibuat.
- Template artikel: breadcrumb, judul, tanggal, kategori, isi, bagian Baca juga, dan tautan paket/harga/area. Artikel terbit mengikuti aturan artikel proyek secara penuh.
- Contoh draf: satu entri dengan pesan bahwa halaman adalah contoh template, tanpa artikel pengisi. Dapat dibuka lewat URL langsung untuk diperiksa, memakai `noindex`, tidak masuk daftar, Baca juga, atau sitemap. Draf ini bukan tempat menyimpan materi rahasia. Mohon persetujuan pengecualian khusus draf untuk syarat jumlah kata, gambar, dan target keyword halaman publik.

## 7. Data
- Data editorial yang dipakai hanya fakta dan opini yang sudah disetujui. Jika ada harga yang perlu ditampilkan, ambil dari `content/packages.ts`. Byline artikel terbit hanya Tim PasangCCTV, tanpa author box pribadi.

## 8. Tautan
- Header desktop dan seluler: Blog setelah Area Layanan. Footer: satu tautan Blog, tanpa daftar semua artikel.
- Indeks menuju `/paket-cctv/` (“bandingkan paket CCTV per seri”), `/harga-pasang-cctv/` (“rincian biaya pasang CCTV”), dan `/area/` (“cek wilayah layanan”). Untuk memenuhi aturan tautan masuk kontekstual, usulkan satu tautan “panduan memilih CCTV” di bagian panduan beranda; tidak mengubah isi lain.
- Template artikel mengutamakan area terkait yang benar-benar terbit; jika belum ada URL lokal, arahkan ke `/area/`. Baca juga hanya memakai artikel terbit dan tidak menautkan artikel ke dirinya sendiri. Jika belum ada artikel terkait, tampilkan jalur ke paket/harga/area tanpa kartu palsu. Catat anchor aktual di `internal-links.md`.

## 9. Gambar
- Indeks: minimal satu gambar isi yang relevan dari katalog, sesuai alur `images.md`. Pilih setelah persetujuan. Tidak memakai ulang gambar halaman lain. Gambar artikel terbit mengikuti batas yang berlaku untuk artikel.
- Draf teknis tidak memakai gambar pengisi.

## 10. Metadata dan schema
- Semua canonical lewat `buildMetadata()`, domain `https://pasangcctv.my.id`, tanpa www. Canonical pagination yang terbit menunjuk ke URL masing-masing.
- Indeks: CollectionPage dan BreadcrumbList melalui `JsonLd`; jangan mencantumkan entri draf di schema daftar. Artikel terbit: Article, BreadcrumbList, dan FAQPage sesuai brief artikelnya. Draf tidak mengaku sebagai artikel terbit lewat schema.
- Sitemap tetap otomatis: daftar halaman utama dari `PAGES`, URL artikel terbit hanya dari sumber data blog, dan tidak ada URL draf atau pagination kosong. Tambahkan `/blog/` sebagai indeks publik.

## 11. Pertanyaan untuk pemilik
- Tidak perlu data layanan atau lokal baru pada tahap ini. Mohon persetujuan brief serta pengecualian terbatas untuk contoh draf teknis yang `noindex`.

## 12. Selesai bila
- Build statis dan pemeriksaan SEO lolos. Periksa halaman, header desktop/seluler, footer, link, isi HTML, canonical, dan sitemap. Uji bahwa draf tidak masuk daftar/sitemap dan bahwa pagination tidak membuat URL kosong. Uji pemotongan daftar dan URL pagination dengan data uji, tanpa mengekspor artikel contoh tambahan ke situs.
- Tunjukkan hasil tahap 1 dan berhenti. Tidak mulai tahap 2, commit, atau push tanpa permintaan.
