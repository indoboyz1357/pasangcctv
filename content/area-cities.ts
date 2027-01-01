// Isi halaman kota (/jasa-pasang-cctv-[kota]/). Tampilannya di components/AreaCityPage.tsx.
// Aturan: tiap kota membahas keadaan lapangannya sendiri. Jangan menyalin bagian dari kota lain
// lalu mengganti namanya. Foto tanpa lokasi yang jelas harus disebut bukan foto dari kota itu.

import type { FaqItem } from "@/content/faq";
import { EXTRA_CABLE, LABOR_ONLY_PER_CAMERA_FORMATTED, getPackage } from "@/content/packages";

export type AreaBlock =
  | string
  | { type: "h3"; text: string }
  | { type: "list" | "steps"; items: readonly string[] }
  | { type: "prices"; counts: readonly number[] }
  // Tabel lengkap satu seri paket.
  | { type: "series"; id: string }
  // Kamera satuan dari WIRELESS_CAMERAS. Isi `counts` untuk menampilkan total per jumlah kamera.
  | { type: "products"; group?: "wifi" | "4g"; ids?: readonly string[]; counts?: readonly number[] }
  | { type: "figure"; file: string; alt: string; width: number; height: number; caption: string };

export interface AreaCity {
  id: string;
  pageKey: "areaJakartaUtara" | "areaJakartaSelatan" | "areaJakartaTimur" | "areaJakartaBarat" | "areaJakartaPusat"
    | "areaBogor" | "areaDepok" | "areaBekasi" | "areaTangerang" | "areaTangerangSelatan"
    | "pasangRestoran" | "pasangPerumahan" | "pasangKos" | "pasangSekolah"
    | "pasangPabrik" | "pasangHotel" | "pasangToko" | "pasangProyek" | "pasangParkiran" | "pasangSalon"
    | "areaKabupatenTangerang" | "areaBsdSerpong" | "areaBintaro" | "areaPamulang" | "areaCiputat" | "pasangApartemen" | "pasangMasjid" | "upgradeCctv" | "settingHp" | "gantiHardDisk"
    | "merekHikvision" | "merekHilook" | "merekLoewix" | "cctvColorvu" | "garansiCctv" | "caraPemesanan" | "faq" | "checklistSurvei" | "kebijakanPrivasi"
    | "paketCctvWifi" | "cctv4g" | "cctvBanyakOutlet" | "cctvTenagaSurya"
    | "ezvizC6n" | "ezvizH8c" | "jaifyM3" | "jaifyS23g" | "jaifyS24gs" | "loewixIp4mp" | "hikvisionIp2mp";
  // Hanya untuk halaman jenis tempat (content/place-pages.ts).
  place?: { heading: string; service: string; whatsapp: string; info?: boolean; parent?: { name: string; path: string }; productId?: string; seriesId?: string };
  name: string;
  // Nama wilayah administratif untuk schema.
  areaServed: readonly string[];
  headingAccent: string;
  intro: readonly string[];
  sections: readonly { id: string; title: string; blocks: readonly AreaBlock[] }[];
  faqTitle: string;
  faq: FaqItem[];
  closing: { title: string; text: string };
}

const loewix = (count: number) => getPackage("loewix-2mp", count).priceFormatted;
const [coaxial] = EXTRA_CABLE;

export const JAKARTA_UTARA: AreaCity = {
  id: "jakarta-utara",
  pageKey: "areaJakartaUtara",
  name: "Jakarta Utara",
  areaServed: ["Kota Administrasi Jakarta Utara"],
  headingAccent: "Ruko sampai Gudang",
  intro: [
    `Kami memasang CCTV di Jakarta Utara untuk rumah, ruko, kantor, dan gudang. Paket 4 kamera Loewix 2MP ${loewix(4)}, sudah termasuk kamera, DVR, hard disk, kabel, dan pemasangan.`,
    "Survei lokasi gratis. Di wilayah ini, dua hal kami cek lebih dulu: seberapa dekat bangunan dengan laut, dan apakah jalannya pernah tergenang.",
  ],
  sections: [
    {
      id: "dekat-laut",
      title: "Bangunan dekat laut perlu perhatian lebih",
      blocks: [
        "Udara yang mengandung garam mempercepat karat. Bagian yang kena lebih dulu biasanya braket, baut, dan konektor di luar ruangan. Ini berlaku untuk rumah dan gudang di Penjaringan, Pademangan, Tanjung Priok, sampai Cilincing.",
        "Karena itu sambungan kabel sebaiknya tidak dibiarkan terbuka. Letakkan di bawah atap atau di dalam kotak yang tertutup. Kamera luar juga lebih awet di bawah teritisan daripada di dinding yang langsung terkena hujan dan angin.",
        { type: "h3", text: "Letak DVR di lokasi yang pernah tergenang" },
        "Jangan taruh perekam di lantai atau di laci bawah. Pilih rak dinding atau lantai dua, lalu pastikan stopkontaknya juga tinggi. Kamera yang basah bisa diganti, tetapi rekaman di hard disk yang terendam sering tidak bisa dibuka lagi.",
      ],
    },
    {
      id: "gudang",
      title: "Gudang dan halaman kerja",
      blocks: [
        "Mulai dari pintu keluar masuk barang, lalu lorong rak dan halaman tempat truk berhenti. Jumlah kameranya tergantung survei, karena dua gudang dengan luas sama bisa punya susunan rak yang berbeda.",
        {
          type: "figure", file: "teknisi-memasang-kamera-di-rangka-baja-gudang.webp", width: 960, height: 464,
          alt: "Teknisi memasang kamera CCTV di rangka baja bangunan gudang",
          caption: "Teknisi memasang kamera di rangka baja. Contoh pekerjaan tim kami di Jabodetabek, bukan foto khusus Jakarta Utara. Wajah diburamkan.",
        },
        "Untuk halaman yang dalam, pertimbangkan 5MP. Perkiraan kami, gambar 2MP masih jelas sampai sekitar 10 meter ke depan, sedangkan 5MP sekitar 15 sampai 20 meter. Urutan titiknya kami bahas di [[/pasang-cctv-gudang/|panduan CCTV untuk gudang]].",
        {
          type: "figure", file: "rekaman-cctv-halaman-kerja-dan-pagar-seng.webp", width: 800, height: 393,
          alt: "Rekaman CCTV halaman kerja berlantai paving dengan pagar seng di tepinya",
          caption: "Satu kamera yang melihat halaman kerja dan jalan masuk. Contoh sudut pandang, bukan lokasi di Jakarta Utara.",
        },
      ],
    },
    {
      id: "ruko",
      title: "Ruko di Kelapa Gading, Sunter, dan Pluit",
      blocks: [
        "Ruko dua lantai biasanya cukup dengan 4 kamera: pintu depan, kasir, area barang, dan parkir. Kalau lantai atas dipakai untuk menyimpan stok, satu titik di ujung tangga lebih berguna daripada kamera kedua di ruang depan.",
        "Deret ruko sering berbagi tempat parkir. Arahkan kamera ke kendaraan pelanggan Anda sendiri, dan hindari menyorot langsung ke pintu toko sebelah.",
        {
          type: "figure", file: "monitor-cctv-halaman-truk-dan-parkir-motor.webp", width: 960, height: 343,
          alt: "Dua tampilan CCTV berdampingan: halaman dengan truk dan tempat parkir motor",
          caption: "Halaman bongkar muat dan parkir motor dipisah menjadi dua kamera. Contoh dari pekerjaan kami di Jabodetabek.",
        },
        "Pembagian titik per ruangan ada di [[/pasang-cctv-ruko/|pasang CCTV untuk ruko]].",
      ],
    },
    {
      id: "lingkungan",
      title: "Perumahan dengan pos jaga",
      blocks: [
        "Kami pernah mengerjakan CCTV skala lingkungan RW. Untuk kebutuhan seperti ini, titik pertama ada di gerbang masuk, baru persimpangan di dalam. Sepakati dulu di pengurus siapa yang memegang akses rekaman. Pembahasan lengkapnya ada di [[/pasang-cctv-perumahan/|pasang CCTV perumahan dan RW]].",
        {
          type: "figure", file: "rekaman-cctv-pos-jaga-dan-palang-parkir.webp", width: 960, height: 448,
          alt: "Rekaman CCTV pos jaga dengan palang parkir dan kerucut lalu lintas",
          caption: "Sudut kamera yang mencakup pos jaga dan jalur kendaraan. Contoh tampilan, bukan perumahan di Jakarta Utara.",
        },
      ],
    },
    {
      id: "harga",
      title: "Harga paket di Jakarta Utara",
      blocks: [
        "Harganya sama dengan wilayah lain di Jabodetabek, tanpa tambahan transport.",
        { type: "prices", counts: [4, 8, 16] },
        `Kabel punya jatah di setiap paket, dan kelebihannya ${coaxial.priceFormatted} per meter. Lebih dari 16 kamera ditawarkan setelah survei. Rinciannya ada di [[/harga-pasang-cctv/|harga pasang CCTV]].`,
        "Paket sampai 8 kamera dibayar setelah terpasang. Mulai 9 kamera ada uang muka 50 persen. Pemasangannya bergaransi 3 bulan.",
      ],
    },
    {
      id: "saat-survei",
      title: "Yang perlu Anda tunjukkan saat survei",
      blocks: [
        "Survei berjalan lebih lancar kalau orang yang mendampingi tahu kebiasaan di bangunan itu. Siapkan keterangan berikut.",
        { type: "list", items: [
          "Batas genangan tertinggi yang pernah masuk, kalau ada. Bekasnya di dinding sudah cukup sebagai petunjuk.",
          "Pintu yang dipakai pada malam hari, termasuk pintu samping dan pintu gulung.",
          "Letak panel listrik dan stopkontak yang selalu menyala.",
          "Bagian yang sudah berkarat, misalnya kanopi atau rangka atap, supaya braket tidak dipasang di sana.",
          "Jam truk masuk, untuk gudang dan ruko yang menerima barang.",
        ] },
        "Setelah terpasang, lihat kamera luar sebulan sekali. Lap kacanya dengan kain lembut kalau gambar mulai kusam, karena garam dan debu menempel di permukaan yang sama. Kalau ada karat di baut, bersihkan sebelum bautnya macet. Gambar yang tetap kabur setelah dibersihkan bisa dicek lewat [[/blog/penyebab-gambar-cctv-buram/|penyebab gambar CCTV buram]].",
      ],
    },
    {
      id: "kecamatan",
      title: "Kecamatan yang kami layani",
      blocks: [
        "Keenam kecamatan di Jakarta Utara masuk area survei: Cilincing, Kelapa Gading, Koja, Pademangan, Penjaringan, dan Tanjung Priok. Pluit dan Muara Karang termasuk Penjaringan, sedangkan Sunter termasuk Tanjung Priok.",
        "Lokasi Anda di perbatasan? Lihat juga [[/jasa-pasang-cctv-jakarta-barat/|pasang CCTV di Jakarta Barat]] dan [[/jasa-pasang-cctv-jakarta-timur/|pasang CCTV di Jakarta Timur]].",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Satu kamera untuk mengawasi ruang tamu, tanpa rekaman di DVR, tidak perlu teknisi. Kamera WiFi yang Anda pasang sendiri sudah cukup.",
      ],
    },
  ],
  faqTitle: "Pertanyaan dari pemilik bangunan di Jakarta Utara",
  faq: [
    { question: "Apakah kamera CCTV tahan udara laut?", answer: "Kamera luar ruangan dibuat untuk cuaca luar, tetapi braket dan konektornya tetap bisa berkarat. Pasang di bawah atap dan lindungi sambungannya." },
    { question: "Berapa kamera untuk gudang di Jakarta Utara?", answer: "Tergantung survei. Teknisi melihat jumlah pintu, susunan rak, dan halaman bongkar muat sebelum menyarankan angkanya." },
    { question: "Di mana DVR diletakkan kalau lokasinya pernah banjir?", answer: "Di rak dinding atau lantai atas, dengan stopkontak yang juga tinggi. Hindari lantai dan laci bawah." },
    { question: "Apakah survei ke Cilincing atau Koja dikenai biaya?", answer: "Tidak. Survei gratis di seluruh Jabodetabek, dan Anda tidak wajib memesan setelahnya." },
  ],
  closing: {
    title: "Minta survei di Jakarta Utara",
    text: "Untuk jasa pasang CCTV Jakarta Utara, kirim nama jalan, jenis bangunan, dan keterangan apakah lokasinya pernah tergenang.",
  },
};

export const JAKARTA_SELATAN: AreaCity = {
  id: "jakarta-selatan",
  pageKey: "areaJakartaSelatan",
  name: "Jakarta Selatan",
  areaServed: ["Kota Administrasi Jakarta Selatan"],
  headingAccent: "Rumah dan Tempat Makan",
  intro: [
    `Pasang CCTV di Jakarta Selatan mulai ${loewix(2)} untuk 2 kamera. Rumah dua lantai umumnya butuh 4 sampai 8 kamera, dan paket 6 kamera Loewix 2MP ${loewix(6)}.`,
    "Pohon, carport, dan pintu samping bisa mengubah rencana titik kamera. Semuanya kami lihat saat survei, dan surveinya gratis.",
  ],
  sections: [
    {
      id: "contoh",
      title: "Contoh pekerjaan kami di Kebayoran Baru",
      blocks: [
        "Empat kamera tampil di satu monitor yang menempel di dinding. Pemiliknya bisa melihat semua ruangan sekaligus tanpa membuka aplikasi. Susunan seperti ini cocok kalau ada orang yang memang duduk di ruangan itu sepanjang hari.",
        {
          type: "figure", file: "monitor-cctv-4-kamera-pekerjaan-kebayoran-baru.webp", width: 960, height: 553,
          alt: "Monitor di dinding keramik menampilkan empat kamera CCTV, pekerjaan di Kebayoran Baru",
          caption: "Monitor empat kamera dari pekerjaan kami di Kebayoran Baru, Jakarta Selatan. Orang di rekaman diburamkan.",
        },
        "Kalau Anda jarang di tempat, monitor tidak wajib. Teknisi kami menyambungkan CCTV ke HP dan mengajarkan cara membuka rekaman lama.",
      ],
    },
    {
      id: "rumah",
      title: "Rumah dengan halaman dan pohon besar",
      blocks: [
        "Kamera yang bagus di hari pemasangan bisa tertutup daun beberapa bulan kemudian. Pilih titik yang tidak searah dengan dahan, atau pasang lebih rendah di dinding carport. Daun yang terlalu dekat juga memantulkan cahaya inframerah pada malam hari, sehingga area di belakangnya tampak gelap.",
        {
          type: "figure", file: "monitor-cctv-halaman-rumah-dengan-pohon-rindang.webp", width: 960, height: 536,
          alt: "Monitor CCTV menampilkan halaman rumah berpohon rindang, carport, teras, dan jalan depan",
          caption: "Rumah dengan banyak tanaman butuh kamera di beberapa sisi halaman. Contoh pekerjaan kami di Jabodetabek, bukan foto khusus Jakarta Selatan.",
        },
        "Untuk pintu depan dan carport, kami menyarankan kamera ColorVu. Gambarnya tetap berwarna pada malam hari, jadi warna baju atau mobil masih bisa dikenali. Kamera jenis ini ada di [[/paket-cctv/loewix-2mp/|paket Loewix 2MP]].",
        { type: "h3", text: "Pintu samping dan jalur servis" },
        "Banyak rumah punya jalan kecil di samping untuk asisten rumah tangga, tukang, atau tabung gas. Jalur ini jarang dilihat dari dalam rumah. Kalau jumlah kameranya terbatas, dahulukan jalur ini sebelum ruang keluarga. Urutan lengkapnya ada di [[/pasang-cctv-rumah/|panduan pasang CCTV rumah]].",
      ],
    },
    {
      id: "tempat-makan",
      title: "Kafe dan restoran",
      blocks: [
        "Kasir dan pintu masuk adalah dua titik pertama. Setelah itu baru ruang makan, dapur, dan pintu belakang tempat barang datang. Di ruang makan, satu kamera di ujung lorong bisa menangkap dua deret meja sekaligus.",
        {
          type: "figure", file: "rekaman-cctv-lorong-ruang-makan-restoran.webp", width: 960, height: 414,
          alt: "Rekaman CCTV lorong ruang makan restoran dengan dua deret meja kayu dan lampu gantung",
          caption: "Kamera di ujung lorong melihat pintu dan deretan meja. Contoh dari pekerjaan kami, lokasinya tidak kami sebutkan.",
        },
        "Perhatikan lampu gantung. Lampu yang tepat di depan lensa membuat bagian lain ruangan gelap. Sebaiknya tentukan titik kamera setelah semua lampu interior terpasang, bukan dari gambar denah saja. Dapur dan kasir dibahas di [[/pasang-cctv-restoran-cafe/|pasang CCTV restoran dan kafe]].",
        {
          type: "figure", file: "rekaman-cctv-teras-kayu-di-samping-taman.webp", width: 960, height: 695,
          alt: "Rekaman CCTV teras berlantai kayu yang melengkung di samping taman",
          caption: "Teras luar punya cahaya yang berubah sepanjang hari, jadi perlu kamera sendiri. Contoh sudut pandang, bukan lokasi di Jakarta Selatan.",
        },
      ],
    },
    {
      id: "renovasi",
      title: "Pasang CCTV saat rumah sedang direnovasi",
      blocks: [
        "Waktu yang tepat untuk menarik kabel adalah setelah dinding berdiri dan sebelum plafon ditutup. Kabel bisa disembunyikan tanpa membongkar pekerjaan yang sudah jadi.",
        { type: "steps", items: [
          "Minta survei ketika denah ruangan sudah final. Bawa gambar kerja kalau ada.",
          "Tandai titik kamera di dinding dan tentukan tempat DVR.",
          "Tarik kabel sebelum plafon ditutup, lalu sisakan ujungnya di tiap titik.",
          "Pasang kamera setelah pengecatan selesai, supaya lensanya tidak terkena cat dan debu amplas.",
        ] },
        "Beri tahu tukang di mana kabelnya lewat. Paku atau sekrup plafon yang menembus kabel baru ketahuan setelah semuanya tertutup, dan memperbaikinya jauh lebih repot. Foto jalur kabel sebelum plafon dipasang juga berguna kalau nanti Anda ingin memindahkan kamera.",
        "Rumah yang sudah ditempati tetap bisa dipasangi CCTV. Bedanya, sebagian kabel mungkin berjalan di tepi plafon atau sudut dinding. Minta teknisi menunjukkan jalurnya sebelum mulai bekerja.",
      ],
    },
    {
      id: "harga",
      title: "Berapa biaya pasang CCTV di Jakarta Selatan",
      blocks: [
        { type: "prices", counts: [2, 4, 6] },
        `Tabel di atas sudah termasuk perangkat dan pemasangan. Tidak ada ongkos jalan ke Jakarta Selatan. Tambahan yang mungkin muncul adalah kabel di luar jatah paket, ${coaxial.priceFormatted} per meter. Rumah memanjang dengan DVR di kamar belakang bisa melewati jatah ini.`,
        "Anda membayar setelah CCTV terpasang untuk paket 2 sampai 8 kamera. Paket 9 kamera ke atas memakai uang muka 50 persen. Jumlah kamera lain bisa dilihat di [[/paket-cctv/|semua paket CCTV]].",
      ],
    },
    {
      id: "kecamatan",
      title: "Daftar kecamatan",
      blocks: [
        { type: "list", items: [
          "Sisi barat, dekat dari kantor kami di Ciledug: Pesanggrahan dan Kebayoran Lama. Bintaro bagian Jakarta termasuk Pesanggrahan.",
          "Tengah: Kebayoran Baru, Mampang Prapatan, Pancoran, Setiabudi, dan Tebet.",
          "Selatan: Cilandak, Pasar Minggu, dan Jagakarsa.",
        ] },
        "Kantor kami sendiri ada di Paninggilan. Alamat dan contoh pekerjaannya ada di halaman [[/jasa-pasang-cctv-ciledug/|pasang CCTV di Ciledug]].",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Penghuni kamar kos di Tebet atau Setiabudi yang hanya ingin mengawasi satu ruangan cukup membeli kamera WiFi dan memasangnya sendiri. Anda tidak perlu DVR untuk itu. Bedanya kami jelaskan di [[/blog/cctv-wifi-vs-kabel/|CCTV WiFi atau kabel]].",
      ],
    },
  ],
  faqTitle: "Yang sering ditanyakan soal CCTV di Jakarta Selatan",
  faq: [
    { question: "Berapa kamera untuk rumah dua lantai?", answer: "Acuan kami 4 sampai 8 kamera. Halaman samping, balkon, dan pintu servis yang paling sering menambah jumlahnya." },
    { question: "Bisakah CCTV dipasang saat rumah sedang direnovasi?", answer: "Bisa, dan justru lebih mudah merapikan kabelnya sebelum plafon ditutup. Minta survei sebelum tukang menutup plafon." },
    { question: "Apakah CCTV bisa dilihat dari HP?", answer: "Bisa. Setting ke HP sudah termasuk di paket, dan teknisi mengajarkan cara membuka rekaman lama." },
    { question: "Berapa lama garansinya?", answer: "Unit Loewix 1 tahun, HiLook dan Hikvision 2 tahun. Pemasangannya bergaransi 3 bulan." },
  ],
  closing: {
    title: "Jadwalkan survei di Jakarta Selatan",
    text: "Butuh jasa pasang CCTV Jakarta Selatan? Kirim foto depan rumah atau denah tempat usaha Anda lewat WhatsApp. Pohon dan lampu yang terlihat di foto membantu kami menyarankan titiknya.",
  },
};

export const JAKARTA_TIMUR: AreaCity = {
  id: "jakarta-timur",
  pageKey: "areaJakartaTimur",
  name: "Jakarta Timur",
  areaServed: ["Kota Administrasi Jakarta Timur"],
  headingAccent: "dari Gang sampai Gudang",
  intro: [
    `Biaya pasang CCTV di Jakarta Timur mulai ${loewix(2)} untuk 2 kamera dan ${loewix(8)} untuk 8 kamera Loewix 2MP, sudah terpasang. Kami menerima rumah, toko, bengkel, dan gudang.`,
    "Ukur dulu jarak dari titik kamera ke tempat perekam sebelum memilih paket. Rumah dan toko yang memanjang ke belakang butuh kabel lebih banyak, dan itu ikut menentukan biaya.",
  ],
  sections: [
    {
      id: "kabel",
      title: "Cara mengukur kabel sebelum memilih paket",
      blocks: [
        "Kabel tidak ditarik lurus. Ia naik ke plafon, mengikuti dinding, lalu turun ke DVR. Jadi jangan mengukur jarak di lantai saja.",
        { type: "steps", items: [
          "Tentukan tempat DVR, misalnya di meja kasir atau kamar belakang.",
          "Dari tiap titik kamera, hitung jarak mendatar mengikuti dinding.",
          "Tambahkan tinggi dinding untuk bagian yang naik dan yang turun.",
          "Jumlahkan semua kamera, lalu bandingkan dengan jatah di paket.",
        ] },
        `Paket Loewix 4 kamera membawa kabel ${getPackage("loewix-2mp", 4).cable}. Kalau hitungan Anda lebih, kelebihannya ${coaxial.priceFormatted} per meter. Memindahkan DVR ke tengah bangunan bisa lebih hemat daripada menambah kabel.`,
      ],
    },
    {
      id: "gang",
      title: "Rumah dan toko di jalan sempit",
      blocks: [
        "Di Matraman, Jatinegara, dan Kramat Jati banyak rumah yang pagarnya langsung menghadap jalan. Satu kamera di atas pintu sering sudah melihat pagar dan motor yang lewat. Kamera kedua lebih berguna di dalam, misalnya di ruang depan atau dekat tangga.",
        {
          type: "figure", file: "rekaman-cctv-jalan-depan-pertokoan.webp", width: 800, height: 419,
          alt: "Rekaman CCTV jalan di depan deretan toko dengan kendaraan melintas",
          caption: "Kamera di bawah atap toko yang menghadap jalan. Contoh pekerjaan kami di Jabodetabek, bukan foto khusus Jakarta Timur. Pengendara diburamkan.",
        },
        "Kios, kontrakan, dan rumah kecil bisa mulai dari 2 kamera. Titik yang biasa kami sarankan adalah pintu depan dan satu di dalam ruangan. Kelebihan dan batasnya ada di halaman [[/harga-pasang-cctv-2-kamera/|harga pasang CCTV 2 kamera]].",
      ],
    },
    {
      id: "usaha",
      title: "Bengkel, toko bahan, dan parkir motor",
      blocks: [
        "Usaha yang ramai motor butuh kamera di area parkir, bukan di jalan raya. Tempatkan agak tinggi dengan sudut menurun supaya motor tidak saling menutupi.",
        {
          type: "figure", file: "rekaman-cctv-parkir-motor-tempat-usaha.webp", width: 960, height: 468,
          alt: "Rekaman CCTV tempat parkir berisi deretan motor dan satu mobil",
          caption: "Sudut menurun membuat setiap motor terlihat terpisah. Contoh tampilan dari pekerjaan kami. Orang dan beberapa pelat diburamkan.",
        },
        "Titik berikutnya adalah ruang stok. Barang kecil mudah berpindah dari sini tanpa terlihat, jadi arahkan kamera ke rak sekaligus ke tangga atau pintu keluarnya.",
        {
          type: "figure", file: "rekaman-cctv-ruang-stok-dan-tangga-ruko.webp", width: 800, height: 393,
          alt: "Rekaman CCTV ruang stok berisi kardus dengan tangga dan pintu di sudut",
          caption: "Satu kamera melihat rak kardus, pintu, dan tangga sekaligus. Contoh sudut kamera, bukan lokasi di Jakarta Timur.",
        },
      ],
    },
    {
      id: "gudang",
      title: "Gudang dan pabrik di Cakung dan Pulo Gadung",
      blocks: [
        "Untuk gudang, kami tidak menyebut jumlah kamera sebelum melihat lokasinya. Teknisi mengecek ketinggian pemasangan, jalur kabel, sumber listrik, titik buta, dan jaringan internet.",
        {
          type: "figure", file: "monitor-cctv-gudang-dan-jalan-truk.webp", width: 960, height: 380,
          alt: "Monitor CCTV menampilkan dua belas sudut gudang: halaman truk, forklift, lorong, dan pagar samping",
          caption: "Halaman, lorong forklift, dan jalan samping pagar dibagi ke kamera berbeda. Contoh tampilan gudang, bukan lokasi di Jakarta Timur.",
        },
        "Jalan samping di sepanjang pagar mudah terlupakan karena tidak dipakai setiap hari. Masukkan ke daftar area yang Anda tunjukkan saat survei. Pembahasan lengkapnya ada di [[/pasang-cctv-gudang/|titik kamera gudang]].",
      ],
    },
    {
      id: "debu-dan-listrik",
      title: "Debu, getaran, dan listrik di tempat kerja",
      blocks: [
        "Bengkel, tempat las, dan ruang produksi punya masalah yang tidak ada di rumah. Bahas empat hal ini waktu teknisi datang.",
        { type: "list", items: [
          "Debu dan asap menempel di kaca kamera. Jauhkan titiknya dari meja kerja dan sediakan cara mudah untuk membersihkannya.",
          "Percikan las yang terlihat langsung membuat gambar silau. Arahkan kamera ke pintu atau rak, dengan tempat las di belakang atau di samping lensa.",
          "Mesin besar menggetarkan rangka tempat kamera menempel. Dinding bata lebih tenang daripada tiang ringan di sebelah mesin.",
          "DVR sebaiknya memakai stopkontak yang tidak ikut dimatikan saat bengkel tutup. Kalau listrik utama diputus setiap malam, rekaman malamnya tidak ada.",
        ] },
        "Letakkan perekam di ruangan yang tertutup, misalnya kantor kecil di dalam bengkel. Debu yang masuk ke kipasnya membuat alat cepat panas.",
        "CCTV tetap merekam walaupun internet mati, karena rekamannya disimpan di hard disk. Internet hanya dibutuhkan untuk melihat dari HP. Penjelasannya ada di [[/blog/cctv-tanpa-internet/|CCTV tanpa internet]].",
      ],
    },
    {
      id: "harga",
      title: "Tabel harga terpasang",
      blocks: [
        { type: "prices", counts: [2, 4, 8] },
        "Harga ini berlaku sama di seluruh Jabodetabek. Kebutuhan 16 kamera kami bahas terpisah di [[/harga-pasang-cctv-16-kamera/|harga 16 kamera]].",
        `Sudah punya perangkat sendiri? Jasa pasangnya ${LABOR_ONLY_PER_CAMERA_FORMATTED} per kamera, di luar bahan. Garansi pemasangan 3 bulan tetap berlaku.`,
        "Pelunasan dilakukan setelah pemasangan. Uang muka 50 persen hanya untuk paket 9 kamera atau lebih.",
      ],
    },
    {
      id: "kecamatan",
      title: "Sepuluh kecamatan di Jakarta Timur",
      blocks: [
        "Kami datang untuk survei ke Cakung, Cipayung, Ciracas, Duren Sawit, Jatinegara, Kramat Jati, Makasar, Matraman, Pasar Rebo, dan Pulo Gadung. Alamat Anda di sisi Matraman atau Jatinegara bisa juga melihat [[/jasa-pasang-cctv-jakarta-pusat/|pasang CCTV di Jakarta Pusat]]. Kalau sudah masuk Bekasi atau Depok, cek [[/area/|area survei pasang CCTV]].",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Kalau yang ingin dipantau hanya satu ruangan dan Anda tidak butuh rekaman di DVR, beli saja kamera WiFi dan pasang sendiri. Biaya paket kami terlalu besar untuk kebutuhan itu.",
      ],
    },
  ],
  faqTitle: "Tanya jawab CCTV untuk warga Jakarta Timur",
  faq: [
    { question: "Bagaimana kalau kabelnya lebih panjang dari jatah paket?", answer: `Kelebihannya dihitung ${coaxial.priceFormatted} per meter. Teknisi menyampaikan perkiraan panjangnya saat survei.` },
    { question: "Apakah 2 kamera cukup untuk toko kecil?", answer: "Cukup untuk kios dengan satu pintu. Kalau ada ruang stok atau pintu belakang, kami biasanya menyarankan 4 kamera." },
    { question: "Bisakah hanya memakai jasa pasangnya?", answer: `Bisa. Tarifnya ${LABOR_ONLY_PER_CAMERA_FORMATTED} per kamera kalau perangkatnya sudah ada. Kabel, konektor, dan bahan lain dihitung terpisah.` },
    { question: "Apakah pabrik di Cakung bisa disurvei?", answer: "Bisa, dan surveinya gratis. Siapkan orang yang tahu jam bongkar muat dan letak panel listrik." },
  ],
  closing: {
    title: "Mulai dari survei",
    text: "Untuk jasa pasang CCTV Jakarta Timur, kirim alamat, jenis bangunan, dan perkiraan panjang bangunan dari depan ke belakang.",
  },
};

export const JAKARTA_BARAT: AreaCity = {
  id: "jakarta-barat",
  pageKey: "areaJakartaBarat",
  name: "Jakarta Barat",
  areaServed: ["Kota Administrasi Jakarta Barat"],
  headingAccent: "Rumah, Toko, dan Kos",
  intro: [
    `Untuk pasang CCTV di Jakarta Barat, paket 4 kamera Loewix 2MP ${loewix(4)} dan 8 kamera ${loewix(8)}. Harga itu sudah termasuk alat, kabel, pemasangan, dan setting ke HP.`,
    "Kantor kami di Ciledug, tidak jauh dari Kembangan dan Kebon Jeruk. Survei gratis untuk semua kecamatan, termasuk yang lebih jauh seperti Taman Sari dan Tambora.",
  ],
  sections: [
    {
      id: "contoh",
      title: "Contoh pekerjaan kami di Kalideres",
      blocks: [
        "Satu layar ini menampilkan halaman, jalan depan, tangga, ruang keluarga, dan ruang kerja. Pembagian seperti ini berguna untuk rumah yang juga dipakai bekerja, karena tamu, karyawan, dan keluarga bisa lewat pintu yang berbeda.",
        {
          type: "figure", file: "monitor-cctv-banyak-ruangan-pekerjaan-kalideres.webp", width: 960, height: 386,
          alt: "Layar CCTV menampilkan dua belas sudut rumah dan ruang kerja, pekerjaan di Kalideres",
          caption: "Tampilan kamera dari pekerjaan kami di Kalideres, Jakarta Barat. Orang di rekaman diburamkan.",
        },
        "Kalau rumah Anda juga menjadi kantor, tentukan dulu siapa yang boleh membuka rekaman. Kamera di ruang keluarga sebaiknya tidak ikut terlihat oleh karyawan.",
      ],
    },
    {
      id: "toko",
      title: "Toko grosir dan toko elektronik",
      blocks: [
        "Toko di sekitar Glodok dan Taman Sari banyak yang sempit dan penuh barang sampai ke plafon. Rak yang tinggi mudah menutupi pandangan kamera. Pasang kamera di sudut yang melihat meja kasir dari atas, lalu cek lagi setelah barang disusun. Titik lainnya ada di [[/pasang-cctv-toko/|pasang CCTV toko]].",
        {
          type: "figure", file: "rekaman-cctv-meja-kasir-toko-grosir.webp", width: 960, height: 597,
          alt: "Rekaman CCTV meja kasir toko grosir yang penuh barang dagangan",
          caption: "Kamera dari atas melihat permukaan meja dan rak di belakangnya. Contoh dari pekerjaan kami, bukan toko di Jakarta Barat.",
        },
        "Untuk meja kasir, usahakan tangan dan uang terlihat, bukan hanya wajah pembeli. Kalau ada pintu ke gudang belakang, beri kamera sendiri.",
      ],
    },
    {
      id: "rumah",
      title: "Rumah di permukiman padat dan di cluster",
      blocks: [
        "Dua jenis lingkungan ini butuh titik yang berbeda. Di Tambora atau Palmerah, rumah berdempetan dan kendaraan diparkir tepat di depan pintu. Di Puri Indah atau Kembangan, ada gerbang cluster, tetapi halaman belakangnya bisa berbatasan dengan lahan kosong atau saluran air.",
        {
          type: "figure", file: "rekaman-cctv-teras-dan-motor-di-depan-rumah.webp", width: 800, height: 580,
          alt: "Rekaman CCTV teras rumah dengan motor, kursi, dan kereta bayi di depannya",
          caption: "Teras, motor, dan jalan masuk masih muat dalam satu kamera. Contoh pekerjaan kami di Jabodetabek. Pelat diburamkan.",
        },
        "Menurut kami, 2MP cukup untuk rumah. Jarak dari teras ke pagar jarang lebih dari 10 meter, dan gambar 2MP masih jelas sampai kira-kira sejauh itu. Simpan selisih uangnya untuk menambah titik kamera. Perbandingannya ada di [[/blog/perbedaan-cctv-2mp-dan-5mp/|CCTV 2MP atau 5MP]].",
      ],
    },
    {
      id: "kos",
      title: "Rumah kos di sekitar kampus",
      blocks: [
        "Grogol, Palmerah, dan Kebon Jeruk banyak rumah kos. Titik yang wajar adalah gerbang, parkir motor, tangga, dan lorong. Jangan memasang kamera yang mengarah ke dalam kamar atau pintu kamar mandi, dan beri tahu penghuni bahwa lorongnya direkam.",
        {
          type: "figure", file: "monitor-cctv-di-atas-rak-dinding.webp", width: 960, height: 530,
          alt: "Monitor CCTV di dinding menampilkan empat belas sudut gedung dan halaman",
          caption: "Monitor di ruang penjaga memudahkan pengecekan tanpa HP. Contoh pekerjaan kami di Jabodetabek, bukan rumah kos di Jakarta Barat.",
        },
        "Letakkan DVR di ruang penjaga yang terkunci, jangan di lorong. Semua rekaman tersimpan di alat itu, jadi kalau DVR hilang, buktinya ikut hilang. Pembahasan lain ada di [[/pasang-cctv-kos-kosan/|CCTV untuk rumah kos]].",
      ],
    },
    {
      id: "tetangga",
      title: "Mengatur sudut kamera di lingkungan yang rapat",
      blocks: [
        "Di gang yang lebarnya hanya cukup untuk dua motor, kamera di teras Anda mudah ikut merekam pintu rumah seberang. Bicarakan lebih dulu dengan tetangga, lalu atur sudutnya bersama teknisi.",
        { type: "list", items: [
          "Miringkan kamera ke bawah sampai pagar dan motor Anda memenuhi sebagian besar gambar.",
          "Hindari jendela dan pintu orang lain. Geser titiknya ke sisi teras yang berlawanan kalau perlu.",
          "Periksa hasilnya di layar pada siang dan malam. Lampu teras tetangga bisa masuk ke lensa setelah gelap.",
          "Tutup sebagian gambar dengan fitur masking kalau DVR Anda menyediakannya.",
        ] },
        "Paket Loewix juga merekam suara satu arah. Kalau kamera berada dekat ruang tamu atau teras tetangga, putuskan sejak awal apakah suara perlu dinyalakan. Sampaikan pilihan itu saat teknisi mengatur DVR.",
        "Untuk CCTV gang yang dipakai bersama, tentukan satu orang yang memegang perekam dan sepakati kapan rekaman boleh dibuka. Kesepakatan ini lebih mudah dibuat sebelum ada kejadian.",
      ],
    },
    {
      id: "harga",
      title: "Daftar harga menurut jumlah kamera",
      blocks: [
        { type: "prices", counts: [4, 6, 8] },
        `Tidak ada biaya transport ke Jakarta Barat. Kabel yang melebihi jatah paket dihitung ${coaxial.priceFormatted} per meter.`,
        "Pilihan 2 kamera dan paket di atas 8 kamera ada di [[/harga-pasang-cctv/|rincian harga pasang CCTV]]. Paket sampai 8 kamera dilunasi setelah semuanya terpasang, sedangkan yang lebih besar memakai DP 50 persen.",
      ],
    },
    {
      id: "kecamatan",
      title: "Wilayah yang kami datangi",
      blocks: [
        "Delapan kecamatan: Cengkareng, Grogol Petamburan, Kalideres, Kebon Jeruk, Kembangan, Palmerah, Taman Sari, dan Tambora. Pesanggrahan dan Kebayoran Lama masuk halaman [[/jasa-pasang-cctv-jakarta-selatan/|pasang CCTV di Jakarta Selatan]].",
        "CCTV lama di rumah Anda mati atau gambarnya hilang? Kami juga menangani [[/jasa-service-cctv/|servis CCTV]] dan [[/tambah-kamera-cctv/|penambahan kamera]] di kecamatan yang sama.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Anda penyewa kamar dan hanya ingin melihat isi kamar saat pulang kampung? Satu kamera WiFi yang diletakkan di meja sudah memadai. Tidak perlu DVR, dan tidak perlu mengebor dinding milik orang lain.",
      ],
    },
  ],
  faqTitle: "Pertanyaan umum dari Jakarta Barat",
  faq: [
    { question: "Bolehkah memasang CCTV di lorong kos?", answer: "Sebaiknya hanya di area bersama seperti gerbang, tangga, dan lorong, dengan pemberitahuan kepada penghuni. Jangan arahkan ke dalam kamar." },
    { question: "Apakah harus membeli kamera 5MP untuk rumah?", answer: "Tidak. Untuk jarak teras ke pagar, 2MP umumnya cukup. 5MP lebih berguna untuk halaman panjang atau area usaha yang luas." },
    { question: "Bagaimana kalau rak toko sering dipindah?", answer: "Beri tahu saat survei. Titik kamera bisa dipilih di sudut yang tetap terbuka walaupun susunan raknya berubah." },
    { question: "Kapan saya harus membayar?", answer: "Setelah pemasangan untuk paket 2 sampai 8 kamera. Paket 9 sampai 16 kamera memakai uang muka 50 persen." },
  ],
  closing: {
    title: "Tanya dulu, survei kemudian",
    text: "Cari jasa pasang CCTV Jakarta Barat? Ceritakan jenis bangunannya dan pintu mana saja yang dipakai setiap hari. Dari situ kami bisa memperkirakan titiknya sebelum datang.",
  },
};

export const JAKARTA_PUSAT: AreaCity = {
  id: "jakarta-pusat",
  pageKey: "areaJakartaPusat",
  name: "Jakarta Pusat",
  areaServed: ["Kota Administrasi Jakarta Pusat"],
  headingAccent: "Kantor, Kios, dan Rumah",
  intro: [
    `Kami memasang CCTV di Jakarta Pusat untuk kantor, kios, tempat makan, dan rumah. Kantor umumnya memakai 6 sampai 8 kamera. Paket 8 kamera Loewix 2MP ${loewix(8)}, sudah termasuk pemasangan.`,
    "Kalau tempat Anda ada di dalam gedung atau pasar, urus izin pengelola lebih dulu. Tanpa izin itu, teknisi bisa ditolak masuk walaupun alatnya sudah siap.",
  ],
  sections: [
    {
      id: "izin",
      title: "Izin pengelola sebelum teknisi datang",
      blocks: [
        "Gedung kantor, apartemen, dan pasar punya aturan sendiri untuk pekerjaan di dalamnya. Tanyakan hal berikut ke pengelola sebelum menjadwalkan pemasangan.",
        { type: "list", items: [
          "Jam kerja yang diizinkan, terutama untuk pengeboran.",
          "Surat atau formulir untuk teknisi yang masuk.",
          "Batas area yang boleh dipasangi kamera. Lorong umum biasanya milik pengelola.",
          "Jalur kabel yang boleh dipakai di atas plafon.",
          "Akses barang dan parkir untuk membawa tangga.",
        ] },
        "Survei bisa dilakukan sebelum izin keluar. Saran titik kamera dan jalur kabelnya bisa Anda sampaikan ke pengelola saat mengajukan izin.",
      ],
    },
    {
      id: "kantor",
      title: "Kantor di gedung atau rumah toko",
      blocks: [
        "Pintu masuk, resepsionis, dan ruang yang menyimpan uang atau dokumen didahulukan. Ruang kerja staf cukup dipantau dari satu sudut. Jumlah akhirnya tetap ditentukan oleh survei, bukan tebakan dari luas ruangan.",
        {
          type: "figure", file: "rekaman-cctv-ruang-kerja-kantor-kecil.webp", width: 800, height: 656,
          alt: "Rekaman CCTV ruang kerja kantor kecil dengan beberapa meja dan papan tulis",
          caption: "Satu kamera di sudut mencakup semua meja. Contoh pekerjaan kami di Jabodetabek, bukan kantor di Jakarta Pusat. Orang diburamkan.",
        },
        "Kalau kantor Anda sudah punya rak jaringan, perekam bisa ikut diletakkan di sana. Raknya terkunci, listriknya sudah ada, dan kabelnya terkumpul di satu tempat. Pastikan masih ada ruang dan ventilasi untuk DVR.",
        {
          type: "figure", file: "rak-dinding-berisi-kabel-jaringan-kamera.webp", width: 800, height: 521,
          alt: "Rak dinding terbuka berisi perangkat jaringan dan kumpulan kabel",
          caption: "Rak dinding saat kabel sedang disambungkan. Contoh dari pekerjaan kami di Jabodetabek.",
        },
        "Pembagian kamera per ruangan kami tulis di [[/pasang-cctv-kantor/|pasang CCTV untuk kantor]].",
      ],
    },
    {
      id: "rumah",
      title: "Contoh pekerjaan kami di Menteng",
      blocks: [
        "Rumah ini punya garasi tertutup, tangga kayu, taman, dan jalan samping. Kameranya dibagi antara bagian dalam dan luar, sehingga orang yang masuk lewat taman tetap terlihat sebelum sampai ke pintu.",
        {
          type: "figure", file: "monitor-cctv-rumah-dan-taman-pekerjaan-menteng.webp", width: 960, height: 373,
          alt: "Layar CCTV menampilkan garasi, tangga, ruang tamu, taman, dan jalan samping rumah di Menteng",
          caption: "Tampilan kamera dari pekerjaan kami di Menteng, Jakarta Pusat. Jumlah kameranya bukan contoh isi paket.",
        },
        "Di rumah lama, jalur kabel perlu dilihat langsung. Plafonnya kadang tidak punya lubang periksa, dan sebagian pemilik tidak ingin dindingnya dibobok. Sampaikan ini sejak awal supaya teknisi mencari jalur lain.",
      ],
    },
    {
      id: "kios",
      title: "Kios di Tanah Abang, Senen, dan Pasar Baru",
      blocks: [
        "Kios dengan satu sisi terbuka cukup memakai 2 kamera: satu dari belakang menghadap pembeli, satu di atas meja kasir. Kamera dari depan mudah terhalang barang yang digantung.",
        "Tanyakan juga apakah listrik kios dimatikan setelah pasar tutup. Kalau ya, CCTV ikut mati pada malam hari, dan ini perlu dibicarakan dengan pengelola.",
        `Paket 2 kamera Loewix ${loewix(2)}. Penjelasannya ada di [[/harga-pasang-cctv-2-kamera/|biaya CCTV 2 kamera]].`,
      ],
    },
    {
      id: "tempat-makan",
      title: "Restoran dan ruang makan privat",
      blocks: [
        {
          type: "figure", file: "rekaman-cctv-meja-panjang-ruang-makan-privat.webp", width: 960, height: 403,
          alt: "Rekaman CCTV ruang makan dengan meja panjang dan kursi berjajar",
          caption: "Kamera di ruang makan dengan meja panjang. Contoh pekerjaan kami, lokasinya tidak kami sebutkan.",
        },
        "Ruang makan privat perlu dibahas dengan pemilik lebih dulu. Salah satu pilihannya adalah hanya merekam pintu supaya tamu tetap nyaman, sementara kasir dan dapur dipantau penuh. Untuk penginapan, baca [[/pasang-cctv-hotel/|pasang CCTV hotel]].",
      ],
    },
    {
      id: "akses",
      title: "Siapa yang boleh membuka rekaman",
      blocks: [
        "Di kantor dan tempat usaha, orang yang memegang akses CCTV sering berganti. Atur sejak hari pertama supaya Anda tidak kehilangan kendali atas rekamannya.",
        { type: "list", items: [
          "Simpan akun utama atas nama pemilik atau perusahaan, jangan atas nama satu karyawan.",
          "Buat akun terpisah untuk pengawas, dengan akses melihat saja kalau perekamnya mendukung.",
          "Ganti kata sandi setiap kali ada pemegang akses yang keluar.",
          "Catat letak DVR dan kuncinya, lalu simpan catatan itu di tempat yang diketahui dua orang.",
        ] },
        "Beri tahu karyawan dan tamu bahwa ruangan dipantau. Tulisan kecil di pintu masuk sudah cukup sebagai pemberitahuan. Toilet, ruang ganti, dan ruang ibadah tidak boleh dipasangi kamera.",
        "Kalau Anda pindah kantor saat masa sewa habis, CCTV bisa ikut dibawa. Kamera dan perekamnya dilepas, lalu dipasang lagi di tempat baru dengan jalur kabel yang disesuaikan. Prosesnya ada di [[/pindah-lokasi-cctv/|jasa pindah kamera CCTV]].",
      ],
    },
    {
      id: "harga",
      title: "Harga untuk 4, 8, dan 16 kamera",
      blocks: [
        { type: "prices", counts: [4, 8, 16] },
        `Harga di tabel tidak berubah karena lokasi, dan kami tidak menagih transport. Kabel tambahan ${coaxial.priceFormatted} per meter.`,
        "Sampai 8 kamera, pembayaran dilakukan setelah pekerjaan selesai. Di atas itu, separuhnya dibayar di muka. Kami menanggung pemasangan selama 3 bulan.",
      ],
    },
    {
      id: "kecamatan",
      title: "Kecamatan di Jakarta Pusat",
      blocks: [
        "Kami melayani Cempaka Putih, Gambir, Johar Baru, Kemayoran, Menteng, Sawah Besar, Senen, dan Tanah Abang. Persiapan sebelum teknisi datang ada di [[/survei-lokasi-gratis/|halaman survei lokasi gratis]]. Untuk alamat di Setiabudi atau Tebet, lihat [[/jasa-pasang-cctv-jakarta-selatan/|pasang CCTV di Jakarta Selatan]], dan untuk Pademangan lihat [[/jasa-pasang-cctv-jakarta-utara/|pasang CCTV di Jakarta Utara]].",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Ruang kerja kecil yang hanya butuh satu kamera dan tidak perlu menyimpan rekaman di DVR cukup memakai kamera WiFi. Anda bisa memasangnya sendiri tanpa izin pengeboran.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal CCTV di Jakarta Pusat",
  faq: [
    { question: "Apakah perlu izin gedung untuk pasang CCTV?", answer: "Umumnya perlu kalau Anda menyewa ruang di gedung, apartemen, atau pasar. Tanyakan jam kerja dan area yang boleh dipasangi kamera ke pengelola." },
    { question: "Bisakah pemasangan dilakukan akhir pekan?", answer: "Bisa. Teknisi kami bekerja setiap hari, termasuk Sabtu dan Minggu, selama pengelola gedung mengizinkan." },
    { question: "Berapa kamera untuk kantor?", answer: "Acuan kami 6 sampai 8 kamera. Survei bisa mengubah jumlahnya sesuai pintu dan ruangan yang perlu dipantau." },
    { question: "Apakah melayani instansi pemerintah dan hotel?", answer: "Ya. Kami pernah mengerjakan proyek untuk instansi pemerintah dan hotel. Penawarannya dibuat setelah survei." },
  ],
  closing: {
    title: "Atur survei di Jakarta Pusat",
    text: "Sebelum memakai jasa pasang CCTV Jakarta Pusat, kirim nama gedung atau jalan, lantai berapa, dan aturan pengelola yang sudah Anda ketahui.",
  },
};
