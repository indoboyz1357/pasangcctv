// Halaman per tipe kamera satuan. Tampilannya di components/AreaCityPage.tsx.
// Harga dari WIRELESS_CAMERAS (content/packages.ts), spesifikasi dari references/stats.md.
// Tipe baru: tambahkan ke WIRELESS_CAMERAS dulu, lalu buat halamannya di sini.

import type { AreaCity } from "@/content/area-cities";
import { LAN_CABLE, formatRupiah, getPackage, getWireless, wirelessPrice } from "@/content/packages";

const JABODETABEK = ["Jakarta", "Bogor", "Depok", "Tangerang", "Bekasi"];
const loewix = (count: number) => getPackage("loewix-2mp", count).priceFormatted;
const harga = (id: string) => wirelessPrice(id);
const total = (id: string, count: number) => wirelessPrice(id, count);

export const EZVIZ_C6N: AreaCity = {
  id: "ezviz-c6n",
  pageKey: "ezvizC6n",
  name: "EZVIZ C6N",
  areaServed: JABODETABEK,
  headingAccent: "Kamera WiFi Dalam Ruangan, Terpasang",
  place: {
    heading: "EZVIZ C6N",
    service: "EZVIZ C6N terpasang",
    whatsapp: "Halo, saya ingin pasang EZVIZ C6N. Jumlah kamera: , alamat: ",
    parent: {
      name: "CCTV WiFi",
      path: "/paket-cctv-wifi/",
    },
    productId: "ezviz-c6n",
  },
  intro: [
    `EZVIZ C6N 2MP ${harga("ezviz-c6n")} per kamera, sudah termasuk pemasangan, setting ke HP, kartu memori 64 GB, kabel listrik 5 meter, steker, dan terminal. Kamera ini untuk dalam ruangan yang sudah ada WiFi.`,
    "Garansi unitnya 1 tahun dan garansi pemasangannya 3 bulan. Anda membayar setelah kameranya terpasang.",
  ],
  sections: [
    {
      id: "untuk",
      title: "Cocok untuk ruangan apa",
      blocks: [
        {
          type: "figure",
          file: "skema-letak-kamera-ezviz-c6n-di-ruang-tamu.webp",
          width: 1200,
          height: 675,
          alt: "Skema denah ruang tamu dengan kamera di sudut, router, sofa, dan pintu",
          caption: "Skema buatan kami. Dari sudut, satu kamera yang berputar bisa melihat pintu dan seluruh ruangan.",
        },
        {
          type: "list",
          items: [
            "Ruang tamu dan ruang keluarga.",
            "Kamar anak atau orang tua, dengan persetujuan yang bersangkutan.",
            "Meja kasir dan ruang stok kecil.",
            "Ruang kerja di rumah.",
          ],
        },
        "Kameranya bisa berputar hampir satu lingkaran penuh, yaitu 340 derajat ke samping dan 55 derajat naik turun. Karena itu satu unit cukup untuk satu ruangan, asalkan tidak terhalang lemari.",
      ],
    },
    {
      id: "fitur",
      title: "Yang bisa dilakukan",
      blocks: [
        {
          type: "list",
          items: [
            "Mengikuti orang yang bergerak, lalu mengirim pemberitahuan ke HP.",
            "Berbicara dua arah lewat aplikasi EZVIZ.",
            "Melihat saat gelap dengan inframerah, sampai 10 meter.",
            "Mode tidur, yang menghentikan pemantauan saat Anda di rumah.",
          ],
        },
        "Angka dan fiturnya berasal dari pabrik. Bentuk aslinya bisa dilihat di [[https://www.ezviz.com/product/c6n/9046|halaman resmi EZVIZ]].",
        {
          type: "figure",
          file: "kotak-kamera-wifi-ezviz-c6n.webp",
          width: 800,
          height: 639,
          alt: "Kotak kemasan kamera C6N 2MP",
          caption: "Kemasan yang kami pasang. Cocokkan tulisan 2MP 1080p di kotaknya.",
        },
      ],
    },
    {
      id: "batas",
      title: "Yang tidak bisa dilakukan",
      blocks: [
        "Kamera ini tidak dibuat untuk hujan. Teras yang beratap pun masih terkena tampias dan debu, jadi pakai [[/paket-cctv-wifi/ezviz-h8c/|H8C]] untuk luar rumah.",
        "Gambar malamnya hitam putih. Kalau warna baju harus terlihat saat lampu mati, pilih kamera lain. Selama lampu ruangan menyala, gambarnya tetap berwarna.",
        "Saat kamera menoleh ke satu arah, sisi lainnya tidak terekam. Untuk toko yang dua sisinya sama penting, dua kamera diam lebih aman daripada satu kamera yang berputar.",
      ],
    },
    {
      id: "wifi",
      title: "Kebutuhan WiFi dan listrik",
      blocks: [
        "C6N hanya memakai WiFi 2,4 GHz. Banyak router memancarkan 2,4 dan 5 GHz dengan nama yang sama. Kalau pemasangannya gagal terus, pisahkan dulu nama jaringannya.",
        `Kalau sinyalnya lemah, kamera bisa disambungkan dengan kabel LAN. Biayanya ${LAN_CABLE.priceFormatted} per meter, sudah termasuk ongkos tarik. Cara mengujinya ada di [[/paket-cctv-wifi/|paket CCTV WiFi]].`,
        "Kabel listrik yang disertakan 5 meter. Ukur dari titik kamera ke stopkontak mengikuti dinding, bukan garis lurus.",
      ],
    },
    {
      id: "letak",
      title: "Meja, dinding, atau plafon",
      blocks: [
        "Di meja, kamera mudah dipindah tetapi mudah tersenggol. Di dinding atau plafon, pandangannya lebih luas dan lebih sulit dijangkau anak kecil.",
        {
          type: "figure",
          file: "kamera-wifi-di-sudut-plafon.webp",
          width: 960,
          height: 540,
          alt: "Kamera WiFi putih di sudut plafon",
          caption: "Kamera di sudut plafon melihat lebih banyak daripada kamera di meja. Tipe di foto ini berbeda.",
        },
        "Setelah dipasang terbalik di plafon, gambarnya dibalik lewat aplikasi. Teknisi mengurus itu saat setting ke HP. Jangan menghadapkan kamera ke jendela, karena orang di depannya akan tampak gelap.",
      ],
    },
    {
      id: "rekaman",
      title: "Kartu memori 64 GB cukup untuk apa",
      blocks: [
        "Rekaman tersimpan di kartu memori di dalam kamera, dan yang lama tertimpa saat kartunya penuh. Lamanya bergantung pada pengaturan. Merekam saat ada gerakan jauh lebih hemat daripada merekam terus.",
        "Kamera ini menerima kartu sampai 256 GB kalau Anda ingin menggantinya nanti. Simpan kejadian penting ke HP pada hari yang sama.",
      ],
    },
    {
      id: "banding",
      title: "Dibandingkan pilihan lain",
      blocks: [
        {
          type: "products",
          ids: [
            "ezviz-h8c",
            "jaify-m3",
          ],
        },
        "H8C untuk luar rumah. Jaify M3 untuk ruangan tanpa internet. Kalau Anda butuh empat titik atau lebih, [[/paket-cctv/|paket kabel dengan DVR]] lebih murah per kameranya.",
      ],
    },
    {
      id: "siap",
      title: "Sebelum teknisi datang",
      blocks: [
        {
          type: "steps",
          items: [
            "Siapkan nama dan kata sandi WiFi.",
            "Pastikan email atau nomor Anda bisa menerima kode verifikasi.",
            "Kosongkan jalan ke titik kamera dan stopkontak.",
            "Tentukan siapa saja yang boleh melihat gambarnya.",
          ],
        },
        "Daftarkan kamera dengan akun Anda sendiri. Setelah teknisi pulang, ganti kata sandinya, dan coba buka kamera dengan data seluler.",
      ],
    },
    {
      id: "pasang-sendiri",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Kalau kameranya cukup diletakkan di rak dekat stopkontak, beli unitnya saja dan pasang sendiri. Aplikasinya memandu langkah demi langkah. Jasa kami berguna untuk pemasangan di plafon, kabel yang perlu dirapikan, atau kalau Anda tidak ingin repot dengan aplikasinya.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal C6N",
  faq: [
    {
      question: "Berapa harga EZVIZ C6N terpasang?",
      answer: `${harga("ezviz-c6n")} per kamera 2MP, sudah termasuk pemasangan, setting ke HP, dan kartu memori 64 GB.`,
    },
    {
      question: "Apakah bisa dipasang di luar rumah?",
      answer: "Tidak disarankan. Untuk luar ruangan, pilih EZVIZ H8C.",
    },
    {
      question: "Apakah C6N ada sirenenya?",
      answer: "Sirene ada di H8C. C6N mengirim pemberitahuan ke HP dan bisa dipakai berbicara dua arah.",
    },
    {
      question: "Apakah perlu DVR?",
      answer: "Tidak. Rekamannya tersimpan di kartu memori di dalam kamera.",
    },
  ],
  closing: {
    title: "Pesan EZVIZ C6N",
    text: "Kirim foto ruangan, letak stopkontak, dan letak router lewat WhatsApp. Untuk satu kamera, survei tidak diperlukan.",
  },
};

export const EZVIZ_H8C: AreaCity = {
  id: "ezviz-h8c",
  pageKey: "ezvizH8c",
  name: "EZVIZ H8C",
  areaServed: JABODETABEK,
  headingAccent: "Kamera Luar Ruangan dengan Sirene",
  place: {
    heading: "EZVIZ H8C",
    service: "EZVIZ H8C terpasang",
    whatsapp: "Halo, saya ingin pasang EZVIZ H8C di luar rumah. Jumlah kamera: , alamat: ",
    parent: {
      name: "CCTV WiFi",
      path: "/paket-cctv-wifi/",
    },
    productId: "ezviz-h8c",
  },
  intro: [
    `EZVIZ H8C 2MP ${harga("ezviz-h8c")} per kamera, sudah termasuk pemasangan, setting ke HP, kartu memori 64 GB, kabel listrik 5 meter, steker, dan terminal. Kamera ini dipasang di luar rumah yang sudah ada WiFi.`,
    "Yang membedakannya dari kamera WiFi biasa adalah sirene dan dua lampu sorot yang sudah ada di badannya.",
  ],
  sections: [
    {
      id: "sirene",
      title: "Cara kerja sirene dan lampunya",
      blocks: [
        {
          type: "figure",
          file: "skema-kamera-ezviz-h8c-menghadap-pagar.webp",
          width: 1200,
          height: 675,
          alt: "Skema kamera di bawah atap teras yang menghadap carport dan pagar",
          caption: "Skema buatan kami. Kamera di bawah atap melihat carport dan pagar, sementara sirenenya terdengar sampai depan.",
        },
        "Saat kamera mendeteksi orang, sirenenya bisa berbunyi dan lampunya berkedip. Anda juga bisa menyalakannya sendiri dari HP ketika melihat orang yang mencurigakan.",
        "Atur jamnya. Sirene yang aktif sepanjang hari akan berbunyi untuk kurir, tetangga, dan anak-anak yang lewat. Kebanyakan rumah cukup mengaktifkannya dari larut malam sampai subuh.",
        "Sirene memberi peringatan, bukan menghentikan orang. Pagar, kunci, dan tetangga yang bisa dihubungi tetap diperlukan.",
      ],
    },
    {
      id: "fitur",
      title: "Fitur lain yang berguna",
      blocks: [
        {
          type: "list",
          items: [
            "Berputar dan mengikuti orang yang berjalan.",
            "Membedakan orang dari hewan, sehingga pemberitahuannya lebih sedikit.",
            "Menyimpan sampai 12 posisi, misalnya pagar, pintu, dan garasi.",
            "Berbicara dua arah dengan orang di depan pagar.",
            "Tahan cuaca.",
          ],
        },
        "Daftar ini mengikuti keterangan pabrik. Foto aslinya ada di [[https://www.ezviz.com/product/h8c/43162|halaman resmi EZVIZ]].",
      ],
    },
    {
      id: "malam",
      title: "Tiga pilihan gambar malam",
      blocks: [
        "Pilihan pertama berwarna, dengan lampu sorot menyala terus. Pilihan kedua hitam putih memakai inframerah, tanpa cahaya yang terlihat. Pilihan ketiga otomatis: lampunya baru menyala saat ada orang.",
        "Untuk rumah yang berdekatan, mulai dari pilihan ketiga. Lampu yang menyala semalaman bisa mengganggu kamar tetangga. Beda gambar berwarna dan inframerah dijelaskan di [[/blog/cctv-malam-hari/|CCTV malam hari]].",
      ],
    },
    {
      id: "letak",
      title: "Letak yang kami sarankan",
      blocks: [
        "Pasang di bawah atap teras atau kanopi, menghadap pagar secara menyerong. Kamera ini tahan cuaca, tetapi sambungan listriknya tetap harus terlindung dari air.",
        {
          type: "figure",
          file: "sudut-kamera-teras-dan-pagar-rumah.webp",
          width: 960,
          height: 540,
          alt: "Sudut pandang kamera ke teras dan pagar rumah",
          caption: "Teras dan pagar terlihat dalam satu gambar. Contoh dari pekerjaan kami, dengan kamera lain.",
        },
        "Beri ruang supaya kamera bisa berputar tanpa terhalang tiang. Usahakan juga tidak bisa diraih dari atas pagar, karena kartu memorinya ada di dalam kamera. Setelah terpasang, simpan posisi pagar, pintu, dan garasi di aplikasi. Anda cukup menekan satu titik untuk berpindah pandangan, tanpa memutarnya pelan-pelan.",
      ],
    },
    {
      id: "sinyal",
      title: "Sinyal WiFi di luar rumah",
      blocks: [
        "Tembok luar melemahkan sinyal lebih banyak daripada jarak. Tes dengan HP tepat di titik kamera, dengan pintu tertutup, karena begitulah keadaannya pada malam hari.",
        `Kalau videonya tersendat, sambungkan kamera dengan kabel LAN. Tarifnya ${LAN_CABLE.priceFormatted} per meter, sudah termasuk ongkos tarik. Untuk jalur 15 meter, tambahannya ${formatRupiah(LAN_CABLE.pricePerMeter * 15)}.`,
        "Kabel LAN hanya membawa gambar. Stopkontak untuk dayanya tetap harus ada dalam jangkauan kabel 5 meter.",
      ],
    },
    {
      id: "biaya",
      title: "Biaya untuk satu sampai tiga titik",
      blocks: [
        `Satu H8C ${harga("ezviz-h8c")}, dua ${total("ezviz-h8c", 2)}, dan tiga ${total("ezviz-h8c", 3)}. Sebagai pembanding, paket kabel Loewix 2 kamera ${loewix(2)} dan 3 kamera ${loewix(3)}, sudah dengan DVR.`,
        "Jadi mulai dari dua titik, paket kabel lebih murah. H8C lebih unggul kalau Anda menginginkan sirene, kamera yang berputar, atau tidak mau ada kabel gambar yang ditarik ke dalam rumah.",
      ],
    },
    {
      id: "banding",
      title: "Dibandingkan pilihan lain",
      blocks: [
        {
          type: "products",
          ids: [
            "ezviz-c6n",
            "jaify-s2-3g",
          ],
        },
        "[[/paket-cctv-wifi/ezviz-c6n/|C6N]] untuk dalam ruangan. [[/cctv-4g-tanpa-wifi/jaify-s2-3g/|Jaify S2-3G]] untuk luar ruangan yang tidak ada internetnya.",
      ],
    },
    {
      id: "garansi",
      title: "Garansi dan pembayaran",
      blocks: [
        "Garansi unit 1 tahun, garansi pemasangan 3 bulan. Pesanan sampai 8 kamera dibayar setelah terpasang. Saat serah terima, minta teknisi menunjukkan cara mematikan sirene, karena itu yang paling dicari saat berbunyi tengah malam.",
        "Coba juga satu putaran penuh: dekati pagar, tunggu pemberitahuannya masuk ke HP, lalu dengarkan sirenenya dari jalan. Kalau tetangga terdekat keberatan dengan suaranya, atur dulu jamnya sebelum teknisi pulang. Beri tahu juga penghuni rumah supaya tidak panik saat pertama kali mendengarnya.",
      ],
    },
    {
      id: "tidak-cocok",
      title: "Kapan Anda tidak perlu kamera ini",
      blocks: [
        "Kalau pagar Anda dijaga satpam dan lampu jalannya terang, kamera yang lebih sederhana di dalam rumah mungkin sudah cukup. Kalau yang hilang hanya paket kiriman, coba dulu kotak paket yang bisa dikunci.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal H8C",
  faq: [
    {
      question: "Berapa harga EZVIZ H8C terpasang?",
      answer: `${harga("ezviz-h8c")} per kamera 2MP, sudah termasuk pemasangan, setting ke HP, dan kartu memori 64 GB.`,
    },
    {
      question: "Apakah sirenenya sudah termasuk?",
      answer: "Ya, sirene dan lampunya menjadi satu dengan kamera. Tidak ada alat tambahan.",
    },
    {
      question: "Apakah sirenenya bisa dimatikan?",
      answer: "Bisa. Anda mengatur jam aktifnya atau mematikannya dari aplikasi.",
    },
    {
      question: "Apakah tahan hujan?",
      answer: "Pabriknya merancang kamera ini untuk luar ruangan. Tetap lindungi sambungan listriknya dan pasang di bawah atap kalau bisa.",
    },
  ],
  closing: {
    title: "Pesan EZVIZ H8C",
    text: "Kirim foto teras dari arah pagar, letak stopkontak, dan hasil tes WiFi di titik kamera lewat WhatsApp.",
  },
};

export const JAIFY_M3: AreaCity = {
  id: "jaify-m3",
  pageKey: "jaifyM3",
  name: "Jaify M3",
  areaServed: JABODETABEK,
  headingAccent: "Kamera 4G Dalam Ruangan, Ada Baterai Cadangan",
  place: {
    heading: "Jaify M3",
    service: "Jaify M3 terpasang",
    whatsapp: "Halo, saya ingin pasang Jaify M3 di tempat tanpa internet. Jumlah lokasi: , alamat: ",
    parent: {
      name: "CCTV 4G",
      path: "/cctv-4g-tanpa-wifi/",
    },
    productId: "jaify-m3",
  },
  intro: [
    `Jaify M3 ${harga("jaify-m3")} per kamera, sudah termasuk kartu Telkomsel, kartu memori 64 GB, kabel listrik 5 meter, pemasangan, dan setting ke HP. Kamera ini untuk ruangan yang tidak punya internet.`,
    "Tipe lengkapnya M3-3G. Yang kami pasang adalah versi UPS, yaitu yang punya baterai di dalamnya.",
  ],
  sections: [
    {
      id: "untuk",
      title: "Untuk siapa kamera ini dibuat",
      blocks: [
        {
          type: "figure",
          file: "skema-kamera-jaify-m3-di-atas-kasir.webp",
          width: 1200,
          height: 675,
          alt: "Skema outlet tanpa internet dengan kamera di atas kasir yang tersambung ke sinyal 4G",
          caption: "Skema buatan kami. Outlet hanya menyediakan stopkontak, sedangkan gambarnya dikirim lewat 4G.",
        },
        {
          type: "list",
          items: [
            "Pemilik outlet, kios, atau gerai yang belum dipasangi internet.",
            "Pemilik rumah kosong atau rumah yang sedang dikontrakkan.",
            "Kantor proyek dan gudang alat.",
            "Anak yang ingin melihat rumah orang tuanya di kota lain.",
          ],
        },
        "Kalau cabangnya lebih dari satu, semua kamera bisa dilihat dari satu akun. Hitungan biayanya ada di [[/cctv-untuk-banyak-outlet/|CCTV untuk banyak outlet]].",
      ],
    },
    {
      id: "baterai",
      title: "Baterainya bertahan berapa lama",
      blocks: [
        "Menurut Jaify, baterai 1.800 mAh di dalamnya membuat kamera tetap bekerja sekitar 2 jam saat listrik padam. Karena gambarnya lewat 4G, Anda masih bisa melihat ruangan walaupun router dan lampu mati.",
        "Dua jam cukup untuk pemadaman singkat, atau untuk melihat siapa yang mematikan listrik outlet. Baterai ini tidak dirancang untuk dipakai seharian tanpa colokan. Untuk itu, lihat [[/cctv-4g-tanpa-wifi/jaify-s2-4gs/|S2-4GS dengan panel surya]].",
      ],
    },
    {
      id: "fitur",
      title: "Spesifikasi singkat",
      blocks: [
        {
          type: "list",
          items: [
            "Resolusi 3MP.",
            "Berputar 345 derajat ke samping dan 60 derajat naik turun.",
            "Gambar malam berwarna, inframerah, atau otomatis, sampai 10 meter.",
            "Mikrofon dan pengeras suara, untuk berbicara dua arah.",
            "Kartu memori sampai 256 GB. Yang kami sertakan 64 GB.",
          ],
        },
        "Suara ditangkap dengan jelas dari jarak sekitar 5 meter. Semua angka berasal dari [[https://www.jaify.co.id/product_info/id-24.html|halaman resmi Jaify]], tempat Anda juga bisa melihat bentuk kameranya.",
      ],
    },
    {
      id: "kuota",
      title: "Kartu Telkomsel dan kuotanya",
      blocks: [
        "Kartunya sudah terpasang. Jaify menyatakan biaya internetnya mereka tanggung selama perangkat dipakai, jadi Anda tidak mengisi pulsa. Itu kebijakan Jaify, bukan janji dari kami.",
        "Jangan melepas atau menukar kartunya, karena bisa memengaruhi garansi. Beri tahu pegawai juga, supaya kartunya tidak dipindahkan ke HP.",
      ],
    },
    {
      id: "sinyal",
      title: "Cek sinyal sebelum memesan",
      blocks: [
        "Di dalam ruangan, sinyal seluler lebih lemah daripada di luar. Berdirilah di titik kamera dengan HP Telkomsel, tutup pintunya, lalu putar video selama beberapa menit pada jam ramai.",
        "Kalau tersendat, coba titik yang lebih dekat ke pintu atau jendela. Ruko dengan rolling door besi sebaiknya diuji dalam keadaan tertutup, karena begitulah keadaannya pada malam hari.",
      ],
    },
    {
      id: "letak",
      title: "Letak di outlet kecil",
      blocks: [
        {
          type: "figure",
          file: "sudut-kamera-meja-kasir-toko.webp",
          width: 960,
          height: 523,
          alt: "Sudut pandang kamera ke meja kasir toko",
          caption: "Laci, meja, dan pembeli terlihat sekaligus. Contoh dari pekerjaan kami, dengan kamera lain.",
        },
        "Pilih sudut plafon yang melihat laci kasir dari samping. Dari belakang, punggung kasir menutupi tangannya. Dari depan, wajah pembeli tidak terlihat.",
        "Jangan memakai stopkontak yang ikut dimatikan saat toko tutup. Baterainya akan habis dalam beberapa jam, dan kamera mati justru pada malam hari.",
      ],
    },
    {
      id: "banding",
      title: "Dibandingkan pilihan lain",
      blocks: [
        {
          type: "products",
          ids: [
            "ezviz-c6n",
            "jaify-s2-3g",
          ],
        },
        `Kalau di lokasi sudah ada WiFi, [[/paket-cctv-wifi/ezviz-c6n/|EZVIZ C6N]] lebih hemat ${formatRupiah(getWireless("jaify-m3").price - getWireless("ezviz-c6n").price)}. Untuk teras dan halaman, pakai [[/cctv-4g-tanpa-wifi/jaify-s2-3g/|S2-3G]] yang tahan hujan.`,
      ],
    },
    {
      id: "bayar",
      title: "Pembayaran dan garansi",
      blocks: [
        "Garansi unit 1 tahun dan garansi pemasangan 3 bulan. Pesanan sampai 8 kamera dibayar setelah terpasang. Di atas 8 kamera, ada uang muka 50 persen.",
        "Saat serah terima, cabut stopkontaknya sebentar dan lihat apakah gambarnya masih muncul di HP. Itu cara termudah memastikan baterainya bekerja.",
        "Tempelkan label kecil bertuliskan jangan dicabut di dekat stopkontaknya. Pegawai baru sering mencabut colokan untuk mengisi daya HP, dan pemilik baru tahu kameranya mati beberapa hari kemudian. Kalau memungkinkan, pakai stopkontak di atas plafon atau di dalam lemari.",
      ],
    },
    {
      id: "tidak-cocok",
      title: "Kapan Anda tidak perlu kamera ini",
      blocks: [
        "Kalau outlet Anda sudah berlangganan internet untuk mesin kasir atau pembayaran, kamera WiFi biasa sudah cukup. Kalau Anda sendiri yang menjaga kios setiap hari dan pulang membawa uangnya, gembok yang bagus mungkin lebih mendesak.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal M3",
  faq: [
    {
      question: "Berapa harga Jaify M3 terpasang?",
      answer: `${harga("jaify-m3")} per kamera, sudah termasuk kartu Telkomsel, kartu memori 64 GB, pemasangan, dan setting ke HP.`,
    },
    {
      question: "Apakah perlu WiFi?",
      answer: "Tidak. Kameranya memakai jaringan 4G lewat kartu bawaan. Yang dibutuhkan adalah stopkontak dan sinyal Telkomsel.",
    },
    {
      question: "Apakah bisa dipasang di teras?",
      answer: "Sebaiknya tidak. M3 dibuat untuk dalam ruangan. Untuk luar, pilih S2-3G.",
    },
    {
      question: "Berapa lama menyala saat listrik padam?",
      answer: "Sekitar 2 jam menurut Jaify. Lama sebenarnya bisa berbeda menurut pemakaian dan umur baterainya.",
    },
  ],
  closing: {
    title: "Pesan Jaify M3",
    text: "Kirim foto outlet atau ruangan dan tangkapan layar sinyal Telkomsel lewat WhatsApp. Untuk satu kamera, survei tidak diperlukan.",
  },
};

export const JAIFY_S2_3G: AreaCity = {
  id: "jaify-s2-3g",
  pageKey: "jaifyS23g",
  name: "Jaify S2-3G",
  areaServed: JABODETABEK,
  headingAccent: "Kamera 4G Luar Ruangan yang Ada Listrik",
  place: {
    heading: "Jaify S2-3G",
    service: "Jaify S2-3G terpasang",
    whatsapp: "Halo, saya ingin pasang Jaify S2-3G di luar ruangan. Jarak ke stopkontak: , alamat: ",
    parent: {
      name: "CCTV 4G",
      path: "/cctv-4g-tanpa-wifi/",
    },
    productId: "jaify-s2-3g",
  },
  intro: [
    `Jaify S2-3G ${harga("jaify-s2-3g")} per kamera, sudah termasuk kartu Telkomsel, kartu memori 64 GB, kabel listrik 5 meter, pemasangan, dan setting ke HP. Pakai tipe ini di luar ruangan yang punya listrik, tetapi tidak punya internet.`,
    "Angka 3G di namanya hanya nama tipe. Kameranya memakai jaringan 4G.",
  ],
  sections: [
    {
      id: "untuk",
      title: "Tempat yang cocok",
      blocks: [
        {
          type: "figure",
          file: "skema-kamera-jaify-s2-3g-dengan-stopkontak.webp",
          width: 1200,
          height: 675,
          alt: "Skema kamera luar ruangan dengan kabel listrik 5 meter ke stopkontak dan sinyal 4G",
          caption: "Skema buatan kami. Kabel listriknya 5 meter, sedangkan gambarnya dikirim lewat 4G.",
        },
        {
          type: "list",
          items: [
            "Teras outlet dan area parkir pelanggan.",
            "Halaman gudang yang internetnya tidak sampai ke luar.",
            "Pagar rumah kosong yang listriknya masih aktif.",
            "Pos jaga dan gerbang lingkungan.",
            "Proyek yang panel sementaranya sudah terpasang.",
          ],
        },
        "Ciri tempatnya selalu sama: ada stopkontak, ada sinyal Telkomsel, dan memasang internet bulanan terasa berlebihan.",
      ],
    },
    {
      id: "fitur",
      title: "Spesifikasi singkat",
      blocks: [
        {
          type: "list",
          items: [
            "Resolusi 3MP.",
            "Tahan air dan debu dengan rating IP66.",
            "Bisa berputar dan mengikuti orang.",
            "Gambar malam sampai 30 meter, dengan lampu putih dan inframerah.",
            "Berbicara dua arah.",
            "Kartu memori sampai 256 GB. Yang kami sertakan 64 GB.",
          ],
        },
        "Semua keterangan itu dari pabrik, dan bentuk kameranya bisa dilihat di [[https://www.jaify.co.id/product_info/id-10.html|halaman resmi Jaify]]. Jangkauan 30 meter berarti ada gambar, bukan berarti wajah masih bisa dikenali. Patokannya ada di [[/blog/jarak-pandang-cctv/|jarak pandang CCTV]].",
      ],
    },
    {
      id: "listrik",
      title: "Merencanakan kabel listriknya",
      blocks: [
        "Kabel 5 meter terdengar panjang, tetapi cepat habis. Dari kamera setinggi 3 meter, turun ke stopkontak saja sudah memakan lebih dari separuhnya. Ukur jalur lengkapnya sebelum menentukan titik.",
        "Stopkontak di luar harus terlindung dari hujan. Kalau tersedia, pakai stopkontak di dalam bangunan dan bawa kabelnya lewat lubang kecil di dinding. Jangan menyambung kabel di tempat terbuka.",
        "Pastikan juga tidak ada yang mencabutnya. Stopkontak teras sering dipakai bergantian untuk pompa, lampu, atau mengisi daya HP.",
      ],
    },
    {
      id: "tanpa-baterai",
      title: "Yang terjadi saat listrik padam",
      blocks: [
        "Tipe ini tidak kami jual dengan baterai cadangan. Saat listrik padam, kameranya ikut mati dan menyala lagi setelah listrik kembali. Kalau pemadaman sering terjadi di tempat Anda, pertimbangkan [[/cctv-4g-tanpa-wifi/jaify-s2-4gs/|S2-4GS]] yang memakai panel surya.",
        "Buka aplikasinya setelah pemadaman pertama. Pastikan kamera tersambung sendiri, dan arahnya masih seperti semula.",
      ],
    },
    {
      id: "kuota",
      title: "Kartu dan kuota internet",
      blocks: [
        "Kartu Telkomsel sudah ada di dalam kamera. Jaify menyatakan kuotanya mereka tanggung selama perangkat dipakai. Kebijakan itu milik Jaify. Kartunya jangan dilepas atau ditukar, karena bisa memengaruhi garansi.",
        "Di luar ruangan, sinyalnya biasanya lebih baik daripada di dalam. Tetap uji di titiknya, terutama di samping bangunan tinggi atau di balik tembok beton.",
      ],
    },
    {
      id: "letak",
      title: "Memasang di halaman dan parkiran",
      blocks: [
        {
          type: "figure",
          file: "rekaman-cctv-parkir-motor-di-tepi-jalan-malam.webp",
          width: 960,
          height: 456,
          alt: "Rekaman CCTV deretan motor parkir pada malam hari",
          caption: "Deretan motor lebih mudah dilihat dari samping daripada dari depan. Contoh dari pekerjaan kami, dengan kamera lain.",
        },
        "Pasang di dinding yang lebih tinggi dari jangkauan tangan, menghadap jalur masuk. Kendaraan yang parkir menutupi orang di belakangnya, jadi arahkan menyerong.",
        "Karena kamera bisa berputar, tentukan satu arah utama. Kamera yang terakhir dipakai melihat langit atau tembok akan tetap menghadap ke sana sampai seseorang mengubahnya.",
      ],
    },
    {
      id: "banding",
      title: "S2-3G atau tipe lain",
      blocks: [
        {
          type: "products",
          ids: [
            "ezviz-h8c",
            "jaify-m3",
            "jaify-s2-4gs",
          ],
        },
        "Sudah ada WiFi di titiknya: [[/paket-cctv-wifi/ezviz-h8c/|EZVIZ H8C]] lebih murah dan punya sirene. Titiknya di dalam ruangan: [[/cctv-4g-tanpa-wifi/jaify-m3/|M3]]. Tidak ada listrik: S2-4GS.",
      ],
    },
    {
      id: "bayar",
      title: "Pembayaran dan garansi",
      blocks: [
        "Garansi unit 1 tahun dan garansi pemasangan 3 bulan. Pesanan sampai 8 kamera dibayar setelah terpasang. Di atas 8 kamera, ada uang muka 50 persen.",
        "Saat serah terima, minta teknisi menunjukkan tiga hal di HP Anda: gambar langsung, rekaman beberapa menit sebelumnya, dan cara memutar arah kamera. Lakukan sendiri di depan teknisi. Setelah itu matikan WiFi di HP dan coba sekali lagi dengan data seluler.",
      ],
    },
    {
      id: "tidak-cocok",
      title: "Kapan Anda tidak perlu kamera ini",
      blocks: [
        "Kalau halaman itu masih satu bangunan dengan toko yang sudah punya DVR, tambahkan saja satu kamera kabel. Biayanya bisa lebih rendah dan rekamannya terkumpul di satu tempat. Lihat [[/tambah-kamera-cctv/|tambah kamera CCTV]].",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal S2-3G",
  faq: [
    {
      question: "Berapa harga Jaify S2-3G terpasang?",
      answer: `${harga("jaify-s2-3g")} per kamera, sudah termasuk kartu Telkomsel, kartu memori 64 GB, pemasangan, dan setting ke HP.`,
    },
    {
      question: "Apakah S2-3G memakai jaringan 3G?",
      answer: "Tidak. Itu nama tipenya. Kamera ini memakai jaringan 4G.",
    },
    {
      question: "Apa bedanya dengan S2-4GS?",
      answer: "S2-3G memakai listrik dari stopkontak. S2-4GS memakai baterai yang diisi panel surya, dan resolusinya 4MP.",
    },
    {
      question: "Apakah tahan hujan?",
      answer: "Badan kameranya memiliki rating IP66. Sambungan listriknya tetap harus dilindungi dari air.",
    },
  ],
  closing: {
    title: "Pesan Jaify S2-3G",
    text: "Kirim foto titik kamera, jarak ke stopkontak, dan tangkapan layar sinyal Telkomsel lewat WhatsApp.",
  },
};

export const JAIFY_S2_4GS: AreaCity = {
  id: "jaify-s2-4gs",
  pageKey: "jaifyS24gs",
  name: "Jaify S2-4GS",
  areaServed: JABODETABEK,
  headingAccent: "Kamera 4G dengan Panel Surya",
  place: {
    heading: "Jaify S2-4GS",
    service: "Jaify S2-4GS terpasang",
    whatsapp: "Halo, saya ingin pasang Jaify S2-4GS di lokasi tanpa listrik. Sudah ada tiang atau belum: , alamat: ",
    parent: {
      name: "CCTV 4G",
      path: "/cctv-4g-tanpa-wifi/",
    },
    productId: "jaify-s2-4gs",
  },
  intro: [
    `Jaify S2-4GS ${harga("jaify-s2-4gs")} per kamera, sudah termasuk panel surya, kartu Telkomsel, kartu memori 64 GB, pemasangan, dan setting ke HP. Kamera ini bekerja tanpa listrik PLN dan tanpa WiFi.`,
    "Halaman ini membahas unitnya. Kalau Anda masih menimbang apakah lokasinya cocok, mulai dari [[/cctv-tenaga-surya/|CCTV tenaga surya]].",
  ],
  sections: [
    {
      id: "isi",
      title: "Yang Anda terima",
      blocks: [
        {
          type: "figure",
          file: "skema-letak-panel-surya-jaify-s2-4gs.webp",
          width: 1200,
          height: 675,
          alt: "Skema panel surya dan kamera di tiang dengan jalur matahari pagi, siang, dan sore",
          caption: "Skema buatan kami. Panel harus bebas dari bayangan pada tengah hari, saat pengisiannya paling kuat.",
        },
        {
          type: "list",
          items: [
            "Kamera 4MP dengan baterai di dalamnya.",
            "Panel surya 7 watt.",
            "Kartu Telkomsel bawaan.",
            "Kartu memori 64 GB.",
            "Pemasangan dan setting ke HP.",
          ],
        },
        "Tiang tidak termasuk dalam daftar itu. Kalau di lokasi belum ada tiang atau dinding, sampaikan sejak awal supaya bisa dibicarakan.",
      ],
    },
    {
      id: "spesifikasi",
      title: "Spesifikasi singkat",
      blocks: [
        {
          type: "list",
          items: [
            "Resolusi 2560 x 1440, sampai 12 gambar per detik.",
            "Baterai 10.400 mAh.",
            "Berputar 355 derajat ke samping dan 95 derajat naik turun.",
            "Gambar malam berwarna sampai 30 meter, dengan sembilan lampu putih.",
            "Tahan air dan debu, IP66.",
            "Mendukung kartu memori sampai 512 GB.",
          ],
        },
        "Semua angka berasal dari [[https://www.jaify.co.id/product_info/id-12.html|halaman resmi Jaify]], lengkap dengan foto produknya.",
      ],
    },
    {
      id: "merekam",
      title: "Cara merekamnya berbeda",
      blocks: [
        "Kamera berlistrik merekam dengan kehalusan yang sama sepanjang hari. Tipe ini merekam dengan sedikit gambar per detik saat sepi, lalu beralih ke rekaman penuh ketika ada orang masuk.",
        "Hasilnya, Anda tetap punya catatan 24 jam tanpa menghabiskan baterai. Kekurangannya, benda kecil yang bergerak cepat saat sepi bisa terlihat patah-patah.",
        "Kecepatan 12 gambar per detik cukup untuk melihat orang dan kendaraan. Untuk jalan raya yang ramai, kamera berlistrik lebih sesuai. Pertimbangkan hal ini kalau tujuan Anda melihat pelat kendaraan yang melaju.",
      ],
    },
    {
      id: "hemat",
      title: "Kebiasaan yang menghemat baterai",
      blocks: [
        {
          type: "steps",
          items: [
            "Tutup aplikasinya setelah selesai melihat.",
            "Atur area deteksi supaya daun dan jalan umum tidak ikut memicu rekaman.",
            "Kurangi lampu putih kalau lokasinya masih mendapat cahaya lain.",
            "Bersihkan panel dari debu dan kotoran burung.",
          ],
        },
        "Pantau persentase baterai pada jam yang sama setiap hari selama minggu pertama. Kalau angkanya turun terus, masalahnya hampir selalu pada bayangan atau arah panel. Geser panelnya dulu sebelum mencurigai baterainya, lalu tunggu dua hari cerah untuk melihat perubahannya.",
      ],
    },
    {
      id: "tempat",
      title: "Contoh penempatan",
      blocks: [
        {
          type: "figure",
          file: "sudut-kamera-halaman-luas-dan-taman.webp",
          width: 960,
          height: 540,
          alt: "Sudut pandang kamera ke halaman luas dan taman",
          caption: "Lahan terbuka memberi matahari dan pandangan yang lebar. Contoh dari pekerjaan kami, dengan kamera lain.",
        },
        {
          type: "list",
          items: [
            "Kebun: di tiang dekat jalan masuk, menghadap jalur kendaraan.",
            "Kolam: menghadap pintu air dan gudang pakan.",
            "[[/pasang-cctv-proyek/|Proyek bangunan]]: di sudut pagar seng, menghadap tumpukan besi.",
            "Lahan kosong: menghadap sisi yang paling mudah dimasuki.",
          ],
        },
      ],
    },
    {
      id: "sinyal",
      title: "Dua syarat yang harus lolos",
      blocks: [
        "Syarat pertama adalah matahari langsung selama beberapa jam di tengah hari. Syarat kedua adalah sinyal Telkomsel di titik pemasangan. Kalau salah satunya gagal, kamera ini bukan jawabannya.",
        "Jaify menyatakan biaya internetnya mereka tanggung selama perangkat dipakai. Kartunya jangan dilepas, karena bisa memengaruhi garansi.",
      ],
    },
    {
      id: "banding",
      title: "S2-4GS atau S2-3G",
      blocks: [
        {
          type: "products",
          ids: [
            "jaify-s2-3g",
            "jaify-m3",
          ],
        },
        `Selisihnya dengan [[/cctv-4g-tanpa-wifi/jaify-s2-3g/|S2-3G]] adalah ${formatRupiah(getWireless("jaify-s2-4gs").price - getWireless("jaify-s2-3g").price)}. Kalau stopkontak ada dalam jarak 5 meter, S2-3G lebih murah dan tidak bergantung pada cuaca. Tetapi kalau listrik di tempat Anda sering padam, tipe surya lebih tenang.`,
      ],
    },
    {
      id: "bayar",
      title: "Pembayaran dan garansi",
      blocks: [
        "Garansi unit 1 tahun dan garansi pemasangan 3 bulan. Pesanan sampai 8 kamera dibayar setelah terpasang. Di atas 8 kamera, ada uang muka 50 persen.",
        "Catat tanggal pemasangannya dan foto panelnya dari depan. Foto itu berguna untuk membandingkan kalau pengisiannya menurun beberapa bulan kemudian. Ranting yang tumbuh pelan-pelan sering menjadi penyebabnya, dan perubahannya baru terlihat saat dua foto dibandingkan.",
      ],
    },
    {
      id: "tidak-cocok",
      title: "Kapan Anda tidak perlu kamera ini",
      blocks: [
        "Kalau lokasinya tertutup pohon rindang atau diapit bangunan tinggi, jangan memaksakan panel surya. Kalau yang dijaga hanya tanah kosong tanpa barang, papan nama dan kunjungan rutin mungkin sudah cukup.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal S2-4GS",
  faq: [
    {
      question: "Berapa harga Jaify S2-4GS terpasang?",
      answer: `${harga("jaify-s2-4gs")} per kamera, sudah termasuk panel surya, kartu Telkomsel, kartu memori 64 GB, pemasangan, dan setting ke HP.`,
    },
    {
      question: "Berapa hari bertahan tanpa matahari?",
      answer: "Kami tidak menulis angkanya, karena bergantung pada cuaca, jumlah gerakan, dan seberapa sering Anda membuka kameranya. Pantau persentasenya di aplikasi.",
    },
    {
      question: "Apakah bisa diisi dengan listrik?",
      answer: "Tanyakan sebelum memesan kalau Anda memerlukannya. Yang kami pasang memakai panel surya sebagai sumber dayanya.",
    },
    {
      question: "Apakah tiangnya termasuk?",
      answer: "Tidak. Kirim foto lokasinya supaya kami tahu apakah kamera bisa dipasang di dinding atau tiang yang sudah ada.",
    },
  ],
  closing: {
    title: "Pesan Jaify S2-4GS",
    text: "Kirim titik peta, foto lokasi pada tengah hari, dan tangkapan layar sinyal Telkomsel lewat WhatsApp.",
  },
};
