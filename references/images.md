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
- Merek yang tidak ada di `stats.md` (Loewix, HiLook, Hikvision, EZVIZ, Jaify saja) tidak boleh tampil di halaman.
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

- Orang tidak ditampilkan, termasuk teknisi yang wajahnya tidak terlihat (`stats.md`: "tanpa foto orang", keputusan pemilik 2026-10-31). Gambar dengan orang sebagai objek utama: tandai "tidak cocok".
- Wajah atau pelat nomor terlihat: tandai "tidak cocok" di katalog. Jangan diburamkan, jangan dipilih. Aturan ini menggantikan opsi "diburamkan" di bagian Aturan pakai untuk gambar dari stok.
- Gambar buatan AI hanya boleh dipakai dengan keterangan "ilustrasi", sebagai ilustrasi umum. Tidak boleh dipakai di halaman portofolio, ulasan, atau studi kasus (keputusan pemilik 2026-12-20).
- Gambar yang memuat teks klaim atau merek pihak lain (misalnya "Bergaransi Resmi", "Tanpa DP", "Terbaik", nama usaha lain): tandai "tidak cocok" (keputusan pemilik 2026-12-20).
- Merek di luar Loewix, HiLook, Hikvision, EZVIZ, dan Jaify tidak boleh tampil.
- Foto bernama "foto / hasil / monitor / monitoring / proses jasa pasang cctv [lokasi]" dan foto pekerjaan lain di stok adalah hasil pekerjaan Tim PasangCCTV (dikonfirmasi pemilik 2026-12-20). File bernama "cctvgo" ditandai tidak cocok.
- Watermark CCTVGO.ID di foto pekerjaan ditimpa badge pasangcctv.my.id dengan `python3 scripts/ganti-watermark.py <masukan> <keluaran> x,y,lebar,tinggi` (keputusan pemilik 2026-12-20). Posisi badge ditentukan dengan melihat foto dalam ukuran penuh. Deteksi otomatis (tanpa argumen posisi) tidak selalu tepat, jadi hasilnya wajib dilihat sebelum dipakai.
- Nama lokasi di alt dan keterangan hanya level kawasan (misalnya Kemang, Tebet), tanpa nama usaha, hotel, atau gedung.

### Katalog (`references/katalog-gambar.md`)

- Satu baris per file. Isinya nama file, isi gambar, kualitas, status (cocok / ragu / tidak cocok), dan cocok untuk halaman atau slot apa.
- Untuk menghemat proses, gambar dilihat satu per satu dalam ukuran kecil.
- Saat stok bertambah, katalog diperbarui hanya untuk file baru. File lama tidak dilihat ulang.

### Jumlah gambar per halaman (aturan 2026-12-21)

Google tidak menetapkan jumlah minimal gambar. Yang dinilai adalah gambar yang relevan dengan teks di dekatnya, asli (bukan stok umum), dengan alt yang deskriptif, nama file yang menjelaskan isi, serta `width` dan `height` agar tidak terjadi pergeseran tata letak (CLS). Halaman tanpa gambar kehilangan peluang tampil di Google Images, tampil kurang menarik di hasil pencarian, dan lebih sulit dibaca. Karena itu situs ini memakai aturan sendiri:

| Jenis halaman | Minimal | Disarankan |
|---|---|---|
| Beranda | 1 | 1 sampai 2 |
| Halaman harga dan paket (termasuk halaman per seri dan per jumlah kamera) | 1 | 2 |
| Halaman jenis tempat (rumah, ruko, kantor, gudang) dan halaman area per kota | 4 | 4 |
| Tentang, kontak, dan area | 1 | 1 sampai 3 |
| Indeks blog | 1 | 1 sampai 2 |
| Artikel terbit | 2 | 1 gambar untuk sekitar setiap 300 sampai 500 kata |

Aturan pendukung:
- Yang dihitung hanya gambar isi di dalam `<main>`. Logo, ikon SVG, favicon, dan gambar Open Graph tidak dihitung.
- Gambar pertama diletakkan di bagian atas halaman atau di dekat H2 pertama, dan isinya berhubungan langsung dengan topik halaman.
- Setiap gambar harus menambah informasi (isi paket, hasil pemasangan, tampilan rekaman). Gambar yang hanya pengisi tidak dipakai.
- Foto asli hasil pekerjaan didahulukan. Ilustrasi AI dipakai kalau tidak ada foto asli yang cocok, dengan keterangan "Ilustrasi".
- Jumlah minimal diperiksa otomatis oleh `scripts/seo-check.mjs` (kolom `minImages` di daftar halaman, bawaan 1).
- Kalau stok tidak cukup untuk memenuhi jumlah minimal, halaman belum boleh dianggap selesai. Minta tambahan gambar ke pemilik.

### Memakai gambar untuk halaman baru

1. Pilih gambar dari katalog sesuai tabel "Jumlah gambar per halaman" di atas. Pemilihan dilakukan dari isi katalog, bukan dengan melihat semua gambar.
2. Lihat semua gambar yang dipilih dalam ukuran penuh, lalu tulis alt text yang deskriptif.
3. Jika foto memuat watermark CCTVGO.ID, timpa dulu dengan `scripts/ganti-watermark.py` dan lihat hasilnya. Lalu resize ke ukuran slot (lebar maksimal 1200 px), convert ke WebP dengan nama file berbahasa Indonesia yang menjelaskan isi (tanpa "cctvgo"), lalu simpan di `public/images/`. Ukuran file di bawah 200 KB.
4. Catat di file ini, di bagian halaman tersebut: file lokal, nama file asal, alt.
5. Pindahkan file asli dari `stok-gambar/` ke `gambar-terpakai/`. Jangan dihapus.
6. Tandai baris di katalog sebagai terpakai, beserta nama halamannya.

### Batasan

- Aturan pemilik 2026-12-31: gambar utama (gambar pertama di halaman) harus baru dan belum pernah dipakai. Gambar kedua dan seterusnya boleh memakai ulang gambar yang sudah ada di `public/images/`, asalkan cocok dengan teks di dekatnya. Keterangan (caption) ditulis ulang untuk halaman itu, dan status izin serta pemburamannya tetap berlaku.
- Setelah tiap halaman selesai, laporkan sisa stok yang berstatus cocok.
- Kalau tidak ada gambar baru untuk gambar utama: berhenti dan minta tambahan ke pemilik. Jangan mengarang gambar.
- Hanya gambar yang tercatat di file ini yang boleh tampil di halaman.

## Sedang dipakai di halaman

| Halaman | Gambar | Alt |
|---|---|---|
| Beranda (hero) | `public/images/ilustrasi-kamera-cctv-outdoor-rumah.webp` (800x600, 51 KB, ilustrasi AI katalog nomor 13). Detail di bagian "Hero beranda" | Ilustrasi kamera CCTV bullet outdoor terpasang di dinding depan rumah pada malam hari saat hujan |
| Harga pasang CCTV (/harga-pasang-cctv/), bagian tabel harga | `public/images/monitor-cctv-rumah-16-kamera-bekasi.webp` (832x470, 68 KB). Asal: katalog nomor 55 `foto jasa pasang cctv summarecon bekasi.webp`, foto asli pemilik. Dipotong (x 368 sampai 1200, y 30 sampai 500) sehingga watermark CCTVGO.ID, kanal berisi orang, dan kanal kosong berlogo terbuang; watermark tidak perlu diganti. Status: boleh | Monitor di rumah pelanggan di Bekasi menampilkan rekaman banyak kamera CCTV sekaligus, termasuk halaman depan, kamar, dan kolam renang |
| Harga pasang CCTV (/harga-pasang-cctv/), bagian isi harga | `public/images/ilustrasi-isi-paket-cctv.webp` (960x524, 40 KB). Asal: katalog nomor 64 `harga-paket-cctv-4-kamera.webp`, ilustrasi AI, keterangan "Ilustrasi" wajib tampil. Status: boleh (ilustrasi umum) | Ilustrasi isi paket CCTV: beberapa kamera bullet dan dome, DVR, kotak power supply, gulungan kabel, dan konektor |
| Harga pasang CCTV 2 kamera (/harga-pasang-cctv-2-kamera/), bagian isi paket | `public/images/ilustrasi-monitor-dvr-4-channel.webp` (960x540, 38 KB). Asal: katalog nomor 10 `Modern CCTV Monitoring Setup.webp`, ilustrasi AI, keterangan "Ilustrasi" wajib tampil. Status: boleh (ilustrasi umum) | Ilustrasi monitor yang menampilkan empat kanal rekaman CCTV di atas DVR, dengan satu kamera bullet terpasang di dinding |
| Harga pasang CCTV 2 kamera (/harga-pasang-cctv-2-kamera/), bagian kapan 2 kamera cukup | `public/images/kamera-cctv-tiang-teras-rumah.webp` (720x464, 10 KB). Asal: katalog nomor 49 `foto jasa pasang cctv karawaci.webp`, foto asli pemilik. Dipotong (x 120 sampai 1020, y 0 sampai 580) sehingga watermark CCTVGO.ID terbuang. Kompresi asli berat, tampil maksimal 720 px. Status: boleh | Kamera CCTV bullet terpasang di tiang teras rumah, menghadap ke halaman depan |
| Paket (/paket-cctv/), header (2026-12-21) | `public/images/ilustrasi-jenis-kamera-cctv.webp` (960x524, 55 KB). Asal: katalog nomor 9 `Kenali 7 jenis kamera CCTV dan fungsinya.webp`, ilustrasi AI. Status: boleh | Ilustrasi berbagai jenis kamera CCTV, seperti dome, bullet, dan PTZ, di atas latar biru gelap |
| Loewix 2MP (/paket-cctv/loewix-2mp/), header (2026-12-21) | `public/images/ilustrasi-power-supply-konektor-cctv.webp` (960x524, 46 KB). Asal: katalog nomor 32 `Whisk_a527d2fcc2c1144bd8c4f3f46f2224e8dr.webp`, ilustrasi AI. Status: boleh | Ilustrasi power supply, adaptor, kabel, dan konektor CCTV di atas meja putih |
| HiLook 2MP (/paket-cctv/hilook-2mp/), header (2026-12-21) | `public/images/ilustrasi-kotak-kamera-hilook-hikvision.webp` (960x524, 39 KB). Asal: katalog nomor 44 `display.webp`, ilustrasi AI. Status: boleh | Ilustrasi kotak kamera HiLook dan Hikvision beserta DVR di atas meja pajang |
| HiLook 5MP (/paket-cctv/hilook-5mp/), header (2026-12-21) | `public/images/ilustrasi-kamera-bullet-hikvision-hilook.webp` (960x524, 19 KB). Asal: katalog nomor 6 `Hikvision vs HiLook.webp`, ilustrasi AI. Status: boleh | Ilustrasi kamera bullet Hikvision dan kamera bullet HiLook yang saling berhadapan |
| Hikvision 2MP (/paket-cctv/hikvision-2mp/), header (2026-12-21) | `public/images/ilustrasi-kamera-dvr-hikvision.webp` (960x524, 41 KB). Asal: katalog nomor 36 `Whisk_d737f0f5da4ecca8ebf487f9d0457239dr.webp`, ilustrasi AI. Status: boleh | Ilustrasi kamera bullet Hikvision dengan kotaknya, DVR, power supply, dan kabel di atas meja kayu |
| Hikvision 5MP (/paket-cctv/hikvision-5mp/), header (2026-12-21) | `public/images/ilustrasi-dvr-dan-kamera-hilook-hikvision.webp` (960x524, 34 KB). Asal: katalog nomor 83 `jasa-pasang-cctv-tangerang.webp`, ilustrasi AI (model DVR di gambar fiktif, keterangan menyebut tidak sama dengan isi paket). Status: boleh | Ilustrasi DVR HiLook dan Hikvision dengan kamera, gulungan kabel, dan konektor |
| Area (/area/), header (2026-12-21) | `public/images/kamera-cctv-dinding-kemayoran.webp` (960x540, 14 KB). Asal: katalog nomor 52 `foto jasa pasang cctv kemayoran.webp`, foto asli, watermark diganti (posisi manual kiri atas). Status: boleh | Kamera CCTV terpasang di dinding atas bangunan dengan pipa kabel, di Kemayoran |
| Kontak (/kontak/), header (2026-12-21) | `public/images/kamera-cctv-bullet-plafon-tebet.webp` (960x540, 7 KB). Asal: katalog nomor 77 `jasa pasang cctv tebet.webp`, foto asli, watermark diganti (posisi manual kanan bawah). Status: boleh | Kamera CCTV bullet putih terpasang di sudut plafon, di Tebet |
| Harga pasang CCTV 8 kamera (/harga-pasang-cctv-8-kamera/), setelah tabel harga | `public/images/kamera-cctv-dan-jalur-kabel-gudang.webp` (960x540, 25 KB). Asal: katalog #147 `43-pasang-cctv-ip-camera-dinding-gudang-kabel-rapi.webp`, foto asli. Watermark diganti pada salinan. Status: boleh sebagai contoh jalur kabel, bukan isi paket | Kamera CCTV di dinding gudang dengan kabel mengarah ke bagian atas dinding |
| Harga pasang CCTV 16 kamera (/harga-pasang-cctv-16-kamera/), setelah tabel harga (2026-12-30) | `public/images/monitor-cctv-gudang-16-kamera.webp` (960x523). Asal: katalog #148 `44-pasang-cctv-gudang-logistik-16-kamera-monitor.webp`, foto asli. Pada salinan: watermark diganti (posisi manual kiri bawah), orang dan kendaraan dekat diburamkan, bingkai monitor dipotong. Status: boleh (pemilik 2026-12-30) | Monitor menampilkan 16 rekaman CCTV sekaligus dari gudang, ruang kerja, lorong, tangga, dan halaman |
| Harga pasang CCTV 4 kamera (/harga-pasang-cctv-4-kamera/), setelah tabel harga (2026-12-30) | `public/images/monitor-cctv-rumah-4-kamera.webp` (960x540). Asal: katalog #114 `10-pasang-cctv-rumah-4-kamera-1080p.webp`, foto asli. Pada salinan: watermark diganti (posisi manual kanan bawah), pelat motor dan merek AC diburamkan. Status: boleh (brief disetujui pemilik 2026-12-30) | Layar monitor menampilkan empat rekaman CCTV rumah: jalan depan, taman samping, carport, dan area belakang |
| Pasang CCTV rumah (/pasang-cctv-rumah/), titik kamera (2026-12-30) | `public/images/sudut-kamera-teras-dan-halaman-belakang-rumah.webp`. Asal: katalog #164 `61-pemasangan-cctv-rumah-tinggal-4-kamera-indoor-taman.webp`, foto asli. Hanya dua tampilan atas yang dipakai, sehingga orang dan watermark tidak masuk potongan. Status: boleh (pemilik 2026-12-30: pakai foto yang tersedia) | Dua tampilan kamera CCTV rumah: teras depan dengan tangga dan taman, serta halaman belakang dengan tangga putar dan pintu dapur |
| Pasang CCTV rumah (/pasang-cctv-rumah/), ruang tamu (2026-12-30) | `public/images/sudut-kamera-ruang-tamu-rumah.webp`. Asal: katalog #157 `54-pemasangan-cctv-rumah-tinggal-ruang-tamu-taman.webp`, foto asli. Dipotong ke tampilan utama, sehingga orang, kanal kosong, dan watermark tidak masuk. Status: boleh (pemilik 2026-12-30: pakai foto yang tersedia) | Tampilan kamera CCTV di ruang tamu dengan sofa biru, menghadap pintu depan yang terbuka |
| Pasang CCTV rumah (/pasang-cctv-rumah/), jalur kabel (2026-12-30) | `public/images/kamera-dome-dan-jalur-kabel-dinding.webp`. Asal: katalog #53 `foto jasa pasang cctv kembangan.webp`, foto asli. Watermark diganti pada salinan. Status: boleh (pemilik 2026-12-30: pakai foto yang tersedia) | Kamera CCTV dome putih di dinding dalam ruangan dekat AC, dengan jalur kabel tertutup di sudut dinding |
| Pasang CCTV rumah (/pasang-cctv-rumah/), pantau dari HP (2026-12-30) | `public/images/pantau-cctv-rumah-dari-hp.webp`. Asal: katalog #173 `70-pasang-cctv-bisa-dipantau-lewat-hp-proyek-rumah-16-kamera.webp`, foto asli. Watermark diganti, satu orang diburamkan, dan merek monitor dipotong pada salinan. Status: boleh (pemilik 2026-12-30: pakai foto yang tersedia) | HP menampilkan rekaman kamera CCTV rumah yang sama dengan monitor di belakangnya |
| Pasang CCTV ruko (/pasang-cctv-ruko/), titik depan (2026-12-30) | `public/images/sudut-kamera-bongkar-muat-toko.webp`. Asal: katalog #163 `60-pemasangan-cctv-toko-material-bangunan-4-kamera.webp`, foto asli. Dipotong ke satu kanal tanpa watermark, orang diburamkan. Status: boleh (pemilik 2026-12-30: pakai foto yang tersedia) | Tampilan kamera CCTV depan toko bangunan dengan truk kuning yang sedang membongkar semen |
| Pasang CCTV ruko (/pasang-cctv-ruko/), meja kasir (2026-12-30) | `public/images/sudut-kamera-meja-kasir-toko.webp`. Asal: katalog #89 `monitor hasil jasa pasang cctv pulo gadung.webp`, foto asli. Dipotong ke kanal utama tanpa watermark dan merek monitor, orang diburamkan. Status: boleh (pemilik 2026-12-30: pakai foto yang tersedia) | Tampilan kamera CCTV dari atas meja kasir toko, dengan rak produk di sampingnya |
| Pasang CCTV ruko (/pasang-cctv-ruko/), etalase (2026-12-30) | `public/images/sudut-kamera-etalase-warung-ruko.webp`. Asal: katalog #91 `monitoring jasa pasang cctv cibubur.webp`, foto asli. Dipotong ke satu kanal tanpa watermark dan papan nama, orang diburamkan. Status: boleh (pemilik 2026-12-30: pakai foto yang tersedia) | Tampilan kamera CCTV di tempat makan, menghadap etalase makanan dan meja panjang berwarna merah |
| Pasang CCTV ruko (/pasang-cctv-ruko/), monitor (2026-12-30) | `public/images/monitor-dan-kamera-cctv-di-toko.webp`. Asal: katalog #67 `hasil jasa pasang cctv cikupa.webp`, foto asli. Dipotong sehingga watermark tidak masuk. Status: boleh (pemilik 2026-12-30: pakai foto yang tersedia) | Monitor CCTV terpasang di tiang tengah toko kelontong, dengan satu kamera dome di sudut plafon |
| Pasang CCTV kantor (/pasang-cctv-kantor/), lobi (2026-12-30) | `public/images/sudut-kamera-lobi-gedung.webp`. Asal: katalog #247 `Modern Lobby CCTV with Construction View.webp`, foto asli. Orang diburamkan. Asal pekerjaan belum dikonfirmasi, jadi keterangan tidak menyebut hasil pemasangan kami. Status: boleh (pemilik 2026-12-30: pakai foto yang tersedia) | Tampilan kamera CCTV di lobi gedung dengan pilar dan deretan pintu kaca |
| Pasang CCTV kantor (/pasang-cctv-kantor/), pembagian titik (2026-12-30) | `public/images/enam-tampilan-kamera-cctv-kantor.webp`. Asal: katalog #174 `71-pemasangan-cctv-kantor-12-kamera-hikvision.webp`, foto asli. Dipotong ke enam kanal tanpa watermark, orang diburamkan. Status: boleh (pemilik 2026-12-30: pakai foto yang tersedia) | Enam tampilan kamera CCTV kantor: halaman depan, gerbang, samping bangunan, dan tiga ruang kerja |
| Pasang CCTV kantor (/pasang-cctv-kantor/), aturan rekaman (2026-12-30) | `public/images/kamera-dome-plafon-ruang-kantor.webp`. Asal: katalog #96 `pelajari poe switch untuk cctv.webp`, foto asli. Watermark diganti pada salinan. Status: boleh (pemilik 2026-12-30: pakai foto yang tersedia) | Kamera CCTV dome putih terpasang di sudut plafon ruangan |
| Pasang CCTV kantor (/pasang-cctv-kantor/), alat perekam (2026-12-30) | `public/images/perekam-dan-monitor-cctv-kantor.webp`. Asal: katalog #74 `instalasi-nvr-hikvision-monitor-kantor.webp`, foto asli. Watermark diganti dan merek monitor diburamkan pada salinan. Status: boleh (pemilik 2026-12-30: pakai foto yang tersedia) | Alat perekam CCTV di atas meja dengan monitor yang menampilkan rekaman ruang kerja dan halaman kantor |
| Blog CCTV (/blog/) | `public/images/kamera-dome-di-sudut-plafon.webp` (960x540, 10 KB). Foto asli katalog #58 `foto ongkos pasang cctv per titik.webp`. Watermark diganti pada salinan. Status: boleh | Kamera dome putih terpasang di sudut plafon ruangan |
| Perbedaan CCTV 2MP dan 5MP (/blog/perbedaan-cctv-2mp-dan-5mp/), gambar pembuka | `public/images/kamera-dome-di-sudut-ruangan.webp` (960x540, 9 KB); foto asli katalog #76 `jasa pasang cctv pulo gadung.webp`. Watermark diganti pada salinan. Status: boleh; bukan sampel rekaman | Kamera dome putih terpasang di pertemuan dinding dan plafon ruangan |
| Perbedaan CCTV 2MP dan 5MP, bagian posisi dan cahaya | `public/images/ilustrasi-sudut-pantau-kamera-dome.webp` (960x524, 37 KB); ilustrasi AI katalog #1 `7 Jenis Kamera CCTV dan Fungsinya Panduan Lengkap.webp`. Status: boleh dengan keterangan Ilustrasi | Ilustrasi kamera dome di plafon menghadap area meja dalam ruangan |
| Perbedaan DVR dan NVR, pembuka | `public/images/perekam-cctv-di-bawah-monitor.webp` (960x428, 23 KB), foto asli katalog #170 `67-paket-nvr-hikvision-monitor-set-pasang-cctv.webp`. Layar, merek monitor, dan watermark tidak masuk potongan. Status: boleh | Perekam CCTV hitam di bawah dudukan monitor dengan tetikus di atasnya |
| Perbedaan DVR dan NVR, identifikasi kamera | `public/images/kamera-dome-di-bawah-balok.webp` (960x540, 11 KB), foto asli katalog #95 `pelajari cara backup rekaman cctv.webp`. Watermark diganti pada salinan. Status: boleh | Kamera dome putih terpasang di bawah balok plafon |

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


## Hero beranda (diganti 2026-12-20)
- File: `public/images/ilustrasi-kamera-cctv-outdoor-rumah.webp` (800x600, 51 KB). Asal: katalog nomor 13 `Rainy Night Security Camera.webp`, ilustrasi AI, dipotong ke 4:3 (x 300 sampai 1200).
- Isi: kamera bullet berlogo Hikvision di dinding, rumah dan mobil di latar, malam hujan. Pelat mobil tidak terbaca, tanpa orang.
- Status: boleh (ilustrasi umum). Keterangan di halaman: "Ilustrasi kamera CCTV outdoor di depan rumah".
- Alt: Ilustrasi kamera CCTV bullet outdoor terpasang di dinding depan rumah pada malam hari saat hujan.
- Pengganti `ilustrasi-pasang-cctv-rumah.svg` (2026-10-31). File SVG itu rusak (hanya 6 byte) sehingga gambar hero tidak tampil di situs, lalu dihapus.
- Foto lama `kotak-kamera-hilook-turbo-hd.webp` masih ada di `public/images/` tapi tidak dipakai di beranda.


## Halaman Tentang (/tentang/), diperbarui 2026-10-31
Pemilik meminta gambar dari daftar ini dipakai. Dari bagian A dipilih 3 foto produk tanpa orang. Foto diambil dengan `node scripts/ambil-gambar.mjs` dan hanya tampil bila file sudah ada di `public/images/`.

| File lokal | Asal | Alt |
|---|---|---|
| `isi-paket-cctv-hikvision-turbo-hd.webp` | `cctv123_2.webp` | Isi paket CCTV Hikvision Turbo HD: kamera, DVR, hard disk, power supply, dan kabel |
| `tumpukan-kotak-kamera-hikvision.webp` | `gb123123.webp` | Tumpukan kotak kamera CCTV Hikvision |
| `dua-kamera-dome-hilook.webp` | `cctvgo_4.webp` (nama diganti, wajib bebas "cctvgo") | Dua kamera dome CCTV HiLook |

Tidak dipakai: foto di meja toko (mirip foto pertama), foto kamera di tiang (belum jelas hasil pemasangan siapa), semua tangkapan layar rekaman (ada orang atau interior pihak lain), bagian C (buatan AI), bagian D (merek di luar stats.md).


## Gudang, survei, dan tiga artikel (2026-12-30)

Watermark lama diganti atau terpotong. Orang dan pelat diburamkan atau dipotong keluar dari gambar.

| File lokal | Asal | Halaman |
|---|---|---|
| `rak-pallet-dan-jalur-pipa-di-gudang.webp` | `46-pemasangan-cctv-area-gudang-rak-pallet.webp` | /pasang-cctv-gudang/ |
| `sudut-kamera-ruang-simpan-peralatan.webp` | `02-jasa-pasang-cctv-gudang-peralatan.webp` | /pasang-cctv-gudang/ |
| `monitor-cctv-halaman-pabrik-malam-hari.webp` | `51-pemasangan-cctv-pabrik-workshop-outdoor-malam.webp` | /pasang-cctv-gudang/ |
| `monitor-cctv-gudang-malam-hari.webp` | `kamera cctv ptz.webp` | /pasang-cctv-gudang/ |
| `sudut-kamera-halaman-luas-dan-taman.webp` | `hasil jasa pasang cctv karawaci.webp` | /survei-lokasi-gratis/ |
| `kamera-di-sudut-plafon-dengan-jalur-kabel.webp` | `foto teknisi cctv panggilan.webp` | /survei-lokasi-gratis/ |
| `sambungan-kabel-di-belakang-monitor-cctv.webp` | `monitoring jasa pasang cctv cakung.webp` | /blog/kabel-cctv-coaxial-vs-utp/ |
| `kamera-outdoor-dan-kabel-di-dinding-luar.webp` | `59-jasa-pasang-cctv-outdoor-tiang-pagar-bullet-camera.webp` | /blog/kabel-cctv-coaxial-vs-utp/ |
| `rekaman-berwarna-jalan-taman-malam.webp` | `22-pasang-cctv-outdoor-taman-samping-malam-hari.webp` | /blog/cctv-malam-hari/ |
| `rekaman-inframerah-hitam-putih-gang-malam.webp` | `65-pasang-cctv-gang-perumahan-night-vision-malam.webp` | /blog/cctv-malam-hari/ |
| `ilustrasi-kamera-bullet-outdoor-di-dinding.webp` | `cctv-outdoor-tahan-hujan-terbaik.webp` | /blog/cctv-indoor-dan-outdoor/ |
| `kamera-dome-di-plafon-dalam-ruangan.webp` | `foto jasa tarik kabel cctv.webp` | /blog/cctv-indoor-dan-outdoor/ |


## Galeri beranda (2026-12-30)

Enam foto pekerjaan, 800x450. Keterangan hanya menyebut yang terlihat di foto. Watermark lama diganti atau dipotong, pelat dan orang diburamkan.

| File lokal | Asal |
|---|---|
| `galeri-cctv-rumah-16-kamera.webp` | `bedakan hardisk cctv wd purple vs skyhawk.webp` |
| `galeri-cctv-sekolah-halaman-dan-koridor.webp` | `41-pemasangan-cctv-sekolah-12-kamera-halaman-koridor.webp` |
| `galeri-cctv-dapur-usaha-kuliner.webp` | `04-pasang-cctv-dapur-komersial-stainless.webp` |
| `galeri-cctv-ruang-makan-restoran.webp` | `17-instalasi-cctv-ip-camera-ruang-makan.webp` |
| `galeri-cctv-jalan-lingkungan-perumahan.webp` | `07-pemasangan-cctv-outdoor-rumah-jalan-lingkungan.webp` |
| `galeri-cctv-monitor-dinding-13-kamera.webp` | `hikvision 1.webp` |


## Lima artikel (2026-12-30, gelombang kedua)

| File lokal | Asal |
|---|---|
| `rekaman-cctv-buram-karena-pantulan-cahaya.webp` | `20-pasang-cctv-outdoor-area-depan-malam.webp` |
| `monitor-cctv-dengan-dua-kanal-tanpa-gambar.webp` | `jasa pasang cctv kuningan.webp` |
| `monitor-cctv-di-dudukan-dalam-ruangan.webp` | `hilook 1.webp` |
| `ilustrasi-pantau-cctv-lewat-aplikasi-hp.webp` | `Tampilan aplikasi Hik-Connect untuk monitoring CCTV dari HP.webp` |
| `ilustrasi-kamera-wifi-di-meja-ruang-tamu.webp` | `Whisk_9307773427568b4b2384bd3fe419f320dr.webp` |
| `kamera-wifi-di-sudut-plafon.webp` | `foto jasa pasang cctv kemang.webp` |
| `kotak-kamera-dan-dvr-hikvision-sebelum-dipasang.webp` | `32-paket-cctv-hikvision-2mp-dvr-32-channel-siap-pasang.webp` |
| `monitor-cctv-taman-dan-kolam-saat-dicek.webp` | `24-pemasangan-cctv-area-kolam-renang-taman.webp` |
| `sudut-kamera-teras-dan-pagar-rumah.webp` | `WhatsApp Image 2018-10-12 at 03.42.39.webp` |
| `sudut-kamera-dapur-terhalang-barang-tinggi.webp` | `01-hasil-pasang-cctv-dapur-restoran.webp` |


## Ciledug dan tiga halaman layanan (2026-12-30)

Foto Ciledug dipotong supaya dua orang di foto tidak tampil. Foto lain di halaman itu diberi keterangan bukan dari Ciledug.

| File lokal | Asal | Halaman |
|---|---|---|
| `monitor-dan-perekam-cctv-pekerjaan-ciledug.webp` | `foto jasa pasang cctv ciledug.webp` | /jasa-pasang-cctv-ciledug/ |
| `rekaman-cctv-jalan-lingkungan-dan-gang.webp` | `berbagai jenis kabel cctv.webp` | /jasa-pasang-cctv-ciledug/ |
| `monitor-cctv-jalan-dan-halaman-bangunan.webp` | `03-pemasangan-cctv-16-kamera-hikvision.webp` | /jasa-pasang-cctv-ciledug/ |
| `monitor-cctv-rumah-banyak-ruangan.webp` | `Crisp 16-Tile CCTV Monitor Display.webp` | /jasa-pasang-cctv-ciledug/ |
| `kamera-cctv-lama-hasil-bongkaran.webp` | `42-jasa-ganti-cctv-lama-bongkar-pasang-kamera.webp` | /jasa-service-cctv/ |
| `rekaman-cctv-dengan-warna-tidak-normal.webp` | `hasil gambar cctv bergelombang.webp` | /jasa-service-cctv/ |
| `monitor-cctv-dua-kamera-dua-kanal-kosong.webp` | `rincian biaya listrik cctv per bulan.webp` | /tambah-kamera-cctv/ |
| `monitor-cctv-12-kamera-4-kanal-kosong.webp` | `05-instalasi-cctv-12-kamera-hikvision-nvr.webp` | /tambah-kamera-cctv/ |
| `memasang-ulang-kamera-di-balok-kayu.webp` | `proses jasa pasang cctv kuningan.webp` | /pindah-lokasi-cctv/ |
| `ilustrasi-perangkat-cctv-yang-ikut-dipindah.webp` | `Security_camera_system_installat…_2b47add1.webp` | /pindah-lokasi-cctv/ |


## Lima halaman Jakarta (2026-12-31)

Foto dipotong atau diburamkan supaya orang, pelat, merek lain, dan nama tempat tidak tampil. Foto Kebayoran Baru, Kalideres, dan Menteng memakai lokasi dari nama file pemilik. Foto lain diberi keterangan bukan foto khusus kota itu.

| File lokal | Asal | Halaman |
|---|---|---|
| `teknisi-memasang-kamera-di-rangka-baja-gudang.webp` | `50-teknisi-pemasangan-cctv-area-inspeksi-gudang.webp` | /jasa-pasang-cctv-jakarta-utara/ |
| `rekaman-cctv-halaman-kerja-dan-pagar-seng.webp` | `CCTVGO-Foto-01.webp` | /jasa-pasang-cctv-jakarta-utara/ |
| `monitor-cctv-halaman-truk-dan-parkir-motor.webp` | `monitoring jasa pasang cctv restoran.webp` | /jasa-pasang-cctv-jakarta-utara/ |
| `rekaman-cctv-pos-jaga-dan-palang-parkir.webp` | `CCTV View of Guardhouse Driveway.webp` | /jasa-pasang-cctv-jakarta-utara/ |
| `monitor-cctv-4-kamera-pekerjaan-kebayoran-baru.webp` | `foto jasa pasang cctv kebayoran baru.webp` | /jasa-pasang-cctv-jakarta-selatan/ |
| `rekaman-cctv-lorong-ruang-makan-restoran.webp` | `19-pemasangan-cctv-koridor-dining-restoran.webp` | /jasa-pasang-cctv-jakarta-selatan/ |
| `monitor-cctv-halaman-rumah-dengan-pohon-rindang.webp` | `CCTVGO-Foto-24.webp` | /jasa-pasang-cctv-jakarta-selatan/ |
| `rekaman-cctv-teras-kayu-di-samping-taman.webp` | `Clear CCTV Balcony View.webp` | /jasa-pasang-cctv-jakarta-selatan/ |
| `rekaman-cctv-jalan-depan-pertokoan.webp` | `68-pemasangan-cctv-pertokoan-jalan-raya-2-kamera.webp` | /jasa-pasang-cctv-jakarta-timur/ |
| `rekaman-cctv-parkir-motor-tempat-usaha.webp` | `jasa service cctv terdekat.webp` | /jasa-pasang-cctv-jakarta-timur/ |
| `rekaman-cctv-ruang-stok-dan-tangga-ruko.webp` | `39-pasang-cctv-ruko-gudang-4-kamera-jalan.webp` | /jasa-pasang-cctv-jakarta-timur/ |
| `monitor-cctv-gudang-dan-jalan-truk.webp` | `45-instalasi-cctv-gudang-dahua-16-channel.webp` | /jasa-pasang-cctv-jakarta-timur/ |
| `monitor-cctv-banyak-ruangan-pekerjaan-kalideres.webp` | `foto jasa pasang cctv kalideres.webp` | /jasa-pasang-cctv-jakarta-barat/ |
| `rekaman-cctv-meja-kasir-toko-grosir.webp` | `tampilan-kamera-cctv-toko-grosir.webp` | /jasa-pasang-cctv-jakarta-barat/ |
| `rekaman-cctv-teras-dan-motor-di-depan-rumah.webp` | `47-pasang-cctv-rumah-perumahan-carport-motor.webp` | /jasa-pasang-cctv-jakarta-barat/ |
| `monitor-cctv-di-atas-rak-dinding.webp` | `CCTVGO-Foto-28.webp` | /jasa-pasang-cctv-jakarta-barat/ |
| `monitor-cctv-rumah-dan-taman-pekerjaan-menteng.webp` | `foto jasa pasang cctv menteng.webp` | /jasa-pasang-cctv-jakarta-pusat/ |
| `rak-dinding-berisi-kabel-jaringan-kamera.webp` | `CCTVGO-Foto-16.webp` | /jasa-pasang-cctv-jakarta-pusat/ |
| `rekaman-cctv-meja-panjang-ruang-makan-privat.webp` | `35-jasa-pasang-cctv-vip-room-restoran.webp` | /jasa-pasang-cctv-jakarta-pusat/ |
| `rekaman-cctv-ruang-kerja-kantor-kecil.webp` | `69-pasang-cctv-ruang-finance-kantor-jernih.webp` | /jasa-pasang-cctv-jakarta-pusat/ |


## Lima halaman Bodetabek (2026-12-31)

Aturan sama dengan halaman Jakarta. Foto Karawaci dan Cibitung memakai lokasi dari nama file pemilik. Foto lain diberi keterangan bukan foto khusus kota itu.

| File lokal | Asal | Halaman |
|---|---|---|
| `rekaman-cctv-jalan-setapak-di-lereng.webp` | `CCTV View of Tropical Curving Walkway.webp` | /jasa-pasang-cctv-bogor/ |
| `rekaman-cctv-jalur-taman-berundak.webp` | `CCTV View of Terraced Garden Walkway.webp` | /jasa-pasang-cctv-bogor/ |
| `monitor-cctv-rumah-dengan-taman-dalam.webp` | `62-pasang-cctv-rumah-12-kamera-live-view.webp` | /jasa-pasang-cctv-bogor/ |
| `monitor-cctv-malam-area-berpohon.webp` | `CCTVGO-Foto-19.webp` | /jasa-pasang-cctv-bogor/ |
| `rekaman-cctv-jalan-samping-dan-taman-rumah.webp` | `CCTVGO-Foto-03.webp` | /jasa-pasang-cctv-depok/ |
| `monitor-cctv-rumah-baru-belum-ditempati.webp` | `CCTVGO-Foto-26.webp` | /jasa-pasang-cctv-depok/ |
| `rekaman-cctv-area-bermain-anak.webp` | `HiView CCTV Monitor Playground Grid.webp` | /jasa-pasang-cctv-depok/ |
| `monitor-cctv-rumah-ruang-makan-dan-jalan.webp` | `CCTVGO-Foto-11.webp` | /jasa-pasang-cctv-depok/ |
| `monitor-cctv-kantor-ekspedisi-pekerjaan-cibitung.webp` | `monitor hasil jasa pasang cctv cibitung.webp` | /jasa-pasang-cctv-bekasi/ |
| `monitor-cctv-ruang-produksi-dan-halaman.webp` | `26-pasang-cctv-30-channel-area-produksi-dan-taman.webp` | /jasa-pasang-cctv-bekasi/ |
| `monitor-cctv-bangunan-baru-saat-pemasangan.webp` | `CCTVGO-Foto-06.webp` | /jasa-pasang-cctv-bekasi/ |
| `panel-dinding-berisi-kabel-dan-switch.webp` | `CCTVGO-Foto-13.webp` | /jasa-pasang-cctv-bekasi/ |
| `rekaman-cctv-ruang-luas-pekerjaan-karawaci.webp` | `Jasa Pasang CCTV Karawaci Tangerang - Bergaransi Resmi & Tanpa DP.webp` | /jasa-pasang-cctv-tangerang/ |
| `rekaman-cctv-halaman-tertutup-saat-malam.webp` | `CCTVGO-Foto-07.webp` | /jasa-pasang-cctv-tangerang/ |
| `monitor-cctv-koridor-dan-halaman-siang-malam.webp` | `CCTVGO-Foto-17.webp` | /jasa-pasang-cctv-tangerang/ |
| `monitor-cctv-ruang-makan-banyak-sudut.webp` | `CCTVGO-Foto-18.webp` | /jasa-pasang-cctv-tangerang/ |
| `rekaman-cctv-lobi-dan-meja-resepsionis.webp` | `hilook 5mp.webp` | /jasa-pasang-cctv-tangerang-selatan/ |
| `monitor-cctv-kafe-kasir-dan-halaman-parkir.webp` | `28-pasang-cctv-cafe-restoran-12-kamera-hikvision.webp` | /jasa-pasang-cctv-tangerang-selatan/ |
| `monitor-cctv-kantor-dengan-garasi-dan-lorong.webp` | `CCTVGO-Foto-27.webp` | /jasa-pasang-cctv-tangerang-selatan/ |
| `monitor-cctv-carport-dan-ruang-dalam-rumah.webp` | `CCTVGO-Foto-21.webp` | /jasa-pasang-cctv-tangerang-selatan/ |


## Restoran, perumahan, dan tiga artikel (2026-12-31)

Rekaman lingkungan RW berasal dari foto berbingkai lama: bingkainya dipotong, papan nama diburamkan. Lokasi Depok terbaca di papan pos jaga.

| File lokal | Asal | Halaman |
|---|---|---|
| `rekaman-cctv-meja-kasir-dan-ruang-makan-restoran.webp` | `57-pasang-cctv-restoran-area-bar-kasir-nvr.webp` | /pasang-cctv-restoran-cafe/ |
| `rekaman-cctv-dapur-restoran-dengan-meja-stainless.webp` | `06-paket-pasang-cctv-restoran-area-dapur.webp` | /pasang-cctv-restoran-cafe/ |
| `rekaman-cctv-area-ambil-pesanan-dan-bakery.webp` | `23-pasang-cctv-area-bakery-dapur-nvr-32-channel.webp` | /pasang-cctv-restoran-cafe/ |
| `rekaman-cctv-pintu-kaca-ruang-makan-restoran.webp` | `34-pasang-cctv-ruang-makan-restoran-pintu-dining.webp` | /pasang-cctv-restoran-cafe/ |
| `rekaman-cctv-pos-jaga-lingkungan-rw-malam-hari.webp` | `Hasil Jasa Pasang CCTV (10).webp` | /pasang-cctv-perumahan/ |
| `rekaman-cctv-portal-jalan-lingkungan-malam-hari.webp` | `Hasil Jasa Pasang CCTV (12).webp` | /pasang-cctv-perumahan/ |
| `rekaman-cctv-jalan-lingkungan-pagi-hari.webp` | `Hasil Jasa Pasang CCTV (13).webp` | /pasang-cctv-perumahan/ |
| `rekaman-cctv-jalan-lurus-di-antara-rumah-warga.webp` | `Hasil Jasa Pasang CCTV (4).webp` | /pasang-cctv-perumahan/ |
| `monitor-cctv-rumah-8-kamera-pagar-dan-halaman.webp` | `14-pasang-cctv-rumah-tinggal-8-kamera.webp` | /blog/berapa-kamera-cctv-untuk-rumah/ |
| `monitor-cctv-rumah-3-kamera-garasi-dan-teras.webp` | `56-pasang-cctv-rumah-garasi-ruang-tamu-4-kamera.webp` | /blog/berapa-kamera-cctv-untuk-rumah/ |
| `ilustrasi-dvr-cctv-dengan-lampu-indikator.webp` | `DVR Beeping_ Causes and Fixes.webp` | /blog/dvr-cctv-bunyi-terus/ |
| `kotak-perekam-dan-kamera-hikvision.webp` | `stok-kamera-cctv-hikvision-nvr-switch-poe.webp` | /blog/dvr-cctv-bunyi-terus/ |
| `ilustrasi-melihat-gambar-kamera-dari-hp.webp` | `rekomendasi-cctv-wifi.webp` | /blog/cara-melihat-cctv-dari-hp/ |
| `monitor-cctv-di-meja-untuk-cek-sebelum-ke-hp.webp` | `harga paket cctv 3 kamera.webp` | /blog/cara-melihat-cctv-dari-hp/ |


## Kos, sekolah, dan tiga artikel (2026-12-31)

| File lokal | Asal | Halaman |
|---|---|---|
| `rekaman-cctv-lorong-samping-bangunan.webp` | `rekaman cctv baca plat nomor.webp` | /pasang-cctv-kos-kosan/ |
| `monitor-cctv-lorong-dan-tangga-bangunan.webp` | `52-pasang-cctv-dahua-8-channel-lorong-tangga-gedung.webp` | /pasang-cctv-kos-kosan/ |
| `rekaman-cctv-parkir-motor-di-tepi-jalan-malam.webp` | `Hasil Gambar Hikvison 5mp.webp` | /pasang-cctv-kos-kosan/ |
| `kamera-kubah-di-sudut-plafon-lorong.webp` | `foto ongkos pasang cctv per titik.webp` | /pasang-cctv-kos-kosan/ |
| `monitor-cctv-tangga-dan-ruangan-kosong.webp` | `CCTVGO-Foto-12.webp` | /pasang-cctv-sekolah/ |
| `rekaman-cctv-jalan-di-depan-gerbang.webp` | `Hasil Jasa Pasang CCTV (14).webp` | /pasang-cctv-sekolah/ |
| `rekaman-cctv-selasar-dengan-pagar-dan-taman.webp` | `CCTV View of Landscaped Walkway.webp` | /pasang-cctv-sekolah/ |
| `rekaman-cctv-area-turun-penumpang-di-depan-gedung.webp` | `21-jasa-pasang-cctv-lobi-pintu-masuk-gedung.webp` | /pasang-cctv-sekolah/ |
| `monitor-cctv-menampilkan-gambar-langsung.webp` | `penyebab cctv tidak merekam.webp` | /blog/cctv-tidak-merekam/ |
| `ilustrasi-perekam-cctv-dan-sambungan-kabel.webp` | `Whisk_ac5f9b73b59f888ac054c7542c0d79b7dr.webp` | /blog/cctv-tidak-merekam/ |
| `teknisi-memeriksa-kamera-luar-dengan-tangga.webp` | `58-teknisi-pasang-cctv-outdoor-pagar-rumah.webp` | /blog/cara-merawat-cctv/ |
| `rekaman-cctv-ranting-bunga-mulai-menutupi-gambar.webp` | `Hasil Jasa Pasang CCTV (5).webp` | /blog/cara-merawat-cctv/ |
| `ilustrasi-memasang-kamera-wifi-sendiri.webp` | `jasa-pasang-cctv-apartemen.webp` | /blog/pasang-cctv-sendiri/ |
| `teknisi-menarik-kabel-kamera-di-plafon.webp` | `teknisi-pasang-cctv-dome-plafon-rumah.webp` | /blog/pasang-cctv-sendiri/ |


## Pabrik, hotel, dan tiga artikel (2026-12-31)

| File lokal | Asal | Halaman |
|---|---|---|
| `monitor-cctv-gudang-barang-dan-palet.webp` | `Hikvision Warehouse CCTV Monitor Wall.webp` | /pasang-cctv-pabrik/ |
| `dua-monitor-cctv-di-meja-pengawas.webp` | `CCTVGO-Foto-29.webp` | /pasang-cctv-pabrik/ |
| `switch-jaringan-untuk-kamera-di-atas-lemari.webp` | `CCTVGO-Foto-09.webp` | /pasang-cctv-pabrik/ |
| `rekaman-cctv-area-pembangunan-malam-hari.webp` | `Nighttime Construction Site Surveillance.webp` | /pasang-cctv-pabrik/ |
| `rekaman-cctv-jalur-kedatangan-tamu-malam-hari.webp` | `13-pasang-cctv-outdoor-area-drop-off-malam.webp` | /pasang-cctv-hotel/ |
| `rekaman-cctv-meja-panjang-di-teras.webp` | `09-jasa-pemasangan-cctv-restoran-multi-kamera.webp` | /pasang-cctv-hotel/ |
| `teknisi-menarik-kabel-kamera-pada-malam-hari.webp` | `CCTVGO-Foto-14.webp` | /pasang-cctv-hotel/ |
| `monitor-cctv-gedung-dengan-parkir-tangga-dan-lobi.webp` | `30-pemasangan-cctv-kantor-gedung-25-kamera.webp` | /pasang-cctv-hotel/ |
| `kamera-cctv-luar-di-ujung-tiang.webp` | `WhatsApp Image 2026-09-26 at 00.22.20.webp` | /blog/tinggi-pemasangan-cctv/ |
| `rekaman-cctv-terlalu-tinggi-terlihat-atap-rumah.webp` | `Hasil Jasa Pasang CCTV (9).webp` | /blog/tinggi-pemasangan-cctv/ |
| `teknisi-membuka-menu-perekam-di-layar.webp` | `CCTVGO-Foto-02.webp` | /blog/cara-menyalin-rekaman-cctv/ |
| `rekaman-cctv-meja-kerja-untuk-disalin.webp` | `harga jasa pasang cctv 2 jutaan.webp` | /blog/cara-menyalin-rekaman-cctv/ |
| `rekaman-cctv-jalan-dengan-teras-rumah-warga.webp` | `Hasil Jasa Pasang CCTV (8).webp` | /blog/aturan-pasang-cctv/ |
| `rekaman-cctv-jalan-umum-di-depan-rumah.webp` | `Hasil Jasa Pasang CCTV (3).webp` | /blog/aturan-pasang-cctv/ |

## Toko dan empat artikel (2026-12-31)

| File lokal | Asal | Halaman |
|---|---|---|
| `rekaman-cctv-halaman-toko-bahan-bangunan.webp` | `55-pasang-cctv-toko-bangunan-hasil-jernih-siang.webp` | /pasang-cctv-toko/ |
| `rekaman-cctv-rak-pajangan-di-dinding.webp` | `18-pasang-cctv-cafe-bar-ip-camera-nvr.webp` | /pasang-cctv-toko/ |
| `ilustrasi-memantau-toko-dari-hp.webp` | `Whisk_2c11236f8ca1e118b2a4ad1e297297dedr.webp` | /pasang-cctv-toko/ |
| `monitor-cctv-ruang-usaha-sebelum-dibuka.webp` | `CCTVGO-Foto-10.webp` | /pasang-cctv-toko/ |
| `ilustrasi-dvr-di-rak-dengan-lampu-menyala.webp` | `Whisk_088b5785edd98ac85f5460989878fe55dr.webp` | /blog/tempat-dvr-cctv/ |
| `layar-cctv-dengan-puluhan-kanal.webp` | `CCTVGO-Foto-22.webp` | /blog/ups-untuk-cctv/ |
| `monitor-cctv-dua-kanal-bertuliskan-no-video.webp` | `48-pasang-cctv-toko-kantor-kecil-4-channel.webp` | /blog/cctv-no-video/ |
| `ilustrasi-memeriksa-sambungan-belakang-kamera.webp` | `Whisk_6e513ff38006950a991490bfdc11c2fddr.webp` | /blog/cctv-no-video/ |
| `monitor-cctv-sudut-carport-dan-jalan-malam.webp` | `hasil kamera cctv ptz.webp` | /blog/jenis-kamera-cctv/ |
| `kamera-bullet-dengan-braket-dinding.webp` | `hiview (1).webp` | /blog/jenis-kamera-cctv/ |
| `switch-jaringan-kamera-dengan-lampu-menyala.webp` | `CCTVGO-Foto-15.webp` | /blog/ups-untuk-cctv/ |
| `rekaman-cctv-ruangan-dengan-lemari-tv.webp` | `31-pasang-cctv-indoor-ruangan-hasil-jernih.webp` | /blog/tempat-dvr-cctv/ |

## Lima artikel: analog dan IP, diretas, deteksi gerak, suara, kabel rapi (2026-12-31)

| File lokal | Asal | Halaman |
|---|---|---|
| `monitor-cctv-empat-kamera-sinyal-analog-hd.webp` | `CCTVGO-Foto-23.webp` | /blog/cctv-analog-dan-ip/ |
| `ilustrasi-kabel-jaringan-biru-di-perekam-nvr.webp` | `Whisk_9592fce422452c3b7c749e4f7961e8cadr.webp` | /blog/cctv-analog-dan-ip/ |
| `ilustrasi-menyiapkan-kamera-wifi-baru.webp` | `Whisk_3cf970cf278f9d09c4f403aa817f615adr.webp` | /blog/cctv-diretas/ |
| `ilustrasi-memeriksa-kamera-pagar-dari-hp.webp` | `Whisk_55fa3d1e9479e2d9c7947399f628d962dr.webp` | /blog/cctv-diretas/ |
| `rekaman-cctv-gerbang-parkir-siang-hari.webp` | `WhatsApp Image 2026-10-15 at 13.37.37.webp` | /blog/deteksi-gerak-cctv/ |
| `rekaman-cctv-tembok-bata-yang-dibangun-malam-hari.webp` | `WhatsApp Image 2026-10-15 at 13.12.15.webp` | /blog/deteksi-gerak-cctv/ |
| `rekaman-cctv-meja-penerima-tamu-malam-hari.webp` | `11-cctv-malam-hari-jernih-jasa-pasang-cctv.webp` | /blog/cctv-merekam-suara/ |
| `rekaman-cctv-ruangan-dengan-dinding-kaca.webp` | `37-pasang-cctv-area-samping-reception-malam.webp` | /blog/cctv-merekam-suara/ |
| `ilustrasi-kabel-berantakan-di-atas-meja.webp` | `apa bedanya DVR dan NVR CCTV.webp` | /blog/kabel-cctv-rapi/ |
| `ilustrasi-menarik-kabel-lewat-lubang-plafon.webp` | `Whisk_19473af7a900e72a3664e927f9573184dr.webp` | /blog/kabel-cctv-rapi/ |

## Proyek, parkiran, salon, dan tujuh artikel (2026-12-31)

| File lokal | Asal | Halaman |
|---|---|---|
| `rekaman-cctv-proyek-lantai-kayu-dan-perancah.webp` | `CCTV Deck Renovation with Workers.webp` | /pasang-cctv-proyek/ |
| `rekaman-cctv-jalur-pejalan-di-lokasi-proyek.webp` | `CCTV View of Modern Construction Walkway.webp` | /pasang-cctv-proyek/ |
| `rekaman-cctv-teras-saat-pekerjaan-akhir.webp` | `Daytime CCTV Terrace Work Scene.webp` | /pasang-cctv-proyek/ |
| `monitor-cctv-lima-kamera-di-bangunan-yang-direnovasi.webp` | `CCTVGO-Foto-05.webp` | /pasang-cctv-proyek/ |
| `rekaman-cctv-parkir-motor-dan-mobil-malam-hari.webp` | `hikvision5mp.webp` | /pasang-cctv-parkiran/ |
| `ilustrasi-halaman-parkir-kantor-pagi-hari.webp` | `cctv123 (1).webp` | /pasang-cctv-parkiran/ |
| `ilustrasi-memasang-kamera-di-tiang-parkiran.webp` | `Whisk_bcd1a3ffcb4625e9994481dfc61bb786dr.webp` | /pasang-cctv-parkiran/ |
| `monitor-cctv-halaman-dan-kendaraan-saat-hujan.webp` | `CCTVGO-Foto-25.webp` | /pasang-cctv-parkiran/ |
| `monitor-cctv-ruang-salon-banyak-sudut.webp` | `foto kamera fisheye 360.webp` | /pasang-cctv-salon/ |
| `monitor-cctv-kursi-dan-cermin-salon.webp` | `hasil jasa pasang cctv perumahan.webp` | /pasang-cctv-salon/ |
| `ilustrasi-peralatan-teknisi-di-lokasi-pemasangan.webp` | `Tim teknisi profesional memasang kamera CCTV outdoor.webp` | /pasang-cctv-salon/ |
| `ilustrasi-kamera-kecil-di-ruang-usaha.webp` | `featured-cara-memasang-cctv-sendiri-1024x538.webp` | /pasang-cctv-salon/ |
| `ilustrasi-kamera-hilook-di-dinding-luar.webp` | `harga-cctv-hilook.webp` | /blog/hilook-vs-hikvision/ |
| `ilustrasi-perangkat-hikvision-kamera-dan-dvr.webp` | `harga-paket-cctv-16-kamera.webp` | /blog/hilook-vs-hikvision/ |
| `rekaman-cctv-jalan-lurus-jauh-dan-dekat.webp` | `Hasil Jasa Pasang CCTV (7).webp` | /blog/jarak-pandang-cctv/ |
| `kamera-cctv-kecil-di-bawah-atap.webp` | `kontak cctvgo.webp` | /blog/jarak-pandang-cctv/ |
| `ilustrasi-kotak-sambungan-di-tiang-terbuka.webp` | `Telecom Technician Servicing Utility Box.webp` | /blog/cctv-kena-petir/ |
| `ilustrasi-kamera-luar-di-dinding-dekat-kabel-jalan.webp` | `Technician_installing_security_c…_3ba0cf61.webp` | /blog/cctv-kena-petir/ |
| `dvr-cctv-dengan-mouse-dan-adaptor.webp` | `hiview (6).webp` | /blog/lupa-password-cctv/ |
| `ilustrasi-layar-pemantauan-cctv-kantor.webp` | `jasa-pasang-cctv-depok.webp` | /blog/lupa-password-cctv/ |
| `ilustrasi-perangkat-cctv-lengkap-dengan-hard-disk.webp` | `harga-paket-cctv-8-kamera.webp` | /blog/komponen-cctv/ |
| `ilustrasi-kamera-dan-perekam-dengan-konektor-kabel.webp` | `cctv-ip-vs-analog-perbandingan.webp` | /blog/komponen-cctv/ |
| `monitor-cctv-empat-sudut-jalan-depan-rumah.webp` | `Hasil Jasa Pasang CCTV (1).webp` | /blog/cctv-saat-mudik/ |
| `monitor-cctv-carport-tangga-dan-ruang-keluarga.webp` | `CCTVGO-Foto-20.webp` | /blog/cctv-saat-mudik/ |
| `monitor-cctv-puluhan-sudut-tempat-usaha.webp` | `25-paket-pasang-cctv-hikvision-nvr-20-channel.webp` | /blog/cctv-banyak-cabang/ |
| `layar-cctv-dua-puluh-empat-gambar-berwarna.webp` | `33-pemasangan-cctv-rumah-besar-24-kamera-indoor.webp` | /blog/cctv-banyak-cabang/ |

## Area Tangerang Raya, apartemen, masjid, dan tiga layanan (2026-12-31)

Hanya gambar utama yang baru. Gambar lain di halaman ini memakai ulang gambar yang sudah tercatat di atas.

| File lokal | Asal | Halaman |
|---|---|---|
| `ilustrasi-bongkar-muat-barang-di-gudang.webp` | `hero-gudang.webp` | /jasa-pasang-cctv-kabupaten-tangerang/ |
| `monitor-cctv-dua-puluh-kanal-rumah-dan-halaman.webp` | `hasil jasa pasang cctv minimarket.webp` | /jasa-pasang-cctv-bsd-serpong/ |
| `monitor-cctv-rumah-besar-dengan-kebun-luas.webp` | `27-instalasi-cctv-24-channel-nvr-ip-camera.webp` | /jasa-pasang-cctv-bintaro/ |
| `ilustrasi-atap-rumah-dan-kabel-di-permukiman-padat.webp` | `Teknisi_CCTVGO_Pemasangan_CCTV_Jabodetabek_8f5a5136.webp` | /jasa-pasang-cctv-pamulang/ |
| `ilustrasi-kamera-di-rak-warung-kelontong.webp` | `Whisk_3193f5adb328c21b78d47acb4cb1ba2edr.webp` | /jasa-pasang-cctv-ciputat/ |
| `ilustrasi-kamera-kecil-di-kusen-jendela-kamar.webp` | `rekomendasi-cctv-indoor.webp` | /pasang-cctv-apartemen/ |
| `monitor-cctv-halaman-luas-dan-jalur-masuk.webp` | `monitoring ups untuk cctv.webp` | /pasang-cctv-masjid/ |
| `ilustrasi-mengganti-kamera-di-teras-rumah.webp` | `Whisk_4709d519474f35795384615b138dd63fdr.webp` | /upgrade-cctv-lama/ |
| `ilustrasi-gambar-cctv-toko-di-layar-hp.webp` | `rekomendasi-cctv-night-vision.webp` | /jasa-setting-cctv-ke-hp/ |
| `ilustrasi-rak-dvr-dengan-kabel-dan-lampu-hijau.webp` | `rekomendasi-cctv-murah.webp` | /ganti-hard-disk-cctv/ |

## Merek, informasi, dan artikel posisi kamera (2026-12-31)

Hanya gambar utama yang baru.

| File lokal | Asal | Halaman |
|---|---|---|
| `ilustrasi-ragam-bentuk-kamera-hikvision.webp` | `hiview (5).webp` | beranda (kartu paket) |
| `ilustrasi-kamera-dan-dvr-hilook.webp` | `CCTV Depok_ Trusted Security Solutions.webp` | beranda (kartu paket) |
| `ilustrasi-empat-kamera-dan-dvr-loewix.webp` | `Premium Loewix CCTV Security Package.webp` | beranda (kartu paket) |
| `ilustrasi-gambar-malam-berwarna-dan-hitam-putih.webp` | `cctv colorvu vs ir (1).webp` | belum dipakai lagi (halaman dihapus 2027-01-02) |
| `rak-berisi-kotak-kamera-dan-dvr-hikvision.webp` | `lokasi fisik toko cctv jakarta.webp` | /garansi-cctv/ |
| `ilustrasi-petugas-survei-membawa-papan-catatan.webp` | `Teknisi_CCTVGO_Survei_Lokasi_Jabodetabek_983da8f0.webp` | /cara-pemesanan/ |
| `ilustrasi-deretan-kamera-cctv-di-meja-pamer.webp` | `Whisk_7db216a3f22786e9ab04f310c87006b3dr.webp` | /faq/ |
| `ilustrasi-papan-checklist-di-samping-kamera.webp` | `CCTV Installation Checklist Guide.webp` | /checklist-survei-cctv/ |
| `ilustrasi-meja-kerja-dengan-komputer-dan-monitor.webp` | `CCTV Control Room Technician Monitoring Feeds.webp` | /kebijakan-privasi/ |
| `monitor-cctv-tangga-lorong-dan-ruang-kosong-rumah.webp` | `CCTVGO-Foto-04.webp` | /blog/posisi-pemasangan-cctv-rumah/ |

## Kamera WiFi, 4G, dan tenaga surya (2026-12-31)

| File lokal | Asal | Halaman |
|---|---|---|
| `kotak-kamera-wifi-ezviz-c6n.webp` | `64-kamera-cctv-wifi-ezviz-c6n-2mp-indoor.webp` | /paket-cctv-wifi/ |
| `ilustrasi-memasang-kamera-kecil-di-ruangan-kosong.webp` | `Whisk_b81839eac94480f918546191f3558996dr.webp` | /cctv-4g-tanpa-wifi/ |
| `ilustrasi-memasang-kamera-di-toko-kecil.webp` | `Whisk_dd7975134541cc89dca43ebe4ddd7870dr.webp` | /cctv-untuk-banyak-outlet/ |
| `skema-cctv-tenaga-surya-4g.webp` | Skema gambar garis buatan sendiri, bukan foto | /cctv-tenaga-surya/ |

## Skema per tipe kamera satuan (2026-12-31)

Gambar garis buatan sendiri tentang letak pemasangan. Tidak meniru bentuk produk. Ganti dengan foto asli kalau pemilik sudah punya. Foto dari internet tidak dipakai.

| File lokal | Halaman |
|---|---|
| `skema-letak-kamera-ezviz-c6n-di-ruang-tamu.webp` | /paket-cctv-wifi/ezviz-c6n/ |
| `skema-kamera-ezviz-h8c-menghadap-pagar.webp` | /paket-cctv-wifi/ezviz-h8c/ |
| `skema-kamera-jaify-m3-di-atas-kasir.webp` | /cctv-4g-tanpa-wifi/jaify-m3/ |
| `skema-kamera-jaify-s2-3g-dengan-stopkontak.webp` | /cctv-4g-tanpa-wifi/jaify-s2-3g/ |
| `skema-letak-panel-surya-jaify-s2-4gs.webp` | /cctv-4g-tanpa-wifi/jaify-s2-4gs/ |

## Ilustrasi 3D untuk kartu beranda (2027-01-01)

Dirender sendiri dengan Blender. Kameranya berdesain umum, bukan bentuk EZVIZ atau Jaify, dan diberi tanda "Ilustrasi" di gambar. Ganti dengan foto asli kalau pemilik sudah punya.

| File lokal | Kartu |
|---|---|
| `ilustrasi-kamera-wifi-luar-ruangan-berlampu.webp` | EZVIZ H8C |
| `ilustrasi-kamera-4g-di-meja-kasir-toko.webp` | Jaify M3 |
| `ilustrasi-kamera-4g-luar-dengan-stopkontak.webp` | Jaify S2-3G |
| `ilustrasi-kamera-4g-dengan-panel-surya-di-kebun.webp` | Jaify S2-4GS |
| `ilustrasi-ip-camera-switch-poe-dan-nvr.webp` | Loewix IP 4MP (kartu dan halaman) |
| `ilustrasi-kamera-kubah-ip-dan-switch-poe.webp` | Hikvision IP 2MP (kartu dan halaman) |
