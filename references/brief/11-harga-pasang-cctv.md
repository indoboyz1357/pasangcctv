# Page brief: Harga pasang CCTV (/harga-pasang-cctv/)

Roadmap nomor 11 (`references/roadmap-url.md`). Status: disetujui pemilik 2026-12-20. Disusun 2026-12-20, diperbarui 2026-12-20 dengan jawaban pemilik (bagian 11).

## 1. Dasar halaman
- Nama halaman: Harga pasang CCTV
- URL: /harga-pasang-cctv/
- Jenis halaman: layanan (pillar harga)
- Tujuan halaman: menjawab "berapa biaya pasang CCTV" dengan harga total terpasang per jumlah kamera, isi harga, dan apa yang bisa membuat total berubah, lalu mengarahkan ke survei gratis atau halaman paket.

## 2. Keyword dan intent
- Keyword utama: harga pasang cctv
- Keyword turunan (5): biaya pasang cctv, harga pasang cctv per titik, harga paket cctv (pindah dari /paket-cctv/ setelah halaman ini terindeks, keputusan pemilik 2026-12-20), harga pasang cctv rumah, harga pasang cctv jabodetabek
- Intent: membandingkan biaya sebelum memutuskan, dengan niat komersial (mencari jasa).
- Alasan intent: 10 hasil teratas berupa halaman jasa pasang yang berisi daftar harga per titik dan paket, bukan artikel informasi murni.
- Cek kanibalisasi:
  - /paket-cctv/ (keyword "paket cctv", title "Harga Paket CCTV 2 sampai 16 Kamera Terpasang"). Tumpang tindih paling besar. Pembeda: /paket-cctv/ adalah katalog per seri (tabel lengkap tiap merek). Halaman ini menjawab biaya total per jumlah kamera lintas merek, isi harga, faktor yang mengubah total, dan cara memperkirakan kabel. Tabel di halaman ini ringkas (2, 4, 8, 16 kamera), lalu menautkan ke /paket-cctv/ untuk tabel lengkap 2 sampai 16.
  - Beranda (keyword "pasang cctv"). Beranda menjawab "siapa dan layanan apa". Halaman ini menjawab "berapa".
  - Halaman 13 sampai 15 (harga 2, 8, 16 kamera) belum ada. Halaman ini menjadi induknya dan menautkan ke sana setelah halaman itu terbit.

## 3. Catatan SERP
- Sumber riset: WebSearch dan WebFetch, 2026-12-20.
- Hasil yang dianalisis (10 URL, semua halaman jasa pasang):
  - jasapasangcctv.id/berapa-harga-pasang-cctv-per-titik/ (dibuka)
  - baguscctv.com/harga-pasang-cctv-2026/ (dibuka)
  - juragancctvonline.com/harga-pasang-cctv/ (dibuka)
  - juragancctvonline.com/harga-pasang-cctv-per-titik/
  - geloraperkasa.com/cctv/biaya-pasang-cctv/
  - promocctv.com/harga-pasang-cctv-per-titik/
  - jasapasangcctv.id/berapa-biaya-jasa-pasang-cctv-per-titik/
  - baguscctv.com/biaya-pasang-cctv-per-titik-2025/
  - supras.co.id/berapa-biaya-pasang-cctv-panduan-lengkap-harga-dan-tips-2025/
  - gsi-indo.com/2025/11/19/berapa-biaya-jasa-pasang-cctv-per-titik-panduan-lengkap-terbaru/
- Topik yang dibahas hampir semua hasil: harga jasa per titik, harga paket 2, 4, 8 kamera, apa yang termasuk biaya, faktor yang memengaruhi harga, dipantau dari HP.
- Struktur H2 yang umum: harga per titik, harga per kamera tanpa pasang, harga paket terpasang, harga per merek, yang termasuk biaya, faktor harga, tips memilih, FAQ.
- Pertanyaan yang sering muncul (dari FAQ kompetitor, PAA tidak tersedia lewat alat ini): berapa harga pasang per titik, paket 4 kamera atau per titik lebih murah, berapa biaya tarik kabel per meter, apakah setting ke HP termasuk, apakah survei berbayar, apa yang tidak termasuk paket, berapa lama garansi.
- Jenis halaman yang menang: halaman jasa lokal dengan tabel harga. Hampir semua memasang tahun ("2026") di judul.
- Catatan penting: intent dominan adalah **harga per titik** (jasa saja). Kami belum punya data apakah melayani jasa saja. Lihat pertanyaan nomor 1 di bagian 11.

## 4. Celah kompetitor
- Harga paket ditulis sebagai rentang lebar (misalnya 4 kamera Rp2.800.000 sampai Rp4.500.000) tanpa merek dan tanpa spesifikasi.
- Jatah kabel per paket hampir tidak pernah disebut. Hanya satu hasil yang menyebut, dan hanya untuk paket 2 kamera.
- Isi paket tidak jelas: kapasitas DVR, hard disk, power supply, dan konektor jarang dirinci.
- Garansi dan survei disebut samar ("sesuai ketentuan", tanpa lama garansi, tanpa kepastian survei gratis).
- Beberapa halaman punya angka yang saling bertentangan di tabel yang sama, dan tanggal yang tidak cocok.

## 5. Information gain
- Harga pasti, bukan rentang, untuk 5 seri (Loewix 2MP, HiLook 2MP, Hikvision 2MP, HiLook 5MP, Hikvision 5MP) di setiap jumlah kamera. Semua diambil dari `content/packages.ts`, jadi selalu sama dengan halaman paket.
- Isi paket dirinci: kamera, DVR dengan jumlah channel, hard disk, power supply, konektor, kabel, pemasangan, dan setting ke HP (`stats.md`).
- Jatah kabel ditulis jelas: 20 meter per kamera (40 meter untuk 2 kamera sampai 320 meter untuk 16 kamera), dan kelebihannya Rp6.000 per meter (`stats.md`).
- Garansi per merek (Loewix 1 tahun, HiLook dan Hikvision 2 tahun), survei gratis, dan cara bayar (`stats.md`).
- Satu cerita nyata: "Kabel di paket biasanya cukup" (rumah 6x15 meter cukup, ruko empat lantai serta rumah, kantor, atau gudang yang luas biasanya butuh tambahan). Sumber: `stories.md` nomor 2.
- Satu opini: "Ukur jarak kabel dulu sebelum memilih paket" (`opinions.md` nomor 1).
- Bagian "kapan tidak perlu jasa kami": satu kamera di dalam ruangan tanpa kebutuhan rekaman di DVR (alasan yang sama dengan beranda, keputusan pemilik 2026-12-20).

## 6. Isi
- H1: Harga Pasang CCTV: Rincian Biaya 2 sampai 16 Kamera (51 karakter)
- Title: Harga Pasang CCTV 2027, Termasuk Alat dan Kabel | PasangCCTV (60 karakter). Tahun 2027 atas keputusan pemilik. Tahun di title wajib diganti setiap awal tahun.
- Meta description (sekitar 150 karakter, harga dari `MIN_PRICE_FORMATTED`): "Harga pasang CCTV di Jabodetabek mulai Rp2.730.000, sudah termasuk kamera, DVR, hard disk, kabel, dan pemasangan. Harga 2 sampai 16 kamera, survei gratis."
- Jawaban langsung di paragraf pertama: "Harga pasang CCTV di PasangCCTV mulai Rp2.730.000 untuk 2 kamera Loewix 2MP, dan sudah termasuk kamera, DVR, hard disk, kabel, pemasangan, serta setting ke HP." (angka diambil dari `packages.ts`, bukan diketik)
- Jumlah kata: target sekitar 1.100 sampai 1.400.
- Keyword density: target 0,8% sampai 1,2%.
- Outline:
  - H2 Harga pasang CCTV per jumlah kamera: tabel 2, 4, 8, 16 kamera x 5 seri, harga dari `packages.ts`. Tautan ke /paket-cctv/ untuk tabel lengkap 2 sampai 16 kamera.
  - H2 Apa saja yang termasuk dalam harga: daftar isi paket, jatah kabel 20 meter per kamera.
  - H2 Yang membuat harga akhir berubah: empat kategori tanpa angka (jumlah kamera, merek dan resolusi, kabel di luar jatah, kondisi lokasi yang dinilai saat survei). Tarif kabel lebih Rp6.000 per meter. Opini "ukur jarak kabel dulu" dan cerita kabel.
  - H2 Memilih merek dan resolusi: ringkas, hanya fakta `stats.md` (garansi, 2MP cukup untuk rumah, perkiraan jarak pandang 2MP sekitar 10 meter dan 5MP sekitar 15 sampai 20 meter, ColorVu dan rekam suara khusus Loewix). Tautan ke halaman seri.
  - H2 Harga jasa pasang saja (perangkat dari pelanggan): Rp250.000 per kamera untuk ongkos pemasangan. Bahan dihitung terpisah: kabel Rp6.000 per meter, konektor BNC + DC Rp10.000 per buah, power supply dan supporting device sesuai kebutuhan (tabel kecil dari `stats.md`). Menjawab intent "harga pasang cctv per titik" yang mendominasi SERP. Garansi instalasi 3 bulan. Tidak menulis survei atau setting ke HP untuk layanan ini.
  - H2 Butuh lebih dari 16 kamera: penawaran ditentukan setelah survei lokasi.
  - H2 Survei gratis dan cara bayar: tautan ke /area/ dan /kontak/.
  - H2 Kapan Anda tidak perlu jasa kami.
  - H2 Pertanyaan seputar harga pasang CCTV (FAQ).
  - Paragraf penutup memuat keyword utama dan ajakan WhatsApp.
- FAQ (dari `faq-bank.md`, disetujui): apakah harga sudah termasuk pemasangan, berapa biaya kabel di luar paket, apakah survei gratis, bagaimana cara pembayaran, berapa lama garansi. Usulan baru dari SERP (perlu persetujuan): "Berapa harga pasang CCTV per titik?" (bergantung pada jawaban pertanyaan 1), "Apakah bisa dipantau dari HP?" (jawaban dari `stats.md`: setting ke HP dan diajari melihat rekaman).

## 7. Data
- Angka dan fakta: harga semua seri (`packages.ts`), isi paket, jatah kabel, Rp6.000 per meter, garansi, survei gratis, cara bayar, area Jabodetabek, di atas 16 kamera setelah survei (`stats.md`).
- Klaim: tidak ada klaim terlarang. Tidak memakai "termurah", "terbaik", "terpercaya", "resmi", "tanpa biaya tersembunyi", lama pengerjaan, lama rekaman, cicilan.
- Cerita: `stories.md` nomor 2. Opini: `opinions.md` nomor 1.
- Byline: tidak ada (halaman layanan). Entitas Organization "PasangCCTV".

## 8. Link
- Keluar (minimal 3, kontekstual):
  - /paket-cctv/ anchor "tabel lengkap paket CCTV 2 sampai 16 kamera"
  - /paket-cctv/loewix-2mp/ anchor "paket CCTV Loewix 2MP ColorVu"
  - /paket-cctv/hilook-2mp/ anchor "paket CCTV HiLook 2MP Full HD"
  - /paket-cctv/hikvision-2mp/ anchor "paket CCTV Hikvision 2MP Full HD"
  - /area/ anchor "area survei pasang CCTV"
  - /kontak/ anchor "hubungi tim kami"
  - Halaman 13 sampai 15: ditambahkan setelah halaman itu terbit (tidak boleh ada link ke halaman yang belum ada).
- Masuk:
  - /paket-cctv/ satu kalimat di paragraf pembuka, anchor "rincian harga pasang CCTV".
  - Beranda: satu kalimat di bagian cuplikan paket, anchor "harga pasang CCTV per jumlah kamera" (disetujui pemilik 2026-12-20).
- Link eksternal: tidak ada (bukan artikel).

## 9. Gambar
- Jumlah: 1 sampai 2 (halaman harga, keputusan pemilik 2026-12-20).
- Kandidat dari `katalog-gambar.md`:
  - Foto asli (watermark diganti pasangcctv.my.id): nomor 54 atau 55, monitor 16 kanal rekaman rumah, untuk bagian tabel harga. Dipilih salah satu setelah dilihat ukuran penuh. Nama kawasan di alt hanya jika perlu.
  - Ilustrasi AI (keterangan "Ilustrasi"): nomor 64, isi paket (kamera, DVR, kotak power supply, kabel), untuk bagian "Apa saja yang termasuk".
- Alt dibuat setelah gambar dilihat dalam ukuran penuh. Format WebP, lebar sesuai slot, di bawah 200 KB.

## 10. Schema
- WebPage, BreadcrumbList (Beranda > Harga pasang CCTV), FAQPage. Organization lewat data yang sudah ada.
- Tanpa Product, Offer, `availability`, atau AggregateRating.
- Isi schema sama dengan teks yang tampil.

## 11. Pertanyaan untuk pemilik

Dijawab pemilik 2026-12-20:
1. Jasa pasang saja (perangkat dari pelanggan): bisa.
2. Rincian harga per item: tidak ditampilkan.
3. Watermark CCTVGO.ID: ditimpa badge pasangcctv.my.id (`scripts/ganti-watermark.py`).
4. Link masuk dari beranda: boleh.
5. Tahun di title: pakai 2027.

6. Tarif jasa pasang saja: Rp250.000 per kamera, hanya ongkos pemasangan. Bahan memakai harga satuan di rincian (dicatat di `stats.md`).

Tidak ada pertanyaan terbuka.

## 12. Selesai bila
Semua poin gerbang kualitas di `references/page-quality-standard.md` (Langkah 6) lolos, `npm run build` dan `npm run seo-check` lolos (kecuali kegagalan beranda yang sudah diketahui), dan status di `roadmap-url.md` diperbarui.
