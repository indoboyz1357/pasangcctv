// Halaman kamera tanpa DVR, disusun menurut kebutuhan: ada internet, tanpa internet, banyak outlet, tanpa listrik.
// Tampilannya di components/AreaCityPage.tsx. Harga dan tipe diambil dari WIRELESS_CAMERAS di content/packages.ts.
// Merek baru cukup ditambahkan di sana. Jangan membuat halaman per merek tanpa persetujuan pemilik.

import type { AreaCity } from "@/content/area-cities";
import { LAN_CABLE, getPackage, wirelessPrice } from "@/content/packages";

const JABODETABEK = ["Jakarta", "Bogor", "Depok", "Tangerang", "Bekasi"];
const loewix = (count: number) => getPackage("loewix-2mp", count).priceFormatted;
const harga = (id: string) => wirelessPrice(id);
const total = (id: string, count: number) => wirelessPrice(id, count);

export const PAKET_WIFI: AreaCity = {
  id: "paket-cctv-wifi",
  pageKey: "paketCctvWifi",
  name: "CCTV WiFi",
  areaServed: JABODETABEK,
  headingAccent: "untuk Rumah yang Sudah Ada Internet",
  place: {
    heading: "Paket CCTV WiFi",
    service: "Paket CCTV WiFi",
    whatsapp: "Halo, saya ingin pasang CCTV WiFi. Dalam atau luar ruangan: , alamat: ",
  },
  intro: [
    `Paket CCTV WiFi kami mulai ${harga("ezviz-c6n")} per kamera untuk dalam ruangan dan ${harga("ezviz-h8c")} untuk luar ruangan. Harganya sudah termasuk pemasangan, kartu memori 64 GB, kabel listrik 5 meter, steker, dan terminal.`,
    "Paket ini tidak memakai DVR. Rekaman tersimpan di kartu memori di dalam kamera, dan gambarnya dilihat dari HP. Syaratnya satu: di lokasi sudah ada internet.",
  ],
  sections: [
    {
      id: "pilihan",
      title: "Dua pilihan yang kami pasang",
      blocks: [
        {
          type: "products",
          group: "wifi",
        },
        {
          type: "h3",
          text: "EZVIZ C6N untuk dalam ruangan",
        },
        "C6N berputar ke kiri dan kanan, mengikuti gerakan, dan bisa dipakai berbicara dua arah lewat aplikasi. Pada malam hari gambarnya memakai inframerah dengan jangkauan sampai 10 meter menurut pabriknya.",
        {
          type: "figure",
          file: "kotak-kamera-wifi-ezviz-c6n.webp",
          width: 800,
          height: 639,
          alt: "Kotak kamera WiFi EZVIZ C6N 2MP untuk dalam ruangan",
          caption: "Kamera EZVIZ C6N 2MP dalam kemasannya, untuk ruang tamu, kasir, atau kamar anak.",
        },
        {
          type: "h3",
          text: "EZVIZ H8C untuk luar ruangan",
        },
        "H8C dibuat untuk teras, carport, dan pagar. Kamera ini bisa berputar dan sudah punya sirene serta lampu bawaan. Saat ada orang yang mencurigakan, Anda bisa membunyikan sirenenya dari HP tanpa membeli alarm terpisah.",
      ],
    },
    {
      id: "termasuk",
      title: "Yang sudah termasuk dalam harga",
      blocks: [
        {
          type: "list",
          items: [
            "Satu kamera 2MP.",
            "Kartu memori 64 GB.",
            "Kabel listrik 5 meter, steker, dan terminal.",
            "Jasa pemasangan.",
            "Setting ke HP, sampai gambarnya bisa Anda buka sendiri.",
          ],
        },
        "Garansi unitnya 1 tahun, dan garansi pemasangan dari kami 3 bulan. Resolusi selain 2MP belum kami masukkan ke daftar harga.",
      ],
    },
    {
      id: "sinyal",
      title: "Kalau sinyal WiFi tidak sampai",
      blocks: [
        `Titik yang jauh dari router kadang tidak mendapat sinyal yang cukup. Solusinya adalah menarik kabel LAN dari router ke kamera, ${LAN_CABLE.priceFormatted} per meter. Harga itu sudah termasuk ongkos tariknya, tetapi belum termasuk dalam harga kamera.`,
        "Cek dulu sebelum memesan. Berdirilah di titik kamera, sambungkan HP ke WiFi rumah, lalu putar video. Matikan data seluler supaya hasilnya benar.",
        {
          type: "steps",
          items: [
            "Video lancar: kamera kemungkinan bisa memakai WiFi.",
            "Video tersendat: pindahkan router atau siapkan kabel LAN.",
            "WiFi tidak muncul di daftar: pakai kabel LAN, atau pilih titik lain.",
          ],
        },
        "Kedua kamera ini memakai WiFi 2,4 GHz. Kalau router Anda hanya memancarkan 5 GHz, aktifkan dulu jaringan 2,4 GHz-nya.",
      ],
    },
    {
      id: "listrik",
      title: "Tetap butuh stopkontak",
      blocks: [
        "WiFi menggantikan kabel gambar, bukan kabel listrik. Setiap kamera perlu daya terus-menerus. Paketnya menyediakan kabel listrik 5 meter, jadi ukur jarak dari titik kamera ke stopkontak terdekat.",
        {
          type: "figure",
          file: "kamera-wifi-di-sudut-plafon.webp",
          width: 960,
          height: 540,
          alt: "Kamera WiFi putih terpasang di sudut plafon dengan kabel daya",
          caption: "Kamera tanpa kabel gambar pun tetap memerlukan jalur kabel daya.",
        },
        "Kalau listrik atau internet padam, kamera tidak bisa dilihat dari luar. Untuk lokasi yang listriknya tidak ada sama sekali, lihat [[/cctv-tenaga-surya/|CCTV tenaga surya]].",
      ],
    },
    {
      id: "banding",
      title: "WiFi atau kabel: hitung jumlah kameranya",
      blocks: [
        `Untuk satu titik, WiFi lebih masuk akal karena tidak perlu DVR. Untuk dua titik luar ruangan, dua H8C berharga ${total("ezviz-h8c", 2)}, sedangkan paket kabel Loewix 2 kamera ${loewix(2)}. Untuk empat titik, selisihnya makin besar: ${total("ezviz-h8c", 4)} dibanding ${loewix(4)}.`,
        "Jadi jangan memilih WiFi karena mengira lebih murah. Pilih karena Anda hanya butuh satu atau dua titik, tidak ingin ada tarikan kabel ke DVR, atau membutuhkan kamera yang bisa berputar.",
        "Kalau titiknya tiga atau lebih, bandingkan dulu dengan [[/paket-cctv/|paket CCTV kabel]]. Perbedaan cara kerjanya ada di [[/blog/cctv-wifi-vs-kabel/|CCTV WiFi vs kabel]].",
      ],
    },
    {
      id: "pesan",
      title: "Cara memesan satu kamera",
      blocks: [
        "Pemasangan satu kamera tidak memerlukan survei. Kirim foto titik kamera, foto stopkontak terdekat, dan alamat Anda lewat WhatsApp. Dari sana kami bisa melihat apakah kabel 5 meter cukup.",
        "Sebutkan juga letak router dan hasil tes video tadi. Kalau perlu kabel LAN, perkirakan panjang jalurnya, bukan jarak garis lurusnya. Pembayaran dilakukan setelah kamera terpasang.",
      ],
    },
    {
      id: "simpan",
      title: "Menjaga rekaman di kartu memori",
      blocks: [
        "Kartu memori ada di badan kamera. Kalau kameranya diambil orang, rekamannya ikut hilang. Pasang kamera luar di luar jangkauan tangan, dan salin potongan penting ke HP secepatnya.",
        "Saat kartunya penuh, rekaman lama tertimpa yang baru. Periksa sesekali apakah kartunya masih terbaca di aplikasi. Kartu memori adalah bagian yang paling banyak bekerja.",
        "Ganti kata sandi bawaan dan jangan membagikan akun utama. Beri akses terbatas ke anggota keluarga, seperti dijelaskan di [[/blog/cctv-diretas/|mencegah CCTV diretas]].",
      ],
    },
    {
      id: "tidak-ada-internet",
      title: "Kalau di lokasi tidak ada internet",
      blocks: [
        "Kamera WiFi bukan pilihan yang tepat. Pakai [[/cctv-4g-tanpa-wifi/|CCTV 4G tanpa WiFi]] yang membawa kartu selulernya sendiri. Untuk beberapa cabang, baca [[/cctv-untuk-banyak-outlet/|CCTV untuk banyak outlet]].",
      ],
    },
    {
      id: "beli-sendiri",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "C6N cukup mudah dipasang sendiri kalau hanya diletakkan di meja atau rak. Beli unitnya, ikuti aplikasinya, dan Anda menghemat ongkos pasang. Jasa kami berguna saat kamera harus dipasang tinggi, di luar rumah, atau jauh dari router.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal kamera WiFi",
  faq: [
    {
      question: "Berapa harga CCTV WiFi terpasang?",
      answer: `EZVIZ C6N ${harga("ezviz-c6n")} dan EZVIZ H8C ${harga("ezviz-h8c")} per kamera, sudah termasuk kartu memori 64 GB dan pemasangan.`,
    },
    {
      question: "Apakah perlu survei dulu?",
      answer: "Tidak untuk satu kamera. Foto lokasi, stopkontak, dan letak router sudah cukup.",
    },
    {
      question: "Berapa lama garansinya?",
      answer: "Garansi unit 1 tahun dan garansi pemasangan 3 bulan.",
    },
    {
      question: "Apakah kamera WiFi bisa merekam tanpa internet?",
      answer: "Jangan mengandalkan itu. Uji setelah terpasang dengan mematikan router beberapa menit, lalu periksa rekamannya. Untuk lokasi tanpa internet, pilih kamera 4G.",
    },
  ],
  closing: {
    title: "Pesan kamera WiFi",
    text: "Untuk paket CCTV WiFi, siapkan foto titik kamera, stopkontak, dan letak router lewat WhatsApp.",
  },
};

export const CCTV_4G: AreaCity = {
  id: "cctv-4g-tanpa-wifi",
  pageKey: "cctv4g",
  name: "CCTV 4G",
  areaServed: JABODETABEK,
  headingAccent: "Tanpa WiFi, Pakai Kartu Seluler",
  place: {
    heading: "CCTV 4G",
    service: "CCTV 4G tanpa WiFi",
    whatsapp: "Halo, saya ingin pasang CCTV 4G di lokasi tanpa internet. Ada listrik atau tidak: , alamat: ",
  },
  intro: [
    `CCTV 4G mengirim gambar lewat jaringan seluler, jadi lokasinya tidak perlu punya WiFi. Kami memasang kamera Jaify mulai ${harga("jaify-m3")} per kamera, sudah termasuk kartu Telkomsel, kartu memori 64 GB, dan jasa instalasi.`,
    "Kamera ini cocok untuk kios, gudang kecil, rumah kosong, dan proyek yang belum dipasangi internet.",
  ],
  sections: [
    {
      id: "pilihan",
      title: "Tiga tipe dan bedanya",
      blocks: [
        {
          type: "products",
          group: "4g",
        },
        {
          type: "list",
          items: [
            "Dalam ruangan dan ada listrik: M3. Baterai cadangannya bertahan sekitar 2 jam saat listrik padam, menurut Jaify.",
            "Luar ruangan dan ada listrik: S2-3G. Badannya tahan hujan dan debu dengan rating IP66.",
            "Luar ruangan tanpa listrik: S2-4GS, dengan panel surya dan baterai sendiri.",
          ],
        },
        "Ketiganya bisa berputar, mendeteksi orang, dan dipakai berbicara dua arah. Angka 3G di nama S2-3G adalah nama tipe. Kameranya tetap memakai jaringan 4G.",
      ],
    },
    {
      id: "kuota",
      title: "Soal kuota internetnya",
      blocks: [
        "Kartu Telkomsel sudah terpasang di kamera. Jaify menyatakan biaya internetnya mereka tanggung selama perangkat dipakai, sehingga Anda tidak membeli kuota atau mengisi pulsa.",
        "Dua hal perlu diketahui sebelum membeli. Pertama, kebijakan kuota itu milik Jaify, bukan milik kami. Kedua, kartu bawaannya jangan dilepas atau ditukar, karena bisa memengaruhi garansi.",
        "Kartu itu untuk kamera saja. Jangan memindahkannya ke HP atau modem.",
      ],
    },
    {
      id: "sinyal",
      title: "Cek sinyal Telkomsel lebih dulu",
      blocks: [
        "Kamera 4G bergantung pada sinyal di titik pemasangannya. Datanglah dengan HP yang memakai Telkomsel, berdiri di titik kamera, lalu putar video beberapa menit. Ulangi pada jam ramai.",
        {
          type: "steps",
          items: [
            "Sinyal penuh dan video lancar: titiknya layak dipakai.",
            "Sinyal naik turun: geser ke dekat jendela atau dinding luar.",
            "Tidak ada sinyal: pilih sistem lain.",
          ],
        },
        {
          type: "figure",
          file: "ilustrasi-memasang-kamera-kecil-di-ruangan-kosong.webp",
          width: 960,
          height: 476,
          alt: "Ilustrasi teknisi memasang kamera kecil di dekat jendela ruangan kosong",
          caption: "Ilustrasi. Titik di dekat jendela biasanya mendapat sinyal seluler lebih baik daripada ruang tengah.",
        },
        "Basement, ruang berdinding tebal, dan bagian dalam mal adalah tempat yang paling sering bermasalah. Kalau titik yang Anda inginkan lemah, coba dulu dua atau tiga meter di sebelahnya. Perbedaan kecil seperti pindah dari balik tembok ke dekat pintu sering sudah cukup. Catat titik yang paling lancar, lalu kirim fotonya kepada kami.",
      ],
    },
    {
      id: "cocok",
      title: "Tempat yang cocok",
      blocks: [
        {
          type: "list",
          items: [
            "Kios atau outlet yang belum punya internet.",
            "Rumah kosong, rumah yang sedang dijual, atau rumah orang tua.",
            "Proyek bangunan dan gudang bahan.",
            "Kebun, kolam, dan lahan parkir.",
            "Tempat sewa yang tidak ingin Anda pasangi internet bulanan.",
          ],
        },
        "Untuk proyek, titiknya bisa dipindah saat pekerjaan berpindah lantai. Urutan titiknya kami bahas di [[/pasang-cctv-proyek/|pasang CCTV proyek]].",
        {
          type: "figure",
          file: "rekaman-cctv-halaman-kerja-dan-pagar-seng.webp",
          width: 800,
          height: 393,
          alt: "Rekaman CCTV halaman kerja dengan pagar seng di tepinya",
          caption: "Halaman kerja seperti ini jarang punya internet kabel. Contoh dari pekerjaan kami, kameranya bukan Jaify.",
        },
      ],
    },
    {
      id: "termasuk",
      title: "Yang termasuk dalam harga",
      blocks: [
        {
          type: "list",
          items: [
            "Kamera Jaify sesuai tipe.",
            "Kartu Telkomsel bawaan.",
            "Kartu memori 64 GB.",
            "Kabel listrik 5 meter, steker, dan terminal untuk tipe yang memakai listrik.",
            "Jasa instalasi dan setting ke HP.",
          ],
        },
        "Tidak ada tarikan kabel LAN, karena gambarnya dikirim lewat jaringan seluler. Garansi unitnya 1 tahun dan garansi pemasangan 3 bulan.",
      ],
    },
    {
      id: "batas",
      title: "Batasnya dibanding kabel",
      blocks: [
        "Rekaman tersimpan di kartu memori di dalam kamera. Kalau kameranya dicuri, rekamannya ikut hilang. Karena itu pasang di tempat yang sulit dijangkau dan simpan potongan penting ke HP.",
        "Setiap kamera juga berdiri sendiri. Untuk empat titik di satu bangunan yang punya listrik, [[/paket-cctv/|paket kabel dengan DVR]] lebih murah dan rekamannya terkumpul di satu tempat. DVR tetap merekam tanpa internet, hanya tidak bisa dilihat dari jauh.",
        "Kalau di lokasi sudah ada internet, [[/paket-cctv-wifi/|CCTV WiFi]] lebih hemat.",
      ],
    },
    {
      id: "pesan",
      title: "Memesan satu kamera",
      blocks: [
        "Satu kamera tidak perlu survei. Kirim foto titiknya, jarak ke stopkontak, dan tangkapan layar sinyal Telkomsel di lokasi. Kami akan bilang kalau titiknya berisiko.",
        "Setelah terpasang, buka kamera dari HP yang memakai jaringan berbeda. Putar juga rekaman beberapa menit sebelumnya untuk memastikan kartu memorinya bekerja. Pembayaran dilakukan setelah itu.",
      ],
    },
    {
      id: "ada-wifi",
      title: "Kapan Anda tidak perlu kamera ini",
      blocks: [
        "Kalau HP lama Anda masih punya kuota dan Anda hanya perlu melihat satu ruangan selama beberapa hari, pakai saja HP itu untuk panggilan video. Kamera 4G baru sepadan untuk tempat yang perlu dilihat berbulan-bulan.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal kamera seluler",
  faq: [
    {
      question: "Apakah kameranya perlu dibelikan kuota?",
      answer: "Untuk Jaify, tidak. Biaya internetnya ditanggung Jaify lewat kartu Telkomsel bawaan, menurut keterangan mereka.",
    },
    {
      question: "Bolehkah kartunya diganti operator lain?",
      answer: "Sebaiknya jangan. Melepas atau menukar kartu bawaan bisa memengaruhi garansi unit.",
    },
    {
      question: "Berapa harga CCTV tanpa WiFi?",
      answer: `Jaify M3 ${harga("jaify-m3")}, S2-3G ${harga("jaify-s2-3g")}, dan S2-4GS dengan panel surya ${harga("jaify-s2-4gs")}. Semuanya sudah termasuk instalasi.`,
    },
    {
      question: "Apakah masih butuh listrik?",
      answer: "M3 dan S2-3G butuh listrik. S2-4GS memakai baterai yang diisi panel surya.",
    },
  ],
  closing: {
    title: "Cek lokasi Anda",
    text: "Untuk CCTV 4G, kirim foto lokasi dan tangkapan layar sinyal Telkomsel lewat WhatsApp. Kami bantu memilih tipenya.",
  },
};

export const BANYAK_OUTLET: AreaCity = {
  id: "cctv-untuk-banyak-outlet",
  pageKey: "cctvBanyakOutlet",
  name: "CCTV banyak outlet",
  areaServed: JABODETABEK,
  headingAccent: "Dilihat dari Satu HP",
  place: {
    heading: "CCTV untuk Banyak Outlet",
    service: "CCTV untuk Banyak Outlet",
    whatsapp: "Halo, saya punya beberapa outlet dan ingin memantaunya dari satu HP. Jumlah outlet: , yang tidak ada internet: ",
  },
  intro: [
    `CCTV untuk banyak outlet tidak harus memakai internet di setiap cabang. Dengan kamera 4G, tiap outlet cukup punya listrik dan sinyal Telkomsel. Satu kamera dalam ruangan ${harga("jaify-m3")}, sudah terpasang.`,
    "Semua kamera didaftarkan ke satu akun di aplikasi yang sama. Pemilik lalu membuka outlet mana pun dari satu HP.",
  ],
  sections: [
    {
      id: "masalah",
      title: "Kenapa outlet kecil sering tidak punya CCTV",
      blocks: [
        "Kios di pinggir jalan, gerai di pujasera, atau booth di depan minimarket jarang punya internet sendiri. Memasang internet bulanan untuk satu kamera terasa mahal, apalagi kalau outletnya lima.",
        "Kamera 4G membawa kartu selulernya sendiri. Jaify menyatakan biaya internetnya mereka tanggung selama perangkat dipakai, jadi tidak ada tagihan internet per outlet.",
        {
          type: "figure",
          file: "ilustrasi-memasang-kamera-di-toko-kecil.webp",
          width: 960,
          height: 522,
          alt: "Ilustrasi teknisi memasang kabel daya kamera di toko kecil dengan etalase kaca",
          caption: "Ilustrasi. Outlet kecil cukup disiapkan stopkontak, tanpa tarikan kabel ke DVR.",
        },
      ],
    },
    {
      id: "biaya",
      title: "Perkiraan biaya menurut jumlah outlet",
      blocks: [
        "Tabel ini menghitung satu kamera untuk setiap outlet. Angkanya adalah harga satuan dikali jumlah kamera.",
        {
          type: "products",
          ids: [
            "jaify-m3",
            "jaify-s2-3g",
            "ezviz-c6n",
          ],
          counts: [
            2,
            3,
            5,
          ],
        },
        "EZVIZ C6N dimasukkan sebagai pembanding untuk outlet yang sudah punya WiFi. Harganya lebih rendah, tetapi Anda tetap membayar internet di setiap outlet.",
      ],
    },
    {
      id: "pilih",
      title: "Memilih kamera per outlet",
      blocks: [
        {
          type: "list",
          items: [
            "Di dalam ruangan, tanpa internet: Jaify M3. Ada baterai cadangan untuk listrik padam sebentar.",
            "Di teras atau halaman, tanpa internet: Jaify S2-3G.",
            "Tidak ada listrik: Jaify S2-4GS dengan [[/cctv-tenaga-surya/|panel surya]].",
            "Sudah ada WiFi: EZVIZ C6N atau H8C, lihat [[/paket-cctv-wifi/|kamera WiFi terpasang]].",
            "Butuh empat titik atau lebih di satu cabang: [[/paket-cctv/|paket kabel dengan DVR]].",
          ],
        },
        "Usahakan satu merek untuk semua outlet. Merek yang berbeda memakai aplikasi yang berbeda, sehingga Anda harus berpindah-pindah saat mengecek.",
      ],
    },
    {
      id: "titik",
      title: "Satu kamera, letakkan di mana?",
      blocks: [
        "Pilih sudut yang memperlihatkan laci kasir, tangan pegawai, dan pembeli dalam satu gambar. Untuk gerai kecil, sudut di atas kasir yang menghadap ke luar biasanya sudah mencakup semuanya.",
        {
          type: "figure",
          file: "sudut-kamera-meja-kasir-toko.webp",
          width: 960,
          height: 523,
          alt: "Sudut pandang kamera ke meja kasir sebuah toko",
          caption: "Meja kasir dan area pembeli terlihat dalam satu gambar. Contoh dari pekerjaan kami, kameranya bukan Jaify.",
        },
        "Pakai sudut yang sama di semua outlet. Kebiasaan yang berbeda di satu cabang akan langsung terlihat, karena gambarnya mudah dibandingkan.",
      ],
    },
    {
      id: "atur",
      title: "Menata akun dan nama kamera",
      blocks: [
        {
          type: "steps",
          items: [
            "Buat akun dengan nomor dan email pemilik, bukan milik kepala toko.",
            "Beri nama menurut outlet, misalnya Ciledug Kasir atau Pamulang Kasir.",
            "Bagikan akses hanya untuk outlet yang relevan.",
            "Cabut akses pegawai pada hari terakhirnya bekerja.",
          ],
        },
        "Cara menata cabang yang memakai DVR sedikit berbeda dan dibahas di [[/blog/cctv-banyak-cabang/|CCTV banyak cabang]].",
      ],
    },
    {
      id: "cek",
      title: "Sebelum memasang di semua outlet",
      blocks: [
        "Mulai dari satu atau dua outlet dulu. Pakai selama beberapa hari, lihat apakah gambarnya lancar pada jam ramai, lalu lanjutkan ke outlet lain.",
        "Cek sinyal Telkomsel di setiap tempat, karena hasilnya bisa berbeda walaupun masih satu kecamatan. Gerai di basement atau di tengah mal paling perlu diuji.",
        "Tanyakan juga ke pengelola gedung atau pemilik tempat apakah kamera boleh dipasang. Beri tahu pegawai bahwa area kerja direkam.",
      ],
    },
    {
      id: "rutin",
      title: "Kebiasaan yang membuat CCTV berguna",
      blocks: [
        {
          type: "figure",
          file: "ilustrasi-memantau-toko-dari-hp.webp",
          width: 800,
          height: 437,
          alt: "Ilustrasi memantau gambar toko dari layar HP",
          caption: "Ilustrasi pengecekan singkat dari HP.",
        },
        "Lihat setiap outlet pada jam buka dan jam tutup. Cocokkan jam di rekaman dengan catatan kasir saat ada selisih. Pengecekan dua kali sehari lebih berguna daripada menonton terus-menerus.",
        "Kartu memori ada di dalam kamera, jadi simpan potongan penting ke HP pada hari yang sama. Kalau satu kamera tidak bisa dibuka, telepon outletnya dan tanyakan listriknya lebih dulu.",
      ],
    },
    {
      id: "garansi",
      title: "Garansi dan pemasangan",
      blocks: [
        "Garansi unit Jaify dan EZVIZ 1 tahun, dan garansi pemasangan 3 bulan. Harga sudah termasuk kartu memori 64 GB, jasa pasang, dan setting ke HP. Pemesanan sampai 8 kamera dibayar setelah terpasang. Di atas 8 kamera, ada uang muka 50 persen di awal dan sisanya setelah pemasangan.",
        "Kirim daftar alamat outlet beserta foto titiknya. Untuk satu kamera per outlet, survei tidak diperlukan. Wilayah pemasangannya Jabodetabek, dan daftarnya ada di [[/area/|area layanan]].",
      ],
    },
    {
      id: "sudah-ada",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Kalau setiap outlet sudah punya WiFi dan pegawainya bisa memasang kamera di rak, beli kamera WiFi dan daftarkan sendiri ke satu akun. Kalau cabangnya sudah memakai DVR dari merek yang sama, cukup tambahkan semuanya ke satu aplikasi.",
      ],
    },
  ],
  faqTitle: "Pertanyaan pemilik outlet",
  faq: [
    {
      question: "Bisakah beberapa outlet dilihat dari satu HP?",
      answer: "Bisa, selama kameranya memakai aplikasi yang sama dan didaftarkan ke satu akun. Setiap outlet juga harus punya sinyal atau internet.",
    },
    {
      question: "Apakah setiap outlet harus punya internet?",
      answer: "Tidak kalau memakai kamera 4G. Yang dibutuhkan adalah listrik dan sinyal Telkomsel di titik pemasangan.",
    },
    {
      question: "Berapa biaya CCTV untuk 3 outlet?",
      answer: `Dengan satu Jaify M3 di setiap outlet, totalnya ${total("jaify-m3", 3)}, sudah termasuk pemasangan.`,
    },
    {
      question: "Apakah ada harga khusus untuk banyak outlet?",
      answer: "Harga di halaman ini adalah harga satuan. Untuk jumlah banyak, tanyakan langsung lewat WhatsApp.",
    },
  ],
  closing: {
    title: "Punya beberapa outlet?",
    text: "Untuk CCTV untuk banyak outlet, kirim jumlah cabang, alamatnya, dan keterangan mana yang sudah punya internet.",
  },
};

export const TENAGA_SURYA: AreaCity = {
  id: "cctv-tenaga-surya",
  pageKey: "cctvTenagaSurya",
  name: "Tenaga surya",
  areaServed: JABODETABEK,
  headingAccent: "untuk Lokasi Tanpa Listrik",
  place: {
    heading: "CCTV Tenaga Surya",
    service: "CCTV tenaga surya",
    whatsapp: "Halo, saya ingin pasang kamera bertenaga surya di lokasi tanpa listrik. Alamat: ",
  },
  intro: [
    `CCTV tenaga surya dipakai di tempat yang tidak punya sumber listrik. Kami memasang Jaify S2-4GS seharga ${harga("jaify-s2-4gs")} per kamera, lengkap dengan panel surya, kartu Telkomsel, kartu memori 64 GB, dan jasa instalasi.`,
    "Kamera ini juga tidak memerlukan WiFi. Gambarnya dikirim lewat jaringan 4G, jadi yang harus ada di lokasi hanya sinar matahari dan sinyal.",
  ],
  sections: [
    {
      id: "cara",
      title: "Cara kerjanya",
      blocks: [
        {
          type: "figure",
          file: "skema-cctv-tenaga-surya-4g.webp",
          width: 960,
          height: 480,
          alt: "Skema: panel surya mengisi kamera berbaterai, lalu gambar dikirim ke HP lewat 4G",
          caption: "Skema buatan kami. Panel mengisi baterai pada siang hari, dan kamera memakai baterai itu siang dan malam.",
        },
        "Panel surya 7 watt mengisi baterai 10.400 mAh di dalam kamera. Rincian unitnya ada di [[/cctv-4g-tanpa-wifi/jaify-s2-4gs/|Jaify S2-4GS]]. Saat malam atau mendung, kamera memakai simpanan di baterai. Angka itu berasal dari spesifikasi Jaify.",
        "Untuk menghemat daya, kamera menurunkan jumlah gambar per detik ketika tidak ada gerakan. Rekamannya tetap berjalan, tetapi tidak sehalus kamera yang memakai listrik.",
      ],
    },
    {
      id: "spesifikasi",
      title: "Spesifikasi yang perlu diketahui",
      blocks: [
        {
          type: "products",
          ids: [
            "jaify-s2-4gs",
          ],
        },
        {
          type: "list",
          items: [
            "Resolusi 4MP.",
            "Bisa berputar dan mendeteksi orang.",
            "Tahan hujan dan debu, IP66.",
            "Komunikasi dua arah.",
            "Jangkauan malam sampai 30 meter menurut Jaify. Hasil di lapangan bergantung pada cahaya dan jarak.",
          ],
        },
      ],
    },
    {
      id: "cocok",
      title: "Tempat yang cocok",
      blocks: [
        {
          type: "list",
          items: [
            "Kebun, sawah, dan kolam ikan di sekitar [[/jasa-pasang-cctv-kabupaten-tangerang/|Kabupaten Tangerang]] atau Bogor.",
            "Proyek yang listriknya belum tersambung.",
            "Lahan kosong yang ingin dijaga dari pembuangan sampah.",
            "Gerbang yang jauh dari rumah utama.",
            "Area parkir terbuka tanpa tiang listrik.",
          ],
        },
        {
          type: "figure",
          file: "sudut-kamera-halaman-luas-dan-taman.webp",
          width: 960,
          height: 540,
          alt: "Sudut pandang kamera ke halaman luas dengan taman",
          caption: "Halaman luas sering punya sudut yang jauh dari stopkontak. Contoh dari pekerjaan kami, kameranya bukan bertenaga surya.",
        },
        "Di lokasi proyek, kamera seperti ini bisa dipakai sejak pekerjaan tanah. Titik yang didahulukan dibahas di [[/pasang-cctv-proyek/|CCTV untuk proyek]].",
      ],
    },
    {
      id: "panel",
      title: "Letak panel menentukan hasilnya",
      blocks: [
        "Panel harus mendapat matahari langsung selama mungkin. Bayangan pohon, atap, atau papan nama pada siang hari akan mengurangi pengisian, walaupun hanya menutupi sebagian panel.",
        {
          type: "steps",
          items: [
            "Amati titiknya pada pagi, siang, dan sore.",
            "Pilih tempat yang tidak tertutup bayangan pada tengah hari.",
            "Miringkan panel supaya air hujan mengalir dan debu tidak menumpuk.",
            "Pastikan panel bisa dijangkau untuk dibersihkan.",
          ],
        },
        "Bersihkan permukaannya dengan kain basah secara berkala. Di dekat jalan tanah atau proyek, debu menutup panel lebih cepat.",
      ],
    },
    {
      id: "mendung",
      title: "Musim hujan dan hari mendung",
      blocks: [
        "Pengisian berkurang saat mendung berhari-hari. Lama bertahannya bergantung pada cuaca, jumlah gerakan yang terekam, dan seberapa sering Anda membuka gambarnya dari HP.",
        "Karena itu kami tidak menulis angka hari. Periksa sisa baterai di aplikasi, terutama selama minggu pertama dan saat hujan terus-menerus. Kalau sisanya turun setiap hari, pindahkan panel ke tempat yang lebih terang.",
      ],
    },
    {
      id: "sinyal",
      title: "Sinyal seluler dan kuota",
      blocks: [
        "Kamera memakai kartu Telkomsel bawaan. Jaify menyatakan biaya internetnya mereka tanggung, sehingga Anda tidak membeli kuota. Kartunya jangan dilepas, karena bisa memengaruhi garansi.",
        "Kebun dan lahan di pinggir kota sering punya sinyal yang tidak merata. Uji dengan HP di titik pemasangan, bukan di jalan masuknya. Cara mengujinya ada di [[/cctv-4g-tanpa-wifi/|CCTV 4G tanpa WiFi]].",
      ],
    },
    {
      id: "aman",
      title: "Mencegah kameranya dicuri",
      blocks: [
        "Lokasi tanpa listrik biasanya juga sepi. Pasang kamera di tiang yang sulit dipanjat, dan jangan menaruh tangga atau tumpukan barang di dekatnya. Kartu memorinya ada di dalam kamera, jadi simpan rekaman penting ke HP pada hari yang sama.",
        "Satu kamera tidak menggantikan pagar dan kunci. Pakai kamera untuk mengetahui siapa yang datang dan kapan, lalu tentukan siapa yang akan mengecek ke lokasi.",
      ],
    },
    {
      id: "pesan",
      title: "Memesan dan garansi",
      blocks: [
        "Satu kamera tidak memerlukan survei. Kirim titik peta, foto sekeliling pada siang hari, dan tangkapan layar sinyal Telkomsel. Sebutkan juga apakah sudah ada tiang atau dinding untuk memasangnya. Pembayaran dilakukan setelah kamera terpasang dan bisa dibuka dari HP Anda.",
        "Garansi unit 1 tahun dan garansi pemasangan 3 bulan. Kalau lokasi Anda sebenarnya punya listrik, [[/cctv-4g-tanpa-wifi/jaify-s2-3g/|Jaify S2-3G]] lebih murah dan tidak bergantung pada cuaca.",
      ],
    },
    {
      id: "ada-listrik",
      title: "Kapan Anda tidak perlu kamera surya",
      blocks: [
        "Kalau stopkontak masih terjangkau, pakai kamera berkabel daya. Kalau listrik akan masuk dalam waktu dekat dan belum ada barang berharga di lokasi, tunggu saja sampai listriknya tersedia.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal kamera surya",
  faq: [
    {
      question: "Berapa harga kamera surya terpasang?",
      answer: `Jaify S2-4GS ${harga("jaify-s2-4gs")} per kamera, sudah termasuk panel surya, kartu Telkomsel, kartu memori 64 GB, dan instalasi.`,
    },
    {
      question: "Apakah tetap merekam pada malam hari?",
      answer: "Ya, memakai baterai yang diisi pada siang hari. Kalau pengisiannya kurang, baterainya bisa habis sebelum pagi.",
    },
    {
      question: "Apakah perlu WiFi?",
      answer: "Tidak. Kamera memakai jaringan 4G lewat kartu Telkomsel bawaan.",
    },
    {
      question: "Bisakah dipasang di bawah pohon?",
      answer: "Kameranya bisa, tetapi panelnya harus berada di tempat yang mendapat matahari langsung.",
    },
  ],
  closing: {
    title: "Lokasi Anda tanpa listrik?",
    text: "Untuk CCTV tenaga surya, kirim titik peta dan foto lokasi pada siang hari. Kami bantu menilai letak panelnya.",
  },
};
