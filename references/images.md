# Inventaris gambar

Dipindahkan dari `gambar.txt` pada 2026-10-31. Semua gambar ada di Cloudinary (akun `w8egcbkm`).
Gambar sudah dilihat satu per satu. Kolom "Status" diisi pemilik. Jangan memakai gambar di halaman
sebelum statusnya "boleh" dan asal gambarnya jelas.

## Aturan pakai

- Keputusan pemilik 2026-10-31 (diperbarui): gambar dari daftar ini boleh dipakai bila lolos aturan di bawah. Foto yang dipakai dicatat di bagian halaman masing-masing.
- Hanya gambar milik pemilik: foto sendiri atau gambar yang dibuat sendiri. Bukan gambar dari internet,
  bukan materi promosi pabrikan, bukan gambar dari situs lain.
- Gambar buatan AI tidak boleh dipakai seolah-olah foto pekerjaan nyata. Pakai hanya jika diberi keterangan
  "ilustrasi", atau jangan dipakai.
- Rekaman CCTV yang memperlihatkan wajah atau pelat nomor hanya boleh dipakai dengan izin pemilik tempat
  atau setelah diburamkan.
- Merek yang tidak ada di `stats.md` (Loewix, HiLook, Hikvision saja) tidak boleh tampil di halaman.
- Setiap gambar di halaman wajib punya `alt` deskriptif, `width`, `height`, dan nama file berbahasa
  Indonesia bila disimpan lokal. Gambar di atas lipatan memakai `priority`; sisanya lazy-load.
- Format akhir WebP, lebar maksimal 1200 px untuk gambar konten.

## Alur gambar dari stok-gambar/

Ditetapkan pemilik pada 2026-12-20. Berlaku untuk semua halaman baru.

### Folder

- `stok-gambar/`: gambar mentah yang belum dipakai.
- `gambar-terpakai/`: arsip file asli yang sudah dipakai di halaman.
- Kedua folder masuk `.gitignore`. Yang masuk git hanya hasil olahan di `public/images/`.

### Status izin

- Semua gambar di `stok-gambar/` adalah foto milik pemilik dan otomatis berstatus "boleh", selama lolos aturan isi di bawah.
- Jika asal gambar meragukan (misalnya tampak seperti materi promosi pabrikan, tangkapan layar situs lain, atau buatan AI), tandai "ragu" di katalog dan jangan dipakai sampai pemilik memberi konfirmasi.

### Aturan isi gambar

- Wajah atau pelat nomor terlihat: tandai "tidak cocok" di katalog. Jangan diburamkan, jangan dipilih. Aturan ini menggantikan opsi "diburamkan" di bagian Aturan pakai untuk gambar dari stok.
- Gambar buatan AI hanya boleh dipakai dengan keterangan "ilustrasi", sebagai ilustrasi umum. Tidak boleh dipakai di halaman portofolio, ulasan, atau studi kasus (keputusan pemilik 2026-12-20).
- Gambar yang memuat teks klaim atau merek pihak lain (misalnya "Bergaransi Resmi", "Tanpa DP", "Terbaik", nama usaha lain): tandai "tidak cocok" (keputusan pemilik 2026-12-20).
- Merek di luar Loewix, HiLook, dan Hikvision tidak boleh tampil.
- Foto bernama "foto / hasil / monitor / monitoring / proses jasa pasang cctv [lokasi]" dan foto pekerjaan lain di stok adalah hasil pekerjaan Tim PasangCCTV (dikonfirmasi pemilik 2026-12-20). File bernama "cctvgo" ditandai tidak cocok.
- Watermark CCTVGO.ID di foto pekerjaan ditimpa badge pasangcctv.my.id dengan `python3 scripts/ganti-watermark.py <masukan> <keluaran> x,y,lebar,tinggi` (keputusan pemilik 2026-12-20). Posisi badge ditentukan dengan melihat foto dalam ukuran penuh. Deteksi otomatis (tanpa argumen posisi) tidak selalu tepat, jadi hasilnya wajib dilihat sebelum dipakai.
- Nama lokasi di alt dan keterangan hanya level kawasan (misalnya Kemang, Tebet), tanpa nama usaha, hotel, atau gedung.

### Katalog (`references/katalog-gambar.md`)

- Satu baris per file. Isinya nama file, isi gambar, kualitas, status (cocok / ragu / tidak cocok), dan cocok untuk halaman atau slot apa.
- Untuk menghemat proses, gambar dilihat satu per satu dalam ukuran kecil.
- Saat stok bertambah, katalog diperbarui hanya untuk file baru. File lama tidak dilihat ulang.

### Memakai gambar untuk halaman baru

1. Pilih gambar dari katalog: halaman harga 1 sampai 2 gambar, halaman jenis tempat (rumah, ruko, kantor, gudang) 4 gambar, halaman lain 4 gambar kecuali pemilik menentukan lain (keputusan pemilik 2026-12-20). Pemilihan dilakukan dari isi katalog, bukan dengan melihat semua gambar.
2. Lihat keempat gambar itu dalam ukuran penuh, lalu tulis alt text yang deskriptif.
3. Jika foto memuat watermark CCTVGO.ID, timpa dulu dengan `scripts/ganti-watermark.py` dan lihat hasilnya. Lalu resize ke ukuran slot (lebar maksimal 1200 px), convert ke WebP dengan nama file berbahasa Indonesia yang menjelaskan isi (tanpa "cctvgo"), lalu simpan di `public/images/`. Ukuran file di bawah 200 KB.
4. Catat di file ini, di bagian halaman tersebut: file lokal, nama file asal, alt.
5. Pindahkan file asli dari `stok-gambar/` ke `gambar-terpakai/`. Jangan dihapus.
6. Tandai baris di katalog sebagai terpakai, beserta nama halamannya.

### Batasan

- Satu gambar hanya boleh dipakai sekali. File di `gambar-terpakai/` tidak boleh dipakai lagi.
- Setelah tiap halaman selesai, laporkan sisa stok yang berstatus cocok.
- Kalau sisa stok kurang dari kebutuhan halaman berikutnya, atau tidak ada gambar yang cocok untuk satu slot: berhenti dan minta tambahan ke pemilik. Jangan mengarang gambar dan jangan memakai ulang gambar.
- Hanya gambar yang tercatat di file ini yang boleh tampil di halaman.

## Sedang dipakai di halaman

| Halaman | Gambar | Alt |
|---|---|---|
| Beranda (hero) | `public/images/kotak-kamera-hilook-turbo-hd.webp` (800x600, salinan lokal dari Cloudinary) | Tumpukan kotak kamera CCTV HiLook Turbo HD indoor dan outdoor |
| Harga pasang CCTV (/harga-pasang-cctv/), bagian tabel harga | `public/images/monitor-cctv-rumah-16-kamera-bekasi.webp` (832x470, 68 KB). Asal: katalog nomor 55 `foto jasa pasang cctv summarecon bekasi.webp`, foto asli pemilik. Dipotong (x 368 sampai 1200, y 30 sampai 500) sehingga watermark CCTVGO.ID, kanal berisi orang, dan kanal kosong berlogo terbuang; watermark tidak perlu diganti. Status: boleh | Monitor di rumah pelanggan di Bekasi menampilkan rekaman banyak kamera CCTV sekaligus, termasuk halaman depan, kamar, dan kolam renang |
| Harga pasang CCTV (/harga-pasang-cctv/), bagian isi harga | `public/images/ilustrasi-isi-paket-cctv.webp` (960x524, 40 KB). Asal: katalog nomor 64 `harga-paket-cctv-4-kamera.webp`, ilustrasi AI, keterangan "Ilustrasi" wajib tampil. Status: boleh (ilustrasi umum) | Ilustrasi isi paket CCTV: beberapa kamera bullet dan dome, DVR, kotak power supply, gulungan kabel, dan konektor |

Nama file lokal sengaja tidak memuat "cctvgo". Foto asli di Cloudinary bernama `cctvgo_2.webp`. Aturan: gambar dengan nama berawalan "cctvgo" (termasuk `cctvgo_4` dan `cctvgo_5` di bawah) harus diunduh dan diganti namanya sebelum dipakai di halaman. `scripts/seo-check.mjs` menolak nama gambar yang memuat "cctvgo".

## A. Foto nyata produk dan pemasangan (kandidat paling layak)

| URL | Isi gambar | Alt yang disarankan | Status |
|---|---|---|---|
| `.../v1792847121/cctv123_2.webp` | Isi paket Hikvision Turbo HD: kamera bullet dan dome, hard disk, power supply, konektor, DVR, kabel | Isi paket CCTV Hikvision Turbo HD: kamera, DVR, hard disk, power supply, dan kabel | menunggu |
| `.../v1792847117/IMG_20191009_152511.webp` | Isi paket Hikvision Turbo HD, foto di meja toko | Perangkat paket CCTV Hikvision: kamera, DVR, hard disk, dan power supply | menunggu |
| `.../v1792847117/gb123123.webp` | Tumpukan kotak kamera Hikvision | Tumpukan kotak kamera CCTV Hikvision | menunggu |
| `.../v1792847116/cctvgo_4.webp` | Dua kamera dome HiLook di atas kotaknya, satu dengan lampu | Dua kamera dome CCTV HiLook | menunggu |
| `.../v1792847119/WhatsApp_Image_2026-09-26_at_00.22.20.webp` | Kamera putih terpasang pada tiang dekat kabel listrik | Kamera CCTV outdoor terpasang pada tiang | menunggu (apakah ini hasil pemasangan Anda, dan kamera apa?) |

## B. Tangkapan layar rekaman CCTV (ada orang atau kendaraan)

| URL | Isi gambar | Risiko | Status |
|---|---|---|---|
| `.../v1792847122/cctv123_4.webp` | Monitor 4 kanal, dua kanal tulisan "NO VIDEO", orang di ruangan | Kanal kosong terlihat seperti kerusakan; ada orang | menunggu |
| `.../v1792847120/hikvision_1.webp` | Monitor menampilkan 9 kanal Hikvision di sebuah rumah | Interior rumah milik pihak lain | menunggu |
| `.../v1792847118/WhatsApp_Image_2018-10-12_at_03.42.39.webp` | Rekaman teras rumah, tanggal 2018, orang berkendara motor | Ada orang; tanggal lama | menunggu |
| `.../v1792847118/hikvision5mp.webp` | Rekaman area parkir motor, ada orang dan kendaraan | Pelat nomor atau wajah mungkin terlihat | menunggu |
| `.../v1792847117/hilook_5mp.webp` | Rekaman lobi kantor, beberapa orang terlihat | Wajah terlihat | menunggu |

## C. Ilustrasi yang tampak buatan AI (nama file "Whisk" atau gaya gambar)

Tidak boleh dipakai sebagai foto pekerjaan nyata.

| URL | Isi gambar |
|---|---|
| `.../v1792847122/cctv123.webp` | Komposisi HP, monitor, kamera, DVR, hard disk, router, kabel LAN |
| `.../v1792847121/cctv123_1.webp` | Pekerja di tangga di dinding gedung, deretan motor |
| `.../v1792847121/Whisk_bcd1a3ffcb4625e9994481dfc61bb786dr.webp` | Pekerja di lift boom di area pasar |
| `.../v1792847121/Whisk_68545d5794c13f7aa05473fdd7ca9410dr.webp` | Kolase teknisi, kamera dome, rak DVR, HP menampilkan 4 kanal |
| `.../v1792847121/Whisk_19473af7a900e72a3664e927f9573184dr.webp` | Teknisi di tangga memasang sesuatu di plafon |
| `.../v1792847120/Whisk_9592fce422452c3b7c749e4f7961e8cadr.webp` | Rak jaringan berlabel "ANALOG" dan "IP" |
| `.../v1792847120/Whisk_3193f5adb328c21b78d47acb4cb1ba2edr.webp` | Pria di toko kelontong memasang sesuatu di rak |
| `.../v1792847117/rekomendasi-cctv-night-vision.webp` | Dua pria di toko menunjukkan layar kamera di HP |
| `.../v1792847117/rekomendasi-cctv-murah.webp` | Teknisi merapikan kabel di rak jaringan |
| `.../v1792847116/featured-cara-memasang-cctv-sendiri-1024x538.webp` | Kamera putih di lorong (gambar sampul artikel) |

## D. Merek di luar daftar `stats.md` atau materi promosi pabrikan

| URL | Isi gambar | Masalah |
|---|---|---|
| `.../v1792847118/hiview_1.webp` | Kamera bullet HiView di kotak kuning | Merek HiView tidak ada di stats |
| `.../v1792847119/hiview_2.webp` | Render promosi kamera bullet dan dome HiView | HiView; tampak materi promosi pabrikan |
| `.../v1792847120/hiview_3.webp` | Render promosi DVR dan kamera HiView | HiView; materi promosi |
| `.../v1792847120/hiview_4.webp` | Kamera WiFi pan/tilt HiView dengan kotak dan adaptor | HiView; jenis WiFi |
| `.../v1792847116/hiview_6.webp` | DVR HiView Turbo HD dengan mouse dan power supply | HiView |
| `.../v1792847119/hiview_5.webp` | Deretan kamera Hikvision dengan logo HIK di latar | Materi pemasaran milik pabrikan |
| `.../v1792847116/cctvgo_5.webp` | Tumpukan kotak kamera Dahua | Merek Dahua tidak ada di stats |

Awalan lengkap semua URL: `https://res.cloudinary.com/w8egcbkm/image/upload/`


## Hero beranda (diganti 2026-10-31)
- File: `public/images/ilustrasi-pasang-cctv-rumah.svg`, ilustrasi vektor buatan sendiri (bukan foto), 800x600.
- Isi: rumah, kamera di sudut atap, area pantauan, dan tampilan 4 kamera di HP. Tanpa teks, tanpa merek, tanpa orang nyata.
- Status: boleh dipakai. Keterangan di halaman: "Ilustrasi pemasangan CCTV di rumah".
- Foto lama `kotak-kamera-hilook-turbo-hd.webp` masih ada di `public/images/` tapi tidak dipakai di beranda.


## Halaman Tentang (/tentang/), diperbarui 2026-10-31
Pemilik meminta gambar dari daftar ini dipakai. Dari bagian A dipilih 3 foto produk tanpa orang. Foto diambil dengan `node scripts/ambil-gambar.mjs` dan hanya tampil bila file sudah ada di `public/images/`.

| File lokal | Asal | Alt |
|---|---|---|
| `isi-paket-cctv-hikvision-turbo-hd.webp` | `cctv123_2.webp` | Isi paket CCTV Hikvision Turbo HD: kamera, DVR, hard disk, power supply, dan kabel |
| `tumpukan-kotak-kamera-hikvision.webp` | `gb123123.webp` | Tumpukan kotak kamera CCTV Hikvision |
| `dua-kamera-dome-hilook.webp` | `cctvgo_4.webp` (nama diganti, wajib bebas "cctvgo") | Dua kamera dome CCTV HiLook |

Tidak dipakai: foto di meja toko (mirip foto pertama), foto kamera di tiang (belum jelas hasil pemasangan siapa), semua tangkapan layar rekaman (ada orang atau interior pihak lain), bagian C (buatan AI), bagian D (merek di luar stats.md).
