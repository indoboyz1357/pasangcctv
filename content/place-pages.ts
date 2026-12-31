// Isi halaman jenis tempat yang memakai kerangka components/AreaCityPage.tsx.
// Harga dari content/packages.ts, fakta lain dari references/stats.md.

import type { AreaCity } from "@/content/area-cities";
import { EXTRA_CABLE, LABOR_ONLY_PER_CAMERA_FORMATTED, getPackage } from "@/content/packages";

const loewix = (count: number) => getPackage("loewix-2mp", count).priceFormatted;
const [coaxial] = EXTRA_CABLE;
const JABODETABEK = ["Jakarta", "Bogor", "Depok", "Tangerang", "Bekasi"];

export const RESTORAN: AreaCity = {
  id: "restoran",
  pageKey: "pasangRestoran",
  name: "Restoran dan kafe",
  areaServed: JABODETABEK,
  headingAccent: "Kasir, Dapur, dan Ruang Makan",
  place: {
    heading: "Pasang CCTV Restoran dan Kafe",
    service: "Pasang CCTV Restoran dan Kafe",
    whatsapp: "Halo, saya ingin minta survei pasang CCTV untuk restoran atau kafe.",
  },
  intro: [
    `Kafe kecil bisa mulai dari 4 kamera: pintu, kasir, ruang duduk, dan dapur. Paketnya ${loewix(4)} untuk Loewix 2MP, sudah termasuk DVR, hard disk, kabel, dan pemasangan.`,
    "Restoran dengan beberapa ruangan butuh lebih banyak. Jumlahnya kami tentukan saat survei gratis, setelah melihat letak meja, lampu, dan jalur barang masuk.",
  ],
  sections: [
    {
      id: "kasir",
      title: "Kasir: satu kamera yang tidak boleh salah sudut",
      blocks: [
        "Kamera kasir harus melihat tiga hal sekaligus: laci uang, tangan kasir, dan layar mesin kasir. Titik yang pas biasanya di belakang atas kasir, menghadap ke pelanggan. Dari depan, tubuh pelanggan menutupi meja.",
        {
          type: "figure", file: "rekaman-cctv-meja-kasir-dan-ruang-makan-restoran.webp", width: 960, height: 413,
          alt: "Rekaman CCTV dari atas meja kasir restoran dengan deretan meja makan di belakangnya",
          caption: "Satu kamera mencakup meja kasir dan sebagian ruang makan. Contoh dari pekerjaan kami di Jabodetabek.",
        },
        "Samakan jam DVR dengan jam di mesin kasir. Kalau ada transaksi yang diragukan, Anda cukup mencari rekaman menurut jam di struk.",
        "Paket Loewix bisa merekam suara satu arah. Di kasir, suara membantu saat ada salah paham soal pesanan. Beri tahu karyawan kalau fitur ini dinyalakan.",
      ],
    },
    {
      id: "dapur",
      title: "Dapur: panas, uap, dan minyak",
      blocks: [
        "Kamera dapur cepat kotor. Lapisan minyak tipis membuat gambar berkabut, dan pemiliknya sering mengira kameranya rusak. Jauhkan kamera dari kompor dan penggorengan, lalu pilih tempat yang bisa dijangkau dengan tangga pendek.",
        {
          type: "figure", file: "rekaman-cctv-dapur-restoran-dengan-meja-stainless.webp", width: 800, height: 587,
          alt: "Rekaman CCTV dapur restoran dengan meja stainless, rak, dan lantai hijau",
          caption: "Lorong dapur terlihat penuh karena kamera berada di sudut, bukan di atas kompor. Contoh dari pekerjaan kami.",
        },
        { type: "list", items: [
          "Bersihkan kaca kamera bersamaan dengan jadwal membersihkan penghisap asap.",
          "Jangan memasang kamera tepat di atas alat pengukus atau mesin cuci piring.",
          "Lewatkan kabel jauh dari api dan pipa gas.",
          "Letakkan DVR di luar dapur. Panas dan minyak memperpendek umur hard disk.",
        ] },
      ],
    },
    {
      id: "barang",
      title: "Penerimaan bahan dan area ambil pesanan",
      blocks: [
        "Bahan makanan datang pagi, sering sebelum pemilik ada di tempat. Kamera di pintu belakang mencatat jumlah kotak yang turun dan siapa yang menerimanya. Letakkan timbangan di dalam jangkauan kamera itu.",
        {
          type: "figure", file: "rekaman-cctv-area-ambil-pesanan-dan-bakery.webp", width: 960, height: 394,
          alt: "Rekaman CCTV area pengambilan pesanan dengan meja panjang, rak, dan dispenser air",
          caption: "Area pengambilan pesanan yang dipisahkan dari dapur. Contoh dari pekerjaan kami di Jabodetabek.",
        },
        "Untuk pesanan antar, sediakan satu meja khusus dan arahkan kamera ke meja itu. Kalau kurir atau pelanggan bilang ada pesanan yang tertukar, Anda bisa melihat kantong mana yang diambil.",
      ],
    },
    {
      id: "ruang-makan",
      title: "Ruang makan: pantau tanpa membuat tamu risih",
      blocks: [
        "Tamu datang untuk makan, jadi kamera sebaiknya tidak menonjol. Pilih sudut plafon yang sejajar dengan pintu, bukan tepat di atas meja. Kamera berbentuk kubah lebih kecil dan warnanya mudah menyatu dengan plafon.",
        {
          type: "figure", file: "rekaman-cctv-pintu-kaca-ruang-makan-restoran.webp", width: 960, height: 388,
          alt: "Rekaman CCTV ruang makan dengan dinding dan pintu kaca menghadap taman",
          caption: "Dinding kaca membuat cahaya berubah sepanjang hari. Contoh dari pekerjaan kami, lokasinya tidak kami sebutkan.",
        },
        "Dinding kaca perlu diuji dua kali. Pada siang hari cahaya luar bisa membuat ruangan gelap di rekaman, sedangkan pada malam hari kaca memantulkan lampu. Minta teknisi menunjukkan gambarnya di dua keadaan itu, atau kirim tangkapan layar malam hari setelah pemasangan.",
        "Toilet dan ruang ganti karyawan tidak boleh dipasangi kamera. Lorong menuju toilet boleh, asalkan pintunya tidak terlihat sampai ke dalam.",
      ],
    },
    {
      id: "jumlah",
      title: "Menyusun jumlah kamera",
      blocks: [
        "Pakai urutan ini kalau anggaran terbatas. Tambahkan dari atas ke bawah, dan berhenti ketika kebutuhan Anda sudah terpenuhi.",
        { type: "steps", items: [
          "Kasir.",
          "Pintu masuk pelanggan.",
          "Pintu belakang atau tempat bahan datang.",
          "Dapur.",
          "Ruang makan utama.",
          "Parkir, ruang makan kedua, dan gudang kering.",
        ] },
        "Restoran di ruko dua lantai mirip dengan toko, jadi baca juga [[/pasang-cctv-ruko/|titik kamera di ruko]]. Kalau tempatnya punya halaman yang luas, pembahasan jaraknya ada di [[/blog/perbedaan-cctv-2mp-dan-5mp/|CCTV 2MP atau 5MP]].",
      ],
    },
    {
      id: "harga",
      title: "Harga paket terpasang",
      blocks: [
        { type: "prices", counts: [4, 8, 16] },
        `Harga berlaku untuk seluruh Jabodetabek, tanpa biaya transport. Kabel di luar jatah paket ${coaxial.priceFormatted} per meter. Jumlah kamera lain ada di [[/paket-cctv/|daftar paket CCTV]].`,
        "Paket 4 dan 8 kamera dibayar setelah pemasangan. Paket 16 kamera memakai uang muka 50 persen. Pemasangan kami bergaransi 3 bulan.",
      ],
    },
    {
      id: "jadwal",
      title: "Memasang tanpa mengganggu jam buka",
      blocks: [
        "Sampaikan jam ramai dan hari libur tempat Anda. Pengeboran dan penarikan kabel menimbulkan debu, jadi meja, alat makan, dan bahan makanan perlu ditutup lebih dulu.",
        "Kalau restorannya masih direnovasi, tarik kabel sebelum plafon ditutup. Kamera dipasang belakangan, setelah lampu dan meja berada di tempat akhirnya. Persiapan lengkapnya ada di [[/blog/persiapan-sebelum-pasang-cctv/|persiapan sebelum pasang CCTV]].",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Gerai kecil di dalam pujasera, dengan satu meja kasir dan tanpa gudang, bisa memakai satu kamera WiFi yang dipasang sendiri. Anda baru memerlukan DVR kalau titiknya lebih dari satu.",
      ],
    },
  ],
  faqTitle: "Pertanyaan pemilik restoran dan kafe",
  faq: [
    { question: "Berapa kamera untuk kafe kecil?", answer: "Mulai dari 4 kamera: pintu, kasir, ruang duduk, dan dapur. Tambah satu di pintu belakang kalau bahan datang lewat sana." },
    { question: "Bolehkah CCTV dipasang di ruang makan?", answer: "Boleh, sebaiknya di sudut plafon dan dengan pemberitahuan di pintu masuk. Toilet dan ruang ganti tidak boleh dipasangi kamera." },
    { question: "Kenapa CCTV dapur cepat buram?", answer: "Uap dan minyak menempel di kaca kamera. Bersihkan secara rutin, dan geser kamera kalau letaknya terlalu dekat dengan kompor." },
    { question: "Bisakah memantau beberapa cabang dari satu HP?", answer: "Umumnya bisa, kalau setiap cabang punya internet dan perekamnya ditambahkan ke akun yang sama. Sampaikan jumlah cabangnya saat survei." },
  ],
  closing: {
    title: "Minta survei untuk tempat makan Anda",
    text: "Untuk pasang CCTV restoran, kirim denah atau foto ruangan, jumlah pintu, dan jam ramai lewat WhatsApp.",
  },
};

export const PERUMAHAN: AreaCity = {
  id: "perumahan",
  pageKey: "pasangPerumahan",
  name: "Perumahan dan RW",
  areaServed: JABODETABEK,
  headingAccent: "Gerbang, Portal, dan Jalan",
  place: {
    heading: "Pasang CCTV Perumahan dan RW",
    service: "Pasang CCTV Perumahan",
    whatsapp: "Halo, saya pengurus lingkungan dan ingin minta survei pasang CCTV perumahan.",
  },
  intro: [
    "CCTV lingkungan dimulai dari jalan masuk, bukan dari jumlah rumah. Hitung dulu berapa gerbang dan portal yang dipakai kendaraan, karena di situlah kamera paling berguna.",
    `Kami pernah mengerjakan CCTV skala RW. Paket 8 kamera Loewix 2MP ${loewix(8)} sudah terpasang, tetapi kebutuhan kabel di jalan terbuka harus diukur lewat survei lebih dulu.`,
  ],
  sections: [
    {
      id: "contoh",
      title: "Contoh pekerjaan kami di lingkungan RW",
      blocks: [
        "Rekaman ini berasal dari satu lingkungan RW di Depok. Kamera pertama menghadap pertigaan di depan pos jaga. Dari titik itu, kendaraan yang datang dari dua arah terlihat sebelum masuk ke dalam.",
        {
          type: "figure", file: "rekaman-cctv-pos-jaga-lingkungan-rw-malam-hari.webp", width: 960, height: 405,
          alt: "Rekaman CCTV malam hari di pertigaan depan pos jaga lingkungan RW",
          caption: "Pos jaga pada malam hari, dari pekerjaan kami di Depok. Papan nama diburamkan.",
        },
        "Kamera lain menghadap portal di jalan samping. Portal yang ditutup malam hari tetap perlu kamera, karena pejalan kaki dan motor masih bisa lewat di sisinya.",
        {
          type: "figure", file: "rekaman-cctv-portal-jalan-lingkungan-malam-hari.webp", width: 960, height: 405,
          alt: "Rekaman CCTV jalan lingkungan dengan portal terbuka pada malam hari",
          caption: "Portal dan celah di sampingnya masuk dalam satu gambar. Lingkungan yang sama di Depok.",
        },
      ],
    },
    {
      id: "titik",
      title: "Menentukan titik kamera di jalan",
      blocks: [
        "Ajak dua orang berjalan keliling dengan denah lingkungan. Beri tanda di tempat-tempat berikut, lalu urutkan dari yang paling sering dilewati orang luar.",
        { type: "steps", items: [
          "Gerbang utama, dengan arah yang melihat kendaraan masuk dari depan.",
          "Portal atau jalan tembus ke kampung sebelah.",
          "Pertigaan yang menghubungkan beberapa gang.",
          "Tempat yang gelap atau sering dijadikan parkir liar.",
          "Fasilitas bersama, misalnya taman bermain, musala, atau balai warga.",
        ] },
        "Jalan lurus yang panjang cukup dipantau dari satu ujung, asalkan yang dicari adalah gerakan orang dan kendaraan. Untuk mengenali wajah, orangnya harus lewat dekat kamera. Perkiraan kami, gambar 2MP jelas sampai sekitar 10 meter dan 5MP sekitar 15 sampai 20 meter.",
        {
          type: "figure", file: "rekaman-cctv-jalan-lurus-di-antara-rumah-warga.webp", width: 960, height: 405,
          alt: "Rekaman CCTV jalan lurus di antara rumah warga dengan tiang listrik",
          caption: "Satu kamera melihat jalan sampai ke ujung, tetapi orang di kejauhan hanya tampak kecil.",
        },
      ],
    },
    {
      id: "kabel-listrik",
      title: "Kabel, listrik, dan tempat perekam",
      blocks: [
        "Ini bagian yang paling menentukan biaya. Kabel antarjalan bisa jauh lebih panjang daripada di rumah, dan ada tiga pertanyaan yang harus dijawab sebelum menghitung.",
        { type: "list", items: [
          "Tiang mana yang boleh dipakai. Tiang listrik dan tiang telepon milik perusahaan, jadi perlu izin atau tiang sendiri.",
          "Listrik diambil dari mana, dan siapa yang membayar tagihannya. Pos jaga biasanya pilihan paling mudah.",
          "Perekam disimpan di mana. Pilih ruangan yang terkunci dan tidak bocor, misalnya kantor RW atau pos yang dijaga.",
        ] },
        "Kalau dua titik terpisah terlalu jauh, serat optik bisa menjadi jawabannya. Kami pernah mengerjakan sambungan seperti itu, dan harganya dihitung terpisah dari paket. Perbedaan jenis kabelnya ada di [[/blog/kabel-cctv-coaxial-vs-utp/|kabel CCTV coaxial dan UTP]].",
        {
          type: "figure", file: "rekaman-cctv-jalan-lingkungan-pagi-hari.webp", width: 960, height: 405,
          alt: "Rekaman CCTV jalan lingkungan pada pagi hari dengan pagar dan pepohonan",
          caption: "Titik ini mudah diberi listrik karena dekat dengan rumah warga. Contoh dari lingkungan yang sama.",
        },
      ],
    },
    {
      id: "aturan",
      title: "Sepakati aturan warga sebelum membeli",
      blocks: [
        "CCTV lingkungan merekam semua orang yang lewat, termasuk warga sendiri. Bahas empat hal ini di rapat, lalu tulis hasilnya.",
        { type: "list", items: [
          "Siapa yang memegang akses. Dua sampai tiga orang sudah cukup.",
          "Cara warga meminta rekaman, misalnya lewat ketua RT dengan menyebut tanggal dan jam.",
          "Larangan menyebarkan potongan rekaman di grup WhatsApp.",
          "Siapa yang mengurus kamera kalau ada yang mati, dan dari mana biayanya.",
        ] },
        "Dasar hukumnya kami rangkum di [[/blog/aturan-pasang-cctv/|aturan pasang CCTV]]. Kamera di jalan sebaiknya tidak menghadap langsung ke teras atau jendela warga. Kalau ada rumah yang ikut terekam, bicarakan dengan pemiliknya dan geser sudutnya.",
      ],
    },
    {
      id: "harga",
      title: "Harga paket dan cara pembayaran",
      blocks: [
        { type: "prices", counts: [4, 8, 16] },
        `Tabel ini memuat paket dengan jatah kabel biasa. Untuk jalan lingkungan, kelebihan kabel ${coaxial.priceFormatted} per meter hampir selalu perlu dihitung. Tiang dan pekerjaan khusus dibahas saat survei, dan Anda menerima penawarannya sebelum memutuskan.`,
        "Uang muka 50 persen berlaku mulai 9 kamera. Paket 4 dan 8 kamera dibayar setelah terpasang. Penawaran tertulis memudahkan pengurus menjelaskan biayanya ke warga.",
      ],
    },
    {
      id: "bertahap",
      title: "Memasang bertahap",
      blocks: [
        "Iuran warga tidak harus terkumpul sekaligus. Mulai dari gerbang utama dan satu portal, lalu tambah titik lain setelah warga merasakan manfaatnya. Supaya tidak membeli dua kali, pilih perekam dengan kanal yang masih kosong sejak awal.",
        "Penambahan titik kami bahas di [[/tambah-kamera-cctv/|tambah kamera CCTV]]. Untuk kamera di rumah masing-masing warga, lihat [[/pasang-cctv-rumah/|pasang CCTV rumah]].",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Kalau yang dibutuhkan hanya melihat keadaan di dalam pos jaga, satu kamera WiFi yang dipasang sendiri sudah cukup. Uangnya lebih baik dipakai untuk lampu jalan dulu, karena jalan yang terang juga membuat rekaman nanti lebih jelas.",
      ],
    },
  ],
  faqTitle: "Pertanyaan pengurus RT, RW, dan perumahan",
  faq: [
    { question: "Berapa kamera untuk satu RW?", answer: "Tergantung jumlah jalan masuk, bukan jumlah rumah. Survei menghitung gerbang, portal, dan pertigaan yang perlu dipantau." },
    { question: "Bolehkah kamera dipasang di tiang listrik?", answer: "Tiang itu milik perusahaan listrik, jadi perlu izin. Pilihan lain adalah pos jaga, rumah warga yang bersedia, atau tiang sendiri." },
    { question: "Siapa yang sebaiknya memegang rekaman?", answer: "Dua sampai tiga pengurus yang ditunjuk di rapat warga, dengan aturan tertulis tentang cara meminta rekaman." },
    { question: "Apakah surveinya gratis untuk lingkungan?", answer: "Ya, di seluruh Jabodetabek. Sebaiknya ada satu pengurus yang ikut berjalan keliling saat survei." },
  ],
  closing: {
    title: "Ajukan survei lingkungan",
    text: "Untuk pasang CCTV perumahan, kirim nama lingkungan, jumlah gerbang dan portal, serta denah kalau ada. Penawarannya bisa Anda bawa ke rapat warga.",
  },
};

export const KOS: AreaCity = {
  id: "kos",
  pageKey: "pasangKos",
  name: "Rumah kos",
  areaServed: JABODETABEK,
  headingAccent: "Gerbang, Parkir, dan Lorong",
  place: {
    heading: "Pasang CCTV Kos",
    service: "Pasang CCTV Rumah Kos",
    whatsapp: "Halo, saya pemilik kos dan ingin minta survei pasang CCTV.",
  },
  intro: [
    `Rumah kos satu bangunan bisa dimulai dari 4 kamera: gerbang, parkir motor, tangga, dan lorong utama. Paketnya ${loewix(4)} untuk Loewix 2MP, sudah terpasang dan bisa dibuka dari HP.`,
    "Kamera hanya untuk area bersama. Kamar, kamar mandi, dan bagian dalam pintu kamar tidak boleh terekam, dan penghuni perlu tahu sejak awal bahwa ada CCTV.",
  ],
  sections: [
    {
      id: "gerbang",
      title: "Gerbang: siapa yang masuk dan jam berapa",
      blocks: [
        "Pemilik kos jarang ada di lokasi, jadi rekaman gerbang adalah catatan tamu Anda. Pasang kamera di dalam, menghadap orang yang masuk. Kalau kamera menghadap ke jalan dari luar, yang terlihat hanya punggung orang yang membuka pintu.",
        "Lampu di atas gerbang lebih penting daripada merek kamera. Orang yang masuk pukul sebelas malam harus tetap terlihat wajahnya. Kamera ColorVu menampilkan warna pada malam hari, sehingga jaket atau helmnya bisa dikenali. Cara kerjanya ada di [[/blog/cctv-malam-hari/|CCTV malam hari]].",
        "Kalau kos memakai kunci bersama, catat juga siapa yang memegang duplikatnya. Rekaman menunjukkan orangnya, dan catatan kunci menunjukkan apakah ia memang berhak masuk.",
      ],
    },
    {
      id: "parkir",
      title: "Parkir motor",
      blocks: [
        "Motor adalah barang penghuni yang paling mahal di area bersama. Tempatkan kamera cukup tinggi dengan sudut ke bawah, supaya motor di baris belakang tidak tertutup baris depan.",
        {
          type: "figure", file: "rekaman-cctv-parkir-motor-di-tepi-jalan-malam.webp", width: 960, height: 456,
          alt: "Rekaman CCTV malam hari menampilkan deretan motor yang diparkir di tepi jalan",
          caption: "Parkir motor pada malam hari. Motor yang rapat saling menutupi, jadi sudut dari atas lebih aman. Contoh tampilan kamera, pelat diburamkan.",
        },
        "Minta penghuni memarkir dengan arah yang sama. Aturan kecil ini membuat jalan keluar jelas, dan motor yang digeser pada malam hari langsung terlihat berbeda di rekaman.",
      ],
    },
    {
      id: "lorong",
      title: "Lorong dan tangga",
      blocks: [
        "Satu kamera di ujung lorong bisa melihat semua pintu dari samping. Posisi ini cukup untuk tahu siapa yang keluar masuk, tanpa memperlihatkan isi kamar ketika pintunya terbuka.",
        {
          type: "figure", file: "monitor-cctv-lorong-dan-tangga-bangunan.webp", width: 800, height: 467,
          alt: "Monitor CCTV menampilkan empat gambar lorong sempit, pintu, dan tangga di dalam bangunan",
          caption: "Lorong sempit dan tangga butuh kamera sendiri di tiap lantai. Contoh dari pekerjaan kami di Jabodetabek. Orang diburamkan.",
        },
        "Untuk kos bertingkat, dahulukan tangga. Setiap orang yang naik pasti melewatinya, jadi satu kamera di sana mewakili satu lantai. Kamera berbentuk kubah cocok untuk lorong karena badannya pendek dan tidak mudah tersenggol barang pindahan.",
        {
          type: "figure", file: "kamera-kubah-di-sudut-plafon-lorong.webp", width: 960, height: 576,
          alt: "Kamera CCTV berbentuk kubah terpasang di sudut plafon",
          caption: "Kamera kubah di sudut plafon, hasil pemasangan tim kami.",
        },
        "Jalan samping yang menuju jemuran atau pintu belakang juga perlu dilihat. Sisi ini jarang dilewati, tetapi sering tidak dikunci.",
        {
          type: "figure", file: "rekaman-cctv-lorong-samping-bangunan.webp", width: 960, height: 481,
          alt: "Rekaman CCTV lorong berlantai keramik di samping bangunan pada malam hari",
          caption: "Lorong samping yang terang mudah dipantau dengan satu kamera. Contoh dari pekerjaan kami di Jabodetabek.",
        },
      ],
    },
    {
      id: "aturan",
      title: "Aturan rekaman untuk penghuni",
      blocks: [
        "Masukkan soal CCTV ke perjanjian sewa. Penghuni yang sudah membacanya jarang mempermasalahkan kamera. Isinya cukup singkat.",
        { type: "list", items: [
          "Daftar area yang direkam, ditulis satu per satu.",
          "Siapa yang bisa membuka rekaman. Sebaiknya hanya pemilik dan satu penjaga.",
          "Cara meminta rekaman kalau ada barang hilang, dengan menyebut tanggal dan perkiraan jam.",
          "Pernyataan bahwa kamar dan kamar mandi tidak direkam.",
        ] },
        "Jangan membagikan akses langsung ke semua penghuni. Rekaman itu juga memuat jam pulang orang lain, dan informasi seperti itu bisa disalahgunakan.",
        "Paket Loewix bisa merekam suara. Untuk lorong kos, kami menyarankan fitur itu dimatikan supaya percakapan penghuni tidak ikut tersimpan.",
      ],
    },
    {
      id: "dvr-internet",
      title: "Tempat DVR dan internet",
      blocks: [
        "Simpan DVR di ruang penjaga atau lemari yang terkunci. Jangan di dapur bersama atau di bawah tangga yang terbuka. Listriknya sebaiknya tidak satu sakelar dengan lampu lorong, karena lampu itu dimatikan setiap pagi.",
        "Supaya bisa dilihat dari rumah Anda, DVR perlu internet. Pakai kabel LAN ke router, dan jangan mengandalkan WiFi penghuni yang kata sandinya sering diganti. Langkahnya ada di [[/blog/cara-melihat-cctv-dari-hp/|cara melihat CCTV dari HP]].",
      ],
    },
    {
      id: "harga",
      title: "Harga paket untuk rumah kos",
      blocks: [
        { type: "prices", counts: [4, 6, 8] },
        `Kos dua lantai dengan satu tangga biasanya cukup di kisaran ini. Kelebihan kabel ${coaxial.priceFormatted} per meter, dan lorong yang panjang bisa menambah pemakaiannya. Rincian lain ada di [[/harga-pasang-cctv/|harga pasang CCTV]].`,
        "Pembayaran dilakukan setelah CCTV terpasang. Garansi pemasangan 3 bulan, dan garansi unitnya ada di tabel.",
        "Punya beberapa rumah kos? Sampaikan semuanya sekaligus. Perekam di tiap lokasi umumnya bisa dimasukkan ke satu akun di HP Anda.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Kos dengan dua atau tiga kamar yang menempel di rumah Anda sendiri mungkin cukup diawasi satu kamera WiFi di teras. Anda ada di tempat setiap hari, jadi rekaman lengkap di DVR belum tentu terpakai.",
      ],
    },
  ],
  faqTitle: "Pertanyaan pemilik kos",
  faq: [
    { question: "Bolehkah memasang CCTV di lorong kos?", answer: "Boleh, selama hanya merekam area bersama dan penghuni diberi tahu. Atur sudutnya supaya isi kamar tidak terlihat saat pintu terbuka." },
    { question: "Berapa kamera untuk kos dua lantai?", answer: "Umumnya mulai dari 4: gerbang, parkir, tangga, dan lorong. Tambah kamera kalau ada pintu belakang atau lantai yang punya jalan keluar sendiri." },
    { question: "Apakah CCTV kos bisa dilihat dari luar kota?", answer: "Bisa, selama DVR menyala dan tersambung ke internet. Setting ke HP sudah termasuk di paket kami." },
    { question: "Bagaimana kalau penghuni meminta rekaman?", answer: "Minta tanggal dan perkiraan jamnya, lalu Anda yang membuka dan memeriksanya. Hindari memberi akses langsung ke aplikasi." },
  ],
  closing: {
    title: "Survei gratis untuk rumah kos",
    text: "Untuk pasang CCTV kos, kirim jumlah lantai, jumlah kamar, dan foto gerbang lewat WhatsApp. Survei bisa dijadwalkan saat penjaga ada di tempat.",
  },
};

export const SEKOLAH: AreaCity = {
  id: "sekolah",
  pageKey: "pasangSekolah",
  name: "Sekolah",
  areaServed: JABODETABEK,
  headingAccent: "Gerbang, Tangga, dan Halaman",
  place: {
    heading: "Pasang CCTV Sekolah",
    service: "Pasang CCTV Sekolah",
    whatsapp: "Halo, saya dari pihak sekolah dan ingin minta survei pasang CCTV.",
  },
  intro: [
    "CCTV sekolah sebaiknya dimulai dari tempat anak berpindah: gerbang, tangga, koridor, dan halaman. Ruang kelas bisa menyusul setelah aturannya disepakati.",
    `Paket 8 kamera Loewix 2MP ${loewix(8)} dan 16 kamera ${loewix(16)}, sudah terpasang. Jumlah yang cocok untuk sekolah Anda ditentukan lewat survei gratis.`,
  ],
  sections: [
    {
      id: "gerbang",
      title: "Gerbang dan area antar jemput",
      blocks: [
        "Jam masuk dan jam pulang adalah waktu yang paling ramai. Kamera di sini harus menjawab satu pertanyaan: anak ini pulang dengan siapa. Karena itu arahkan ke tempat anak bertemu penjemputnya, bukan hanya ke pintu pagar.",
        {
          type: "figure", file: "rekaman-cctv-area-turun-penumpang-di-depan-gedung.webp", width: 960, height: 407,
          alt: "Rekaman CCTV area turun penumpang di depan gedung pada malam hari dengan satu mobil melintas",
          caption: "Area turun penumpang yang terlihat utuh dari satu kamera. Contoh sudut kamera, bukan sekolah. Orang diburamkan.",
        },
        "Jalan di depan sekolah layak mendapat kamera kedua. Dari sana terlihat kendaraan yang berhenti lama dan anak yang menyeberang. Atur sudutnya supaya rumah warga di seberang tidak ikut terekam.",
        {
          type: "figure", file: "rekaman-cctv-jalan-di-depan-gerbang.webp", width: 960, height: 493,
          alt: "Rekaman CCTV jalan lingkungan di depan pagar kayu dengan satu mobil terparkir",
          caption: "Kamera yang sejajar dengan pagar melihat jalan sampai ke ujung. Contoh dari pekerjaan kami di lingkungan perumahan.",
        },
      ],
    },
    {
      id: "tangga-koridor",
      title: "Tangga, koridor, dan sudut yang sepi",
      blocks: [
        "Perselisihan antarsiswa jarang terjadi di depan guru. Tempatnya di tangga, belakang gedung, atau lorong menuju kantin. Tanyakan ke guru piket dan penjaga sekolah, karena mereka tahu sudut mana yang sering kosong.",
        {
          type: "figure", file: "monitor-cctv-tangga-dan-ruangan-kosong.webp", width: 960, height: 286,
          alt: "Monitor CCTV menampilkan beberapa tangga dan ruangan kosong",
          caption: "Tangga dilihat dari dua arah, dan ruangan kosong tetap dipantau setelah jam pulang. Contoh dari pekerjaan kami di Jabodetabek, bukan sekolah.",
        },
        "Untuk selasar yang terbuka, pilih titik di bawah atap. Hujan yang tertiup angin bisa membasahi lensa, dan cahaya siang yang kuat dari luar membuat orang di selasar tampak gelap. Pilihan bentuk kameranya ada di [[/blog/cctv-indoor-dan-outdoor/|CCTV indoor dan outdoor]].",
        {
          type: "figure", file: "rekaman-cctv-selasar-dengan-pagar-dan-taman.webp", width: 960, height: 376,
          alt: "Rekaman CCTV selasar terbuka dengan pagar besi, dinding batu, dan tanaman",
          caption: "Selasar terbuka di samping taman. Contoh sudut kamera dari pekerjaan kami, lokasinya tidak kami sebutkan.",
        },
        "Kamera di lorong menuju toilet boleh dipasang, asalkan pintu toilet hanya terlihat dari luar. Di dalam toilet, ruang ganti, dan ruang UKS tidak boleh ada kamera.",
      ],
    },
    {
      id: "ruang",
      title: "Laboratorium, perpustakaan, dan ruang tata usaha",
      blocks: [
        "Ruangan yang berisi komputer, alat praktik, atau uang didahulukan sebelum ruang kelas. Satu kamera menghadap pintu biasanya cukup, karena yang perlu diketahui adalah siapa yang masuk di luar jam pelajaran.",
        "Kamera di kelas adalah keputusan sekolah, bukan keputusan teknisi. Bahas dulu dengan guru dan komite: untuk apa rekamannya, siapa yang menonton, dan berapa lama disimpan. Tanpa kesepakatan itu, kamera kelas mudah menimbulkan masalah baru.",
      ],
    },
    {
      id: "akses",
      title: "Siapa yang boleh melihat rekaman",
      blocks: [
        "Rekaman sekolah berisi anak-anak, jadi aksesnya harus lebih ketat daripada di toko atau kantor.",
        { type: "steps", items: [
          "Tunjuk dua orang, misalnya kepala sekolah dan satu staf. Hanya mereka yang memegang kata sandi.",
          "Orang tua yang membutuhkan rekaman mengajukan permintaan tertulis dengan tanggal dan jam.",
          "Rekaman ditonton bersama di sekolah, tidak dikirim lewat WhatsApp.",
          "Setiap permintaan dicatat di buku, lengkap dengan alasannya.",
          "Kata sandi diganti setiap ada pergantian petugas.",
        ] },
        "Pasang tulisan kecil di gerbang bahwa area ini dipantau CCTV. Tulisan itu juga membantu saat ada tamu yang bertanya.",
      ],
    },
    {
      id: "jadwal",
      title: "Pemasangan di luar jam belajar",
      blocks: [
        "Pengeboran dan tangga tidak cocok dengan halaman yang penuh anak. Pilih akhir pekan atau masa libur, karena teknisi kami juga bekerja pada Sabtu dan Minggu. Minta satu orang dari sekolah mendampingi dan membukakan ruangan. Yang dicek saat kunjungan pertama dijelaskan di [[/survei-lokasi-gratis/|survei lokasi gratis]].",
        "Siapkan denah gedung dan letak panel listrik. Untuk sekolah dengan beberapa gedung, jarak antargedung menentukan jenis kabel dan biayanya, jadi bagian ini diukur lebih dulu saat survei.",
      ],
    },
    {
      id: "harga",
      title: "Harga paket dan pembayaran",
      blocks: [
        { type: "prices", counts: [8, 12, 16] },
        `Harga sudah termasuk pemasangan di seluruh Jabodetabek. Kabel tambahan ${coaxial.priceFormatted} per meter. Kebutuhan di atas 16 kamera ditawarkan terpisah, dan gambarannya ada di [[/harga-pasang-cctv-16-kamera/|harga pasang CCTV 16 kamera]].`,
        "Paket 8 kamera dibayar setelah terpasang. Paket 12 dan 16 kamera memakai uang muka 50 persen. Kalau sekolah butuh penawaran tertulis untuk yayasan atau komite, sampaikan saat survei.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Tempat les di rumah dengan satu ruang belajar cukup memakai satu kamera WiFi yang menghadap pintu. Paket dengan DVR baru berguna kalau ada gerbang, halaman, atau lebih dari satu ruangan.",
      ],
    },
  ],
  faqTitle: "Pertanyaan pihak sekolah",
  faq: [
    { question: "Di mana CCTV sekolah sebaiknya dipasang lebih dulu?", answer: "Di gerbang dan area penjemputan, lalu tangga, koridor, dan halaman. Ruang kelas menyusul setelah ada kesepakatan dengan guru dan komite." },
    { question: "Bolehkah orang tua melihat CCTV sekolah dari HP?", answer: "Sebaiknya tidak, karena rekaman memuat anak orang lain. Buat prosedur permintaan rekaman lewat petugas yang ditunjuk." },
    { question: "Bisakah dipasang saat libur sekolah?", answer: "Bisa. Teknisi kami bekerja setiap hari, termasuk akhir pekan. Pastikan ada petugas sekolah yang mendampingi." },
    { question: "Berapa kamera untuk sekolah?", answer: "Tergantung jumlah gerbang, tangga, dan gedung. Survei gratis menentukan angkanya sebelum Anda memutuskan." },
  ],
  closing: {
    title: "Minta survei untuk sekolah Anda",
    text: "Untuk pasang CCTV sekolah, kirim alamat, jumlah gedung dan lantai, serta hari yang memungkinkan untuk survei.",
  },
};

export const PABRIK: AreaCity = {
  id: "pabrik",
  pageKey: "pasangPabrik",
  name: "Pabrik",
  areaServed: JABODETABEK,
  headingAccent: "Produksi, Gerbang, dan Area Panas",
  place: {
    heading: "Pasang CCTV Pabrik",
    service: "Pasang CCTV Pabrik",
    whatsapp: "Halo, saya ingin minta survei pasang CCTV untuk pabrik.",
  },
  intro: [
    "CCTV pabrik tidak bisa dihitung dari luas bangunannya. Yang menentukan adalah jumlah pintu, lini produksi, dan area berisiko, jadi penawaran kami selalu dimulai dari survei gratis.",
    `Kami pernah mengerjakan sistem di pabrik minyak goreng di Bekasi, dengan kamera untuk area minim cahaya, pendeteksi panas, dan alarm. Untuk pabrik kecil, paket 16 kamera Loewix 2MP ${loewix(16)} bisa menjadi titik awal.`,
  ],
  sections: [
    {
      id: "tiga-tujuan",
      title: "Pisahkan tiga tujuan sebelum menghitung kamera",
      blocks: [
        "Satu pabrik biasanya punya tiga kebutuhan yang berbeda, dan setiap kebutuhan memakai kamera dengan cara yang berbeda pula.",
        { type: "list", items: [
          "Keamanan: gerbang, pagar, gudang jadi, dan ruang yang berisi uang atau dokumen.",
          "Keselamatan: jalur forklift, panel listrik, area panas, dan pintu darurat.",
          "Produksi: titik tempat barang sering tersendat, tertukar, atau rusak.",
        ] },
        "Tulis ketiganya di denah dengan warna berbeda. Kalau satu titik menjawab dua kebutuhan, dahulukan titik itu. Cara ini juga memudahkan Anda menjelaskan anggarannya ke manajemen.",
      ],
    },
    {
      id: "area-berisiko",
      title: "Area panas, gelap, dan berdebu",
      blocks: [
        "Kamera biasa punya batas. Ruang boiler terlalu panas, ruang penggilingan terlalu berdebu, dan gudang malam hari terlalu gelap. Di area seperti ini jenis kameranya dipilih khusus, dan harganya tidak mengikuti tabel paket.",
        "Selain pabrik di Bekasi tadi, kami pernah memasang kamera thermal yang membaca perbedaan suhu. Kamera seperti ini membantu menemukan titik yang memanas sebelum terlihat asap. Ia melengkapi alat pemadam dan pemeriksaan rutin, dan tidak menggantikannya.",
        "Sampaikan juga area yang disemprot air setiap selesai kerja. Kamera dan sambungannya harus dijauhkan dari semprotan, atau dipasang di sisi yang tidak terkena.",
      ],
    },
    {
      id: "gudang-jadi",
      title: "Bahan baku, barang jadi, dan pintu muat",
      blocks: [
        "Barang bisa keluar lewat jalur yang sama dengan pengiriman yang sah, yaitu pintu muat. Kamera di sini harus melihat isi bak truk, jumlah palet, dan orang yang menandatangani surat jalan.",
        {
          type: "figure", file: "monitor-cctv-gudang-barang-dan-palet.webp", width: 960, height: 388,
          alt: "Monitor CCTV menampilkan gudang luas berisi tumpukan barang dan palet kardus",
          caption: "Tiga sudut gudang dalam satu layar. Dua kanal lain belum menampilkan gambar yang jelas, jadi arahnya masih perlu diperiksa. Contoh tampilan gudang.",
        },
        "Di antara rak yang tinggi, kamera dari ujung lorong lebih berguna daripada kamera di tengah atap. Susunan lengkapnya ada di [[/pasang-cctv-gudang/|pasang CCTV gudang]].",
        "Kalau ada bangunan tambahan yang masih dikerjakan, pasang kamera sementara di sana. Material dan alat kerja mudah berpindah sebelum pintunya terpasang.",
        {
          type: "figure", file: "rekaman-cctv-area-pembangunan-malam-hari.webp", width: 960, height: 449,
          alt: "Rekaman CCTV malam hari di area pembangunan dengan dinding bata ringan dan tumpukan material",
          caption: "Area pembangunan yang dipantau pada malam hari. Contoh rekaman, lokasinya tidak kami sebutkan.",
        },
      ],
    },
    {
      id: "jaringan",
      title: "Jarak antargedung dan jaringan kamera",
      blocks: [
        "Di pabrik, kabel sering lebih menentukan biaya daripada kamera. Jarak antargedung yang jauh bisa membutuhkan serat optik, dan kami pernah mengerjakan sambungan seperti itu. Ukur dulu jarak dari ruang kontrol ke bangunan yang paling jauh.",
        {
          type: "figure", file: "switch-jaringan-untuk-kamera-di-atas-lemari.webp", width: 960, height: 591,
          alt: "Dua switch jaringan dengan banyak kabel putih terpasang di atas lemari besi",
          caption: "Titik pembagi jaringan kamera. Di pabrik, alat seperti ini sebaiknya berada di panel tertutup. Contoh dari pekerjaan kami.",
        },
        "Pisahkan jaringan CCTV dari jaringan mesin dan kantor. Gangguan di satu sisi tidak ikut menjalar, dan bagian TI Anda lebih mudah mengatur siapa yang boleh masuk. Beda perekam untuk kamera kabel dan kamera jaringan dijelaskan di [[/blog/perbedaan-dvr-dan-nvr/|DVR dan NVR]].",
      ],
    },
    {
      id: "ruang-kontrol",
      title: "Siapa yang menonton layarnya",
      blocks: [
        "Kamera yang tidak pernah dilihat hanya berguna setelah kejadian. Tentukan satu tempat pantau, misalnya pos satpam atau ruang supervisor, dan bagi layarnya menurut tanggung jawab.",
        {
          type: "figure", file: "dua-monitor-cctv-di-meja-pengawas.webp", width: 960, height: 534,
          alt: "Dua monitor CCTV di meja pengawas, masing-masing menampilkan enam belas kamera",
          caption: "Dua layar membagi 32 kamera supaya tiap gambar tidak terlalu kecil. Contoh dari pekerjaan kami di Jabodetabek.",
        },
        "Satu orang sulit memperhatikan lebih dari satu layar penuh. Untuk area yang jarang dilewati, peringatan gerak lebih masuk akal daripada meminta orang menatapnya sepanjang malam.",
      ],
    },
    {
      id: "harga",
      title: "Harga: paket untuk yang kecil, penawaran untuk yang besar",
      blocks: [
        { type: "prices", counts: [8, 12, 16] },
        `Tabel ini cocok untuk pabrik satu bangunan. Kelebihan kabel ${coaxial.priceFormatted} per meter. Lebih dari 16 kamera, kamera khusus, dan sambungan antargedung dihitung setelah survei. Bandingkan juga dengan [[/harga-pasang-cctv-16-kamera/|paket CCTV 16 kamera]].`,
        "Paket mulai 9 kamera memakai uang muka 50 persen, dan sisanya dibayar setelah terpasang. Pemasangan bergaransi 3 bulan.",
      ],
    },
    {
      id: "persiapan-survei",
      title: "Yang disiapkan sebelum survei",
      blocks: [
        { type: "steps", items: [
          "Denah bangunan dengan letak mesin, panel listrik, dan pintu darurat.",
          "Aturan masuk: identitas, alat pelindung diri, dan area yang dilarang difoto.",
          "Jam pergantian sif dan jadwal mesin berhenti.",
          "Satu pendamping dari bagian teknik atau K3.",
        ] },
        "Pemasangan di atas lini produksi dikerjakan saat mesin berhenti. Sampaikan jadwal itu dari awal supaya pekerjaannya bisa dibagi per area.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Kalau hanya ingin melihat satu mesin dari meja kerja, satu kamera WiFi di dalam ruangan sudah cukup, selama sinyalnya stabil dan rekaman di DVR tidak dibutuhkan.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal CCTV pabrik",
  faq: [
    { question: "Berapa kamera untuk pabrik?", answer: "Tergantung survei. Jumlah pintu, lini produksi, dan area berisiko lebih menentukan daripada luas bangunan." },
    { question: "Apakah CCTV bisa mendeteksi panas berlebih?", answer: "Kamera thermal bisa membaca perbedaan suhu. Jenis ini ditawarkan khusus setelah survei dan tetap perlu didampingi sistem keselamatan yang ada." },
    { question: "Bisakah menghubungkan CCTV di beberapa gedung?", answer: "Bisa. Untuk jarak yang jauh biasanya memakai serat optik, dan biayanya dihitung setelah jaraknya diukur." },
    { question: "Apakah produksi harus berhenti saat pemasangan?", answer: "Tidak seluruhnya. Hanya area yang sedang dikerjakan, dan jadwalnya bisa mengikuti waktu mesin berhenti." },
  ],
  closing: {
    title: "Minta survei pabrik",
    text: "Untuk pasang CCTV pabrik, kirim lokasi, jenis produksi, jumlah gedung, dan aturan masuk bagi teknisi lewat WhatsApp.",
  },
};

export const HOTEL: AreaCity = {
  id: "hotel",
  pageKey: "pasangHotel",
  name: "Hotel dan penginapan",
  areaServed: JABODETABEK,
  headingAccent: "Aman tanpa Mengganggu Tamu",
  place: {
    heading: "Pasang CCTV Hotel",
    service: "Pasang CCTV Hotel dan Penginapan",
    whatsapp: "Halo, saya ingin minta survei pasang CCTV untuk hotel atau penginapan.",
  },
  intro: [
    "CCTV hotel menjaga tamu, karyawan, dan nama baik penginapan sekaligus. Titik utamanya adalah meja depan, pintu masuk, lift atau tangga, koridor, dan jalur barang.",
    `Kami pernah mengerjakan proyek hotel. Untuk penginapan kecil atau guest house, paket 8 kamera Loewix 2MP ${loewix(8)} bisa menjadi awal, dan jumlah pastinya ditentukan lewat survei gratis.`,
  ],
  sections: [
    {
      id: "kedatangan",
      title: "Jalur kedatangan tamu",
      blocks: [
        "Area turun penumpang perlu dipantau karena banyak hal bisa terjadi di sana: koper tertinggal, kendaraan tergores, atau orang yang mengaku tamu. Kamera di sini sebaiknya melihat kendaraan dari samping dan pintu lobi dari depan.",
        {
          type: "figure", file: "rekaman-cctv-jalur-kedatangan-tamu-malam-hari.webp", width: 960, height: 394,
          alt: "Rekaman CCTV jalur kedatangan berlantai batu pada malam hari dengan lampu taman",
          caption: "Lantai batu dan lampu taman membuat jalur ini tetap terlihat pada malam hari. Contoh dari pekerjaan kami, lokasinya tidak kami sebutkan. Orang diburamkan.",
        },
        "Lampu dekoratif sering lebih redup daripada yang dibutuhkan kamera. Uji gambarnya setelah pukul sembilan malam, ketika sebagian lampu biasanya sudah dikurangi.",
      ],
    },
    {
      id: "meja-depan",
      title: "Meja depan dan ruang penyimpanan",
      blocks: [
        "Di meja depan ada uang, kunci, dan data tamu. Arahkan kamera ke tangan petugas dan tamu, lalu pastikan layar komputer serta kartu identitas tidak terbaca di rekaman.",
        "Ruang titip koper perlu kamera sendiri yang menghadap pintu. Kalau ada koper yang tertukar, Anda bisa melihat siapa yang mengambil dan jam berapa. Samakan jam DVR dengan jam di sistem hotel supaya pencariannya cepat.",
      ],
    },
    {
      id: "koridor",
      title: "Koridor, tangga, dan lift",
      blocks: [
        "Pasang kamera di ujung koridor, bukan di depan pintu kamar. Dari ujung, orang yang lewat tetap terlihat, tetapi isi kamar tidak ikut terekam ketika pintunya dibuka.",
        {
          type: "figure", file: "monitor-cctv-gedung-dengan-parkir-tangga-dan-lobi.webp", width: 960, height: 432,
          alt: "Monitor CCTV dengan dua puluh gambar: parkir, tangga, koridor, lobi, dan ruang kerja",
          caption: "Parkir, tangga, koridor, dan ruang kerja dibagi ke kanal terpisah. Contoh dari pekerjaan kami di Jabodetabek, bukan hotel.",
        },
        "Tangga darurat perlu dipantau di setiap pintunya. Kamar tamu, toilet, spa, ruang ganti, dan ruang istirahat karyawan tidak boleh dipasangi kamera.",
      ],
    },
    {
      id: "acara",
      title: "Restoran, teras, dan ruang acara",
      blocks: [
        "Ruang acara berubah bentuk setiap minggu. Pilih titik di sudut yang tidak tertutup panggung, layar, atau dekorasi. Tanyakan ke tim acara di mana mereka biasanya memasang latar.",
        {
          type: "figure", file: "rekaman-cctv-meja-panjang-di-teras.webp", width: 800, height: 384,
          alt: "Rekaman CCTV meja panjang dengan deretan kursi di teras berdinding kaca pada malam hari",
          caption: "Kamera dari sudut atas melihat seluruh meja dan pintu kaca. Contoh dari pekerjaan kami.",
        },
        "Dapur dan kasir restoran punya aturan sendiri soal uap dan sudut kamera. Pembahasannya ada di [[/pasang-cctv-restoran-cafe/|pasang CCTV restoran dan kafe]].",
      ],
    },
    {
      id: "belakang",
      title: "Pintu belakang dan jalur karyawan",
      blocks: [
        "Barang masuk, sampah keluar, dan karyawan berganti sif lewat pintu yang sama. Satu kamera di sana lebih berguna daripada kamera tambahan di lobi. Tambahkan satu lagi di gudang linen dan minuman kalau selisih stok sering terjadi.",
        "Jelaskan ke karyawan apa yang direkam dan siapa yang melihatnya. Aturan yang terbuka lebih mudah diterima daripada kamera yang tiba-tiba muncul.",
      ],
    },
    {
      id: "waktu-pasang",
      title: "Memasang saat hotel tetap buka",
      blocks: [
        "Pekerjaan bisa dibagi per lantai atau per sayap. Pengeboran dilakukan pada jam tamu sedang keluar, sedangkan penarikan kabel di area umum bisa dikerjakan malam hari.",
        {
          type: "figure", file: "teknisi-menarik-kabel-kamera-pada-malam-hari.webp", width: 960, height: 527,
          alt: "Dua teknisi menarik kabel kamera di bawah plafon kayu pada malam hari",
          caption: "Penarikan kabel pada malam hari ketika area sudah sepi. Dokumentasi pekerjaan tim kami, wajah diburamkan.",
        },
        "Beri tahu meja depan soal lantai yang sedang dikerjakan, supaya tamu tidak ditempatkan di sebelahnya. Persiapan lain ada di [[/survei-lokasi-gratis/|survei lokasi gratis]].",
      ],
    },
    {
      id: "harga",
      title: "Harga untuk penginapan kecil sampai menengah",
      blocks: [
        { type: "prices", counts: [8, 12, 16] },
        `Untuk hotel dengan lebih dari 16 titik, penawarannya dibuat setelah survei. Kabel di luar jatah ${coaxial.priceFormatted} per meter, dan koridor yang panjang perlu dihitung sejak awal. Isi paketnya ada di [[/paket-cctv/|daftar paket CCTV]].`,
        "Paket 8 kamera dibayar setelah pemasangan. Paket 12 dan 16 kamera memakai uang muka 50 persen. Garansi pemasangan 3 bulan.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Kalau Anda menyewakan satu kamar di rumah sendiri, satu kamera WiFi yang menghadap pintu depan sudah cukup. Beri tahu tamu soal kamera itu, dan jangan pernah memasangnya di dalam kamar yang disewakan.",
      ],
    },
  ],
  faqTitle: "Pertanyaan pengelola hotel dan penginapan",
  faq: [
    { question: "Bolehkah CCTV dipasang di koridor kamar hotel?", answer: "Boleh untuk keamanan, dengan pemberitahuan kepada tamu. Pasang di ujung koridor supaya isi kamar tidak terekam saat pintu terbuka." },
    { question: "Berapa kamera untuk guest house?", answer: "Paket 8 kamera bisa menjadi awal: pintu masuk, meja depan, parkir, koridor, tangga, dan pintu belakang. Survei memastikan jumlahnya." },
    { question: "Bisakah dipasang tanpa menutup hotel?", answer: "Bisa. Pekerjaan dibagi per lantai, dan pengeboran dijadwalkan saat tamu sedang keluar." },
    { question: "Apakah tamu boleh meminta rekaman?", answer: "Terima permintaannya secara tertulis, lalu manajemen yang memeriksa. Jangan menyerahkan rekaman yang memuat tamu lain tanpa dasar yang jelas." },
  ],
  closing: {
    title: "Survei untuk hotel Anda",
    text: "Untuk pasang CCTV hotel, kirim jumlah lantai dan kamar, letak meja depan, serta jam yang tenang untuk kunjungan survei.",
  },
};

export const TOKO: AreaCity = {
  id: "toko",
  pageKey: "pasangToko",
  name: "Toko dan minimarket",
  areaServed: JABODETABEK,
  headingAccent: "Kasir, Rak, dan Stok",
  place: {
    heading: "Pasang CCTV Toko",
    service: "Pasang CCTV Toko dan Minimarket",
    whatsapp: "Halo, saya ingin minta survei pasang CCTV untuk toko.",
  },
  intro: [
    "CCTV toko sebaiknya dimulai dari tiga titik: laci kasir, pintu masuk, dan pintu ruang stok. Rak pajangan menyusul setelah tiga titik itu terlihat jelas.",
    `Untuk toko satu ruangan, paket 4 kamera Loewix 2MP ${loewix(4)} bisa menjadi awal. Harganya sudah termasuk pemasangan, dan jumlah pastinya ditentukan lewat survei gratis.`,
  ],
  sections: [
    {
      id: "kasir",
      title: "Kasir: lihat tangan, uang, dan barang",
      blocks: [
        "Kamera kasir harus melihat permukaan meja. Pasang di atas dan sedikit ke samping kasir, sehingga tangan, uang, dan barang masuk dalam satu gambar. Kamera yang dipasang jauh di belakang pembeli hanya merekam punggung.",
        "Selisih uang biasanya baru ketahuan saat tutup buku. Samakan jam di DVR dengan jam di mesin kasir, supaya struk yang dipertanyakan bisa langsung dicari rekamannya.",
        "Jangan arahkan kamera ke tombol PIN mesin EDC. Rekam transaksinya, bukan rahasia pembelinya.",
      ],
    },
    {
      id: "rak",
      title: "Rak pajangan dan lorong",
      blocks: [
        "Rak yang tinggi membagi toko menjadi lorong. Satu kamera di tengah plafon tidak bisa melihat semuanya, karena rak menutupi pandangan ke lorong sebelah. Pasang kamera di ujung lorong dan arahkan memanjang.",
        {
          type: "figure", file: "rekaman-cctv-rak-pajangan-di-dinding.webp", width: 960, height: 407,
          alt: "Rekaman CCTV rak pajangan kayu berlampu yang masih kosong di sepanjang dinding",
          caption: "Dari sudut atas, seluruh kotak rak di dinding ini terlihat dalam satu gambar. Contoh dari pekerjaan kami, raknya belum diisi.",
        },
        "Dahulukan rak yang berisi barang kecil dan mahal, misalnya rokok, susu formula, kosmetik, atau aksesori HP. Rak barang besar dan murah boleh menunggu.",
        "Kalau susunan rak sering berubah, pilih titik di sudut ruangan. Sudut jarang tertutup, walaupun raknya digeser.",
      ],
    },
    {
      id: "pintu-stok",
      title: "Pintu masuk dan ruang stok",
      blocks: [
        "Kamera pintu mencatat siapa yang datang dan jam berapa. Karena pintu toko sering terbuka lebar ke jalan yang terang, orang yang masuk mudah tampak gelap. Geser kamera ke samping supaya tidak menghadap cahaya dari depan.",
        "Ruang stok cukup satu kamera yang menghadap pintunya. Dari situ terlihat barang yang keluar dan siapa yang membawanya. Kalau toko punya pintu belakang, beri kamera juga. Untuk halaman yang dipakai parkir pelanggan, baca [[/pasang-cctv-parkiran/|pasang CCTV parkiran]].",
      ],
    },
    {
      id: "halaman",
      title: "Halaman, parkir, dan barang di luar",
      blocks: [
        "Toko bahan bangunan, toko gas, dan toko tanaman menyimpan banyak barang di luar. Kamera dalam tidak menolong untuk barang seperti ini.",
        {
          type: "figure", file: "rekaman-cctv-halaman-toko-bahan-bangunan.webp", width: 960, height: 561,
          alt: "Rekaman CCTV halaman toko bahan bangunan dengan bata ringan, semen, bak kendaraan, dan motor parkir",
          caption: "Bata, semen, besi, dan motor yang parkir terlihat dari satu kamera. Contoh dari pekerjaan kami, pelat nomor diburamkan.",
        },
        "Pilih kamera untuk luar ruangan dan pasang di bawah atap. Kamera 2MP melihat jelas sampai sekitar 10 meter, sedangkan 5MP sekitar 15 sampai 20 meter. Untuk halaman yang dalam, bandingkan dulu di [[/blog/perbedaan-cctv-2mp-dan-5mp/|CCTV 2MP atau 5MP]].",
      ],
    },
    {
      id: "jumlah",
      title: "Berapa kamera untuk toko Anda",
      blocks: [
        {
          type: "list",
          items: [
            "Kios satu ruangan: 2 kamera, satu di pintu dan satu di kasir.",
            "Toko dengan ruang stok: 4 kamera untuk kasir, pintu, rak, dan pintu stok.",
            "Minimarket atau toko berlorong: mulai dari 8 kamera, lalu disesuaikan dengan jumlah lorong.",
          ],
        },
        "Daftar ini adalah titik awal. Teknisi memeriksa tinggi rak, arah cahaya, dan jalur kabel sebelum Anda memutuskan. Kalau toko Anda berada di ruko bertingkat, titik tangga dan lantai atas dibahas di [[/pasang-cctv-ruko/|pasang CCTV ruko]].",
      ],
    },
    {
      id: "sebelum-buka",
      title: "Waktu yang baik untuk memasang",
      blocks: [
        "Waktu termudah adalah sebelum toko buka untuk pertama kali. Plafon masih bisa dibuka, kabel mudah disembunyikan, dan tidak ada barang yang perlu dipindahkan.",
        {
          type: "figure", file: "monitor-cctv-ruang-usaha-sebelum-dibuka.webp", width: 960, height: 406,
          alt: "Monitor CCTV dengan dua belas gambar ruang usaha yang masih dalam tahap penataan",
          caption: "Kamera sudah menyala ketika ruang usaha masih ditata, jadi pekerjaan akhir ikut terekam. Contoh dari pekerjaan kami, orang diburamkan.",
        },
        "Toko yang sudah berjalan tetap bisa dipasangi. Pilih jam sepi atau hari libur, lalu tutup barang di bawah titik bor dengan plastik supaya tidak terkena debu.",
      ],
    },
    {
      id: "pantau",
      title: "Memantau toko dari HP",
      blocks: [
        "Setting ke HP sudah termasuk di semua paket. Selama DVR tersambung ke internet, Anda bisa melihat toko dari rumah dan mencari rekaman hari sebelumnya.",
        {
          type: "figure", file: "ilustrasi-memantau-toko-dari-hp.webp", width: 800, height: 437,
          alt: "Ilustrasi tangan memegang HP yang menampilkan lorong toko dari kamera CCTV",
          caption: "Ilustrasi pemantauan toko dari HP.",
        },
        "Sebelum membagikan akses ke karyawan, putuskan siapa yang boleh memutar ulang dan siapa yang hanya boleh melihat langsung. Caranya ada di [[/blog/cara-melihat-cctv-dari-hp/|cara melihat CCTV dari HP]].",
        "Banyak toko mematikan semua listrik saat tutup, dan DVR ikut mati justru pada jam yang paling perlu direkam. Pisahkan jalur listrik DVR dan kamera dari sakelar utama toko.",
      ],
    },
    {
      id: "harga",
      title: "Harga paket untuk toko",
      blocks: [
        { type: "prices", counts: [2, 4, 8] },
        `Kabel yang melebihi jatah paket dihitung ${coaxial.priceFormatted} per meter. Seri lain dan isi lengkapnya ada di [[/paket-cctv/|daftar paket CCTV]].`,
        "Paket sampai 8 kamera dibayar setelah pemasangan. Garansi pemasangannya 3 bulan, sedangkan garansi unit mengikuti merek: Loewix 1 tahun, HiLook dan Hikvision 2 tahun.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Kalau Anda menjaga sendiri kios satu ruangan dan hanya ingin mengecek keadaan setelah tutup, satu kamera WiFi di dalam sudah cukup. Beli kameranya, sambungkan ke WiFi, dan simpan uang untuk paketnya.",
      ],
    },
  ],
  faqTitle: "Pertanyaan pemilik toko",
  faq: [
    { question: "Berapa CCTV untuk toko kecil?", answer: "Kios satu ruangan cukup 2 kamera, di pintu dan kasir. Kalau ada ruang stok, kami biasanya menyarankan 4 kamera." },
    { question: "Di mana posisi CCTV kasir yang benar?", answer: "Di atas dan sedikit ke samping meja kasir, supaya tangan, uang, dan barang terlihat. Hindari sudut yang merekam tombol PIN." },
    { question: "Apakah CCTV tetap merekam saat toko tutup?", answer: "Ya, selama DVR dan kamera tetap mendapat listrik. Jangan sambungkan keduanya ke sakelar yang dimatikan setiap malam." },
    { question: "Bisakah pasang CCTV toko tanpa tutup?", answer: "Bisa. Pengerjaan diatur pada jam sepi, dan barang di bawah titik bor ditutup lebih dulu." },
  ],
  closing: {
    title: "Survei untuk toko Anda",
    text: "Untuk pasang CCTV toko, kirim foto ruangan dari pintu, letak kasir, dan jumlah lorong raknya. Kami bantu menentukan titik awal sebelum jadwal survei.",
  },
};

export const PROYEK: AreaCity = {
  id: "proyek",
  pageKey: "pasangProyek",
  name: "Proyek bangunan",
  areaServed: JABODETABEK,
  headingAccent: "Material, Pagar, dan Progres",
  place: {
    heading: "Pasang CCTV Proyek",
    service: "Pasang CCTV Proyek Bangunan",
    whatsapp: "Halo, saya ingin minta survei pasang CCTV untuk lokasi proyek.",
  },
  intro: [
    "CCTV proyek menjaga material pada malam hari dan membantu Anda melihat kemajuan kerja tanpa harus datang setiap hari. Titik utamanya adalah gerbang, tempat penyimpanan material, dan area kerja yang sedang berjalan.",
    `Untuk proyek rumah atau ruko, paket 4 kamera Loewix 2MP ${loewix(4)} bisa menjadi awal, sudah termasuk pemasangan. Proyek yang lebih luas ditentukan lewat survei gratis.`,
  ],
  sections: [
    {
      id: "gerbang",
      title: "Gerbang dan pagar",
      blocks: [
        "Hampir semua barang keluar masuk lewat gerbang. Arahkan kamera ke samping kendaraan, sehingga muatannya terlihat, bukan hanya bagian depannya. Pelat nomor membutuhkan kamera sendiri yang lebih rendah dan lebih dekat.",
        "Pagar seng mudah dibuka dari sisi yang gelap. Pasang satu lampu di sisi itu dan satu kamera yang melihat sepanjang pagar.",
      ],
    },
    {
      id: "material",
      title: "Tempat material dan alat",
      blocks: [
        "Kabel, besi, keramik, dan mesin tangan adalah barang yang mudah dibawa. Kumpulkan di satu ruang yang terkunci, lalu arahkan kamera ke pintunya.",
        {
          type: "figure",
          file: "rekaman-cctv-proyek-lantai-kayu-dan-perancah.webp",
          width: 960,
          height: 499,
          alt: "Rekaman CCTV area proyek berlantai kayu merah dengan dua perancah dan pagar besi",
          caption: "Satu kamera di sudut atas melihat lantai, perancah, dan pintu bangunan. Contoh dari pekerjaan kami, pekerja diburamkan.",
        },
        "Tumpukan pasir, bata, dan semen lebih sulit dipindahkan tanpa kendaraan. Kamera gerbang biasanya sudah cukup untuk mengawasinya.",
      ],
    },
    {
      id: "progres",
      title: "Melihat kemajuan kerja",
      blocks: [
        "Pilih satu titik yang tidak berubah selama proyek, misalnya tiang listrik atau bangunan sebelah. Dari titik yang sama, Anda bisa membandingkan keadaan minggu ini dengan minggu lalu.",
        {
          type: "figure",
          file: "rekaman-cctv-jalur-pejalan-di-lokasi-proyek.webp",
          width: 960,
          height: 457,
          alt: "Rekaman CCTV jalur batu di antara bangunan kaca dan area galian yang sedang dikerjakan",
          caption: "Bagian yang sudah selesai dan area galian terlihat dalam satu gambar. Contoh dari pekerjaan kami, pekerja diburamkan.",
        },
        "Rekaman tidak menggantikan kunjungan mandor. Kualitas sambungan, ukuran, dan kerapian tetap harus diperiksa langsung.",
      ],
    },
    {
      id: "listrik",
      title: "Listrik, internet, dan tempat DVR",
      blocks: [
        "Kamera dan DVR membutuhkan listrik yang tidak dimatikan saat pekerja pulang. Minta satu jalur terpisah dari panel sementara, dan beri tanda supaya tidak dicabut untuk mesin bor.",
        "Untuk pemantauan dari HP, lokasi butuh internet. Router dengan kartu SIM bisa dipakai kalau belum ada jaringan kabel. Tanpa internet, DVR tetap merekam dan rekamannya dibuka di lokasi.",
        "Simpan DVR di kantor proyek yang terkunci, jauh dari debu potongan keramik. Penjelasannya ada di [[/blog/tempat-dvr-cctv/|tempat DVR CCTV yang aman]].",
      ],
    },
    {
      id: "pindah",
      title: "Kamera ikut berpindah bersama proyek",
      blocks: [
        "Dinding yang hari ini kosong bisa tertutup minggu depan. Pakai tiang atau pagar sebagai dudukan di awal, dan sisakan kabel yang cukup supaya kamera bisa digeser.",
        {
          type: "figure",
          file: "monitor-cctv-lima-kamera-di-bangunan-yang-direnovasi.webp",
          width: 960,
          height: 533,
          alt: "Monitor CCTV dengan lima gambar ruangan yang sedang direnovasi",
          caption: "Lima kamera menyala ketika ruangan masih dikerjakan. Contoh dari pekerjaan kami, orang diburamkan.",
        },
        "Kalau bangunan itu nanti menjadi rumah atau toko Anda, rencanakan kamera tetapnya sekarang. Kabel ditarik sebelum plafon ditutup, sehingga hasil akhirnya rapi. Urutannya ada di [[/blog/kabel-cctv-rapi/|kabel CCTV rapi]].",
      ],
    },
    {
      id: "selesai",
      title: "Menjelang serah terima",
      blocks: [
        "Minggu terakhir sering paling ramai. Barang mahal seperti lampu, AC, dan keran sudah terpasang, sementara banyak orang masih keluar masuk.",
        {
          type: "figure",
          file: "rekaman-cctv-teras-saat-pekerjaan-akhir.webp",
          width: 960,
          height: 521,
          alt: "Rekaman CCTV teras berpagar dengan kabel, tangga, dan perabot terbungkus plastik",
          caption: "Perabot sudah masuk ketika pekerjaan teras belum selesai. Contoh dari pekerjaan kami, pekerja diburamkan.",
        },
        "Pertahankan kamera sampai kunci diserahkan. Setelah itu, ganti kata sandinya dan hapus akses milik kontraktor.",
      ],
    },
    {
      id: "harga",
      title: "Harga untuk proyek kecil dan menengah",
      blocks: [
        {
          type: "prices",
          counts: [
            4,
            8,
            16,
          ],
        },
        `Kabel di luar jatah paket ${coaxial.priceFormatted} per meter. Lokasi yang panjang biasanya butuh tambahan kabel, jadi ukur jarak dari gerbang ke kantor proyek. Isi lengkapnya ada di [[/paket-cctv/|daftar paket CCTV]].`,
        "Paket 4 dan 8 kamera dibayar setelah pemasangan, sedangkan paket 16 kamera memakai uang muka 50 persen. Garansi pemasangan 3 bulan.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Untuk renovasi kecil yang selesai dalam beberapa minggu, satu kamera WiFi di dalam rumah sudah cukup. Kalau lokasinya belum punya listrik sama sekali, [[/cctv-tenaga-surya/|CCTV tenaga surya]] lebih cocok daripada paket kabel.",
      ],
    },
  ],
  faqTitle: "Pertanyaan pemilik dan kontraktor",
  faq: [
    {
      question: "Bisakah CCTV dipasang di proyek yang belum ada listrik?",
      answer: "Paket kabel membutuhkan listrik. Tunggu sampai panel sementara tersedia, atau pakai kamera 4G dengan panel surya.",
    },
    {
      question: "Apakah kamera proyek bisa dipakai lagi setelah bangunan jadi?",
      answer: "Bisa, selama kondisinya baik. Rencanakan titik tetapnya sejak awal supaya kabelnya tidak perlu ditarik dua kali.",
    },
    {
      question: "Berapa kamera untuk proyek rumah?",
      answer: "Empat kamera biasanya cukup untuk memulai: gerbang, tempat material, dan dua sudut area kerja.",
    },
    {
      question: "Apakah pekerja perlu diberi tahu?",
      answer: "Ya. Pasang tulisan pemberitahuan di gerbang dan jelaskan apa yang direkam.",
    },
  ],
  closing: {
    title: "Survei untuk proyek Anda",
    text: "Untuk pasang CCTV proyek, kirim denah atau foto lokasi, letak panel listrik, dan perkiraan lama pekerjaan. Dari situ kami menyiapkan jadwal survei.",
  },
};

export const PARKIRAN: AreaCity = {
  id: "parkiran",
  pageKey: "pasangParkiran",
  name: "Area parkir",
  areaServed: JABODETABEK,
  headingAccent: "Pelat, Lampu, dan Sudut",
  place: {
    heading: "Pasang CCTV Parkiran",
    service: "Pasang CCTV Area Parkir",
    whatsapp: "Halo, saya ingin minta survei pasang CCTV untuk area parkir.",
  },
  intro: [
    "CCTV parkiran punya dua tugas yang berbeda: melihat seluruh area, dan mengenali kendaraan di pintu keluar. Satu kamera jarang bisa mengerjakan keduanya dengan baik.",
    `Untuk parkiran kecil di depan toko atau kos, paket 4 kamera Loewix 2MP ${loewix(4)} bisa menjadi awal, sudah terpasang. Area yang lebih luas dihitung lewat survei gratis.`,
  ],
  sections: [
    {
      id: "dua-tugas",
      title: "Bedakan kamera area dan kamera pintu",
      blocks: [
        "Kamera area dipasang tinggi dan melihat banyak kendaraan sekaligus. Gunanya untuk mencari tahu kapan sebuah motor dipindahkan dan ke arah mana.",
        {
          type: "figure",
          file: "rekaman-cctv-parkir-motor-dan-mobil-malam-hari.webp",
          width: 960,
          height: 472,
          alt: "Rekaman CCTV parkiran pada malam hari dengan deretan motor dan mobil hitam",
          caption: "Dari jarak ini jenis motor dan arah geraknya terlihat. Contoh dari pekerjaan kami, pelat nomor diburamkan.",
        },
        "Kamera pintu dipasang lebih rendah, dekat palang atau gerbang, dan hanya melihat satu jalur. Tugasnya mencatat kendaraan beserta pengendaranya.",
      ],
    },
    {
      id: "pelat",
      title: "Membaca pelat nomor",
      blocks: [
        "Membaca pelat jauh lebih sulit daripada yang terlihat di film. Pada malam hari, lampu kendaraan menyilaukan kamera dan pelat memantulkan cahaya.",
        "Peluangnya naik kalau kendaraan melambat, kamera menghadap hampir lurus, dan jaraknya dekat. Kami tidak menjanjikan setiap pelat terbaca. Saat survei, teknisi bisa menunjukkan gambar dari titik yang direncanakan.",
      ],
    },
    {
      id: "cahaya",
      title: "Lampu lebih penting daripada jumlah kamera",
      blocks: [
        "Parkiran yang gelap menghasilkan rekaman yang gelap, berapa pun kameranya. Tambahkan lampu di sudut terjauh sebelum menambah kamera di tengah.",
        {
          type: "figure",
          file: "ilustrasi-halaman-parkir-kantor-pagi-hari.webp",
          width: 800,
          height: 526,
          alt: "Ilustrasi halaman parkir kantor dengan deretan mobil, motor, dan pohon palem pada pagi hari",
          caption: "Ilustrasi: matahari rendah membuat bayangan panjang dan menyilaukan kamera yang menghadap ke arahnya.",
        },
        "Perhatikan juga matahari pagi dan sore. Kamera yang menghadap timur atau barat akan silau pada jam sibuk. Bahasan malamnya ada di [[/blog/cctv-malam-hari/|CCTV malam hari]].",
      ],
    },
    {
      id: "titik",
      title: "Titik di parkiran motor dan mobil",
      blocks: [
        "Untuk motor, dahulukan sisi yang paling dekat ke jalan. Kendaraan yang diambil biasanya yang mudah didorong keluar, bukan yang di tengah barisan.",
        "Untuk mobil, letakkan kamera di sudut supaya celah antarmobil terlihat. Goresan dan spion yang patah biasanya terjadi di sana. Di parkiran bawah atap, perhatikan tiang yang menutupi pandangan.",
        {
          type: "figure",
          file: "monitor-cctv-halaman-dan-kendaraan-saat-hujan.webp",
          width: 800,
          height: 244,
          alt: "Monitor CCTV dengan enam gambar halaman, mobil, dan tanaman pada malam yang hujan",
          caption: "Mobil dan halaman tetap terlihat saat hujan karena lampunya cukup. Contoh dari pekerjaan kami.",
        },
      ],
    },
    {
      id: "tiang",
      title: "Memasang di tiang atau di dinding",
      blocks: [
        "Dinding bangunan lebih murah dan kabelnya lebih mudah dilindungi. Tiang dipakai kalau area terbuka jauh dari bangunan.",
        {
          type: "figure",
          file: "ilustrasi-memasang-kamera-di-tiang-parkiran.webp",
          width: 960,
          height: 552,
          alt: "Ilustrasi teknisi di atas alat angkat memasang kamera di ujung tiang",
          caption: "Ilustrasi pemasangan di tiang. Ketinggian seperti ini membutuhkan alat yang sesuai.",
        },
        "Tiang logam di tempat terbuka lebih berisiko terkena petir. Bacalah [[/blog/cctv-kena-petir/|cara mengurangi risiko petir]] sebelum memilihnya.",
      ],
    },
    {
      id: "aturan",
      title: "Tulisan, tanggung jawab, dan rekaman",
      blocks: [
        "Kalau ada petugas jaga, letakkan monitor di posnya supaya gambar langsung terpakai. Beri petugas akses untuk melihat dan memutar ulang, tetapi simpan hak menghapus dan mengubah pengaturan di tangan pengelola. Catat juga siapa yang bertugas di setiap sif, sehingga rekaman bisa dicocokkan dengan orangnya.",
        "Pasang tulisan bahwa area ini direkam. Rekaman menunjukkan apa yang terjadi, tetapi tidak memutuskan siapa yang harus mengganti kerugian. Tulis aturan parkirnya dengan jelas di dekat pintu.",
        "Kalau ada laporan kehilangan, salin rekamannya hari itu juga. Rekaman lama tertimpa ketika hard disk penuh. Langkahnya ada di [[/blog/cara-menyalin-rekaman-cctv/|menyalin rekaman CCTV]].",
      ],
    },
    {
      id: "harga",
      title: "Harga untuk area parkir",
      blocks: [
        {
          type: "prices",
          counts: [
            4,
            8,
            16,
          ],
        },
        `Jarak di parkiran sering lebih panjang daripada di dalam bangunan. Kabel di luar jatah ${coaxial.priceFormatted} per meter. Kalau tujuannya melihat lebih jauh, bandingkan seri 5MP di [[/paket-cctv/|daftar paket CCTV]].`,
        "Paket 4 dan 8 kamera dibayar setelah pemasangan. Paket 16 kamera memakai uang muka 50 persen. Garansi pemasangan 3 bulan.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Kalau yang ingin dijaga hanya satu motor di teras tertutup, kunci tambahan dan satu kamera WiFi yang menghadap teras dari dalam rumah sudah cukup.",
      ],
    },
  ],
  faqTitle: "Pertanyaan pengelola parkir",
  faq: [
    {
      question: "Bisakah CCTV membaca pelat nomor?",
      answer: "Bisa pada jarak dekat dengan kendaraan yang melambat dan cahaya yang tepat. Kamera yang melihat seluruh parkiran biasanya tidak bisa.",
    },
    {
      question: "Berapa kamera untuk parkiran kecil?",
      answer: "Mulai dari 2 sampai 4 kamera: satu di pintu keluar, dan sisanya di sudut yang melihat deretan kendaraan.",
    },
    {
      question: "Apakah 2MP cukup untuk parkiran?",
      answer: "Cukup sampai sekitar 10 meter. Untuk jarak sekitar 15 sampai 20 meter, seri 5MP lebih sesuai.",
    },
    {
      question: "Apakah kamera parkiran tahan hujan?",
      answer: "Pilih kamera untuk luar ruangan dan lindungi sambungannya dengan kotak kedap air.",
    },
  ],
  closing: {
    title: "Survei untuk area parkir Anda",
    text: "Untuk pasang CCTV parkiran, kirim foto area pada siang dan malam hari, beserta letak pintu keluar. Dua foto itu sudah menjawab banyak pertanyaan.",
  },
};

export const SALON: AreaCity = {
  id: "salon",
  pageKey: "pasangSalon",
  name: "Salon dan barbershop",
  areaServed: JABODETABEK,
  headingAccent: "Kasir, Kursi, dan Privasi",
  place: {
    heading: "Pasang CCTV Salon",
    service: "Pasang CCTV Salon dan Barbershop",
    whatsapp: "Halo, saya ingin minta survei pasang CCTV untuk salon atau barbershop.",
  },
  intro: [
    "CCTV salon dimulai dari kasir, pintu masuk, dan deretan kursi. Ketiganya menjawab tiga pertanyaan penting: berapa pelanggan yang datang, siapa yang melayani, dan ke mana uangnya.",
    `Untuk salon satu lantai, paket 4 kamera Loewix 2MP ${loewix(4)} bisa menjadi awal, sudah termasuk pemasangan. Salon bertingkat biasanya membutuhkan lebih, dan jumlahnya ditentukan saat survei gratis.`,
  ],
  sections: [
    {
      id: "kasir",
      title: "Kasir dan komisi",
      blocks: [
        "Di salon, uang dan komisi dihitung per pelanggan. Kamera di atas kasir sebaiknya melihat meja, laci, dan nota sekaligus. Samakan jam DVR dengan jam di aplikasi kasir supaya satu transaksi mudah dicari.",
        "Kalau ada tip yang diberikan langsung, sepakati aturannya dengan karyawan. Kamera sebaiknya membantu menyelesaikan salah paham, bukan membuat orang merasa dicurigai.",
      ],
    },
    {
      id: "kursi",
      title: "Deretan kursi dan cermin",
      blocks: [
        "Cermin adalah tantangan khusus di salon. Lampu di sekitarnya memantul ke lensa, dan kamera yang menghadap lurus akan merekam pantulan dirinya sendiri. Pasang dari ujung deretan, menyerong ke arah kursi.",
        {
          type: "figure",
          file: "monitor-cctv-kursi-dan-cermin-salon.webp",
          width: 960,
          height: 355,
          alt: "Monitor CCTV dengan enam gambar salon yang memperlihatkan kursi, cermin, dan tangga",
          caption: "Kamera dari ujung ruangan melihat kursi dan cermin tanpa menghadapnya langsung. Contoh dari pekerjaan kami, orang diburamkan.",
        },
        "Uji sudutnya pada jam semua lampu cermin menyala. Kalau ada lingkaran putih di gambar, geser kamera sedikit ke samping atau ke atas sampai pantulannya keluar dari bingkai. Lakukan ini sebelum dudukan kamera dikencangkan, karena menggeser beberapa sentimeter sering sudah cukup.",
        "Satu kamera untuk satu deretan biasanya cukup. Tujuannya melihat kursi mana yang terisi, bukan menilai setiap potongan rambut.",
      ],
    },
    {
      id: "privasi",
      title: "Ruang yang tidak boleh direkam",
      blocks: [
        "Jangan memasang kamera di ruang perawatan tubuh, ruang ganti, atau toilet. Untuk ruang cuci rambut, bicarakan dengan pelanggan dan karyawan, atau cukup rekam pintunya.",
        "Pelanggan hijab membutuhkan perhatian lebih. Kalau salon Anda punya ruang khusus perempuan, biarkan ruang itu tanpa kamera dan sampaikan dengan jelas. Dasar aturannya ada di [[/blog/aturan-pasang-cctv/|aturan pasang CCTV]].",
      ],
    },
    {
      id: "stok",
      title: "Stok produk dan alat",
      blocks: [
        "Cat rambut, serum, dan mesin cukur kecil ukurannya dan mahal harganya. Simpan di satu lemari, lalu arahkan kamera ke pintu lemari itu.",
        {
          type: "figure",
          file: "monitor-cctv-ruang-salon-banyak-sudut.webp",
          width: 960,
          height: 444,
          alt: "Monitor CCTV dengan dua belas gambar ruang salon dari berbagai sudut",
          caption: "Setiap sudut ruangan mendapat kanal sendiri, termasuk meja kerja dan pintu. Contoh dari pekerjaan kami, orang diburamkan.",
        },
        "Uap dan semprotan rambut meninggalkan lapisan di lensa. Lap kameranya sebulan sekali, dan jangan memasangnya tepat di atas tempat pengeringan.",
      ],
    },
    {
      id: "pintu",
      title: "Pintu, ruang tunggu, dan parkir",
      blocks: [
        "Kamera pintu menghitung pelanggan yang benar-benar masuk. Kalau fasadnya kaca, geser kamera ke samping supaya wajah tidak gelap karena cahaya dari luar.",
        "Ruang tunggu sering menjadi tempat tas tertinggal. Satu kamera yang melihat kursi tunggu dan pintu sudah menjawab sebagian besar pertanyaan.",
        {
          type: "figure",
          file: "ilustrasi-kamera-kecil-di-ruang-usaha.webp",
          width: 960,
          height: 557,
          alt: "Ilustrasi kamera kecil berwarna putih di ruang usaha dengan latar tanaman dan dinding batu",
          caption: "Ilustrasi: kamera kecil berwarna netral tidak mengganggu tampilan ruangan.",
        },
      ],
    },
    {
      id: "pasang",
      title: "Memasang tanpa kehilangan pelanggan",
      blocks: [
        "Hari kerja pada pagi hari biasanya paling sepi. Tutup kursi, handuk, dan alat dengan plastik sebelum plafon dibor, karena debu gipsum sulit dibersihkan dari sisir.",
        {
          type: "figure",
          file: "ilustrasi-peralatan-teknisi-di-lokasi-pemasangan.webp",
          width: 800,
          height: 525,
          alt: "Ilustrasi kotak peralatan terbuka dan laptop di lantai lokasi pemasangan",
          caption: "Ilustrasi peralatan yang dibawa teknisi. Sediakan satu sudut kosong supaya tidak menghalangi pelanggan.",
        },
        "Beri tahu karyawan sebelum teknisi datang. Persiapan lainnya ada di [[/blog/persiapan-sebelum-pasang-cctv/|persiapan sebelum pasang CCTV]].",
      ],
    },
    {
      id: "harga",
      title: "Harga paket untuk salon",
      blocks: [
        {
          type: "prices",
          counts: [
            2,
            4,
            8,
          ],
        },
        `Kabel yang melebihi jatah paket dihitung ${coaxial.priceFormatted} per meter. Untuk salon di ruko bertingkat, baca juga [[/pasang-cctv-ruko/|pasang CCTV ruko]].`,
        "Paket sampai 8 kamera dibayar setelah pemasangan. Garansi pemasangan 3 bulan. Garansi unit Loewix 1 tahun, HiLook dan Hikvision 2 tahun.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Kalau Anda bekerja sendiri dengan satu kursi di rumah, satu kamera WiFi yang menghadap pintu sudah cukup. Uangnya lebih berguna untuk alat baru.",
      ],
    },
  ],
  faqTitle: "Pertanyaan pemilik salon dan barbershop",
  faq: [
    {
      question: "Bolehkah CCTV dipasang di salon?",
      answer: "Boleh untuk area umum seperti kasir, pintu, dan deretan kursi, dengan pemberitahuan kepada pelanggan. Ruang ganti dan ruang perawatan tubuh tidak boleh direkam.",
    },
    {
      question: "Berapa kamera untuk barbershop kecil?",
      answer: "Dua kamera cukup untuk satu ruangan: satu di kasir dan satu melihat deretan kursi sampai pintu.",
    },
    {
      question: "Apakah cermin mengganggu rekaman?",
      answer: "Bisa, kalau kamera menghadap lurus ke cermin. Pasang menyerong dari ujung deretan kursi.",
    },
    {
      question: "Bisakah saya melihat salon dari HP?",
      answer: "Bisa. Setting ke HP sudah termasuk di semua paket, selama DVR tersambung ke internet.",
    },
  ],
  closing: {
    title: "Survei untuk salon Anda",
    text: "Untuk pasang CCTV salon, kirim foto ruangan dari pintu, jumlah kursi, dan letak kasir. Sebutkan juga ruang yang tidak boleh direkam.",
  },
};

export const APARTEMEN: AreaCity = {
  id: "apartemen",
  pageKey: "pasangApartemen",
  name: "Apartemen",
  areaServed: JABODETABEK,
  headingAccent: "Unit, Koridor, dan Izin",
  place: {
    heading: "Pasang CCTV Apartemen",
    service: "Pasang CCTV Apartemen",
    whatsapp: "Halo, saya ingin bertanya soal CCTV untuk apartemen.",
  },
  intro: [
    "CCTV apartemen punya batas yang jelas: di dalam unit, keputusannya ada di Anda. Begitu kamera menghadap koridor, lift, atau fasad, Anda perlu izin pengelola.",
    `Untuk satu unit, kamera WiFi biasanya sudah cukup. Paket DVR kami mulai ${loewix(2)} untuk 2 kamera lebih cocok untuk unit besar, kantor di apartemen, atau pengelola gedung.`,
  ],
  sections: [
    {
      id: "dalam-unit",
      title: "Di dalam unit",
      blocks: [
        "Titik yang paling berguna adalah pintu masuk dilihat dari dalam. Hampir semua orang yang masuk melewati titik itu, sehingga satu kamera sudah menjawab siapa dan jam berapa.",
        {
          type: "figure",
          file: "ilustrasi-kamera-kecil-di-kusen-jendela-kamar.webp",
          width: 800,
          height: 600,
          alt: "Ilustrasi kamera kecil dipegang di kusen jendela ruangan yang masih kosong",
          caption: "Ilustrasi: dekat jendela, kamera harus menghadap ke dalam supaya tidak silau.",
        },
        "Letakkan di rak atau di atas lemari kalau dindingnya tidak boleh dibor. Jangan mengarahkannya ke kamar tidur atau ke jendela unit seberang.",
        {
          type: "figure",
          file: "ilustrasi-kamera-wifi-di-meja-ruang-tamu.webp",
          width: 870,
          height: 655,
          alt: "Ilustrasi kamera WiFi kecil di atas meja ruang tamu",
          caption: "Ilustrasi kamera WiFi tanpa bor, pilihan yang paling mudah untuk unit sewa.",
        },
      ],
    },
    {
      id: "izin",
      title: "Yang perlu ditanyakan ke pengelola",
      blocks: [
        "Setiap gedung punya tata tertib sendiri. Mintalah jawaban tertulis, karena petugas yang berjaga hari ini belum tentu sama dengan petugas pada hari pemasangan.",
        {
          type: "list",
          items: [
            "Apakah kamera atau bel berkamera boleh dipasang di daun pintu dan koridor.",
            "Apakah dinding boleh dibor, dan pada jam berapa.",
            "Siapa yang harus didaftarkan, dan apakah ada uang jaminan untuk pekerjaan di unit.",
            "Lift mana yang boleh dipakai untuk membawa tangga dan alat.",
          ],
        },
        "Koridor adalah milik bersama. Kamera yang menghadap pintu tetangga bisa menjadi masalah walaupun niatnya menjaga unit sendiri. Baca juga [[/blog/aturan-pasang-cctv/|aturan pasang CCTV]].",
      ],
    },
    {
      id: "sewa",
      title: "Unit yang disewakan",
      blocks: [
        "Pemilik tidak boleh memantau bagian dalam unit yang sedang dihuni penyewa. Untuk sewa harian sekalipun, kamera di ruang dalam merusak kepercayaan dan bisa membawa Anda ke masalah hukum.",
        "Pakai cara lain: daftar barang dengan foto, serah terima yang ditandatangani, dan kunci dengan kode yang diganti setiap pergantian tamu. Kalau ada kamera di luar pintu atas izin pengelola, tulis di iklan sewa.",
      ],
    },
    {
      id: "kabel",
      title: "Kabel di plafon beton",
      blocks: [
        "Banyak unit memakai plafon beton tanpa ruang di atasnya. Kabel tidak bisa disembunyikan seperti di rumah. Pilihannya adalah kanal plastik di sudut dinding, atau kamera WiFi yang hanya butuh satu stopkontak.",
        {
          type: "figure",
          file: "kamera-wifi-di-sudut-plafon.webp",
          width: 960,
          height: 540,
          alt: "Kamera WiFi putih di sudut plafon ruangan",
          caption: "Kamera kecil di sudut plafon dengan satu kabel daya. Contoh dari pekerjaan kami.",
        },
        "Dinding kedap suara dan dinding tahan api tidak boleh dilubangi sembarangan. Kalau ragu, tunggu jawaban teknisi gedung.",
        "Perhatikan juga letak router. Di unit yang panjang, sinyal WiFi bisa melemah di dekat pintu masuk karena terhalang dinding dapur dan kamar mandi. Buka video di HP tepat di titik kamera sebelum membelinya. Kalau tersendat, kameranya juga akan tersendat.",
      ],
    },
    {
      id: "pengelola",
      title: "Untuk pengelola gedung",
      blocks: [
        "Kebutuhan pengelola berbeda sama sekali. Titik utamanya adalah lobi, lift, tangga darurat, parkir, ruang paket, dan panel listrik. Pasang tulisan pemberitahuan di pintu masuk dan tetapkan siapa yang boleh memutar rekaman.",
        {
          type: "figure",
          file: "monitor-cctv-gedung-dengan-parkir-tangga-dan-lobi.webp",
          width: 960,
          height: 432,
          alt: "Monitor CCTV gedung menampilkan parkir, tangga, dan lobi",
          caption: "Parkir, tangga, dan lobi dipantau dari satu ruang. Contoh dari pekerjaan kami, orang diburamkan.",
        },
        "Permintaan rekaman dari penghuni sebaiknya punya formulir dan batas waktu. Untuk area kendaraan, lihat [[/pasang-cctv-parkiran/|pasang CCTV parkiran]].",
      ],
    },
    {
      id: "harga",
      title: "Harga paket dengan DVR",
      blocks: [
        {
          type: "prices",
          counts: [
            2,
            4,
            8,
          ],
        },
        `Tabel ini untuk kamera kabel dengan DVR, sudah termasuk pemasangan. Kabel di luar jatah ${coaxial.priceFormatted} per meter. Untuk gedung, jumlah kameranya dihitung lewat [[/survei-lokasi-gratis/|survei lokasi gratis]].`,
        "Paket sampai 8 kamera dibayar setelah terpasang, dengan garansi pemasangan 3 bulan.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Untuk studio dan unit satu kamar, beli satu kamera WiFi, letakkan menghadap pintu, dan selesai. Anda tidak perlu DVR, bor, maupun teknisi.",
      ],
    },
  ],
  faqTitle: "Pertanyaan penghuni dan pengelola apartemen",
  faq: [
    {
      question: "Bolehkah pasang CCTV di depan pintu apartemen?",
      answer: "Tergantung tata tertib gedung, karena koridor adalah area bersama. Minta izin tertulis sebelum memasang.",
    },
    {
      question: "Apakah CCTV di dalam unit perlu izin?",
      answer: "Kamera yang berdiri di rak dan hanya melihat unit Anda umumnya tidak perlu. Pengeboran biasanya tetap harus dilaporkan.",
    },
    {
      question: "Bolehkah pemilik memasang kamera di unit yang disewa orang?",
      answer: "Jangan memasangnya di ruang dalam. Penyewa berhak atas privasi di tempat yang ia huni.",
    },
    {
      question: "Kamera apa yang cocok untuk apartemen?",
      answer: "Kamera WiFi dalam ruangan untuk satu unit. Sistem dengan DVR baru berguna untuk unit besar, kantor, atau area gedung.",
    },
  ],
  closing: {
    title: "Tanya dulu sebelum membeli",
    text: "Mau pasang CCTV apartemen dan belum yakin butuh DVR atau tidak? Kirim denah unit dan aturan gedungnya. Kalau kamera WiFi sudah cukup, kami akan bilang begitu.",
  },
};

export const MASJID: AreaCity = {
  id: "masjid",
  pageKey: "pasangMasjid",
  name: "Masjid dan musala",
  areaServed: JABODETABEK,
  headingAccent: "Kotak Amal, Parkir, dan Sandal",
  place: {
    heading: "Pasang CCTV Masjid",
    service: "Pasang CCTV Masjid dan Musala",
    whatsapp: "Halo, saya pengurus masjid dan ingin minta survei CCTV.",
  },
  intro: [
    "CCTV masjid sebaiknya dimulai dari tiga titik: kotak amal, tempat sandal, dan parkir. Ruang salat menyusul, dan tempat wudu tidak boleh direkam.",
    `Untuk musala, paket 2 kamera Loewix 2MP ${loewix(2)} bisa menjadi awal. Masjid dengan halaman luas biasanya mulai dari 4 kamera, ${loewix(4)}, sudah terpasang.`,
  ],
  sections: [
    {
      id: "kotak-amal",
      title: "Kotak amal",
      blocks: [
        "Arahkan kamera ke kotak dari samping atas, sehingga tangan dan wajah terlihat dalam satu gambar. Kamera yang tepat di atas kotak hanya merekam peci dan kerudung.",
        "Kotak yang berpindah-pindah sulit diawasi. Tentukan satu tempat tetap setelah salat selesai, dan kunci ke lantai atau tiang. Hitung isinya oleh dua orang di bawah kamera yang sama.",
      ],
    },
    {
      id: "halaman",
      title: "Halaman dan parkir",
      blocks: [
        "Parkir paling rawan ketika jemaah sedang salat, karena semua orang berada di dalam. Satu kamera melihat deretan motor, dan satu lagi melihat jalan keluar.",
        {
          type: "figure",
          file: "monitor-cctv-halaman-luas-dan-jalur-masuk.webp",
          width: 960,
          height: 491,
          alt: "Monitor CCTV menampilkan halaman luas, taman, dan jalur masuk kendaraan",
          caption: "Halaman luas dibagi menjadi beberapa sudut supaya jalur masuk dan keluar sama-sama terlihat. Contoh dari pekerjaan kami, bukan masjid. Orang diburamkan.",
        },
        "Pada hari Jumat, kendaraan meluber ke jalan. Kamera hanya mencatat yang masuk gambar, jadi petugas parkir tetap dibutuhkan. Pasang juga lampu yang cukup, sebab salat subuh dan isya berlangsung saat gelap, dan rekaman parkir yang gelap sulit dipakai. Pembagian titiknya ada di [[/pasang-cctv-parkiran/|pasang CCTV parkiran]].",
      ],
    },
    {
      id: "ruang-salat",
      title: "Ruang salat dan serambi",
      blocks: [
        "Ruang salat cukup dipantau dari sudut belakang. Tiang besar menutupi sebagian ruangan, jadi dua kamera dari sudut yang berseberangan lebih baik daripada satu di tengah.",
        {
          type: "figure",
          file: "rekaman-cctv-ruang-luas-pekerjaan-karawaci.webp",
          width: 640,
          height: 658,
          alt: "Dua rekaman CCTV ruang ibadah yang luas dengan tiang dan selasar",
          caption: "Dua sudut ruang ibadah dari pekerjaan kami di Karawaci. Orang diburamkan.",
        },
        "Bicarakan dengan pengurus dan jemaah perempuan sebelum memasang kamera di area salat perempuan. Sebagian memilih hanya merekam pintunya. Hormati pilihan itu.",
      ],
    },
    {
      id: "jangan",
      title: "Tempat yang tidak boleh direkam",
      blocks: [
        {
          type: "list",
          items: [
            "Tempat wudu dan toilet, termasuk pintu yang terbuka ke arahnya.",
            "Ruang ganti dan tempat mukena.",
            "Ruang konsultasi atau tempat orang bercerita kepada ustaz.",
          ],
        },
        "Kalau tas sering hilang dari tempat wudu, sediakan loker di luar dan arahkan kamera ke loker itu. Tempel tulisan bahwa area parkir dan serambi direkam, supaya jemaah serta tamu mengetahuinya sejak datang.",
      ],
    },
    {
      id: "kabel",
      title: "Memasang di bangunan tinggi",
      blocks: [
        "Kubah dan plafon tinggi menyulitkan penarikan kabel. Kamera tidak perlu berada di sana. Dinding serambi atau balok di atas pintu lebih rendah, lebih murah dikerjakan, dan gambarnya lebih dekat. Jalur turunnya kabel bisa mengikuti cara di [[/blog/kabel-cctv-rapi/|kabel CCTV rapi]].",
        {
          type: "figure",
          file: "rekaman-cctv-selasar-dengan-pagar-dan-taman.webp",
          width: 960,
          height: 376,
          alt: "Rekaman CCTV selasar berpagar yang menghadap taman",
          caption: "Kamera di selasar melihat orang yang datang dan pergi. Contoh dari pekerjaan kami.",
        },
        "Atur jadwal di luar waktu salat. Pekerjaan yang berisik dihentikan sebelum azan. Untuk ketinggian kamera, baca [[/blog/tinggi-pemasangan-cctv/|tinggi pemasangan CCTV]].",
      ],
    },
    {
      id: "pengurus",
      title: "Siapa yang memegang rekaman",
      blocks: [
        "Pengurus berganti setiap beberapa tahun, jadi akun kamera sebaiknya memakai nomor milik masjid, bukan nomor pribadi. Catat kata sandinya di berita acara serah terima pengurus.",
        {
          type: "figure",
          file: "monitor-cctv-di-atas-rak-dinding.webp",
          width: 960,
          height: 530,
          alt: "Monitor CCTV di atas rak dinding dalam ruangan",
          caption: "Simpan DVR dan monitor di ruang sekretariat yang terkunci. Contoh dari pekerjaan kami.",
        },
        "Kalau ada kejadian, jangan langsung menyebarkan wajah orang di grup jemaah. Salin rekamannya, bicarakan dengan pengurus, lalu lapor ke polisi kalau perlu.",
      ],
    },
    {
      id: "harga",
      title: "Harga dan cara membayar",
      blocks: [
        {
          type: "prices",
          counts: [
            2,
            4,
            8,
          ],
        },
        `Kabel di luar jatah paket ${coaxial.priceFormatted} per meter. Kalau dananya dikumpulkan bertahap, pasang kotak amal dan parkir dulu, lalu pilih DVR dengan kanal lebih supaya kamera lain bisa menyusul.`,
        "Paket sampai 8 kamera dibayar setelah terpasang. Garansi pemasangan 3 bulan. Mintalah rincian penawaran tertulis supaya mudah dibahas di rapat pengurus.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Musala kecil di dalam kantor atau pasar yang selalu dijaga cukup memakai kotak amal yang tertanam di dinding dan satu kamera WiFi. Simpan dananya untuk kebutuhan lain.",
      ],
    },
  ],
  faqTitle: "Pertanyaan pengurus masjid",
  faq: [
    {
      question: "Bolehkah CCTV dipasang di dalam masjid?",
      answer: "Boleh menurut kebijakan pengurus, dengan pemberitahuan kepada jemaah. Tempat wudu, toilet, dan ruang ganti tidak boleh direkam.",
    },
    {
      question: "Berapa kamera untuk musala?",
      answer: "Dua kamera cukup untuk memulai: satu ke kotak amal dan pintu, satu lagi ke tempat sandal dan parkir.",
    },
    {
      question: "Apakah bisa dipasang bertahap?",
      answer: "Bisa. Pilih DVR dengan jumlah kanal yang lebih besar sejak awal supaya kamera berikutnya tinggal ditambahkan.",
    },
    {
      question: "Kapan waktu yang baik untuk memasang?",
      answer: "Pagi sampai menjelang zuhur di luar hari Jumat, atau setelah isya kalau pengurus mengizinkan.",
    },
  ],
  closing: {
    title: "Survei untuk masjid Anda",
    text: "Untuk pasang CCTV masjid, kirim foto halaman, serambi, dan letak kotak amal. Sebutkan juga jadwal kegiatan supaya survei tidak mengganggu.",
  },
};

export const UPGRADE: AreaCity = {
  id: "upgrade",
  pageKey: "upgradeCctv",
  name: "Upgrade CCTV",
  areaServed: JABODETABEK,
  headingAccent: "Kamera, DVR, atau Kabelnya",
  place: {
    heading: "Upgrade CCTV Lama",
    service: "Upgrade CCTV Lama",
    whatsapp: "Halo, saya ingin upgrade CCTV lama. Saya kirim foto DVR dan gambarnya.",
  },
  intro: [
    "Upgrade CCTV lama tidak selalu berarti membeli semuanya dari awal. Kabel, hard disk, dan posisi kamera yang masih baik sering bisa dipakai lagi, sehingga yang diganti hanya bagian yang membatasi gambarnya.",
    "Kami melayani Jabodetabek. Kirim foto DVR dan satu tangkapan layar, lalu kami bantu menilai bagian mana yang layak diganti lebih dulu.",
  ],
  sections: [
    {
      id: "tanda",
      title: "Tanda sistemnya sudah waktunya diganti",
      blocks: [
        {
          type: "list",
          items: [
            "Wajah tidak bisa dikenali walaupun orangnya dekat dan lensanya bersih.",
            "DVR tidak bisa dibuka dari HP karena aplikasinya sudah tidak didukung.",
            "Beberapa kamera mati dalam beberapa bulan berturut-turut.",
            "Suku cadang atau adaptornya sulit dicari.",
          ],
        },
        "Kalau hanya satu kamera yang bermasalah, itu urusan perbaikan. Coba dulu [[/jasa-service-cctv/|jasa service CCTV]] sebelum memikirkan sistem baru.",
      ],
    },
    {
      id: "periksa",
      title: "Yang kami periksa lebih dulu",
      blocks: [
        {
          type: "steps",
          items: [
            "Tipe DVR dan resolusi tertinggi yang bisa diterimanya.",
            "Jenis kabel, panjangnya, dan apakah gambarnya bersih saat diuji.",
            "Power supply: jumlah port dan kekuatannya untuk kamera baru.",
            "Hard disk: kapasitas, umur, dan catatan kesalahannya.",
          ],
        },
        {
          type: "figure",
          file: "ilustrasi-mengganti-kamera-di-teras-rumah.webp",
          width: 800,
          height: 625,
          alt: "Ilustrasi teknisi mengencangkan kamera di plafon teras dengan bor",
          caption: "Ilustrasi penggantian kamera di titik yang sama. Jalur kabel yang rapi bisa dipertahankan.",
        },
        "Dari hasil itu, Anda mendapat pilihan yang jelas: ganti kamera saja, ganti kamera dan DVR, atau mulai dari awal.",
        "Kalau DVR berada di tempat yang sulit dijangkau, siapkan tangga dan kosongkan area di sekitarnya sebelum pemeriksaan. Sediakan juga kata sandi DVR, karena sebagian pengujian dilakukan dari menunya. Pemeriksaan tanpa akses ke menu hanya bisa menilai kabel dan daya, bukan kemampuan perekamnya.",
      ],
    },
    {
      id: "kabel",
      title: "Kabel lama: dipakai atau ditarik ulang",
      blocks: [
        "Kabel coaxial yang tertanam di dinding umumnya masih bisa membawa gambar HD kalau tembaganya utuh dan tidak kemasukan air. Uji dilakukan dengan menyambungkan kamera baru di ujungnya sebelum ada barang yang dibeli.",
        "Kabel yang pernah disambung berkali-kali, getas, atau berkarat di ujungnya lebih baik diganti. Bedanya jenis kabel dibahas di [[/blog/kabel-cctv-coaxial-vs-utp/|kabel coaxial dan UTP]].",
      ],
    },
    {
      id: "kamera-dvr",
      title: "Kamera baru dengan DVR lama",
      blocks: [
        "DVR hanya menampilkan resolusi yang didukungnya. Kamera 5MP di DVR 2MP tidak akan menghasilkan gambar 5MP, dan bisa saja tidak muncul sama sekali. Sebaliknya, DVR baru biasanya masih menerima kamera lama.",
        {
          type: "figure",
          file: "kamera-cctv-lama-hasil-bongkaran.webp",
          width: 960,
          height: 298,
          alt: "Kumpulan kamera CCTV lama yang kotor dan berkarat setelah dibongkar",
          caption: "Kamera lama dari sebuah penggantian. Badannya berkarat setelah lama terkena cuaca.",
        },
        "Karena itu urutan yang aman adalah DVR dulu, kamera menyusul satu per satu. Dahulukan titik yang paling penting, misalnya pagar dan kasir. Selama masa peralihan, kamera lama dan baru bisa berjalan bersama, sehingga rumah tidak pernah tanpa rekaman.",
      ],
    },
    {
      id: "resolusi",
      title: "2MP atau 5MP untuk penggantinya",
      blocks: [
        "Kalau kamera lama Anda masih generasi sebelum HD, naik ke 2MP saja sudah terasa jauh. Perkiraan kami, gambar 2MP jelas sampai sekitar 10 meter, dan 5MP sekitar 15 sampai 20 meter.",
        "Pilih 5MP untuk titik yang jauh, bukan untuk semua titik. Bandingkan di [[/blog/perbedaan-cctv-2mp-dan-5mp/|CCTV 2MP atau 5MP]].",
      ],
    },
    {
      id: "data",
      title: "Rekaman dan akun yang lama",
      blocks: [
        "Salin rekaman penting sebelum DVR dilepas. Hard disk dari perekam lama biasanya diminta untuk diformat ketika dipasang di DVR baru, dan isinya akan hilang.",
        {
          type: "figure",
          file: "kotak-kamera-dan-dvr-hikvision-sebelum-dipasang.webp",
          width: 860,
          height: 675,
          alt: "Kotak kamera dan DVR Hikvision yang belum dibuka",
          caption: "Perangkat baru sebelum dipasang. Cocokkan tipe di kotak dengan yang tertulis di penawaran.",
        },
        "Hapus juga perangkat lama dari aplikasi di HP. Kalau DVR bekasnya dijual atau diberikan, kembalikan ke pengaturan pabrik dan lepaskan hard disknya.",
      ],
    },
    {
      id: "biaya",
      title: "Bagaimana biayanya dihitung",
      blocks: [
        "Biaya mengikuti jumlah barang yang diganti dan pekerjaan yang diperlukan, jadi angkanya baru keluar setelah pemeriksaan. Tanyakan juga biaya kunjungannya lewat WhatsApp.",
        `Sebagai pembanding, paket lengkap 4 kamera Loewix 2MP ${loewix(4)} terpasang. Kalau total penggantian sebagian mendekati angka itu, paket baru lebih masuk akal karena semuanya bergaransi lagi. Lihat pilihannya di [[/paket-cctv/|paket CCTV]].`,
        `Kalau Anda sudah membeli kameranya sendiri, ongkos pasangnya ${LABOR_ONLY_PER_CAMERA_FORMATTED} per kamera, belum termasuk bahan.`,
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu upgrade",
      blocks: [
        "Kalau wajah masih terlihat jelas, rekaman tersimpan, dan aplikasinya berjalan, biarkan sistem itu bekerja. Umur kamera bukan alasan untuk menggantinya. Bersihkan lensa, periksa braket, lalu cek lagi beberapa bulan kemudian.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal mengganti CCTV lama",
  faq: [
    {
      question: "Bisakah hanya mengganti kameranya?",
      answer: "Bisa, kalau DVR mendukung resolusi dan format sinyal kamera baru. Kirim foto label DVR untuk dicek.",
    },
    {
      question: "Apakah kabel CCTV lama harus diganti?",
      answer: "Tidak selalu. Kabel yang lolos uji gambar bisa dipakai lagi. Kabel yang getas atau berkarat sebaiknya ditarik ulang.",
    },
    {
      question: "Apakah rekaman lama ikut pindah?",
      answer: "Tidak otomatis. Salin dulu yang penting, karena hard disk biasanya diformat saat dipasang di DVR baru.",
    },
    {
      question: "Berapa biaya upgrade CCTV?",
      answer: "Tergantung bagian yang diganti. Angkanya diberikan setelah DVR, kabel, dan power supply diperiksa.",
    },
  ],
  closing: {
    title: "Kirim foto sistem Anda",
    text: "Untuk upgrade CCTV lama, kirim foto label DVR, bagian belakangnya, dan satu tangkapan layar siang serta malam. Dari empat foto itu, kami bisa memberi penilaian awal.",
  },
};

export const SETTING_HP: AreaCity = {
  id: "setting-hp",
  pageKey: "settingHp",
  name: "Setting CCTV ke HP",
  areaServed: JABODETABEK,
  headingAccent: "untuk DVR yang Sudah Terpasang",
  place: {
    heading: "Jasa Setting CCTV ke HP",
    service: "Jasa Setting CCTV ke HP",
    whatsapp: "Halo, saya butuh bantuan setting CCTV ke HP. Saya kirim foto label DVR.",
  },
  intro: [
    "Layanan ini untuk Anda yang sudah punya DVR tetapi belum bisa membukanya dari luar rumah. Kami menangani CCTV yang dipasang orang lain, selama Anda pemiliknya.",
    "Kalau CCTV-nya dibeli dari paket kami, pengaturan ini sudah termasuk dan dikerjakan saat serah terima.",
  ],
  sections: [
    {
      id: "coba",
      title: "Coba sendiri dulu",
      blocks: [
        "Banyak DVR bisa disambungkan dalam beberapa menit. Yang dibutuhkan hanya internet di lokasi, kata sandi DVR, dan aplikasi resmi mereknya.",
        {
          type: "steps",
          items: [
            "Sambungkan DVR ke router dengan kabel jaringan.",
            "Buka menu jaringan di DVR dan aktifkan layanan aplikasinya.",
            "Tunggu sampai statusnya online.",
            "Pindai kode QR di layar DVR dari aplikasi di HP.",
            "Matikan WiFi di HP, lalu buka lagi gambarnya dengan data seluler.",
          ],
        },
        "Penjelasan setiap langkah ada di [[/blog/cara-melihat-cctv-dari-hp/|cara melihat CCTV dari HP]]. Kalau berhasil, Anda tidak perlu memanggil siapa pun.",
      ],
    },
    {
      id: "gagal",
      title: "Kenapa sering gagal di tengah jalan",
      blocks: [
        "Penyebab yang umum adalah kabel jaringan belum tersambung, status DVR masih offline, atau perangkat sudah terdaftar di akun orang lain. Yang terakhir sering terjadi kalau teknisi lama memakai akunnya sendiri.",
        {
          type: "figure",
          file: "ilustrasi-gambar-cctv-toko-di-layar-hp.webp",
          width: 800,
          height: 593,
          alt: "Ilustrasi HP yang menampilkan gambar CCTV lorong toko",
          caption: "Ilustrasi hasil akhirnya: gambar terbuka di HP tanpa harus berada di lokasi.",
        },
        "Perangkat yang terdaftar di akun lain harus dilepas dari akun itu. Hubungi pemasang lama lebih dulu, karena ia bisa melakukannya dari HP-nya. Kalau tidak bisa dihubungi, pemulihannya lewat dukungan resmi merek dengan bukti kepemilikan.",
      ],
    },
    {
      id: "kerja",
      title: "Yang dikerjakan teknisi",
      blocks: [
        {
          type: "list",
          items: [
            "Memeriksa kabel jaringan, router, dan status DVR.",
            "Memperbarui pengaturan jaringan dan jam DVR.",
            "Mendaftarkan DVR ke akun milik Anda, bukan akun teknisi.",
            "Membagikan akses terbatas ke anggota keluarga atau karyawan.",
            "Mengajarkan cara melihat langsung, memutar ulang, dan mengunduh rekaman.",
          ],
        },
        {
          type: "figure",
          file: "teknisi-membuka-menu-perekam-di-layar.webp",
          width: 960,
          height: 534,
          alt: "Teknisi membuka menu perekam CCTV di layar monitor",
          caption: "Pengaturan jaringan dibuka dari menu DVR. Contoh dari pekerjaan kami.",
        },
        "Sebelum teknisi pulang, buka gambarnya dengan data seluler. Kalau hanya muncul saat memakai WiFi rumah, pekerjaannya belum selesai.",
        "Coba juga dari HP kedua, sebaiknya dengan sistem yang berbeda. Kalau satu HP berhasil dan yang lain tidak, masalahnya ada di akun atau izin aplikasi, bukan di DVR. Periksa izin notifikasi pada saat yang sama, supaya peringatan gerakan benar-benar muncul.",
      ],
    },
    {
      id: "siapkan",
      title: "Siapkan sebelum teknisi datang",
      blocks: [
        "Kata sandi DVR adalah yang paling penting. Tanpa itu, waktu kunjungan habis untuk pemulihan. Kalau lupa, baca dulu [[/blog/lupa-password-cctv/|lupa password CCTV]].",
        "Siapkan juga kata sandi WiFi, HP yang akan dipakai, dan email yang masih aktif. Pastikan monitor atau TV tersambung ke DVR, karena pengaturannya dilihat dari sana. Mouse DVR juga sering hilang setelah pemasangan, jadi cari dulu. Tanpa mouse, sebagian besar menu tidak bisa dibuka.",
      ],
    },
    {
      id: "tidak-bisa",
      title: "Kalau DVR tidak mendukung",
      blocks: [
        "DVR yang sangat lama mungkin tidak punya layanan aplikasi, atau aplikasinya sudah dihentikan pembuatnya. Untuk keadaan seperti ini, kami akan bilang terus terang bahwa pengaturannya tidak bisa dilanjutkan.",
        {
          type: "figure",
          file: "monitor-cctv-di-meja-untuk-cek-sebelum-ke-hp.webp",
          width: 960,
          height: 459,
          alt: "Monitor CCTV di atas meja menampilkan gambar kamera",
          caption: "Periksa gambar di monitor lebih dulu. Kalau di sini kosong, HP juga akan kosong. Contoh dari pekerjaan kami.",
        },
        "Pilihannya adalah mengganti DVR dan mempertahankan kamera serta kabelnya. Urutannya dijelaskan di [[/upgrade-cctv-lama/|upgrade CCTV lama]].",
      ],
    },
    {
      id: "aman",
      title: "Akses yang aman sesudahnya",
      blocks: [
        "Ganti kata sandi DVR dan aplikasi setelah teknisi pulang. Jangan membagikan akun utama. Pakai fitur berbagi akses, sehingga izin seseorang bisa dicabut tanpa mengganggu yang lain.",
        "Lebih banyak langkah pencegahan ada di [[/blog/cctv-diretas/|CCTV diretas dan cara mencegahnya]].",
      ],
    },
    {
      id: "biaya",
      title: "Biaya dan wilayah",
      blocks: [
        "Biayanya bergantung pada keadaan DVR dan lokasinya. Kirim foto label DVR lewat WhatsApp, lalu tanyakan biaya kunjungan sebelum menyetujui jadwal. Kami melayani Jabodetabek.",
        `Kalau CCTV-nya belum ada, paket 2 kamera Loewix 2MP ${loewix(2)} sudah termasuk pemasangan dan pengaturan ke HP.`,
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Kamera WiFi tidak perlu teknisi. Ikuti petunjuk di aplikasinya, dan pastikan HP memakai jaringan 2,4 GHz kalau kameranya hanya mendukung itu. DVR yang statusnya sudah online juga tinggal dipindai kodenya.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal setting ke HP",
  faq: [
    {
      question: "Apakah bisa setting CCTV yang dipasang orang lain?",
      answer: "Bisa, selama Anda pemiliknya dan memegang kata sandi DVR atau bisa membuktikan kepemilikan.",
    },
    {
      question: "Apakah setting ke HP harus datang ke lokasi?",
      answer: "Tidak selalu. Kalau DVR sudah online, Anda bisa mengikuti langkah di halaman ini sendiri. Kunjungan diperlukan kalau jaringan atau kabelnya bermasalah.",
    },
    {
      question: "Berapa HP yang bisa melihat CCTV?",
      answer: "Beberapa HP bisa, lewat fitur berbagi akses di aplikasi. Batasnya berbeda di setiap merek.",
    },
    {
      question: "Apakah pemantauan butuh internet terus?",
      answer: "Ya, di lokasi DVR dan di HP Anda. Perekaman tetap berjalan walaupun internetnya mati.",
    },
  ],
  closing: {
    title: "Kirim foto label DVR",
    text: "Untuk jasa setting CCTV ke HP, kirim foto label DVR, merek router, dan pesan kesalahan yang muncul di aplikasi.",
  },
};

export const HARD_DISK: AreaCity = {
  id: "ganti-hard-disk",
  pageKey: "gantiHardDisk",
  name: "Hard disk CCTV",
  areaServed: JABODETABEK,
  headingAccent: "Tanda Rusak dan Kapasitasnya",
  place: {
    heading: "Ganti Hard Disk CCTV",
    service: "Ganti Hard Disk CCTV",
    whatsapp: "Halo, saya ingin ganti hard disk CCTV. Saya kirim foto menu DVR.",
  },
  intro: [
    "Ganti hard disk CCTV kalau DVR berbunyi terus, rekamannya terputus, atau penyimpanannya tidak terbaca di menu. Kalau rekamannya normal tetapi terlalu cepat tertimpa, yang dibutuhkan adalah kapasitas lebih besar, bukan perbaikan.",
    "Kami mengerjakannya di Jabodetabek, untuk CCTV yang kami pasang maupun yang dipasang orang lain.",
  ],
  sections: [
    {
      id: "tanda",
      title: "Tanda hard disk mulai rusak",
      blocks: [
        {
          type: "list",
          items: [
            "DVR berbunyi berulang dan menampilkan pesan soal hard disk.",
            "Status penyimpanan di menu tertulis error, tidak ada, atau belum diformat.",
            "Rekaman melompat beberapa menit padahal kamera menyala.",
            "Terdengar bunyi ketukan dari dalam DVR.",
          ],
        },
        {
          type: "figure",
          file: "ilustrasi-rak-dvr-dengan-kabel-dan-lampu-hijau.webp",
          width: 800,
          height: 618,
          alt: "Ilustrasi DVR di rak dengan ikatan kabel dan lampu indikator hijau",
          caption: "Ilustrasi DVR di rak. Lampu yang menyala belum membuktikan rekamannya tersimpan.",
        },
        "Satu tanda saja sudah cukup untuk memeriksa menu penyimpanan hari ini. Bunyi DVR juga bisa berasal dari hal lain, dan bedanya ada di [[/blog/dvr-cctv-bunyi-terus/|DVR CCTV bunyi terus]].",
      ],
    },
    {
      id: "sebelum",
      title: "Yang harus dilakukan sebelum mengganti",
      blocks: [
        "Salin rekaman penting sekarang, selagi hard disknya masih bisa dibaca. Jangan menekan tombol format untuk mencoba memperbaikinya, karena seluruh isinya akan terhapus.",
        "Coba dulu penyebab yang murah. Matikan DVR dari menu, cabut listriknya, lalu periksa apakah kabel data dan kabel daya hard disk longgar. Hard disk yang tiba-tiba tidak terbaca kadang hanya masalah sambungan.",
        "Cara menyalin rekamannya ada di [[/blog/cara-menyalin-rekaman-cctv/|menyalin rekaman CCTV]].",
      ],
    },
    {
      id: "jenis",
      title: "Pakai hard disk khusus pengawasan",
      blocks: [
        "Hard disk komputer biasa dirancang untuk dipakai beberapa jam sehari. DVR menulis tanpa henti, siang dan malam. Hard disk jenis pengawasan dibuat untuk pola kerja itu.",
        {
          type: "figure",
          file: "ilustrasi-perangkat-cctv-lengkap-dengan-hard-disk.webp",
          width: 960,
          height: 480,
          alt: "Ilustrasi perangkat CCTV lengkap dengan hard disk di antara kamera dan kabel",
          caption: "Ilustrasi: hard disk adalah bagian terpisah dan bisa diganti tanpa mengganti DVR.",
        },
        "Hati-hati dengan hard disk bekas yang dijual sebagai baru. Minta segel, nomor seri, dan masa garansinya, lalu periksa nomor itu di situs pembuatnya.",
      ],
    },
    {
      id: "kapasitas",
      title: "Memilih kapasitasnya",
      blocks: [
        "Paket kami memakai 500GB, 1TB, atau 2TB, mengikuti jumlah kameranya. Berapa hari rekaman tersimpan bergantung pada jumlah kamera, resolusi, dan pengaturan kualitas, jadi kami tidak menuliskan satu angka untuk semua orang.",
        {
          type: "steps",
          items: [
            "Buka rekaman dan cari tanggal paling lama yang masih ada.",
            "Hitung selisihnya dengan hari ini. Itulah lama penyimpanan Anda sekarang.",
            "Tentukan berapa hari yang Anda butuhkan.",
            "Bandingkan. Kapasitas dua kali lipat memberi waktu kira-kira dua kali lipat dengan pengaturan yang sama.",
          ],
        },
        "Periksa juga batas kapasitas DVR di buku panduannya. DVR lama kadang tidak mengenali hard disk yang terlalu besar.",
      ],
    },
    {
      id: "proses",
      title: "Proses penggantian",
      blocks: [
        "DVR dimatikan, penutupnya dibuka, dan hard disk lama dilepas. Setelah yang baru terpasang, DVR memformatnya lalu mulai merekam. Kamera dan pengaturan lain biasanya tidak berubah.",
        {
          type: "figure",
          file: "ilustrasi-perekam-cctv-dan-sambungan-kabel.webp",
          width: 800,
          height: 708,
          alt: "Ilustrasi perekam CCTV dengan sambungan kabel di bagian belakang",
          caption: "Ilustrasi bagian belakang perekam. Beri tanda pada kabel sebelum DVR dipindahkan.",
        },
        "Pekerjaan belum selesai sampai rekamannya diputar ulang. Tunggu beberapa menit, buka rekaman yang baru dibuat, dan pastikan jam serta tanggalnya benar.",
        "Ulangi pengecekan itu keesokan harinya. Rekaman semalam harus tersambung tanpa jeda di semua kamera. Kalau ada kamera yang tidak punya rekaman, periksa jadwal perekamannya, karena sebagian DVR mengembalikan jadwal ke pengaturan awal setelah hard disk diformat.",
      ],
    },
    {
      id: "lama",
      title: "Hard disk yang lama",
      blocks: [
        "Simpan hard disk lama kalau masih ada kemungkinan rekamannya dibutuhkan. Kalau akan dibuang, pastikan isinya tidak bisa dibaca orang lain. Rekaman rumah Anda ada di dalamnya.",
        "Hard disk yang rusak sebelum waktunya biasanya kepanasan atau sering kehilangan listrik. Perbaiki penyebabnya: beri ruang udara di sekitar DVR, dan pertimbangkan [[/blog/ups-untuk-cctv/|UPS untuk CCTV]].",
      ],
    },
    {
      id: "biaya",
      title: "Biaya dan garansi",
      blocks: [
        "Biayanya terdiri dari harga hard disk dan jasa pemasangannya. Harga hard disk berubah mengikuti pasar, jadi tanyakan angka terbarunya lewat WhatsApp sebelum teknisi berangkat.",
        "Kalau CCTV Anda dipasang oleh kami, sebutkan tanggal pemasangannya. Garansi unit Loewix 1 tahun, HiLook dan Hikvision 2 tahun. Kerusakan lain di DVR ditangani lewat [[/jasa-service-cctv/|jasa service CCTV]].",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Kalau Anda terbiasa membuka komputer, mengganti hard disk DVR bisa dikerjakan sendiri dengan satu obeng. Cabut listriknya dulu, dan jangan membuka segel kalau DVR masih bergaransi.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal hard disk CCTV",
  faq: [
    {
      question: "Apakah rekaman lama hilang kalau hard disk diganti?",
      answer: "Rekaman tetap berada di hard disk lama. Hard disk baru mulai kosong, jadi salin dulu yang masih Anda butuhkan.",
    },
    {
      question: "Bolehkah memakai hard disk komputer untuk CCTV?",
      answer: "Bisa menyala, tetapi tidak dirancang untuk menulis terus-menerus. Pakai jenis khusus pengawasan.",
    },
    {
      question: "Berapa kapasitas hard disk yang tepat?",
      answer: "Bergantung pada jumlah kamera, resolusi, dan lama penyimpanan yang diinginkan. Lihat tanggal rekaman tertua Anda sebagai patokan.",
    },
    {
      question: "Apakah DVR harus diganti juga?",
      answer: "Tidak, selama DVR masih mengenali hard disk baru dan perekamannya normal.",
    },
  ],
  closing: {
    title: "Kirim foto menu penyimpanan",
    text: "Mau ganti hard disk CCTV? Kirim foto layar menu penyimpanan, label DVR, dan jumlah kamera yang aktif.",
  },
};
