// Halaman area di sekitar kantor: Kabupaten Tangerang, BSD Serpong, Bintaro, Pamulang, Ciputat.
// Aturan isi sama dengan content/area-cities.ts.

import type { AreaCity } from "@/content/area-cities";
import { EXTRA_CABLE, LABOR_ONLY_PER_CAMERA_FORMATTED, getPackage } from "@/content/packages";

const loewix = (count: number) => getPackage("loewix-2mp", count).priceFormatted;
const [coaxial] = EXTRA_CABLE;

export const KABUPATEN_TANGERANG: AreaCity = {
  id: "kabupaten-tangerang",
  pageKey: "areaKabupatenTangerang",
  name: "Kabupaten Tangerang",
  areaServed: [
    "Kabupaten Tangerang",
  ],
  headingAccent: "dari Gudang sampai Pesisir",
  intro: [
    `Kami melayani pemasangan CCTV untuk rumah, ruko, gudang, dan pabrik di Kabupaten Tangerang. Paket 4 kamera Loewix 2MP ${loewix(4)} terpasang, dengan survei gratis dan tanpa ongkos perjalanan.`,
    "Wilayahnya luas, dari pesisir Teluknaga sampai Tigaraksa. Kebutuhan tiap bagian berbeda, jadi halaman ini dibagi menurut jenis lokasinya.",
  ],
  sections: [
    {
      id: "industri",
      title: "Gudang dan pabrik di jalur Cikupa sampai Balaraja",
      blocks: [
        "Pintu bongkar muat adalah titik pertama. Arahkan kamera ke celah antara bak truk dan lantai gudang, karena di sanalah barang berpindah tangan. Kamera kedua melihat nomor pintu dan antrean kendaraan.",
        {
          type: "figure",
          file: "ilustrasi-bongkar-muat-barang-di-gudang.webp",
          width: 800,
          height: 539,
          alt: "Ilustrasi tangan pekerja menurunkan jeriken oranye dari bak truk",
          caption: "Ilustrasi bongkar muat. Hitungan barang lebih mudah diperiksa kalau lantai bak truk ikut terlihat.",
        },
        "Atap gudang tinggi dan rangkanya baja. Teknisi perlu tahu apakah tersedia scaffolding atau alat angkat, serta jam berapa area itu boleh dihentikan sebentar. Jumlah kameranya ditentukan lewat survei. Bahasan lengkapnya ada di [[/pasang-cctv-pabrik/|pasang CCTV pabrik]].",
        {
          type: "figure",
          file: "monitor-cctv-gudang-barang-dan-palet.webp",
          width: 960,
          height: 388,
          alt: "Monitor CCTV menampilkan tumpukan barang dan palet di gudang",
          caption: "Tumpukan palet bisa menutup pandangan, sehingga satu lorong sering perlu dua arah. Contoh dari pekerjaan kami di Jabodetabek, bukan foto khusus Kabupaten Tangerang.",
        },
      ],
    },
    {
      id: "rumah-baru",
      title: "Perumahan baru di Pasar Kemis, Cikupa, dan Tigaraksa",
      blocks: [
        "Rumah serah terima biasanya belum punya kanopi dan pagar tinggi. Tunggu sampai bentuk carport pasti, karena tiang kanopi yang datang belakangan sering menutupi kamera.",
        "Yang bisa dikerjakan lebih awal adalah pipa kabelnya. Kalau dapur belakang atau lantai atas sedang dibangun, titipkan pipa kosong ke arah calon letak DVR. Biayanya jauh lebih ringan daripada membobok dinding yang sudah dicat.",
        {
          type: "figure",
          file: "monitor-cctv-rumah-baru-belum-ditempati.webp",
          width: 960,
          height: 270,
          alt: "Monitor CCTV menampilkan ruangan rumah baru yang masih kosong",
          caption: "Rumah kosong justru waktu yang baik untuk memasang, sebab tidak ada perabot yang menghalangi. Contoh dari pekerjaan kami di Jabodetabek, bukan foto khusus Kabupaten Tangerang.",
        },
        "Selama tetangga kiri dan kanan belum menempati rumahnya, dahulukan sisi yang berbatasan dengan kavling kosong.",
      ],
    },
    {
      id: "pesisir",
      title: "Rumah dan usaha di pesisir utara",
      blocks: [
        "Di Teluknaga, Kosambi, Pakuhaji, dan Mauk, udara laut mempercepat karat pada baut dan braket. Pakai sambungan tertutup, lalu periksa braketnya setiap beberapa bulan.",
        "Banjir juga perlu dipikirkan. Tanyakan ke tetangga setinggi apa air pernah masuk, lalu pasang DVR, adaptor, dan stopkontaknya di atas garis itu. Kamera pagar di tiang rendah sebaiknya dinaikkan juga.",
      ],
    },
    {
      id: "lahan",
      title: "Tanah kosong, kebun, dan bangunan jauh dari jalan",
      blocks: [
        "Lokasi seperti ini sering belum punya internet kabel. DVR tetap merekam tanpa internet, dan router dengan kartu SIM bisa dipakai untuk pemantauan. Cek dulu operator yang sinyalnya kuat di lokasi.",
        {
          type: "figure",
          file: "rekaman-cctv-halaman-kerja-dan-pagar-seng.webp",
          width: 800,
          height: 393,
          alt: "Rekaman CCTV halaman kerja berlantai paving dengan pagar seng di tepinya",
          caption: "Halaman terbuka dengan satu jalan masuk cukup dimulai dari satu kamera yang menghadap gerbang. Contoh dari pekerjaan kami di Jabodetabek, bukan foto khusus Kabupaten Tangerang.",
        },
        "Kalau listrik belum ada, paket kabel belum cocok. Pakai [[/cctv-tenaga-surya/|CCTV tenaga surya]] sampai listriknya masuk.",
      ],
    },
    {
      id: "harga",
      title: "Harga untuk rumah dan usaha",
      blocks: [
        {
          type: "prices",
          counts: [
            4,
            8,
            16,
          ],
        },
        `Harga di Kabupaten Tangerang sama dengan wilayah lain. Yang bisa menambah biaya adalah kabel di luar jatah paket, ${coaxial.priceFormatted} per meter, terutama untuk halaman panjang dan gudang. Rinciannya ada di [[/harga-pasang-cctv/|harga pasang CCTV]].`,
        "Paket 4 dan 8 kamera dibayar setelah terpasang. Untuk 16 kamera ada uang muka 50 persen. Garansi pemasangannya 3 bulan.",
      ],
    },
    {
      id: "kecamatan",
      title: "Kecamatan yang bisa disurvei",
      blocks: [
        "Bagian tengah dan barat: Balaraja, Cikupa, Cisoka, Curug, Jambe, Jayanti, Kresek, Panongan, Pasar Kemis, Sindang Jaya, Solear, Sukamulya, dan Tigaraksa.",
        "Bagian utara: Gunung Kaler, Kemiri, Kosambi, Kronjo, Mauk, Mekar Baru, Pakuhaji, Rajeg, Sepatan, Sepatan Timur, Sukadiri, dan Teluknaga.",
        "Bagian selatan: Cisauk, Kelapa Dua, Legok, dan Pagedangan. Tiga di antaranya bertetangga dengan BSD, jadi baca juga [[/jasa-pasang-cctv-bsd-serpong/|pasang CCTV BSD Serpong]]. Untuk wilayah kota, buka [[/jasa-pasang-cctv-tangerang/|pasang CCTV di Tangerang]].",
        "Kantor kami di Ciledug, Kota Tangerang. Untuk kecamatan yang jauh, sebutkan jam yang longgar supaya jadwal surveinya mudah diatur.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Rumah kontrakan satu kamar yang hanya ingin dipantau bagian dalamnya cukup memakai satu kamera WiFi. Anda bisa memasangnya sendiri malam ini.",
      ],
    },
  ],
  faqTitle: "Pertanyaan dari Kabupaten Tangerang",
  faq: [
    {
      question: "Apakah survei ke Balaraja atau Tigaraksa dikenai biaya?",
      answer: "Tidak. Survei gratis dan tidak ada ongkos perjalanan untuk seluruh Kabupaten Tangerang.",
    },
    {
      question: "Berapa kamera untuk gudang di Cikupa?",
      answer: "Tergantung survei. Dua gudang dengan luas sama bisa membutuhkan jumlah berbeda karena susunan raknya.",
    },
    {
      question: "Apakah CCTV tahan udara laut di Kosambi?",
      answer: "Kameranya bisa dipakai, tetapi braket dan sambungan perlu perlindungan lebih serta pemeriksaan berkala.",
    },
    {
      question: "Bisakah dipasang di rumah yang baru serah terima?",
      answer: "Bisa. Kalau kanopi belum ada, sebaiknya titik carport ditentukan setelah bentuknya pasti.",
    },
  ],
  closing: {
    title: "Minta survei di Kabupaten Tangerang",
    text: "Untuk jasa pasang CCTV Kabupaten Tangerang, kirim kecamatan, titik peta, dan foto bagian depan lokasi lewat WhatsApp.",
  },
};

export const BSD_SERPONG: AreaCity = {
  id: "bsd-serpong",
  pageKey: "areaBsdSerpong",
  name: "BSD Serpong",
  areaServed: [
    "Kota Tangerang Selatan",
    "Kabupaten Tangerang",
  ],
  headingAccent: "Rumah Bertingkat dan Ruko",
  intro: [
    `Pasang CCTV di BSD dan Serpong ${loewix(4)} untuk 4 kamera dan ${loewix(8)} untuk 8 kamera Loewix 2MP, sudah termasuk alat, kabel, dan pemasangan. Surveinya gratis.`,
    "Banyak rumah di sini bertingkat, berjendela besar, dan memakai internet kabel. Tiga hal itu memengaruhi letak kamera, jalur kabel, dan tempat DVR.",
  ],
  sections: [
    {
      id: "banyak-ruang",
      title: "Rumah dengan banyak ruangan",
      blocks: [
        "Rumah bertingkat mudah membuat jumlah kamera membengkak. Mulai dari jalan masuk, bukan dari jumlah ruangan: pagar, pintu depan, pintu samping, dan akses dari halaman belakang.",
        {
          type: "figure",
          file: "monitor-cctv-dua-puluh-kanal-rumah-dan-halaman.webp",
          width: 960,
          height: 347,
          alt: "Monitor CCTV dengan belasan gambar ruang keluarga, tangga, dapur, dan halaman rumah",
          caption: "Sistem besar menampilkan setiap ruangan, tetapi pemiliknya tetap perlu tahu gambar mana yang dibuka lebih dulu. Contoh dari pekerjaan kami di Jabodetabek, bukan foto khusus BSD.",
        },
        "Setelah semua jalan masuk terlihat, tambahkan satu kamera di tangga. Siapa pun yang naik ke kamar akan melewatinya, sehingga lantai atas tidak perlu diisi banyak kamera.",
      ],
    },
    {
      id: "kaca",
      title: "Jendela besar dan pantulan",
      blocks: [
        "Kamera di dalam yang menghadap jendela akan silau pada siang hari. Pada malam hari, inframerahnya memantul di kaca dan gambar menjadi putih. Pasang kamera di sisi jendela dan arahkan ke dalam ruangan.",
        "Untuk melihat halaman, pakai kamera luar. Kamera yang ditempel di balik kaca hampir selalu mengecewakan saat gelap.",
        {
          type: "figure",
          file: "sudut-kamera-ruang-tamu-rumah.webp",
          width: 960,
          height: 513,
          alt: "Rekaman CCTV ruang tamu rumah dari sudut plafon",
          caption: "Kamera di sudut melihat ruang tamu tanpa menghadap langsung ke jendela. Contoh dari pekerjaan kami di Jabodetabek, bukan foto khusus BSD.",
        },
      ],
    },
    {
      id: "jaringan",
      title: "Memakai jaringan rumah yang sudah ada",
      blocks: [
        "Rumah dengan pemancar WiFi di setiap lantai belum tentu punya kabel jaringan sampai ke tempat DVR. DVR sebaiknya disambungkan dengan kabel ke router utama, sebab WiFi yang berpindah pemancar bisa membuat pemantauan terputus.",
        "Kalau ada lemari jaringan di bawah tangga, periksa udaranya. DVR, router, dan pemancar dalam lemari tertutup akan saling memanaskan. Beri lubang angin atau pindahkan salah satunya.",
      ],
    },
    {
      id: "ruko",
      title: "Ruko dan kantor di Serpong",
      blocks: [
        "Ruko yang lantai bawahnya disewakan perlu dipisahkan sejak awal. Tentukan siapa yang memegang DVR dan kanal mana yang boleh dilihat penyewa.",
        {
          type: "figure",
          file: "sudut-kamera-lobi-gedung.webp",
          width: 960,
          height: 540,
          alt: "Rekaman CCTV lobi gedung dengan pintu kaca dan area tunggu",
          caption: "Lobi bersama biasanya menjadi tanggung jawab pengelola, sedangkan bagian dalam ruko milik penyewa. Contoh dari pekerjaan kami di Jabodetabek, bukan foto khusus BSD.",
        },
        "Tangga dan pintu belakang ruko sering terlupakan. Pembagian titik per lantai ada di [[/pasang-cctv-ruko/|pasang CCTV ruko]].",
      ],
    },
    {
      id: "aturan",
      title: "Pos keamanan dan jadwal kerja",
      blocks: [
        "Beri tahu pos keamanan sehari sebelumnya. Teknisi membawa tangga dan bor, jadi petugas biasanya meminta nama, nomor kendaraan, dan alamat tujuan.",
        "Soal tampilan muka rumah dan izin pengelola, daftar pertanyaannya sudah kami tulis di [[/jasa-pasang-cctv-tangerang-selatan/|pasang CCTV di Tangerang Selatan]].",
        {
          type: "figure",
          file: "kamera-dome-dan-jalur-kabel-dinding.webp",
          width: 960,
          height: 540,
          alt: "Kamera dome putih dengan jalur kabel yang menempel di dinding",
          caption: "Kamera dan pelindung kabel berwarna putih menyatu dengan dinding terang. Contoh dari pekerjaan kami di Jabodetabek, bukan foto khusus BSD.",
        },
      ],
    },
    {
      id: "harga",
      title: "Harga terpasang di BSD dan Serpong",
      blocks: [
        {
          type: "prices",
          counts: [
            4,
            6,
            8,
          ],
        },
        `Kabel di rumah bertingkat turun dan naik di setiap lantai, sehingga jatah paket lebih cepat habis. Kelebihannya ${coaxial.priceFormatted} per meter. Minta teknisi menyebut perkiraannya sebelum Anda setuju.`,
        "Semua pilihan di tabel dibayar setelah terpasang dan dicoba. Garansi pemasangan 3 bulan.",
      ],
    },
    {
      id: "wilayah",
      title: "Batas wilayah BSD",
      blocks: [
        "BSD tidak berada di satu kecamatan. Sebagian besar masuk Serpong di Tangerang Selatan, dan pengembangannya sampai ke Pagedangan serta Cisauk di Kabupaten Tangerang. Harga dan survei kami sama di kedua sisi.",
        "Serpong mencakup Buaran, Ciater, Cilenggang, Lengkong Gudang, Lengkong Gudang Timur, Lengkong Wetan, Rawa Buntu, Rawa Mekar Jaya, dan Serpong. Serpong Utara dan Setu juga dilayani.",
        "Alamat di Legok atau Kelapa Dua dibahas di [[/jasa-pasang-cctv-kabupaten-tangerang/|pasang CCTV Kabupaten Tangerang]].",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Kalau cluster Anda sudah dijaga dan yang ingin dilihat hanya anjing di ruang keluarga, satu kamera WiFi cukup. Jangan memasang DVR untuk satu ruangan.",
      ],
    },
  ],
  faqTitle: "Pertanyaan dari BSD dan Serpong",
  faq: [
    {
      question: "Berapa kamera untuk rumah dua lantai di BSD?",
      answer: "Empat sampai enam kamera biasanya cukup: pagar, carport, pintu samping, halaman belakang, lalu tangga dan ruang keluarga.",
    },
    {
      question: "Apakah BSD di Pagedangan dan Cisauk dilayani?",
      answer: "Ya. Harga dan surveinya sama dengan BSD di sisi Tangerang Selatan.",
    },
    {
      question: "Bisakah CCTV memakai WiFi mesh di rumah?",
      answer: "DVR lebih baik disambungkan dengan kabel ke router utama. HP Anda boleh memakai WiFi mana pun untuk melihatnya.",
    },
    {
      question: "Apakah DVR boleh di lemari jaringan?",
      answer: "Boleh kalau ada aliran udara dan masih ada tempat. Lemari yang tertutup rapat membuat perangkat cepat panas.",
    },
  ],
  closing: {
    title: "Minta survei di BSD Serpong",
    text: "Untuk jasa pasang CCTV BSD Serpong, kirim nama jalan atau cluster, jumlah lantai, dan foto tempat router.",
  },
};

export const BINTARO: AreaCity = {
  id: "bintaro",
  pageKey: "areaBintaro",
  name: "Bintaro",
  areaServed: [
    "Kota Tangerang Selatan",
    "Kota Administrasi Jakarta Selatan",
  ],
  headingAccent: "Rumah Lama dan Halaman Rindang",
  intro: [
    `Paket CCTV terpasang di Bintaro mulai ${loewix(2)} untuk 2 kamera dan ${loewix(4)} untuk 4 kamera Loewix 2MP. Survei gratis untuk sisi Jakarta Selatan maupun Tangerang Selatan.`,
    "Banyak rumah di Bintaro sudah berumur dan pernah direnovasi. Pohonnya besar, plafonnya bertingkat, dan jalur kabel lamanya belum tentu diketahui pemiliknya sekarang.",
  ],
  sections: [
    {
      id: "pohon",
      title: "Halaman rindang dan kamera",
      blocks: [
        "Daun adalah musuh kamera luar. Ranting yang bergerak memicu notifikasi, menutupi gambar sedikit demi sedikit, dan menjadi tempat laba-laba. Pilih titik yang masih bersih setelah pohonnya tumbuh setahun lagi.",
        {
          type: "figure",
          file: "monitor-cctv-rumah-besar-dengan-kebun-luas.webp",
          width: 960,
          height: 354,
          alt: "Monitor CCTV dengan puluhan gambar halaman hijau, tangga, dan ruangan dalam",
          caption: "Halaman hijau dan ruang dalam dipantau dari satu sistem. Contoh dari pekerjaan kami di Jabodetabek, bukan foto khusus Bintaro.",
        },
        "Kalau pohon di depan rumah milik lingkungan, jangan mengandalkan izin memangkas. Turunkan kamera sampai di bawah tajuknya, atau pindahkan ke sisi lain carport.",
        {
          type: "figure",
          file: "rekaman-cctv-ranting-bunga-mulai-menutupi-gambar.webp",
          width: 960,
          height: 405,
          alt: "Rekaman CCTV halaman dengan ranting berbunga yang mulai menutupi sisi gambar",
          caption: "Ranting ini tadinya tidak masuk gambar. Contoh dari pekerjaan kami di Jabodetabek, bukan foto khusus Bintaro.",
        },
      ],
    },
    {
      id: "renovasi",
      title: "Rumah yang sudah beberapa kali direnovasi",
      blocks: [
        "Tambahan ruang di belakang sering dibuat dari dak beton, sehingga plafonnya tidak tersambung dengan bagian depan. Kabel dari dapur mungkin harus keluar dulu lewat dinding samping.",
        "Sebelum survei, cari denah renovasi atau tanyakan ke tukang lama. Foto plafon yang pernah dibuka juga membantu. Tanpa itu, teknisi mengetuk dan membuka satu titik dulu untuk memastikan jalurnya.",
        {
          type: "steps",
          items: [
            "Tandai ruangan yang plafonnya bisa dibuka.",
            "Tunjukkan letak kotak sekring dan jalur AC.",
            "Pilih tempat DVR di bagian rumah yang paling jarang diubah.",
            "Putuskan mana kabel yang boleh terlihat dan mana yang tidak.",
          ],
        },
      ],
    },
    {
      id: "sistem-lama",
      title: "Kalau rumahnya sudah punya CCTV",
      blocks: [
        "Rumah bekas sering ditinggalkan berikut kameranya. Minta kata sandi dari pemilik lama, lalu periksa apakah rekamannya masih tersimpan. Kabel yang sehat bisa dipakai lagi walaupun kameranya diganti.",
        "Jangan lupa menghapus akses pemilik lama dari aplikasi. Selama akunnya masih terdaftar, ia tetap bisa melihat carport dan ruang tamu Anda. Kalau DVR tidak bisa dilepas dari akunnya, bicarakan sebelum serah terima kunci, bukan sesudahnya.",
        "Pilihan mengganti sebagian atau seluruhnya kami bahas di [[/upgrade-cctv-lama/|upgrade CCTV lama]].",
      ],
    },
    {
      id: "usaha",
      title: "Usaha di rumah dan ruko pinggir jalan",
      blocks: [
        "Kafe, klinik, dan tempat les banyak menempati rumah yang diubah fungsinya. Kamera sebaiknya mengikuti alur tamu: parkir, pintu, meja depan, lalu lorong. Area keluarga di lantai atas dipisahkan aksesnya.",
        {
          type: "figure",
          file: "monitor-cctv-kantor-ekspedisi-pekerjaan-cibitung.webp",
          width: 960,
          height: 480,
          alt: "Monitor CCTV kantor dengan meja pelayanan, ruang kerja, dan area paket",
          caption: "Meja pelayanan dan ruang kerja mendapat kamera terpisah. Contoh pekerjaan kami di Cibitung, bukan di Bintaro.",
        },
        "Untuk halaman depan yang dipakai parkir bersama, baca [[/pasang-cctv-parkiran/|pasang CCTV parkiran]].",
      ],
    },
    {
      id: "malam",
      title: "Jalan perumahan yang teduh pada malam hari",
      blocks: [
        "Pohon juga menutupi lampu jalan. Akibatnya, bagian depan rumah bisa jauh lebih gelap daripada yang terasa. Nyalakan lampu pagar dengan sensor cahaya sebelum menilai kameranya kurang bagus.",
        {
          type: "figure",
          file: "rekaman-cctv-jalan-samping-dan-taman-rumah.webp",
          width: 960,
          height: 266,
          alt: "Rekaman CCTV jalan samping rumah dan taman kecil di tepinya",
          caption: "Jalan samping yang teduh perlu lampu sendiri. Contoh dari pekerjaan kami di Jabodetabek, bukan foto khusus Bintaro.",
        },
      ],
    },
    {
      id: "harga",
      title: "Harga pasang di Bintaro",
      blocks: [
        {
          type: "prices",
          counts: [
            2,
            4,
            6,
          ],
        },
        `Tidak ada tambahan ongkos untuk sisi Tangerang Selatan. Rumah dengan jalur kabel memutar mungkin membutuhkan kabel ekstra, ${coaxial.priceFormatted} per meter.`,
        "Pembayaran dilakukan setelah pekerjaan selesai. Garansi pemasangan 3 bulan, terpisah dari garansi unit di tabel.",
      ],
    },
    {
      id: "wilayah",
      title: "Dua sisi Bintaro",
      blocks: [
        "Kelurahan Bintaro berada di Pesanggrahan, Jakarta Selatan. Kawasan Bintaro Jaya sebagian besar masuk Pondok Aren dan Ciputat Timur di Tangerang Selatan. Di WhatsApp, tulis nama kelurahannya supaya teknisi tidak salah jalan.",
        "Sekitar Bintaro, kami juga melayani [[/jasa-pasang-cctv-ciputat/|Ciputat]], [[/jasa-pasang-cctv-ciledug/|Ciledug]], dan [[/jasa-pasang-cctv-jakarta-selatan/|Jakarta Selatan]].",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Kalau yang hilang hanya kiriman paket di teras, coba dulu kotak paket berkunci dan satu kamera WiFi yang melihat teras dari dalam. Itu lebih murah daripada sistem empat kamera.",
      ],
    },
  ],
  faqTitle: "Pertanyaan dari Bintaro",
  faq: [
    {
      question: "Apakah Bintaro sektor 9 dilayani?",
      answer: "Ya. Semua bagian Bintaro dilayani, baik yang masuk Jakarta Selatan maupun Tangerang Selatan.",
    },
    {
      question: "Bagaimana kalau pohon menutupi kamera?",
      answer: "Kamera dipasang di bawah tajuk atau dipindahkan ke sisi lain. Periksa lagi setiap beberapa bulan karena ranting terus tumbuh.",
    },
    {
      question: "Bisakah kabel CCTV lama dipakai lagi?",
      answer: "Bisa kalau hasil ujinya baik. Teknisi mencoba gambarnya lewat kabel itu sebelum memutuskan.",
    },
    {
      question: "Apakah rumah tua sulit dipasangi CCTV?",
      answer: "Tidak selalu. Yang menentukan adalah plafon dan jalur kabelnya, dan itu dilihat saat survei.",
    },
  ],
  closing: {
    title: "Minta survei di Bintaro",
    text: "Untuk jasa pasang CCTV Bintaro, kirim kelurahan, foto carport, dan kapan rumah terakhir direnovasi.",
  },
};

export const PAMULANG: AreaCity = {
  id: "pamulang",
  pageKey: "areaPamulang",
  name: "Pamulang",
  areaServed: [
    "Kota Tangerang Selatan",
  ],
  headingAccent: "Perumahan dan Jalan Tembus",
  intro: [
    `CCTV rumah di Pamulang bisa dimulai dari 2 kamera Loewix 2MP ${loewix(2)}, atau 4 kamera ${loewix(4)}. Harga itu sudah termasuk pemasangan, dan survei lokasinya gratis.`,
    "Banyak perumahan di sini tidak memakai satu gerbang. Orang bisa lewat dari beberapa arah, jadi kamera di rumah sendiri lebih menentukan daripada pos di depan.",
  ],
  sections: [
    {
      id: "jalan-tembus",
      title: "Rumah di jalan yang ramai dilewati",
      blocks: [
        "Di jalan tembus, kamera pagar akan merekam ratusan orang yang hanya lewat. Itu wajar. Miringkan kamera ke arah pagar dan carport, dan sisakan sedikit jalan di tepi gambar supaya arah datang orang tetap terlihat.",
        {
          type: "figure",
          file: "ilustrasi-atap-rumah-dan-kabel-di-permukiman-padat.webp",
          width: 800,
          height: 607,
          alt: "Ilustrasi atap genteng, pohon pisang, dan bentangan kabel di permukiman padat",
          caption: "Ilustrasi permukiman padat. Kabel kamera sebaiknya tidak ikut digantung di antara kabel lain.",
        },
        "Matikan notifikasi untuk bagian jalan, lalu nyalakan hanya di dalam pagar. Cara menandai areanya ada di [[/blog/deteksi-gerak-cctv/|deteksi gerak CCTV]].",
      ],
    },
    {
      id: "motor",
      title: "Motor di teras dan carport",
      blocks: [
        "Motor mudah didorong keluar kalau pagarnya tidak terkunci. Satu kamera melihat motor dari atas, dan satu lagi melihat orang yang membuka pagar. Dua sudut itu saling melengkapi.",
        {
          type: "figure",
          file: "rekaman-cctv-teras-dan-motor-di-depan-rumah.webp",
          width: 800,
          height: 580,
          alt: "Rekaman CCTV teras rumah dengan motor yang diparkir di depannya",
          caption: "Motor, teras, dan pagar terlihat dari satu titik. Contoh dari pekerjaan kami di Jabodetabek, bukan foto khusus Pamulang.",
        },
        "Kamera tidak mengunci motor. Pasang gembok cakram dan kunci pagar dari dalam, lalu gunakan rekaman untuk mengetahui jam dan arah kejadiannya.",
      ],
    },
    {
      id: "rt",
      title: "Kamera bersama untuk satu gang atau RT",
      blocks: [
        "Beberapa warga kadang patungan memasang kamera di ujung gang. Sebelum membeli, sepakati empat hal: di rumah siapa DVR disimpan, siapa yang membayar listrik dan internetnya, siapa yang boleh membuka rekaman, dan berapa lama permintaan rekaman dilayani.",
        {
          type: "figure",
          file: "rekaman-cctv-jalan-lingkungan-dan-gang.webp",
          width: 960,
          height: 540,
          alt: "Rekaman CCTV jalan lingkungan dengan percabangan ke sebuah gang",
          caption: "Titik di percabangan mencatat orang dari dua arah. Contoh dari pekerjaan kami di Jabodetabek, bukan foto khusus Pamulang.",
        },
        "Tulis kesepakatannya di grup warga. Tanpa itu, kamera sering mati berbulan-bulan karena semua orang mengira ada yang mengurus. Contoh pembagian titiknya ada di [[/pasang-cctv-perumahan/|pasang CCTV perumahan]].",
      ],
    },
    {
      id: "satu-lantai",
      title: "Rumah satu lantai dengan halaman kecil",
      blocks: [
        "Atap rumah satu lantai cukup rendah, sehingga kamera mudah dijangkau. Pasang di sudut yang jauh dari pagar dan tembok tetangga, dan pakai pelindung kabel sampai masuk ke plafon.",
        "Untuk rumah seperti ini, 2 sampai 4 kamera biasanya cukup. Dahulukan pagar dan pintu belakang. Kamera di ruang tamu bisa menyusul. Kalau halaman belakang berbatasan dengan kebun atau kali, beri satu kamera ke arah itu, sebab sisi tersebut jarang dilihat orang dari jalan.",
        {
          type: "figure",
          file: "kamera-outdoor-dan-kabel-di-dinding-luar.webp",
          width: 600,
          height: 460,
          alt: "Kamera outdoor putih dan kabelnya di dinding luar rumah",
          caption: "Kabel sependek mungkin di luar, lalu segera masuk ke dalam. Contoh dari pekerjaan kami di Jabodetabek, bukan foto khusus Pamulang.",
        },
      ],
    },
    {
      id: "listrik",
      title: "Listrik yang sering padam",
      blocks: [
        "Tanyakan ke tetangga seberapa sering listrik padam di jalan Anda. DVR yang berkali-kali mati mendadak berisiko merusak hard disknya. UPS kecil memberi waktu beberapa menit, dan cara menghitungnya ada di [[/blog/ups-untuk-cctv/|UPS untuk CCTV]].",
        "Setelah listrik menyala lagi, buka satu rekaman dan periksa jamnya. DVR yang jamnya kembali ke tanggal lama akan membuat rekaman sulit dicari. Perbaiki jam itu pada hari yang sama, sebelum Anda lupa.",
      ],
    },
    {
      id: "harga",
      title: "Harga pasang di Pamulang",
      blocks: [
        {
          type: "prices",
          counts: [
            2,
            4,
            8,
          ],
        },
        `Kabel tambahan ${coaxial.priceFormatted} per meter. Punya kamera sendiri yang belum terpasang? Ongkos pasangnya ${LABOR_ONLY_PER_CAMERA_FORMATTED} per kamera, belum termasuk bahan.`,
        "Paket sampai 8 kamera dibayar setelah selesai. Garansi pemasangan 3 bulan, dan garansi unit mengikuti merek.",
      ],
    },
    {
      id: "wilayah",
      title: "Kelurahan di Pamulang",
      blocks: [
        "Bambu Apus, Benda Baru, Kedaung, Pamulang Barat, Pamulang Timur, Pondok Benda, Pondok Cabe Ilir, dan Pondok Cabe Udik.",
        "Pamulang berbatasan dengan Cinere, Limo, Sawangan, dan Bojongsari. Kalau rumah Anda di sisi itu, buka [[/jasa-pasang-cctv-depok/|pasang CCTV di Depok]]. Untuk sisi utara, ada [[/jasa-pasang-cctv-ciputat/|pasang CCTV Ciputat]].",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Kalau Anda hanya ingin melihat orang tua di ruang tengah selama bekerja, satu kamera WiFi dengan audio dua arah sudah cukup. Minta persetujuan beliau, lalu pasang sendiri di rak.",
      ],
    },
  ],
  faqTitle: "Pertanyaan dari Pamulang",
  faq: [
    {
      question: "Berapa biaya CCTV 2 kamera di Pamulang?",
      answer: "Harga setiap seri ada di tabel halaman ini, sudah termasuk DVR, hard disk, kabel, dan pemasangan.",
    },
    {
      question: "Bisakah satu RT patungan CCTV?",
      answer: "Bisa. Sepakati dulu tempat DVR, biaya listrik dan internet, serta siapa yang boleh membuka rekaman.",
    },
    {
      question: "Apakah Pondok Cabe dan Benda Baru dilayani?",
      answer: "Ya. Kedelapan kelurahan di Pamulang dilayani dengan survei gratis.",
    },
    {
      question: "Apakah CCTV mencegah motor hilang?",
      answer: "Tidak bisa menjamin. Kamera membantu mengetahui kejadiannya, sedangkan kunci dan pagar yang memperlambat pencurinya.",
    },
  ],
  closing: {
    title: "Minta survei di Pamulang",
    text: "Untuk jasa pasang CCTV Pamulang, kirim kelurahan, foto pagar, dan tempat Anda memarkir kendaraan.",
  },
};

export const CIPUTAT: AreaCity = {
  id: "ciputat",
  pageKey: "areaCiputat",
  name: "Ciputat",
  areaServed: [
    "Kota Tangerang Selatan",
  ],
  headingAccent: "Warung, Kos, dan Ruko",
  intro: [
    `Kami memasang CCTV di Ciputat dan Ciputat Timur untuk warung, kos, ruko, dan rumah. Paket 2 kamera Loewix 2MP ${loewix(2)} dan 4 kamera ${loewix(4)}, sudah terpasang.`,
    "Tempat usaha dan hunian di sini sering menempel. Kamera warung bisa menghadap pintu kos, dan sebaliknya. Karena itu arah kamera perlu dipilih dengan hati-hati.",
  ],
  sections: [
    {
      id: "warung",
      title: "Warung kelontong yang buka sampai malam",
      blocks: [
        "Warung kecil sering dijaga satu orang. Kamera membantu ketika penjaga sedang mengambil barang di belakang, asalkan laci uang dan pintu masuk terlihat dalam satu gambar.",
        {
          type: "figure",
          file: "ilustrasi-kamera-di-rak-warung-kelontong.webp",
          width: 800,
          height: 600,
          alt: "Ilustrasi tangan mengatur kamera di rak warung yang berisi mi instan, minyak, dan telur",
          caption: "Ilustrasi kamera di rak warung. Rak yang penuh mudah menutupi pandangan, jadi titik di sudut plafon lebih aman.",
        },
        "Rokok, pulsa, dan tabung gas perlu perhatian khusus. Kalau tabung disimpan di luar, arahkan kamera kedua ke sana. Warung yang lebih besar bisa mengikuti pembagian titik di [[/pasang-cctv-toko/|pasang CCTV toko]].",
      ],
    },
    {
      id: "kos",
      title: "Kos mahasiswa dan karyawan",
      blocks: [
        "Kos dekat kampus punya penghuni yang berganti setiap tahun ajaran. Setiap kali ada yang pindah, periksa siapa saja yang masih memegang akses kamera dan kunci gerbang.",
        {
          type: "figure",
          file: "monitor-cctv-lorong-dan-tangga-bangunan.webp",
          width: 800,
          height: 467,
          alt: "Monitor CCTV menampilkan lorong, tangga, dan pintu masuk bangunan",
          caption: "Lorong dan tangga cukup untuk mengetahui siapa yang masuk. Contoh dari pekerjaan kami di Jabodetabek, bukan foto khusus Ciputat.",
        },
        "Rekam gerbang, parkir motor, dan tangga. Jangan mengarahkan kamera ke dalam kamar, kamar mandi, atau jemuran. Aturannya sebaiknya ditulis di perjanjian sewa. Selengkapnya di [[/pasang-cctv-kos-kosan/|pasang CCTV kos]].",
      ],
    },
    {
      id: "ruko",
      title: "Ruko di jalan yang padat",
      blocks: [
        "Etalase yang menghadap jalan ramai terkena sorot lampu kendaraan sepanjang malam. Pasang kamera menyerong dari samping, bukan menghadap jalan, supaya wajah pembeli tidak tenggelam dalam silau.",
        {
          type: "figure",
          file: "rekaman-cctv-jalan-depan-pertokoan.webp",
          width: 800,
          height: 419,
          alt: "Rekaman CCTV jalan di depan deretan pertokoan",
          caption: "Kamera yang menghadap jalan seperti ini lebih banyak merekam kendaraan daripada pembeli. Contoh dari pekerjaan kami di Jabodetabek, bukan foto khusus Ciputat.",
        },
        "Pekerjaan di ruko yang parkirnya sempit lebih mudah dilakukan pagi hari. Beri tahu kami kalau kendaraan teknisi harus berhenti agak jauh, supaya alatnya disiapkan.",
        "Untuk ruko dua atau tiga lantai, dahulukan pintu, kasir, dan tangga. Lantai atas yang hanya dipakai menyimpan barang cukup satu kamera yang menghadap pintunya. Kalau ada pintu ke atap atau balkon, periksa apakah pintu itu bisa dibuka dari luar.",
      ],
    },
    {
      id: "bersama",
      title: "Rumah dan usaha di satu bangunan",
      blocks: [
        "Pisahkan nama kanalnya sejak awal, misalnya Warung Kasir dan Rumah Tangga. Karyawan cukup diberi akses ke kanal usaha. Kamera di area keluarga tidak perlu mereka lihat.",
        {
          type: "figure",
          file: "sudut-kamera-etalase-warung-ruko.webp",
          width: 800,
          height: 385,
          alt: "Rekaman CCTV etalase warung di ruko dari sudut atas",
          caption: "Etalase dan pintu dalam satu sudut. Contoh dari pekerjaan kami di Jabodetabek, bukan foto khusus Ciputat.",
        },
        "Pisahkan juga listriknya. Banyak pemilik mematikan sakelar warung setiap malam, dan DVR ikut mati tanpa disadari.",
      ],
    },
    {
      id: "sewa",
      title: "Kalau tempatnya masih menyewa",
      blocks: [
        "Tanyakan ke pemilik bangunan apakah boleh mengebor. Kabel dalam pelindung plastik lebih mudah dibongkar daripada kabel di dalam dinding, jadi pilih cara itu kalau sewanya pendek.",
        "Kamera dan DVR tetap milik Anda dan bisa dibawa saat pindah. Yang biasanya ditinggal adalah kabelnya. Urutan membongkarnya ada di [[/pindah-lokasi-cctv/|pindah lokasi CCTV]].",
      ],
    },
    {
      id: "harga",
      title: "Harga pasang di Ciputat",
      blocks: [
        {
          type: "prices",
          counts: [
            2,
            4,
            8,
          ],
        },
        `Kabel di luar jatah paket ${coaxial.priceFormatted} per meter. Untuk warung satu ruangan, jatah paket 2 kamera biasanya cukup, dan teknisi memastikannya saat survei.`,
        "Pembayaran setelah terpasang untuk semua pilihan di tabel. Garansi pemasangan 3 bulan.",
      ],
    },
    {
      id: "wilayah",
      title: "Ciputat dan Ciputat Timur",
      blocks: [
        "Kecamatan Ciputat: Cipayung, Ciputat, Jombang, Sawah Baru, Sawah Lama, Serua, dan Serua Indah.",
        "Kecamatan Ciputat Timur: Cempaka Putih, Cireundeu, Pisangan, Pondok Ranji, Rempoa, dan Rengas.",
        "Tetangganya adalah [[/jasa-pasang-cctv-pamulang/|Pamulang]] di selatan dan [[/jasa-pasang-cctv-bintaro/|Bintaro]] di utara. Keduanya punya halaman sendiri.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Warung dengan satu etalase yang selalu Anda jaga sendiri belum membutuhkan DVR. Satu kamera WiFi di dalam cukup untuk mengecek keadaan setelah tutup.",
      ],
    },
  ],
  faqTitle: "Pertanyaan dari Ciputat",
  faq: [
    {
      question: "Berapa kamera untuk warung di Ciputat?",
      answer: "Dua kamera cukup untuk memulai: satu melihat laci uang dan pintu, satu lagi melihat barang di luar atau ruang belakang.",
    },
    {
      question: "Bolehkah CCTV dipasang di lorong kos?",
      answer: "Boleh untuk area umum, dengan pemberitahuan ke penghuni. Kamera tidak boleh melihat ke dalam kamar atau kamar mandi.",
    },
    {
      question: "Apakah Rempoa dan Cireundeu dilayani?",
      answer: "Ya. Semua kelurahan di Ciputat dan Ciputat Timur mendapat survei gratis.",
    },
    {
      question: "Bisakah CCTV dibawa kalau sewa habis?",
      answer: "Bisa. Kamera dan DVR dibongkar lalu dipasang di tempat baru. Kabelnya sering lebih murah diganti.",
    },
  ],
  closing: {
    title: "Minta survei di Ciputat",
    text: "Untuk jasa pasang CCTV Ciputat, kirim foto tempat usaha dari depan, jam buka, dan status bangunannya milik sendiri atau sewa.",
  },
};
