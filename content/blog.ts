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
    slug: "posisi-pemasangan-cctv-rumah",
    title: "Posisi Pemasangan CCTV Rumah yang Didahulukan",
    summary: "Posisi pemasangan CCTV rumah yang didahulukan: pagar, carport, pintu depan, dan pintu belakang. Simak arah tiap kamera dan urutan jika dana terbatas.",
    category: "Persiapan pasang",
    status: "published",
    keyword: "posisi pemasangan cctv rumah",
    breadcrumbLabel: "Posisi CCTV rumah",
    date: "2026-12-31",
    image: {
      src: "/images/monitor-cctv-tangga-lorong-dan-ruang-kosong-rumah.webp",
      alt: "Monitor CCTV dua belas gambar berisi tangga, lorong, dan ruangan kosong sebuah bangunan",
      width: 960,
      height: 401,
      caption: "Bangunan kosong memudahkan Anda menilai sudut setiap kamera sebelum perabot masuk. Contoh dari pekerjaan kami.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "singkat",
        title: "Jawaban singkat",
        paragraphs: [
          "Posisi pemasangan CCTV rumah dimulai dari jalur masuk: pagar atau carport, pintu depan, lalu pintu belakang. Setelah itu baru tangga dan ruang keluarga.",
          "Pasang kamera di tempat yang pasti dilewati orang, bukan di tempat yang pemandangannya paling luas. Orang yang masuk lewat jendela kamar pun akhirnya melewati lorong atau tangga.",
        ],
      },
      {
        id: "pagar",
        title: "Pagar dan carport",
        paragraphs: [
          "Letakkan kamera di sudut teras atau kanopi, menghadap ke pagar secara menyerong. Dari samping, Anda melihat orang yang berdiri di pagar sekaligus kendaraan di carport. Dari arah lurus, mobil yang parkir sering menutupi orang di belakangnya.",
          "Coba dengan mobil dan motor terparkir seperti malam hari. Pastikan pintu mobil yang terbuka tidak menutupi seluruh gambar.",
        ],
        image: {
          src: "/images/sudut-kamera-teras-dan-pagar-rumah.webp",
          alt: "Sudut pandang kamera ke arah teras dan pagar rumah",
          width: 960,
          height: 540,
          caption: "Teras dan pagar masuk dalam satu gambar kalau kameranya dipasang menyerong. Contoh dari pekerjaan kami.",
        },
        links: [
          {
            href: "/pasang-cctv-rumah/",
            label: "Pasang CCTV rumah",
          },
        ],
      },
      {
        id: "pintu-depan",
        title: "Pintu depan",
        paragraphs: [
          "Tugas kamera ini adalah mengenali wajah. Jaraknya beberapa meter saja dari pintu, dengan arah sedikit menunduk. Kalau terlalu tinggi dan tegak, yang terekam hanya rambut dan topi.",
          "Hindari menghadap langsung ke jalan yang terang pada siang hari, karena orang di depan pintu akan tampak gelap. Geser ke samping pintu supaya cahaya datang dari sisi.",
        ],
        links: [
          {
            href: "/blog/tinggi-pemasangan-cctv/",
            label: "Tinggi pemasangan CCTV",
          },
        ],
      },
      {
        id: "belakang",
        title: "Pintu belakang, dapur, dan sisi rumah",
        paragraphs: [
          "Bagian ini paling sering dilupakan karena tidak terlihat dari depan. Kalau rumah Anda punya pintu dapur, tempat jemuran, atau lorong samping, satu kamera di sana lebih berguna daripada kamera kedua di teras.",
          "Hindari titik tepat di atas kompor. Uap dan minyak membuat lensa cepat kotor. Pilih sudut yang melihat pintunya dari jarak beberapa langkah.",
        ],
        image: {
          src: "/images/sudut-kamera-teras-dan-halaman-belakang-rumah.webp",
          alt: "Sudut pandang kamera ke arah teras dan halaman belakang rumah",
          width: 1160,
          height: 304,
          caption: "Halaman belakang adalah jalur masuk yang jarang diperhatikan. Contoh dari pekerjaan kami.",
        },
      },
      {
        id: "dalam",
        title: "Tangga, lorong, dan ruang keluarga",
        paragraphs: [
          "Satu kamera di kaki tangga merekam semua orang yang naik. Itu lebih hemat daripada satu kamera di setiap kamar. Untuk rumah satu lantai, gantinya adalah lorong menuju kamar.",
          "Kalau ruang keluarga direkam, beri tahu semua penghuni dan pekerja rumah tangga. Arahkan ke pintu dan jalan lewat, bukan ke sofa tempat orang beristirahat.",
        ],
      },
      {
        id: "jangan",
        title: "Tempat yang sebaiknya dihindari",
        paragraphs: [
          "Kamar mandi dan kamar tidur tidak boleh direkam. Begitu juga kamar pekerja rumah tangga. Kamera di luar jangan diarahkan ke jendela tetangga.",
          "Hindari juga memasang kamera di balik kaca. Pada malam hari, cahaya lampunya memantul dan gambar menjadi putih. Titik di bawah talang bocor atau di dekat daun yang bergerak juga menyusahkan.",
        ],
        links: [
          {
            href: "/blog/aturan-pasang-cctv/",
            label: "Aturan pasang CCTV",
          },
        ],
      },
      {
        id: "urutan",
        title: "Urutan kalau anggarannya terbatas",
        paragraphs: [
          "Dua kamera: pagar beserta carport, dan pintu belakang. Empat kamera: tambahkan pintu depan serta tangga atau lorong. Kamera berikutnya mengikuti bentuk rumah, misalnya sisi samping dan balkon.",
          "Pilih DVR dengan sisa kanal kalau Anda berencana menambah kamera. Kabelnya bisa ditarik bertahap, tetapi letak DVR sebaiknya sudah tetap sejak awal.",
        ],
        links: [
          {
            href: "/blog/berapa-kamera-cctv-untuk-rumah/",
            label: "Berapa kamera CCTV untuk rumah",
          },
          {
            href: "/harga-pasang-cctv/",
            label: "Harga per jumlah kamera",
          },
        ],
      },
      {
        id: "sudut",
        title: "Rumah di sudut dan rumah yang menempel",
        paragraphs: [
          "Rumah sudut punya dua sisi yang menghadap jalan. Satu kamera di sudut bangunan jarang cukup untuk keduanya, jadi periksa sisi yang lebih gelap lebih dulu.",
          "Rumah deret yang menempel di kiri dan kanan justru lebih sederhana. Perhatian utamanya ada di depan, belakang, dan jalur dari atap tetangga ke balkon.",
        ],
      },
      {
        id: "uji",
        title: "Uji sebelum dibor",
        paragraphs: [
          "Minta seseorang berdiri di titik kamera sambil memegang HP dengan kamera menyala. Anda berjalan dari pagar ke pintu, lalu lihat di bagian mana Anda hilang dari gambar.",
          "Ulangi setelah gelap dengan lampu rumah seperti biasa. Kalau ada bagian yang gelap, menambah lampu sering lebih murah daripada memindahkan kamera.",
        ],
        image: {
          src: "/images/rekaman-cctv-teras-dan-motor-di-depan-rumah.webp",
          alt: "Rekaman CCTV teras dengan motor terparkir di depan rumah",
          width: 800,
          height: 580,
          caption: "Periksa apakah motor dan orang di sampingnya sama-sama terlihat. Contoh dari pekerjaan kami.",
        },
        links: [
          {
            href: "/checklist-survei-cctv/",
            label: "Checklist survei CCTV",
          },
        ],
      },
      {
        id: "tidak-perlu",
        title: "Kapan Anda tidak perlu jasa pasang",
        paragraphs: [
          "Kalau yang ingin dilihat hanya ruang tamu atau anak yang sedang bermain, satu kamera WiFi di rak sudah cukup. Titik kamera baru perlu dihitung ketika ada beberapa jalur masuk dan kabel yang harus ditarik ke satu DVR.",
        ],
      },
    ],
    faq: [
      {
        question: "Di mana posisi terbaik kamera pertama?",
        answer: "Di jalur yang paling sering dipakai untuk masuk. Di kebanyakan rumah, itu pagar atau carport.",
      },
      {
        question: "Apakah CCTV boleh menghadap jalan?",
        answer: "Usahakan bagian depan rumah Anda yang mengisi sebagian besar gambar. Hindari jendela dan halaman tetangga.",
      },
      {
        question: "Apakah kamera perlu terlihat orang?",
        answer: "Kamera yang terlihat memberi tahu bahwa area itu direkam. Yang perlu disembunyikan adalah DVR dan kabelnya.",
      },
    ],
    sources: [
      {
        label: "SafeWise: tempat memasang kamera rumah (bahasa Inggris)",
        href: "https://www.safewise.com/home-security-systems/learn/where-install-cameras/",
      },
      {
        label: "Reolink: posisi kamera keamanan rumah (bahasa Inggris)",
        href: "https://reolink.com/blog/where-to-place-home-security-cameras/",
      },
    ],
    relatedSlugs: [
      "tinggi-pemasangan-cctv",
      "berapa-kamera-cctv-untuk-rumah",
      "tempat-dvr-cctv",
    ],
  },
  {
    slug: "hilook-vs-hikvision",
    title: "HiLook vs Hikvision: Pilih yang Mana?",
    summary: "HiLook vs Hikvision untuk rumah dan usaha: HiLook adalah merek di bawah Hikvision dengan harga lebih rendah. Simak beda sasaran, garansi, dan pilihannya.",
    category: "Memilih kamera",
    status: "published",
    keyword: "hilook vs hikvision",
    breadcrumbLabel: "HiLook dan Hikvision",
    date: "2026-12-31",
    image: {
      src: "/images/ilustrasi-kamera-hilook-di-dinding-luar.webp",
      alt: "Ilustrasi kamera bullet HiLook terpasang di dinding luar bangunan pada senja hari",
      width: 800,
      height: 471,
      caption: "Ilustrasi kamera HiLook di dinding luar.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "singkat",
        title: "Jawaban singkat",
        paragraphs: [
          "HiLook vs Hikvision bukan persaingan dua perusahaan. HiLook adalah merek turunan Hikvision yang ditujukan untuk kebutuhan dasar di rumah serta usaha kecil dan menengah. Hikvision adalah merek utamanya, dengan pilihan tipe yang jauh lebih banyak.",
          "Untuk rumah, toko, dan kantor kecil, HiLook biasanya sudah memadai dan harganya lebih rendah. Pilih Hikvision kalau Anda membutuhkan fitur tertentu yang hanya ada di tipenya, atau sistemnya akan berkembang.",
        ],
      },
      {
        id: "sama",
        title: "Yang sama di paket kami",
        paragraphs: [
          "Di situs ini, kedua merek tersedia dalam 2MP dan 5MP. Semuanya memakai kamera analog dengan kabel coaxial dan DVR dari merek yang sama. Garansi unitnya juga sama, yaitu 2 tahun, dan garansi pemasangannya 3 bulan.",
          "Isi paketnya pun setara untuk jumlah kamera yang sama: hard disk, power supply, konektor, dan panjang kabelnya tidak dibedakan. Jadi selisih harganya datang dari kamera dan DVR, bukan dari pemasangan yang dikurangi.",
        ],
        links: [
          {
            href: "/paket-cctv/hilook-2mp/",
            label: "Paket HiLook 2MP",
          },
          {
            href: "/paket-cctv/hikvision-2mp/",
            label: "Paket Hikvision 2MP",
          },
        ],
      },
      {
        id: "beda",
        title: "Yang berbeda",
        paragraphs: [
          "Perbedaan pertama adalah harga. Dalam setiap jumlah kamera di daftar kami, HiLook lebih murah daripada Hikvision dengan resolusi yang sama.",
          "Perbedaan kedua adalah luasnya pilihan. Hikvision memiliki lini untuk kebutuhan khusus, misalnya pengenalan pelat atau analisis gambar tingkat lanjut. HiLook menjaga pilihannya tetap sederhana.",
          "Nama merek saja tidak menjamin fitur. Dua kamera Hikvision bisa sangat berbeda kemampuannya. Karena itu minta tipe lengkapnya, lalu cocokkan dengan lembar spesifikasi.",
        ],
        image: {
          src: "/images/ilustrasi-perangkat-hikvision-kamera-dan-dvr.webp",
          alt: "Ilustrasi deretan kamera, DVR, hard disk, kabel, dan adaptor Hikvision di atas meja",
          width: 960,
          height: 360,
          caption: "Ilustrasi perangkat dalam satu sistem Hikvision. Jumlah dan tipe sebenarnya mengikuti paket yang dipilih.",
        },
      },
      {
        id: "hilook",
        title: "Kapan HiLook lebih masuk akal",
        paragraphs: [
          "Anda ingin melihat pintu, carport, dan ruang tamu dengan jelas, menyimpan rekamannya, dan membukanya dari HP. Kebutuhan itu tidak memerlukan fitur khusus.",
          "Selisih harganya bisa dipakai untuk satu kamera tambahan. Rumah dengan lima titik HiLook yang terpasang benar lebih terlindungi daripada empat titik yang lebih mahal dengan satu sisi tidak terlihat.",
        ],
      },
      {
        id: "hikvision",
        title: "Kapan Hikvision layak dibayar lebih",
        paragraphs: [
          "Tempat kerja Anda sudah memakai Hikvision dan ingin sistemnya seragam. Atau perusahaan mensyaratkan merek dan tipe tertentu di dokumen pengadaan.",
          "Pertimbangkan juga kalau ada satu titik yang sulit, misalnya area yang sangat luas atau gelap total. Untuk titik seperti itu, tipe kameranya dipilih satu per satu setelah survei.",
        ],
        links: [
          {
            href: "/survei-lokasi-gratis/",
            label: "Survei lokasi gratis",
          },
        ],
      },
      {
        id: "lama",
        title: "Kalau sudah punya salah satunya",
        paragraphs: [
          "Jangan mengganti semuanya hanya untuk menyamakan merek. Kamera analog HD dari dua merek sering bisa dibaca DVR yang sama, tetapi hal itu bergantung pada format sinyal dan resolusi yang didukung.",
          "Kirim foto label DVR sebelum membeli kamera tambahan. Kecocokan dicek dari tipenya, bukan dari logonya.",
        ],
        links: [
          {
            href: "/tambah-kamera-cctv/",
            label: "Menambah kamera ke DVR lama",
          },
        ],
      },
      {
        id: "palsu",
        title: "Hati-hati dengan penawaran yang kabur",
        paragraphs: [
          "Ada penawaran yang menulis Hikvision di judul, lalu menyebut HiLook di rinciannya. Itu dua merek yang berbeda, dan harganya juga berbeda. Minta nama merek dan tipe ditulis untuk kamera serta DVR.",
          "Saat barang datang, cocokkan tulisan di kotak dengan nota. Simpan kotak dan nomor serinya untuk keperluan garansi.",
        ],
        links: [
          {
            href: "/blog/cara-memilih-jasa-pasang-cctv/",
            label: "Cara memilih jasa pasang CCTV",
          },
        ],
      },
      {
        id: "putusan",
        title: "Cara memutuskan, dan kapan tidak perlu keduanya",
        paragraphs: [
          "Tentukan jumlah titik dan resolusinya dulu. Setelah itu bandingkan harga dua merek pada jumlah yang sama. Kalau Anda tidak bisa menyebut satu fitur Hikvision yang akan dipakai, HiLook adalah pilihan yang wajar.",
          "Kalau hanya butuh satu kamera di dalam rumah, perdebatan HiLook vs Hikvision tidak perlu. Kamera WiFi dari merek mana pun yang aplikasinya jelas sudah cukup, dan Anda tidak perlu jasa kami.",
        ],
        links: [
          {
            href: "/harga-pasang-cctv/",
            label: "Bandingkan harga per jumlah kamera",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Apakah HiLook sama dengan Hikvision?",
        answer: "HiLook adalah merek turunan Hikvision, tetapi produknya dijual sebagai lini tersendiri dengan harga dan pilihan tipe yang berbeda.",
      },
      {
        question: "Apakah garansi HiLook dan Hikvision berbeda?",
        answer: "Di paket kami sama: garansi unit 2 tahun dan garansi pemasangan 3 bulan.",
      },
      {
        question: "Mana yang lebih jernih?",
        answer: "Bandingkan pada resolusi yang sama. Lensa, posisi, dan cahaya di lokasi berpengaruh lebih besar daripada nama mereknya.",
      },
    ],
    sources: [
      {
        label: "Hikvision: halaman produk HiLook (bahasa Inggris)",
        href: "https://www.hikvision.com/en/products/HiLook",
      },
      {
        label: "SecurityWholesalers: perbandingan HiLook dan Hikvision (bahasa Inggris)",
        href: "https://www.securitywholesalers.com.au/guides/hilook/hilook-vs-hikvision/",
      },
    ],
    relatedSlugs: [
      "perbedaan-cctv-2mp-dan-5mp",
      "cara-memilih-jasa-pasang-cctv",
      "jenis-kamera-cctv",
    ],
  },
  {
    slug: "jarak-pandang-cctv",
    title: "Jarak Pandang CCTV: Berapa Meter yang Jelas?",
    summary: "Jarak pandang CCTV yang jelas sekitar 10 meter untuk 2MP dan 15 sampai 20 meter untuk 5MP. Simak beda melihat orang dan mengenali wajah, serta ujinya.",
    category: "Memilih kamera",
    status: "published",
    keyword: "jarak pandang cctv",
    breadcrumbLabel: "Jarak pandang",
    date: "2026-12-31",
    image: {
      src: "/images/rekaman-cctv-jalan-lurus-jauh-dan-dekat.webp",
      alt: "Rekaman CCTV jalan perumahan yang lurus dengan pagar rumah dan pepohonan di kedua sisi",
      width: 960,
      height: 372,
      caption: "Pagar di bagian depan terlihat rinci, sedangkan ujung jalan hanya terlihat bentuknya. Contoh dari pekerjaan kami.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "singkat",
        title: "Patokan yang kami pakai",
        paragraphs: [
          "Jarak pandang CCTV yang jelas sekitar 10 meter untuk kamera 2MP, dan sekitar 15 sampai 20 meter untuk 5MP. Angka ini adalah perkiraan dari pekerjaan kami, bukan spesifikasi pabrik.",
          "Kamera tetap melihat lebih jauh dari itu. Hanya saja, objek di luar jarak tersebut semakin kecil di gambar sehingga rinciannya hilang.",
        ],
      },
      {
        id: "tiga",
        title: "Melihat, mengenali, dan membaca itu berbeda",
        paragraphs: [
          "Melihat berarti tahu ada orang yang lewat. Mengenali berarti Anda bisa menyebut siapa dia. Membaca berarti huruf di pelat atau kartu bisa dibaca. Setiap tingkat membutuhkan jarak yang jauh lebih dekat daripada tingkat sebelumnya.",
          "Tentukan dulu tingkat yang Anda butuhkan di setiap titik. Untuk ujung jalan, melihat sudah cukup. Untuk pintu rumah, Anda perlu mengenali wajah.",
        ],
      },
      {
        id: "lensa",
        title: "Lensa menentukan lebar dan jauhnya",
        paragraphs: [
          "Lensa dengan angka kecil, misalnya 2,8 mm, melihat area yang lebar tetapi membuat objek jauh tampak kecil. Lensa dengan angka lebih besar melihat lebih sempit dan lebih dekat ke objeknya.",
          "Jadi kamera yang melihat lebih jauh selalu mengorbankan lebar. Untuk halaman yang dalam dan lebar sekaligus, dua kamera dengan tugas berbeda lebih baik daripada satu kamera yang mencoba semuanya.",
        ],
      },
      {
        id: "malam",
        title: "Angka di kotak dan kenyataan malam hari",
        paragraphs: [
          "Tulisan IR 20 m atau 30 m di kotak menunjukkan jangkauan lampu inframerahnya, bukan jarak wajah bisa dikenali. Dua angka itu sering tertukar.",
          "Pada malam hari, jarak yang berguna biasanya lebih pendek daripada siang. Hujan, debu, dan lampu dari arah berlawanan menguranginya lagi. Kalau malam adalah alasan utama Anda memasang kamera, ujilah pada malam hari.",
        ],
        image: {
          src: "/images/kamera-cctv-kecil-di-bawah-atap.webp",
          alt: "Kamera CCTV bullet kecil terpasang di balok bawah atap pada kondisi redup",
          width: 800,
          height: 473,
          caption: "Kamera di bawah atap terlindung dari hujan. Bagian bawahnya perlu bebas dari balok yang menutupi pandangan.",
        },
        links: [
          {
            href: "/blog/cctv-malam-hari/",
            label: "CCTV malam hari",
          },
        ],
      },
      {
        id: "ukur",
        title: "Mengukur di rumah Anda",
        paragraphs: [
          "Ukur dari titik kamera ke tempat orang akan berdiri, bukan ke ujung pagar. Pakai langkah kaki kalau tidak ada meteran: satu langkah orang dewasa kira-kira 70 cm.",
          "Lalu ujilah. Minta seseorang berdiri di jarak 5, 10, dan 15 meter sambil memegang kertas bertuliskan huruf besar. Lihat di HP pada jarak berapa wajah dan hurufnya mulai hilang. Catat hasil siang dan malam secara terpisah, lalu tandai di denah titik terjauh yang masih berguna.",
        ],
      },
      {
        id: "kurang",
        title: "Kalau jaraknya kurang",
        paragraphs: [
          "Langkah pertama adalah memindahkan kamera lebih dekat ke titik yang penting. Cara ini hampir selalu lebih murah daripada mengganti seri.",
          "Langkah kedua adalah menambah satu kamera di tengah jalur. Baru setelah itu pertimbangkan 5MP. Zoom digital di HP tidak menambah rincian, karena hanya memperbesar titik yang sudah ada.",
        ],
        links: [
          {
            href: "/blog/perbedaan-cctv-2mp-dan-5mp/",
            label: "CCTV 2MP atau 5MP",
          },
          {
            href: "/tambah-kamera-cctv/",
            label: "Tambah kamera CCTV",
          },
        ],
      },
      {
        id: "contoh",
        title: "Contoh untuk beberapa tempat",
        paragraphs: [
          "Teras dan pintu rumah umumnya kurang dari 10 meter, jadi 2MP cukup. Halaman gudang, parkiran, dan jalan perumahan sering lebih dari itu, sehingga 5MP atau beberapa titik lebih sesuai.",
          "Di lorong toko yang panjang, pasang kamera di kedua ujung. Satu kamera di satu ujung akan melihat ujung lainnya terlalu kecil.",
        ],
        links: [
          {
            href: "/pasang-cctv-parkiran/",
            label: "Pasang CCTV parkiran",
          },
          {
            href: "/pasang-cctv-rumah/",
            label: "Pasang CCTV rumah",
          },
        ],
      },
      {
        id: "tidak-perlu",
        title: "Kapan jarak tidak perlu dipikirkan",
        paragraphs: [
          "Di dalam kamar atau ruang tamu, hampir semua kamera cukup. Kalau hanya itu yang ingin dipantau, satu kamera WiFi sudah memadai dan Anda tidak perlu jasa kami.",
          "Kalau Anda ragu apakah jarak pandang CCTV yang ditawarkan sesuai dengan halaman Anda, minta contoh gambar dari jarak yang sama sebelum membayar.",
        ],
        links: [
          {
            href: "/survei-lokasi-gratis/",
            label: "Survei lokasi gratis",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Seberapa jauh CCTV 2MP melihat dengan jelas?",
        answer: "Sekitar 10 meter untuk gambar yang jelas. Lebih jauh dari itu orang masih terlihat, tetapi wajahnya sulit dikenali.",
      },
      {
        question: "Apakah IR 30 m berarti wajah terlihat sampai 30 meter?",
        answer: "Tidak. Angka itu menunjukkan jangkauan lampu inframerah, bukan jarak untuk mengenali wajah.",
      },
      {
        question: "Apakah zoom di HP membantu?",
        answer: "Hanya memperbesar gambar yang ada. Rincian yang tidak terekam tidak akan muncul.",
      },
    ],
    sources: [
      {
        label: "Reolink: kamera bullet, dome, dan PTZ menurut jaraknya (bahasa Inggris)",
        href: "https://reolink.com/blog/bullet-dome-ptz-security-cameras/",
      },
      {
        label: "TP-Link: memilih resolusi kamera CCTV untuk rumah",
        href: "https://www.tp-link.com/id/blog/3018/1080p-2k-3k-hingga-4k-apa-bedanya-resolusi-kamera-cctv-dan-mana-yang-paling-pas-untuk-rumah-/",
      },
    ],
    relatedSlugs: [
      "perbedaan-cctv-2mp-dan-5mp",
      "tinggi-pemasangan-cctv",
      "cctv-malam-hari",
    ],
  },
  {
    slug: "cctv-kena-petir",
    title: "CCTV Kena Petir: Cara Mengurangi Risikonya",
    summary: "CCTV kena petir bisa merusak kamera sampai DVR lewat kabelnya. Simak cara mengurangi risiko dengan pembumian, pelindung, dan letak kamera yang tepat.",
    category: "Perawatan",
    status: "published",
    keyword: "cctv kena petir",
    breadcrumbLabel: "CCTV dan petir",
    date: "2026-12-31",
    image: {
      src: "/images/ilustrasi-kotak-sambungan-di-tiang-terbuka.webp",
      alt: "Ilustrasi teknisi memeriksa kotak sambungan kabel di tiang terbuka",
      width: 960,
      height: 529,
      caption: "Ilustrasi: tiang dan kotak sambungan di tempat terbuka lebih berisiko daripada kabel di dalam bangunan.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "singkat",
        title: "Yang perlu diketahui lebih dulu",
        paragraphs: [
          "CCTV kena petir jarang karena sambaran langsung. Yang lebih umum adalah lonjakan tegangan yang masuk lewat kabel listrik, kabel kamera, atau kabel internet. Satu lonjakan bisa merusak beberapa kamera dan DVR sekaligus.",
          "Tidak ada alat yang menjamin aman sepenuhnya. Semua langkah di bawah mengurangi peluang dan besarnya kerusakan. Dahulukan yang murah: letak kamera, pembumian yang benar, lalu pelindung di stopkontak. Alat yang mahal tidak menggantikan tiga hal itu.",
        ],
      },
      {
        id: "saat-petir",
        title: "Saat petir sedang berlangsung",
        paragraphs: [
          "Jangan menyentuh kabel, DVR, atau tangga di luar rumah. Jangan naik untuk mencabut kamera. Kalau petir sudah dekat, menjauh dari semua yang tersambung ke kabel lebih penting daripada menyelamatkan alat.",
          "Mencabut steker hanya berguna kalau dilakukan sebelum badai datang, dari dalam rumah, dengan tangan kering. Risikonya, kamera tidak merekam selama dicabut.",
        ],
      },
      {
        id: "letak",
        title: "Pilih letak yang lebih aman",
        paragraphs: [
          "Hindari menjadikan kamera sebagai benda tertinggi di halaman. Dinding di bawah atap lebih baik daripada ujung tiang logam.",
          "Kalau tiang logam tidak bisa dihindari, tiang itu perlu pembumian sendiri. Pekerjaan ini harus dilakukan instalatur listrik, bukan ditebak dari video.",
        ],
        image: {
          src: "/images/ilustrasi-kamera-luar-di-dinding-dekat-kabel-jalan.webp",
          alt: "Ilustrasi teknisi memasang kamera di dinding luar rumah dekat jaringan kabel jalan",
          width: 800,
          height: 525,
          caption: "Ilustrasi: dinding bangunan lebih terlindung daripada tiang di tengah halaman.",
        },
      },
      {
        id: "pembumian",
        title: "Pembumian adalah dasarnya",
        paragraphs: [
          "Pelindung petir bekerja dengan membuang kelebihan tegangan ke tanah. Tanpa pembumian yang baik, pelindungnya tidak punya jalur pembuangan dan hampir tidak berguna.",
          "Banyak stopkontak di rumah punya lubang pembumian, tetapi kabelnya tidak tersambung. Minta instalatur listrik mengukurnya sebelum Anda membeli pelindung apa pun.",
        ],
      },
      {
        id: "pelindung",
        title: "Pelindung di jalur listrik dan kabel kamera",
        paragraphs: [
          "Mulai dari sisi listrik. Pasang pelindung lonjakan di stopkontak yang dipakai DVR, power supply kamera, dan router. UPS juga membantu menyaring gangguan kecil dan memberi waktu saat listrik padam.",
          "Untuk kabel kamera yang panjang di luar rumah, ada pelindung lonjakan khusus kabel coaxial dan kabel jaringan. Pasang di dekat DVR, supaya kalau kameranya rusak, perekamnya masih punya peluang selamat.",
        ],
        links: [
          {
            href: "/blog/ups-untuk-cctv/",
            label: "UPS untuk CCTV",
          },
          {
            href: "/blog/kabel-cctv-rapi/",
            label: "Jalur kabel yang aman",
          },
        ],
      },
      {
        id: "sesudah",
        title: "Memeriksa setelah badai",
        paragraphs: [
          "Tunggu sampai petir benar-benar berhenti. Periksa berapa kamera yang hilang. Kalau hanya satu, mungkin kameranya. Kalau semuanya, periksa power supply dan DVR lebih dulu.",
          "Kalau ada bau hangus, plastik meleleh, atau suara berdesis, matikan listrik dari MCB dan jangan menyalakannya lagi. Panggil teknisi.",
          "Foto layar, kamera, dan label perangkatnya. Tanyakan ke penjual apakah kerusakan karena petir ditanggung garansi, sebab ketentuannya bisa berbeda.",
        ],
        links: [
          {
            href: "/blog/cctv-no-video/",
            label: "Memeriksa CCTV no video",
          },
          {
            href: "/jasa-service-cctv/",
            label: "Jasa service CCTV",
          },
        ],
      },
      {
        id: "rekaman",
        title: "Rekaman masih bisa diselamatkan?",
        paragraphs: [
          "DVR yang mati belum tentu membuat hard disknya ikut rusak. Jangan memformat hard disk ketika dipindahkan ke DVR lain, karena sebagian perekam menawarkannya secara otomatis.",
          "Kalau DVR penggantinya sama persis tipenya, peluang membaca rekaman lama lebih besar. Perekam dari merek lain biasanya tidak mengenali formatnya.",
          "Kalau rekamannya penting, minta bantuan orang yang biasa memulihkan data sebelum mencoba apa pun.",
        ],
      },
      {
        id: "perlu",
        title: "Seberapa jauh Anda perlu melindungi",
        paragraphs: [
          "Rumah di tengah permukiman padat dengan kabel di dalam plafon cukup memakai pelindung lonjakan di stopkontak. Gudang di lahan terbuka, tiang, dan kabel antargedung perlu dihitung lebih serius, termasuk pilihan kabel fiber optik yang tidak menghantarkan listrik.",
          "Satu kamera WiFi di dalam rumah tidak membutuhkan semua ini. Cabut adaptornya saat badai mendekat, dan Anda tidak perlu jasa kami. Untuk sistem yang lebih besar, ceritakan riwayat CCTV kena petir di lokasi Anda saat survei.",
        ],
        links: [
          {
            href: "/survei-lokasi-gratis/",
            label: "Survei lokasi gratis",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Apakah CCTV harus dimatikan saat hujan petir?",
        answer: "Tidak wajib. Mencabut steker sebelum badai mengurangi risiko, tetapi kamera berhenti merekam. Jangan mencabutnya ketika petir sudah dekat.",
      },
      {
        question: "Apakah stabilizer melindungi dari petir?",
        answer: "Stabilizer menjaga tegangan tetap stabil, bukan dirancang sebagai pelindung petir. Pakai pelindung lonjakan dengan pembumian yang baik.",
      },
      {
        question: "Kenapa semua kamera mati setelah petir?",
        answer: "Kemungkinan power supply atau DVR terkena lonjakan. Periksa keduanya sebelum mengganti kamera.",
      },
    ],
    sources: [
      {
        label: "IPVM: perlindungan petir untuk kamera pengawas (bahasa Inggris)",
        href: "https://ipvm.com/reports/lightning-protection",
      },
      {
        label: "CCTV Camera World: melindungi kamera dari petir dan lonjakan (bahasa Inggris)",
        href: "https://www.cctvcameraworld.com/cctv-camera-dvr-surge-lightning/",
      },
    ],
    relatedSlugs: [
      "ups-untuk-cctv",
      "cctv-no-video",
      "kabel-cctv-rapi",
    ],
  },
  {
    slug: "lupa-password-cctv",
    title: "Lupa Password CCTV: Cara Resmi Memulihkannya",
    summary: "Lupa password CCTV bisa dipulihkan lewat email cadangan, pertanyaan keamanan, atau aplikasi yang terhubung. Simak langkah resminya dan cara mencegahnya.",
    category: "Pemakaian",
    status: "published",
    keyword: "lupa password cctv",
    breadcrumbLabel: "Lupa password",
    date: "2026-12-31",
    image: {
      src: "/images/dvr-cctv-dengan-mouse-dan-adaptor.webp",
      alt: "DVR hitam dengan mouse, adaptor, dan kabel di atas kotaknya",
      width: 960,
      height: 494,
      caption: "Pemulihan kata sandi biasanya dikerjakan dari layar DVR dengan mouse bawaannya. Merek diburamkan.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "singkat",
        title: "Pastikan dulu yang mana yang lupa",
        paragraphs: [
          "Lupa password CCTV bisa berarti tiga hal: kata sandi DVR, kata sandi akun aplikasi di HP, atau kode verifikasi perangkat. Cara memulihkannya berbeda, jadi jangan langsung mereset DVR.",
          "Kalau aplikasi di HP masih menampilkan gambar, Anda belum kehilangan akses. Jangan keluar dari akun itu sebelum pemulihan selesai.",
        ],
      },
      {
        id: "coba",
        title: "Coba yang paling mudah",
        paragraphs: [
          "Periksa huruf besar dan kecil, lalu bahasa papan ketik di layar DVR. Cari catatan di nota pemasangan, kotak DVR, atau pesan WhatsApp dari pemasangnya.",
          "Jangan menebak berkali-kali. Banyak perekam mengunci akun setelah beberapa kali salah, dan Anda harus menunggu sampai kuncinya terbuka.",
        ],
      },
      {
        id: "aplikasi",
        title: "Kalau yang lupa akun aplikasinya",
        paragraphs: [
          "Tekan pilihan lupa kata sandi di halaman masuk. Kode akan dikirim ke nomor HP atau email yang dipakai saat mendaftar. Rekaman di DVR tidak terpengaruh.",
          "Kalau nomor atau email itu milik teknisi atau karyawan lama, hubungi orangnya dan minta perangkat dilepas dari akunnya. Setelah itu daftarkan dengan akun Anda sendiri.",
        ],
        links: [
          {
            href: "/blog/cara-melihat-cctv-dari-hp/",
            label: "Menyambungkan DVR ke HP",
          },
        ],
      },
      {
        id: "dvr",
        title: "Kalau yang lupa kata sandi DVR",
        paragraphs: [
          "Pada DVR Hikvision, buka halaman masuk lalu pilih Forgot Password. Pilihan resminya antara lain verifikasi lewat akun aplikasi yang sudah terhubung, email cadangan, pertanyaan keamanan, atau file GUID yang pernah disimpan. Tidak semua tipe mendukung keempatnya, dan pilihannya harus sudah diatur sebelum kata sandinya lupa.",
          "Merek lain punya menu yang mirip dengan nama berbeda. Lihat buku panduan sesuai tipe yang tertulis di label.",
          "Kalau tidak ada satu pun yang tersedia, hubungi dukungan resmi merek atau penjualnya. Siapkan foto label perangkat dan bukti pembelian, karena mereka perlu memastikan Anda pemiliknya.",
        ],
        image: {
          src: "/images/ilustrasi-layar-pemantauan-cctv-kantor.webp",
          alt: "Ilustrasi layar pemantauan CCTV dengan lima gambar ruang kantor",
          width: 960,
          height: 561,
          caption: "Ilustrasi: selama layar masih menampilkan gambar, sistemnya sehat dan yang perlu dipulihkan hanya aksesnya.",
        },
      },
      {
        id: "hindari",
        title: "Yang sebaiknya dihindari",
        paragraphs: [
          "Jangan memakai program pembuka kata sandi dari internet. Banyak yang tidak bekerja, dan sebagian membawa program jahat ke komputer Anda.",
          "Jangan mencabut baterai kecil di papan DVR karena mengikuti video. Pada perangkat baru cara itu umumnya tidak menghapus kata sandi, tetapi bisa mengacaukan jam dan membatalkan garansi.",
          "Reset pabrik adalah pilihan terakhir. Pengaturan kamera, jadwal, dan jaringan akan hilang. Salin rekaman penting lebih dulu kalau masih bisa.",
        ],
        links: [
          {
            href: "/blog/cara-menyalin-rekaman-cctv/",
            label: "Menyalin rekaman CCTV",
          },
        ],
      },
      {
        id: "bukan-pemilik",
        title: "Kalau CCTV itu bukan milik Anda",
        paragraphs: [
          "Penyewa rumah, karyawan, atau pembeli rumah bekas perlu menghubungi pemilik sistemnya. Kami tidak membuka akses CCTV milik orang lain.",
          "Kalau rumah berikut CCTV-nya sudah Anda beli, minta serah terima akun secara tertulis dari pemilik lama. Setelah itu ganti semua kata sandinya.",
        ],
      },
      {
        id: "cegah",
        title: "Supaya tidak terulang",
        paragraphs: [
          "Setelah berhasil masuk, atur email cadangan dan pertanyaan keamanan hari itu juga. Kalau DVR menawarkan file pemulihan, simpan di flashdisk yang ditaruh terpisah.",
          "Tulis kata sandi di pengelola kata sandi atau di buku yang disimpan bersama surat rumah. Jangan menempelkannya di badan DVR.",
          "Buat akun kedua untuk anggota keluarga dengan akses terbatas, sehingga kata sandi utama tidak perlu dibagikan.",
        ],
        links: [
          {
            href: "/blog/cctv-diretas/",
            label: "Mencegah CCTV diretas",
          },
        ],
      },
      {
        id: "teknisi",
        title: "Kapan memanggil teknisi",
        paragraphs: [
          "Memulihkan akun aplikasi dan menjawab pertanyaan keamanan bisa Anda kerjakan sendiri. Anda tidak perlu jasa kami untuk itu.",
          "Panggil teknisi kalau DVR harus direset dan semua kamera perlu diatur ulang. Sebutkan merek, tipe, dan apakah Anda lupa password CCTV di DVR atau di aplikasi, supaya kunjungannya tidak sia-sia.",
        ],
        links: [
          {
            href: "/jasa-service-cctv/",
            label: "Jasa service CCTV",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Apakah rekaman hilang kalau password direset?",
        answer: "Pemulihan lewat jalur resmi umumnya tidak menghapus rekaman. Reset pabrik berbeda, karena pengaturannya hilang dan hard disk bisa diminta untuk diformat.",
      },
      {
        question: "Berapa password bawaan DVR?",
        answer: "Perangkat baru umumnya meminta Anda membuat kata sandi sendiri saat pertama dinyalakan, jadi tidak ada kata sandi bawaan yang bisa dicoba.",
      },
      {
        question: "Bisakah teknisi melihat password lama saya?",
        answer: "Tidak. Kata sandi lama tidak bisa dibaca kembali. Yang bisa dilakukan adalah menggantinya setelah kepemilikan dipastikan.",
      },
    ],
    sources: [
      {
        label: "Hikvision: cara memulihkan kata sandi perangkat (bahasa Inggris)",
        href: "https://www.hikvision.com/au-en/support/faq/how-to-reset-password",
      },
      {
        label: "Hikvision: file GUID dan pertanyaan keamanan (bahasa Inggris)",
        href: "https://www.hikvision.com/ca-en/support/how-to/faq/how-to-reset-password-using-the-guid-file-on-local-gui-or-by-ans",
      },
    ],
    relatedSlugs: [
      "cctv-diretas",
      "cara-melihat-cctv-dari-hp",
      "cara-menyalin-rekaman-cctv",
    ],
  },
  {
    slug: "komponen-cctv",
    title: "Komponen CCTV dan Fungsinya, dari Kamera ke HP",
    summary: "Komponen CCTV terdiri dari kamera, DVR, hard disk, kabel, power supply, dan konektor. Kenali fungsi masing-masing supaya penawaran harga mudah diperiksa.",
    category: "Persiapan pasang",
    status: "published",
    keyword: "komponen cctv",
    breadcrumbLabel: "Komponen CCTV",
    date: "2026-12-31",
    image: {
      src: "/images/ilustrasi-perangkat-cctv-lengkap-dengan-hard-disk.webp",
      alt: "Ilustrasi delapan kamera, DVR, hard disk, kabel, adaptor, dan konektor CCTV",
      width: 960,
      height: 480,
      caption: "Ilustrasi perangkat dalam satu sistem CCTV. Bentuk dan jumlahnya bergantung pada paket.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "singkat",
        title: "Enam bagian utama",
        paragraphs: [
          "Komponen CCTV yang harus ada dalam sistem kabel adalah kamera, DVR, hard disk, kabel, power supply, dan konektor. Kalau satu saja tidak disebut di penawaran, tanyakan. Anda mungkin harus membelinya lagi nanti.",
          "Monitor, UPS, dan router adalah pelengkap. Sistem tetap merekam tanpa monitor dan tanpa internet.",
        ],
      },
      {
        id: "kamera",
        title: "Kamera",
        paragraphs: [
          "Kamera menangkap gambar dan mengirimkannya ke perekam. Yang perlu diperiksa adalah resolusi, kemampuan malam, dan ketahanan air untuk titik di luar ruangan.",
          "Bentuknya mengikuti tempat. Dome biasa dipakai di plafon, bullet di dinding luar. Di paket kami, pembagian kamera dalam dan luar ruangan disesuaikan dengan titik Anda.",
        ],
        links: [
          {
            href: "/blog/jenis-kamera-cctv/",
            label: "Jenis kamera CCTV",
          },
        ],
      },
      {
        id: "dvr",
        title: "DVR dan hard disk",
        paragraphs: [
          "DVR menerima gambar dari semua kamera, menyimpannya, dan mengirimkannya ke HP. Jumlah channel menentukan batas kamera. DVR 4 channel hanya bisa menerima empat kamera, jadi hitung kemungkinan penambahan sejak awal.",
          "Hard disk adalah tempat rekamannya. DVR dijual dengan atau tanpa hard disk, dan inilah yang paling sering terlewat saat membandingkan harga. Tanpa hard disk, Anda hanya bisa melihat gambar langsung.",
        ],
        image: {
          src: "/images/ilustrasi-kamera-dan-perekam-dengan-konektor-kabel.webp",
          alt: "Ilustrasi kamera luar ruangan di atas perekam dengan konektor bulat dan kabel kuning",
          width: 800,
          height: 621,
          caption: "Ilustrasi: konektor bulat yang diputar menghubungkan kabel kamera ke perekam analog.",
        },
        links: [
          {
            href: "/ganti-hard-disk-cctv/",
            label: "Ganti hard disk CCTV",
          },
          {
            href: "/blog/perbedaan-dvr-dan-nvr/",
            label: "Beda DVR dan NVR",
          },
        ],
      },
      {
        id: "kabel",
        title: "Kabel dan konektor",
        paragraphs: [
          "Kabel coaxial membawa gambar dari kamera ke DVR. Di paket kami, kabelnya sudah digabung dengan jalur listrik. Setiap paket punya jatah panjang, dan kelebihannya dihitung per meter.",
          "Konektor BNC mengunci kabel gambar, sedangkan konektor DC menyambungkan listrik. Harganya kecil, tetapi konektor yang longgar adalah penyebab umum gambar hilang.",
        ],
        links: [
          {
            href: "/blog/kabel-cctv-coaxial-vs-utp/",
            label: "Kabel coaxial dan UTP",
          },
        ],
      },
      {
        id: "daya",
        title: "Power supply",
        paragraphs: [
          "Power supply mengubah listrik rumah menjadi tegangan rendah untuk kamera. Satu unit bisa melayani beberapa kamera, sesuai jumlah port dan kekuatan arusnya.",
          "Jangan menambah kamera ke power supply yang sudah penuh. Gejalanya sering muncul pada malam hari, ketika lampu inframerah menyala dan gambar mulai berkedip.",
        ],
      },
      {
        id: "pelengkap",
        title: "Pelengkap yang boleh menyusul",
        paragraphs: [
          "Monitor berguna kalau ada orang yang menatapnya, misalnya petugas jaga. Televisi lama dengan lubang HDMI juga bisa dipakai. Router dibutuhkan untuk pemantauan dari HP.",
          "UPS menjaga sistem saat listrik padam. Pipa dan kanal kabel melindungi jalur di luar. Pelengkap ini boleh dibeli belakangan, tetapi tempatnya sebaiknya direncanakan sekarang.",
        ],
        links: [
          {
            href: "/blog/ups-untuk-cctv/",
            label: "UPS untuk CCTV",
          },
          {
            href: "/blog/kabel-cctv-rapi/",
            label: "Kabel CCTV rapi",
          },
        ],
      },
      {
        id: "alur",
        title: "Bagaimana semuanya bekerja bersama",
        paragraphs: [
          "Power supply memberi listrik ke kamera. Kamera mengirim gambar lewat kabel ke DVR. DVR menulisnya ke hard disk, dan ketika Anda membuka aplikasi, DVR mengirim salinannya lewat router ke HP.",
          "Mengetahui urutan ini membantu saat ada gangguan. Gambar hilang di satu kamera berarti periksa kamera dan kabelnya. Semua kamera hilang berarti periksa power supply. Gambar normal di monitor tetapi tidak muncul di HP berarti periksa internetnya.",
        ],
      },
      {
        id: "periksa",
        title: "Memeriksa penawaran harga",
        paragraphs: [
          "Tulis enam bagian utama di kertas, lalu cocokkan satu per satu dengan penawaran. Catat merek dan tipe kamera, jumlah channel DVR, kapasitas hard disk, dan panjang kabel. Pastikan pemasangan serta pengaturan HP ikut disebut.",
          "Penawaran yang lebih murah sering berbeda di hard disk atau panjang kabelnya. Setelah isinya disamakan, barulah harganya bisa dibandingkan.",
        ],
        links: [
          {
            href: "/paket-cctv/",
            label: "Isi paket kami",
          },
          {
            href: "/harga-pasang-cctv/",
            label: "Harga pasang CCTV",
          },
        ],
      },
      {
        id: "tidak-perlu",
        title: "Kapan tidak perlu semuanya",
        paragraphs: [
          "Kamera WiFi menggabungkan kamera, penyimpanan, dan pengirim gambar dalam satu badan. Untuk satu titik di dalam rumah, itu sudah cukup dan Anda tidak perlu jasa kami.",
          "Kalau sebagian komponen CCTV lama Anda masih sehat, jangan membeli paket lengkap. Kabel dan hard disk yang baik sering masih bisa dipakai. Kirim foto label dan bagian belakang DVR untuk diperiksa.",
        ],
        links: [
          {
            href: "/tambah-kamera-cctv/",
            label: "Menambah kamera ke sistem lama",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Apa saja komponen CCTV yang wajib ada?",
        answer: "Kamera, DVR, hard disk, kabel, power supply, dan konektor. Monitor dan internet hanya pelengkap.",
      },
      {
        question: "Apakah CCTV bisa tanpa DVR?",
        answer: "Bisa, kalau memakai kamera WiFi dengan kartu memori. Kamera analog membutuhkan DVR untuk merekam.",
      },
      {
        question: "Apakah monitor wajib dibeli?",
        answer: "Tidak. Gambar bisa dibuka dari HP, dan DVR bisa disambungkan ke televisi saat diperlukan.",
      },
    ],
    sources: [
      {
        label: "TP-Link: memilih NVR atau DVR (bahasa Inggris)",
        href: "https://www.tp-link.com/ph/blog/2662/",
      },
      {
        label: "Swann: menyambungkan kamera ke DVR (bahasa Inggris)",
        href: "https://support.swann.com/hc/en-us/articles/4747192693145",
      },
    ],
    relatedSlugs: [
      "jenis-kamera-cctv",
      "perbedaan-dvr-dan-nvr",
      "cara-memilih-jasa-pasang-cctv",
    ],
  },
  {
    slug: "cctv-saat-mudik",
    title: "CCTV saat Mudik: Yang Dicek sebelum Berangkat",
    summary: "CCTV saat mudik hanya berguna kalau DVR, internet, dan listriknya tetap menyala. Simak daftar cek sebelum berangkat dan langkah saat ada notifikasi.",
    category: "Pemakaian",
    status: "published",
    keyword: "cctv saat mudik",
    breadcrumbLabel: "Mudik",
    date: "2026-12-31",
    image: {
      src: "/images/monitor-cctv-empat-sudut-jalan-depan-rumah.webp",
      alt: "Monitor CCTV dengan empat gambar jalan dan pagar rumah pada siang hari",
      width: 800,
      height: 449,
      caption: "Empat sudut di depan rumah dalam satu layar. Contoh dari pekerjaan kami.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "singkat",
        title: "Jangan matikan listrik dari MCB utama",
        paragraphs: [
          "CCTV saat mudik berhenti bekerja kalau listrik rumah dimatikan semuanya. Matikan dan cabut alat yang tidak dipakai, tetapi biarkan jalur untuk DVR, power supply kamera, dan router tetap menyala.",
          "Kalau ketiganya satu jalur dengan alat lain, cabut stekernya satu per satu, bukan MCB-nya. Lepas regulator gas, tutup keran air, dan pastikan kompor mati.",
        ],
      },
      {
        id: "seminggu",
        title: "Seminggu sebelum berangkat",
        paragraphs: [
          "Buka setiap kamera di HP dengan data seluler, bukan WiFi rumah. Cara ini membuktikan bahwa pemantauan dari jauh benar-benar berjalan.",
          "Lalu putar ulang rekaman kemarin dan tiga hari lalu. Gambar langsung yang bagus tidak berarti rekamannya tersimpan. Periksa juga jam dan tanggalnya.",
          "Kerjakan seminggu sebelumnya, karena teknisi dan toko biasanya sulit ditemui menjelang libur panjang.",
        ],
        links: [
          {
            href: "/blog/cctv-tidak-merekam/",
            label: "Kalau CCTV tidak merekam",
          },
        ],
      },
      {
        id: "kamera",
        title: "Kamera mana yang paling penting",
        paragraphs: [
          "Dahulukan pagar, pintu depan, dan pintu belakang. Tambahkan satu kamera di dalam yang menghadap ruang tengah. Kalau ada yang berhasil masuk, kamera itu memberi gambar dari jarak dekat.",
          "Bersihkan lensa dan pangkas ranting di depannya. Selama Anda pergi, tidak ada orang yang akan mengerjakannya.",
        ],
        image: {
          src: "/images/monitor-cctv-carport-tangga-dan-ruang-keluarga.webp",
          alt: "Monitor CCTV dengan gambar carport, tangga, dapur, dan ruang keluarga sebuah rumah",
          width: 960,
          height: 399,
          caption: "Carport, tangga, dan ruang dalam terlihat di kanal terpisah. Contoh dari pekerjaan kami, orang diburamkan.",
        },
      },
      {
        id: "notifikasi",
        title: "Atur notifikasi supaya tidak diabaikan",
        paragraphs: [
          "Nyalakan deteksi gerak hanya untuk kamera di dalam pagar. Kalau jalan umum ikut terdeteksi, HP akan berbunyi sepanjang perjalanan dan akhirnya Anda matikan.",
          "Bagikan akses ke satu orang lagi yang dipercaya, sebab Anda mungkin sedang menyetir atau tidak mendapat sinyal.",
        ],
        links: [
          {
            href: "/blog/deteksi-gerak-cctv/",
            label: "Mengatur deteksi gerak",
          },
        ],
      },
      {
        id: "dvr",
        title: "Amankan DVR dan ruang penyimpanannya",
        paragraphs: [
          "Pindahkan DVR dari ruang tamu ke kamar yang terkunci kalau memungkinkan. Kalau perekamnya dibawa pergi, semua rekaman selama Anda mudik ikut hilang.",
          "Periksa rekaman paling lama yang masih tersimpan. Kalau rentangnya lebih pendek daripada lama perjalanan Anda, unduh kejadian penting pada hari yang sama, jangan menunggu sampai pulang.",
        ],
        links: [
          {
            href: "/blog/tempat-dvr-cctv/",
            label: "Tempat DVR yang aman",
          },
        ],
      },
      {
        id: "orang",
        title: "Kamera butuh orang yang bisa datang",
        paragraphs: [
          "Simpan nomor tetangga, ketua RT, petugas keamanan, dan kantor polisi terdekat. Beri tahu mereka tanggal Anda pergi dan pulang. Titipkan satu kunci kepada orang yang benar-benar dipercaya.",
          "Jangan mengumumkan kepergian di media sosial selama rumah kosong. Nyalakan lampu teras dengan sakelar waktu atau sensor cahaya, karena lampu yang menyala siang malam justru menunjukkan rumah sedang ditinggal.",
        ],
      },
      {
        id: "kejadian",
        title: "Kalau ada notifikasi",
        paragraphs: [
          "Lihat gambarnya dulu. Kucing, hujan, atau kurir adalah penyebab yang paling umum. Kalau ada orang asing di dalam pagar, telepon petugas keamanan atau tetangga, lalu polisi.",
          "Jangan meminta tetangga menghadapi orang itu sendirian. Unduh rekamannya sesegera mungkin dan catat jamnya. Jangan menyebarkan wajah orang di grup sebelum kejadiannya jelas.",
        ],
        links: [
          {
            href: "/blog/cara-menyalin-rekaman-cctv/",
            label: "Menyalin rekaman sebagai bukti",
          },
        ],
      },
      {
        id: "offline",
        title: "Kalau kamera offline di tengah perjalanan",
        paragraphs: [
          "Penyebab yang paling sering adalah listrik padam atau internet terputus. Tunggu sebentar, lalu tanyakan ke tetangga apakah listrik di sekitar rumah menyala.",
          "Kalau hanya internetnya yang putus, DVR tetap merekam ke hard disk. Rekamannya bisa dibuka setelah Anda pulang. Minta orang yang memegang kunci menyalakan ulang router kalau perlu.",
        ],
        links: [
          {
            href: "/blog/cctv-tanpa-internet/",
            label: "CCTV tanpa internet",
          },
        ],
      },
      {
        id: "belum-punya",
        title: "Kalau belum punya CCTV",
        paragraphs: [
          "Jangan memasang sistem lengkap sehari sebelum berangkat. Anda belum sempat mengujinya dan belum hafal aplikasinya. Untuk keadaan mendesak, satu kamera WiFi yang menghadap pintu depan sudah menolong, dan Anda tidak perlu jasa kami.",
          "Kalau ingin sistem yang lebih lengkap untuk CCTV saat mudik berikutnya, atur survei beberapa minggu sebelumnya.",
        ],
        links: [
          {
            href: "/survei-lokasi-gratis/",
            label: "Survei lokasi gratis",
          },
          {
            href: "/pasang-cctv-rumah/",
            label: "Pasang CCTV rumah",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Apakah CCTV aman ditinggal menyala saat mudik?",
        answer: "Perangkat yang sehat memang dirancang menyala terus. Pastikan ada aliran udara, kabelnya tidak panas, dan stopkontaknya tidak bertumpuk.",
      },
      {
        question: "Apakah CCTV tetap merekam kalau WiFi mati?",
        answer: "DVR tetap merekam ke hard disk. Yang hilang hanya pemantauan dan notifikasi di HP.",
      },
      {
        question: "Perlukah lampu rumah dinyalakan terus?",
        answer: "Lebih baik memakai sakelar waktu. Lampu yang menyala pada siang hari menunjukkan rumah sedang kosong.",
      },
    ],
    sources: [
      {
        label: "Universitas Airlangga: meninggalkan rumah saat mudik",
        href: "https://unair.ac.id/pakar-unair-bagikan-tips-meninggalkan-rumah-saat-mudik-dengan-tenang/",
      },
      {
        label: "Medcom: mengamankan rumah saat liburan",
        href: "https://www.medcom.id/properti/tips-properti/GNl1rWmb-liburan-berhari-hari-jangan-sampai-rumah-kemalingan-ini-10-langkah-mengamankannya",
      },
    ],
    relatedSlugs: [
      "deteksi-gerak-cctv",
      "cctv-tidak-merekam",
      "cara-melihat-cctv-dari-hp",
    ],
  },
  {
    slug: "cctv-banyak-cabang",
    title: "CCTV Banyak Cabang: Pantau dari Satu HP",
    summary: "CCTV banyak cabang bisa dipantau dari satu aplikasi tanpa menyambungkan kabel antarlokasi. Simak cara menata akun, nama kamera, akses, dan pengecekannya.",
    category: "Pemakaian",
    status: "published",
    keyword: "cctv banyak cabang",
    breadcrumbLabel: "Banyak cabang",
    date: "2026-12-31",
    image: {
      src: "/images/monitor-cctv-puluhan-sudut-tempat-usaha.webp",
      alt: "Monitor CCTV dengan belasan gambar tempat usaha: rak, meja, dan ruang kerja",
      width: 960,
      height: 440,
      caption: "Satu tempat usaha saja bisa punya belasan sudut. Tanpa penamaan, beberapa cabang cepat membingungkan. Contoh dari pekerjaan kami, orang diburamkan.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "singkat",
        title: "Setiap cabang berdiri sendiri",
        paragraphs: [
          "CCTV banyak cabang tidak perlu kabel antarlokasi. Setiap cabang punya kamera, DVR, dan internetnya sendiri. Semua DVR lalu didaftarkan ke satu akun, sehingga muncul berjajar di satu aplikasi.",
          "Keuntungannya, gangguan di satu cabang tidak memengaruhi yang lain. Rekaman juga tetap tersimpan di lokasi walaupun internetnya putus.",
        ],
      },
      {
        id: "merek",
        title: "Samakan merek perekamnya",
        paragraphs: [
          "Aplikasi biasanya hanya membaca perangkat dari merek atau keluarga merek yang sama. Kalau cabang pertama memakai satu merek dan cabang kedua merek lain, Anda akan membuka dua aplikasi.",
          "Itu bukan alasan untuk mengganti sistem yang masih sehat. Samakan mereknya saat membuka cabang baru atau ketika DVR lama memang sudah waktunya diganti.",
        ],
        links: [
          {
            href: "/blog/hilook-vs-hikvision/",
            label: "HiLook dan Hikvision",
          },
        ],
      },
      {
        id: "akun",
        title: "Satu akun pemilik, akses terbatas untuk yang lain",
        paragraphs: [
          "Daftarkan semua DVR ke akun milik pemilik usaha, dengan nomor dan email yang tidak akan berganti. Jangan memakai akun kepala cabang, karena aksesnya ikut pergi ketika ia keluar.",
          "Bagikan hanya cabang yang relevan ke setiap kepala cabang. Tentukan apakah mereka boleh memutar ulang rekaman atau cukup melihat gambar langsung. Periksa daftar aksesnya setiap ada pergantian karyawan.",
        ],
        links: [
          {
            href: "/blog/cctv-diretas/",
            label: "Mengatur akses dan kata sandi",
          },
        ],
      },
      {
        id: "nama",
        title: "Beri nama yang bisa dibaca cepat",
        paragraphs: [
          "Camera 01 tidak berarti apa pun kalau ada lima cabang. Pakai pola yang sama di semua tempat, misalnya nama cabang lalu titiknya: Bekasi Kasir, Bekasi Pintu, Depok Kasir, Depok Pintu.",
          "Susun urutannya juga. Kalau kanal pertama selalu kasir dan kanal kedua selalu pintu, Anda langsung tahu gambar mana yang harus dibuka tanpa membaca tulisannya.",
        ],
        image: {
          src: "/images/layar-cctv-dua-puluh-empat-gambar-berwarna.webp",
          alt: "Layar CCTV dengan dua puluh empat gambar ruangan berwarna dari berbagai sudut",
          width: 960,
          height: 380,
          caption: "Dua puluh empat gambar dalam satu layar sulit diawasi tanpa nama dan urutan yang tetap. Contoh dari pekerjaan kami, orang diburamkan.",
        },
      },
      {
        id: "titik",
        title: "Titik yang sama di setiap cabang",
        paragraphs: [
          "Tentukan tiga atau empat titik wajib: kasir, pintu masuk, ruang stok, dan pintu belakang. Sudutnya dibuat semirip mungkin, supaya cara kerja antar cabang mudah dibandingkan.",
          "Titik tambahan boleh berbeda menurut bangunannya. Cabang di ruko dua lantai butuh tangga, sedangkan cabang di pinggir jalan butuh halaman.",
        ],
        links: [
          {
            href: "/pasang-cctv-toko/",
            label: "Pasang CCTV toko",
          },
          {
            href: "/pasang-cctv-restoran-cafe/",
            label: "Pasang CCTV restoran dan kafe",
          },
        ],
      },
      {
        id: "internet",
        title: "Internet di setiap lokasi",
        paragraphs: [
          "Yang menentukan kelancaran adalah kecepatan unggah di cabang, bukan kecepatan internet di rumah Anda. Saat membuka banyak kamera sekaligus, pilih kualitas rendah untuk tampilan awal, lalu perbesar satu kamera yang diperlukan.",
          "Pisahkan jaringan CCTV dari WiFi tamu kalau routernya mendukung. Pelanggan tidak perlu berada di jaringan yang sama dengan DVR.",
        ],
        links: [
          {
            href: "/cctv-untuk-banyak-outlet/",
            label: "CCTV untuk banyak outlet tanpa internet",
          },
        ],
      },
      {
        id: "rutin",
        title: "Pengecekan sepuluh menit setiap minggu",
        paragraphs: [
          "Pilih satu hari tetap. Buka setiap cabang, pastikan semua kamera muncul, lalu putar satu potongan rekaman dari hari sebelumnya. Catat kamera yang gelap, bergeser, atau kosong.",
          "Tanpa kebiasaan ini, kerusakan baru ketahuan saat rekamannya dibutuhkan. Tunjuk satu orang yang bertanggung jawab melaporkan gangguan di setiap cabang.",
        ],
        links: [
          {
            href: "/blog/cara-merawat-cctv/",
            label: "Cara merawat CCTV",
          },
        ],
      },
      {
        id: "kejadian",
        title: "Kalau ada kejadian di salah satu cabang",
        paragraphs: [
          "Sepakati urutannya sebelum terjadi: siapa yang menelepon cabang, siapa yang menyalin rekaman, dan siapa yang menghubungi polisi. Pemilik yang sedang di luar kota tidak bisa mengerjakan semuanya dari HP.",
          "Catat nama cabang, nomor kanal, tanggal, dan jam. Empat keterangan itu cukup untuk menemukan rekaman yang tepat.",
        ],
      },
      {
        id: "mulai",
        title: "Mulai dari mana, dan kapan tidak perlu",
        paragraphs: [
          "Rapikan satu cabang dulu sampai penamaan, akses, dan titiknya pas. Setelah itu tiru di cabang berikutnya. Kirim alamat dan jumlah titik setiap cabang di Jabodetabek kalau ingin disurvei sekaligus.",
          "Kalau semua cabang sudah punya DVR dari merek yang sama, Anda tidak perlu jasa kami. Tambahkan saja setiap perangkat ke satu akun, dan CCTV banyak cabang sudah bisa dibuka dari satu HP.",
        ],
        links: [
          {
            href: "/survei-lokasi-gratis/",
            label: "Survei lokasi gratis",
          },
          {
            href: "/area/",
            label: "Area layanan",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Bisakah beberapa CCTV dilihat di satu HP?",
        answer: "Bisa, selama setiap lokasi punya internet dan perangkatnya didaftarkan ke akun yang sama di aplikasi yang sesuai.",
      },
      {
        question: "Apakah merek CCTV setiap cabang harus sama?",
        answer: "Tidak wajib, tetapi lebih praktis. Merek yang berbeda biasanya membutuhkan aplikasi yang berbeda.",
      },
      {
        question: "Apa yang terjadi kalau internet cabang mati?",
        answer: "Cabang itu tampil offline di HP. DVR di lokasi tetap merekam selama listriknya menyala.",
      },
    ],
    sources: [
      {
        label: "Hikvision: aplikasi Hik-Connect (bahasa Inggris)",
        href: "https://www.hikvision.com/ca-en/products/software/hik-connect",
      },
      {
        label: "NCSC: memakai kamera pintar dengan aman (bahasa Inggris)",
        href: "https://www.ncsc.gov.uk/pdfs/guidance/smart-security-cameras-using-them-safely-in-your-home.pdf",
      },
    ],
    relatedSlugs: [
      "cara-melihat-cctv-dari-hp",
      "cctv-diretas",
      "hilook-vs-hikvision",
    ],
  },
  {
    slug: "cctv-analog-dan-ip",
    title: "CCTV Analog dan IP Camera: Bedanya Apa?",
    summary: "CCTV analog dan IP dibedakan oleh cara mengirim gambar: coaxial ke DVR atau kabel jaringan ke NVR. Simak beda daya, jarak, biaya, dan mana yang cocok.",
    category: "Memilih kamera",
    status: "published",
    keyword: "cctv analog",
    breadcrumbLabel: "Analog dan IP",
    date: "2026-12-31",
    image: {
      src: "/images/monitor-cctv-empat-kamera-sinyal-analog-hd.webp",
      alt: "Monitor CCTV dengan empat gambar rumah: jalan, taman, carport, dan garasi",
      width: 960,
      height: 524,
      caption: "Tulisan 1080P-TVI di pojok gambar menandakan kamera analog HD. Contoh dari pekerjaan kami, orang dan kendaraan di jalan diburamkan.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "singkat",
        title: "Jawaban singkat",
        paragraphs: [
          "CCTV analog dan IP sama-sama bisa menghasilkan gambar HD. Bedanya ada di jalurnya. Kamera analog mengirim sinyal lewat kabel coaxial ke DVR. Kamera IP mengirim data lewat kabel jaringan ke NVR.",
          "Untuk rumah dan toko dengan 2 sampai 16 kamera, analog biasanya sudah cukup dan lebih sederhana. IP lebih masuk akal untuk gedung yang sudah punya jaringan, resolusi yang sangat tinggi, atau sistem yang akan terus bertambah.",
        ],
      },
      {
        id: "gambar",
        title: "Analog sekarang bukan analog dulu",
        paragraphs: [
          "Banyak orang mengira analog berarti gambar kabur seperti televisi lama. Itu berlaku untuk kamera generasi lama. Kamera analog HD sekarang tersedia dalam 2MP dan 5MP, dan hasilnya jauh lebih jelas.",
          "IP tetap unggul di resolusi tertinggi dan fitur analisis gambar. Kalau Anda tidak membutuhkan keduanya, selisih kualitasnya sulit dirasakan pada layar HP.",
        ],
        links: [
          {
            href: "/blog/perbedaan-cctv-2mp-dan-5mp/",
            label: "Memilih 2MP atau 5MP",
          },
        ],
      },
      {
        id: "kabel",
        title: "Kabel dan listriknya",
        paragraphs: [
          "Kamera analog memakai coaxial. Pada kabel yang sudah digabung dengan jalur daya, gambar dan listrik ditarik bersamaan, lalu dipisah di ujungnya. Listriknya datang dari power supply di dekat DVR.",
          "Kamera IP bisa mendapat listrik dan data dari satu kabel jaringan kalau memakai PoE. Pemasangannya rapi, tetapi butuh switch atau NVR yang mendukung PoE. Satu tarikan kabel jaringan umumnya dibatasi sekitar 100 meter sebelum perlu alat tambahan.",
        ],
        image: {
          src: "/images/ilustrasi-kabel-jaringan-biru-di-perekam-nvr.webp",
          alt: "Ilustrasi kabel jaringan biru tertancap di perekam dengan catatan bertuliskan IP",
          width: 800,
          height: 560,
          caption: "Ilustrasi: kamera IP masuk ke perekam lewat kabel jaringan, bukan coaxial.",
        },
        links: [
          {
            href: "/blog/kabel-cctv-coaxial-vs-utp/",
            label: "Kabel coaxial dan UTP",
          },
        ],
      },
      {
        id: "jaringan",
        title: "Pengaruhnya ke jaringan di rumah",
        paragraphs: [
          "Kamera analog tidak punya alamat di jaringan. Hanya DVR yang tersambung ke router, jadi kamera tidak membebani WiFi rumah.",
          "Kamera IP ikut berada di jaringan. Kalau semuanya dicampur dengan komputer kantor tanpa pengaturan, lalu lintasnya bertambah dan ada lebih banyak perangkat yang harus diamankan. Teknisi jaringan biasanya memisahkannya.",
          "Keduanya tetap merekam tanpa internet. Internet hanya dibutuhkan untuk melihat dari luar.",
        ],
        links: [
          {
            href: "/blog/cctv-diretas/",
            label: "Mengamankan CCTV dari peretas",
          },
        ],
      },
      {
        id: "biaya",
        title: "Biaya awal dan biaya pindah",
        paragraphs: [
          "Selisih harga tidak hanya datang dari kameranya. Pada IP, hitung juga switch, NVR, dan pengaturan jaringannya. Pada analog, hitung kabel dan power supply.",
          "Yang sering terlewat adalah biaya pindah. Mengganti sistem analog ke IP umumnya berarti mengganti kamera, perekam, dan kabelnya. Karena itu, kalau coaxial di rumah masih bagus, mengganti kamera dan DVR saja jauh lebih ringan.",
        ],
        links: [
          {
            href: "/paket-cctv/loewix-ip-4mp/",
            label: "Paket IP camera Loewix 4MP",
          },
          {
            href: "/upgrade-cctv-lama/",
            label: "Upgrade CCTV lama",
          },
          {
            href: "/harga-pasang-cctv/",
            label: "Harga paket kamera analog",
          },
        ],
      },
      {
        id: "kenali",
        title: "Cara mengenali sistem yang sudah ada",
        paragraphs: [
          "Lihat bagian belakang perekam. Deretan konektor bulat yang diputar berarti analog. Deretan lubang seperti kabel internet berarti IP. Kalau hanya ada satu lubang jaringan di antara banyak konektor bulat, lubang itu untuk router.",
          "Cek juga tulisan di sudut layar. TVI, AHD, atau CVI adalah nama format analog HD. Foto bagian belakang dan label tipenya sebelum bertanya ke teknisi, karena jawabannya hampir selalu ada di sana.",
        ],
      },
      {
        id: "campur",
        title: "Bolehkah dicampur?",
        paragraphs: [
          "Sebagian perekam menerima kamera analog sekaligus beberapa kamera IP. Jumlah kanal IP dan resolusi maksimalnya berbeda di setiap model, jadi baca spesifikasinya sebelum membeli kamera tambahan.",
          "Kalau perekam Anda tidak mendukung, kamera IP tetap bisa berdiri sendiri dengan kartu memori. Kekurangannya, Anda harus membuka dua tempat saat mencari rekaman.",
        ],
        links: [
          {
            href: "/tambah-kamera-cctv/",
            label: "Menambah kamera ke DVR lama",
          },
        ],
      },
      {
        id: "pilih",
        title: "Mana yang cocok untuk Anda",
        paragraphs: [
          "Pilih analog kalau kameranya untuk rumah, ruko, atau toko, kalau coaxial sudah tertanam, atau kalau Anda ingin sistem yang mudah diperbaiki. Kami memasang keduanya, analog dengan DVR dan IP camera dengan NVR.",
          "Pertimbangkan IP kalau bangunannya besar, jaraknya jauh antargedung, atau Anda punya petugas jaringan sendiri. Untuk kebutuhan seperti itu, bicarakan dulu saat survei, karena penawarannya tidak bisa disamakan dengan paket.",
          "Kalau yang dibutuhkan hanya satu kamera di dalam ruangan, Anda tidak perlu memilih CCTV analog dan IP dengan perekam. Satu kamera WiFi sudah cukup, dan Anda tidak perlu jasa kami.",
        ],
        links: [
          {
            href: "/paket-cctv/",
            label: "Paket CCTV analog",
          },
          {
            href: "/survei-lokasi-gratis/",
            label: "Survei lokasi gratis",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Apakah CCTV analog masih layak dibeli?",
        answer: "Masih, terutama untuk rumah dan toko. Kamera analog HD tersedia dalam 2MP dan 5MP, dan perawatannya sederhana.",
      },
      {
        question: "Apakah kamera IP harus memakai internet?",
        answer: "Tidak. Kamera IP butuh jaringan lokal ke NVR. Internet hanya diperlukan untuk memantau dari luar.",
      },
      {
        question: "Bisakah kamera IP disambungkan ke DVR?",
        answer: "Hanya kalau DVR-nya mendukung kanal IP. Periksa spesifikasi model Anda, termasuk batas jumlah dan resolusinya.",
      },
    ],
    sources: [
      {
        label: "TP-Link: memilih NVR atau DVR (bahasa Inggris)",
        href: "https://www.tp-link.com/ph/blog/2662/",
      },
      {
        label: "CCTV Camera World: kamera IP dan analog (bahasa Inggris)",
        href: "https://www.cctvcameraworld.com/guides/ip-vs-analog-cameras/",
      },
    ],
    relatedSlugs: [
      "perbedaan-dvr-dan-nvr",
      "kabel-cctv-coaxial-vs-utp",
      "jenis-kamera-cctv",
    ],
  },
  {
    slug: "cctv-diretas",
    title: "CCTV Diretas: Tanda dan Cara Mencegahnya",
    summary: "CCTV diretas umumnya karena kata sandi bawaan tidak pernah diganti. Kenali tandanya, amankan DVR dan aplikasinya, lalu simak langkah saat sudah terjadi.",
    category: "Pemakaian",
    status: "published",
    keyword: "cctv diretas",
    breadcrumbLabel: "CCTV diretas",
    date: "2026-12-31",
    image: {
      src: "/images/ilustrasi-menyiapkan-kamera-wifi-baru.webp",
      alt: "Ilustrasi dua tangan menyiapkan kamera WiFi baru di atas meja",
      width: 800,
      height: 508,
      caption: "Ilustrasi penyiapan kamera WiFi. Mengganti kata sandi sebaiknya dilakukan pada saat ini juga.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "singkat",
        title: "Pintu masuk yang paling umum",
        paragraphs: [
          "CCTV diretas paling sering bukan karena serangan yang rumit. Orang asing masuk memakai kata sandi bawaan pabrik, yang mudah ditebak atau bisa dicari di internet. Kata sandi yang sama dengan akun lain juga berisiko, karena kebocoran di satu tempat membuka tempat lainnya. Badan keamanan siber Inggris, NCSC, menempatkan penggantian kata sandi bawaan di urutan pertama.",
          "Artinya, sebagian besar risikonya bisa Anda tutup sendiri. Tidak perlu alat tambahan, dan tidak perlu mengganti kamera.",
        ],
      },
      {
        id: "tanda",
        title: "Tanda yang perlu dicurigai",
        paragraphs: [
          "Kamera yang bisa berputar bergerak sendiri, padahal tidak ada yang mengendalikannya. Kata sandi lama tiba-tiba ditolak. Ada nama pengguna yang tidak Anda kenal di daftar akun, atau ada suara dari pengeras suara kamera.",
          "Satu tanda saja belum membuktikan apa pun. Kamera bisa berputar karena fitur pelacakan, dan kata sandi bisa diganti anggota keluarga. Tanyakan dulu ke orang rumah sebelum menyimpulkan.",
        ],
      },
      {
        id: "cegah",
        title: "Mencegahnya dalam beberapa langkah",
        paragraphs: [
          "Ganti kata sandi DVR, kamera, dan akun aplikasi. Pakai yang panjang dan berbeda satu sama lain. Tiga kata acak yang mudah Anda ingat lebih baik daripada satu nama dengan tanggal lahir.",
          "Pasang pembaruan resmi dari menu perangkat atau aplikasinya. Kalau ada pilihan pembaruan otomatis, nyalakan. Aktifkan juga verifikasi dua langkah kalau aplikasinya menyediakan.",
          "Kalau Anda tidak pernah memantau dari luar rumah, matikan akses jarak jauhnya. Rekaman tetap berjalan, dan satu pintu masuk langsung tertutup.",
        ],
      },
      {
        id: "router",
        title: "Periksa juga routernya",
        paragraphs: [
          "Router adalah gerbang untuk semua perangkat di rumah. Ganti kata sandi halaman pengaturannya, bukan hanya kata sandi WiFi. Keduanya berbeda.",
          "Dulu DVR sering dibuka ke internet dengan port forwarding. Cara itu membuat DVR terlihat dari luar. Kalau pemantauan Anda sudah lewat aplikasi, tanyakan ke teknisi apakah port itu masih perlu dibuka. NCSC juga menyarankan mempertimbangkan untuk mematikan UPnP.",
          "Mematikan UPnP bisa mengganggu permainan daring atau perangkat lain di rumah. Catat pengaturan lamanya sebelum mengubah.",
        ],
      },
      {
        id: "akses",
        title: "Atur siapa yang memegang akses",
        paragraphs: [
          "Kebocoran tidak selalu datang dari peretas. Mantan karyawan, penghuni kos lama, atau HP yang dijual tanpa keluar dari akun bisa tetap melihat kamera Anda.",
          "Buat akun pemilik atas nama Anda sendiri, lalu bagikan akses terbatas ke orang lain. Buka daftar itu setiap beberapa bulan dan hapus yang sudah tidak perlu. Setelah pemasangan selesai, ganti kata sandi yang sempat diketahui teknisi, termasuk teknisi kami.",
        ],
        image: {
          src: "/images/ilustrasi-memeriksa-kamera-pagar-dari-hp.webp",
          alt: "Ilustrasi pria bertopi biru melihat gambar kamera di HP dekat pagar rumah",
          width: 800,
          height: 548,
          caption: "Ilustrasi pemantauan dari HP. Setiap HP yang pernah masuk ke akun perlu dicatat.",
        },
        links: [
          {
            href: "/blog/lupa-password-cctv/",
            label: "Kalau lupa password CCTV",
          },
          {
            href: "/blog/cara-melihat-cctv-dari-hp/",
            label: "Membagikan akses di aplikasi",
          },
        ],
      },
      {
        id: "terjadi",
        title: "Kalau sudah terjadi",
        paragraphs: [
          "Cabut kabel internet dari DVR. Perekaman tetap jalan di hard disk, tetapi orang luar tidak bisa masuk lagi. Untuk kamera WiFi, cabut listriknya.",
          "Foto layar yang menunjukkan akun asing atau riwayat masuk. Setelah itu ganti semua kata sandi dari HP yang Anda percaya, hapus akun yang tidak dikenal, dan pasang pembaruan.",
          "Kalau tidak bisa masuk sama sekali, perangkat perlu dikembalikan ke pengaturan awal. Salin dulu rekaman penting sebelum melakukannya. Kalau ada ancaman atau gambar pribadi yang tersebar, simpan buktinya dan lapor ke polisi.",
        ],
        links: [
          {
            href: "/blog/cara-menyalin-rekaman-cctv/",
            label: "Menyalin rekaman ke flashdisk",
          },
          {
            href: "/jasa-service-cctv/",
            label: "Jasa service CCTV",
          },
        ],
      },
      {
        id: "letak",
        title: "Letak kamera juga pengaman",
        paragraphs: [
          "Jangan memasang kamera di kamar tidur, kamar mandi, atau ruang ganti. Kalau suatu hari CCTV diretas, yang terlihat hanyalah carport dan ruang tamu.",
          "Anda tidak perlu jasa kami untuk mengganti kata sandi atau menghapus akun. Kerjakan malam ini, karena waktunya hanya beberapa menit.",
        ],
        links: [
          {
            href: "/blog/aturan-pasang-cctv/",
            label: "Aturan dan privasi CCTV",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Apakah CCTV rumah bisa diretas?",
        answer: "Bisa, terutama kalau memakai kata sandi bawaan dan tersambung ke internet. Risikonya turun banyak setelah kata sandi diganti dan perangkat diperbarui.",
      },
      {
        question: "Apakah CCTV tanpa internet aman dari peretas?",
        answer: "Tidak bisa dimasuki dari internet, tetapi orang yang memegang DVR tetap bisa membukanya. Simpan DVR di tempat terkunci.",
      },
      {
        question: "Seberapa sering kata sandi CCTV diganti?",
        answer: "Ganti saat pertama dipasang, setelah ada orang yang tidak lagi berhak, dan setiap kali Anda curiga kata sandinya diketahui orang lain.",
      },
    ],
    sources: [
      {
        label: "NCSC: memakai kamera pintar dengan aman (bahasa Inggris)",
        href: "https://www.ncsc.gov.uk/pdfs/guidance/smart-security-cameras-using-them-safely-in-your-home.pdf",
      },
      {
        label: "CISA: mengamankan kamera yang tersambung ke internet (bahasa Inggris)",
        href: "https://www.cisa.gov/news-events/alerts/2020/03/05/ncsc-releases-advisory-securing-internet-connected-cameras",
      },
    ],
    relatedSlugs: [
      "cara-melihat-cctv-dari-hp",
      "aturan-pasang-cctv",
      "cctv-tanpa-internet",
    ],
  },
  {
    slug: "deteksi-gerak-cctv",
    title: "Deteksi Gerak CCTV tanpa Alarm Palsu",
    summary: "Deteksi gerak CCTV sering berbunyi karena daun, lampu, dan serangga. Atur area dulu, baru sensitivitas dan jadwal, supaya notifikasi di HP berguna lagi.",
    category: "Pemakaian",
    status: "published",
    keyword: "deteksi gerak cctv",
    breadcrumbLabel: "Deteksi gerak",
    date: "2026-12-31",
    image: {
      src: "/images/rekaman-cctv-gerbang-parkir-siang-hari.webp",
      alt: "Rekaman CCTV gerbang parkir berlantai paving dengan pos dan kerucut lalu lintas oranye",
      width: 960,
      height: 514,
      caption: "Area yang sepi seperti ini mudah diatur: hampir setiap gerakan memang perlu diketahui. Contoh dari pekerjaan kami.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "cara-kerja",
        title: "Cara kerjanya",
        paragraphs: [
          "Deteksi gerak CCTV membandingkan gambar sekarang dengan gambar sesaat sebelumnya. Kalau cukup banyak titik berubah, sistem menganggap ada gerakan. Cara ini tidak tahu apakah yang bergerak itu orang, ranting, atau bayangan awan.",
          "Kamera dan perekam yang lebih baru bisa mengenali manusia atau kendaraan. Kalau perangkat Anda memilikinya, pakai pilihan itu untuk pintu dan carport. Hasilnya jauh lebih tenang.",
        ],
      },
      {
        id: "area",
        title: "Langkah 1: batasi areanya",
        paragraphs: [
          "Buka menu deteksi gerak, pilih satu kamera, lalu tandai hanya bagian yang penting. Untuk pagar, tandai jalur dari pagar ke pintu. Jangan ikutkan jalan umum, pohon, dan langit.",
          "Kerjakan ini sebelum menyentuh angka sensitivitas. Banyak orang langsung menurunkan sensitivitas, lalu kehilangan kejadian yang sebenarnya penting.",
          "Setelah areanya jadi, berjalanlah dari pagar ke pintu. Notifikasi harus muncul sebelum Anda sampai di pintu.",
        ],
      },
      {
        id: "sensitivitas",
        title: "Langkah 2: turunkan sensitivitas sedikit demi sedikit",
        paragraphs: [
          "Kalau alarm palsu masih sering, turunkan satu tingkat, lalu tunggu dua atau tiga hari. Ubah satu pengaturan setiap kali. Kalau dua hal diubah bersamaan, Anda tidak tahu mana yang berhasil.",
          "Uji lagi dengan berjalan kaki, naik motor, dan pada malam hari. Kalau salah satunya tidak terdeteksi, naikkan kembali.",
        ],
      },
      {
        id: "malam",
        title: "Kenapa malam lebih ramai",
        paragraphs: [
          "Pada malam hari, serangga mendekati lampu kamera dan terlihat besar di depan lensa. Sorot lampu mobil yang lewat juga mengubah seluruh gambar dalam sekejap. Sarang laba-laba yang bergoyang bisa memicu alarm semalaman.",
          "Bersihkan sekitar kamera, dan geser sudutnya kalau lampu jalan masuk langsung ke lensa. Hujan deras tetap akan memicu alarm, dan itu wajar.",
        ],
        image: {
          src: "/images/rekaman-cctv-tembok-bata-yang-dibangun-malam-hari.webp",
          alt: "Rekaman CCTV lokasi pembangunan dengan tembok bata ringan dan tumpukan material pada malam hari",
          width: 960,
          height: 513,
          caption: "Lokasi pembangunan yang sepi pada malam hari cocok memakai notifikasi gerakan. Contoh dari pekerjaan kami.",
        },
        links: [
          {
            href: "/blog/cctv-malam-hari/",
            label: "Kamera untuk malam hari",
          },
        ],
      },
      {
        id: "contoh",
        title: "Contoh pengaturan untuk tiga lokasi",
        paragraphs: [
          "Pagar rumah: tandai bagian dalam pagar saja, sehingga orang yang lewat di jalan tidak memicu apa pun. Pilih deteksi manusia kalau tersedia.",
          "Carport: tandai lantai di sekitar mobil dan motor, bukan jalan di depannya. Kucing yang lewat kadang tetap terdeteksi, dan itu tidak perlu dikejar sampai hilang sama sekali.",
          "Toko setelah tutup: tandai seluruh ruangan, karena seharusnya tidak ada gerakan. Matikan kipas dan singkirkan spanduk yang bisa bergoyang di depan kamera.",
        ],
      },
      {
        id: "jadwal",
        title: "Langkah 3: atur jadwalnya",
        paragraphs: [
          "Notifikasi tidak perlu aktif sepanjang hari. Untuk toko, nyalakan setelah tutup. Untuk rumah, nyalakan saat semua orang pergi atau tidur.",
          "Pilih juga kameranya. Kamera dapur atau ruang keluarga akan berbunyi setiap ada orang lewat. Cukup aktifkan pagar, carport, dan pintu belakang.",
        ],
        links: [
          {
            href: "/blog/cctv-saat-mudik/",
            label: "Mengatur CCTV saat mudik",
          },
        ],
      },
      {
        id: "rekam",
        title: "Merekam terus atau saat bergerak saja?",
        paragraphs: [
          "Perekaman saat bergerak menghemat hard disk, tetapi ada risikonya. Kalau gerakan tidak terdeteksi, tidak ada rekamannya sama sekali.",
          "Untuk pintu, kasir, dan carport, kami menyarankan perekaman terus-menerus. Deteksi gerak dipakai untuk memberi tanda, sehingga Anda bisa melompat ke bagian yang ada gerakannya saat mencari.",
        ],
        links: [
          {
            href: "/blog/cctv-tidak-merekam/",
            label: "Kalau CCTV tidak merekam",
          },
        ],
      },
      {
        id: "batas",
        title: "Batasnya, dan kapan tidak perlu",
        paragraphs: [
          "Notifikasi hanya berguna kalau ada yang menanggapi. Tentukan siapa yang melihatnya, dan siapa yang bisa datang ke lokasi. Kamera tidak menggantikan kunci, pagar, atau tetangga yang peduli.",
          "Kalau rumah hampir selalu ada orang, Anda boleh mematikan notifikasinya. Rekaman tetap berjalan dan HP lebih tenang.",
          "Anda juga tidak perlu memanggil teknisi untuk mengatur ini. Menu deteksi gerak CCTV bisa dibuka sendiri dari DVR atau aplikasi. Hubungi kami kalau menunya terkunci atau kamera perlu digeser.",
        ],
        links: [
          {
            href: "/jasa-service-cctv/",
            label: "Jasa service CCTV",
          },
          {
            href: "/blog/tinggi-pemasangan-cctv/",
            label: "Mengatur tinggi dan sudut kamera",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Kenapa CCTV sering mengirim notifikasi padahal tidak ada orang?",
        answer: "Biasanya karena daun, serangga, hujan, atau sorot lampu. Batasi areanya dulu, lalu turunkan sensitivitasnya sedikit demi sedikit.",
      },
      {
        question: "Berapa sensitivitas yang tepat?",
        answer: "Tidak ada satu angka untuk semua lokasi. Mulai dari nilai bawaan, uji dengan berjalan di depan kamera, lalu ubah satu tingkat setiap kali.",
      },
      {
        question: "Apakah notifikasi tetap masuk tanpa internet?",
        answer: "Tidak. DVR tetap merekam, tetapi pemberitahuan ke HP membutuhkan internet di lokasi kamera.",
      },
    ],
    sources: [
      {
        label: "eufy: mengurangi notifikasi palsu pada kamera (bahasa Inggris)",
        href: "https://www.eufy.com/au/blogs/security-camera/reduce-motion-camera-false-alerts",
      },
      {
        label: "Swann: memperbaiki deteksi gerak yang keliru (bahasa Inggris)",
        href: "https://support.swann.com/hc/en-us/articles/42582100749337",
      },
    ],
    relatedSlugs: [
      "cara-melihat-cctv-dari-hp",
      "cctv-tidak-merekam",
      "cctv-malam-hari",
    ],
  },
  {
    slug: "cctv-merekam-suara",
    title: "CCTV Merekam Suara: Cara Kerja dan Batasnya",
    summary: "CCTV merekam suara kalau kameranya punya mikrofon dan audio di perekam dinyalakan. Simak cara mengeceknya, beda audio 1 arah dan 2 arah, serta batasnya.",
    category: "Pemakaian",
    status: "published",
    keyword: "cctv merekam suara",
    breadcrumbLabel: "CCTV dan suara",
    date: "2026-12-31",
    image: {
      src: "/images/rekaman-cctv-meja-penerima-tamu-malam-hari.webp",
      alt: "Rekaman CCTV meja penerima tamu di teras terbuka pada malam hari",
      width: 960,
      height: 559,
      caption: "Di meja penerima tamu, suara membantu memahami percakapan, tetapi tamu perlu diberi tahu. Contoh dari pekerjaan kami, orang diburamkan.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "singkat",
        title: "Tidak semua kamera bisa",
        paragraphs: [
          "CCTV merekam suara hanya kalau ada mikrofon, baik di dalam kamera maupun dipasang terpisah, dan perekamnya menyimpan audio. Banyak kamera hanya mengirim gambar, jadi rekamannya bisu.",
          "Dari paket di situs ini, Loewix 2MP sudah dilengkapi rekam suara 1 arah. Untuk seri lain, tanyakan tipe kameranya sebelum memesan kalau suara penting bagi Anda.",
        ],
        links: [
          {
            href: "/paket-cctv/loewix-2mp/",
            label: "Isi paket Loewix 2MP",
          },
        ],
      },
      {
        id: "arah",
        title: "Audio 1 arah dan 2 arah",
        paragraphs: [
          "Audio 1 arah berarti Anda bisa mendengar keadaan di sekitar kamera, tetapi tidak bisa menjawab. Ini yang umum pada kamera dengan DVR.",
          "Audio 2 arah menambahkan pengeras suara, sehingga Anda bisa berbicara lewat HP. Fitur ini lebih sering ditemui pada kamera WiFi. Kalau tujuan Anda berbicara dengan kurir di depan pagar, kamera seperti itu atau bel pintu berkamera lebih cocok.",
        ],
      },
      {
        id: "cek",
        title: "Cara mengecek kamera yang sudah ada",
        paragraphs: [
          "Putar rekaman terbaru di aplikasi, lalu nyalakan ikon pengeras suara. Banyak aplikasi mematikannya secara bawaan, jadi rekaman bisa terlihat bisu padahal suaranya ada.",
          "Kalau tetap sunyi, buka pengaturan kanal di DVR dan cari pilihan audio. Nyalakan, tunggu beberapa menit, lalu putar rekaman yang baru. Rekaman lama tidak akan berubah.",
          "Kalau pilihan audionya tidak ada, kamera atau DVR itu memang tidak mendukung. Mencocokkan tipe keduanya lebih dulu akan menghemat uang sebelum Anda membeli kamera baru.",
        ],
        links: [
          {
            href: "/tambah-kamera-cctv/",
            label: "Menambah kamera ke DVR lama",
          },
        ],
      },
      {
        id: "jelas",
        title: "Kenapa suaranya sering tidak jelas",
        paragraphs: [
          "Mikrofon kamera kecil dan menangkap semuanya sekaligus: kipas, kendaraan, hujan, dan televisi. Percakapan di dekat kamera bisa terdengar, sedangkan orang di seberang ruangan sering hanya berupa gumaman.",
          "Ruangan dengan kaca, keramik, dan sedikit perabot juga memantulkan suara. Jangan mengandalkan audio untuk menangkap setiap kata. Anggap suara sebagai pelengkap gambar.",
        ],
        image: {
          src: "/images/rekaman-cctv-ruangan-dengan-dinding-kaca.webp",
          alt: "Rekaman CCTV ruangan dengan meja kayu, dinding kaca, dan dinding batu berlubang",
          width: 960,
          height: 448,
          caption: "Permukaan kaca dan batu memantulkan suara, sehingga percakapan lebih sulit didengar. Contoh dari pekerjaan kami, orang diburamkan.",
        },
      },
      {
        id: "hukum",
        title: "Suara lebih peka daripada gambar",
        paragraphs: [
          "Percakapan berisi hal pribadi yang tidak terlihat di gambar. UU ITE melarang penyadapan, yaitu menangkap komunikasi elektronik yang tidak bersifat publik. Menurut ulasan Hukumonline, merekam kejadian langsung berbeda dengan menyadap, tetapi aturan soal persetujuan dalam perekaman suara belum tegas.",
          "Ulasan itu ditulis beberapa tahun lalu, dan peraturan sudah bertambah sejak itu. Kami pemasang CCTV, bukan penasihat hukum. Untuk kantor atau tempat umum, tanyakan ke ahli hukum sebelum menyalakan audio.",
          "Langkah amannya sederhana: beri tahu orang bahwa suara ikut direkam, jangan menaruh mikrofon di ruang istirahat atau kamar, dan matikan audio di titik yang tidak membutuhkannya.",
        ],
        links: [
          {
            href: "/blog/aturan-pasang-cctv/",
            label: "Aturan dan privasi CCTV",
          },
        ],
      },
      {
        id: "jarak",
        title: "Supaya suaranya lebih berguna",
        paragraphs: [
          "Pilih titik yang dekat dengan orang yang berbicara, dan jauhkan dari kipas, AC, atau mesin kasir yang berbunyi. Jarak satu atau dua langkah lebih dekat sering lebih berpengaruh daripada mengganti kamera.",
          "Setelah terpasang, minta satu orang berbicara biasa di titik itu, lalu putar rekamannya. Kalau tidak terdengar jelas, lebih baik tahu sekarang daripada saat rekamannya dibutuhkan.",
        ],
      },
      {
        id: "berguna",
        title: "Di mana suara benar-benar membantu",
        paragraphs: [
          "Kasir adalah contoh yang baik. Saat ada perselisihan soal uang kembalian, gambar menunjukkan uangnya dan suara menunjukkan apa yang disepakati. Meja penerima tamu dan pintu pengiriman barang juga begitu.",
          "Di carport atau jalan depan rumah, suara jarang menambah informasi. Yang terdengar kebanyakan hanya motor lewat.",
        ],
        links: [
          {
            href: "/pasang-cctv-toko/",
            label: "Pasang CCTV toko",
          },
        ],
      },
      {
        id: "tidak-perlu",
        title: "Kapan Anda tidak perlu suara",
        paragraphs: [
          "Kalau tujuan Anda hanya melihat siapa yang datang dan jam berapa, gambar sudah cukup. Jangan mengganti kamera yang masih sehat hanya karena tidak bersuara.",
          "Kalau Anda hanya ingin berbicara dengan orang rumah dari kantor, satu kamera WiFi dengan audio 2 arah lebih tepat daripada CCTV merekam suara dengan DVR, dan Anda tidak perlu jasa kami.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah semua CCTV bisa merekam suara?",
        answer: "Tidak. Kameranya harus punya mikrofon, dan DVR atau aplikasinya harus menyimpan audio.",
      },
      {
        question: "Apakah CCTV Loewix di paket ini ada suaranya?",
        answer: "Ada, dengan rekam suara 1 arah. Anda bisa mendengar, tetapi tidak bisa berbicara lewat kamera.",
      },
      {
        question: "Bisakah suara di CCTV dimatikan?",
        answer: "Bisa. Matikan audio per kanal di pengaturan DVR kalau titik itu tidak membutuhkannya.",
      },
    ],
    sources: [
      {
        label: "Hukumonline: perbedaan menyadap dan merekam (2017)",
        href: "https://www.hukumonline.com/klinik/a/perbedaan-menyadap-dan-merekam-lt566f607210efa",
      },
      {
        label: "Hukumonline: merekam peristiwa secara sembunyi-sembunyi (2018)",
        href: "https://www.hukumonline.com/klinik/a/bolehkah-merekam-suatu-peristiwa-secara-sembunyi-sembunyi-lt5496be4d1947b/",
      },
    ],
    relatedSlugs: [
      "aturan-pasang-cctv",
      "cara-melihat-cctv-dari-hp",
      "cctv-wifi-vs-kabel",
    ],
  },
  {
    slug: "kabel-cctv-rapi",
    title: "Kabel CCTV Rapi: Jalur, Pelindung, dan Label",
    summary: "Kabel CCTV rapi dimulai dari jalur yang direncanakan, bukan dari lakban. Simak pilihan jalur di plafon dan dinding, pelindung kabel, dan cara melabelinya.",
    category: "Persiapan pasang",
    status: "published",
    keyword: "kabel cctv rapi",
    breadcrumbLabel: "Kabel rapi",
    date: "2026-12-31",
    image: {
      src: "/images/ilustrasi-menarik-kabel-lewat-lubang-plafon.webp",
      alt: "Ilustrasi tangan menarik kabel hitam lewat lubang akses di plafon",
      width: 800,
      height: 568,
      caption: "Ilustrasi penarikan kabel lewat plafon, jalur yang paling tidak terlihat.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "singkat",
        title: "Rapi itu soal jalur",
        paragraphs: [
          "Kabel CCTV rapi kalau jalurnya lurus, terlindung, dan masih bisa dibuka saat ada kerusakan. Ketiganya diputuskan sebelum kabel ditarik. Setelah terpasang, yang bisa dilakukan hanya menutupinya.",
          "Kerapian juga memengaruhi umur. Kabel yang menggantung akan tertarik, terinjak, atau digigit tikus lebih dulu daripada kabel di dalam pelindung.",
        ],
      },
      {
        id: "jalur",
        title: "Pilih jalurnya dulu",
        paragraphs: [
          "Plafon adalah pilihan pertama kalau bisa dimasuki. Kabel tidak terlihat dari bawah, dan jaraknya ke setiap ruangan pendek. Buat satu jalur utama ke arah DVR, lalu cabangkan ke setiap kamera.",
          "Kalau plafonnya cor atau tidak bisa dibuka, ikuti garis yang sudah ada: sudut dinding, tepi kusen, atau bagian atas lis. Mata jarang memperhatikan garis yang sejajar dengan bangunan.",
          "Hindari memotong dinding secara diagonal. Jalurnya memang lebih pendek, tetapi terlihat jelas dan berbahaya saat orang lain mengebor di kemudian hari.",
        ],
      },
      {
        id: "pelindung",
        title: "Pelindung untuk dalam dan luar rumah",
        paragraphs: [
          "Di dalam rumah, pakai kanal kabel plastik yang bisa dicat sewarna dinding. Tutupnya mudah dilepas kalau kabel perlu diganti.",
          "Di luar rumah, masukkan kabel ke pipa. Sinar matahari membuat kulit kabel getas, dan air masuk lewat retakannya. Beri lengkungan ke bawah sebelum kabel masuk ke dinding, supaya air menetes di situ dan tidak mengalir ke dalam.",
          "Sambungan konektor di luar perlu kotak kedap air. Membalutnya dengan isolasi saja jarang bertahan melewati satu musim hujan.",
        ],
        links: [
          {
            href: "/blog/cctv-indoor-dan-outdoor/",
            label: "Kamera dan perlindungan di luar ruangan",
          },
        ],
      },
      {
        id: "listrik",
        title: "Jaga jarak dari kabel listrik",
        paragraphs: [
          "Jangan memasukkan kabel kamera ke pipa yang sama dengan kabel listrik rumah. Selain berisiko, gangguannya bisa muncul sebagai garis di gambar. Kalau harus bersilangan, buat persilangan tegak lurus.",
          "Sebelum mengebor, cari tahu jalur listrik dan pipa air di dinding itu. Biasanya jalurnya naik atau turun lurus dari sakelar dan stopkontak.",
        ],
      },
      {
        id: "dvr",
        title: "Titik yang paling cepat berantakan",
        paragraphs: [
          "Semua kabel berakhir di DVR, jadi bagian ini yang paling cepat kusut. Sisakan sedikit kelebihan panjang, gulung longgar, lalu ikat dengan perekat kain yang bisa dibuka lagi. Ikatan plastik yang terlalu kencang bisa menekan kabel.",
          "Pisahkan adaptor dari tumpukan kabel supaya panasnya keluar. Jangan menumpuk kabel di atas DVR, karena lubang anginnya tertutup.",
        ],
        image: {
          src: "/images/ilustrasi-kabel-berantakan-di-atas-meja.webp",
          alt: "Ilustrasi kabel putih, biru, dan hitam yang kusut di atas meja kerja",
          width: 800,
          height: 635,
          caption: "Ilustrasi: tanpa label dan ikatan, mencari satu kabel yang bermasalah bisa memakan waktu lama.",
        },
        links: [
          {
            href: "/blog/tempat-dvr-cctv/",
            label: "Memilih tempat DVR",
          },
        ],
      },
      {
        id: "label",
        title: "Beri label sebelum lupa",
        paragraphs: [
          "Tempel label di kedua ujung setiap kabel: pagar, carport, dapur, tangga. Tulis nama tempat, bukan nomor. Nomor kanal bisa berubah, sedangkan letak kameranya jarang pindah.",
          "Foto jalur kabel sebelum plafon atau kanalnya ditutup. Simpan fotonya bersama nota pemasangan. Foto itu akan berguna saat Anda merenovasi rumah atau meminta orang lain memperbaiki satu kamera.",
        ],
      },
      {
        id: "biaya",
        title: "Pengaruhnya ke panjang kabel",
        paragraphs: [
          "Jalur yang rapi hampir selalu lebih panjang daripada garis lurus. Hitung mengikuti sudut ruangan, lalu tambahkan sedikit untuk naik ke plafon dan turun ke DVR.",
          "Bandingkan hasilnya dengan jatah kabel di paket. Kalau lebih, Anda bisa memindahkan DVR ke tempat yang lebih tengah sebelum memutuskan menambah kabel.",
        ],
        links: [
          {
            href: "/harga-pasang-cctv/",
            label: "Harga dan jatah kabel",
          },
          {
            href: "/survei-lokasi-gratis/",
            label: "Survei jalur kabel",
          },
        ],
      },
      {
        id: "tidak-perlu",
        title: "Kapan cukup dikerjakan sendiri",
        paragraphs: [
          "Merapikan kabel di sekitar DVR, memasang kanal plastik, dan memberi label bisa Anda kerjakan sendiri. Cabut adaptornya dulu, dan foto susunan awalnya supaya mudah dikembalikan.",
          "Kalau kabel harus ditarik ulang di plafon atau kamera ikut bergeser, serahkan ke teknisi. Rumah yang hanya memakai satu kamera WiFi tidak membutuhkan semua ini. Sembunyikan satu kabel dayanya di belakang perabot, dan selesai.",
        ],
        links: [
          {
            href: "/pindah-lokasi-cctv/",
            label: "Memindahkan kamera dan kabelnya",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Bagaimana supaya kabel CCTV tidak terlihat?",
        answer: "Lewatkan di atas plafon, atau pakai kanal plastik yang dicat sewarna dinding dan dipasang mengikuti sudut ruangan.",
      },
      {
        question: "Bolehkah kabel CCTV ditanam di dinding?",
        answer: "Boleh kalau memakai pipa, supaya kabel bisa ditarik keluar saat rusak. Kabel yang ditanam langsung sulit diganti.",
      },
      {
        question: "Apakah kabel CCTV perlu pipa di luar rumah?",
        answer: "Sebaiknya ya. Pipa melindungi kabel dari matahari, air, dan tikus.",
      },
    ],
    sources: [
      {
        label: "eufy: panduan kabel kamera keamanan (bahasa Inggris)",
        href: "https://eufy.com/blogs/security-camera/security-camera-wiring",
      },
      {
        label: "Reolink: menarik kabel kamera di dalam dan luar rumah (bahasa Inggris)",
        href: "https://reolink.com/blog/how-to-run-security-camera-wires/",
      },
    ],
    relatedSlugs: [
      "kabel-cctv-coaxial-vs-utp",
      "persiapan-sebelum-pasang-cctv",
      "tempat-dvr-cctv",
    ],
  },
  {
    slug: "jenis-kamera-cctv",
    title: "Jenis Kamera CCTV dan Kegunaannya",
    summary: "Jenis kamera CCTV yang umum: dome, bullet, turret, dan PTZ. Bedanya ada di bentuk, arah pandang, dan perawatan. Simak mana yang cocok untuk tiap titik.",
    category: "Memilih kamera",
    status: "published",
    keyword: "jenis kamera cctv",
    breadcrumbLabel: "Jenis kamera",
    date: "2026-12-31",
    image: {
      src: "/images/kamera-bullet-dengan-braket-dinding.webp",
      alt: "Kamera CCTV bullet putih dengan braket bulat untuk dinding",
      width: 960,
      height: 514,
      caption: "Bentuk bullet: badan memanjang dengan braket yang bisa diputar. Merek diburamkan.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "singkat",
        title: "Empat bentuk yang paling sering ditemui",
        paragraphs: [
          "Jenis kamera CCTV yang paling umum ada empat: dome, bullet, turret, dan PTZ. Tiga yang pertama menghadap ke satu arah tetap. PTZ bisa berputar dan memperbesar gambar.",
          "Bentuk tidak menentukan kejernihan. Kamera dome dan bullet dengan resolusi yang sama bisa menghasilkan gambar yang setara. Yang berubah adalah cara memasangnya, apa yang mudah mengotorinya, dan seberapa mencolok kamera itu.",
        ],
      },
      {
        id: "dome",
        title: "Dome: untuk plafon di dalam ruangan",
        paragraphs: [
          "Dome berbentuk kubah dan menempel di plafon. Orang sulit menebak ke mana lensanya menghadap, dan bentuknya tidak mengganggu ruangan. Karena itu dome cocok untuk ruang tamu, kantor, dan toko.",
          "Kelemahannya ada pada penutup kubah. Debu atau titik air di permukaannya bisa memantulkan inframerah kembali ke lensa, sehingga gambar malam tampak berkabut. Lap kubahnya secara berkala, terutama kalau kamera berada di dekat dapur.",
        ],
      },
      {
        id: "bullet",
        title: "Bullet: untuk dinding dan luar ruangan",
        paragraphs: [
          "Bullet berbentuk tabung dengan braket di belakangnya. Arahnya mudah diatur, dan orang langsung tahu ada kamera di situ. Bentuk ini banyak dipakai di pagar, carport, dan sisi bangunan.",
          "Karena menonjol, bullet mudah diputar kalau dipasang terlalu rendah. Laba-laba juga suka membuat sarang di depan lensanya, sebab lampu inframerahnya hangat. Kalau gambar malam penuh garis putih yang bergerak, periksa sarangnya dulu sebelum menyalahkan kamera.",
        ],
        links: [
          {
            href: "/blog/tinggi-pemasangan-cctv/",
            label: "Tinggi pemasangan yang tepat",
          },
        ],
      },
      {
        id: "turret",
        title: "Turret: di antara dome dan bullet",
        paragraphs: [
          "Turret mirip bola mata yang duduk di dalam cincin. Lensanya tidak berada di balik kubah, jadi masalah pantulan jarang muncul. Arahnya pun mudah diputar setelah terpasang.",
          "Turret kalah dari dome yang memakai pelindung keras kalau kamera berisiko dipukul. Untuk teras atau lorong yang cukup tinggi, hal itu jarang menjadi masalah.",
        ],
      },
      {
        id: "ptz",
        title: "PTZ: untuk area luas yang dijaga orang",
        paragraphs: [
          "PTZ adalah singkatan dari pan, tilt, dan zoom. Kamera ini bisa menoleh, menunduk, dan memperbesar gambar dari jauh. Kegunaannya terasa kalau ada petugas yang mengendalikannya, misalnya di pos keamanan atau area parkir besar.",
          "Perhatikan satu hal: ketika PTZ menoleh ke kiri, sisi kanan tidak terekam. Karena itu PTZ sebaiknya menemani kamera tetap, bukan menggantikannya. Untuk rumah, dua kamera tetap hampir selalu lebih berguna daripada satu PTZ.",
        ],
        image: {
          src: "/images/monitor-cctv-sudut-carport-dan-jalan-malam.webp",
          alt: "Monitor CCTV menampilkan mobil di carport dan jalan di depan rumah pada malam hari",
          width: 960,
          height: 513,
          caption: "Carport dan jalan diawasi dua kamera tetap, jadi keduanya terekam pada saat yang sama. Contoh dari pekerjaan kami, pelat diburamkan.",
        },
      },
      {
        id: "lain",
        title: "WiFi, analog, dan IP bukan soal bentuk",
        paragraphs: [
          "Istilah WiFi, analog, dan IP menjelaskan cara gambar dikirim, bukan bentuk badannya. Kamera dome ada yang analog, ada juga yang IP. Jadi saat membaca penawaran, tanyakan dua hal terpisah: bentuknya apa dan sambungannya apa.",
          "Paket kabel kami memakai kamera analog dengan coaxial dan DVR. Kamera untuk dalam atau luar ruangan ditentukan bersama Anda, mengikuti titik pemasangannya.",
        ],
        links: [
          {
            href: "/blog/cctv-analog-dan-ip/",
            label: "Beda CCTV analog dan IP",
          },
          {
            href: "/blog/cctv-wifi-vs-kabel/",
            label: "Beda CCTV WiFi dan kabel",
          },
          {
            href: "/blog/perbedaan-dvr-dan-nvr/",
            label: "Beda DVR dan NVR",
          },
        ],
      },
      {
        id: "memilih",
        title: "Memilih dari lokasinya",
        paragraphs: [
          "Mulai dari titiknya, bukan dari katalog. Plafon dalam ruangan: dome atau turret. Dinding luar di bawah atap: bullet atau turret. Tempat yang mudah dijangkau tangan: dome dengan pelindung keras. Lapangan luas dengan petugas jaga: kamera tetap ditambah PTZ.",
          "Setelah itu baru cek ketahanan airnya, resolusi, dan kemampuan malamnya. Tiga hal ini lebih berpengaruh pada rekaman daripada bentuk badannya.",
        ],
        links: [
          {
            href: "/blog/hilook-vs-hikvision/",
            label: "HiLook vs Hikvision",
          },
          {
            href: "/blog/cctv-indoor-dan-outdoor/",
            label: "Kamera indoor dan outdoor",
          },
          {
            href: "/paket-cctv/",
            label: "Paket CCTV dan isinya",
          },
        ],
      },
      {
        id: "tidak-perlu",
        title: "Kapan tidak perlu memikirkan jenisnya",
        paragraphs: [
          "Kalau Anda hanya butuh satu kamera di ruang tengah, ambil kamera WiFi biasa yang bisa diletakkan di rak. Tidak perlu memesan pemasangan, dan bentuknya tidak akan mengubah banyak.",
          "Untuk rumah atau toko dengan beberapa titik, bentuk kamera boleh dicampur dalam satu sistem selama DVR mendukung sinyalnya. Teknisi kami biasanya memutuskan bentuknya setelah melihat plafon dan dinding saat survei.",
        ],
        links: [
          {
            href: "/survei-lokasi-gratis/",
            label: "Survei lokasi gratis",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Apa beda CCTV dome dan bullet?",
        answer: "Dome menempel di plafon dan tidak mencolok. Bullet menonjol dari dinding, mudah diarahkan, dan lebih banyak dipakai di luar ruangan.",
      },
      {
        question: "Bentuk kamera apa yang cocok untuk rumah?",
        answer: "Dome atau turret untuk dalam ruangan, bullet atau turret untuk carport dan pagar. PTZ jarang dibutuhkan di rumah.",
      },
      {
        question: "Apakah kamera PTZ merekam semua arah?",
        answer: "Tidak pada saat yang sama. PTZ hanya merekam arah yang sedang dilihatnya, jadi tetap perlu kamera tetap di titik penting.",
      },
    ],
    sources: [
      {
        label: "Reolink: perbandingan kamera bullet, dome, turret, dan PTZ (bahasa Inggris)",
        href: "https://reolink.com/blog/bullet-dome-ptz-security-cameras/",
      },
      {
        label: "Motorola Solutions: jenis kamera CCTV menurut bentuk (bahasa Inggris)",
        href: "https://www.motorolasolutions.com/en_us/blog/cctv-camera-types",
      },
    ],
    relatedSlugs: [
      "cctv-indoor-dan-outdoor",
      "tinggi-pemasangan-cctv",
      "cctv-malam-hari",
    ],
  },
  {
    slug: "cctv-no-video",
    title: "CCTV No Video: Cara Mencari Penyebabnya",
    summary: "CCTV no video berarti DVR tidak menerima gambar dari kamera. Periksa listrik, konektor, kabel, lalu port DVR dengan urutan yang mudah diikuti di rumah.",
    category: "Perawatan",
    status: "published",
    keyword: "cctv no video",
    breadcrumbLabel: "No video",
    date: "2026-12-31",
    image: {
      src: "/images/monitor-cctv-dua-kanal-bertuliskan-no-video.webp",
      alt: "Monitor CCTV empat kanal, dua kanal bawah bertuliskan NO VIDEO",
      width: 960,
      height: 453,
      caption: "Dua kanal atas normal, dua kanal bawah tidak menerima gambar. Kanal yang belum diisi kamera juga menampilkan tulisan ini. Orang diburamkan.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "arti",
        title: "Arti tulisan NO VIDEO",
        paragraphs: [
          "CCTV no video berarti DVR menyala, tetapi tidak menerima gambar di kanal itu. Penyebabnya ada di salah satu dari empat tempat: listrik kamera, konektor, kabel, atau port di belakang DVR.",
          "Pastikan dulu kanal itu memang ada kameranya. DVR 4 channel yang hanya dipasangi 2 kamera akan menampilkan dua kotak kosong, dan itu normal. Kalau dulu ada gambarnya lalu hilang, lanjutkan ke langkah berikutnya.",
        ],
      },
      {
        id: "pola",
        title: "Lihat polanya sebelum membongkar",
        paragraphs: [
          "Hitung berapa kamera yang hilang. Kalau hanya satu, masalahnya hampir pasti di jalur kamera itu sendiri. Kalau beberapa kamera hilang bersamaan, curigai adaptor atau power supply yang mereka pakai bersama.",
          "Kalau seluruh layar hitam dan menu DVR pun tidak muncul, yang bermasalah adalah monitor, kabel HDMI, atau DVR itu sendiri. Itu kasus yang berbeda dari tulisan NO VIDEO.",
          "Perhatikan juga waktunya. Gambar yang hilang hanya pada malam hari sering menandakan listrik yang kurang, karena lampu inframerah menambah beban saat gelap.",
        ],
      },
      {
        id: "listrik",
        title: "Langkah 1: listrik kamera",
        paragraphs: [
          "Tunggu sampai gelap, lalu lihat kameranya dari dekat. Kamera inframerah yang menyala biasanya menunjukkan titik merah redup di sekitar lensa. Kalau tidak ada, periksa adaptornya lebih dulu. Cara ini tidak berlaku untuk kamera yang memakai lampu putih.",
          "Pastikan adaptor menancap penuh dan stopkontaknya hidup. Coba stopkontak lain. Kalau Anda punya adaptor cadangan dengan tegangan dan arus yang sama, tukar sebentar untuk menguji.",
          "Jangan membuka kotak power supply. Bagian dalamnya tersambung ke listrik rumah, dan bagian itu harus dikerjakan teknisi.",
        ],
      },
      {
        id: "konektor",
        title: "Langkah 2: konektor di kedua ujung",
        paragraphs: [
          "Konektor BNC harus didorong lalu diputar sampai terkunci. Kalau bisa ditarik tanpa diputar, sambungannya belum benar. Lepaskan, periksa apakah ada karat atau kawat halus yang menyentuh bagian luarnya, lalu pasang lagi.",
          "Periksa ujung satunya, di dekat kamera. Sambungan di luar rumah sering terkena air karena hanya dibalut isolasi. Matikan adaptor dulu sebelum menyentuh sambungan yang basah.",
        ],
        image: {
          src: "/images/ilustrasi-memeriksa-sambungan-belakang-kamera.webp",
          alt: "Ilustrasi tangan memeriksa sambungan kabel di belakang kamera dinding",
          width: 800,
          height: 515,
          caption: "Ilustrasi pemeriksaan sambungan di belakang kamera.",
        },
      },
      {
        id: "tukar",
        title: "Langkah 3: tukar port di DVR",
        paragraphs: [
          "Ini uji yang paling banyak memberi jawaban. Cabut kabel kamera yang bermasalah dari DVR, lalu pasang di port kamera yang normal. Pasang kabel kamera normal di port yang tadi kosong.",
          "Kalau tulisannya pindah mengikuti kabel, masalahnya ada di kamera atau kabelnya. Kalau tulisannya tetap di kanal yang sama, port DVR itu yang bermasalah. Untuk sementara, pindahkan kamera ke port kosong yang lain.",
          "Tandai kabel dengan selotip sebelum menukarnya, supaya urutan kamera tidak tertukar setelah selesai.",
        ],
      },
      {
        id: "kabel",
        title: "Langkah 4: kamera atau kabel?",
        paragraphs: [
          "Turunkan kamera yang dicurigai, lalu sambungkan langsung ke DVR dengan kabel pendek yang masih baik. Kalau gambarnya muncul, kameranya sehat dan kabel di dinding yang putus. Kalau tetap kosong, kameranya yang rusak.",
          "Kabel luar ruangan rusak karena digigit tikus, tertarik pohon, atau tertekan pintu. Telusuri jalurnya sebelum memutuskan menarik kabel baru.",
          "Kalau kamera baru yang tidak muncul, cek kecocokan sinyalnya. DVR lama belum tentu mengenali kamera dengan resolusi atau format yang lebih baru.",
        ],
        links: [
          {
            href: "/blog/kabel-cctv-coaxial-vs-utp/",
            label: "Kabel coaxial dan UTP",
          },
          {
            href: "/tambah-kamera-cctv/",
            label: "Menambah kamera ke DVR lama",
          },
        ],
      },
      {
        id: "teknisi",
        title: "Kapan memanggil teknisi, kapan tidak",
        paragraphs: [
          "Anda tidak perlu teknisi kalau masalahnya adaptor yang longgar atau konektor yang belum terkunci. Dua hal itu bisa selesai sendiri dan tidak ada biayanya.",
          "Panggil teknisi kalau kabel putus di dalam plafon, port DVR rusak, atau kameranya berada di tempat tinggi. Sebutkan hasil uji tukar port tadi. Dengan keterangan itu, teknisi tahu alat apa yang harus dibawa untuk CCTV no video di tempat Anda.",
          "Kalau sistemnya dipasang oleh tim kami dan masih dalam garansi, kirim foto layar dan tanggal pemasangannya lewat WhatsApp.",
        ],
        links: [
          {
            href: "/jasa-service-cctv/",
            label: "Jasa service CCTV",
          },
          {
            href: "/blog/penyebab-gambar-cctv-buram/",
            label: "Kalau gambarnya ada tetapi buram",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Kenapa semua kamera bertuliskan NO VIDEO?",
        answer: "Biasanya power supply yang dipakai bersama mati. Periksa lampu indikator dan stopkontaknya sebelum memeriksa kamera satu per satu.",
      },
      {
        question: "Apakah NO VIDEO berarti kamera rusak?",
        answer: "Belum tentu. Adaptor, konektor, kabel, dan port DVR menampilkan tulisan yang sama. Uji tukar port membantu mempersempitnya.",
      },
      {
        question: "Kenapa gambar hilang hanya di malam hari?",
        answer: "Kamera inframerah butuh arus lebih besar saat gelap. Adaptor yang lemah masih kuat pada siang hari, lalu menyerah ketika lampunya menyala.",
      },
    ],
    sources: [
      {
        label: "Swann: langkah memeriksa video loss di DVR (bahasa Inggris)",
        href: "https://support.swann.com/hc/articles/4747272083865",
      },
      {
        label: "Reolink: penyebab video loss pada kamera keamanan (bahasa Inggris)",
        href: "https://reolink.com/blog/video-loss-on-security-camera/",
      },
    ],
    relatedSlugs: [
      "penyebab-gambar-cctv-buram",
      "cctv-tidak-merekam",
      "dvr-cctv-bunyi-terus",
    ],
  },
  {
    slug: "tempat-dvr-cctv",
    title: "Tempat DVR CCTV yang Aman di Rumah dan Toko",
    summary: "Tempat DVR CCTV sebaiknya tersembunyi, sejuk, kering, dan dekat listrik serta router. Simak titik yang cocok di rumah dan toko, serta yang perlu dihindari.",
    category: "Persiapan pasang",
    status: "published",
    keyword: "tempat dvr cctv",
    breadcrumbLabel: "Tempat DVR",
    date: "2026-12-31",
    image: {
      src: "/images/ilustrasi-dvr-di-rak-dengan-lampu-menyala.webp",
      alt: "Ilustrasi DVR dan perangkat jaringan di rak dengan lampu indikator menyala",
      width: 800,
      height: 667,
      caption: "Ilustrasi DVR di rak terbuka yang masih punya ruang untuk udara.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "singkat",
        title: "Empat syarat yang perlu dipenuhi",
        paragraphs: [
          "Tempat DVR CCTV yang baik memenuhi empat syarat: tidak langsung terlihat tamu, udaranya mengalir, kering, dan dekat stopkontak serta router. Kamar yang bisa dikunci biasanya memenuhi semuanya.",
          "Syarat pertama paling sering dilupakan. Semua rekaman tersimpan di hard disk dalam DVR. Kalau pencuri membawa DVR, rekaman dirinya ikut pergi.",
        ],
      },
      {
        id: "dihindari",
        title: "Tempat yang sebaiknya dihindari",
        paragraphs: [
          "Ruang tamu di samping TV adalah pilihan yang paling mudah, dan juga paling mudah ditemukan. Kalau tidak ada tempat lain, taruh DVR di bagian lemari yang tertutup, bukan di atasnya.",
          "Hindari lemari pakaian yang penuh dan laci yang rapat. DVR menyala terus dan hard disknya menghasilkan panas. Tanpa aliran udara, umur hard disk berkurang.",
          "Jauhkan juga dari dapur, kamar mandi, dan dinding yang rembes. Uap dan minyak merusak konektor pelan-pelan. Lantai juga berisiko kalau rumah Anda pernah kemasukan air.",
        ],
        image: {
          src: "/images/rekaman-cctv-ruangan-dengan-lemari-tv.webp",
          alt: "Rekaman CCTV ruangan dengan televisi di atas lemari kayu rendah dan meja di sampingnya",
          width: 960,
          height: 503,
          caption: "Lemari TV mudah dijangkau, tetapi orang yang masuk juga melihatnya lebih dulu. Contoh ruangan dari pekerjaan kami.",
        },
      },
      {
        id: "rumah",
        title: "Titik yang cocok di rumah",
        paragraphs: [
          "Kamar tidur utama atau ruang kerja yang bisa dikunci adalah pilihan pertama. Letakkan di rak terbuka setinggi dada, dengan jarak dari dinding di belakang dan sampingnya.",
          "Di rumah dua lantai, lantai atas lebih baik karena jarang dimasuki orang luar dan aman dari genangan. Kabel dari kamera bisa naik lewat plafon atau pipa di dinding belakang.",
          "Hard disk mengeluarkan suara halus sepanjang malam. Kalau Anda peka terhadap suara, jangan menaruhnya di samping tempat tidur.",
        ],
        links: [
          {
            href: "/pasang-cctv-rumah/",
            label: "Pasang CCTV rumah",
          },
        ],
      },
      {
        id: "toko",
        title: "Titik yang cocok di toko dan kantor",
        paragraphs: [
          "Di toko, jangan menaruh DVR di bawah meja kasir. Itu tempat pertama yang dicari orang. Pilih ruang stok yang terkunci, atau kotak besi berlubang angin yang dipasang di dinding atas.",
          "Di kantor, satukan dengan perangkat jaringan kalau ruangannya ber-AC dan terkunci. Batasi siapa yang memegang kuncinya.",
          "Pastikan stopkontaknya tidak ikut mati saat toko tutup. Beri tanda di stopkontak itu supaya tidak dicabut orang untuk mengisi daya HP.",
        ],
        links: [
          {
            href: "/pasang-cctv-toko/",
            label: "Pasang CCTV toko",
          },
        ],
      },
      {
        id: "monitor",
        title: "Monitor tidak harus di dekat DVR",
        paragraphs: [
          "Banyak orang menaruh DVR di ruang depan karena ingin melihat layarnya. Padahal keduanya bisa dipisah. DVR disimpan di kamar terkunci, lalu gambarnya dibuka di HP atau dikirim ke monitor dengan kabel yang lebih panjang.",
          "Kalau Anda jarang menatap layar, monitor bahkan tidak perlu dibeli. Pemantauan lewat HP sudah termasuk dalam pengaturan yang kami kerjakan saat pemasangan.",
        ],
        links: [
          {
            href: "/blog/cara-melihat-cctv-dari-hp/",
            label: "Melihat CCTV dari HP",
          },
        ],
      },
      {
        id: "kabel",
        title: "Pengaruhnya ke kabel dan biaya",
        paragraphs: [
          "Semua kabel kamera berakhir di DVR. Memindahkan DVR dari ruang depan ke kamar belakang berarti setiap kabel ikut bertambah panjang, bukan hanya satu.",
          "Setiap paket punya jatah kabel. Karena itu, putuskan letak DVR sebelum menghitung kebutuhan, dan beri tahu teknisi saat survei. Memindahkan DVR setelah semuanya terpasang jauh lebih merepotkan.",
        ],
        links: [
          {
            href: "/harga-pasang-cctv/",
            label: "Harga dan jatah kabel",
          },
          {
            href: "/pindah-lokasi-cctv/",
            label: "Memindahkan CCTV yang sudah terpasang",
          },
        ],
      },
      {
        id: "uji",
        title: "Cek setelah terpasang",
        paragraphs: [
          "Seminggu setelah pemasangan, sentuh bagian atas DVR. Hangat itu wajar. Kalau terlalu panas untuk disentuh lama, pindahkan ke tempat yang lebih terbuka atau jauhkan dari perangkat lain.",
          "Lalu berdirilah di pintu depan dan lihat sekeliling seperti orang asing. Kalau DVR atau lampunya terlihat dari situ, geser atau tutup sebagian tanpa menghalangi lubang anginnya.",
          "Terakhir, ganti kata sandi bawaannya. Tempat DVR CCTV yang tersembunyi tidak banyak berarti kalau siapa pun bisa masuk lewat aplikasi.",
        ],
      },
      {
        id: "tidak-perlu",
        title: "Kapan ini tidak perlu dipikirkan",
        paragraphs: [
          "Kamera WiFi yang menyimpan rekaman di kartu memori atau layanan daring tidak memakai DVR. Kalau kebutuhan Anda hanya satu kamera di dalam ruangan, pilihan itu lebih sederhana, dan Anda tidak perlu jasa kami.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah DVR CCTV boleh ditaruh di lemari?",
        answer: "Boleh kalau lemarinya punya aliran udara. Lemari yang rapat dan penuh barang membuat DVR cepat panas.",
      },
      {
        question: "Apakah DVR harus dekat router?",
        answer: "Sebaiknya dekat, karena keduanya disambung dengan kabel jaringan. Kalau berjauhan, kabelnya bisa ditarik lebih panjang.",
      },
      {
        question: "Apa yang terjadi kalau DVR dicuri?",
        answer: "Rekaman di hard disknya ikut hilang. Karena itu simpan DVR di tempat terkunci, terpisah dari ruang depan.",
      },
    ],
    sources: [
      {
        label: "AvertX: memilih letak perekam CCTV (bahasa Inggris)",
        href: "https://www.avertx.com/where-should-i-place-my-nvr/",
      },
      {
        label: "Reolink: menyimpan DVR dan NVR supaya tidak dicuri (bahasa Inggris)",
        href: "https://reolink.com/blog/how-to-prevent-nvr-or-dvr-from-being-stolen/",
      },
    ],
    relatedSlugs: [
      "persiapan-sebelum-pasang-cctv",
      "cara-merawat-cctv",
      "ups-untuk-cctv",
    ],
  },
  {
    slug: "ups-untuk-cctv",
    title: "UPS untuk CCTV: Cara Menghitung dan Memilih",
    summary: "UPS untuk CCTV menjaga DVR, kamera, dan router tetap menyala saat listrik padam. Simak cara menjumlahkan daya, membaca watt, dan memilih kapasitasnya.",
    category: "Memilih perekam",
    status: "published",
    keyword: "ups untuk cctv",
    breadcrumbLabel: "UPS",
    date: "2026-12-31",
    image: {
      src: "/images/switch-jaringan-kamera-dengan-lampu-menyala.webp",
      alt: "Switch jaringan dengan banyak kabel dan lampu indikator hijau menyala",
      width: 960,
      height: 394,
      caption: "Pada kamera IP, listrik kamera bisa datang dari switch seperti ini. Kalau switch tidak ikut masuk UPS, semua kameranya mati.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "fungsi",
        title: "Yang dilakukan UPS",
        paragraphs: [
          "UPS untuk CCTV adalah baterai cadangan yang langsung mengambil alih saat listrik padam. Kamera tetap merekam, dan DVR tidak mati mendadak. Kalau padamnya lama, Anda punya waktu untuk mematikan DVR dengan benar.",
          "Manfaat keduanya sering terlupakan: DVR yang berkali-kali kehilangan listrik saat menulis rekaman berisiko merusak data di hard disknya.",
        ],
      },
      {
        id: "perangkat",
        title: "Perangkat yang harus ikut tersambung",
        paragraphs: [
          "Memasang UPS hanya di DVR adalah kesalahan yang umum. DVR tetap hidup, tetapi kameranya mati, jadi yang direkam hanya layar kosong. Power supply kamera harus masuk ke UPS yang sama.",
          "Sambungkan juga router dan modem kalau Anda ingin tetap melihat dari HP. Tanpa router, DVR masih merekam di hard disk, hanya saja tidak bisa dibuka dari jauh. Monitor tidak perlu ikut, karena paling boros dan tidak memengaruhi rekaman.",
        ],
        image: {
          src: "/images/layar-cctv-dengan-puluhan-kanal.webp",
          alt: "Layar CCTV dengan puluhan kanal, sebagian menampilkan gambar dan sebagian kosong",
          width: 960,
          height: 422,
          caption: "Perekam menyala, tetapi sebagian kanal kosong. Tampilan seperti ini juga muncul kalau kamera kehilangan listrik sementara DVR tetap hidup. Contoh dari pekerjaan kami.",
        },
        links: [
          {
            href: "/blog/cctv-tanpa-internet/",
            label: "CCTV tanpa internet",
          },
        ],
      },
      {
        id: "hitung",
        title: "Menghitung daya yang dibutuhkan",
        paragraphs: [
          "Baca label di adaptor atau belakang setiap perangkat. Kalau tertulis volt dan ampere, kalikan keduanya untuk mendapat watt. Angka di label adalah batas atas, jadi pemakaian sebenarnya biasanya lebih kecil.",
          "Contoh hitungan dengan angka misalan: DVR 20 watt, power supply kamera 30 watt, dan router 10 watt. Jumlahnya 60 watt. Ganti ketiga angka itu dengan yang tertulis di perangkat Anda.",
          "Tambahkan cadangan 25 persen supaya UPS tidak bekerja di batasnya. Dari contoh tadi, 60 watt menjadi 75 watt.",
        ],
      },
      {
        id: "va-watt",
        title: "VA dan watt itu berbeda",
        paragraphs: [
          "UPS dijual dengan angka VA yang besar di kotaknya, sedangkan kebutuhan Anda dihitung dalam watt. Nilai wattnya selalu lebih kecil dan biasanya tertulis di spesifikasi. Cocokkan kebutuhan Anda dengan angka watt itu.",
          "Angka watt hanya menjawab apakah UPS kuat menyalakan perangkat. Berapa lama ia bertahan ditentukan oleh baterainya. Dua UPS dengan watt yang sama bisa punya lama nyala yang berbeda.",
        ],
      },
      {
        id: "durasi",
        title: "Berapa lama perlu menyala",
        paragraphs: [
          "Catat berapa lama listrik biasanya padam di tempat Anda. Kalau hanya beberapa menit, UPS kecil sudah menolong. Kalau sering berjam-jam, minta tabel durasi dari pembuatnya dan lihat baris yang sesuai dengan beban Anda.",
          "Untuk perkiraan kasar, kalikan watt dengan jam. Beban 60 watt selama 3 jam membutuhkan 180 watt-jam dari baterai, belum termasuk energi yang hilang saat diubah. UPS rumahan biasanya tidak dirancang untuk selama itu, jadi genset atau baterai tambahan lebih masuk akal.",
        ],
      },
      {
        id: "merawat",
        title: "Merawat dan menguji",
        paragraphs: [
          "Baterai UPS menua walaupun jarang dipakai. Umurnya umumnya 3 sampai 5 tahun, dan lebih pendek di ruangan yang panas. Tulis tanggal pembeliannya di badan UPS.",
          "Uji setahun sekali. Cabut UPS dari stopkontak selama beberapa menit, lalu lihat apakah semua kamera tetap muncul. Setelah itu buka rekaman pada menit yang sama untuk memastikan tidak ada yang terputus.",
          "Taruh UPS di lantai yang kering atau rak yang kuat, karena baterainya berat. Beri jarak dari dinding supaya panasnya keluar.",
        ],
        links: [
          {
            href: "/blog/cctv-kena-petir/",
            label: "Mengurangi risiko CCTV kena petir",
          },
          {
            href: "/blog/cara-merawat-cctv/",
            label: "Cara merawat CCTV",
          },
          {
            href: "/blog/tempat-dvr-cctv/",
            label: "Memilih tempat DVR",
          },
        ],
      },
      {
        id: "perlu",
        title: "Kapan perlu dan kapan tidak",
        paragraphs: [
          "UPS layak dipertimbangkan kalau listrik sering padam, toko kosong pada malam hari, atau ada barang mahal di dalamnya. Orang yang mematikan listrik dari meteran luar juga tidak langsung mematikan kamera.",
          "Kalau listrik di tempat Anda jarang padam dan rumah selalu ada orangnya, uangnya lebih berguna untuk satu kamera tambahan di titik yang belum terlihat.",
          "Paket di situs ini tidak termasuk UPS. Kalau Anda berencana memakainya, sampaikan saat survei supaya DVR, power supply, dan router diletakkan berdekatan.",
        ],
        links: [
          {
            href: "/survei-lokasi-gratis/",
            label: "Survei lokasi gratis",
          },
          {
            href: "/paket-cctv/",
            label: "Isi paket CCTV",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Apakah CCTV tetap merekam saat listrik padam?",
        answer: "Tidak, kecuali DVR dan kameranya mendapat listrik cadangan dari UPS, genset, atau baterai.",
      },
      {
        question: "Berapa kapasitas UPS untuk 4 kamera?",
        answer: "Jumlahkan watt DVR, power supply kamera, dan router, lalu tambah 25 persen. Pilih UPS dengan angka watt di atas hasil itu, bukan hanya VA yang besar.",
      },
      {
        question: "Apakah monitor perlu disambungkan ke UPS?",
        answer: "Tidak perlu. Rekaman tetap berjalan tanpa monitor, dan baterainya bertahan lebih lama.",
      },
    ],
    sources: [
      {
        label: "TP-Link: cara menentukan UPS untuk CCTV (bahasa Inggris)",
        href: "https://www.tp-link.com/ph/blog/3021/",
      },
      {
        label: "Server Room Environments: ukuran UPS untuk sistem CCTV (bahasa Inggris)",
        href: "https://www.serverroomenvironments.co.uk/faqs/cctv-ups-faqs/what-size-ups-do-I-need-for-a-cctv-system",
      },
    ],
    relatedSlugs: [
      "cctv-tanpa-internet",
      "tempat-dvr-cctv",
      "cara-merawat-cctv",
    ],
  },
  {
    slug: "tinggi-pemasangan-cctv",
    title: "Tinggi Pemasangan CCTV dan Sudut yang Tepat",
    summary: "Tinggi pemasangan CCTV di rumah umumnya sekitar 2,4 sampai 3 meter. Terlalu tinggi, wajah tidak terlihat. Simak cara menentukan tinggi dan sudutnya.",
    category: "Persiapan pasang",
    status: "published",
    keyword: "tinggi pemasangan cctv",
    breadcrumbLabel: "Tinggi kamera",
    date: "2026-12-31",
    image: {
      src: "/images/kamera-cctv-luar-di-ujung-tiang.webp",
      alt: "Kamera CCTV luar ruangan terpasang di ujung tiang dengan latar langit biru",
      width: 960,
      height: 544,
      caption: "Kamera di ujung tiang sulit dijangkau, tetapi sudutnya harus dimiringkan ke bawah supaya wajah tetap terlihat.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "angka",
        title: "Patokan untuk rumah",
        paragraphs: [
          "Tinggi pemasangan CCTV untuk rumah umumnya sekitar 2,4 sampai 3 meter. Angka ini dipakai dalam panduan beberapa produsen kamera, dan kira-kira setara dengan tepi atap carport. Kamera cukup sulit diraih tangan, tetapi masih melihat wajah dari depan.",
          "Anggap angka itu sebagai awal. Yang menentukan adalah apa yang ingin Anda lihat. Mengenali wajah, menghitung kendaraan, dan melihat gerakan di halaman membutuhkan tinggi yang berbeda.",
        ],
      },
      {
        id: "terlalu-tinggi",
        title: "Yang terjadi kalau terlalu tinggi",
        paragraphs: [
          "Semakin tinggi kamera, semakin luas area yang terlihat, dan semakin sedikit wajah yang bisa dikenali. Dari atas, topi dan rambut menutupi semuanya. Rekamannya membuktikan bahwa ada orang lewat, tetapi tidak menunjukkan siapa.",
          "Kamera di ujung atap lantai dua juga lebih banyak merekam genting dan langit. Langit yang terang membuat bagian bawah gambar menjadi gelap. Membersihkannya pun memerlukan tangga panjang, sehingga akhirnya jarang dilakukan.",
        ],
        image: {
          src: "/images/rekaman-cctv-terlalu-tinggi-terlihat-atap-rumah.webp",
          alt: "Rekaman CCTV dari tempat tinggi yang menampilkan atap rumah, kabel, dan sebagian kecil jalan",
          width: 960,
          height: 405,
          caption: "Dari titik setinggi ini, atap dan kabel memenuhi gambar, sedangkan jalannya hanya sebagian kecil. Contoh dari pekerjaan kami di Depok.",
        },
      },
      {
        id: "terlalu-rendah",
        title: "Yang terjadi kalau terlalu rendah",
        paragraphs: [
          "Kamera setinggi kepala menangkap wajah dengan baik, tetapi mudah ditutup, diputar, atau dipukul. Kamera juga gampang terhalang mobil, payung, atau tanaman pot.",
          "Tinggi seperti ini masih masuk akal di tempat yang terlindung, misalnya di dalam teralis atau di ruang yang dijaga. Untuk pintu yang benar-benar penting, padukan dua kamera: satu rendah untuk wajah, satu tinggi untuk mengawasi area dan kamera pertama.",
        ],
      },
      {
        id: "sudut",
        title: "Mengatur kemiringan",
        paragraphs: [
          "Setelah tingginya ditentukan, miringkan kamera sampai langit hanya mengisi sedikit bagian atas gambar. Letakkan titik terpenting, misalnya daun pintu, di tengah gambar dan bukan di tepinya. Gambar di tepi biasanya melengkung.",
          "Hindari kemiringan yang terlalu curam. Kalau kamera hampir menghadap lurus ke bawah, Anda hanya melihat ubun-ubun. Lebih baik kamera digeser menjauh dari pintu, lalu diarahkan ke pintu itu dari seberang.",
          "Periksa juga cahaya dari belakang. Orang yang berdiri di depan pintu kaca akan tampak sebagai bayangan. Memindahkan kamera ke dinding samping sering sudah cukup.",
        ],
        links: [
          {
            href: "/blog/cctv-malam-hari/",
            label: "Mengatur kamera untuk malam hari",
          },
        ],
      },
      {
        id: "per-lokasi",
        title: "Menyesuaikan dengan lokasinya",
        paragraphs: [
          "Di pintu depan, dahulukan wajah. Pilih bagian bawah rentang tadi dan jarak beberapa langkah dari pintu. Di carport, kamera boleh sedikit lebih tinggi supaya mobil tidak menutupi motor di belakangnya.",
          "Di dalam ruangan, sudut plafon biasanya pilihan yang aman karena satu kamera bisa melihat hampir seluruh ruangan. Di gudang, kamera dipasang lebih tinggi untuk melihat lorong rak, dan wajah dicatat oleh kamera lain di pintunya.",
          "Untuk halaman yang panjang, menaikkan kamera tidak membuat orang di ujung lebih jelas. Yang dibutuhkan adalah kamera kedua atau resolusi yang lebih tinggi.",
        ],
        links: [
          {
            href: "/blog/posisi-pemasangan-cctv-rumah/",
            label: "Posisi pemasangan CCTV rumah",
          },
          {
            href: "/blog/jarak-pandang-cctv/",
            label: "Jarak pandang CCTV",
          },
          {
            href: "/pasang-cctv-rumah/",
            label: "Titik kamera di rumah",
          },
          {
            href: "/pasang-cctv-gudang/",
            label: "Titik kamera di gudang",
          },
        ],
      },
      {
        id: "uji",
        title: "Uji sebelum mengebor",
        paragraphs: [
          "Minta satu orang memegang kamera di titik yang direncanakan, lalu lihat gambarnya di HP atau monitor. Berjalanlah dari pagar ke pintu seperti tamu. Hentikan rekamannya dan lihat apakah wajah Anda bisa dikenali.",
          "Ulangi dengan memakai topi atau helm. Kalau wajah langsung hilang, turunkan kamera atau mundurkan posisinya. Uji ini hanya butuh beberapa menit, dan jauh lebih murah daripada menambal lubang bor.",
          "Lakukan sekali lagi pada malam hari. Tinggi pemasangan CCTV yang tepat di siang hari bisa bermasalah kalau ada lampu teras tepat di depan lensanya.",
        ],
      },
      {
        id: "bantuan",
        title: "Kalau titiknya sulit",
        paragraphs: [
          "Memasang kamera setinggi tiga meter berarti bekerja di atas tangga sambil memegang bor. Jangan mengerjakannya sendirian, dan jangan menyandarkan tangga ke talang.",
          "Kalau rumah Anda tidak punya dinding di posisi yang pas, ada pilihan lain seperti tiang atau braket panjang. Teknisi kami menilai hal ini saat survei, sebelum ada lubang yang dibuat.",
        ],
        links: [
          {
            href: "/survei-lokasi-gratis/",
            label: "Survei lokasi gratis",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Berapa tinggi CCTV yang ideal untuk rumah?",
        answer: "Sekitar 2,4 sampai 3 meter untuk sebagian besar titik. Turunkan sedikit di pintu kalau tujuannya mengenali wajah.",
      },
      {
        question: "Bolehkah CCTV dipasang di lantai dua?",
        answer: "Boleh untuk melihat area yang luas. Tambahkan kamera lain yang lebih rendah di pintu, karena wajah sulit dikenali dari lantai dua.",
      },
      {
        question: "Kenapa wajah di CCTV selalu gelap?",
        answer: "Biasanya karena ada cahaya kuat di belakang orangnya. Geser kamera ke samping atau hindari menghadap langsung ke pintu kaca.",
      },
    ],
    sources: [
      {
        label: "Reolink: tinggi pemasangan kamera keamanan",
        href: "https://reolink.com/blog/how-high-should-you-mount-a-security-camera/",
      },
      {
        label: "eufy: tinggi kamera keamanan di rumah",
        href: "https://www.eufy.com/au/story/security-camera/security-camera-mounting-height",
      },
    ],
    relatedSlugs: [
      "berapa-kamera-cctv-untuk-rumah",
      "cctv-indoor-dan-outdoor",
    ],
  },
  {
    slug: "cara-menyalin-rekaman-cctv",
    title: "Cara Menyalin Rekaman CCTV ke Flashdisk",
    summary: "Cara menyalin rekaman CCTV ke flashdisk: siapkan format yang benar, cari jamnya di menu putar ulang, lalu ekspor. Simak juga cara menjaga buktinya.",
    category: "Pemakaian",
    status: "published",
    keyword: "cara menyalin rekaman cctv",
    breadcrumbLabel: "Menyalin rekaman",
    date: "2026-12-31",
    image: {
      src: "/images/teknisi-membuka-menu-perekam-di-layar.webp",
      alt: "Teknisi membelakangi kamera sambil membuka menu perekam CCTV di layar besar",
      width: 960,
      height: 534,
      caption: "Menyalin rekaman paling mudah dikerjakan dari layar yang tersambung ke perekam. Wajah diburamkan.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "segera",
        title: "Kerjakan pada hari yang sama",
        paragraphs: [
          "Rekaman CCTV tidak disimpan selamanya. Kalau hard disk penuh, rekaman paling lama ditimpa oleh yang baru. Jadi begitu ada kejadian, salin rekamannya hari itu juga, walaupun Anda belum tahu apakah akan dipakai.",
          "Kalau kejadiannya serius dan Anda tidak sempat menyalin, jangan memformat apa pun dan jangan mengubah jam DVR. Hubungi pemasang CCTV Anda dan sampaikan tanggalnya.",
        ],
      },
      {
        id: "siapkan",
        title: "Yang perlu disiapkan",
        paragraphs: [
          "Siapkan flashdisk kosong dengan format FAT32. Beberapa perekam juga menerima NTFS, tetapi FAT32 lebih umum dikenali. Pindahkan dulu isi flashdisk yang penting, karena memformat menghapus semuanya.",
          "Catat tanggal, perkiraan jam mulai dan selesai, serta nomor kameranya. Lebihkan beberapa menit di depan dan belakang. Kejadian sebelum dan sesudahnya sering lebih menjelaskan daripada momen utamanya.",
          "Cocokkan jam DVR dengan jam di HP Anda. Kalau berbeda, tulis selisihnya. Jangan membetulkan jam sebelum rekaman disalin.",
        ],
      },
      {
        id: "langkah",
        title: "Langkah di DVR",
        paragraphs: [
          "Colokkan flashdisk ke lubang USB di DVR. Kalau hanya ada dua lubang dan salah satunya dipakai tetikus, pakai lubang yang lain, biasanya di bagian belakang.",
          "Buka menu putar ulang, pilih kamera dan tanggalnya, lalu geser ke jam yang dicatat. Di banyak perekam ada tombol potong atau klip: tekan di awal kejadian, tekan lagi di akhir, lalu simpan. Setelah itu pilih ekspor atau backup, dan tunjuk flashdisk sebagai tujuannya.",
          "Nama menunya berbeda per merek. Kata yang perlu dicari adalah Playback, Clip, Export, atau Backup. Tunggu sampai proses selesai sepenuhnya sebelum mencabut flashdisk.",
        ],
        image: {
          src: "/images/rekaman-cctv-meja-kerja-untuk-disalin.webp",
          alt: "Rekaman CCTV meja kerja dengan printer, laptop, dan tanaman, tanggal dan jam tampil di pojok kiri atas",
          width: 960,
          height: 533,
          caption: "Tanggal dan jam di pojok gambar ikut tersalin. Itu yang membuat rekaman bisa dicocokkan. Orang diburamkan.",
        },
      },
      {
        id: "dari-hp",
        title: "Menyalin lewat HP",
        paragraphs: [
          "Kalau DVR sudah tersambung ke aplikasi, buka putar ulang di HP dan pilih jamnya. Cari tombol unduh atau gunting, lalu simpan ke galeri. Cara ini praktis untuk klip pendek.",
          "Untuk rekaman panjang, flashdisk tetap lebih baik. Unduhan lewat internet bisa terputus, dan kualitasnya kadang lebih rendah. Merekam layar HP sebaiknya menjadi pilihan terakhir, karena tanggal aslinya mudah dipertanyakan.",
        ],
        links: [
          {
            href: "/blog/cara-melihat-cctv-dari-hp/",
            label: "Menyambungkan CCTV ke HP",
          },
        ],
      },
      {
        id: "periksa",
        title: "Periksa hasilnya sebelum DVR ditinggal",
        paragraphs: [
          "Buka file di komputer dan putar sampai habis. Kalau tidak bisa dibuka, cari program pemutar yang kadang ikut tersimpan di flashdisk, atau ekspor ulang dan pilih format MP4 kalau tersedia.",
          "Pastikan jam terlihat di gambar, kameranya benar, dan tidak ada bagian yang hilang. Setelah itu buat salinan kedua di komputer atau penyimpanan lain. Flashdisk mudah hilang.",
        ],
      },
      {
        id: "bukti",
        title: "Kalau rekaman akan dipakai sebagai bukti",
        paragraphs: [
          "Simpan file aslinya tanpa diedit. Jangan memotong, mempercepat, atau menambah tulisan di file itu. Kalau perlu versi pendek untuk ditunjukkan, buat dari salinannya.",
          "Tulis di kertas: tanggal penyalinan, nama yang menyalin, nomor kamera, dan selisih jam DVR. Serahkan salinan ke petugas yang menangani, dan simpan satu untuk Anda. Tanyakan langsung ke petugas kalau mereka membutuhkan DVR atau hard disknya.",
          "Jangan mengunggah rekaman ke media sosial sebelum ditangani. Wajah orang yang tidak terlibat ikut tersebar, dan Anda bisa menuduh orang yang salah.",
        ],
        links: [
          {
            href: "/blog/aturan-pasang-cctv/",
            label: "Aturan pasang CCTV dan privasi",
          },
        ],
      },
      {
        id: "gagal",
        title: "Kalau tidak berhasil",
        paragraphs: [
          "Flashdisk tidak terbaca biasanya karena format atau ukurannya. Coba flashdisk lain yang lebih kecil dan format ulang ke FAT32. Kalau rekamannya sendiri tidak ditemukan, masalahnya ada di perekaman, dan itu perlu diperiksa terpisah.",
          "Setelah satu kali mencoba cara menyalin rekaman CCTV ini di hari biasa, Anda tidak akan panik saat benar-benar membutuhkannya. Latihlah dengan klip satu menit.",
        ],
        links: [
          {
            href: "/blog/cctv-tidak-merekam/",
            label: "Rekaman tidak ditemukan",
          },
          {
            href: "/jasa-service-cctv/",
            label: "Bantuan servis CCTV",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Format flashdisk apa untuk rekaman CCTV?",
        answer: "FAT32 paling umum dikenali perekam. Sebagian perekam juga menerima NTFS, jadi lihat buku panduannya.",
      },
      {
        question: "Kenapa rekaman CCTV tidak bisa dibuka di komputer?",
        answer: "Formatnya mungkin khusus milik perekam. Pakai pemutar yang ikut diekspor, atau ekspor ulang dalam format MP4.",
      },
      {
        question: "Berapa lama rekaman CCTV tersimpan?",
        answer: "Tergantung ukuran hard disk, jumlah kamera, dan kualitas rekamannya. Karena itu, salin rekaman penting pada hari yang sama.",
      },
    ],
    sources: [
      {
        label: "Uniview: menyalin rekaman ke flashdisk",
        href: "https://global.uniview.com/res/202310/27/20231027_1890341_How%20to%20Back%20Up%20a%20Uniview%20NVR's%20Recordings%20to%20a%20USB%20Flash%20Drive%20from%20the%20Monitor_974442_168459_0.pdf",
      },
      {
        label: "Swann: mengekspor rekaman ke USB",
        href: "https://support.swann.com/hc/en-us/articles/4712018883097",
      },
    ],
    relatedSlugs: [
      "cctv-tidak-merekam",
      "cara-melihat-cctv-dari-hp",
    ],
  },
  {
    slug: "aturan-pasang-cctv",
    title: "Aturan Pasang CCTV: Privasi dan UU PDP",
    summary: "Aturan pasang CCTV menurut UU PDP: tujuan keamanan, ada pemberitahuan, dan sudut yang tidak berlebihan. Simak bedanya untuk rumah dan tempat umum.",
    category: "Pemakaian",
    status: "published",
    keyword: "aturan pasang cctv",
    breadcrumbLabel: "Aturan CCTV",
    date: "2026-12-31",
    image: {
      src: "/images/rekaman-cctv-jalan-dengan-teras-rumah-warga.webp",
      alt: "Rekaman CCTV jalan lingkungan dengan teras rumah berwarna biru di sisi kiri",
      width: 960,
      height: 405,
      caption: "Teras warga ikut masuk ke gambar kamera jalan. Sudut seperti ini perlu dibicarakan dengan pemilik rumahnya. Contoh dari pekerjaan kami di Depok.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "ringkas",
        title: "Intinya",
        paragraphs: [
          "Memasang CCTV diperbolehkan. Aturan pasang CCTV mulai ketat ketika kameranya merekam tempat umum: tujuannya harus jelas, orang harus diberi tahu, dan sudutnya tidak boleh melebar ke area yang tidak perlu.",
          "Tulisan ini merangkum aturan yang berlaku per Desember 2026 dengan bahasa sederhana. Kami pemasang CCTV, bukan penasihat hukum. Untuk kasus yang sedang berjalan, tanyakan ke ahli hukum.",
        ],
      },
      {
        id: "uu-pdp",
        title: "Yang diatur di UU Pelindungan Data Pribadi",
        paragraphs: [
          "UU Nomor 27 Tahun 2022 memakai istilah alat pemroses atau pengolah data visual, dan CCTV termasuk di dalamnya. Pasal 17 mengatur pemasangannya di tempat umum dan fasilitas pelayanan publik dengan tiga syarat.",
          "Pertama, tujuannya untuk keamanan, pencegahan bencana, atau pengaturan lalu lintas. Kedua, ada informasi di area yang dipasangi kamera. Ketiga, kamera tidak dipakai untuk mengidentifikasi seseorang. Syarat kedua dan ketiga dikecualikan untuk pencegahan tindak pidana dan penegakan hukum sesuai peraturan.",
          "Aturan pelaksananya, PP Nomor 33 Tahun 2026, menambahkan rincian. Pihak yang memasang bertanggung jawab atas pemasangannya dan harus mempertimbangkan privasi, termasuk lokasi dan sudut kamera.",
        ],
      },
      {
        id: "rumah",
        title: "Bagaimana dengan rumah pribadi?",
        paragraphs: [
          "UU PDP tidak berlaku untuk pemrosesan data oleh perorangan dalam kegiatan pribadi atau rumah tangga. Kamera di ruang tamu atau garasi Anda umumnya masuk kelompok ini.",
          "Batasnya menjadi kabur ketika kamera rumah merekam jalan umum atau rumah tetangga. Sikap yang aman: arahkan ke pagar dan halaman sendiri, dan sisakan jalan hanya secukupnya. Mengarahkan kamera ke jendela tetangga tetap bisa menjadi masalah walaupun Anda berdiri di tanah sendiri.",
        ],
        image: {
          src: "/images/rekaman-cctv-jalan-umum-di-depan-rumah.webp",
          alt: "Rekaman CCTV jalan umum dengan deretan pagar rumah warga di sisi kiri",
          width: 960,
          height: 405,
          caption: "Jalan umum terekam bersama pagar warga. Untuk kamera lingkungan, sudut dan aksesnya perlu disepakati bersama. Contoh dari pekerjaan kami di Depok.",
        },
      },
      {
        id: "pemberitahuan",
        title: "Tulisan pemberitahuan yang benar",
        paragraphs: [
          "Untuk tempat umum yang direkam, PP 33 Tahun 2026 meminta pemberitahuan yang memuat paling sedikit dua hal: keterangan bahwa kamera sedang beroperasi, dan narahubung yang bisa dihubungi.",
          "Letaknya di pintu masuk untuk area tertutup. Untuk area terbuka, tempatkan di lokasi yang mudah dibaca sebelum orang masuk ke area yang terpantau. Tulisan di belakang pintu atau di sudut gelap tidak memenuhi maksudnya.",
          "Contoh yang bisa Anda pakai: Area ini dipantau CCTV untuk keamanan. Pertanyaan: pengelola gedung, disertai nomor telepon. Singkat, dan menjawab semuanya.",
        ],
      },
      {
        id: "terlarang",
        title: "Tempat yang jangan dipasangi kamera",
        paragraphs: [
          "Toilet, kamar mandi, ruang ganti, ruang menyusui, dan ruang periksa pasien tidak boleh dipasangi kamera. Merekam orang yang sedang berganti pakaian atau mandi bisa berujung pidana.",
          "Di kos dan hotel, kamera berhenti di lorong. Atur sudutnya supaya isi kamar tidak terlihat ketika pintu terbuka. Di kantor, hindari ruang ibadah dan ruang istirahat.",
        ],
        links: [
          {
            href: "/pasang-cctv-kos-kosan/",
            label: "Titik kamera di rumah kos",
          },
          {
            href: "/pasang-cctv-hotel/",
            label: "Titik kamera di hotel",
          },
        ],
      },
      {
        id: "rekaman",
        title: "Menyimpan dan membagikan rekaman",
        paragraphs: [
          "Tunjuk satu atau dua orang yang memegang akses. Beri kata sandi yang tidak dipakai bersama, dan catat setiap permintaan rekaman. Kalau ada yang meminta, tanyakan tanggal, jam, dan alasannya.",
          "Jangan mengirim rekaman ke grup WhatsApp atau media sosial. Orang yang tidak bersalah ikut terlihat, dan pengirimnya bisa dimintai pertanggungjawaban. Serahkan rekaman kejadian kepada petugas yang menanganinya.",
        ],
        links: [
          {
            href: "/blog/cctv-merekam-suara/",
            label: "Kalau CCTV merekam suara",
          },
          {
            href: "/blog/cara-menyalin-rekaman-cctv/",
            label: "Menyalin rekaman untuk bukti",
          },
        ],
      },
      {
        id: "tetangga",
        title: "Kalau tetangga keberatan",
        paragraphs: [
          "Undang ia melihat layarnya. Banyak keberatan selesai setelah orangnya tahu apa yang benar-benar terlihat. Kalau jendelanya memang masuk gambar, geser kamera atau tutup bagian itu dengan fitur masking di perekam.",
          "Untuk kamera milik RT atau RW, bawa aturan pasang CCTV ini ke rapat warga dan tulis kesepakatannya. Lebih mudah menyepakati sudut kamera sebelum terpasang daripada membongkarnya kemudian.",
        ],
        links: [
          {
            href: "/pasang-cctv-perumahan/",
            label: "CCTV untuk perumahan dan RW",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Apakah pasang CCTV di rumah perlu izin?",
        answer: "Untuk kegiatan rumah tangga, UU PDP tidak berlaku. Tetap cek aturan cluster atau pengelola gedung, dan hindari merekam rumah tetangga.",
      },
      {
        question: "Apakah wajib memasang tulisan ada CCTV?",
        answer: "Untuk tempat umum, ya. Pemberitahuan memuat keterangan bahwa kamera beroperasi dan narahubung, dengan pengecualian tertentu untuk penegakan hukum.",
      },
      {
        question: "Bolehkah menyebarkan rekaman CCTV pencuri?",
        answer: "Sebaiknya serahkan ke polisi dulu. Penyebaran bisa merugikan orang yang ternyata tidak bersalah dan menimbulkan masalah hukum bagi Anda.",
      },
    ],
    sources: [
      {
        label: "JDIH Komdigi: UU Nomor 27 Tahun 2022",
        href: "https://jdih.komdigi.go.id/produk_hukum/view/id/832/t/undang-undang-nomor-27-tahun-2022",
      },
      {
        label: "Hukumonline: aturan pemrosesan data visual menurut UU PDP dan PP 33/2026",
        href: "https://www.hukumonline.com/klinik/a/aturan-pemrosesan-data-visual-menurut-uu-pdp-lt63368386819ef",
      },
      {
        label: "Hukumonline: syarat pemasangan CCTV dan larangan di toilet",
        href: "https://www.hukumonline.com/klinik/a/jerat-pidana-pemasang-cctv-di-toilet-umum-lt648069bf3f737/",
      },
    ],
    relatedSlugs: [
      "cara-menyalin-rekaman-cctv",
      "tinggi-pemasangan-cctv",
    ],
  },
  {
    slug: "cctv-tidak-merekam",
    title: "CCTV Tidak Merekam: Penyebab dan Solusinya",
    summary: "CCTV tidak merekam walaupun gambarnya tampil? Periksa hard disk, jadwal rekam, dan pilihan timpa otomatis. Ikuti urutan ini sebelum memanggil teknisi.",
    category: "Perawatan",
    status: "published",
    keyword: "cctv tidak merekam",
    breadcrumbLabel: "Tidak merekam",
    date: "2026-12-31",
    image: {
      src: "/images/monitor-cctv-menampilkan-gambar-langsung.webp",
      alt: "Monitor CCTV menampilkan gambar langsung dari satu ruangan besar dan beberapa kamera kecil",
      width: 960,
      height: 477,
      caption: "Gambar langsung yang normal belum berarti rekamannya tersimpan. Contoh pekerjaan kami di Jabodetabek. Orang diburamkan.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "bedakan",
        title: "Gambar tampil, tetapi rekaman kosong",
        paragraphs: [
          "Menampilkan gambar dan menyimpan rekaman adalah dua pekerjaan yang berbeda. Kamera mengirim gambar ke monitor lewat DVR, sedangkan rekamannya ditulis ke hard disk. Kalau hard disk berhenti bekerja, layar tetap menyala seperti biasa.",
          "Itu sebabnya masalah ini sering baru ketahuan setelah ada kejadian. Putar ulang rekaman kemarin sekarang juga. Kalau kosong, lanjutkan dengan urutan di bawah, dari yang paling mudah.",
        ],
      },
      {
        id: "cari-dulu",
        title: "Pastikan mencarinya di tempat yang benar",
        paragraphs: [
          "Periksa tanggal dan jam di DVR. Kalau jamnya salah, rekaman sebenarnya ada, tetapi tersimpan di tanggal lain. Ini mudah terjadi setelah listrik lama padam. Betulkan jamnya, lalu cari lagi di tanggal yang keliru tadi.",
          "Periksa juga kanalnya. Di menu putar ulang, kamera dipilih satu per satu, dan pilihan bawaannya kadang hanya kamera pertama. Coba buka dari monitor DVR, jangan hanya dari HP, karena aplikasi bisa gagal memuat rekaman saat internet lambat.",
          "Catat hasilnya: semua kamera kosong, atau hanya satu. Jawaban itu menentukan langkah berikutnya.",
        ],
      },
      {
        id: "hard-disk",
        title: "Semua kamera kosong: periksa hard disk",
        paragraphs: [
          "Buka menu penyimpanan atau HDD di DVR. Ada tiga kemungkinan. Hard disk tidak muncul, muncul dengan status tidak normal, atau muncul normal tetapi ruang kosongnya nol.",
          "Kalau tidak muncul, kabel di dalam DVR mungkin longgar atau hard disk sudah mati. Kalau statusnya tidak normal, salin rekaman yang masih bisa dibuka sebelum melakukan apa pun. Memformat bisa membuat hard disk terbaca lagi, tetapi semua isinya hilang.",
          "Kalau penuh, cari pilihan timpa otomatis atau overwrite. Pilihan ini membuat DVR menghapus rekaman paling lama saat ruangnya habis. Kalau dimatikan, perekaman berhenti begitu hard disk penuh.",
        ],
        image: {
          src: "/images/ilustrasi-perekam-cctv-dan-sambungan-kabel.webp",
          alt: "Beberapa perekam CCTV bertumpuk dengan kabel di bagian depan dan satu kamera di atasnya",
          width: 800,
          height: 708,
          caption: "Ilustrasi. Periksa kabel dan lampu perekam sebelum membuka menu.",
        },
        links: [
          {
            href: "/blog/dvr-cctv-bunyi-terus/",
            label: "DVR yang berbunyi terus",
          },
        ],
      },
      {
        id: "jadwal",
        title: "Hanya jam tertentu yang kosong: periksa jadwal",
        paragraphs: [
          "DVR merekam menurut jadwal. Ada yang diatur terus-menerus, ada yang hanya saat ada gerakan. Kalau rekaman terputus-putus, buka menu jadwal rekam dan lihat warnanya di setiap jam. Bagian yang kosong berarti tidak direkam.",
          "Mode gerakan menghemat hard disk, tetapi bisa melewatkan kejadian kalau area deteksinya terlalu kecil. Untuk pintu dan kasir, rekaman terus-menerus lebih aman. Mode gerakan lebih cocok untuk gudang yang jarang dimasuki.",
          "Setelah mengubah jadwal, tekan simpan atau terapkan. Tunggu sepuluh menit, lalu putar ulang untuk membuktikannya.",
        ],
      },
      {
        id: "satu-kamera",
        title: "Hanya satu kamera yang kosong",
        paragraphs: [
          "Kalau kamera lain normal, hard disk Anda baik-baik saja. Lihat gambar langsung kamera itu. Kalau tertulis NO VIDEO, masalahnya ada di listrik, konektor, atau kabelnya, sehingga memang tidak ada yang bisa direkam.",
          "Kalau gambar langsungnya ada, periksa jadwal rekam untuk kanal itu. Jadwal diatur per kamera, dan kamera yang baru ditambahkan bisa saja belum diberi jadwal.",
        ],
        links: [
          {
            href: "/blog/penyebab-gambar-cctv-buram/",
            label: "Memeriksa kabel dan konektor",
          },
        ],
      },
      {
        id: "durasi",
        title: "Rekaman ada, tetapi cepat hilang",
        paragraphs: [
          "Ini bukan kerusakan. Hard disk punya batas, dan rekaman lama ditimpa oleh yang baru. Semakin banyak kamera dan semakin tinggi resolusinya, semakin pendek waktu simpannya.",
          "Pilihannya ada tiga: memakai hard disk yang lebih besar, menurunkan kualitas kamera yang kurang penting, atau memakai mode gerakan di area yang sepi. Yang tidak boleh dilupakan, salin rekaman kejadian hari itu juga. Jangan menunggu sampai laporan selesai ditulis.",
        ],
      },
      {
        id: "teknisi",
        title: "Kapan perlu bantuan",
        paragraphs: [
          "Mengatur jam, jadwal, dan timpa otomatis bisa dikerjakan sendiri dari menu. Panggil teknisi kalau hard disk tidak terbaca, statusnya tidak normal, atau DVR mati sendiri. Kirim foto menu HDD supaya kami bisa memperkirakan penyebabnya.",
          "Setelah diperbaiki, biasakan memutar ulang rekaman minggu lalu sebulan sekali. CCTV tidak merekam jauh lebih ringan akibatnya kalau diketahui pada hari biasa, bukan pada hari kejadian.",
        ],
        links: [
          {
            href: "/jasa-service-cctv/",
            label: "Jasa service CCTV",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Kenapa CCTV menyala tetapi tidak ada rekamannya?",
        answer: "Biasanya karena hard disk bermasalah, penuh tanpa timpa otomatis, atau jadwal rekamnya kosong. Mulai dari menu HDD di DVR.",
      },
      {
        question: "Apakah rekaman CCTV yang sudah tertimpa bisa dikembalikan?",
        answer: "Umumnya tidak bisa diandalkan. Karena itu salin rekaman penting ke flashdisk secepatnya.",
      },
      {
        question: "Apakah CCTV tetap merekam saat internet mati?",
        answer: "Ya. Rekaman disimpan di hard disk DVR, jadi internet hanya diperlukan untuk melihat dari HP.",
      },
    ],
    sources: [
      {
        label: "Uniview: memeriksa perekam yang tidak menyimpan rekaman",
        href: "https://global.uniview.com/res/202311/23/20231123_1892490_How%20to%20Troubleshoot%20When%20There%20is%20No%20Recording%20on%20My%20NVR_974474_168459_0.pdf",
      },
      {
        label: "Reolink: perekam tidak merekam",
        href: "https://support.reolink.com/hc/en-us/articles/900002122343-Reolink-NVR-Not-Recording",
      },
    ],
    relatedSlugs: ["dvr-cctv-bunyi-terus", "cara-merawat-cctv", "cara-menyalin-rekaman-cctv"],
  },
  {
    slug: "cara-merawat-cctv",
    title: "Cara Merawat CCTV Sendiri supaya Tetap Jelas",
    summary: "Cara merawat CCTV cukup beberapa menit sebulan: lap kaca kamera, potong ranting, cek jam, dan putar ulang rekaman. Simak jadwal dan batas amannya.",
    category: "Perawatan",
    status: "published",
    keyword: "cara merawat cctv",
    breadcrumbLabel: "Merawat CCTV",
    date: "2026-12-31",
    image: {
      src: "/images/teknisi-memeriksa-kamera-luar-dengan-tangga.webp",
      alt: "Teknisi berdiri di tangga dan memegang kamera CCTV di atas pagar rumah",
      width: 960,
      height: 557,
      caption: "Kamera luar yang tinggi sebaiknya diperiksa dengan tangga yang kokoh dan satu orang di bawah. Wajah diburamkan.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "jadwal",
        title: "Yang dilakukan sebulan sekali",
        paragraphs: [
          "Cara merawat CCTV yang paling berguna justru tidak memerlukan alat: duduk di depan monitor dan lihat setiap kamera selama setengah menit. Cari gambar yang kusam, bergeser, tertutup, atau mati. Catat nomornya.",
          "Setelah itu putar ulang rekaman minggu lalu. Pilih jam malam, karena masalah lebih mudah terlihat dalam gelap. Terakhir, cocokkan jam di DVR dengan jam di HP. Selisih beberapa menit saja bisa membingungkan saat rekaman dipakai sebagai bukti.",
        ],
      },
      {
        id: "membersihkan",
        title: "Membersihkan kaca kamera",
        paragraphs: [
          "Tiup atau sikat debunya dulu dengan kuas halus. Kalau debu langsung dilap, butirannya menggores kaca. Lanjutkan dengan kain mikrofiber yang sedikit lembap, lalu keringkan dengan sisi yang bersih.",
          "Jangan memakai tisu kasar, sabun colek, atau semprotan pembersih yang keras. Jangan juga menyemprotkan air langsung ke kamera. Kamera luar memang tahan hujan, tetapi sambungan di belakangnya belum tentu tertutup rapat.",
          "Kamera kubah gampang meninggalkan bekas jari. Pegang bagian badannya, dan lap kubahnya terakhir. Setelah selesai, lihat lagi di malam hari untuk memastikan tidak ada bekas yang memantulkan cahaya.",
        ],
        links: [
          {
            href: "/blog/penyebab-gambar-cctv-buram/",
            label: "Kalau gambar tetap buram",
          },
        ],
      },
      {
        id: "tanaman",
        title: "Ranting, sarang laba-laba, dan cahaya baru",
        paragraphs: [
          "Pohon tumbuh pelan-pelan, jadi pemiliknya jarang sadar bahwa sebagian gambar sudah tertutup. Bandingkan gambar hari ini dengan tangkapan layar saat CCTV baru dipasang. Potong ranting sebelum menyentuh kamera.",
          "Laba-laba menyukai kamera malam karena cahayanya mengundang serangga. Bersihkan sarangnya dengan sapu bergagang panjang. Jangan menyemprotkan obat serangga ke kaca, sebab cairannya meninggalkan lapisan.",
          "Perhatikan juga lampu baru, spanduk, atau kanopi tetangga. Benda yang tidak ada saat pemasangan bisa mengubah gambar secara tiba-tiba.",
        ],
        image: {
          src: "/images/rekaman-cctv-ranting-bunga-mulai-menutupi-gambar.webp",
          alt: "Rekaman CCTV jalan lingkungan dengan tanaman berbunga merah muda di sisi kanan gambar",
          width: 960,
          height: 405,
          caption: "Tanaman berbunga mulai mengisi sisi kanan gambar. Potong sebelum menutupi jalan. Contoh dari pekerjaan kami di Depok.",
        },
      },
      {
        id: "dvr",
        title: "Merawat DVR",
        paragraphs: [
          "DVR menyala sepanjang hari, jadi musuhnya adalah panas dan debu. Beri jarak di sekelilingnya, jangan ditumpuk dengan alat lain, dan jangan ditutup kain. Bersihkan lubang anginnya dengan kuas kering setiap beberapa bulan.",
          "Kalau badan DVR terasa jauh lebih panas dari biasanya atau kipasnya berisik, pindahkan ke tempat yang lebih terbuka. Panas yang terus-menerus memperpendek umur hard disk, dan hard disk adalah tempat semua rekaman Anda.",
          "Jangan mematikan DVR dengan mencabut kabelnya. Matikan lewat menu supaya hard disk berhenti dengan benar.",
        ],
        links: [
          {
            href: "/blog/cctv-tidak-merekam/",
            label: "CCTV yang tidak merekam",
          },
        ],
      },
      {
        id: "kabel",
        title: "Kabel, konektor, dan listrik",
        paragraphs: [
          "Dua kali setahun, telusuri kabel yang terlihat. Cari bagian yang terkelupas, terjepit pintu, atau digigit tikus. Lihat juga kotak sambungan di luar rumah, apakah tutupnya masih rapat.",
          "Konektor yang berkarat ditandai warna kehijauan atau putih. Gambarnya biasanya bergaris sebelum akhirnya hilang. Jangan memotong atau menyambung kabel kalau Anda tidak yakin mana yang membawa listrik.",
          "Pasang DVR dan router di stopkontak yang sama-sama tidak dimatikan pada malam hari. Kalau listrik di rumah sering padam, tanyakan soal UPS supaya DVR tidak mati mendadak.",
        ],
        links: [
          {
            href: "/blog/ups-untuk-cctv/",
            label: "Menghitung UPS untuk CCTV",
          },
        ],
      },
      {
        id: "keamanan",
        title: "Kata sandi dan akses",
        paragraphs: [
          "Merawat CCTV juga berarti menjaga siapa yang bisa membukanya. Lihat daftar pengguna di aplikasi setiap beberapa bulan. Hapus akses mantan karyawan, penyewa lama, atau HP yang sudah dijual.",
          "Ganti kata sandi kalau pernah dibagikan. Kalau aplikasi atau DVR menawarkan pembaruan resmi, lakukan saat Anda punya waktu untuk mengecek hasilnya, jangan menjelang bepergian.",
        ],
        links: [
          {
            href: "/blog/cctv-diretas/",
            label: "Tanda CCTV diretas",
          },
          {
            href: "/blog/cara-melihat-cctv-dari-hp/",
            label: "Mengatur akses di HP",
          },
        ],
      },
      {
        id: "batas",
        title: "Yang sebaiknya tidak dikerjakan sendiri",
        paragraphs: [
          "Jangan membuka badan kamera, membongkar DVR yang masih bergaransi, atau memanjat ke titik yang tinggi tanpa bantuan. Kalau kamera berembun di dalam kaca, membersihkan luarnya tidak menolong.",
          "Panggil teknisi kalau gambar tetap bergaris setelah konektornya diperiksa, hard disk tidak terbaca, atau beberapa kamera mati bersamaan. Selain itu, perawatan CCTV rumah tidak memerlukan langganan apa pun.",
        ],
        links: [
          {
            href: "/jasa-service-cctv/",
            label: "Jasa service CCTV kami",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Berapa bulan sekali kamera CCTV dibersihkan?",
        answer: "Periksa sebulan sekali. Kamera luar di tepi jalan atau dekat dapur lebih cepat kotor daripada kamera di dalam rumah.",
      },
      {
        question: "Apakah kamera CCTV boleh dilap dengan alkohol?",
        answer: "Kain mikrofiber lembap sudah cukup untuk debu biasa. Untuk noda berminyak, ikuti anjuran pembersih di buku panduan kamera Anda.",
      },
      {
        question: "Apakah DVR perlu dimatikan secara berkala?",
        answer: "Tidak perlu. DVR dibuat untuk menyala terus. Matikan lewat menu hanya saat dipindahkan atau diperbaiki.",
      },
    ],
    sources: [
      {
        label: "Axis: daftar perawatan kamera keamanan",
        href: "https://newsroom.axis.com/blog/security-camera-maintenance",
      },
      {
        label: "Reolink: perawatan kamera CCTV",
        href: "https://reolink.com/blog/cctv-camera-maintenance/",
      },
    ],
    relatedSlugs: [
      "cctv-tidak-merekam",
      "penyebab-gambar-cctv-buram",
    ],
  },
  {
    slug: "pasang-cctv-sendiri",
    title: "Pasang CCTV Sendiri atau Pakai Jasa? Cek Ini",
    summary: "Pasang CCTV sendiri cukup untuk satu kamera WiFi di dalam rumah. Untuk kamera berkabel dengan DVR, bandingkan dulu waktu, alat, dan risikonya di sini.",
    category: "Persiapan pasang",
    status: "published",
    keyword: "pasang cctv sendiri",
    breadcrumbLabel: "Pasang sendiri",
    date: "2026-12-31",
    image: {
      src: "/images/ilustrasi-memasang-kamera-wifi-sendiri.webp",
      alt: "Tangan memasang kamera WiFi kecil di atas meja dapur",
      width: 800,
      height: 484,
      caption: "Ilustrasi. Kamera WiFi di dalam rumah umumnya bisa dipasang tanpa bantuan teknisi.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "jawaban",
        title: "Jawaban singkatnya",
        paragraphs: [
          "Pasang CCTV sendiri masuk akal kalau Anda hanya butuh satu atau dua kamera WiFi, titiknya mudah dijangkau, dan ada stopkontak di dekatnya. Anda menghemat ongkos pasang, dan hasilnya tidak jauh berbeda.",
          "Pakai jasa kalau kameranya berkabel, jumlahnya tiga atau lebih, atau titiknya di luar dan tinggi. Bagian yang sulit dari pekerjaan itu adalah menarik kabel dengan rapi, dan itu tidak terlihat di video tutorial.",
        ],
      },
      {
        id: "cocok-sendiri",
        title: "Pekerjaan yang aman dikerjakan sendiri",
        paragraphs: [
          "Kamera WiFi untuk ruang keluarga, kamar bayi, atau meja kasir kecil biasanya selesai dalam satu sore. Anda membuka kotaknya, memasukkan kartu memori, menyambungkan ke WiFi lewat aplikasi, lalu meletakkannya di rak.",
          "Uji dulu sebelum mengebor apa pun. Letakkan kamera di titik yang Anda inginkan dengan selotip atau tumpukan buku, lalu biarkan semalam. Kalau sinyalnya putus atau gambarnya silau, Anda tinggal menggesernya.",
        ],
        links: [
          {
            href: "/blog/cctv-wifi-vs-kabel/",
            label: "Beda CCTV WiFi dan kabel",
          },
        ],
      },
      {
        id: "alat",
        title: "Kalau tetap ingin memasang CCTV berkabel",
        paragraphs: [
          "Bisa saja, dan sebagian orang menikmatinya. Siapkan bor dengan mata yang sesuai dinding, tangga yang kokoh, tang, penarik kabel, dan alat ukur panjang. Konektor BNC juga butuh latihan, karena sambungan yang longgar membuat gambar bergaris.",
          "Urutannya: tentukan titik, uji semua kamera di lantai bersama DVR, tarik kabel, pasang kamera, lalu atur DVR dan HP. Jangan membalik urutan kedua dan ketiga. Kamera yang ternyata rusak setelah kabel tertanam akan menguras tenaga dua kali.",
          "Sisihkan satu akhir pekan penuh untuk empat kamera, dan jangan memulainya sendirian. Satu orang memegang tangga, satu orang bekerja di atas.",
        ],
        links: [
          {
            href: "/blog/persiapan-sebelum-pasang-cctv/",
            label: "Persiapan sebelum pasang",
          },
        ],
      },
      {
        id: "sulit",
        title: "Bagian yang sering diremehkan",
        paragraphs: [
          "Plafon adalah yang pertama. Tidak semua plafon bisa diinjak, dan rangka kayunya tidak selalu terlihat. Yang kedua adalah listrik: mengebor dinding tanpa tahu jalur kabelnya berbahaya. Matikan listrik di panel sebelum mengebor di dekat sakelar dan stopkontak.",
          "Yang ketiga adalah sudut kamera. Titik yang tampak bagus dari bawah belum tentu bagus di layar. Teknisi memeriksa gambarnya sambil kamera masih dipegang, dan Anda bisa meniru cara itu dengan membuka aplikasi di HP.",
        ],
        image: {
          src: "/images/teknisi-menarik-kabel-kamera-di-plafon.webp",
          alt: "Teknisi di atas tangga menarik kabel kamera lewat lubang plafon",
          width: 960,
          height: 615,
          caption: "Menarik kabel lewat plafon butuh tangga, alat, dan orang kedua. Dokumentasi pekerjaan tim kami.",
        },
      },
      {
        id: "biaya",
        title: "Membandingkan biayanya dengan jujur",
        paragraphs: [
          "Hitung semuanya, bukan hanya harga kamera. Untuk memasang sendiri, tambahkan bor kalau belum punya, konektor cadangan, kabel yang terbuang, dan waktu Anda. Untuk memakai jasa, tanyakan apa saja yang sudah termasuk.",
          "Ada jalan tengahnya. Beli perangkat sendiri, lalu bayar jasa pasangnya saja. Cocokkan dulu kamera dan DVR sebelum membeli, karena teknisi tidak bisa memperbaiki perangkat yang memang tidak saling mendukung.",
        ],
        links: [
          {
            href: "/harga-pasang-cctv/",
            label: "Harga paket dan jasa pasang saja",
          },
          {
            href: "/paket-cctv/",
            label: "Isi paket yang sudah terpasang",
          },
        ],
      },
      {
        id: "garansi",
        title: "Siapa yang bertanggung jawab nanti",
        paragraphs: [
          "Kalau Anda memasang sendiri, garansi perangkat tetap ada di penjualnya. Namun kerusakan karena salah sambung atau air yang masuk ke konektor umumnya tidak ditanggung. Simpan kotak dan notanya.",
          "Kalau memakai jasa, tanyakan garansi pemasangannya secara tertulis. Di tempat kami, pemasangan bergaransi 3 bulan, terpisah dari garansi unit. Pertanyaan lain yang perlu diajukan ke penyedia mana pun kami kumpulkan di artikel terpisah.",
        ],
        links: [
          {
            href: "/blog/cara-memilih-jasa-pasang-cctv/",
            label: "Cara memilih jasa pasang CCTV",
          },
        ],
      },
      {
        id: "putuskan",
        title: "Tiga pertanyaan untuk memutuskan",
        paragraphs: [
          "Pertama, apakah semua titik bisa dijangkau tanpa naik ke atap? Kedua, apakah Anda siap memperbaikinya sendiri kalau ada kamera yang mati bulan depan? Ketiga, apakah Anda butuh rekaman yang tersimpan berhari-hari?",
          "Kalau dua jawaban pertama ya dan yang ketiga tidak, kerjakan sendiri. Kalau sebaliknya, minta survei dulu. Survei kami gratis di Jabodetabek dan tidak mewajibkan Anda memesan, jadi hasilnya tetap bisa dipakai sebagai bahan pertimbangan.",
        ],
        links: [
          {
            href: "/survei-lokasi-gratis/",
            label: "Survei lokasi gratis",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Apakah pasang CCTV sendiri lebih murah?",
        answer: "Untuk satu kamera WiFi, ya. Untuk empat kamera berkabel, selisihnya mengecil setelah alat, kabel terbuang, dan waktu ikut dihitung.",
      },
      {
        question: "Bisakah saya beli kamera sendiri lalu dipasangkan?",
        answer: "Bisa. Kami menerima jasa pasang saja, dengan bahan dihitung terpisah. Kirim tipe kamera dan DVR sebelum membeli.",
      },
      {
        question: "Alat apa yang dibutuhkan untuk memasang CCTV berkabel?",
        answer: "Bor, tangga, tang, penarik kabel, konektor cadangan, dan monitor untuk mengecek gambar. Sebaiknya dikerjakan dua orang.",
      },
    ],
    sources: [
      {
        label: "eufy: memasang sendiri atau memakai teknisi",
        href: "https://www.eufy.com/au/blogs/security-camera/professional-security-camera-installers",
      },
      {
        label: "Vivint: kelebihan dan kekurangan kamera pasang sendiri",
        href: "https://www.vivint.com/resources/article/pros-cons-diy-home-security-camera-system",
      },
    ],
    relatedSlugs: [
      "cctv-wifi-vs-kabel",
      "cara-memilih-jasa-pasang-cctv",
    ],
  },
  {
    slug: "berapa-kamera-cctv-untuk-rumah",
    title: "Berapa Kamera CCTV untuk Rumah? Ini Hitungannya",
    summary: "Berapa kamera CCTV untuk rumah? Umumnya 2 sampai 4 untuk satu lantai dan 4 sampai 8 untuk dua lantai. Hitung sendiri dari pintu dan jalur masuk rumah.",
    category: "Persiapan pasang",
    status: "published",
    keyword: "berapa kamera cctv untuk rumah",
    breadcrumbLabel: "Jumlah kamera",
    date: "2026-12-31",
    image: {
      src: "/images/monitor-cctv-rumah-8-kamera-pagar-dan-halaman.webp",
      alt: "Monitor CCTV rumah dengan gambar pagar depan yang besar dan beberapa kamera lain di sekelilingnya",
      width: 960,
      height: 467,
      caption: "Rumah dengan 8 kamera. Pagar depan ditampilkan paling besar karena paling sering dilihat. Contoh pekerjaan kami di Jabodetabek.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "jawaban-singkat",
        title: "Patokan awal",
        paragraphs: [
          "Rumah satu lantai umumnya memakai 2 sampai 4 kamera, dan rumah dua lantai 4 sampai 8 kamera. Itu acuan yang kami pakai sebelum survei. Angka akhirnya bisa berubah setelah melihat bentuk rumahnya.",
          "Luas rumah ternyata bukan penentu utama. Rumah kecil di sudut jalan bisa butuh lebih banyak kamera daripada rumah besar yang diapit tetangga, karena sisi yang terbuka lebih banyak. Yang dihitung adalah jalan masuknya.",
        ],
      },
      {
        id: "hitung",
        title: "Hitung dalam sepuluh menit",
        paragraphs: [
          "Ambil kertas, gambar denah kasar rumah Anda, lalu berjalan mengelilinginya dari luar. Beri tanda silang di setiap tempat yang bisa dilewati orang untuk masuk: pagar, pintu depan, pintu dapur, pintu garasi, dan jendela rendah yang tidak berteralis.",
          "Setelah itu, gabungkan tanda yang berdekatan. Pagar dan carport biasanya bisa dilihat dari satu titik. Pintu dapur dan tempat jemur juga sering muat dalam satu gambar. Jumlah kelompok yang tersisa adalah jumlah kamera luar Anda.",
          "Terakhir, tambahkan satu kamera di dalam, di tempat yang dilewati semua orang. Pilihannya ruang keluarga, kaki tangga, atau lorong menuju kamar. Kalau ada orang yang lolos dari kamera luar, kamera ini yang mencatatnya.",
        ],
        links: [
          {
            href: "/pasang-cctv-rumah/",
            label: "Titik kamera di rumah",
          },
        ],
      },
      {
        id: "dua-kamera",
        title: "Kapan 2 kamera sudah cukup",
        paragraphs: [
          "Dua kamera cukup untuk rumah kontrakan, rumah petak, dan rumah kecil yang hanya punya satu pintu. Satu menghadap pintu depan, satu di dalam ruangan. Rumah deret yang bagian belakangnya menempel ke rumah lain juga termasuk di sini.",
          "Batasnya jelas: begitu ada pintu kedua, dua kamera mulai kurang. Dari pengalaman kami, paket 2 kamera sering dinaikkan menjadi 4 setelah survei supaya tidak ada sisi yang luput.",
        ],
        links: [
          {
            href: "/harga-pasang-cctv-2-kamera/",
            label: "Harga dan isi paket 2 kamera",
          },
        ],
      },
      {
        id: "empat-kamera",
        title: "Pembagian untuk 3 dan 4 kamera",
        paragraphs: [
          "Dengan tiga kamera, dahulukan garasi, teras, dan ruang tamu. Susunan ini cocok untuk rumah yang mobil dan motornya diparkir di depan. Sisi belakang belum terpantau, jadi pastikan pintu dapur punya kunci yang baik.",
          "Kamera keempat hampir selalu lebih berguna di belakang. Pintu dapur dan tempat jemur jarang dilihat orang, dan dari sana seseorang bisa masuk tanpa terlihat dari jalan.",
        ],
        image: {
          src: "/images/monitor-cctv-rumah-3-kamera-garasi-dan-teras.webp",
          alt: "Monitor CCTV menampilkan garasi, ruang tamu, dan teras rumah, dengan satu kanal bertuliskan NO VIDEO",
          width: 960,
          height: 469,
          caption: "Tiga kamera di garasi, ruang tamu, dan teras. Kanal keempat masih kosong untuk ditambah nanti. Pelat dan orang diburamkan.",
        },
        links: [
          {
            href: "/blog/posisi-pemasangan-cctv-rumah/",
            label: "Letak setiap kamera di rumah",
          },
          {
            href: "/harga-pasang-cctv-4-kamera/",
            label: "Harga pasang CCTV 4 kamera",
          },
        ],
      },
      {
        id: "delapan-kamera",
        title: "Kapan perlu 6 sampai 8 kamera",
        paragraphs: [
          "Tambahan kamera masuk akal kalau rumah punya dua lantai dengan balkon, halaman samping, garasi terpisah, atau usaha di bagian depan. Setiap tambahan harus menjawab satu pertanyaan yang belum terjawab. Kalau Anda tidak bisa menyebutkan pertanyaannya, kamera itu belum diperlukan.",
          "Ingat juga bahwa lebih banyak kamera berarti hard disk lebih cepat penuh dan lebih banyak gambar yang harus dilihat. Delapan kamera yang letaknya tepat lebih berguna daripada dua belas kamera yang saling tumpang tindih.",
        ],
        links: [
          {
            href: "/harga-pasang-cctv-8-kamera/",
            label: "Paket CCTV 8 kamera",
          },
        ],
      },
      {
        id: "kesalahan",
        title: "Kesalahan yang membuat jumlahnya salah",
        paragraphs: [
          "Kesalahan pertama adalah menghitung per ruangan. Satu kamera tidak bisa menembus dinding, tetapi tidak semua ruangan perlu dipantau. Kamar tidur dan kamar mandi jelas tidak perlu, dan ruang makan sering bisa dilewati.",
          "Kesalahan kedua adalah mengandalkan satu kamera untuk area yang terlalu panjang. Kamera 2MP kami perkirakan jernih sampai sekitar 10 meter. Halaman yang lebih panjang butuh kamera kedua di tengah atau kamera 5MP.",
          "Kesalahan ketiga adalah membeli perekam yang pas-pasan. DVR 4 kanal dengan 4 kamera tidak menyisakan tempat. Kalau ada kemungkinan menambah garasi atau lantai dua, pilih perekam dengan kanal lebih banyak sejak awal.",
        ],
        links: [
          {
            href: "/blog/perbedaan-cctv-2mp-dan-5mp/",
            label: "Kapan perlu 5MP",
          },
          {
            href: "/tambah-kamera-cctv/",
            label: "Menambah kamera ke DVR lama",
          },
        ],
      },
      {
        id: "tidak-perlu",
        title: "Kalau ternyata cukup satu",
        paragraphs: [
          "Sebagian orang hanya ingin melihat bayi, hewan peliharaan, atau orang tua di satu ruangan. Untuk itu Anda tidak perlu paket dan tidak perlu teknisi. Satu kamera WiFi yang dipasang sendiri sudah menjawab kebutuhannya.",
          "Kalau Anda masih bimbang soal jumlah kamera di rumah, kirim foto depan, samping, dan belakang rumah. Dari tiga foto itu biasanya sudah terlihat jumlah awalnya, lalu survei yang memastikan.",
        ],
        links: [
          {
            href: "/survei-lokasi-gratis/",
            label: "Survei lokasi gratis",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Apakah satu CCTV bisa untuk dua ruangan?",
        answer: "Hanya kalau kedua ruangan terbuka satu sama lain, misalnya ruang tamu dan ruang makan tanpa sekat. Kamera tidak bisa melihat menembus dinding.",
      },
      {
        question: "Lebih baik menambah kamera atau memilih 5MP?",
        answer: "Tambah kamera kalau ada sisi rumah yang belum terlihat. Pilih 5MP kalau satu area sudah terlihat tetapi jaraknya terlalu jauh.",
      },
      {
        question: "Bisakah mulai dari 2 kamera lalu ditambah?",
        answer: "Bisa, selama DVR masih punya kanal kosong. Pilih DVR dengan kanal lebih banyak kalau Anda sudah berencana menambah.",
      },
    ],
    sources: [
      {
        label: "detikProperti: titik pemasangan CCTV di rumah",
        href: "https://www.detik.com/properti/berita/d-7091727/6-titik-terbaik-pasang-cctv-di-rumah",
      },
      {
        label: "Bob Vila: langkah memasang kamera keamanan",
        href: "https://bobvila.com/articles/how-to-install-security-cameras",
      },
    ],
    relatedSlugs: ["persiapan-sebelum-pasang-cctv", "cctv-indoor-dan-outdoor", "tinggi-pemasangan-cctv"],
  },
  {
    slug: "dvr-cctv-bunyi-terus",
    title: "DVR CCTV Bunyi Terus: Penyebab dan Solusi",
    summary: "DVR CCTV bunyi terus berarti ada peringatan, paling sering soal hard disk. Kenali penyebabnya, simpan rekaman dulu, lalu matikan bunyinya dengan aman.",
    category: "Perawatan",
    status: "published",
    keyword: "dvr cctv bunyi",
    breadcrumbLabel: "DVR berbunyi",
    date: "2026-12-31",
    image: {
      src: "/images/ilustrasi-dvr-cctv-dengan-lampu-indikator.webp",
      alt: "DVR CCTV hitam dengan lampu POWER menyala dan tulisan HDD serta ALARM di panel depan",
      width: 800,
      height: 240,
      caption: "Ilustrasi. Perhatikan lampu HDD dan ALARM di panel depan saat DVR berbunyi.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "arti-bunyi",
        title: "Bunyi itu peringatan, bukan kerusakan speaker",
        paragraphs: [
          "DVR CCTV bunyi terus karena alat itu menemukan masalah dan ingin Anda memeriksanya. Yang paling perlu dicurigai adalah hard disk, karena kalau hard disk bermasalah, rekaman bisa berhenti tanpa Anda sadari.",
          "Jadi jangan langsung mencari cara membungkamnya. Kamera di layar bisa tampak normal walaupun tidak ada satu pun yang tersimpan. Cek dulu apakah rekaman hari ini bisa diputar ulang.",
        ],
      },
      {
        id: "langkah-pertama",
        title: "Yang dilakukan dalam lima menit pertama",
        paragraphs: [
          "Buka menu putar ulang di DVR, lalu cari rekaman satu jam yang lalu. Kalau ada, hard disk masih bekerja dan masalahnya mungkin di tempat lain. Kalau kosong, anggap rekaman sudah berhenti sejak bunyi itu mulai.",
          "Salin rekaman yang penting ke flashdisk sebelum mencoba apa pun. Setelah itu baru matikan DVR lewat menu, tunggu sebentar, dan nyalakan lagi. Kalau bunyinya hilang lalu muncul lagi keesokan harinya, penyebabnya belum selesai.",
          "Catat pesan yang tampil di layar. Satu foto pesan itu lebih membantu teknisi daripada penjelasan panjang.",
        ],
      },
      {
        id: "hard-disk",
        title: "Penyebab 1: hard disk",
        paragraphs: [
          "Buka menu penyimpanan atau HDD, lalu lihat statusnya. Kalau hard disk tidak muncul sama sekali, kabel di dalam DVR mungkin longgar atau hard disk sudah mati. Kalau muncul tetapi berstatus tidak normal, Hikvision menyarankan mematikan alat dan memasang ulang kabelnya sebelum mencoba memformat.",
          "Berhati-hatilah dengan tombol format atau inisialisasi. Keduanya menghapus seluruh rekaman. Pakai hanya setelah rekaman penting disalin, atau kalau hard disk memang baru dan masih kosong.",
          "DVR yang belum dipasangi hard disk juga bisa berbunyi terus. Ini wajar pada alat baru. Bunyinya berhenti setelah hard disk dipasang dan disiapkan lewat menu.",
        ],
        image: {
          src: "/images/kotak-perekam-dan-kamera-hikvision.webp",
          alt: "Tumpukan kotak kamera dan satu kotak perekam Hikvision",
          width: 800,
          height: 696,
          caption: "Tipe perekam tertulis di kotaknya. Siapkan nomor itu saat menanyakan hard disk yang cocok.",
        },
        links: [
          {
            href: "/jasa-service-cctv/",
            label: "Jasa service CCTV",
          },
        ],
      },
      {
        id: "jaringan",
        title: "Penyebab 2: jaringan dan percobaan masuk",
        paragraphs: [
          "Sebagian DVR berbunyi saat kabel internet terlepas, saat dua alat memakai alamat jaringan yang sama, atau saat ada yang salah memasukkan kata sandi berkali-kali. Rekaman biasanya tetap jalan dalam keadaan ini.",
          "Periksa kabel dari DVR ke router dan lampu di kedua ujungnya. Kalau router baru saja diganti, alamat jaringannya mungkin berubah. Kalau pesannya tentang percobaan masuk, ganti kata sandi DVR dan jangan memakai kata sandi bawaan.",
        ],
      },
      {
        id: "kamera",
        title: "Penyebab 3: gambar dari kamera hilang",
        paragraphs: [
          "DVR juga bisa memberi tahu ketika satu kamera berhenti mengirim gambar. Lihat layar: kanal yang bertuliskan NO VIDEO adalah sumbernya. Periksa adaptor dan konektor kamera itu lebih dulu.",
          "Kalau semua kamera hilang bersamaan, curigai power supply yang memberi listrik ke semuanya. Satu alat itu lebih mungkin rusak daripada empat kamera pada saat yang sama.",
        ],
        links: [
          {
            href: "/blog/penyebab-gambar-cctv-buram/",
            label: "Gambar bergaris atau NO VIDEO",
          },
        ],
      },
      {
        id: "mematikan",
        title: "Mematikan bunyi dengan benar",
        paragraphs: [
          "Setelah penyebabnya jelas, bunyi bisa diatur di menu DVR. Nama menunya berbeda per merek. Cari bagian Exception, Event, atau Alarm, lalu pilih jenis peringatannya dan hilangkan tanda di pilihan bunyi.",
          "Matikan satu jenis saja, misalnya peringatan jaringan kalau DVR memang tidak disambungkan ke internet. Biarkan peringatan hard disk tetap menyala. Itu satu-satunya cara DVR memberi tahu bahwa rekaman berhenti ketika tidak ada orang yang melihat layar.",
        ],
      },
      {
        id: "kapan-teknisi",
        title: "Kapan perlu memanggil teknisi",
        paragraphs: [
          "Kerjakan sendiri hal yang tidak perlu membuka alat: memutar ulang rekaman, memeriksa kabel jaringan, mengganti kata sandi, dan mengatur bunyi. Kalau hard disk perlu dilepas atau diganti dan Anda belum pernah melakukannya, minta bantuan.",
          "DVR yang masih bergaransi sebaiknya tidak dibuka. Hubungi pemasangnya dulu. Kalau DVR CCTV bunyi lagi setelah hard disk diganti, masalahnya bisa ada di kabel atau papan alatnya, dan itu perlu diuji satu per satu.",
          "Sebagai pencegahan, putar ulang rekaman secara acak sekali sebulan. Pilih tanggal minggu lalu, bukan hari ini. Cara ini menemukan hard disk yang mulai lemah sebelum Anda benar-benar membutuhkan rekamannya.",
        ],
        links: [
          {
            href: "/kontak/",
            label: "Hubungi tim kami",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Apakah DVR yang berbunyi masih merekam?",
        answer: "Belum tentu. Putar ulang rekaman satu jam terakhir. Kalau kosong, hard disk kemungkinan bermasalah dan perekaman sudah berhenti.",
      },
      {
        question: "Bolehkah bunyi DVR dimatikan saja?",
        answer: "Boleh setelah penyebabnya diketahui. Biarkan peringatan hard disk tetap menyala, supaya Anda tahu kalau perekaman berhenti.",
      },
      {
        question: "Apakah memformat hard disk menghapus rekaman?",
        answer: "Ya, semuanya. Salin rekaman yang penting ke flashdisk sebelum memformat atau melakukan inisialisasi.",
      },
    ],
    sources: [
      {
        label: "Hikvision: arti peringatan kesalahan hard disk",
        href: "https://supportusa.hikvision.com/support/solutions/articles/17000128918-audible-warning-is-saying-there-is-a-hdd-error",
      },
      {
        label: "Swann: DVR yang terus berbunyi",
        href: "https://support.swann.com/hc/en-us/articles/19750284545561-DVR-keeps-on-beeping-SwannView-Plus-recorders",
      },
      {
        label: "EZVIZ: perekam berbunyi tanpa hard disk",
        href: "https://support.ezviz.com/faq/article/Wired-kit-X5-keeps-beeping",
      },
    ],
    relatedSlugs: [
      "penyebab-gambar-cctv-buram",
      "perbedaan-dvr-dan-nvr",
    ],
  },
  {
    slug: "cara-melihat-cctv-dari-hp",
    title: "Cara Melihat CCTV dari HP lewat Aplikasi DVR",
    summary: "Cara melihat CCTV dari HP: sambungkan DVR ke internet, aktifkan layanan awannya, lalu pindai kode QR di aplikasi. Lengkap dengan solusi kalau offline.",
    category: "Pemakaian",
    status: "published",
    keyword: "cara melihat cctv dari hp",
    breadcrumbLabel: "CCTV di HP",
    date: "2026-12-31",
    image: {
      src: "/images/ilustrasi-melihat-gambar-kamera-dari-hp.webp",
      alt: "Tangan memegang HP yang menampilkan gambar ruang tamu dari kamera",
      width: 960,
      height: 508,
      caption: "Ilustrasi. Gambar di HP berasal dari kamera yang tersambung ke internet.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "syarat",
        title: "Tiga hal yang harus siap",
        paragraphs: [
          "CCTV bisa dibuka dari HP kalau DVR tersambung ke internet, layanan jarak jauhnya aktif, dan aplikasinya sesuai merek. HP Anda tidak perlu berada di jaringan WiFi yang sama. Data seluler juga bisa.",
          "Yang tersambung ke internet adalah DVR, bukan kameranya. Jadi Anda cukup menarik satu kabel LAN dari DVR ke router. Kalau router jauh, bicarakan jalurnya dengan pemasang sebelum membeli alat penguat sinyal.",
          "Pastikan dulu semua kamera tampil normal di monitor. Aplikasi hanya meneruskan apa yang ada di DVR. Kamera yang mati di monitor akan mati juga di HP.",
        ],
        image: {
          src: "/images/monitor-cctv-di-meja-untuk-cek-sebelum-ke-hp.webp",
          alt: "Monitor CCTV di atas meja menampilkan satu gambar besar dan beberapa kamera kecil",
          width: 960,
          height: 459,
          caption: "Cek semua kanal di monitor sebelum mengatur HP. Orang di rekaman diburamkan.",
        },
      },
      {
        id: "aplikasi",
        title: "Pilih aplikasi menurut merek",
        paragraphs: [
          "Perekam Hikvision memakai aplikasi Hik-Connect. Perekam HiLook memakai aplikasi HiLook, yang dulu bernama HiLookVision. Untuk merek lain, lihat nama aplikasinya di buku panduan atau di stiker DVR.",
          "Unduh hanya dari Play Store atau App Store, dan cek nama pengembangnya. Hindari berkas aplikasi yang dikirim lewat pesan, karena aplikasi itu akan memegang akses ke kamera rumah Anda.",
        ],
      },
      {
        id: "langkah",
        title: "Langkah menyambungkan DVR ke HP",
        paragraphs: [
          "Pertama, sambungkan DVR ke router dengan kabel LAN dan nyalakan. Buka menu jaringan di DVR lewat monitor, lalu cari bagian Platform Access. Aktifkan layanan Hik-Connect atau layanan sejenis di merek Anda, dan tunggu statusnya menjadi online.",
          "Kedua, buat kode verifikasi ketika diminta. Kode ini berbeda dengan kata sandi DVR. Tulis dan simpan, karena aplikasi akan menanyakannya.",
          "Ketiga, buat akun di aplikasi dengan nomor HP atau email yang aktif. Tekan tanda tambah, lalu pindai kode QR di stiker DVR atau di menu jaringan tadi. Kalau kodenya tidak terbaca, ketik nomor serinya.",
          "Keempat, masukkan kode verifikasi dan beri nama perangkat, misalnya Rumah atau Toko. Setelah gambar muncul, matikan WiFi di HP dan coba lagi dengan data seluler. Kalau tetap terbuka, sambungannya sudah benar.",
        ],
      },
      {
        id: "rekaman",
        title: "Membuka rekaman lama",
        paragraphs: [
          "Pilih kamera, lalu cari menu putar ulang atau playback. Pilih tanggalnya dan geser garis waktu ke jam yang dicari. Rekaman ini diambil dari hard disk DVR, jadi DVR harus menyala dan tersambung.",
          "Untuk menyimpan bukti, jangan hanya merekam layar HP. Unduh potongannya dari aplikasi, atau salin langsung dari DVR ke flashdisk supaya kualitasnya tidak turun. Lakukan secepatnya, sebab rekaman lama akan tertimpa ketika hard disk penuh.",
        ],
        links: [
          {
            href: "/blog/deteksi-gerak-cctv/",
            label: "Mengatur deteksi gerak CCTV",
          },
        ],
      },
      {
        id: "keluarga",
        title: "Berbagi akses dengan keluarga",
        paragraphs: [
          "Pakai fitur berbagi di aplikasi, dan minta anggota keluarga membuat akunnya sendiri. Dengan begitu Anda bisa mencabut akses satu orang tanpa mengganti semuanya.",
          "Jangan membagikan kata sandi utama DVR. Satu DVR umumnya hanya bisa terikat ke satu akun pemilik, jadi buat akun itu atas nama pemilik rumah. Akun atas nama teknisi atau karyawan akan menyulitkan Anda kalau orangnya sudah tidak bisa dihubungi.",
        ],
        links: [
          {
            href: "/jasa-setting-cctv-ke-hp/",
            label: "Jasa setting CCTV ke HP",
          },
          {
            href: "/blog/cctv-banyak-cabang/",
            label: "Memantau CCTV banyak cabang",
          },
        ],
      },
      {
        id: "offline",
        title: "Kalau tertulis offline",
        paragraphs: [
          "Mulai dari yang sederhana. Buka internet di HP lain yang memakai WiFi rumah. Kalau tidak jalan, masalahnya ada di internet, bukan di CCTV. Nyalakan ulang router, tunggu beberapa menit, lalu cek lagi.",
          "Kalau internet normal, lihat lampu di lubang kabel LAN DVR. Lampu yang mati berarti kabel longgar atau rusak. Setelah itu, periksa menu Platform Access dan pastikan statusnya masih online.",
          "Gambar yang tersendat biasanya karena unggah internet di rumah lambat. Pilih kualitas gambar yang lebih rendah di aplikasi, dan buka satu kamera saja. CCTV tetap merekam ke hard disk walaupun HP sedang tidak bisa membukanya.",
        ],
        links: [
          {
            href: "/blog/cctv-tanpa-internet/",
            label: "CCTV saat internet mati",
          },
          {
            href: "/jasa-service-cctv/",
            label: "Bantuan servis CCTV",
          },
        ],
      },
      {
        id: "aman",
        title: "Jaga aksesnya",
        paragraphs: [
          "Ganti kata sandi bawaan DVR, dan pakai kata sandi yang berbeda dari akun lain. Hapus akses dari HP lama sebelum dijual. Kalau HP hilang, masuk dari HP lain dan ganti kata sandi akunnya hari itu juga.",
          "Di paket kami, setting ke HP sudah termasuk dan teknisi mengajarkan cara membuka rekaman. Jadi langkah di halaman ini berguna terutama kalau Anda mengganti HP, mengganti router, atau memasang CCTV sendiri.",
        ],
        links: [
          {
            href: "/blog/cctv-diretas/",
            label: "Mencegah CCTV diretas",
          },
          {
            href: "/paket-cctv/",
            label: "Isi paket CCTV kami",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Apakah CCTV bisa dilihat dari HP tanpa WiFi?",
        answer: "HP boleh memakai data seluler, tetapi DVR di lokasi tetap harus tersambung ke internet.",
      },
      {
        question: "Aplikasi apa untuk melihat CCTV Hikvision?",
        answer: "Hik-Connect untuk Hikvision dan HiLook untuk perekam HiLook. Keduanya ada di Play Store dan App Store.",
      },
      {
        question: "Kenapa CCTV di HP tertulis offline?",
        answer: "Biasanya internet di lokasi mati, kabel LAN DVR longgar, atau layanan jarak jauh di DVR tidak aktif. Periksa menurut urutan itu.",
      },
    ],
    sources: [
      {
        label: "Hikvision: mengaktifkan layanan Hik-Connect di perangkat",
        href: "https://www.hikvision.com/content/dam/hikvision/en/support/faq/How-to-Enable-Hik-Connect-Service-in-Device.pdf",
      },
      {
        label: "Hikvision Indonesia: aplikasi HiLook",
        href: "https://www.hikvision.com/id/support/download/software/hilook-app/",
      },
    ],
    relatedSlugs: ["cctv-tanpa-internet", "cara-menyalin-rekaman-cctv", "aturan-pasang-cctv"],
  },
  {
    slug: "cara-memilih-jasa-pasang-cctv",
    title: "Cara Memilih Jasa Pasang CCTV yang Jelas",
    summary: "Cara memilih jasa pasang CCTV: minta rincian isi paket, cek garansi tertulis, dan tanyakan biaya kabel. Simak pertanyaan sebelum Anda setuju memesan.",
    category: "Persiapan pasang",
    status: "published",
    keyword: "cara memilih jasa pasang cctv",
    breadcrumbLabel: "Memilih jasa pasang",
    date: "2026-12-30",
    image: {
      src: "/images/kotak-kamera-dan-dvr-hikvision-sebelum-dipasang.webp",
      alt: "Tumpukan kotak kamera Hikvision 2MP, DVR, power supply, dan konektor sebelum dipasang",
      width: 860,
      height: 675,
      caption: "Perangkat sebelum dipasang. Merek dan tipe di kotak bisa dicocokkan dengan penawaran.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "minta-rincian",
        title: "Mulai dari rincian, bukan dari harga termurah",
        paragraphs: [
          "Dua penawaran dengan jumlah kamera sama bisa berbeda isinya. Satu sudah memuat hard disk dan kabel, yang lain belum. Karena itu, minta rinciannya dulu sebelum membandingkan angka totalnya.",
          "Penawaran yang baik menyebut merek dan tipe kamera, jenis perekam, kapasitas hard disk, panjang kabel, dan ongkos pasang. Kalau yang tertulis hanya jumlah kamera dan harga, Anda belum tahu apa yang dibeli. Mintalah versi tertulis, cukup lewat WhatsApp.",
          "Perhatikan juga kata yang kabur, misalnya kamera setara atau DVR standar. Tanyakan tipe pastinya. Tipe itu nanti bisa Anda cocokkan dengan kotak barang yang datang.",
          "Waspadai penawaran yang meminta keputusan hari itu juga. Kamera yang sama masih bisa dibeli minggu depan. Pakai waktunya untuk menanyakan hal yang belum tertulis, misalnya apakah harga sudah termasuk pengaturan di HP dan apakah monitor ikut di dalam paket.",
        ],
        links: [
          {
            href: "/paket-cctv/",
            label: "Contoh rincian isi paket CCTV",
          },
        ],
      },
      {
        id: "pertanyaan-biaya",
        title: "Tanyakan biaya yang bisa bertambah",
        paragraphs: [
          "Kabel adalah tambahan yang paling umum. Tanyakan berapa meter yang sudah termasuk dan berapa tarif per meter kalau kurang. Tanyakan juga siapa yang mengukur dan kapan, supaya angkanya tidak baru muncul setelah pemasangan selesai.",
          "Lalu tanyakan cara bayarnya. Untuk pekerjaan kecil, ada yang dibayar setelah pemasangan. Untuk jumlah kamera yang banyak, uang muka itu wajar. Yang perlu jelas adalah jumlahnya, kapan sisanya dibayar, dan apa yang terjadi kalau Anda membatalkan.",
          "Sebagai pembanding, paket 2 sampai 8 kamera di tempat kami dibayar setelah pemasangan. Mulai 9 kamera, ada uang muka 50 persen.",
        ],
        links: [
          {
            href: "/harga-pasang-cctv/",
            label: "Faktor yang menentukan harga pasang",
          },
        ],
      },
      {
        id: "survei",
        title: "Lihat cara mereka menentukan jumlah kamera",
        paragraphs: [
          "Jumlah kamera ditentukan oleh survei, bukan tebakan. Orang yang langsung menyebut angka tanpa bertanya soal denah, pintu, dan lampu sedang menjual paket, belum menjawab kebutuhan Anda.",
          "Saat survei, perhatikan apakah mereka menanyakan apa yang ingin Anda lihat di rekaman. Perhatikan juga apakah mereka berani menyarankan jumlah yang lebih sedikit. Tanyakan apakah surveinya berbayar dan apakah Anda wajib memesan setelahnya.",
        ],
        links: [
          {
            href: "/survei-lokasi-gratis/",
            label: "Yang diperiksa saat survei kami",
          },
        ],
      },
      {
        id: "garansi",
        title: "Bedakan garansi barang dan garansi pemasangan",
        paragraphs: [
          "Garansi barang menanggung kerusakan perangkat. Garansi pemasangan menanggung pekerjaan teknisi, misalnya konektor yang longgar atau kamera yang bergeser. Dua hal ini sering disebut dengan satu kata, padahal masa berlakunya bisa berbeda.",
          "Tanyakan berapa lama masing-masing, siapa yang dihubungi, dan apa yang tidak ditanggung. Tanyakan juga siapa yang menanggung ongkos kunjungan dan bongkar pasang kalau kamera harus dikirim untuk diperbaiki. Bagian ini jarang disebut di awal, padahal bisa menjadi biaya kedua setelah barangnya sendiri diganti gratis. Minta jawabannya tertulis bersama lama garansinya. Simpan nota dan foto kotak perangkatnya. Di tempat kami, garansi unit Loewix 1 tahun, HiLook dan Hikvision 2 tahun, sedangkan garansi pemasangan 3 bulan.",
        ],
      },
      {
        id: "cek-identitas",
        title: "Cek siapa yang akan datang",
        paragraphs: [
          "Pastikan ada alamat dan nomor telepon yang bisa dihubungi. Cocokkan alamat di situs dengan yang ada di peta. Kalau mereka menunjukkan foto pekerjaan, tanyakan tempat seperti apa itu dan masalah apa yang diselesaikan. Orang yang mengerjakannya sendiri biasanya bisa bercerita.",
          "Ulasan membantu, tetapi baca isinya, bukan hanya jumlah bintangnya. Ulasan yang menyebut jenis bangunan dan masalahnya lebih berguna daripada pujian pendek.",
          "Tanyakan juga apa yang terjadi setelah pemasangan. Kalau ada kamera mati tiga bulan kemudian, nomor mana yang dihubungi dan apa yang perlu Anda kirim? Jawaban yang jelas untuk pertanyaan ini lebih menenangkan daripada janji bahwa barangnya tidak akan rusak.",
        ],
        links: [
          {
            href: "/tentang/",
            label: "Siapa tim PasangCCTV",
          },
        ],
      },
      {
        id: "serah-terima",
        title: "Yang harus Anda terima di hari pemasangan",
        paragraphs: [
          "Sebelum teknisi pulang, buka semua kamera satu per satu di layar. Minta seseorang berjalan melewati setiap titik, lalu putar ulang rekamannya. Gambar langsung yang bagus belum membuktikan rekamannya tersimpan.",
          "Pastikan Anda memegang sendiri akun dan kata sandinya. Ganti kata sandi bawaan. Minta teknisi menunjukkan cara mencari rekaman menurut tanggal dan jam, lalu coba sendiri sekali di depan mereka.",
          "Catat letak setiap kamera dan jalur kabelnya, atau foto sebelum plafon ditutup. Catatan itu akan dibutuhkan kalau suatu hari Anda merenovasi rumah atau meminta orang lain memperbaiki sistemnya.",
        ],
        image: {
          src: "/images/monitor-cctv-taman-dan-kolam-saat-dicek.webp",
          alt: "Monitor menampilkan delapan rekaman CCTV taman, area kolam renang, dan ruang dalam",
          width: 960,
          height: 290,
          caption: "Memeriksa semua kamera di satu layar sebelum serah terima. Titik yang salah arah langsung terlihat.",
        },
      },
      {
        id: "tidak-perlu",
        title: "Kapan Anda tidak perlu memakai jasa?",
        paragraphs: [
          "Kalau hanya butuh satu kamera di dalam ruangan dan tidak perlu rekaman di DVR, kamera WiFi yang dipasang sendiri sudah cukup. Uang untuk jasa pasang lebih baik disimpan.",
          "Kalau butuh beberapa titik dan kabelnya harus rapi, pakai daftar di atas sebagai cara memilih jasa pasang CCTV. Tanyakan hal yang sama ke dua atau tiga tempat, termasuk ke kami, lalu bandingkan jawabannya.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah harga termurah selalu buruk?",
        answer: "Tidak selalu. Bandingkan dulu isinya: tipe kamera, hard disk, panjang kabel, dan garansinya. Harga murah dengan isi yang jelas lebih aman daripada harga mahal tanpa rincian.",
      },
      {
        question: "Apakah wajar kalau diminta uang muka?",
        answer: "Wajar untuk jumlah kamera yang banyak. Pastikan jumlahnya, waktu pelunasan, dan aturan pembatalannya tertulis.",
      },
      {
        question: "Apa yang harus diminta setelah pemasangan?",
        answer: "Nota, keterangan garansi, akun dan kata sandi, serta penjelasan cara membuka rekaman.",
      },
    ],
    sources: [
      {
        label: "NEREJ: pertanyaan untuk penyedia CCTV",
        href: "https://nerej.com/make-sure-you-get-the-most-out-of-your-video-surveillance-investment-and-your-installer",
      },
      {
        label: "Midland Fire: tanda bahaya saat memilih pemasang CCTV",
        href: "https://www.midlandfiresecurity.co.uk/security-insights/how-to-choose-the-right-commercial-cctv-installer-for-your-business/",
      },
    ],
    relatedSlugs: [
      "persiapan-sebelum-pasang-cctv",
      "cctv-wifi-vs-kabel",
    ],
  },
  {
    slug: "persiapan-sebelum-pasang-cctv",
    title: "Persiapan Sebelum Pasang CCTV di Rumah dan Toko",
    summary: "Persiapan sebelum pasang CCTV: tentukan area yang dipantau, ukur jalur kabel, siapkan stopkontak dan internet, lalu bereskan izin sebelum teknisi datang.",
    category: "Persiapan pasang",
    status: "published",
    keyword: "persiapan sebelum pasang cctv",
    breadcrumbLabel: "Persiapan pasang CCTV",
    date: "2026-12-30",
    image: {
      src: "/images/sudut-kamera-teras-dan-pagar-rumah.webp",
      alt: "Rekaman CCTV teras rumah dengan pilar, pagar besi, dan jalan di depannya",
      width: 960,
      height: 540,
      caption: "Satu sudut yang mencakup teras, pagar, dan jalan di depan rumah. Orang di jalan diburamkan.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "tujuan",
        title: "Tulis dulu apa yang ingin dilihat",
        paragraphs: [
          "Tulis kejadian yang ingin Anda ketahui, bukan nama ruangannya. Contohnya siapa yang membuka pagar, kapan paket diletakkan di teras, atau siapa yang masuk gudang. Dari kalimat itu, letak dan arah kamera jadi lebih mudah ditentukan.",
          "Urutkan dari yang paling penting. Kalau anggaran hanya cukup untuk sebagian, Anda sudah tahu titik mana yang didahulukan. Pintu masuk hampir selalu berada di urutan atas.",
        ],
        links: [
          {
            href: "/pasang-cctv-rumah/",
            label: "Titik kamera yang umum di rumah",
          },
        ],
      },
      {
        id: "denah",
        title: "Buat denah sederhana",
        paragraphs: [
          "Denah tidak perlu rapi. Gambar kotak untuk tiap ruangan, lalu tandai pintu, jendela besar, tangga, dan pagar. Beri tanda di titik yang ingin dipasangi kamera dan arah hadapnya.",
          "Berdirilah di titik itu dan lihat sekeliling. Catat apa yang menghalangi pandangan, seperti lemari tinggi, tirai, tanaman, atau tiang. Barang yang sering berpindah juga perlu dicatat, karena bisa menutup kamera di kemudian hari.",
        ],
        image: {
          src: "/images/sudut-kamera-dapur-terhalang-barang-tinggi.webp",
          alt: "Rekaman CCTV sudut dapur dengan tangga lipat, lemari pendingin, dan keranjang di lantai",
          width: 960,
          height: 540,
          caption: "Lemari dan tangga yang bersandar menutup sebagian ruangan. Cek hal seperti ini sebelum menentukan letak kamera.",
        },
      },
      {
        id: "kabel-listrik",
        title: "Ukur kabel dan cari tempat perekam",
        paragraphs: [
          "Saran kami, ukur jarak kabel dulu sebelum memilih paket. Ikuti jalurnya: dari kamera naik ke plafon, menyusuri ruangan, lalu turun ke tempat perekam. Tambahkan sedikit kelebihan untuk belokan dan sambungan.",
          "Tempat perekam sebaiknya kering, punya sirkulasi udara, dekat stopkontak, dan tidak mudah dijangkau tamu. Di dalam lemari yang tertutup rapat, perekam bisa kepanasan. Di dekat pintu depan, perekam mudah dibawa pergi.",
          "Cek juga apakah stopkontaknya ikut mati saat sakelar tertentu dimatikan. Hal ini sering terjadi di toko yang mematikan semua listrik ketika tutup.",
        ],
        links: [
          {
            href: "/blog/kabel-cctv-rapi/",
            label: "Merencanakan jalur kabel",
          },
          {
            href: "/blog/tempat-dvr-cctv/",
            label: "Tempat menyimpan DVR",
          },
          {
            href: "/blog/kabel-cctv-coaxial-vs-utp/",
            label: "Jenis kabel untuk kamera Anda",
          },
        ],
      },
      {
        id: "internet",
        title: "Siapkan internet kalau ingin dipantau dari HP",
        paragraphs: [
          "Rekaman di DVR tetap berjalan tanpa internet, tetapi melihatnya dari luar rumah butuh sambungan. Catat letak router dan pastikan masih ada lubang LAN yang kosong. Siapkan juga nama dan kata sandi WiFi untuk mengatur HP Anda.",
          "Tentukan siapa saja yang boleh melihat kamera. Lebih baik memutuskan hal ini sebelum hari pemasangan daripada membagikan satu akun ke semua orang.",
        ],
        links: [
          {
            href: "/blog/cctv-tanpa-internet/",
            label: "Yang tetap jalan tanpa internet",
          },
        ],
      },
      {
        id: "izin",
        title: "Bereskan izin dan beri tahu penghuni",
        paragraphs: [
          "Kalau bangunannya sewa, minta izin pemilik untuk mengebor dan menarik kabel. Di apartemen, ruko sewa, atau gedung kantor, tanyakan aturan pengelola dan jam kerja yang diperbolehkan.",
          "Beri tahu orang yang tinggal atau bekerja di sana. Jangan arahkan kamera ke kamar mandi, kamar tidur orang lain, atau bagian dalam rumah tetangga. Kalau jalan di depan rumah ikut terekam, cukupkan sampai bagian yang Anda perlukan.",
        ],
      },
      {
        id: "hari-h",
        title: "Persiapan di hari pemasangan",
        paragraphs: [
          "Kosongkan area di bawah titik kamera supaya tangga bisa berdiri dengan aman. Tutup barang yang mudah kena debu bor. Pastikan ada orang yang bisa membuka semua ruangan dan memutuskan kalau letak kamera perlu digeser.",
          "Tunjukkan jalur pipa air dan kabel listrik di dinding kalau Anda tahu. Sediakan waktu di akhir pemasangan untuk mencoba rekaman dan mengatur HP. Bagian ini jangan dilewati meskipun hari sudah sore.",
          "Simpan kotak, nota, dan kartu garansi di satu tempat. Nomor seri di kotak sering ditanyakan saat mengajukan garansi, jadi foto juga labelnya sebelum kotaknya dibuang.",
        ],
        links: [
          {
            href: "/survei-lokasi-gratis/",
            label: "Minta survei lokasi",
          },
        ],
      },
      {
        id: "tidak-perlu",
        title: "Kapan persiapan ini tidak diperlukan?",
        paragraphs: [
          "Kalau Anda hanya memasang satu kamera WiFi di dalam ruangan tanpa DVR, cukup siapkan stopkontak dan sinyal WiFi yang kuat. Anda tidak perlu denah, survei, atau jasa pasang.",
          "Untuk beberapa kamera dengan perekam, persiapan sebelum pasang CCTV seperti ini membuat pembicaraan dengan teknisi lebih singkat. Anda juga lebih mudah menilai apakah sarannya masuk akal.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah harus punya denah bangunan?",
        answer: "Tidak harus denah resmi. Sketsa tangan yang menandai pintu, tangga, dan tempat perekam sudah cukup untuk pembicaraan awal.",
      },
      {
        question: "Apakah internet harus sudah terpasang?",
        answer: "Tidak. DVR tetap merekam tanpa internet. Sambungan dibutuhkan kalau Anda ingin melihat kamera dari HP saat berada di luar.",
      },
      {
        question: "Bolehkah memasang CCTV di rumah kontrakan?",
        answer: "Boleh kalau pemiliknya mengizinkan pengeboran dan penarikan kabel. Minta izinnya sebelum membeli paket.",
      },
    ],
    sources: [
      {
        label: "detikProperti: titik pemasangan CCTV di rumah",
        href: "https://www.detik.com/properti/berita/d-7091727/6-titik-terbaik-pasang-cctv-di-rumah",
      },
      {
        label: "Bob Vila: langkah memasang kamera keamanan",
        href: "https://bobvila.com/articles/how-to-install-security-cameras",
      },
    ],
    relatedSlugs: ["cara-memilih-jasa-pasang-cctv", "kabel-cctv-coaxial-vs-utp", "pasang-cctv-sendiri"],
  },
  {
    slug: "cctv-tanpa-internet",
    title: "CCTV Tanpa Internet: Apa yang Tetap Jalan?",
    summary: "CCTV tanpa internet tetap bisa merekam ke DVR dan dilihat di monitor. Yang berhenti adalah pantauan dari HP dan notifikasi. Simak cara menyiapkannya.",
    category: "Memilih perekam",
    status: "published",
    keyword: "cctv tanpa internet",
    breadcrumbLabel: "CCTV tanpa internet",
    date: "2026-12-30",
    image: {
      src: "/images/monitor-cctv-di-dudukan-dalam-ruangan.webp",
      alt: "Monitor di dudukan menampilkan 16 rekaman CCTV dari dalam dan luar bangunan",
      width: 960,
      height: 733,
      caption: "Dengan monitor yang tersambung ke perekam, semua kamera bisa dilihat di lokasi tanpa internet.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "jawaban",
        title: "Rekaman jalan terus, pantauan jarak jauh berhenti",
        paragraphs: [
          "Pada sistem kabel dengan DVR, gambar dari kamera langsung masuk ke perekam di tempat Anda dan disimpan di hard disk. Jalur itu tidak melewati internet. Selama listrik menyala dan perangkatnya sehat, rekaman tetap berjalan.",
          "Yang berhenti adalah semua hal yang membutuhkan sambungan ke luar. Anda tidak bisa membuka kamera dari kantor, dan notifikasi ke HP tidak terkirim. Setelah internet kembali, fungsi itu biasanya aktif lagi, dan rekaman selama gangguan tetap ada di hard disk.",
        ],
      },
      {
        id: "tetap-jalan",
        title: "Yang masih bisa dilakukan di lokasi",
        paragraphs: [
          "Anda bisa melihat semua kamera di monitor atau TV yang tersambung ke DVR. Rekaman lama bisa dicari menurut tanggal dan jam dengan tetikus. Kalau perlu bukti, potongan rekaman bisa disalin ke flashdisk dari menu perekam.",
          "Latih langkah itu sebelum ada kejadian. Cari rekaman kemarin sore, putar, lalu salin satu menit ke flashdisk dan buka di laptop. Saat benar-benar dibutuhkan, Anda tidak perlu belajar dari awal dalam keadaan panik.",
          "Pengaturan juga tetap bisa diubah, misalnya jadwal merekam atau nama kamera. Karena itu monitor kecil di dekat DVR berguna untuk tempat yang internetnya sering putus.",
        ],
        links: [
          {
            href: "/blog/perbedaan-dvr-dan-nvr/",
            label: "Cara kerja DVR dan NVR",
          },
        ],
      },
      {
        id: "berhenti",
        title: "Yang membutuhkan internet",
        paragraphs: [
          "Pantauan dari luar rumah, pemberitahuan gerakan ke HP, penyimpanan di cloud, dan pembaruan aplikasi semuanya memerlukan sambungan. Berbagi akses ke anggota keluarga lewat aplikasi juga begitu.",
          "Untuk rumah yang sering kosong, fungsi ini penting. Rekaman yang tersimpan memang berguna setelah kejadian, tetapi Anda baru tahu ada masalah ketika pulang. Pertimbangkan hal ini sebelum memutuskan tidak memasang internet.",
        ],
        image: {
          src: "/images/ilustrasi-pantau-cctv-lewat-aplikasi-hp.webp",
          alt: "Ilustrasi layar HP yang menampilkan empat kamera lewat aplikasi pemantau",
          width: 960,
          height: 524,
          caption: "Ilustrasi pantauan lewat aplikasi di HP. Bagian inilah yang membutuhkan internet.",
        },
      },
      {
        id: "kamera-wifi",
        title: "Kamera WiFi berbeda ceritanya",
        paragraphs: [
          "Banyak kamera WiFi bergantung pada aplikasi dan akun daring. Saat internet putus, sebagian masih merekam ke kartu memori, sebagian lagi berhenti merekam. Perilakunya berbeda menurut model.",
          "Sebelum membeli, cari di buku panduan bagian tentang rekaman saat luring. Setelah terpasang, uji sendiri: cabut kabel internet dari router selama beberapa menit, sambungkan lagi, lalu lihat apakah bagian itu terekam.",
        ],
        links: [
          {
            href: "/blog/cctv-wifi-vs-kabel/",
            label: "Beda CCTV WiFi dan kabel",
          },
        ],
      },
      {
        id: "jam",
        title: "Hal kecil yang sering terlupa: jam perekam",
        paragraphs: [
          "Perekam yang tidak pernah tersambung ke internet memakai jam di dalam perangkatnya. Jam itu bisa meleset sedikit demi sedikit. Akibatnya, rekaman kejadian jam sembilan bisa tercatat di jam yang berbeda.",
          "Cocokkan jam di layar DVR dengan jam di HP secara berkala, terutama setelah listrik padam lama. Kalau pernah berbeda, catat selisihnya sebelum menyalin rekaman untuk orang lain.",
        ],
      },
      {
        id: "pilihan-lokasi",
        title: "Pilihan untuk tempat tanpa jaringan",
        paragraphs: [
          "Untuk gudang, kebun, atau rumah yang belum dipasangi internet, sistem kabel dengan DVR dan monitor sudah cukup untuk merekam. Datang ke lokasi, buka rekaman, lalu salin yang diperlukan.",
          "Kalau kadang perlu melihat dari jauh, router dengan kartu seluler bisa menjadi jalan tengah. Cek dulu kekuatan sinyal di tempat DVR berada. Perhatikan juga kuotanya, karena menonton video terus-menerus menghabiskan banyak data.",
          "Yang tidak bisa digantikan adalah listrik. CCTV dengan DVR mati ketika listrik padam, kecuali perangkatnya tersambung ke sumber daya cadangan.",
        ],
        links: [
          {
            href: "/cctv-4g-tanpa-wifi/",
            label: "CCTV 4G tanpa WiFi",
          },
          {
            href: "/pasang-cctv-gudang/",
            label: "CCTV untuk gudang",
          },
          {
            href: "/paket-cctv/",
            label: "Paket kamera dengan DVR",
          },
        ],
      },
      {
        id: "tidak-perlu",
        title: "Kapan Anda tidak perlu DVR?",
        paragraphs: [
          "Kalau tujuan Anda hanya sesekali melihat satu ruangan dari HP dan rekaman tidak penting, kamera WiFi lebih sederhana. Tentu saja kamera itu butuh internet.",
          "CCTV tanpa internet lebih cocok kalau yang Anda utamakan adalah rekaman yang tersimpan di tempat sendiri. Tentukan dulu mana yang lebih penting, melihat dari jauh atau menyimpan rekaman, baru pilih alatnya.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah DVR butuh internet untuk merekam?",
        answer: "Tidak. DVR menyimpan rekaman ke hard disk di dalamnya. Internet dipakai untuk melihat kamera dari luar dan menerima notifikasi.",
      },
      {
        question: "Apakah rekaman hilang saat internet putus?",
        answer: "Tidak pada sistem dengan DVR, selama perangkat tetap menyala. Pada kamera WiFi, periksa modelnya, karena ada yang berhenti merekam.",
      },
      {
        question: "Bisakah melihat CCTV dari HP tanpa internet di rumah?",
        answer: "Dari luar rumah tidak bisa. Saat Anda berada di jaringan lokal yang sama dengan perekam, sebagian perangkat masih bisa dibuka.",
      },
    ],
    sources: [
      {
        label: "Swann: fungsi DVR dan NVR tanpa internet",
        href: "https://support.swann.com/hc/en-us/articles/12818916191897",
      },
      {
        label: "CCTV Camera World: kamera keamanan tanpa internet",
        href: "https://www.cctvcameraworld.com/security-camera-systems/security-cameras-without-wifi/",
      },
    ],
    relatedSlugs: [
      "perbedaan-dvr-dan-nvr",
      "cctv-wifi-vs-kabel",
    ],
  },
  {
    slug: "penyebab-gambar-cctv-buram",
    title: "Penyebab Gambar CCTV Buram dan Cara Mengeceknya",
    summary: "Gambar CCTV buram paling sering karena lensa kotor, pantulan cahaya, atau sambungan kabel. Ikuti urutan pengecekan ini sebelum membeli kamera baru.",
    category: "Perawatan",
    status: "published",
    keyword: "gambar cctv buram",
    breadcrumbLabel: "Gambar buram",
    date: "2026-12-30",
    image: {
      src: "/images/rekaman-cctv-buram-karena-pantulan-cahaya.webp",
      alt: "Rekaman CCTV halaman pada malam hari yang tampak berkabut dengan bintik pantulan lampu",
      width: 960,
      height: 540,
      caption: "Contoh gambar yang tampak berkabut di malam hari. Lampu di sekitar memantul di depan lensa.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "kenali-pola",
        title: "Kenali polanya dulu",
        paragraphs: [
          "Sebelum naik tangga, jawab tiga pertanyaan. Apakah buram di semua kamera atau hanya satu? Apakah siang dan malam sama saja? Apakah buramnya mendadak atau pelan-pelan?",
          "Kalau hanya satu kamera, masalahnya ada di kamera itu, kabelnya, atau letaknya. Kalau semua kamera buram bersamaan, periksa monitor, pengaturan perekam, dan listriknya. Kalau hanya buram di malam hari, penyebabnya hampir selalu cahaya.",
          "Simpan satu tangkapan gambar saat kamera masih jernih. Dengan pembanding itu, Anda bisa tahu apakah gambarnya memang menurun atau sejak awal seperti itu. Tangkapan yang sama juga berguna untuk ditunjukkan ke teknisi.",
        ],
      },
      {
        id: "lensa",
        title: "Lensa kotor atau berembun",
        paragraphs: [
          "Debu, percikan hujan, dan sarang laba-laba di depan lensa membuat gambar tampak berkabut. Ini penyebab yang paling umum dan paling murah diperbaiki. Bersihkan dengan kain mikrofiber yang sedikit lembap, jangan dengan tisu kasar atau cairan pembersih yang keras.",
          "Kalau embunnya ada di sisi dalam kaca, membersihkan luarnya tidak menolong. Air sudah masuk ke badan kamera. Periksa masa garansinya dan jangan membuka kamera sendiri, karena segelnya bisa rusak.",
        ],
      },
      {
        id: "pantulan",
        title: "Pantulan lampu di malam hari",
        paragraphs: [
          "Kamera malam menyalakan lampunya sendiri. Kalau ada dinding, talang, atau daun yang terlalu dekat, cahayanya memantul kembali ke lensa. Gambar jadi putih, berkabut, atau penuh bintik.",
          "Coba geser arah kamera sedikit menjauh dari benda itu. Singkirkan ranting yang menjulur. Lampu jalan atau lampu teras yang menyorot langsung ke lensa juga perlu dihindari.",
        ],
        links: [
          {
            href: "/blog/cctv-malam-hari/",
            label: "Kamera untuk malam hari",
          },
        ],
      },
      {
        id: "kabel",
        title: "Bergaris, berkedip, atau NO VIDEO",
        paragraphs: [
          "Gambar yang bergaris atau berkedip berbeda dengan gambar yang tidak fokus. Pada sistem analog, tanda itu mengarah ke konektor longgar, sambungan yang lembap, kabel yang terjepit, atau daya yang kurang.",
          "Tulisan NO VIDEO berarti perekam tidak menerima gambar sama sekali. Periksa apakah kamera mendapat listrik, lalu lihat konektornya. Cara mudah untuk menguji: tukar sambungan kamera itu dengan kamera yang normal di belakang DVR. Kalau masalahnya ikut pindah, sumbernya ada di kamera atau kabelnya. Kalau tidak, periksa kanal perekamnya.",
        ],
        image: {
          src: "/images/monitor-cctv-dengan-dua-kanal-tanpa-gambar.webp",
          alt: "Monitor CCTV 16 kanal dengan dua kotak bertuliskan NO VIDEO",
          width: 960,
          height: 540,
          caption: "Dua kanal menampilkan NO VIDEO, artinya perekam tidak menerima gambar di kanal itu. Ini bukan masalah lensa. Orang di rekaman diburamkan.",
        },
        links: [
          {
            href: "/blog/cctv-no-video/",
            label: "Langkah memeriksa CCTV no video",
          },
          {
            href: "/blog/kabel-cctv-coaxial-vs-utp/",
            label: "Mengenali kabel dan konektor",
          },
        ],
      },
      {
        id: "pengaturan",
        title: "Jernih saat live, buram saat diputar ulang",
        paragraphs: [
          "Kalau gambar langsung jernih tetapi rekamannya kasar, periksa pengaturan perekam. Resolusi atau kualitas rekaman mungkin diatur rendah untuk menghemat ruang. Menaikkannya membuat hard disk lebih cepat penuh, jadi ubah untuk kamera yang penting saja.",
          "Di HP, aplikasi sering menampilkan versi ringan supaya tidak tersendat. Cari pilihan kualitas tinggi atau HD di layar pemutar. Bandingkan juga dengan tampilan di monitor yang tersambung langsung ke DVR.",
        ],
      },
      {
        id: "jarak",
        title: "Kamera sehat, tetapi objeknya terlalu jauh",
        paragraphs: [
          "Wajah di ujung halaman tampak pecah karena hanya mengisi sebagian kecil gambar. Memperbesar rekaman tidak menambah detail. Kamera 2MP kami perkirakan jernih sampai sekitar 10 meter, dan 5MP sekitar 15 sampai 20 meter.",
          "Dekatkan kamera ke titik yang penting atau persempit arahnya. Ganti resolusi kalau letaknya memang tidak bisa diubah.",
        ],
        links: [
          {
            href: "/blog/perbedaan-cctv-2mp-dan-5mp/",
            label: "Kapan perlu 5MP",
          },
        ],
      },
      {
        id: "panggil",
        title: "Kapan cukup dikerjakan sendiri?",
        paragraphs: [
          "Membersihkan lensa, memotong ranting, dan mengubah pengaturan aplikasi tidak perlu teknisi. Kerjakan itu dulu. Matikan listrik kamera sebelum menyentuh sambungannya, dan jangan memanjat sendirian.",
          "Minta bantuan kalau air masuk ke kamera, kabel di dalam dinding bermasalah, atau titiknya terlalu tinggi. Gambar CCTV buram tidak otomatis berarti kamera harus diganti. Kalau pemasangannya masih dalam masa garansi, hubungi pemasangnya lebih dulu.",
        ],
        links: [{ href: "/jasa-service-cctv/", label: "Jasa service CCTV kami" }],
      },
    ],
    faq: [
      {
        question: "Kenapa CCTV hanya buram di malam hari?",
        answer: "Biasanya karena pantulan lampu kamera pada dinding, daun, atau debu di lensa. Bersihkan lensa dan geser arah kamera, lalu cek lagi malam itu.",
      },
      {
        question: "Apa arti NO VIDEO di layar CCTV?",
        answer: "Perekam tidak menerima gambar dari kamera di kanal itu. Periksa listrik kamera, konektor, dan kabelnya.",
      },
      {
        question: "Apakah gambar buram bisa dijernihkan setelah direkam?",
        answer: "Sangat terbatas. Detail yang tidak terekam tidak bisa dimunculkan kembali, jadi perbaiki sumbernya untuk rekaman berikutnya.",
      },
    ],
    sources: [
      {
        label: "Reolink: masalah gambar kamera dan solusinya",
        href: "https://reolink.com/blog/security-camera-picture-problems-and-solutions/",
      },
      {
        label: "Pro-Vigil: masalah umum gambar CCTV",
        href: "https://pro-vigil.com/blog/cctv-camera-image-problems/",
      },
    ],
    relatedSlugs: [
      "cctv-malam-hari",
      "kabel-cctv-coaxial-vs-utp",
    ],
  },
  {
    slug: "cctv-wifi-vs-kabel",
    title: "CCTV WiFi vs Kabel: Mana yang Cocok?",
    summary: "CCTV WiFi vs kabel: WiFi cukup untuk satu titik di dalam ruangan, kabel lebih stabil untuk beberapa titik dan rekaman di DVR. Simak cara memilihnya.",
    category: "Memilih kamera",
    status: "published",
    keyword: "cctv wifi vs kabel",
    breadcrumbLabel: "CCTV WiFi dan kabel",
    date: "2026-12-30",
    image: {
      src: "/images/ilustrasi-kamera-wifi-di-meja-ruang-tamu.webp",
      alt: "Ilustrasi kamera WiFi putih di meja ruang tamu dan HP yang menampilkan gambarnya",
      width: 870,
      height: 655,
      caption: "Ilustrasi kamera WiFi di dalam ruangan. Untuk satu titik seperti ini, Anda bisa memasangnya sendiri.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "jawaban",
        title: "Jawaban singkat menurut jumlah titik",
        paragraphs: [
          "Untuk satu titik di dalam ruangan, kamera WiFi sudah cukup. Untuk beberapa titik, area luar, atau rekaman yang harus tersimpan terus, sistem kabel dengan DVR lebih masuk akal.",
          "Bedanya ada di cara video dikirim. Kamera WiFi mengirim lewat sinyal router. Kamera kabel mengirim lewat jalur khusus ke perekam, sehingga tidak berebut dengan HP dan TV di rumah.",
        ],
      },
      {
        id: "wifi",
        title: "Kelebihan dan batas kamera WiFi",
        paragraphs: [
          "Kamera WiFi mudah dipasang dan dipindah. Anda tinggal mencolokkan dayanya dan mengikuti petunjuk aplikasi. Ini cocok untuk rumah sewa yang tidak boleh dibor.",
          "Batasnya ada di sinyal. Dinding tebal, jarak, dan jaringan yang ramai membuat gambar tersendat atau terputus. Makin banyak kamera di satu router, makin berat bebannya.",
          "Kebanyakan kamera WiFi juga tetap butuh kabel daya. Jadi tanpa kabel di sini berarti tanpa kabel data, bukan tanpa kabel sama sekali. Model berbaterai memang ada, tetapi perlu diisi ulang.",
        ],
        image: {
          src: "/images/kamera-wifi-di-sudut-plafon.webp",
          alt: "Kamera WiFi bulat putih terpasang terbalik di sudut plafon dekat kusen",
          width: 960,
          height: 540,
          caption: "Kamera WiFi yang bisa berputar, dipasang di sudut plafon. Kabel dayanya tetap perlu jalur.",
        },
      },
      {
        id: "kabel",
        title: "Kelebihan dan batas kamera kabel",
        paragraphs: [
          "Kamera kabel tidak bergantung pada sinyal WiFi. Gambarnya stabil dan rekamannya terkumpul di satu perekam. Kalau internet putus, sistem dengan DVR tetap merekam.",
          "Kekurangannya ada di pemasangan. Kabel harus ditarik ke setiap titik, kadang lewat plafon atau menembus dinding. Setelah terpasang, memindahkan kamera berarti memindahkan kabelnya juga.",
          "Kabel yang putus atau dipotong akan mematikan kamera itu. Jalur di luar rumah sebaiknya terlindung dan tidak mudah dijangkau dari jalan.",
          "Menambah titik juga perlu dipikirkan dari awal. Perekam punya jumlah kanal tertentu, misalnya empat atau delapan. Kalau semua kanalnya sudah terisi, kamera berikutnya butuh perekam yang lebih besar.",
        ],
        links: [
          {
            href: "/blog/kabel-cctv-coaxial-vs-utp/",
            label: "Jenis kabel CCTV",
          },
        ],
      },
      {
        id: "rekaman",
        title: "Di mana rekamannya disimpan?",
        paragraphs: [
          "Kamera WiFi biasanya menyimpan ke kartu memori di badan kamera atau ke cloud berbayar. Kalau kameranya diambil orang, kartunya ikut hilang. Langganan cloud mengatasi hal itu, tetapi ada biaya bulanannya.",
          "Sistem kabel menyimpan semua rekaman di hard disk DVR yang bisa diletakkan di tempat terpisah. Anda tidak perlu berlangganan untuk membukanya. Sebagai gantinya, tempat DVR harus dijaga supaya tidak mudah ditemukan.",
        ],
        links: [
          {
            href: "/blog/cctv-tanpa-internet/",
            label: "Merekam tanpa internet",
          },
        ],
      },
      {
        id: "biaya",
        title: "Membandingkan biayanya dengan adil",
        paragraphs: [
          "Harga satu kamera WiFi memang lebih rendah daripada satu paket dengan DVR. Perbandingannya berubah kalau titiknya bertambah, karena setiap kamera WiFi butuh kartu memori, stopkontak, dan sinyal yang cukup.",
          "Untuk sistem kabel, hitung sebagai satu paket: kamera, DVR, hard disk, kabel, dan pemasangan. Bandingkan untuk jumlah titik yang sama, lalu tambahkan biaya langganan kalau kamera WiFi pilihan Anda memerlukannya.",
        ],
        links: [
          {
            href: "/harga-pasang-cctv-2-kamera/",
            label: "Harga paket 2 kamera terpasang",
          },
        ],
      },
      {
        id: "campur",
        title: "Bolehkah memakai keduanya?",
        paragraphs: [
          "Boleh. Misalnya sistem kabel untuk pintu, pagar, dan halaman, lalu satu kamera WiFi untuk ruang keluarga atau kamar bayi. Keduanya memakai aplikasi yang berbeda, jadi Anda membuka dua aplikasi.",
          "Yang perlu dihindari adalah mengandalkan WiFi untuk titik terpenting yang sinyalnya lemah. Uji dulu dengan HP: berdiri di titik kamera, putar video, dan lihat apakah tersendat.",
        ],
      },
      {
        id: "keputusan",
        title: "Kapan Anda tidak perlu jasa kami?",
        paragraphs: [
          "Kalau kebutuhan Anda satu kamera di dalam ruangan dan rekaman di DVR tidak penting, beli kamera WiFi dan pasang sendiri. Kami juga memasang kamera WiFi, tetapi untuk kamera yang cukup diletakkan di rak, memasang sendiri lebih hemat.",
          "Kalau setelah membandingkan CCTV WiFi vs kabel ternyata Anda butuh beberapa titik dan rekaman yang terkumpul, barulah survei berguna untuk menentukan letak dan jalur kabelnya.",
        ],
        links: [
          {
            href: "/paket-cctv-wifi/",
            label: "Paket CCTV WiFi terpasang",
          },
          {
            href: "/survei-lokasi-gratis/",
            label: "Survei lokasi gratis",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Apakah CCTV WiFi bisa merekam terus-menerus?",
        answer: "Tergantung modelnya. Ada yang hanya merekam saat ada gerakan, ada yang bisa terus merekam ke kartu memori. Periksa spesifikasinya.",
      },
      {
        question: "Apakah CCTV kabel tetap bisa dilihat dari HP?",
        answer: "Bisa. DVR disambungkan ke internet, lalu kamera dibuka lewat aplikasi. Setting ke HP sudah termasuk di paket kami.",
      },
      {
        question: "Mana yang lebih cocok untuk rumah sewa?",
        answer: "Kamera WiFi, kalau pemilik tidak mengizinkan pengeboran. Untuk pagar dan halaman, pastikan sinyalnya cukup dan kameranya tahan hujan.",
      },
    ],
    sources: [
      {
        label: "Verkada: perbandingan kamera kabel, nirkabel, dan WiFi",
        href: "https://www.verkada.com/blog/wired-vs-wireless-vs-wifi-security-cameras/",
      },
      {
        label: "eufy: kelebihan dan kekurangan sistem kabel dan nirkabel",
        href: "https://www.eufy.com/blogs/security-camera/wired-vs-wireless-security-systems",
      },
    ],
    relatedSlugs: ["cctv-tanpa-internet", "cctv-indoor-dan-outdoor", "pasang-cctv-sendiri"],
  },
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
        links: [
          {
            href: "/blog/kabel-cctv-rapi/",
            label: "Membuat kabel CCTV rapi",
          },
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
          "Paket kami yang memakai DVR berisi kamera analog, jadi kabelnya coaxial RG59+P. Paket IP camera memakai kabel LAN. Paket sudah memuat jatah kabel. Kelebihannya dihitung per meter, dan tarifnya ada di halaman harga. Kamera WiFi dan 4G kami jual per kamera, tanpa DVR.",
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
        answer: "Coaxial RG59+P untuk paket analog, dan kabel LAN Cat 6 untuk paket IP camera. Panjang di luar jatah paket dihitung per meter.",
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
        links: [
          {
            href: "/paket-cctv/loewix-2mp/",
            label: "paket CCTV Loewix 2MP ColorVu",
          },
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
      "penyebab-gambar-cctv-buram",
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
        links: [
          {
            href: "/blog/jenis-kamera-cctv/",
            label: "Jenis kamera CCTV lainnya",
          },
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
        links: [
          {
            href: "/blog/cctv-analog-dan-ip/",
            label: "Beda CCTV analog dan IP camera",
          },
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
          "Paket kabel kami memakai kamera analog dan mencakup DVR. Kalau Anda sudah memiliki sebagian perangkat, jelaskan model yang ada saat membandingkan paket atau jasa pemasangan. Tanyakan yang perlu diganti dan yang bisa tetap dipakai sebelum memilih penawaran. Artikel ini menjelaskan pilihan perekam, bukan penawaran paket NVR.",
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
    relatedSlugs: ["kabel-cctv-coaxial-vs-utp", "cctv-tanpa-internet", "perbedaan-cctv-2mp-dan-5mp"],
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
        links: [{ href: "/blog/komponen-cctv/", label: "Komponen CCTV dan fungsinya" }, { href: "/blog/perbedaan-dvr-dan-nvr/", label: "Perbedaan DVR dan NVR dan cara cek kamera lama" }],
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
