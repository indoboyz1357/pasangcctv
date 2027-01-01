// Halaman merek kamera dan halaman informasi: garansi, cara pemesanan, FAQ, checklist survei, kebijakan privasi.
// Tampilannya di components/AreaCityPage.tsx. Aturan isi sama dengan content/area-cities.ts.
// `info: true` berarti halaman informasi, jadi schema-nya WebPage, bukan Service.

import type { AreaCity } from "@/content/area-cities";
import { EXTRA_CABLE, getPackage } from "@/content/packages";

const loewix = (count: number) => getPackage("loewix-2mp", count).priceFormatted;
const [coaxial] = EXTRA_CABLE;
const JABODETABEK = ["Jakarta", "Bogor", "Depok", "Tangerang", "Bekasi"];

export const HIKVISION: AreaCity = {
  id: "cctv-hikvision",
  pageKey: "merekHikvision",
  name: "CCTV Hikvision",
  areaServed: JABODETABEK,
  headingAccent: "Seri, Harga, dan Pilihannya",
  place: {
    heading: "CCTV Hikvision",
    service: "Paket CCTV Hikvision",
    whatsapp: "Halo, saya ingin bertanya soal paket Hikvision.",
  },
  intro: [
    `CCTV Hikvision di daftar kami tersedia dalam 2MP dan 5MP. Paket 4 kamera 2MP ${getPackage("hikvision-2mp", 4).priceFormatted} dan 5MP ${getPackage("hikvision-5mp", 4).priceFormatted}, sudah termasuk DVR, hard disk, kabel, dan pemasangan di Jabodetabek.`,
    "Halaman ini membantu Anda memilih serinya, membaca tipe di kotaknya, dan menilai apakah selisih harganya memang terpakai.",
  ],
  sections: [
    {
      id: "seri",
      title: "Dua seri yang kami pasang",
      blocks: [
        "Seri [[/paket-cctv/hikvision-2mp/|Hikvision 2MP]] cocok untuk rumah, ruko, dan kantor dengan jarak pandang sekitar 10 meter. Seri [[/paket-cctv/hikvision-5mp/|Hikvision 5MP]] dipakai untuk titik yang lebih jauh, sekitar 15 sampai 20 meter. Angka jaraknya adalah perkiraan dari pekerjaan kami, bukan spesifikasi pabrik.",
        {
          type: "figure",
          file: "ilustrasi-ragam-bentuk-kamera-hikvision.webp",
          width: 960,
          height: 304,
          alt: "Ilustrasi deretan kamera Hikvision dengan berbagai bentuk kubah dan lensa",
          caption: "Ilustrasi ragam bentuk kamera. Tidak semuanya ada di paket kami, jadi cocokkan tipenya sebelum memesan.",
        },
        "Keduanya memakai kamera analog HD, kabel coaxial, dan DVR Hikvision. Untuk kamera IP dengan NVR, lihat [[/paket-cctv/hikvision-ip-2mp/|Hikvision IP 2MP]].",
      ],
    },
    {
      id: "harga",
      title: "Harga paket Hikvision terpasang",
      blocks: [
        {
          type: "prices",
          counts: [
            2,
            4,
            8,
          ],
        },
        `Bandingkan dua baris Hikvision di tabel dengan merek lain pada jumlah kamera yang sama. Kabel di luar jatah paket ${coaxial.priceFormatted} per meter.`,
        "Paket 2 sampai 8 kamera dibayar setelah terpasang. Untuk 9 sampai 16 kamera ada uang muka 50 persen, dan sisanya setelah pemasangan.",
      ],
    },
    {
      id: "kapan",
      title: "Kapan Hikvision layak dipilih",
      blocks: [
        {
          type: "list",
          items: [
            "Kantor atau gedung Anda sudah memakai Hikvision dan ingin sistemnya seragam.",
            "Dokumen pengadaan menyebut merek dan tipe tertentu.",
            "Ada titik khusus yang membutuhkan tipe di luar kebutuhan rumah biasa.",
          ],
        },
        "Kalau tidak ada satu pun yang berlaku, [[/cctv-hilook/|CCTV HiLook]] bisa memenuhi kebutuhan yang sama dengan harga lebih rendah. Perbandingan lengkapnya ada di [[/blog/hilook-vs-hikvision/|HiLook vs Hikvision]].",
      ],
    },
    {
      id: "periksa",
      title: "Memeriksa barang yang datang",
      blocks: [
        "Tulisan Hikvision di kotak belum cukup. Cocokkan tipe kamera dan DVR di label dengan yang tertulis di penawaran, lalu foto nomor serinya.",
        {
          type: "figure",
          file: "kotak-perekam-dan-kamera-hikvision.webp",
          width: 800,
          height: 696,
          alt: "Kotak perekam dan kamera Hikvision sebelum dibuka",
          caption: "Perangkat sebelum dipasang. Simpan kotaknya sampai masa garansi selesai. Contoh dari pekerjaan kami.",
        },
        {
          type: "steps",
          items: [
            "Periksa apakah segel kotaknya utuh.",
            "Samakan tipe di kotak dengan tipe di badan kamera.",
            "Catat nomor seri kamera dan DVR.",
            "Minta nota yang menyebut merek, tipe, dan tanggal pemasangan.",
          ],
        },
      ],
    },
    {
      id: "aplikasi",
      title: "Melihat dari HP",
      blocks: [
        "DVR Hikvision dibuka lewat aplikasi resminya di Android dan iPhone. Setting ke HP sudah termasuk dalam paket, dan teknisi mengajarkan cara memutar ulang rekaman saat serah terima.",
        "Pastikan perangkat didaftarkan ke akun Anda sendiri. Kalau DVR Anda dipasang orang lain dan belum bisa dibuka dari luar, lihat [[/jasa-setting-cctv-ke-hp/|jasa setting CCTV ke HP]].",
      ],
    },
    {
      id: "garansi",
      title: "Garansi",
      blocks: [
        "Garansi unit Hikvision di paket kami 2 tahun, ditambah garansi pemasangan 3 bulan. Dua masa itu dihitung terpisah, dan bedanya dijelaskan di [[/garansi-cctv/|garansi CCTV]].",
        {
          type: "figure",
          file: "kamera-dome-plafon-ruang-kantor.webp",
          width: 960,
          height: 540,
          alt: "Kamera dome putih terpasang di plafon ruang kantor",
          caption: "Kamera dome di plafon kantor. Contoh dari pekerjaan kami.",
        },
      ],
    },
    {
      id: "lama",
      title: "Menambah atau mengganti sistem Hikvision lama",
      blocks: [
        "DVR Hikvision lama belum tentu menerima kamera 5MP. Kirim foto label belakangnya sebelum membeli. Kalau DVR masih punya kanal kosong dan mendukung resolusinya, Anda cukup menambah kamera, seperti dijelaskan di [[/tambah-kamera-cctv/|tambah kamera CCTV]].",
        "Kalau gambarnya sudah tidak memadai, bandingkan dulu dengan [[/upgrade-cctv-lama/|upgrade sebagian]]. Kabel yang sehat sering bisa dipakai lagi.",
      ],
    },
    {
      id: "dalam-luar-2",
      title: "Bentuk kamera untuk dalam dan luar ruangan",
      blocks: [
        "Untuk ruang tamu, kantor, dan toko, kamera berbentuk kubah lebih rapi di plafon dan arahnya tidak mudah digeser orang. Untuk pagar dan parkiran, bentuk tabung lebih mudah diarahkan dan punya pelindung hujan di atas lensanya.",
        "Dalam paket, Anda bebas membagi jumlah kamera dalam dan luar. Sebutkan pembagiannya saat survei, misalnya dua di luar dan dua di dalam. Penjelasan bentuk lainnya ada di [[/blog/jenis-kamera-cctv/|jenis kamera CCTV]].",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu membelinya dari kami",
      blocks: [
        "Untuk satu kamera di dalam ruangan, sistem DVR dari merek apa pun berlebihan. Kamera WiFi sudah cukup. Kalau Anda sudah punya kamera Hikvision sendiri, kami bisa mengerjakan pemasangannya saja.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal Hikvision",
  faq: [
    {
      question: "Berapa harga paket Hikvision 4 kamera?",
      answer: "Ada dua pilihan, 2MP dan 5MP. Harga keduanya tercantum di tabel halaman ini, sudah termasuk pemasangan.",
    },
    {
      question: "Berapa lama garansi Hikvision?",
      answer: "Garansi unit 2 tahun dan garansi pemasangan 3 bulan.",
    },
    {
      question: "Apakah Hikvision lebih baik daripada HiLook?",
      answer: "Pilihan tipenya lebih banyak. Untuk rumah dan usaha kecil, HiLook sering sudah memadai dengan harga lebih rendah.",
    },
    {
      question: "Bisakah membeli kameranya sendiri lalu minta dipasang?",
      answer: "Bisa. Ongkos pasangnya dihitung per kamera dan belum termasuk bahan.",
    },
  ],
  closing: {
    title: "Tanya paket Hikvision",
    text: "Untuk CCTV Hikvision, kirim jumlah titik dan foto lokasinya. Kalau seri lain lebih cocok untuk kebutuhan Anda, kami sampaikan.",
  },
};

export const HILOOK: AreaCity = {
  id: "cctv-hilook",
  pageKey: "merekHilook",
  name: "CCTV HiLook",
  areaServed: JABODETABEK,
  headingAccent: "untuk Rumah dan Usaha Kecil",
  place: {
    heading: "CCTV HiLook",
    service: "Paket CCTV HiLook",
    whatsapp: "Halo, saya ingin bertanya soal paket HiLook.",
  },
  intro: [
    `CCTV HiLook adalah merek di bawah Hikvision yang ditujukan untuk kebutuhan sehari-hari. Paket 4 kamera 2MP ${getPackage("hilook-2mp", 4).priceFormatted} dan 5MP ${getPackage("hilook-5mp", 4).priceFormatted}, terpasang di Jabodetabek.`,
    "Merek ini kami sarankan ketika Anda ingin garansi unit 2 tahun, tetapi tidak membutuhkan fitur khusus.",
  ],
  sections: [
    {
      id: "posisi",
      title: "Di mana HiLook berada",
      blocks: [
        "Dari tiga merek paket kabel kami, harga HiLook berada di tengah. Loewix lebih murah dengan garansi unit 1 tahun. Hikvision lebih mahal dengan pilihan tipe lebih luas. HiLook mengambil masa garansi 2 tahun seperti Hikvision.",
        {
          type: "figure",
          file: "ilustrasi-kamera-dan-dvr-hilook.webp",
          width: 800,
          height: 355,
          alt: "Ilustrasi kamera dome, kamera bullet, dan DVR HiLook di atas meja",
          caption: "Ilustrasi kamera dalam dan luar ruangan bersama DVR HiLook.",
        },
        "Urutan itu bukan urutan kualitas gambar di rumah Anda. Letak kamera, cahaya, dan kebersihan lensa lebih menentukan daripada mereknya.",
      ],
    },
    {
      id: "seri",
      title: "Seri 2MP dan 5MP",
      blocks: [
        "[[/paket-cctv/hilook-2mp/|HiLook 2MP]] cukup untuk pagar, carport, ruang tamu, dan kasir. Jarak yang jelas kira-kira 10 meter.",
        "[[/paket-cctv/hilook-5mp/|HiLook 5MP]] lebih sesuai untuk halaman yang dalam atau jalan di depan rumah, sekitar 15 sampai 20 meter. Rekamannya memakai ruang hard disk lebih besar. Kalau masih ragu, baca [[/blog/perbedaan-cctv-2mp-dan-5mp/|CCTV 2MP atau 5MP]].",
      ],
    },
    {
      id: "harga",
      title: "Harga paket HiLook terpasang",
      blocks: [
        {
          type: "prices",
          counts: [
            2,
            4,
            8,
          ],
        },
        "Harga di tabel sudah termasuk kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP. Paket sampai 8 kamera dibayar setelah terpasang.",
        `Tambahan kabel di luar jatah paket ${coaxial.priceFormatted} per meter. Selisih HiLook dan Hikvision pada jumlah yang sama sering cukup untuk menambah satu titik.`,
      ],
    },
    {
      id: "cocok",
      title: "Tempat yang cocok",
      blocks: [
        "Rumah satu lantai biasanya memakai 2 sampai 4 kamera, dan rumah dua lantai 4 sampai 8. Ruko dua lantai sering dimulai dari 4 kamera. Susun titiknya dari pintu masuk, lalu tempat uang atau barang berharga.",
        {
          type: "figure",
          file: "monitor-cctv-rumah-4-kamera.webp",
          width: 960,
          height: 540,
          alt: "Monitor CCTV empat kamera menampilkan bagian depan dan dalam rumah",
          caption: "Empat titik sudah menjawab sebagian besar kebutuhan rumah. Contoh dari pekerjaan kami.",
        },
        "Letak setiap kameranya dibahas di [[/blog/posisi-pemasangan-cctv-rumah/|posisi CCTV rumah]].",
      ],
    },
    {
      id: "aplikasi",
      title: "Aplikasi dan akses",
      blocks: [
        "HiLook punya aplikasi resminya sendiri untuk melihat gambar langsung dan memutar ulang rekaman. Jangan menebak nama aplikasinya dari merek saja, karena tiap DVR punya petunjuk di menunya.",
        "Daftarkan DVR dengan email dan nomor Anda, bukan milik pemasang. Setelah itu bagikan akses terbatas ke keluarga.",
      ],
    },
    {
      id: "campur",
      title: "Mencampur HiLook dengan merek lain",
      blocks: [
        "Kamera analog HD dari merek berbeda kadang bisa dibaca DVR yang sama, tergantung format sinyal dan resolusinya. Periksa tipe DVR sebelum membeli kamera tambahan.",
        {
          type: "figure",
          file: "kamera-dome-di-plafon-dalam-ruangan.webp",
          width: 720,
          height: 450,
          alt: "Kamera dome kecil di plafon dalam ruangan",
          caption: "Kamera dome dalam ruangan tidak mencolok dan mudah dibersihkan. Contoh dari pekerjaan kami.",
        },
        "Untuk sistem baru, memakai satu merek lebih mudah dirawat. Pertanyaan garansinya juga hanya ke satu tempat.",
      ],
    },
    {
      id: "kabur",
      title: "Membaca penawaran HiLook dan Hikvision",
      blocks: [
        "Karena masih satu keluarga, dua nama ini kadang dicampur dalam penawaran. Minta merek kamera dan merek DVR ditulis terpisah beserta tipenya. Kalau judulnya Hikvision tetapi rinciannya HiLook, bandingkan harganya dengan harga HiLook.",
        "Perbedaan sasaran kedua merek kami jelaskan di [[/blog/hilook-vs-hikvision/|HiLook vs Hikvision]].",
      ],
    },
    {
      id: "tambah-2",
      title: "Memulai kecil lalu menambah",
      blocks: [
        "Anda tidak harus memasang semua titik sekaligus. Mulailah dari pagar dan pintu belakang, pakai beberapa minggu, lalu lihat bagian mana yang ternyata tidak terekam. Penambahan setelah itu lebih tepat sasaran daripada tebakan di awal.",
        "Supaya cara ini lancar, sisakan kanal di DVR. Kalau hari ini butuh empat kamera dan tahun depan mungkin enam, tanyakan harga DVR 8 channel sejak awal. Mengganti DVR belakangan berarti Anda membayar dua kali.",
        "Rencanakan juga jalur kabelnya. Pipa yang dipasang saat renovasi memudahkan kamera berikutnya, seperti dibahas di [[/tambah-kamera-cctv/|tambah kamera CCTV]].",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu HiLook",
      blocks: [
        "Kalau anggaran menjadi batas utama dan garansi unit 1 tahun tidak masalah, [[/cctv-loewix/|CCTV Loewix]] lebih murah dan sudah punya rekam suara 1 arah. Kalau hanya satu ruangan yang ingin dilihat, kamera WiFi sudah cukup.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal HiLook",
  faq: [
    {
      question: "Apakah HiLook buatan Hikvision?",
      answer: "HiLook adalah merek di bawah Hikvision, dengan sasaran rumah serta usaha kecil dan menengah.",
    },
    {
      question: "Berapa lama garansi HiLook?",
      answer: "Garansi unit 2 tahun, dan garansi pemasangan dari kami 3 bulan.",
    },
    {
      question: "Lebih baik HiLook 2MP atau 5MP?",
      answer: "2MP cukup untuk kebanyakan rumah. Pilih 5MP untuk titik yang jaraknya lebih dari sekitar 10 meter.",
    },
    {
      question: "Apakah HiLook bisa dilihat dari HP?",
      answer: "Bisa, lewat aplikasi resminya. Pengaturannya sudah termasuk dalam paket.",
    },
  ],
  closing: {
    title: "Tanya paket HiLook",
    text: "Untuk CCTV HiLook, kirim jumlah titik yang ingin dilihat dan jarak terjauhnya. Kami bantu memilih 2MP atau 5MP.",
  },
};

export const LOEWIX: AreaCity = {
  id: "cctv-loewix",
  pageKey: "merekLoewix",
  name: "CCTV Loewix",
  areaServed: JABODETABEK,
  headingAccent: "Berwarna Malam Hari dan Bersuara",
  place: {
    heading: "CCTV Loewix",
    service: "Paket CCTV Loewix 2MP",
    whatsapp: "Halo, saya ingin bertanya soal paket Loewix.",
  },
  intro: [
    `CCTV Loewix adalah pilihan dengan harga paling rendah di daftar kami. Paket 2 kamera ${loewix(2)}, dan 4 kamera ${loewix(4)}, sudah termasuk pemasangan di Jabodetabek.`,
    "Halaman ini membahas seri 2MP ColorVu dengan rekam suara 1 arah. Ada juga [[/paket-cctv/loewix-ip-4mp/|Loewix IP 4MP]] dengan NVR. Garansi unitnya 1 tahun, lebih pendek daripada HiLook dan Hikvision.",
  ],
  sections: [
    {
      id: "dapat",
      title: "Yang Anda dapat",
      blocks: [
        {
          type: "list",
          items: [
            "Kamera 2MP dengan gambar berwarna siang dan malam.",
            "Rekam suara 1 arah: Anda bisa mendengar, tetapi tidak bisa berbicara lewat kamera.",
            "DVR, hard disk, power supply, konektor, dan kabel.",
            "Pemasangan serta pengaturan ke HP.",
            "Kamera dalam atau luar ruangan, bebas dipilih.",
          ],
        },
        {
          type: "figure",
          file: "ilustrasi-empat-kamera-dan-dvr-loewix.webp",
          width: 800,
          height: 384,
          alt: "Ilustrasi empat kamera bullet Loewix di atas DVR",
          caption: "Ilustrasi paket 4 kamera Loewix. Bentuk kamera mengikuti pilihan dalam atau luar ruangan.",
        },
        "Isi untuk setiap jumlah kamera tercantum di [[/paket-cctv/loewix-2mp/|paket Loewix 2MP]].",
      ],
    },
    {
      id: "harga",
      title: "Harga dan isi paketnya",
      blocks: [
        {
          type: "prices",
          counts: [
            2,
            4,
            8,
          ],
        },
        "Paket 2 sampai 5 kamera memakai hard disk 500GB. Paket 6 sampai 10 kamera memakai 1TB, dan 11 sampai 16 kamera memakai 2TB. Jatah kabelnya rata-rata 20 meter per kamera, misalnya 80 meter untuk 4 kamera.",
        `Kabel tambahan ${coaxial.priceFormatted} per meter. Paket sampai 8 kamera dibayar setelah terpasang.`,
      ],
    },
    {
      id: "malam",
      title: "Gambar berwarna pada malam hari",
      blocks: [
        "Kamera ini tetap berwarna saat gelap karena dibantu lampu putih. Warna baju dan kendaraan lebih mudah dikenali daripada pada rekaman hitam putih.",
        {
          type: "figure",
          file: "rekaman-berwarna-jalan-taman-malam.webp",
          width: 870,
          height: 570,
          alt: "Rekaman CCTV berwarna jalan dan taman pada malam hari",
          caption: "Warna tanaman dan jalan masih terlihat pada malam hari. Contoh dari pekerjaan kami.",
        },
        "Lampunya bisa mengganggu kalau kamera menghadap kamar tetangga atau tempat tidur. Bahas letaknya saat survei. Cara kerjanya ada di [[/cctv-colorvu/|CCTV ColorVu]].",
      ],
    },
    {
      id: "suara",
      title: "Rekam suara 1 arah",
      blocks: [
        "Suara berguna di kasir dan meja tamu, tetapi tidak selalu perlu di carport. Anda bisa mematikannya per kamera dari DVR.",
        "Beri tahu orang bahwa suara ikut direkam. Batas dan pertimbangannya kami tulis di [[/blog/cctv-merekam-suara/|CCTV merekam suara]].",
      ],
    },
    {
      id: "jujur",
      title: "Yang perlu Anda pertimbangkan",
      blocks: [
        "Garansi unitnya 1 tahun, sedangkan HiLook dan Hikvision 2 tahun. Resolusi seri analognya 2MP, jadi titik yang jaraknya lebih dari sekitar 10 meter lebih cocok memakai seri IP 4MP atau 5MP dari merek lain.",
        "Kalau kantor Anda mensyaratkan merek tertentu di dokumen pengadaan, periksa dulu apakah Loewix diterima.",
        {
          type: "figure",
          file: "monitor-cctv-rumah-3-kamera-garasi-dan-teras.webp",
          width: 960,
          height: 469,
          alt: "Monitor CCTV tiga kamera menampilkan garasi dan teras rumah",
          caption: "Garasi dan teras adalah jarak yang nyaman untuk kamera 2MP. Contoh dari pekerjaan kami, mereknya tidak selalu Loewix.",
        },
      ],
    },
    {
      id: "banding",
      title: "Dibandingkan dengan HiLook",
      blocks: [
        "Pilih Loewix kalau harga dan gambar malam berwarna menjadi alasan utama. Pilih [[/cctv-hilook/|CCTV HiLook]] kalau masa garansi lebih penting, atau kalau ada titik yang membutuhkan 5MP.",
        "Kedua merek bisa dipantau dari HP dan sama-sama dipasang oleh tim yang sama, dengan garansi pemasangan 3 bulan.",
      ],
    },
    {
      id: "perawatan",
      title: "Merawat kamera berlampu putih",
      blocks: [
        "Cahaya putih menarik serangga, sehingga sarang laba-laba lebih cepat muncul di depan lensa. Bersihkan dengan kuas lembut setiap beberapa minggu. Lap kacanya kalau gambar malam mulai berkabut, dan periksa apakah semua lampunya masih menyala.",
        "Catat tanggal pemasangan di kotak kamera. Tanggal itu akan ditanyakan kalau Anda mengurus garansi.",
      ],
    },
    {
      id: "cocok-2",
      title: "Tempat yang cocok untuk 2MP",
      blocks: [
        "Rumah satu lantai, kos kecil, warung, dan kios biasanya punya jarak pandang pendek. Pagar ke teras hanya beberapa langkah, dan kasir ke pintu tidak sampai sepuluh meter. Di jarak seperti ini, resolusi 2MP sudah memadai.",
        "Anggarannya bisa dipakai untuk menutup lebih banyak titik. Pagar, carport, pintu belakang, dan lorong yang semuanya terlihat lebih berguna daripada satu gambar tajam di teras.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu paket ini",
      blocks: [
        "Untuk melihat satu ruangan di dalam rumah, kamera WiFi lebih murah dan tidak memerlukan DVR. Paket Loewix baru masuk akal mulai dari dua titik yang harus terekam terus.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal Loewix",
  faq: [
    {
      question: "Berapa harga paket Loewix 4 kamera?",
      answer: "Harganya tercantum di tabel halaman ini, sudah termasuk DVR 4 channel, hard disk 500GB, kabel 80 meter, dan pemasangan.",
    },
    {
      question: "Apakah Loewix bisa merekam suara?",
      answer: "Bisa, 1 arah. Anda mendengar suara di sekitar kamera, tetapi tidak bisa menjawab lewat kamera.",
    },
    {
      question: "Berapa lama garansi Loewix?",
      answer: "Garansi unit 1 tahun dan garansi pemasangan 3 bulan.",
    },
    {
      question: "Apakah ada Loewix 5MP?",
      answer: "Tidak ada. Loewix tersedia dalam 2MP analog dan 4MP IP camera. Untuk 5MP, pilihannya HiLook atau Hikvision.",
    },
  ],
  closing: {
    title: "Tanya paket Loewix",
    text: "Untuk CCTV Loewix, kirim jumlah titik dan foto lokasinya pada malam hari, supaya letak lampunya bisa dipertimbangkan.",
  },
};

export const COLORVU: AreaCity = {
  id: "cctv-colorvu",
  pageKey: "cctvColorvu",
  name: "CCTV ColorVu",
  areaServed: JABODETABEK,
  headingAccent: "Gambar Berwarna saat Gelap",
  place: {
    heading: "CCTV ColorVu",
    service: "Paket CCTV ColorVu",
    whatsapp: "Halo, saya ingin bertanya soal CCTV yang berwarna di malam hari.",
  },
  intro: [
    "CCTV ColorVu tetap menampilkan warna pada malam hari, sedangkan kamera inframerah berubah menjadi hitam putih. Caranya adalah lensa yang menangkap lebih banyak cahaya, sensor yang peka, dan lampu putih di badan kamera.",
    `Di daftar kami, seri yang memakai ColorVu adalah Loewix 2MP dan [[/paket-cctv/loewix-ip-4mp/|Loewix IP 4MP]]. Paket 4 kamera seri 2MP ${loewix(4)}, sudah terpasang.`,
  ],
  sections: [
    {
      id: "beda",
      title: "Bedanya dengan inframerah",
      blocks: [
        "Lampu inframerah tidak terlihat mata, tetapi gambarnya hanya hitam putih. ColorVu memakai cahaya putih yang lembut, sehingga warna baju, motor, dan mobil ikut terekam.",
        {
          type: "figure",
          file: "ilustrasi-gambar-malam-berwarna-dan-hitam-putih.webp",
          width: 960,
          height: 364,
          alt: "Ilustrasi mobil di halaman pada malam hari, sisi kiri berwarna dan sisi kanan hitam putih",
          caption: "Ilustrasi perbandingan. Hasil sebenarnya bergantung pada cahaya, jarak, dan tipe kamera.",
        },
        "Warna membantu saat Anda harus menjelaskan kejadian ke orang lain. Kalimat motor merah dengan jaket hijau lebih berguna daripada motor berwarna gelap.",
      ],
    },
    {
      id: "cocok",
      title: "Tempat yang cocok",
      blocks: [
        {
          type: "list",
          items: [
            "Carport dan pagar yang ada sedikit lampu.",
            "Pintu masuk toko setelah tutup.",
            "Parkiran yang warnanya perlu dikenali.",
            "Halaman yang penghuninya tidak keberatan dengan cahaya tambahan.",
          ],
        },
        {
          type: "figure",
          file: "rekaman-cctv-parkir-motor-di-tepi-jalan-malam.webp",
          width: 960,
          height: 456,
          alt: "Rekaman CCTV deretan motor di tepi jalan pada malam hari",
          caption: "Warna motor lebih mudah dibedakan kalau gambarnya berwarna. Contoh dari pekerjaan kami, pelat diburamkan.",
        },
      ],
    },
    {
      id: "tidak-cocok",
      title: "Tempat yang kurang cocok",
      blocks: [
        "Lampu putihnya terlihat. Di kamar bayi, di depan jendela tetangga, atau di teras yang dipakai bersantai, cahaya itu bisa mengganggu. Inframerah lebih baik untuk titik seperti ini.",
        "Serangga juga tertarik ke cahaya putih. Kamera di dekat kebun akan lebih cepat dipenuhi sarang laba-laba dan perlu dibersihkan lebih sering.",
        {
          type: "figure",
          file: "rekaman-inframerah-hitam-putih-gang-malam.webp",
          width: 590,
          height: 328,
          alt: "Rekaman CCTV inframerah hitam putih sebuah gang pada malam hari",
          caption: "Rekaman inframerah: bentuknya jelas, warnanya hilang. Contoh dari pekerjaan kami.",
        },
      ],
    },
    {
      id: "cahaya",
      title: "Tetap butuh cahaya",
      blocks: [
        "ColorVu bukan kamera yang melihat dalam gelap total sampai jauh. Jangkauan lampunya terbatas, jadi sudut halaman yang jauh tetap gelap. Tambahan satu lampu taman sering memberi perbedaan lebih besar daripada mengganti kamera.",
        "Uji pada jam paling gelap di tempat Anda. Berdirilah di titik yang penting, lalu lihat di HP apakah wajah dan warna baju masih terlihat. Penjelasan lebih luas ada di [[/blog/cctv-malam-hari/|CCTV malam hari]].",
      ],
    },
    {
      id: "istilah",
      title: "Nama yang mirip dan cara mengeceknya",
      blocks: [
        "ColorVu berasal dari Hikvision. Merek lain memakai nama berbeda untuk kemampuan yang serupa, misalnya full color. Nama di brosur tidak cukup, jadi minta contoh rekaman malam dari tipe yang sama.",
        {
          type: "steps",
          items: [
            "Tanyakan apakah kamera punya lampu putih, inframerah, atau keduanya.",
            "Tanyakan apakah mode lampunya bisa diganti dari menu.",
            "Lihat contoh rekaman tanpa lampu jalan di dekatnya.",
            "Bandingkan harga pada resolusi yang sama.",
          ],
        },
      ],
    },
    {
      id: "campur",
      title: "Tidak harus di semua titik",
      blocks: [
        "Satu sistem boleh memakai kamera berwarna di pagar dan kamera inframerah di dalam rumah, selama DVR mendukung keduanya. Dahulukan ColorVu di titik yang warnanya benar-benar akan dipakai sebagai petunjuk.",
        "Untuk jarak lebih dari sekitar 10 meter, resolusi juga berpengaruh. Kamera 2MP yang berwarna tetap kehilangan rincian di kejauhan. Patokannya ada di [[/blog/jarak-pandang-cctv/|jarak pandang CCTV]].",
      ],
    },
    {
      id: "harga",
      title: "Harga paket Loewix ColorVu",
      blocks: [
        `Paket 2 kamera ${loewix(2)}, 4 kamera ${loewix(4)}, dan 8 kamera ${loewix(8)}. Semuanya sudah termasuk DVR, hard disk, kabel, dan pemasangan.`,
        "Garansi unitnya 1 tahun dan garansi pemasangan 3 bulan. Isi lengkap dan jumlah kamera lain ada di [[/cctv-loewix/|halaman CCTV Loewix]].",
      ],
    },
    {
      id: "pasang-2",
      title: "Memasang supaya lampunya tidak merugikan",
      blocks: [
        "Cahaya putih yang mengenai dinding dekat kamera akan memantul dan membuat bagian lain tampak gelap. Beri jarak dari dinding samping, lalu pastikan tidak ada talang, daun, atau plang tepat di depan lensa.",
        "Lantai keramik basah dan bodi mobil juga memantulkan cahaya. Geser arahnya sedikit kalau muncul bercak putih di gambar. Periksa pada malam hari, karena masalah ini tidak terlihat saat siang.",
        "Di rumah yang berdekatan, beri tahu tetangga bahwa lampu itu berasal dari kamera. Tanyakan apakah cahayanya masuk ke kamar mereka. Mengubah arah pada minggu pertama lebih mudah daripada menyelesaikan keluhan belakangan.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu ColorVu",
      blocks: [
        "Kalau lampu teras menyala sepanjang malam, kamera biasa pun sering sudah menampilkan warna. Periksa dulu kamera yang Anda punya sebelum menggantinya. Untuk satu ruangan, kamera WiFi biasa sudah cukup. Untuk gudang yang selalu terang, uangnya lebih berguna sebagai tambahan titik kamera.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal ColorVu",
  faq: [
    {
      question: "Apa beda ColorVu dan inframerah?",
      answer: "ColorVu merekam berwarna dengan bantuan lampu putih. Inframerah merekam hitam putih dengan cahaya yang tidak terlihat mata.",
    },
    {
      question: "Apakah lampu ColorVu mengganggu tetangga?",
      answer: "Bisa, kalau menghadap jendela mereka. Atur arah kamera, atau pakai inframerah di titik itu.",
    },
    {
      question: "Apakah ColorVu berwarna dalam gelap total?",
      answer: "Selama masih dalam jangkauan lampu kameranya. Di luar jangkauan itu, gambar tetap gelap.",
    },
    {
      question: "Paket mana yang memakai ColorVu?",
      answer: "Di daftar kami, seri Loewix 2MP dan Loewix IP 4MP.",
    },
  ],
  closing: {
    title: "Tanya soal gambar malam",
    text: "Bingung memilih CCTV ColorVu atau inframerah? Kirim foto lokasi Anda pada malam hari tanpa lampu kilat, dan kami bantu menilainya.",
  },
};

export const GARANSI: AreaCity = {
  id: "garansi-cctv",
  pageKey: "garansiCctv",
  name: "Garansi CCTV",
  areaServed: JABODETABEK,
  headingAccent: "Unit dan Pemasangan",
  place: {
    heading: "Garansi CCTV",
    service: "Garansi CCTV",
    whatsapp: "Halo, saya ingin bertanya soal garansi CCTV. Tanggal pemasangannya:",
    info: true,
  },
  intro: [
    "Garansi CCTV dari kami terdiri dari dua bagian. Garansi unit berlaku untuk perangkatnya: Loewix, EZVIZ, dan Jaify 1 tahun, HiLook dan Hikvision 2 tahun. Garansi pemasangan berlaku untuk pekerjaan kami, selama 3 bulan.",
    "Dua masa itu berjalan sendiri-sendiri. Kamera yang rusak pada bulan kesepuluh masih bisa masuk garansi unit, walaupun garansi pemasangannya sudah lewat.",
  ],
  sections: [
    {
      id: "unit",
      title: "Garansi unit",
      blocks: [
        {
          type: "list",
          items: [
            "Loewix: 1 tahun.",
            "HiLook: 2 tahun.",
            "Hikvision: 2 tahun.",
            "EZVIZ dan Jaify: 1 tahun.",
          ],
        },
        {
          type: "figure",
          file: "rak-berisi-kotak-kamera-dan-dvr-hikvision.webp",
          width: 800,
          height: 620,
          alt: "Rak besi berisi kotak kamera dan DVR Hikvision",
          caption: "Kotak perangkat menyimpan tipe dan nomor seri. Dua keterangan itu dibutuhkan saat klaim.",
        },
        "Masa garansi unit mengikuti merek yang Anda pilih, bukan jumlah kameranya. Paket 2 kamera dan 16 kamera dari merek yang sama mendapat masa yang sama.",
      ],
    },
    {
      id: "pasang",
      title: "Garansi pemasangan",
      blocks: [
        "Garansi pemasangan 3 bulan berkaitan dengan pekerjaan tim kami, misalnya sambungan konektor, dudukan kamera, dan jalur kabel yang kami tarik. Garansi ini juga berlaku kalau Anda membeli kameranya sendiri dan hanya memakai jasa pasang kami.",
        {
          type: "figure",
          file: "memasang-ulang-kamera-di-balok-kayu.webp",
          width: 600,
          height: 410,
          alt: "Kamera CCTV dipasang ulang di balok kayu",
          caption: "Dudukan dan sambungan termasuk bagian pekerjaan pemasangan. Contoh dari pekerjaan kami.",
        },
        "Untuk barang yang Anda beli dari toko lain, garansi unitnya tetap di toko itu.",
      ],
    },
    {
      id: "bedakan",
      title: "Membedakan kerusakan unit dan pemasangan",
      blocks: [
        "Anda tidak harus tahu jawabannya sebelum menghubungi kami. Tetapi pemeriksaan singkat ini membuat penanganannya lebih cepat.",
        {
          type: "steps",
          items: [
            "Catat kamera mana yang bermasalah dan sejak kapan.",
            "Periksa adaptor dan stopkontaknya.",
            "Tukar kabelnya di belakang DVR. Kalau gangguan pindah mengikuti kabel, sumbernya ada di kamera atau jalurnya.",
            "Ambil foto layar dan foto kameranya.",
          ],
        },
        "Langkah tukar kabel dijelaskan di [[/blog/cctv-no-video/|CCTV no video]].",
      ],
    },
    {
      id: "siapkan",
      title: "Yang perlu disimpan sejak hari pertama",
      blocks: [
        {
          type: "list",
          items: [
            "Nota atau bukti pembayaran dengan tanggal pemasangan.",
            "Foto label dan nomor seri kamera serta DVR.",
            "Kotak perangkat, kalau tempatnya ada.",
            "Percakapan WhatsApp yang menyebut merek dan jumlah kamera.",
          ],
        },
        "Foto semuanya dan simpan di satu album di HP. Nota kertas mudah pudar sebelum masa garansinya selesai.",
      ],
    },
    {
      id: "klaim",
      title: "Menghubungi kami saat ada masalah",
      blocks: [
        "Kirim pesan WhatsApp berisi nama, alamat, tanggal pemasangan, dan foto gangguannya. Tim kami memeriksa keterangannya, lalu menyampaikan langkah berikutnya.",
        "Jangan membuka badan kamera atau DVR sebelum bertanya. Jangan pula memformat hard disk, karena rekaman yang masih dibutuhkan bisa hilang.",
      ],
    },
    {
      id: "tanya",
      title: "Yang sebaiknya ditanyakan sebelum membeli",
      blocks: [
        "Halaman ini tidak memuat daftar kerusakan yang ditanggung atau ditolak. Ketentuannya bisa berbeda untuk setiap merek dan keadaan, misalnya akibat petir, air, atau perangkat yang sudah dibuka orang lain. Minta jawabannya secara tertulis sebelum membayar.",
        {
          type: "list",
          items: [
            "Apakah unit pengganti baru atau hasil perbaikan?",
            "Siapa yang menanggung ongkos kunjungan selama masa garansi?",
            "Apakah hard disk dan power supply ikut digaransi?",
            "Apa yang membatalkan garansi?",
          ],
        },
        "Pertanyaan yang sama berlaku untuk pemasang mana pun. Daftar lengkapnya ada di [[/blog/cara-memilih-jasa-pasang-cctv/|cara memilih jasa pasang CCTV]].",
      ],
    },
    {
      id: "lewat",
      title: "Kalau masa garansi sudah lewat",
      blocks: [
        "CCTV Anda tetap bisa diperbaiki. Bandingkan ongkos perbaikan dengan harga unit baru sebelum memutuskan. Kami menangani keduanya lewat [[/jasa-service-cctv/|jasa service CCTV]], termasuk untuk sistem yang dipasang orang lain.",
        "Kerusakan yang berulang di titik yang sama biasanya punya penyebab di sekitarnya, misalnya air yang merembes atau listrik yang tidak stabil. Perbaiki penyebabnya dulu, karena unit baru di tempat yang sama bisa rusak dengan cara yang sama.",
      ],
    },
    {
      id: "contoh-2",
      title: "Tiga contoh supaya tidak tertukar",
      blocks: [
        {
          type: "list",
          items: [
            "Kamera HiLook mati sendiri pada bulan ke-14. Garansi pemasangan sudah lewat, tetapi masa garansi unitnya masih berjalan.",
            "Gambar hilang karena sambungan yang kami pasang kendur pada bulan kedua. Ini urusan garansi pemasangan.",
            "Kamera Loewix bermasalah pada bulan ke-15. Masa garansi unit 1 tahunnya sudah lewat, jadi penanganannya masuk servis.",
          ],
        },
        "Contoh ini hanya menjelaskan masa berlakunya. Hasil pemeriksaan tetap menentukan apakah sebuah kerusakan ditanggung.",
        "Perbedaan masa ini juga patut dihitung saat membandingkan harga. Paket Loewix lebih murah, sedangkan HiLook dan Hikvision memberi waktu satu tahun lebih panjang untuk perangkatnya.",
      ],
    },
    {
      id: "tidak-perlu",
      title: "Kapan Anda tidak perlu klaim",
      blocks: [
        "Gambar buram sering selesai dengan mengelap lensa. Kamera yang mati mendadak kadang hanya karena stopkontaknya terlepas. Coba dua hal itu dulu, karena Anda tidak perlu menunggu siapa pun untuk melakukannya.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal garansi",
  faq: [
    {
      question: "Berapa lama garansi CCTV?",
      answer: "Garansi unit Loewix 1 tahun, HiLook dan Hikvision 2 tahun. Garansi pemasangan 3 bulan untuk semua merek.",
    },
    {
      question: "Apakah jasa pasang saja mendapat garansi?",
      answer: "Ya, garansi pemasangan 3 bulan. Garansi kameranya mengikuti toko tempat Anda membelinya.",
    },
    {
      question: "Apa yang dibutuhkan untuk klaim?",
      answer: "Tanggal pemasangan, foto label perangkat, dan foto atau video gangguannya.",
    },
    {
      question: "Apakah kerusakan karena petir ditanggung?",
      answer: "Tanyakan sebelum membeli dan minta jawabannya tertulis, karena ketentuannya bisa berbeda untuk setiap merek.",
    },
  ],
  closing: {
    title: "Ada masalah dengan CCTV Anda?",
    text: "Untuk garansi CCTV yang kami pasang, kirim tanggal pemasangan, alamat, dan foto gangguannya lewat WhatsApp.",
  },
};

export const CARA_PESAN: AreaCity = {
  id: "cara-pemesanan",
  pageKey: "caraPemesanan",
  name: "Cara pemesanan",
  areaServed: JABODETABEK,
  headingAccent: "dari Pesan WhatsApp sampai Menyala",
  place: {
    heading: "Cara Pesan CCTV",
    service: "Cara Pesan CCTV",
    whatsapp: "Halo, saya ingin pasang CCTV. Jenis tempat: , lokasi: , yang ingin dilihat: ",
    info: true,
  },
  intro: [
    "Cara pesan CCTV di sini dimulai dari satu pesan WhatsApp. Setelah itu ada survei gratis, penawaran, pemasangan, dan serah terima. Anda tidak wajib memesan setelah survei.",
    "Untuk paket 2 sampai 8 kamera, pembayaran dilakukan setelah kamera terpasang. Paket 9 sampai 16 kamera memakai uang muka 50 persen.",
  ],
  sections: [
    {
      id: "pesan",
      title: "Langkah 1: kirim pesan",
      blocks: [
        "Cukup tulis tiga hal: jenis tempat, lokasinya, dan apa yang ingin Anda lihat. Tidak perlu tahu jumlah kamera atau istilah teknisnya.",
        {
          type: "list",
          items: [
            "Rumah dua lantai di Cipondoh, ingin melihat pagar dan carport.",
            "Toko sembako di Pamulang, sering selisih uang kasir.",
            "Gudang di Cikupa, ingin melihat pintu bongkar muat.",
          ],
        },
        "Tambahkan foto lokasi kalau ada. Foto dari jalan dan dari dalam sudah banyak membantu.",
      ],
    },
    {
      id: "survei",
      title: "Langkah 2: survei lokasi",
      blocks: [
        "Teknisi datang memeriksa titik kamera, arah cahaya, jalur kabel, dan tempat DVR. Survei gratis untuk seluruh Jabodetabek, tanpa ongkos perjalanan.",
        {
          type: "figure",
          file: "ilustrasi-petugas-survei-membawa-papan-catatan.webp",
          width: 800,
          height: 388,
          alt: "Ilustrasi petugas berbaju biru membawa papan catatan di depan rumah",
          caption: "Ilustrasi survei. Denah dan catatan titik kamera sebaiknya difoto juga oleh pemilik.",
        },
        "Ikutlah berkeliling. Anda yang tahu pintu mana yang jarang dikunci dan jam berapa rumah kosong. Persiapannya ada di [[/checklist-survei-cctv/|checklist survei CCTV]], dan penjelasan surveinya di [[/survei-lokasi-gratis/|survei lokasi gratis]].",
      ],
    },
    {
      id: "penawaran",
      title: "Langkah 3: penawaran",
      blocks: [
        "Penawaran yang baik menyebut merek, resolusi, jumlah kamera, isi DVR dan hard disk, panjang kabel, serta masa garansi. Baca satu per satu sebelum menyetujui.",
        `Harga paket sudah termasuk perangkat, kabel sesuai jatah, pemasangan, dan setting ke HP. Kalau jalur kabelnya lebih panjang, kelebihannya ${coaxial.priceFormatted} per meter. Tanyakan perkiraan meternya sekarang, bukan setelah selesai.`,
        "Harga setiap jumlah kamera bisa dilihat di [[/harga-pasang-cctv/|harga pasang CCTV]].",
      ],
    },
    {
      id: "jadwal",
      title: "Langkah 4: sepakati jadwal",
      blocks: [
        "Pilih hari ketika ada orang yang bisa mengambil keputusan di lokasi. Teknisi mungkin perlu bertanya soal jalur kabel atau titik yang ternyata terhalang.",
        "Untuk toko dan kantor, sebutkan jam sepi. Untuk cluster atau gedung, urus izin masuk teknisi lebih dulu.",
      ],
    },
    {
      id: "pasang",
      title: "Langkah 5: pemasangan",
      blocks: [
        "Kabel ditarik, kamera dipasang, lalu gambarnya dicek di monitor. Sebelum dudukan dikencangkan, lihat dulu gambarnya dan minta digeser kalau ada yang tertutup.",
        {
          type: "figure",
          file: "teknisi-menarik-kabel-kamera-di-plafon.webp",
          width: 960,
          height: 615,
          alt: "Teknisi menarik kabel kamera lewat plafon",
          caption: "Penarikan kabel biasanya bagian yang paling lama. Contoh dari pekerjaan kami.",
        },
        "Singkirkan barang di bawah titik bor. Kalau ada perubahan jumlah kamera di tengah pekerjaan, sepakati harganya sebelum diteruskan.",
      ],
    },
    {
      id: "serah",
      title: "Langkah 6: serah terima dan pembayaran",
      blocks: [
        "Teknisi menyambungkan DVR ke HP Anda dan mengajarkan cara melihat gambar langsung serta memutar ulang rekaman.",
        {
          type: "steps",
          items: [
            "Buka semua kamera dari HP dengan data seluler.",
            "Putar rekaman beberapa menit terakhir.",
            "Pastikan jam di layar benar.",
            "Minta kata sandi DVR, lalu ganti sendiri.",
            "Simpan nota dengan tanggal pemasangan.",
          ],
        },
        "Setelah semuanya sesuai, barulah pelunasan dilakukan. Simpan notanya, karena tanggal pemasangan dibutuhkan saat mengurus [[/garansi-cctv/|garansi CCTV]].",
      ],
    },
    {
      id: "ubah",
      title: "Kalau rencananya berubah",
      blocks: [
        "Hasil survei kadang berbeda dari perkiraan awal, misalnya butuh empat kamera padahal Anda memikirkan dua. Tanyakan alasannya dan minta ditunjukkan titik yang tidak terlihat. Kalau anggarannya belum cukup, dahulukan titik yang paling penting.",
        "Jangan ragu menunda. Harga dan isi paket tertulis di situs, sehingga Anda bisa membandingkannya kapan saja.",
      ],
    },
    {
      id: "siapa-2",
      title: "Kalau Anda bukan pemilik bangunan",
      blocks: [
        "Penyewa rumah atau ruko sebaiknya meminta izin pemilik sebelum dinding dibor. Tanyakan juga apakah kabel boleh ditinggal saat masa sewa berakhir. Simpan jawabannya dalam bentuk pesan.",
        "Untuk kantor, tentukan siapa yang menyetujui penawaran dan siapa yang memegang akses DVR. Dua orang itu sering berbeda, dan pemasangan bisa tertunda kalau keduanya baru dicari pada hari kerja teknisi.",
        "Kalau Anda memesan untuk rumah orang tua, minta satu orang di sana ikut saat serah terima. Dialah yang nanti ditanya ketika salah satu kamera mati. Kirimkan juga nomor kontaknya kepada kami, supaya teknisi tidak menunggu di depan pagar.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu memesan",
      blocks: [
        "Kalau setelah membaca ini kebutuhan Anda ternyata hanya satu kamera di dalam rumah, beli kamera WiFi dan pasang sendiri. Anda menghemat biaya, dan kami tidak perlu datang.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal pemesanan",
  faq: [
    {
      question: "Apakah harus membayar uang muka?",
      answer: "Tidak untuk pemesanan sampai 8 kamera, termasuk kamera WiFi dan 4G. Paket 9 sampai 16 kamera memakai uang muka 50 persen.",
    },
    {
      question: "Apakah wajib memesan setelah survei?",
      answer: "Tidak. Surveinya gratis, dan Anda bebas membandingkan dengan penawaran lain.",
    },
    {
      question: "Bisakah memesan tanpa survei?",
      answer: "Untuk satu kamera WiFi atau 4G, survei tidak diperlukan. Untuk paket kabel di lokasi sederhana, foto yang jelas bisa menjadi bahan awal. Survei tetap disarankan supaya jalur kabel dan titiknya tidak meleset.",
    },
    {
      question: "Apakah bisa hanya jasa pasang?",
      answer: "Bisa. Ongkosnya dihitung per kamera, belum termasuk bahan, dan mendapat garansi pemasangan 3 bulan.",
    },
  ],
  closing: {
    title: "Mulai dari satu pesan",
    text: "Itulah cara pesan CCTV di sini. Tulis jenis tempat, lokasi, dan apa yang ingin Anda lihat. Sisanya kami bantu.",
  },
};

export const FAQ: AreaCity = {
  id: "faq",
  pageKey: "faq",
  name: "FAQ",
  areaServed: JABODETABEK,
  headingAccent: "Harga, Pemasangan, dan Pemakaian",
  place: {
    heading: "FAQ CCTV",
    service: "FAQ CCTV",
    whatsapp: "Halo, saya punya pertanyaan soal CCTV.",
    info: true,
  },
  intro: [
    "Halaman FAQ CCTV ini mengumpulkan pertanyaan yang perlu dijawab sebelum membeli. Jawabannya singkat, dan setiap topik punya tautan ke penjelasan yang lebih lengkap.",
    "Pertanyaan yang jawabannya bergantung pada lokasi kami tulis apa adanya: tergantung survei.",
  ],
  sections: [
    {
      id: "harga",
      title: "Harga dan pembayaran",
      blocks: [
        {
          type: "h3",
          text: "Berapa harga pasang CCTV?",
        },
        `Paket 2 kamera Loewix 2MP ${loewix(2)}, 4 kamera ${loewix(4)}, dan 8 kamera ${loewix(8)}. Merek dan jumlah lain ada di [[/paket-cctv/|daftar paket CCTV]].`,
        {
          type: "h3",
          text: "Apa saja yang sudah termasuk?",
        },
        "Kamera, DVR, hard disk, kabel sesuai jatah, pemasangan, dan setting ke HP. Monitor dan UPS tidak termasuk.",
        {
          type: "h3",
          text: "Kapan membayarnya?",
        },
        "Sampai 8 kamera dibayar setelah terpasang, baik paket kabel maupun kamera WiFi dan 4G. Di atas 8 kamera, ada uang muka 50 persen.",
        {
          type: "h3",
          text: "Adakah biaya kabel tambahan?",
        },
        `Ada, kalau jalurnya melebihi jatah paket: ${coaxial.priceFormatted} per meter.`,
      ],
    },
    {
      id: "memilih",
      title: "Memilih kamera",
      blocks: [
        {
          type: "figure",
          file: "ilustrasi-deretan-kamera-cctv-di-meja-pamer.webp",
          width: 960,
          height: 540,
          alt: "Ilustrasi deretan kamera CCTV dan layar kecil di meja pamer",
          caption: "Ilustrasi beragam bentuk kamera. Yang menentukan adalah titik pemasangannya, bukan banyaknya pilihan.",
        },
        {
          type: "h3",
          text: "2MP atau 5MP?",
        },
        "2MP cukup untuk kebanyakan rumah, jelas sampai sekitar 10 meter. 5MP untuk jarak sekitar 15 sampai 20 meter.",
        {
          type: "h3",
          text: "Apa beda Loewix, HiLook, dan Hikvision?",
        },
        "[[/cctv-loewix/|Loewix]] paling murah, berwarna pada malam hari, garansi unit 1 tahun. [[/cctv-hilook/|HiLook]] berada di tengah dengan garansi 2 tahun. [[/cctv-hikvision/|Hikvision]] punya pilihan tipe paling luas, garansi 2 tahun.",
        {
          type: "h3",
          text: "Berapa kamera yang saya butuhkan?",
        },
        "Rumah satu lantai 2 sampai 4, rumah dua lantai 4 sampai 8, ruko dua lantai mulai dari 4, dan kantor 6 sampai 8. Gudang tergantung survei.",
        {
          type: "h3",
          text: "Apakah tersedia CCTV WiFi atau tanpa internet?",
        },
        "Tersedia. [[/paket-cctv-wifi/|Paket CCTV WiFi]] untuk lokasi yang sudah ada internet, dan [[/cctv-4g-tanpa-wifi/|CCTV 4G]] untuk yang belum. Keduanya dijual per kamera.",
      ],
    },
    {
      id: "pasang",
      title: "Survei dan pemasangan",
      blocks: [
        {
          type: "h3",
          text: "Apakah surveinya gratis?",
        },
        "Ya, untuk seluruh Jabodetabek, tanpa ongkos perjalanan dan tanpa kewajiban memesan.",
        {
          type: "h3",
          text: "Berapa lama pemasangannya?",
        },
        "Tergantung jumlah kamera, plafon, dan jalur kabelnya. Tanyakan perkiraannya setelah survei, karena angka sebelum itu hanya tebakan.",
        {
          type: "h3",
          text: "Bisakah kabelnya tidak terlihat?",
        },
        "Di banyak bangunan bisa, lewat plafon atau pelindung sewarna dinding. Lihat [[/blog/kabel-cctv-rapi/|kabel CCTV rapi]].",
        {
          type: "h3",
          text: "Bagaimana urutan pemesanannya?",
        },
        "Kirim pesan, survei, penawaran, pemasangan, lalu serah terima. Rinciannya ada di [[/cara-pemesanan/|cara pesan CCTV]].",
      ],
    },
    {
      id: "pakai",
      title: "Pemakaian sehari-hari",
      blocks: [
        {
          type: "figure",
          file: "pantau-cctv-rumah-dari-hp.webp",
          width: 960,
          height: 527,
          alt: "HP menampilkan gambar CCTV rumah",
          caption: "Gambar CCTV dibuka dari HP. Contoh dari pekerjaan kami.",
        },
        {
          type: "h3",
          text: "Apakah CCTV butuh internet?",
        },
        "Tidak untuk merekam. Internet hanya dibutuhkan untuk melihat dari luar dan menerima notifikasi.",
        {
          type: "h3",
          text: "Berapa hari rekaman tersimpan?",
        },
        "Bergantung pada jumlah kamera, resolusi, kapasitas hard disk, dan pengaturannya. Cek tanggal rekaman paling lama di DVR Anda.",
        {
          type: "h3",
          text: "Apakah CCTV tetap menyala saat listrik padam?",
        },
        "Hanya kalau DVR dan kameranya memakai listrik cadangan, misalnya UPS.",
        {
          type: "h3",
          text: "Bisakah CCTV diretas?",
        },
        "Bisa, terutama kalau kata sandi bawaannya tidak diganti. Pencegahannya ada di [[/blog/cctv-diretas/|CCTV diretas]].",
      ],
    },
    {
      id: "rusak",
      title: "Garansi dan perbaikan",
      blocks: [
        {
          type: "h3",
          text: "Berapa lama garansinya?",
        },
        "Garansi unit Loewix 1 tahun, HiLook dan Hikvision 2 tahun. Garansi pemasangan 3 bulan. Selengkapnya di [[/garansi-cctv/|garansi CCTV]].",
        {
          type: "h3",
          text: "Apakah melayani CCTV yang dipasang orang lain?",
        },
        "Ya, untuk servis, tambah kamera, pindah kamera, setting ke HP, dan penggantian hard disk.",
        {
          type: "h3",
          text: "Kenapa satu kamera bertuliskan NO VIDEO?",
        },
        "DVR tidak menerima gambar di kanal itu. Periksa daya, konektor, kabel, lalu port DVR.",
      ],
    },
    {
      id: "aturan",
      title: "Aturan dan privasi",
      blocks: [
        {
          type: "h3",
          text: "Bolehkah kamera menghadap jalan?",
        },
        "Usahakan area Anda sendiri yang mengisi sebagian besar gambar. Hindari jendela dan halaman tetangga.",
        {
          type: "h3",
          text: "Perlukah memasang tulisan CCTV?",
        },
        "Untuk toko, kantor, dan area yang didatangi umum, pasang. Dasarnya dibahas di [[/blog/aturan-pasang-cctv/|aturan pasang CCTV]].",
      ],
    },
    {
      id: "lama-2",
      title: "CCTV yang sudah terpasang",
      blocks: [
        {
          type: "h3",
          text: "Bisakah hanya menambah satu atau dua kamera?",
        },
        "Bisa, selama DVR masih punya kanal kosong dan mendukung kamera barunya. Kirim foto bagian belakang DVR untuk dicek. Lihat [[/tambah-kamera-cctv/|tambah kamera CCTV]].",
        {
          type: "h3",
          text: "Saya lupa kata sandi DVR. Apa yang harus dilakukan?",
        },
        "Jangan mencoba berkali-kali, karena DVR bisa terkunci. Siapkan bukti bahwa perangkat itu milik Anda, lalu ikuti [[/blog/lupa-password-cctv/|cara mengatasi lupa password CCTV]].",
        {
          type: "h3",
          text: "Kenapa gambarnya buram?",
        },
        "Penyebab tersering adalah lensa kotor, embun, atau sarang laba-laba. Bersihkan dulu sebelum mengganti apa pun.",
        {
          type: "h3",
          text: "Bagaimana mengambil rekaman untuk bukti?",
        },
        "Salin ke flashdisk dari menu DVR secepatnya, sebelum tertimpa rekaman baru. Catat tanggal dan jamnya.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan tidak perlu jasa kami?",
      blocks: [
        "Kalau Anda hanya butuh satu kamera di dalam ruangan. Kamera WiFi yang dipasang sendiri sudah cukup. Begitu juga kalau CCTV lama Anda masih jernih dan merekam normal. Bersihkan lensanya, periksa tanggal rekaman paling lama, dan pakai terus.",
      ],
    },
  ],
  faqTitle: "Tiga pertanyaan lagi",
  faq: [
    {
      question: "Di mana kantor PasangCCTV?",
      answer: "Di Paninggilan, Kecamatan Ciledug, Kota Tangerang. Kirim pesan dulu sebelum datang.",
    },
    {
      question: "Wilayah mana saja yang dilayani?",
      answer: "Jakarta, Bogor, Depok, Tangerang, dan Bekasi, termasuk kabupatennya.",
    },
    {
      question: "Bagaimana kalau pertanyaan saya belum ada di sini?",
      answer: "Kirim lewat WhatsApp. Sertakan foto lokasi kalau pertanyaannya soal titik kamera atau kabel.",
    },
  ],
  closing: {
    title: "Belum terjawab?",
    text: "Kalau jawaban di FAQ CCTV ini belum cukup, kirim pertanyaan Anda lewat WhatsApp beserta foto lokasinya.",
  },
};

export const CHECKLIST: AreaCity = {
  id: "checklist-survei-cctv",
  pageKey: "checklistSurvei",
  name: "Checklist survei",
  areaServed: JABODETABEK,
  headingAccent: "Sebelum, Saat, dan Sesudah",
  place: {
    heading: "Checklist Survei CCTV",
    service: "Checklist Survei CCTV",
    whatsapp: "Halo, saya sudah mengisi checklist dan ingin mengatur jadwal survei CCTV.",
    info: true,
  },
  intro: [
    "Checklist survei CCTV ini membantu Anda mendapat hasil yang berguna dari satu kunjungan. Pakai untuk survei dari kami maupun dari pemasang lain, lalu bandingkan jawabannya.",
    "Buka halaman ini di HP saat teknisi datang, atau cetak dari browser. Beri tanda di setiap baris yang sudah selesai.",
  ],
  sections: [
    {
      id: "sebelum",
      title: "Sebelum teknisi datang",
      blocks: [
        {
          type: "figure",
          file: "ilustrasi-papan-checklist-di-samping-kamera.webp",
          width: 800,
          height: 433,
          alt: "Ilustrasi papan checklist pasang CCTV di samping kamera, DVR, dan obeng",
          caption: "Ilustrasi. Daftar yang bisa Anda pakai ada di bawah.",
        },
        {
          type: "list",
          items: [
            "Tulis tiga kejadian yang ingin Anda cegah atau ketahui.",
            "Buat denah kasar: pintu, jendela, tangga, dan pagar.",
            "Tandai tempat barang berharga dan kendaraan.",
            "Cari tahu letak router, kotak sekring, dan lubang plafon.",
            "Tanyakan aturan cluster, gedung, atau pemilik bangunan.",
            "Pastikan orang yang mengambil keputusan ada di lokasi.",
          ],
        },
        "Kejadian lebih berguna daripada jumlah kamera. Kalimat paket sering hilang di teras memberi teknisi lebih banyak petunjuk daripada saya mau empat kamera.",
      ],
    },
    {
      id: "luar",
      title: "Di luar bangunan",
      blocks: [
        {
          type: "list",
          items: [
            "Dari mana saja orang bisa masuk tanpa lewat pintu depan?",
            "Ke mana arah matahari pagi dan sore?",
            "Lampu mana yang menyala sepanjang malam?",
            "Adakah pohon yang akan menutupi kamera beberapa bulan lagi?",
            "Apakah gambar akan mengenai rumah tetangga?",
            "Di mana air mengalir saat hujan deras?",
          ],
        },
        {
          type: "figure",
          file: "teknisi-memeriksa-kamera-luar-dengan-tangga.webp",
          width: 960,
          height: 557,
          alt: "Teknisi memeriksa kamera luar dengan tangga",
          caption: "Titik luar perlu dilihat dari ketinggian kameranya, bukan hanya dari bawah. Contoh dari pekerjaan kami.",
        },
      ],
    },
    {
      id: "dalam",
      title: "Di dalam bangunan",
      blocks: [
        {
          type: "list",
          items: [
            "Jalur mana yang pasti dilewati orang menuju lantai atas?",
            "Apakah kamera akan menghadap jendela atau cermin?",
            "Ruang mana yang tidak boleh direkam?",
            "Apakah rak atau pintu yang terbuka akan menutupi gambar?",
            "Plafon mana yang bisa dibuka?",
          ],
        },
        "Untuk toko dan kantor, tambahkan kasir, ruang stok, dan pintu belakang. Pilihan titik untuk rumah ada di [[/blog/posisi-pemasangan-cctv-rumah/|posisi CCTV rumah]].",
      ],
    },
    {
      id: "dvr",
      title: "DVR, listrik, dan internet",
      blocks: [
        {
          type: "list",
          items: [
            "Apakah tempat DVR tersembunyi, kering, dan berudara?",
            "Apakah stopkontaknya tidak ikut dimatikan saat tutup?",
            "Berapa jauh dari DVR ke router?",
            "Seberapa sering listrik padam di sini?",
          ],
        },
        "Letak DVR menentukan panjang semua kabel. Putuskan ini sebelum menghitung meternya. Pertimbangannya ada di [[/blog/tempat-dvr-cctv/|tempat DVR CCTV]].",
      ],
    },
    {
      id: "tanya",
      title: "Pertanyaan untuk teknisi",
      blocks: [
        {
          type: "steps",
          items: [
            "Apa yang terlihat dari setiap titik, dan apa yang tidak?",
            "Kalau hanya boleh memilih dua kamera, mana yang didahulukan?",
            "Berapa meter kabel yang dibutuhkan, dan berapa yang masuk paket?",
            "Di mana kabel akan terlihat?",
            "Berapa jarak ke titik terjauh, dan apakah 2MP cukup?",
            "Pekerjaan apa yang tidak termasuk dalam harga?",
          ],
        },
        {
          type: "figure",
          file: "kamera-di-sudut-plafon-dengan-jalur-kabel.webp",
          width: 960,
          height: 540,
          alt: "Kamera di sudut plafon dengan jalur kabel yang terlihat",
          caption: "Minta teknisi menunjukkan jalur kabel seperti ini sebelum mengebor. Contoh dari pekerjaan kami.",
        },
        "Minta teknisi memegang HP dengan kamera menyala di titik yang diusulkan. Anda langsung melihat kira-kira sudutnya.",
      ],
    },
    {
      id: "sesudah",
      title: "Setelah survei",
      blocks: [
        {
          type: "list",
          items: [
            "Foto catatan atau denah titik dari teknisi.",
            "Minta penawaran yang menyebut merek, tipe, jumlah, dan panjang kabel.",
            "Bandingkan dengan penawaran lain pada isi yang sama.",
            "Tanyakan masa garansi unit dan pemasangannya.",
            "Tentukan hari pemasangan setelah Anda yakin, bukan saat didesak.",
          ],
        },
        "Langkah sesudah penawaran disetujui ada di [[/cara-pemesanan/|cara pesan CCTV]].",
      ],
    },
    {
      id: "nilai",
      title: "Menilai hasil surveinya",
      blocks: [
        "Survei yang baik menghasilkan alasan, bukan hanya angka. Teknisi seharusnya bisa menjelaskan kenapa kamera ketiga dibutuhkan dan apa yang hilang kalau kamera itu tidak dipasang.",
        "Waspadai penawaran yang keluar sebelum teknisi melihat bagian belakang rumah. Waspadai juga jumlah kamera yang bertambah tanpa penjelasan. Tanda lainnya kami tulis di [[/blog/cara-memilih-jasa-pasang-cctv/|cara memilih jasa pasang CCTV]].",
      ],
    },
    {
      id: "khusus-2",
      title: "Tambahan untuk toko, kantor, dan kos",
      blocks: [
        {
          type: "list",
          items: [
            "Toko: apakah kamera kasir melihat tangan, laci, dan barang di meja sekaligus?",
            "Kantor: siapa yang boleh membuka rekaman, dan di mana DVR dikunci?",
            "Kos: apakah penghuni sudah diberi tahu, dan apakah pintu kamar tidak ikut terekam ke dalam?",
            "Gudang: apakah tumpukan barang tertinggi akan menutupi kamera?",
          ],
        },
        "Ajak satu orang yang bekerja di sana setiap hari. Pemilik tahu apa yang ingin dilindungi, sedangkan pegawai tahu pintu mana yang sering diganjal terbuka.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu survei",
      blocks: [
        "Kalau seluruh daftar di atas hanya menghasilkan satu titik di dalam ruangan, batalkan surveinya. Beli satu kamera WiFi, letakkan di rak, dan simpan daftar ini untuk nanti.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal survei",
  faq: [
    {
      question: "Apakah survei CCTV gratis?",
      answer: "Ya, untuk seluruh Jabodetabek, tanpa ongkos perjalanan dan tanpa kewajiban memesan.",
    },
    {
      question: "Apa yang perlu disiapkan sebelum survei?",
      answer: "Denah kasar, letak router dan kotak sekring, serta daftar kejadian yang ingin Anda cegah.",
    },
    {
      question: "Siapa yang harus ada di lokasi?",
      answer: "Orang yang tahu kebiasaan di tempat itu dan boleh mengambil keputusan soal titik kamera serta jalur kabel.",
    },
    {
      question: "Bolehkah memakai daftar ini untuk pemasang lain?",
      answer: "Boleh. Pertanyaan yang sama membuat penawaran lebih mudah dibandingkan.",
    },
  ],
  closing: {
    title: "Siap disurvei?",
    text: "Setelah checklist survei CCTV ini terisi, kirim denah dan fotonya lewat WhatsApp untuk mengatur jadwal.",
  },
};

export const PRIVASI: AreaCity = {
  id: "kebijakan-privasi",
  pageKey: "kebijakanPrivasi",
  name: "Kebijakan privasi",
  areaServed: JABODETABEK,
  headingAccent: "Data Apa yang Kami Terima",
  place: {
    heading: "Kebijakan Privasi",
    service: "Kebijakan Privasi PasangCCTV",
    whatsapp: "Halo, saya ingin bertanya soal data pribadi saya.",
    info: true,
  },
  intro: [
    "Kebijakan privasi ini menjelaskan data yang kami terima saat Anda membuka pasangcctv.my.id, mengirim pesan, atau memakai jasa kami. Berlaku mulai 31 Desember 2026.",
    "Ringkasnya: situs ini tidak punya akun pengguna dan tidak menyimpan isi formulir di server kami. Data pribadi baru kami terima ketika Anda mengirimnya sendiri lewat WhatsApp, telepon, atau saat survei.",
  ],
  sections: [
    {
      id: "formulir",
      title: "Formulir penawaran di beranda",
      blocks: [
        "Formulir di beranda meminta nama, jenis tempat, perkiraan jumlah kamera, dan area. Isinya disusun menjadi pesan di WhatsApp Anda. Pesan itu baru terkirim setelah Anda menekan tombol kirim di WhatsApp.",
        "Kalau Anda menutup WhatsApp tanpa mengirim, kami tidak menerima isinya.",
      ],
    },
    {
      id: "kirim",
      title: "Data yang Anda kirim ke kami",
      blocks: [
        {
          type: "list",
          items: [
            "Nama dan nomor WhatsApp atau telepon.",
            "Alamat, titik peta, dan foto lokasi.",
            "Kebutuhan kamera, denah, serta jadwal survei.",
            "Tanggal pemasangan, tipe perangkat, dan catatan garansi kalau Anda menjadi pelanggan.",
          ],
        },
        "Data itu dipakai untuk menjawab pertanyaan, mengatur survei, membuat penawaran, mengerjakan pemasangan, dan menangani garansi. Foto lokasi sebaiknya tidak memuat dokumen, wajah anak, atau barang berharga.",
        "Percakapan di WhatsApp juga mengikuti aturan data milik WhatsApp.",
      ],
    },
    {
      id: "kunjungan",
      title: "Data kunjungan situs",
      blocks: [
        {
          type: "figure",
          file: "ilustrasi-meja-kerja-dengan-komputer-dan-monitor.webp",
          width: 800,
          height: 702,
          alt: "Ilustrasi meja kerja dengan komputer dan monitor di dinding",
          caption: "Ilustrasi. Data kunjungan dibaca sebagai angka, misalnya halaman yang paling sering dibuka.",
        },
        "Situs ini memakai Google Tag Manager dan Google Analytics untuk mengetahui halaman yang dibuka, perkiraan wilayah, jenis perangkat, dan tombol yang ditekan, termasuk tombol WhatsApp. Google Analytics memakai cookie untuk membedakan kunjungan.",
        "Kami memakainya untuk memperbaiki isi situs. Isi formulir dan isi percakapan WhatsApp tidak dikirim ke Google Analytics oleh situs ini.",
        "Situs disimpan di Vercel. Seperti layanan hosting lain, Vercel memproses data teknis seperti alamat IP untuk menayangkan halaman dan menjaga keamanannya.",
      ],
    },
    {
      id: "menolak",
      title: "Kalau Anda tidak ingin dilacak",
      blocks: [
        "Anda bisa menghapus atau memblokir cookie lewat pengaturan browser. Google juga menyediakan pengaya browser untuk menonaktifkan Google Analytics. Semua halaman tetap bisa dibaca, dan tombol WhatsApp tetap berfungsi.",
      ],
    },
    {
      id: "foto",
      title: "Foto dan rekaman pekerjaan",
      blocks: [
        "Sebagian halaman memuat foto pekerjaan dan tangkapan layar CCTV. Wajah, pelat nomor, dan nama tempat kami buramkan atau potong. Keterangannya menyebut lokasi hanya secara umum.",
        "Kalau Anda mengenali rumah, tempat usaha, atau diri Anda di salah satu gambar dan keberatan, kirim alamat halamannya. Kami periksa, lalu gambar itu kami buramkan lebih lanjut atau turunkan.",
      ],
    },
    {
      id: "cctv",
      title: "Rekaman CCTV milik Anda",
      blocks: [
        "Rekaman tersimpan di DVR Anda, bukan di server kami. Setelah serah terima, ganti kata sandi DVR dan aplikasi, supaya hanya Anda yang memegang akses.",
        "Saat servis atau setting ke HP, teknisi mungkin perlu melihat gambar kamera untuk memastikan perbaikannya. Dampingi teknisi, dan ganti lagi kata sandinya setelah pekerjaan selesai. Panduannya ada di [[/blog/cctv-diretas/|mencegah CCTV diretas]].",
        "Kalau Anda memasang kamera di tempat yang didatangi orang lain, Anda juga punya kewajiban terhadap mereka. Baca [[/blog/aturan-pasang-cctv/|aturan pasang CCTV]].",
      ],
    },
    {
      id: "hak",
      title: "Meminta, memperbaiki, atau menghapus data",
      blocks: [
        "Undang-Undang Pelindungan Data Pribadi memberi Anda hak atas data pribadi Anda, termasuk mengetahui, memperbaiki, dan meminta penghapusannya sesuai ketentuan. Kirim permintaan dari nomor yang pernah Anda pakai, supaya kami bisa memastikan bahwa data itu milik Anda.",
        "Sebagian catatan mungkin masih dibutuhkan, misalnya tanggal pemasangan selama masa garansi. Kalau begitu, kami jelaskan alasannya.",
      ],
    },
    {
      id: "pihak-2",
      title: "Siapa yang bisa melihat data Anda",
      blocks: [
        "Pesan Anda dibaca oleh tim yang menjawab WhatsApp. Alamat dan nomor Anda diteruskan ke teknisi yang mengerjakan survei atau pemasangan.",
        "Penyedia layanan yang disebut di halaman ini, yaitu WhatsApp, Google, dan Vercel, memproses data sesuai kebijakan mereka masing-masing. Tautan ke peta, sumber artikel, atau situs lain di luar pasangcctv.my.id juga mengikuti aturan situs tersebut.",
        "Kalau Anda memesan untuk orang lain, misalnya orang tua atau penyewa, beri tahu mereka sebelum mengirim alamat dan nomornya kepada kami.",
      ],
    },
    {
      id: "kontak",
      title: "Kontak dan perubahan",
      blocks: [
        "Pertanyaan soal privasi bisa dikirim ke WhatsApp 0819-1903-7533 atau ke kantor kami di Mulya IV RT 001/RW018 No. 43A, Paninggilan, Ciledug, Kota Tangerang. Rincian lain ada di [[/kontak/|halaman kontak]].",
        "Kalau isi halaman ini berubah, tanggal berlakunya di bagian atas ikut diperbarui.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal data Anda",
  faq: [
    {
      question: "Apakah situs ini menyimpan isi formulir?",
      answer: "Tidak. Isinya disusun menjadi pesan WhatsApp di HP atau komputer Anda, dan baru terkirim setelah Anda menekan kirim.",
    },
    {
      question: "Apakah PasangCCTV menyimpan rekaman CCTV saya?",
      answer: "Tidak. Rekaman tersimpan di hard disk DVR di tempat Anda.",
    },
    {
      question: "Apakah situs ini memakai cookie?",
      answer: "Ya, lewat Google Analytics. Anda bisa memblokirnya dari pengaturan browser.",
    },
    {
      question: "Bagaimana meminta foto saya dihapus dari situs?",
      answer: "Kirim alamat halaman dan gambar yang dimaksud lewat WhatsApp.",
    },
  ],
  closing: {
    title: "Hubungi kami soal data Anda",
    text: "Untuk pertanyaan tentang kebijakan privasi ini, atau untuk meminta data dan foto dihapus, kirim pesan lewat WhatsApp.",
  },
};
