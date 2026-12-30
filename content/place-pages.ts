// Isi halaman jenis tempat yang memakai kerangka components/AreaCityPage.tsx.
// Harga dari content/packages.ts, fakta lain dari references/stats.md.

import type { AreaCity } from "@/content/area-cities";
import { EXTRA_CABLE, getPackage } from "@/content/packages";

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
        "Kamera di jalan sebaiknya tidak menghadap langsung ke teras atau jendela warga. Kalau ada rumah yang ikut terekam, bicarakan dengan pemiliknya dan geser sudutnya.",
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
