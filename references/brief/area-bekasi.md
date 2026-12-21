# Brief pratinjau hub Kota Bekasi

Status: disetujui pemilik untuk pratinjau `noindex`. Informasi pengalaman dan foto lokasi belum diberikan.

1. **Halaman:** `/area/bekasi/` adalah hub Kota Bekasi. Jangan samakan Kota Bekasi dengan Kabupaten Bekasi atau menampilkan dua kecamatan pilot sebagai daftar lengkap.
2. **Keyword dan intent:** navigasi area selama pratinjau. Untuk versi siap indeks, cek `pasang cctv bekasi` terhadap `/area/` yang mencakup Jabodetabek dan terhadap halaman masing-masing kecamatan.
3. **SERP:** tidak dipakai untuk menulis pratinjau. Riset kata kunci lokal dan hasil pencarian wajib sebelum versi siap indeks.
4. **Celah:** belum dinilai karena halaman tidak ditujukan untuk bersaing di pencarian.
5. **Nilai tambah:** rute tingkat kota memisahkan daftar kecamatan pilot dari cakupan Jabodetabek tanpa mengarang fakta lapangan.
6. **Isi:** H1 dan judul menyebut Kota Bekasi; jelaskan status pratinjau dan daftarkan Bekasi Barat serta Bekasi Timur. Jangan menulis jumlah pemasangan, alamat proyek, atau contoh kasus. `/area/` mempertahankan isi lama dan ditambah daftar Jakarta, Bogor, Depok, Tangerang, serta Bekasi dari satu file data. Hanya Bekasi punya tautan, berlabel pratinjau.
7. **Data:** `stats.md` untuk cakupan Bekasi, `/area/` untuk nama dua kecamatan, dan pilihan pilot dari pemilik. Tidak menambahkan cerita, opini, FAQ, atau klaim lokal.
8. **Tautan:** dari `/area/` ke Kota Bekasi; dari hub Kota Bekasi ke kedua kecamatan pilot dan kembali ke `/area/`. Catat tautan aktual. Tidak membuat rute kota lain atau modul tahap 3.
9. **Gambar:** belum ada foto setempat yang dikonfirmasi. Usulkan tanpa foto untuk pratinjau; syarat gambar halaman area berlaku lagi sebelum siap indeks.
10. **Schema dan SEO:** `buildMetadata()`, canonical mandiri tanpa www, `robots: noindex`, dan tidak masuk sitemap. Breadcrumb Beranda › Area Layanan › Kota Bekasi dengan `BreadcrumbList` dari data yang sama. Jangan blokir di `robots.txt` agar crawler dapat membaca `noindex`.
11. **Persetujuan:** minta pengecualian riset SERP, jumlah kata, kepadatan keyword, dan minimum gambar khusus untuk pilot `noindex`. Data untuk versi siap indeks tetap tercatat di `owner-data-needed.md`.
12. **Uji:** build statis, cek SEO untuk halaman publik dan cek khusus rute pilot (`noindex`, canonical, breadcrumb, tanpa sitemap, slug tak terdaftar tidak diekspor), dan verifikasi browser. Setelah menampilkan hasil, berhenti sebelum tahap 3.
