type BlogImage = { src: string; alt: string; width: number; height: number; caption: string };

type ArticleFields = {
  title: string;
  slug: string;
  summary: string;
  category: string;
};

export type DraftArticle = ArticleFields & { status: "draft"; date: null; image: null };
export type PublishedArticle = ArticleFields & {
  status: "published";
  keyword: string;
  breadcrumbLabel?: string;
  date: string;
  updatedAt?: string;
  image: BlogImage;
  ogImage: string;
  ogAlt: string;
  sections: readonly {
    id: string;
    title: string;
    paragraphs: readonly string[];
    image?: BlogImage;
    links?: readonly { href: `/${string}`; label: string }[];
  }[];
  faq: { question: string; answer: string }[];
  sources: readonly { href: string; label: string }[];
  relatedSlugs?: readonly string[];
  relatedArea?: { href: `/area/${string}`; label: string };
};

export type BlogArticle = DraftArticle | PublishedArticle;

// Materi yang belum siap dibaca publik tidak disimpan di rute draf ini.
export const ARTICLES: readonly BlogArticle[] = [
  {
    slug: "kabel-cctv-coaxial-vs-utp",
    title: "Kabel CCTV Coaxial vs UTP: Mana yang Dipakai?",
    summary: "Kabel CCTV coaxial vs UTP: coaxial untuk kamera analog ke DVR, UTP untuk kamera IP. Kenali konektornya dan cek kabel lama sebelum membeli kamera.",
    category: "Memilih perekam",
    status: "published",
    keyword: "kabel cctv coaxial vs utp",
    breadcrumbLabel: "Kabel coaxial dan UTP",
    date: "2026-12-30",
    image: {
      src: "/images/sambungan-kabel-di-belakang-monitor-cctv.webp",
      alt: "Kabel jaringan kuning dan deretan konektor BNC di perangkat CCTV di bawah monitor",
      width: 780,
      height: 435,
      caption: "Dua jenis kabel di satu lokasi: kabel jaringan berwarna kuning di kiri, konektor BNC untuk coaxial di tengah.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "jawaban-singkat",
        title: "Jenis kamera menentukan kabelnya",
        paragraphs: [
          "Kamera analog yang tersambung ke DVR umumnya memakai kabel coaxial. Kamera IP memakai kabel jaringan, yang biasa disebut kabel LAN atau UTP. Jadi pertanyaan pertama bukan kabel mana yang lebih bagus, tetapi kamera apa yang akan dipasang.",
          "Kalau Anda belum membeli apa pun, pilih dulu kamera dan perekamnya. Kalau kabel sudah tertanam di dinding, urutannya terbalik. Cari tahu dulu jenis kabelnya, karena mengganti jalur di dalam dinding lebih merepotkan daripada mengganti kamera.",
        ],
        links: [
          {
            href: "/blog/perbedaan-dvr-dan-nvr/",
            label: "Beda DVR dan NVR",
          },
        ],
      },
      {
        id: "coaxial",
        title: "Coaxial: satu kabel untuk satu kamera",
        paragraphs: [
          "Kabel coaxial punya satu inti tembaga di tengah yang dibungkus isolasi dan anyaman pelindung. Ujungnya memakai konektor BNC, yaitu konektor bulat yang diputar untuk mengunci. Setiap kamera menarik kabelnya sendiri sampai ke DVR.",
          "Untuk CCTV, jenis yang umum adalah RG59. Tulisan RG59+P berarti ada kabel daya yang ikut dalam satu tarikan, sehingga video dan listrik kamera lewat jalur yang sama. Cara ini membuat pemasangan lebih rapi karena tidak perlu stopkontak di dekat setiap kamera.",
          "Tidak semua coaxial sama. Kabel antena TV bentuknya mirip, tetapi bahan intinya bisa berbeda. Jangan memakai sisa kabel antena untuk kamera hanya karena konektornya bisa dipasang.",
        ],
      },
      {
        id: "utp",
        title: "UTP: untuk kamera IP dan jaringan",
        paragraphs: [
          "UTP berisi beberapa pasang kabel kecil yang dipilin. Ujungnya memakai konektor kotak yang sama dengan kabel internet di rumah. Kamera IP mengirim video digital lewat kabel ini ke NVR atau ke perangkat jaringan.",
          "Kelebihannya ada pada daya. Kalau kamera dan perangkat jaringannya sama-sama mendukung PoE, satu kabel UTP membawa data dan listrik sekaligus. Kalau salah satunya tidak mendukung, kamera tetap butuh adaptor sendiri.",
          "UTP juga bisa dipakai untuk kamera analog dengan bantuan alat kecil bernama balun di kedua ujungnya. Ini berguna kalau kabel UTP sudah terpasang di dinding dan kameranya analog. Balun menambah sambungan, jadi uji satu titik dulu sebelum mengerjakan semuanya.",
        ],
      },
      {
        id: "jarak",
        title: "Jarak dan gangguan sinyal",
        paragraphs: [
          "Makin panjang kabel, makin besar kemungkinan gambarnya melemah atau tegangan listriknya turun. Batasnya berbeda menurut jenis kabel, kualitas bahan, dan kameranya. Karena itu, minta angka batas dari spesifikasi kabel yang benar-benar akan dipakai.",
          "Gambar bergaris atau berbayang sering berasal dari sambungan, bukan dari kamera. Konektor yang longgar, sambungan di tengah jalur, dan kabel yang menempel ke kabel listrik rumah adalah tiga hal yang mudah diperiksa lebih dulu.",
          "Di luar ruangan, bagian yang paling rawan adalah sambungannya. Konektor kamera sebaiknya masuk ke dalam kotak tertutup, tidak dibiarkan menggantung. Kabel yang terpapar matahari terus-menerus juga lebih cepat getas.",
        ],
        image: {
          src: "/images/kamera-outdoor-dan-kabel-di-dinding-luar.webp",
          alt: "Kamera CCTV outdoor di dinding luar bangunan dengan kabel menggantung ke arah atap",
          width: 600,
          height: 460,
          caption: "Kabel yang menggantung di luar ruangan terkena panas dan hujan. Jalurnya lebih aman kalau dilindungi dan menempel ke dinding.",
        },
      },
      {
        id: "kabel-lama",
        title: "Kabel lama masih bisa dipakai atau tidak?",
        paragraphs: [
          "Lihat ujung kabelnya di belakang perekam tanpa mencabutnya. Konektor bulat berarti coaxial, konektor kotak seperti kabel internet berarti UTP. Foto bagian itu, lalu cocokkan dengan kamera yang ingin dibeli.",
          "Coaxial lama yang masih baik bisa dipakai lagi untuk kamera analog baru. Perhatikan apakah ada kabel yang terkelupas, tertekuk tajam, atau pernah disambung. Uji dengan satu kamera sebelum memutuskan untuk memakai semuanya.",
          "Saat menarik kabel baru, beri label di kedua ujungnya, misalnya pagar, dapur, atau tangga. Tanpa label, mencari kabel kamera yang bermasalah berarti mencabut satu per satu di belakang DVR. Foto juga jalurnya sebelum plafon ditutup. Foto itu berguna kalau suatu hari ada orang yang ingin mengebor dinding atau memasang lampu di tempat yang sama.",
          "Kalau ingin pindah ke kamera IP, jalur coaxial tidak otomatis bisa dipakai. Ada alat pengubahnya, tetapi biayanya perlu dibandingkan dengan menarik UTP baru.",
        ],
        links: [
          {
            href: "/survei-lokasi-gratis/",
            label: "Minta kabel lama diperiksa saat survei",
          },
        ],
      },
      {
        id: "paket-kami",
        title: "Kabel yang dipakai di paket kami",
        paragraphs: [
          "Semua paket di situs ini memakai kamera analog, jadi kabelnya coaxial RG59+P. Paket sudah memuat jatah kabel. Kelebihannya dihitung per meter, dan tarifnya ada di halaman harga. Paket kamera IP belum kami tawarkan.",
          "Saran kami: ukur jarak kabel dulu sebelum memilih paket. Ukur mengikuti jalurnya, dari kamera naik ke plafon, menyusuri ruangan, lalu turun ke DVR. Hasilnya hampir selalu lebih panjang daripada jarak lurus di denah.",
        ],
        links: [
          {
            href: "/harga-pasang-cctv/",
            label: "Tarif kabel tambahan di halaman harga",
          },
          {
            href: "/paket-cctv/loewix-2mp/",
            label: "Jatah kabel paket Loewix 2MP",
          },
        ],
      },
      {
        id: "tidak-perlu",
        title: "Kapan Anda tidak perlu memikirkan kabel ini?",
        paragraphs: [
          "Kalau hanya butuh satu kamera di dalam ruangan dan tidak perlu rekaman di DVR, kamera WiFi sudah cukup. Kamera itu hanya perlu kabel daya ke stopkontak terdekat.",
          "Kalau CCTV lama Anda masih merekam dengan baik, kabelnya juga tidak perlu diganti. Pilihan kabel CCTV coaxial vs UTP baru penting saat Anda memasang sistem baru, menambah titik, atau berganti jenis kamera.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah kabel UTP bisa dipakai untuk kamera analog?",
        answer: "Bisa, dengan balun di kedua ujung kabel. Uji satu titik dulu, karena hasilnya bergantung pada panjang dan kualitas kabelnya.",
      },
      {
        question: "Apakah kabel antena TV bisa untuk CCTV?",
        answer: "Sebaiknya tidak. Bentuknya mirip coaxial CCTV, tetapi bahan inti dan pelindungnya bisa berbeda sehingga gambar kurang stabil.",
      },
      {
        question: "Kabel apa yang dipakai di paket PasangCCTV?",
        answer: "Coaxial RG59+P, karena semua paket memakai kamera analog. Panjang di luar jatah paket dihitung per meter.",
      },
    ],
    sources: [
      {
        label: "Pelco: jenis kabel untuk kamera keamanan",
        href: "https://www.pelco.com/blog/security-camera-wiring",
      },
      {
        label: "CCTV Camera Pros: memilih kabel coaxial untuk CCTV",
        href: "https://videos.cctvcamerapros.com/surveillance-systems/best-coax-cable-for-cctv-camera-installations.html",
      },
    ],
    relatedSlugs: [
      "perbedaan-dvr-dan-nvr",
      "cctv-indoor-dan-outdoor",
    ],
  },
  {
    slug: "cctv-malam-hari",
    title: "CCTV Malam Hari: Inframerah atau ColorVu?",
    summary: "CCTV malam hari merekam hitam putih dengan inframerah atau tetap berwarna dengan ColorVu. Simak bedanya, letak yang cocok, dan cara mengujinya.",
    category: "Memilih kamera",
    status: "published",
    keyword: "cctv malam hari",
    breadcrumbLabel: "CCTV malam hari",
    date: "2026-12-30",
    image: {
      src: "/images/rekaman-berwarna-jalan-taman-malam.webp",
      alt: "Rekaman CCTV berwarna jalan taman pada malam hari dengan lampu jalan dan tanaman hijau",
      width: 870,
      height: 570,
      caption: "Rekaman malam yang tetap berwarna di area yang punya lampu jalan. Orang di kejauhan diburamkan.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "beda",
        title: "Beda inframerah dan ColorVu",
        paragraphs: [
          "Kamera inframerah menyalakan lampu yang hampir tidak terlihat mata, lalu merekam hitam putih. Kamera ColorVu merekam berwarna dengan lensa yang menangkap lebih banyak cahaya, dibantu lampu berwarna hangat saat sekitarnya gelap.",
          "Akibatnya terasa saat Anda mencari sesuatu di rekaman. Dari gambar hitam putih, Anda tahu ada orang memakai jaket. Dari gambar berwarna, Anda tahu jaketnya merah. Untuk menjelaskan kejadian ke tetangga atau petugas, warna sering lebih mudah dipakai.",
          "Ada juga kamera dengan lampu gabungan. Kamera jenis ini memakai inframerah dalam keadaan biasa, lalu menyalakan lampu putih dan merekam berwarna ketika ada kejadian. Tidak semua model punya fitur itu, jadi periksa lembar spesifikasinya.",
        ],
      },
      {
        id: "inframerah",
        title: "Kapan inframerah sudah cukup?",
        paragraphs: [
          "Inframerah cocok untuk tempat yang memang ingin dibiarkan gelap, misalnya kamar anak, gudang yang jarang dimasuki, atau halaman yang berhadapan dengan jendela tetangga. Tidak ada cahaya putih yang mengganggu.",
          "Gambarnya juga cukup untuk melihat ada orang lewat atau pintu terbuka. Yang hilang adalah warna. Benda yang dekat dengan kamera juga bisa tampak terlalu putih karena memantulkan lampu inframerah.",
        ],
        image: {
          src: "/images/rekaman-inframerah-hitam-putih-gang-malam.webp",
          alt: "Rekaman CCTV hitam putih gang sempit pada malam hari dengan sepeda motor yang tampak sangat terang",
          width: 590,
          height: 328,
          caption: "Rekaman hitam putih di sebuah gang. Motor yang dekat dengan kamera tampak terlalu terang. Pelat dan orang diburamkan.",
        },
      },
      {
        id: "colorvu",
        title: "Kapan memilih ColorVu?",
        paragraphs: [
          "Saran kami, pakai ColorVu untuk pintu depan dan carport. Di sana Anda paling sering perlu mengenali kendaraan dan pakaian orang yang datang. Lampu hangatnya juga membuat area itu tidak gelap total.",
          "Pertimbangkan letaknya. Lampu yang menyala semalaman bisa mengganggu kalau kamera menghadap kamar tidur atau rumah di seberang. Serangga juga suka mendekati cahaya, jadi sarang laba-laba di depan lensa perlu dibersihkan sesekali.",
        ],
        links: [
          {
            href: "/paket-cctv/loewix-2mp/",
            label: "Paket Loewix 2MP dengan kamera ColorVu",
          },
          {
            href: "/pasang-cctv-rumah/",
            label: "Titik kamera di pintu depan dan carport",
          },
        ],
      },
      {
        id: "penyebab",
        title: "Kenapa rekaman malam buram atau terlalu putih?",
        paragraphs: [
          "Penyebab yang paling mudah dicek adalah pantulan. Kamera yang menempel terlalu dekat ke dinding, plafon, atau daun akan memotret pantulan lampunya sendiri. Geser sedikit, lalu lihat hasilnya malam itu juga.",
          "Kamera yang dipasang di balik kaca jendela juga sering gagal di malam hari, karena cahaya lampunya kembali ke lensa. Pindahkan kamera ke luar atau pakai lampu teras sebagai penerangan.",
          "Orang yang bergerak bisa tampak berbayang saat cahaya kurang. Menambah lampu di area itu kadang lebih membantu daripada mengganti kamera. Lensa yang berdebu dan jarak yang terlalu jauh juga membuat gambar kurang jelas.",
        ],
      },
      {
        id: "resolusi",
        title: "Apakah 5MP lebih bagus di malam hari?",
        paragraphs: [
          "Tidak otomatis. Resolusi menambah detail kalau cahayanya cukup. Dalam gelap, kemampuan lensa dan sensor menangkap cahaya lebih berpengaruh. Kamera 2MP yang baik di malam hari bisa lebih berguna daripada 5MP yang gambarnya gelap.",
          "Kalau halaman Anda panjang, bandingkan keduanya dengan contoh rekaman malam, bukan contoh siang. Jarak pandang yang ditulis penjual juga sebaiknya ditanyakan: apakah itu di siang hari atau di malam hari.",
        ],
        links: [
          {
            href: "/blog/perbedaan-cctv-2mp-dan-5mp/",
            label: "Memilih 2MP atau 5MP",
          },
        ],
      },
      {
        id: "uji",
        title: "Cara menguji sebelum memilih",
        paragraphs: [
          "Datangi titiknya pada jam yang paling Anda khawatirkan. Catat lampu mana yang menyala dan mana yang biasanya dimatikan. Hasil uji dengan semua lampu menyala tidak mewakili keadaan jam dua pagi.",
          "Minta contoh rekaman malam dari tempat yang mirip. Perhatikan orang yang berjalan, bukan hanya benda diam. Setelah kamera terpasang, buka rekaman malam pertama dan periksa apakah wajah di dekat pintu masih terbaca.",
          "Kalau hasilnya kurang, coba ubah arah kamera dulu. Teknisi bisa membahas arah cahaya ini waktu survei, sebelum letak kamera diputuskan.",
        ],
        links: [
          {
            href: "/survei-lokasi-gratis/",
            label: "Yang diperiksa saat survei lokasi",
          },
        ],
      },
      {
        id: "tidak-perlu",
        title: "Kapan tidak perlu mengganti kamera?",
        paragraphs: [
          "Kalau rekaman hitam putih Anda sudah cukup untuk melihat siapa yang masuk, kamera itu tidak perlu diganti. Coba dulu membersihkan lensa, menggeser arah, atau menyalakan lampu teras.",
          "Untuk satu ruangan di dalam rumah tanpa rekaman di DVR, kamera WiFi sudah memadai. Kebutuhan CCTV malam hari baru perlu dibahas lebih jauh untuk pintu depan, carport, halaman, dan tempat usaha yang kosong setelah tutup.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah CCTV tetap merekam saat gelap total?",
        answer: "Bisa, kalau kameranya punya lampu sendiri, baik inframerah maupun lampu hangat. Kamera tanpa lampu bantu butuh cahaya dari sekitarnya.",
      },
      {
        question: "Apakah ColorVu selalu berwarna?",
        answer: "Kamera ColorVu dirancang untuk merekam berwarna sepanjang hari. Pada model dengan lampu gabungan, mode malamnya bisa diatur, jadi periksa pengaturannya.",
      },
      {
        question: "Paket mana yang memakai ColorVu?",
        answer: "Paket Loewix 2MP di situs ini memakai kamera ColorVu. Untuk seri lain, tanyakan model kameranya sebelum memilih.",
      },
    ],
    sources: [
      {
        label: "Hikvision Indonesia: cara kerja ColorVu",
        href: "https://www.hikvision.com/id/newsroom/blog/colorvu-from-hikvision--bringing-the-colors-of-day-to-video-at-n/",
      },
      {
        label: "Hikvision: kamera dengan lampu gabungan",
        href: "https://www.hikvision.com/ph/core-technologies/low-light-imaging/smart-hybrid-light",
      },
    ],
    relatedSlugs: [
      "cctv-indoor-dan-outdoor",
      "perbedaan-cctv-2mp-dan-5mp",
    ],
  },
  {
    slug: "cctv-indoor-dan-outdoor",
    title: "CCTV Indoor dan Outdoor: Beda dan Cara Memilih",
    summary: "CCTV indoor dan outdoor berbeda di perlindungan air, bentuk, dan letaknya. Cek arti IP66, beda dome dan bullet, serta kapan teras butuh outdoor.",
    category: "Memilih kamera",
    status: "published",
    keyword: "cctv indoor dan outdoor",
    breadcrumbLabel: "Kamera indoor dan outdoor",
    date: "2026-12-30",
    image: {
      src: "/images/ilustrasi-kamera-bullet-outdoor-di-dinding.webp",
      alt: "Ilustrasi kamera bullet HiLook hitam terpasang di dinding luar dengan latar langit",
      width: 505,
      height: 350,
      caption: "Ilustrasi kamera bullet di dinding luar. Bagian atasnya menjorok untuk menahan hujan dan silau.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "beda",
        title: "Beda utamanya ada di perlindungan",
        paragraphs: [
          "Kamera outdoor dibuat untuk menahan hujan, debu, dan panas. Kamera indoor tidak selalu punya perlindungan itu, jadi bisa rusak kalau dipasang di tempat yang terkena air. Kemampuan merekamnya sendiri bisa sama.",
          "Kamera outdoor boleh dipasang di dalam ruangan. Sebaliknya tidak disarankan, kecuali spesifikasi kameranya memang menyebut perlindungan untuk luar ruangan. Kalau ragu, lihat dulu angka IP di kotak atau lembar spesifikasinya.",
        ],
      },
      {
        id: "ip66",
        title: "Arti IP66 dan IP67",
        paragraphs: [
          "IP di sini adalah tingkat perlindungan, bukan kamera IP. Angka pertama menunjukkan ketahanan terhadap debu, angka kedua terhadap air. Makin besar angkanya, makin kuat perlindungannya.",
          "IP66 umumnya cukup untuk teras, pagar, dan dinding luar yang terkena hujan. IP67 menambah ketahanan kalau kamera sempat terendam sebentar, misalnya di titik rendah yang rawan genangan.",
          "Angka itu berlaku untuk badan kamera, bukan untuk sambungan kabelnya. Konektor yang dibiarkan terbuka tetap bisa kemasukan air walaupun kameranya tahan hujan. Pastikan sambungan masuk ke kotak pelindung.",
        ],
        links: [
          {
            href: "/blog/kabel-cctv-coaxial-vs-utp/",
            label: "Kabel dan sambungan di luar ruangan",
          },
        ],
      },
      {
        id: "dome-bullet",
        title: "Dome atau bullet?",
        paragraphs: [
          "Dome berbentuk kubah dan biasanya menempel di plafon. Bentuknya tidak mencolok, dan arah lensanya tidak mudah ditebak dari jauh. Karena itu dome sering dipakai di ruang tamu, kantor, dan toko.",
          "Bullet berbentuk tabung memanjang dan mudah terlihat dari jalan. Ada pelindung di atas lensanya, dan arahnya gampang diatur ke pagar atau carport. Bentuk yang terlihat jelas juga memberi tahu orang bahwa tempat itu dipantau.",
          "Bentuk tidak menentukan tahan air atau tidak. Ada dome untuk luar ruangan, ada juga bullet untuk dalam ruangan. Tetap lihat angka IP-nya, jangan hanya bentuknya.",
        ],
        image: {
          src: "/images/kamera-dome-di-plafon-dalam-ruangan.webp",
          alt: "Kamera CCTV dome putih kecil terpasang di plafon dalam ruangan dekat kusen pintu",
          width: 720,
          height: 450,
          caption: "Kamera dome di plafon dalam ruangan. Ukurannya kecil dan warnanya menyatu dengan plafon.",
        },
      },
      {
        id: "letak",
        title: "Memilih menurut letaknya",
        paragraphs: [
          "Untuk ruang tamu, lorong, kasir, dan ruang kerja, kamera indoor sudah cukup. Untuk pagar, dinding luar, halaman, dan parkir terbuka, pakai kamera outdoor.",
          "Teras dan carport yang beratap sering membingungkan. Atap menahan hujan dari atas, tetapi air tetap bisa terbawa angin dari samping. Kamera outdoor lebih aman untuk kedua tempat itu.",
          "Dapur, kamar mandi luar, dan tempat cuci juga perlu dipikirkan. Uap dan percikan air bisa sampai ke kamera walaupun tempatnya di dalam bangunan. Pilih kamera dengan perlindungan air untuk titik seperti ini, dan jangan arahkan ke area pribadi.",
        ],
        links: [
          {
            href: "/pasang-cctv-rumah/",
            label: "Contoh titik kamera di rumah",
          },
          {
            href: "/pasang-cctv-ruko/",
            label: "Contoh titik kamera di ruko",
          },
        ],
      },
      {
        id: "pembagian",
        title: "Berapa indoor, berapa outdoor?",
        paragraphs: [
          "Mulai dari jalur orang masuk. Rumah dengan dua pintu keluar dan carport terbuka lebih banyak butuh kamera luar. Kios dengan satu pintu dan barang di dalam justru lebih butuh kamera di dalam.",
          "Tulis titiknya satu per satu, lalu beri tanda mana yang bisa terkena air. Daftar itu langsung menunjukkan pembagiannya. Di paket Loewix, kamera indoor dan outdoor bebas dicampur sesuai kebutuhan dengan harga paket yang sama.",
        ],
        links: [
          {
            href: "/paket-cctv/loewix-2mp/",
            label: "Isi paket Loewix 2MP",
          },
          {
            href: "/harga-pasang-cctv-4-kamera/",
            label: "Pembagian titik untuk 4 kamera",
          },
        ],
      },
      {
        id: "malam",
        title: "Kamera luar perlu dicek malam hari",
        paragraphs: [
          "Kamera outdoor lebih sering bekerja dalam gelap. Selain tahan air, periksa cara kameranya merekam malam: hitam putih atau berwarna. Lihat contoh rekamannya di tempat yang pencahayaannya mirip.",
          "Perhatikan juga arah matahari pagi dan sore. Kamera luar yang menghadap matahari rendah akan merekam orang sebagai bayangan gelap. Menggeser kamera ke sisi lain pintu sering cukup untuk mengatasinya.",
        ],
        links: [
          {
            href: "/blog/cctv-malam-hari/",
            label: "Inframerah atau ColorVu",
          },
        ],
      },
      {
        id: "tidak-perlu",
        title: "Kapan Anda tidak perlu kamera outdoor?",
        paragraphs: [
          "Kalau yang ingin dipantau hanya satu ruangan, misalnya ruang keluarga, tidak perlu membeli kamera outdoor atau paket dengan DVR. Kamera WiFi untuk dalam ruangan sudah cukup kalau Anda bisa mengaturnya sendiri.",
          "Kalau semua titiknya di dalam dan kering, kamera indoor juga cukup. Pilihan CCTV indoor dan outdoor sebaiknya mengikuti letak kamera, bukan karena salah satunya terdengar lebih kuat.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah kamera outdoor bisa dipasang di dalam ruangan?",
        answer: "Bisa. Kamera outdoor tetap bekerja normal di dalam ruangan. Yang perlu dipertimbangkan hanya bentuk dan ukurannya.",
      },
      {
        question: "Apakah kamera indoor boleh dipasang di teras?",
        answer: "Tidak disarankan, kecuali spesifikasinya menyebut perlindungan untuk luar ruangan. Teras beratap masih bisa terkena air dari samping.",
      },
      {
        question: "Apakah harga paket berubah kalau semua kameranya outdoor?",
        answer: "Untuk paket Loewix 2MP, kamera indoor atau outdoor bebas dipilih tanpa perbedaan harga.",
      },
    ],
    sources: [
      {
        label: "TP-Link: beda IP66 dan IP67 pada kamera CCTV",
        href: "https://www.tp-link.com/ph/blog/2307/",
      },
      {
        label: "Kisi: jenis bentuk kamera CCTV",
        href: "https://www.getkisi.com/blog/types-of-cctv-security-cameras",
      },
    ],
    relatedSlugs: [
      "cctv-malam-hari",
      "kabel-cctv-coaxial-vs-utp",
      "perbedaan-cctv-2mp-dan-5mp",
    ],
  },
  {
    slug: "perbedaan-dvr-dan-nvr",
    title: "DVR dan NVR Bedanya Apa? Panduan Perekam CCTV",
    summary: "DVR dan NVR bedanya di jenis kamera dan sambungan video. Kenali perangkat Anda dan cek apakah kamera serta kabel lama bisa dipakai sebelum membeli.",
    category: "Memilih perekam",
    status: "published",
    keyword: "dvr dan nvr bedanya",
    breadcrumbLabel: "Perbedaan DVR dan NVR",
    date: "2026-12-22",
    image: {
      src: "/images/perekam-cctv-di-bawah-monitor.webp",
      alt: "Perekam CCTV hitam di bawah dudukan monitor dengan tetikus di atasnya",
      width: 960,
      height: 428,
      caption: "Tampak depan perekam CCTV. Untuk mengetahui tipe dan kecocokannya, lihat label model dan sambungan di belakang perangkat.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "alur-video-dan-kabel",
        title: "Perbedaan DVR dan NVR dimulai dari jalur video",
        paragraphs: [
          "DVR umumnya menerima video dari kamera analog melalui kabel koaksial. Perekam mengubah sinyal itu menjadi video digital untuk disimpan. NVR menerima video digital yang sudah diproses oleh kamera IP melalui jaringan. Keduanya menyimpan rekaman, tetapi cara video sampai ke perekam berbeda. Itulah sebabnya mengganti kotak perekam tanpa mengetahui jenis kamera bisa membuat kamera lama tidak bisa dipakai.",
          "Pada sambungan analog yang umum, kabel video dari tiap kamera menuju masukan video tersendiri di DVR. Daya kamera bisa berasal dari sambungan yang terpisah. Pada sistem IP, kamera dan NVR bisa terhubung melalui perangkat jaringan seperti switch. Sebagian perangkat mendukung Power over Ethernet atau PoE, sehingga kabel jaringan bisa membawa data sekaligus daya. Periksa dukungan PoE pada perangkat, jangan menganggap setiap port jaringan menyediakan daya.",
          "Tampilan monitor tidak cukup untuk membedakan keduanya. DVR dan NVR sama-sama dapat menampilkan beberapa rekaman kamera, dan DVR juga bisa punya port jaringan. Keberadaan port itu belum membuktikan bahwa DVR menerima kamera IP. Periksa apakah spesifikasi menyebut masukan untuk kamera IP, bukan sekadar fungsi jaringan untuk membuka tampilan dari perangkat lain.",
        ],
      },
      {
        id: "kenali-perangkat",
        title: "Cara mengenali kamera, kabel, dan perekam yang sudah ada",
        paragraphs: [
          "Mulailah dengan mencatat nomor model perekam dan kamera yang ingin dipertahankan. Nomor model bisa terlihat di label perangkat, kotak, atau nota lama. Nama merek saja tidak cukup karena dua perekam dari merek yang sama belum tentu menerima jenis kamera yang sama. Bila label kamera sulit dijangkau, jangan melepas kamera hanya untuk melihatnya. Gunakan catatan pembelian atau minta bantuan untuk memeriksa saat survei.",
          "Lihat sambungan video di bagian belakang perekam tanpa mencabut kabel yang sedang dipakai. Deretan soket bulat untuk konektor BNC adalah petunjuk adanya masukan video analog. Kabel Ethernet dengan konektor jaringan adalah petunjuk adanya sambungan jaringan, tetapi bukan bukti bahwa setiap port bisa dipakai langsung oleh kamera. Foto panel belakang dan label model akan lebih berguna saat bertanya daripada sekadar foto tampilan monitor.",
          "Buat catatan per titik: kamera mana yang masih berfungsi, jalurnya menuju mana, dan titik mana yang ingin ditambah. Pisahkan kamera yang ingin tetap dipakai dari kamera yang memang akan diganti. Dengan begitu, Anda bisa menanyakan kecocokan perangkat untuk kebutuhan yang jelas, bukan membeli perekam berdasarkan jumlah lubang di bagian belakangnya.",
        ],
        image: {
          src: "/images/kamera-dome-di-bawah-balok.webp",
          alt: "Kamera dome putih terpasang di bawah balok plafon",
          width: 960,
          height: 540,
          caption: "Bentuk kamera saja tidak menentukan apakah sinyalnya analog atau IP. Gunakan nomor model dan jenis sambungannya untuk mengecek.",
        },
      },
      {
        id: "cek-kamera-lama",
        title: "Apa yang perlu dicocokkan agar kamera lama masih bisa dipakai?",
        paragraphs: [
          "Untuk kamera analog, cocokkan format sinyal dan resolusi yang didukung kamera dengan masukan DVR baru. Konektor yang bentuknya sama belum menjamin format videonya cocok. Periksa juga keadaan jalur koaksial yang sudah terpasang. Kabel yang bisa dipertahankan pada sistem analog tidak otomatis menjadi jalur Ethernet jika Anda beralih ke kamera IP.",
          "Untuk kamera IP, cek dukungan kamera pada perekam, pengaturan video yang dapat direkam, dan jumlah kanal IP yang tersisa. Masukkan juga kebutuhan daya ke daftar periksa. Jika Anda berencana memasok daya melalui jaringan, cek apakah kamera dan perangkat yang memberikan daya sama-sama mendukung cara tersebut. Jangan menjadikan satu fitur yang cocok sebagai bukti bahwa seluruh gabungan perangkat siap dipakai.",
          "Sebagian DVR hibrida dapat menerima kamera analog dan kamera IP, tetapi batasnya berbeda menurut model. Ada perbedaan antara jumlah kamera analog yang bisa disambung dan jumlah kamera IP yang dapat ditambahkan. Periksa apakah memakai kanal IP mengubah kapasitas yang tersedia untuk kamera analog. Mintalah jawaban untuk model tepat yang akan dipakai, terutama jika kamera lama akan tetap aktif sambil menambah kamera baru.",
          "Jika memungkinkan, uji satu kamera lama yang mewakili jenis sambungan sebelum memindahkan semua perangkat. Cek gambar langsung, rekam lalu buka kembali hasilnya, dan pastikan titik yang diuji bisa dikenali di daftar kamera. Gambar yang muncul sekali belum menjawab apakah perekam dapat menyimpan video dengan pengaturan yang Anda butuhkan. Jangan membongkar semua jalur sebelum hasil uji sesuai.",
        ],
      },
      {
        id: "memilih-sistem",
        title: "Kapan mempertahankan DVR, memilih NVR, atau mengecek hibrida?",
        paragraphs: [
          "Kalau kamera dan koaksial lama masih layak, memeriksa DVR yang kompatibel adalah langkah awal yang masuk akal. Anda tidak perlu mengganti jalur hanya karena perekamnya bermasalah. Jika perangkat yang lama sudah menampilkan dan menyimpan rekaman seperti yang dibutuhkan, periksa gangguan yang sedang terjadi sebelum membeli kotak baru. Masalah pada satu titik belum tentu berasal dari perekam.",
          "NVR masuk pertimbangan ketika instalasi yang direncanakan memakai kamera IP. Petakan bagaimana kamera akan tersambung ke jaringan dan dari mana dayanya berasal. Perekam jaringan tidak otomatis membuat gambar lebih tajam. Kamera, sudut, pencahayaan, dan pengaturan rekaman masih berpengaruh. Tentukan dulu apa yang ingin terlihat, baru pilih perangkat yang bisa menyimpan video dengan pengaturan tersebut.",
          "Perekam hibrida layak diperiksa jika Anda ingin mempertahankan kamera analog sambil menambah titik IP secara bertahap. Jangan menganggap hibrida selalu lebih sederhana. Bandingkan daftar kamera yang harus tetap berfungsi dengan spesifikasi model, lalu catat jalur yang harus diganti dan perangkat tambahan yang memang diperlukan. Pilih berdasarkan instalasi yang akan dipakai, bukan rencana menambah titik yang belum jelas.",
          "Paket CCTV yang ditampilkan di situs ini memakai kamera analog dan mencakup DVR. Kalau Anda sudah memiliki sebagian perangkat, jelaskan model yang ada saat membandingkan paket atau jasa pemasangan. Tanyakan yang perlu diganti dan yang bisa tetap dipakai sebelum memilih penawaran. Artikel ini menjelaskan pilihan perekam, bukan penawaran paket NVR.",
        ],
      },
      {
        id: "kapan-tidak-perlu-ganti",
        title: "Kapan Anda tidak perlu mengganti perekam?",
        paragraphs: [
          "Jika kamera lama masih memperlihatkan area yang dibutuhkan dan rekaman bisa dibuka kembali, tidak perlu mengganti perekam hanya untuk beralih dari analog ke IP. Kalau satu titik kelihatan kurang jelas, cek dulu arah kamera dan cahaya di lokasi. Jenis perekam bukan satu-satunya hal yang menentukan apa yang dapat dilihat dalam rekaman.",
          "Jika hanya perlu satu kamera dalam ruangan, tidak perlu DVR, dan tidak keberatan mengatur sendiri, kamera WiFi sudah cukup. Anda tidak perlu memesan paket beberapa titik hanya untuk kebutuhan itu. Jika tetap menimbang DVR dan NVR bedanya apa untuk instalasi Anda, bawa daftar model kamera, foto sambungan perekam, dan catatan titik yang perlu dipertahankan. Itu memberi dasar untuk menentukan apakah cukup mengganti perekam atau ada bagian lain yang perlu diperiksa.",
        ],
      },
    ],
    faq: [
      { question: "Apakah DVR bisa menerima kamera IP?", answer: "Beberapa DVR hibrida bisa. Periksa apakah modelnya mendukung kamera IP dan berapa kanal yang tersedia tanpa mengorbankan kamera analog yang masih dipakai." },
      { question: "Bolehkah kamera lama dipakai saat mengganti perekam?", answer: "Bisa jika kamera dan jalurnya masih berfungsi serta kompatibel dengan perekam pengganti. Gunakan nomor model dan jenis sinyal untuk memeriksa sebelum membeli." },
      { question: "Apakah NVR otomatis membuat gambar lebih tajam?", answer: "Tidak. Kejernihan tetap dipengaruhi kamera, pencahayaan, sudut, dan pengaturan rekaman. NVR menerima video dari kamera IP; nama perekam saja tidak menentukan detail gambar." },
    ],
    sources: [
      { label: "Wilson Cables: perbedaan DVR dan NVR", href: "https://www.wilsoncables.com/id/news/perbedaan-dvr-dan-nvr" },
      { label: "Axis: dokumentasi perekam jaringan dan sambungan PoE", href: "https://help.axis.com/en-us/axis-s3008" },
      { label: "Hikvision Indonesia: contoh dukungan DVR untuk kamera IP", href: "https://hikvision-indonesia.com/solusi-praktis-dvr-untuk-ip-camera-hikvision-dan-switch-dvr/" },
    ],
    relatedSlugs: ["kabel-cctv-coaxial-vs-utp", "perbedaan-cctv-2mp-dan-5mp"],
  },
  {
    slug: "perbedaan-cctv-2mp-dan-5mp",
    title: "CCTV 2MP atau 5MP: Mana yang Cukup untuk Rumah?",
    summary: "CCTV 2MP atau 5MP untuk rumah? Pilih 2MP untuk memantau aktivitas di titik dekat. Pertimbangkan 5MP jika butuh detail tambahan saat memperbesar rekaman.",
    category: "Memilih kamera",
    status: "published",
    keyword: "cctv 2mp atau 5mp",
    breadcrumbLabel: "Perbedaan CCTV 2MP dan 5MP",
    date: "2026-12-22",
    image: {
      src: "/images/kamera-dome-di-sudut-ruangan.webp",
      alt: "Kamera dome putih terpasang di pertemuan dinding dan plafon ruangan",
      width: 960,
      height: 540,
      caption: "Contoh posisi kamera di sudut ruangan. Foto ini bukan sampel hasil rekaman 2MP atau 5MP.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "perbedaan-detail",
        title: "Apa yang berubah saat beralih dari 2MP ke 5MP?",
        paragraphs: [
          "Pada sudut pandang dan kondisi yang sama, kamera 5MP punya lebih banyak piksel untuk menggambarkan bagian yang sama dibanding kamera 2MP. Selisihnya biasanya lebih terasa saat Anda memperbesar bagian kecil dari rekaman daripada saat hanya melihat seluruh ruangan di layar HP. Kalau tujuan Anda sekadar melihat ada orang yang lewat atau tidak, detail tambahan itu belum tentu diperlukan.",
          "Resolusi tidak menentukan seberapa lebar area yang terlihat. Arah kamera dan lensanya ikut menentukan isi gambar. Kamera yang menghadap seluruh halaman, misalnya, mengalokasikan sebagian kecil gambar untuk gerbang. Kamera yang diarahkan lebih khusus ke gerbang memberi bagian gambar yang lebih besar untuk titik itu. Membandingkan dua kamera tanpa menyamakan area yang terlihat bisa membuat perbedaan posisi terlihat seperti perbedaan resolusi.",
          "Bedakan juga gambar di layar saat melihat langsung dengan rekaman yang tersimpan. Kalau membandingkan kualitas, buka rekaman dari masing-masing kamera dan lihat titik yang sama. Jangan menilai satu kamera dari tampilan langsung dan yang lain dari potongan rekaman yang sudah diperbesar.",
        ],
      },
      {
        id: "pilih-per-titik",
        title: "Kapan 2MP cukup, dan kapan 5MP berguna?",
        paragraphs: [
          "Untuk pemantauan rumah sehari-hari, kami biasanya mulai dari 2MP. Contohnya pintu yang dekat dengan posisi kamera, lorong dalam rumah, atau ruangan yang ingin dilihat aktivitas umumnya. Pertanyaannya sederhana: ketika membuka rekaman, Anda ingin tahu apa yang terjadi atau melihat detail kecil dari kejadian itu? Untuk kebutuhan pertama, resolusi yang lebih tinggi bukan langkah awal yang wajib.",
          "Pertimbangkan 5MP ketika Anda perlu melihat bagian tertentu dari gambar dengan lebih mendetail, misalnya area di sekitar gerbang yang tampak kecil dari posisi pemasangan. Sebelum memilih, lihat apakah kamera bisa diarahkan lebih dekat ke area yang penting tanpa mengorbankan pantauan yang Anda butuhkan. Jika framing sudah sesuai tetapi detail pada rekaman masih kurang, penambahan resolusi lebih masuk akal untuk dibandingkan.",
          "Pintu yang dekat dan halaman yang lebar punya tugas berbeda. Tulis kebutuhan masing-masing sebelum membaca spesifikasi paket. Setelah itu, bandingkan seri dalam jumlah kamera yang sama agar selisih pilihan resolusi tidak tercampur dengan selisih karena jumlah perangkat dan pemasangan.",
        ],
        links: [
          { href: "/paket-cctv/hilook-2mp/", label: "Paket CCTV HiLook 2MP" },
          { href: "/paket-cctv/hilook-5mp/", label: "Paket CCTV HiLook 5MP" },
        ],
      },
      {
        id: "cek-posisi-dan-cahaya",
        title: "Uji posisi dan pencahayaan sebelum membeli",
        paragraphs: [
          "Mulai dari gambar yang Anda butuhkan di tempat kamera akan dipasang. Cek apakah pintu, kolom, atau benda di depan kamera menutup area penting. Jika sudut yang dipilih hanya memperlihatkan bagian atas kepala atau gerbang tidak masuk ke gambar, menambah resolusi tidak mengembalikan bagian yang tidak terlihat. Ubah arah atau posisi lebih dulu.",
          "Coba lihat lokasi pada jam yang paling penting bagi Anda. Pintu bisa terang saat siang, lalu gelap setelah lampu teras dimatikan. Cahaya dari luar juga bisa membuat bagian dalam terlihat lebih gelap ketika kamera menghadap pintu. Jika hasil malam hari menjadi alasan utama membeli kamera baru, minta contoh rekaman yang diambil pada pencahayaan serupa, bukan hanya contoh di siang hari.",
          "Saat mencoba dua pilihan, gunakan area pantau yang sama dan minta orang berjalan melewati titik itu. Lihat rekaman ketika orang tersebut bergerak, bukan hanya gambar diam. Baru setelah itu perbesar bagian yang perlu dilihat. Dengan cara ini Anda menilai apakah detail tambahan membantu kebutuhan sehari-hari, bukan sekadar apakah gambar terlihat lebih tajam saat objek diam.",
        ],
        image: {
          src: "/images/ilustrasi-sudut-pantau-kamera-dome.webp",
          alt: "Ilustrasi kamera dome di plafon menghadap area meja dalam ruangan",
          width: 960,
          height: 524,
          caption: "Ilustrasi posisi kamera di atas area yang dipantau, bukan perbandingan hasil rekaman.",
        },
      },
      {
        id: "penyimpanan-dan-perekam",
        title: "Periksa penyimpanan dan perekam yang sudah ada",
        paragraphs: [
          "Rekaman beresolusi lebih tinggi umumnya membutuhkan ruang penyimpanan lebih besar apabila pengaturan lain sebanding. Kecepatan data video, kompresi, dan pengaturan perekaman ikut memengaruhi ukuran file. Karena itu, angka megapiksel saja tidak cukup untuk mengetahui berapa lama rekaman akan tersimpan. Bandingkan pengaturan yang akan Anda pakai, bukan hanya kapasitas hard disk pada penawaran.",
          "Jika Anda sudah memiliki perekam, catat modelnya sebelum membeli kamera. Perekam perlu mendukung tipe sinyal dan resolusi kamera pada pengaturan yang Anda inginkan. Periksa spesifikasinya atau tanyakan kecocokan perangkat yang sudah ada. Jangan berasumsi kamera baru pasti bisa direkam pada resolusi penuhnya hanya karena bisa disambungkan.",
          "Jika membandingkan penawaran terpasang, tanyakan perangkat mana yang dipakai untuk merekam dan menyimpan video. Saat sistem sudah siap, coba buka rekaman yang tersimpan di HP. Yang perlu Anda ketahui bukan sekadar gambar bisa dilihat langsung, tetapi juga apakah Anda dapat menemukan dan melihat kembali bagian yang dibutuhkan.",
        ],
        links: [{ href: "/blog/perbedaan-dvr-dan-nvr/", label: "Perbedaan DVR dan NVR dan cara cek kamera lama" }],
      },
      {
        id: "kapan-tidak-perlu-ganti",
        title: "Kapan tidak perlu mengganti kamera atau membeli paket?",
        paragraphs: [
          "Kalau kamera yang ada sudah memperlihatkan aktivitas yang ingin Anda pantau, tidak perlu menggantinya hanya karena ada pilihan megapiksel lebih tinggi. Jika ada satu titik yang kurang jelas, cek dulu apakah masalahnya gelap, arah kamera meleset, atau bagian yang penting terlalu kecil di gambar. Pembelian kamera baru tidak selalu menyelesaikan tiga masalah itu dengan cara yang sama.",
          "Jika Anda hanya perlu satu kamera di dalam ruangan, tidak perlu menyimpan rekaman di DVR, dan bisa mengatur perangkat sendiri, kamera WiFi sudah cukup. Anda tidak perlu memesan paket pemasangan hanya untuk satu kebutuhan tersebut. Saat menimbang CCTV 2MP atau 5MP, gunakan catatan tentang titik pantau, kondisi cahaya, dan rekaman yang Anda perlukan untuk memutuskan apakah ada yang perlu diubah.",
        ],
      },
    ],
    faq: [
      { question: "Apakah CCTV 2MP cukup untuk rumah?", answer: "Biasanya cukup untuk memantau aktivitas umum di titik dekat. Jika perlu melihat detail kecil di area yang lebih jauh, cek dulu sudut dan pencahayaan sebelum membandingkan dengan 5MP." },
      { question: "Apakah CCTV 5MP selalu lebih jelas?", answer: "Tidak. Resolusi yang lebih tinggi bisa memberi detail tambahan, tetapi lensa, jarak, arah kamera, dan pencahayaan tetap memengaruhi apa yang terlihat di rekaman." },
      { question: "Apakah CCTV 5MP membutuhkan lebih banyak ruang penyimpanan?", answer: "Umumnya ya jika pengaturan lain sebanding. Ukuran rekaman juga dipengaruhi pengaturan video dan kompresi, jadi resolusi saja tidak menentukan lama penyimpanan." },
    ],
    sources: [
      { label: "Imou: perbandingan kamera CCTV 2MP dan 5MP", href: "https://www.imou.com/id/blog/cctv-2mp-vs-5mp" },
      { label: "TP-Link: panduan memilih resolusi kamera CCTV untuk rumah", href: "https://www.tp-link.com/id/blog/3018/1080p-2k-3k-hingga-4k-apa-bedanya-resolusi-kamera-cctv-dan-mana-yang-paling-pas-untuk-rumah-/" },
    ],
  },
  {
    slug: "contoh-draf",
    title: "Contoh Draf Artikel",
    category: "Contoh template",
    summary: "Halaman ini dipakai untuk memeriksa template blog. Belum ada artikel yang diterbitkan di sini.",
    status: "draft",
    date: null,
    image: null,
  },
];

const PAGE_SIZE = 9;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function articlePath(slug: string) {
  return `/blog/${slug}/`;
}

export function blogPagePath(page: number) {
  return page === 1 ? "/blog/" : `/blog/halaman/${page}/`;
}

export function publishedArticles(articles: readonly BlogArticle[] = ARTICLES) {
  return articles.filter((entry): entry is PublishedArticle => entry.status === "published")
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function getBlogPage(page: number, articles: readonly BlogArticle[] = ARTICLES) {
  const published = publishedArticles(articles);
  const totalPages = Math.max(1, Math.ceil(published.length / PAGE_SIZE));
  if (!Number.isSafeInteger(page) || page < 1 || page > totalPages) return null;
  return { page, totalPages, articles: published.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) };
}

export function blogStaticParams(articles: readonly BlogArticle[] = ARTICLES) {
  const slugs = new Set<string>();
  for (const { slug } of articles) {
    if (!SLUG.test(slug) || slug === "halaman" || slugs.has(slug)) {
      throw new Error(`Slug blog tidak valid, dicadangkan, atau duplikat: ${slug}`);
    }
    slugs.add(slug);
  }
  const totalPages = getBlogPage(1, articles)?.totalPages ?? 1;
  return [
    ...articles.map(({ slug }) => ({ segments: [slug] })),
    ...Array.from({ length: totalPages - 1 }, (_, index) => ({ segments: ["halaman", String(index + 2)] })),
  ];
}

export function resolveBlogRoute(segments: string[], articles: readonly BlogArticle[] = ARTICLES) {
  if (segments.length === 1) {
    const article = articles.find(({ slug }) => slug === segments[0]);
    return article ? { kind: "article" as const, article } : null;
  }
  if (segments.length === 2 && segments[0] === "halaman" && /^[1-9]\d*$/.test(segments[1])) {
    const page = Number(segments[1]);
    const listing = page > 1 ? getBlogPage(page, articles) : null;
    if (listing) return { kind: "listing" as const, listing };
  }
  return null;
}

export function relatedArticles(article: BlogArticle, articles: readonly BlogArticle[] = ARTICLES) {
  if (article.status !== "published") return [];
  const candidates = publishedArticles(articles).filter(({ slug }) => slug !== article.slug);
  const chosen = new Set(article.relatedSlugs ?? []);
  return candidates.filter(({ slug, category }) => chosen.size ? chosen.has(slug) : category === article.category).slice(0, 3);
}

export function blogSitemapEntries(articles: readonly BlogArticle[] = ARTICLES) {
  return publishedArticles(articles).map(({ slug, date, updatedAt }) => ({ path: articlePath(slug), lastModified: updatedAt ?? date }));
}

const dateFormatter = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" });
export function formatBlogDate(date: string) {
  return dateFormatter.format(new Date(`${date}T00:00:00Z`));
}
