// Isi halaman Bogor, Depok, Bekasi, Tangerang, dan Tangerang Selatan.
// Aturannya sama dengan content/area-cities.ts: tiap kota membahas keadaan lapangannya sendiri.

import type { AreaCity } from "@/content/area-cities";
import { EXTRA_CABLE, LABOR_ONLY_PER_CAMERA_FORMATTED, getPackage } from "@/content/packages";

const loewix = (count: number) => getPackage("loewix-2mp", count).priceFormatted;
const [coaxial] = EXTRA_CABLE;

export const BOGOR: AreaCity = {
  id: "bogor",
  pageKey: "areaBogor",
  name: "Bogor",
  areaServed: ["Kota Bogor", "Kabupaten Bogor"],
  headingAccent: "Siap untuk Hujan dan Petir",
  intro: [
    `Pasang CCTV di Bogor mulai ${loewix(2)} untuk 2 kamera dan ${loewix(4)} untuk 4 kamera Loewix 2MP, sudah termasuk alat, kabel, dan pemasangan. Kami melayani Kota Bogor dan Kabupaten Bogor.`,
    "Hujan deras dan petir perlu diperhitungkan sejak menentukan titik. Air yang masuk ke konektor bisa mematikan kamera walaupun kameranya sendiri masih baik.",
  ],
  sections: [
    {
      id: "hujan",
      title: "Supaya air tidak masuk ke sambungan",
      blocks: [
        "Kamera luar ruangan tahan hujan, tetapi konektornya tidak. Bagian yang harus dijaga kering adalah sambungan kabel di belakang kamera.",
        { type: "list", items: [
          "Masukkan sambungan ke kotak tertutup, lalu pasang kotaknya dengan lubang kabel menghadap ke bawah.",
          "Buat kabel sedikit melengkung turun sebelum masuk ke dinding. Air akan menetes di lengkungan itu, tidak merambat ke dalam.",
          "Pilih titik di bawah atap yang lebar. Hujan yang miring tetap bisa membasahi lensa di atap yang pendek.",
          "Jauhkan kamera dari ujung talang. Percikannya meninggalkan noda di kaca.",
        ] },
        "Gambar yang berkabut dari dalam kaca berarti ada lembap di badan kamera. Mengelap bagian luar tidak menolong. Kirim fotonya ke kami lewat layanan [[/jasa-service-cctv/|servis CCTV]].",
      ],
    },
    {
      id: "petir",
      title: "Mengurangi risiko petir",
      blocks: [
        "Petir tidak harus menyambar rumah Anda untuk merusak DVR. Lonjakan listrik bisa masuk lewat kabel PLN atau lewat kabel kamera yang panjang di luar rumah. Tidak ada alat yang menghilangkan risikonya sepenuhnya, tetapi kerusakannya bisa dibatasi.",
        { type: "steps", items: [
          "Pastikan stopkontak DVR punya jalur arde yang benar.",
          "Hindari menempelkan kabel kamera ke tiang besi, antena, atau rangka atap logam.",
          "Tanyakan ke teknisi soal pengaman lonjakan listrik untuk DVR dan kabel luar.",
          "Kalau rumah kosong beberapa hari dan cuaca buruk, putuskan apakah CCTV tetap menyala atau dicabut. Dua pilihan itu sama-sama punya risiko.",
        ] },
      ],
    },
    {
      id: "lereng",
      title: "Rumah di lereng dan lahan yang luas",
      blocks: [
        "Di Sentul, Cijeruk, dan sekitar Puncak, jalan masuk sering menanjak dan halamannya bertingkat. Kamera di teras belum tentu melihat gerbang di bawah. Berdirilah di titik kamera saat survei, lalu lihat apa yang tertutup tanaman atau dinding penahan tanah.",
        {
          type: "figure", file: "rekaman-cctv-jalan-setapak-di-lereng.webp", width: 960, height: 372,
          alt: "Rekaman CCTV jalan setapak berpagar besi di lereng dengan rumpun bambu",
          caption: "Satu kamera mengikuti arah pagar di jalan setapak. Contoh pekerjaan kami, lokasinya tidak kami sebutkan.",
        },
        "Lahan luas berarti kabel panjang. Ukur dulu jarak dari gerbang ke tempat DVR sebelum memilih paket, karena gerbang biasanya titik yang paling jauh.",
        {
          type: "figure", file: "rekaman-cctv-jalur-taman-berundak.webp", width: 960, height: 392,
          alt: "Rekaman CCTV jalur menanjak di antara taman dan dinding batu",
          caption: "Belokan dan tanjakan butuh sudut dari atas. Contoh sudut kamera, bukan rumah di Bogor.",
        },
      ],
    },
    {
      id: "rumah-kosong",
      title: "Vila dan rumah yang ditinggal di hari kerja",
      blocks: [
        "Rumah yang hanya ditempati akhir pekan butuh CCTV yang bisa dibuka dari jauh. Untuk itu internet di lokasi harus menyala terus, termasuk saat tidak ada orang. Cek dulu sinyal dan paket internetnya sebelum memasang kamera.",
        "Kalau internet mati, rekaman tetap tersimpan di hard disk, tetapi Anda baru bisa melihatnya saat datang. Titipkan juga nomor tetangga atau penjaga. Kamera memberi tahu apa yang terjadi, sedangkan yang bisa segera datang adalah orang.",
        {
          type: "figure", file: "monitor-cctv-malam-area-berpohon.webp", width: 960, height: 400,
          alt: "Monitor CCTV malam hari menampilkan jalan, pepohonan, garasi, dan halaman",
          caption: "Dua gambar tampak kabur karena daun dan embun terlalu dekat dengan lensa. Contoh pekerjaan kami di Jabodetabek. Orang diburamkan.",
        },
        "Serangga dan laba-laba tertarik ke cahaya inframerah kamera di kebun. Bersihkan sarangnya setiap kali Anda berkunjung.",
      ],
    },
    {
      id: "rumah-kota",
      title: "Rumah di Kota Bogor dan Cibinong",
      blocks: [
        "Untuk rumah biasa di kompleks, kebutuhannya lebih sederhana. Rumah satu lantai memakai 2 sampai 4 kamera, dengan pagar dan pintu belakang sebagai titik utama. Rumah dengan taman di tengah perlu satu titik tambahan yang melihat ke taman, karena dari sana orang bisa masuk ke beberapa ruangan.",
        {
          type: "figure", file: "monitor-cctv-rumah-dengan-taman-dalam.webp", width: 960, height: 391,
          alt: "Monitor CCTV menampilkan ruang keluarga, tangga, taman, dan jalan samping rumah",
          caption: "Rumah dengan taman dan ruang bertingkat. Contoh pekerjaan kami di Jabodetabek, bukan foto khusus Bogor.",
        },
        "Urutan titiknya kami tulis di [[/pasang-cctv-rumah/|panduan CCTV rumah]].",
      ],
    },
    {
      id: "harga",
      title: "Harga terpasang di Bogor",
      blocks: [
        { type: "prices", counts: [2, 4, 8] },
        `Kota dan kabupaten memakai harga yang sama, tanpa ongkos perjalanan. Kabel yang melewati jatah paket ${coaxial.priceFormatted} per meter. Untuk halaman luas, minta teknisi menghitung perkiraannya sebelum Anda memutuskan.`,
        "Pembayaran paket 2 sampai 8 kamera dilakukan setelah terpasang. Pemasangan kami bergaransi 3 bulan, terpisah dari garansi unit di tabel.",
      ],
    },
    {
      id: "wilayah",
      title: "Wilayah survei",
      blocks: [
        "Kota Bogor: Bogor Barat, Bogor Selatan, Bogor Tengah, Bogor Timur, Bogor Utara, dan Tanah Sareal.",
        "Kabupaten Bogor: antara lain Cibinong, Bojonggede, Sentul, Cileungsi, dan Gunung Putri. Bojonggede dan Cibinong bersebelahan dengan Depok, jadi halaman [[/jasa-pasang-cctv-depok/|pasang CCTV di Depok]] juga berguna. Alamat lain di kabupaten bisa ditanyakan lewat WhatsApp.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Kalau yang ingin dilihat hanya ruang dalam rumah, misalnya kandang kucing atau pintu kamar, satu kamera WiFi sudah cukup. Pasang sendiri, dan simpan uangnya sampai Anda butuh kamera luar.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal CCTV di Bogor",
  faq: [
    { question: "Apakah CCTV tahan hujan di Bogor?", answer: "Kamera luar ruangan tahan hujan. Yang perlu dilindungi adalah sambungan kabelnya, jadi letakkan di kotak tertutup dan di bawah atap." },
    { question: "Bisakah DVR rusak karena petir?", answer: "Bisa, lewat lonjakan di jalur listrik atau kabel luar. Arde yang benar dan pengaman lonjakan mengurangi risikonya, tetapi tidak menghilangkannya." },
    { question: "Bisakah melihat CCTV vila dari Jakarta?", answer: "Bisa, selama listrik dan internet di vila menyala. Kalau internet mati, rekaman tetap tersimpan di hard disk." },
    { question: "Apakah survei ke Sentul atau Cileungsi gratis?", answer: "Ya. Survei gratis untuk Kota dan Kabupaten Bogor, dan Anda tidak wajib memesan." },
  ],
  closing: {
    title: "Minta survei di Bogor",
    text: "Untuk jasa pasang CCTV Bogor, kirim lokasi, foto halaman, dan keterangan apakah rumahnya ditempati setiap hari.",
  },
};

export const DEPOK: AreaCity = {
  id: "depok",
  pageKey: "areaDepok",
  name: "Depok",
  areaServed: ["Kota Depok"],
  headingAccent: "Rumah, Kos, dan Sekolah",
  intro: [
    `Paket 4 kamera untuk rumah di Depok ${loewix(4)}, dan paket 8 kamera ${loewix(8)} dengan seri Loewix 2MP. Pemasangan, kabel, dan setting ke HP sudah termasuk.`,
    "Halaman ini membahas empat keadaan: rumah yang baru diserahterimakan, rumah kos, sekolah kecil, dan rumah di jalan samping yang sepi.",
  ],
  sections: [
    {
      id: "rumah-baru",
      title: "Rumah baru yang belum ditempati",
      blocks: [
        "Rumah kosong adalah waktu termudah untuk memasang CCTV. Tidak ada lemari yang menghalangi, dan kabel bisa masuk plafon tanpa memindahkan barang. Untuk rumah di Sawangan, Cimanggis, atau Tapos yang baru serah terima, minta survei sebelum kitchen set dan plafon tambahan dipasang.",
        {
          type: "figure", file: "monitor-cctv-rumah-baru-belum-ditempati.webp", width: 960, height: 270,
          alt: "Monitor CCTV menampilkan ruangan kosong, tangga, carport, dan taman kecil di rumah baru",
          caption: "Kamera sudah menyala sebelum perabot masuk. Contoh pekerjaan kami di Jabodetabek, bukan foto khusus Depok. Orang diburamkan.",
        },
        "Tanyakan ke pengembang apakah garansi bangunan tetap berlaku kalau dinding luar dibor. Beberapa pengembang meminta pemberitahuan tertulis. Kalau masa garansinya hampir habis, menunggu sebentar bisa lebih aman.",
        "Internet biasanya belum ada di rumah baru. Itu tidak masalah untuk merekam. Setting ke HP bisa dilakukan setelah internet terpasang.",
      ],
    },
    {
      id: "kos",
      title: "Rumah kos di Beji dan Margonda",
      blocks: [
        "Pemilik kos biasanya tidak tinggal di lokasi, jadi pertanyaan pertamanya adalah siapa yang masuk lewat gerbang. Kamera gerbang harus cukup rendah untuk melihat wajah, tidak hanya ubun-ubun. Coba berdiri di gerbang saat survei, lalu periksa apakah wajah Anda terlihat jelas di layar.",
        { type: "list", items: [
          "Gerbang: satu kamera menghadap orang yang masuk.",
          "Parkir motor: satu kamera dari sisi yang berlawanan dengan gerbang, supaya motor yang keluar terlihat dari depan.",
          "Tangga: satu kamera di tiap lantai yang punya pintu keluar sendiri.",
          "Dapur bersama: hanya kalau penghuni sudah tahu dan setuju.",
        ] },
        "Tulis aturan rekaman di perjanjian sewa: area mana yang direkam dan siapa yang bisa melihatnya. Dengan begitu tidak ada penghuni yang merasa diawasi diam-diam. Panduan lengkapnya ada di [[/pasang-cctv-kos-kosan/|pasang CCTV kos]].",
      ],
    },
    {
      id: "sekolah",
      title: "PAUD, TK, dan tempat les",
      blocks: [
        "Dua tempat yang paling penting adalah gerbang penjemputan dan area bermain. Dahulukan keduanya sebelum ruang kelas.",
        {
          type: "figure", file: "rekaman-cctv-area-bermain-anak.webp", width: 800, height: 412,
          alt: "Rekaman CCTV area bermain dengan perosotan dan rumah-rumahan berwarna",
          caption: "Kamera dari sudut atas melihat seluruh halaman bermain. Contoh pekerjaan kami di Jabodetabek, bukan sekolah di Depok.",
        },
        "Atap permainan yang lebar bisa menutupi anak di bawahnya. Periksa gambar dari tinggi badan anak, dan tambah kamera di sisi seberang kalau ada bagian yang tertutup.",
        "Jangan membagikan akses langsung ke semua orang tua. Rekaman itu memuat anak orang lain. Lebih baik sekolah yang membuka rekaman ketika ada kejadian, dengan satu petugas yang ditunjuk. Aturan lengkapnya ada di [[/pasang-cctv-sekolah/|pasang CCTV sekolah]].",
      ],
    },
    {
      id: "jalan-samping",
      title: "Rumah sudut dan jalan samping yang sepi",
      blocks: [
        "Rumah sudut punya dua sisi yang menghadap jalan. Sisi samping biasanya berisi tanaman, unit AC luar, dan tempat sampah, sehingga jarang diperhatikan. Satu kamera yang sejajar dengan pagar samping sudah bisa melihat sisi itu dari ujung ke ujung.",
        {
          type: "figure", file: "rekaman-cctv-jalan-samping-dan-taman-rumah.webp", width: 960, height: 266,
          alt: "Dua rekaman CCTV rumah: jalan lingkungan di samping pagar dan taman dengan unit AC luar",
          caption: "Kiri: jalan di sepanjang pagar. Kanan: taman samping dan unit AC. Contoh dari pekerjaan kami di Jabodetabek.",
        },
        "Untuk satu lingkungan sekaligus, lihat contoh pekerjaan kami di RW di Depok pada halaman [[/pasang-cctv-perumahan/|CCTV perumahan dan RW]].",
        "Untuk titik yang gelap, kami menyarankan ColorVu, karena warnanya tetap terlihat pada malam hari. Cara kerja kamera malam dijelaskan di [[/blog/cctv-malam-hari/|CCTV malam hari]].",
      ],
    },
    {
      id: "jumlah",
      title: "Menentukan jumlah kamera untuk rumah",
      blocks: [
        "Hitung pintu keluarnya, bukan kamarnya. Rumah satu lantai umumnya memakai 2 sampai 4 kamera, sedangkan rumah dua lantai 4 sampai 8. Setelah semua pintu terlihat, baru pertimbangkan ruang makan, tangga, atau tempat jemur.",
        {
          type: "figure", file: "monitor-cctv-rumah-ruang-makan-dan-jalan.webp", width: 960, height: 546,
          alt: "Monitor CCTV menampilkan ruang makan, ruang tamu, tangga, kamar, dan jalan depan rumah",
          caption: "Rumah ini memakai lebih banyak kamera daripada kebutuhan umum. Contoh tampilan, bukan rumah di Depok dan bukan isi paket.",
        },
      ],
    },
    {
      id: "harga",
      title: "Harga paket CCTV di Depok",
      blocks: [
        { type: "prices", counts: [2, 4, 8] },
        `Biaya survei dan perjalanan tidak ada. Yang bisa menambah tagihan adalah kabel di luar jatah, ${coaxial.priceFormatted} per meter. Rincian faktor lainnya ada di [[/harga-pasang-cctv-4-kamera/|harga pasang CCTV 4 kamera]].`,
        "Paket di tabel ini dibayar setelah pemasangan selesai. Garansi pemasangannya 3 bulan.",
      ],
    },
    {
      id: "kecamatan",
      title: "Sebelas kecamatan di Depok",
      blocks: [
        "Beji, Bojongsari, Cilodong, Cimanggis, Cinere, Cipayung, Limo, Pancoran Mas, Sawangan, Sukmajaya, dan Tapos.",
        "Warga Cinere dan Limo berbatasan dengan Jakarta Selatan dan Tangerang Selatan. Pembahasan untuk rumah berpohon besar ada di [[/jasa-pasang-cctv-jakarta-selatan/|pasang CCTV di Jakarta Selatan]].",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Mahasiswa yang ingin mengawasi laptop di kamar kos tidak butuh DVR. Kamera WiFi kecil di atas meja sudah menjawab kebutuhan itu, dan bisa dibawa saat pindah.",
      ],
    },
  ],
  faqTitle: "Pertanyaan dari warga Depok",
  faq: [
    { question: "Bisakah CCTV dipasang sebelum rumah ada internet?", answer: "Bisa. CCTV merekam ke hard disk tanpa internet. Setting ke HP dilakukan setelah internet rumah terpasang." },
    { question: "Di mana kamera kos sebaiknya dipasang?", answer: "Di gerbang, parkir motor, dan tangga. Hindari kamar dan kamar mandi, dan beri tahu penghuni area mana yang direkam." },
    { question: "Apakah sekolah boleh memberi akses CCTV ke orang tua?", answer: "Sebaiknya tidak dibuka untuk semua orang, karena rekaman memuat anak orang lain. Tunjuk satu petugas yang membuka rekaman saat dibutuhkan." },
    { question: "Berapa kamera untuk rumah satu lantai?", answer: "Umumnya 2 sampai 4 kamera. Mulai dari pagar atau pintu depan, lalu pintu belakang." },
  ],
  closing: {
    title: "Survei gratis di Depok",
    text: "Untuk jasa pasang CCTV Depok, sebutkan kecamatan, jenis bangunan, dan apakah rumahnya sudah ditempati.",
  },
};

export const BEKASI: AreaCity = {
  id: "bekasi",
  pageKey: "areaBekasi",
  name: "Bekasi",
  areaServed: ["Kota Bekasi", "Kabupaten Bekasi"],
  headingAccent: "Rumah sampai Pabrik",
  intro: [
    `Kami memasang CCTV di Bekasi untuk rumah, kantor, gudang, dan pabrik. Paket 8 kamera Loewix 2MP ${loewix(8)}, sedangkan paket 16 kamera ${loewix(16)}, keduanya sudah terpasang.`,
    "Kebutuhan di sini terbagi dua: rumah cluster yang cukup dengan 4 kamera, dan tempat kerja yang jumlah kameranya baru bisa ditentukan setelah survei.",
  ],
  sections: [
    {
      id: "cibitung",
      title: "Contoh pekerjaan kami di Cibitung",
      blocks: [
        "Kantor ini menerima dan menyortir barang. Empat kameranya membagi pintu kaca, meja penerimaan, dan lantai sortir. Barang yang masuk bisa diikuti dari pintu sampai ke rak tanpa terputus.",
        {
          type: "figure", file: "monitor-cctv-kantor-ekspedisi-pekerjaan-cibitung.webp", width: 960, height: 480,
          alt: "Monitor CCTV empat kamera di kantor penerimaan barang, pekerjaan di Cibitung",
          caption: "Tampilan empat kamera dari pekerjaan kami di Cibitung, Kabupaten Bekasi. Orang dan nama usaha diburamkan.",
        },
        "Untuk usaha seperti ini, samakan dulu jam di DVR dengan jam di komputer kasir. Kalau ada paket yang dipertanyakan, Anda bisa langsung mencari rekaman menurut jam di resi.",
      ],
    },
    {
      id: "pabrik",
      title: "Pabrik dan kawasan industri",
      blocks: [
        "Kami pernah mengerjakan sistem di pabrik minyak goreng di Bekasi, dengan kamera DarkFighter untuk area minim cahaya, pendeteksi panas, dan alarm. Pekerjaan seperti itu dirancang khusus dan tidak memakai harga paket di halaman ini. Cara menyusunnya ada di [[/pasang-cctv-pabrik/|pasang CCTV pabrik]].",
        "Siapkan hal berikut sebelum meminta survei ke pabrik di Cikarang, Cibitung, atau Tambun.",
        { type: "list", items: [
          "Denah bangunan dan letak panel listrik.",
          "Area yang wajib memakai helm, sepatu, atau pendamping.",
          "Aturan foto. Teknisi perlu memotret titik kamera, dan sebagian pabrik melarangnya.",
          "Daftar pintu yang dipakai truk, karyawan, dan tamu.",
          "Bagian yang panas, berdebu, atau disiram air setiap hari.",
        ] },
        {
          type: "figure", file: "monitor-cctv-ruang-produksi-dan-halaman.webp", width: 960, height: 432,
          alt: "Monitor CCTV dengan banyak kanal: ruang produksi, rak barang, tangga, dan halaman",
          caption: "Ruang produksi dan halaman luar dalam satu layar. Contoh pekerjaan kami di Jabodetabek, bukan pabrik di Bekasi.",
        },
        "Kabel antargedung yang jauh bisa membutuhkan serat optik. Kami pernah mengerjakan sambungan seperti ini, dan penawarannya dibuat setelah jaraknya diukur.",
      ],
    },
    {
      id: "ruang-perangkat",
      title: "Tempat perangkat di bangunan besar",
      blocks: [
        "Makin banyak kamera, makin penting tempat perekamnya. Panel yang tertutup melindungi alat dari debu dan tangan orang lain, tetapi udara di dalamnya harus tetap mengalir. Pilih panel dengan kipas atau lubang angin.",
        {
          type: "figure", file: "panel-dinding-berisi-kabel-dan-switch.webp", width: 800, height: 572,
          alt: "Panel dinding terbuka dengan kipas di pintunya, berisi switch dan banyak kabel berlabel",
          caption: "Setiap kabel diberi label supaya kamera yang mati cepat ditemukan. Contoh dari pekerjaan kami di Jabodetabek.",
        },
        "Minta label di kedua ujung kabel. Tanpa label, mencari satu kabel yang putus berarti memeriksa kabel satu per satu.",
      ],
    },
    {
      id: "rumah",
      title: "Rumah cluster di Galaxy, Summarecon, dan Harapan Indah",
      blocks: [
        "Muka rumah cluster biasanya hanya selebar satu atau dua mobil. Satu kamera di sudut carport bisa melihat mobil, pintu, dan sebagian jalan. Kamera kedua lebih baik diletakkan di dapur atau halaman belakang, karena sisi itu tidak dilewati satpam.",
        "Untuk rumah seperti ini 2MP sudah cukup, sebab jaraknya pendek. Kalau Anda masih ragu, bandingkan di [[/blog/perbedaan-cctv-2mp-dan-5mp/|beda CCTV 2MP dan 5MP]].",
        "Aturan cluster perlu dicek juga. Ada pengelola yang tidak mengizinkan kabel terlihat di muka rumah.",
      ],
    },
    {
      id: "bangunan-baru",
      title: "Memasang CCTV saat bangunan masih dikerjakan",
      blocks: [
        "Bahan bangunan mudah hilang sebelum pintu terpasang. Beberapa kamera bisa dinyalakan lebih awal, lalu dipindahkan ke titik akhirnya setelah bangunan jadi.",
        {
          type: "figure", file: "monitor-cctv-bangunan-baru-saat-pemasangan.webp", width: 960, height: 405,
          alt: "Monitor CCTV menampilkan ruangan yang masih dalam pengerjaan dan halaman pada malam hari",
          caption: "Kamera menyala ketika dinding belum selesai. Contoh pekerjaan kami, bukan foto khusus Bekasi. Orang diburamkan.",
        },
        "Bicarakan tahap ini di awal, supaya kabel yang ditarik sekarang tetap bisa dipakai nanti. Ongkos pemindahan ditanyakan terpisah.",
      ],
    },
    {
      id: "harga",
      title: "Harga paket 4, 8, dan 16 kamera",
      blocks: [
        { type: "prices", counts: [4, 8, 16] },
        `Berlaku untuk Kota dan Kabupaten Bekasi tanpa biaya transport. Kelebihan kabel ${coaxial.priceFormatted} per meter. Kebutuhan lebih dari 16 kamera kami tawarkan setelah survei.`,
        "Uang muka 50 persen berlaku mulai 9 kamera. Di bawah itu, Anda membayar setelah CCTV menyala. Lihat juga [[/harga-pasang-cctv-16-kamera/|penjelasan paket 16 kamera]].",
      ],
    },
    {
      id: "wilayah",
      title: "Wilayah yang dilayani",
      blocks: [
        "Kota Bekasi: Bantargebang, Bekasi Barat, Bekasi Selatan, Bekasi Timur, Bekasi Utara, Jatiasih, Jatisampurna, Medan Satria, Mustika Jaya, Pondok Gede, Pondok Melati, dan Rawalumbu.",
        "Kabupaten Bekasi: antara lain Tambun, Cibitung, dan Cikarang. Untuk alamat di dekat Cakung, lihat [[/jasa-pasang-cctv-jakarta-timur/|pasang CCTV di Jakarta Timur]].",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Untuk memantau bayi atau hewan di satu kamar, cukup satu kamera WiFi yang Anda pasang sendiri. Perekam dan tarikan kabel hanya menambah biaya.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal CCTV di Bekasi",
  faq: [
    { question: "Apakah melayani pabrik di Cikarang?", answer: "Ya. Kawasan industri Cikarang masuk area layanan. Penawarannya dibuat setelah survei, karena kebutuhan tiap pabrik berbeda." },
    { question: "Berapa kamera untuk rumah cluster?", answer: "Banyak rumah cukup dengan 4 kamera: carport, pintu depan, ruang dalam, dan sisi belakang. Survei bisa mengubah titiknya." },
    { question: "Apakah harga di kabupaten lebih mahal?", answer: "Tidak. Harga paket sama untuk Kota dan Kabupaten Bekasi, tanpa biaya transport." },
    { question: "Bisakah memasang lebih dari 16 kamera?", answer: "Bisa. Jumlah, jenis perekam, dan harganya ditentukan setelah survei lokasi." },
  ],
  closing: {
    title: "Minta survei di Bekasi",
    text: "Untuk jasa pasang CCTV Bekasi, kirim alamat dan jenis bangunan. Untuk pabrik, sertakan aturan masuk bagi teknisi.",
  },
};

export const TANGERANG: AreaCity = {
  id: "tangerang",
  pageKey: "areaTangerang",
  name: "Tangerang",
  areaServed: ["Kota Tangerang", "Kabupaten Tangerang"],
  headingAccent: "Kota Tempat Kantor Kami",
  intro: [
    `Kantor kami ada di Kota Tangerang, tepatnya di Paninggilan, Ciledug. Paket CCTV terpasang mulai ${loewix(2)} untuk 2 kamera, dan paket 6 kamera Loewix 2MP ${loewix(6)}.`,
    "Kami melayani rumah, kontrakan, tempat usaha, tempat ibadah, dan pabrik, dari Ciledug sampai Cikupa dan Pasar Kemis.",
  ],
  sections: [
    {
      id: "karawaci",
      title: "Contoh pekerjaan kami di Karawaci",
      blocks: [
        "Ruangan luas tanpa sekat seperti ini cukup dipantau dari sudutnya. Satu kamera melihat lantai utama dan selasar, dan satu lagi menghadap ke depan. Tiang menjadi penentu, karena orang yang berdiri di baliknya tidak terlihat dari satu arah.",
        {
          type: "figure", file: "rekaman-cctv-ruang-luas-pekerjaan-karawaci.webp", width: 640, height: 658,
          alt: "Dua rekaman CCTV ruang ibadah yang luas dengan tiang dan selasar, pekerjaan di Karawaci",
          caption: "Dua sudut ruang ibadah dari pekerjaan kami di Karawaci. Orang diburamkan.",
        },
        "Untuk [[/pasang-cctv-masjid/|masjid dan musala]], titik yang biasanya didahulukan adalah kotak amal, rak sepatu, dan parkir. Bicarakan dengan pengurus supaya jemaah tahu ada kamera, dan jangan arahkan ke tempat wudu.",
      ],
    },
    {
      id: "kontrakan",
      title: "Kontrakan dan rumah petak dekat pabrik",
      blocks: [
        "Di Jatiuwung, Periuk, dan Cibodas banyak kontrakan yang berderet menghadap satu halaman. Satu kamera di ujung deret bisa melihat semua pintu depan. Kamera kedua menghadap tempat parkir motor.",
        "Penghuni bekerja dengan jam yang berbeda, jadi halaman bisa ramai pada tengah malam. Notifikasi gerak di HP akan sering berbunyi. Matikan saja, lalu buka rekaman ketika diperlukan.",
        {
          type: "figure", file: "rekaman-cctv-halaman-tertutup-saat-malam.webp", width: 800, height: 419,
          alt: "Rekaman CCTV halaman berpagar seng pada malam hari dengan motor dan mobil",
          caption: "Halaman dengan satu pintu pagar pada malam hari. Contoh pekerjaan kami di Jabodetabek, bukan foto khusus Tangerang. Orang diburamkan.",
        },
        "Paket 2 kamera sering cukup untuk kontrakan. Batasnya dijelaskan di [[/harga-pasang-cctv-2-kamera/|harga CCTV 2 kamera]].",
      ],
    },
    {
      id: "tempat-usaha",
      title: "Rumah makan, katering, dan toko",
      blocks: [
        "Dapur butuh perhatian khusus. Uap dan minyak menempel di kaca, jadi pasang kamera menjauh dari kompor dan mudah dijangkau untuk dibersihkan. Ruang makan lebih mudah, asalkan kamera tidak langsung menghadap jendela. Selengkapnya di [[/pasang-cctv-restoran-cafe/|CCTV untuk restoran]].",
        {
          type: "figure", file: "monitor-cctv-ruang-makan-banyak-sudut.webp", width: 960, height: 400,
          alt: "Monitor CCTV menampilkan ruang makan, dapur, pintu masuk, dan meja panjang",
          caption: "Setiap ruang makan mendapat kamera sendiri, terpisah dari dapur. Contoh dari pekerjaan kami, bukan tempat usaha di Tangerang.",
        },
        "Untuk toko dua lantai, mulai dari kasir dan pintu. Setelah itu baru gudang kecil di belakang, yang bisa menjadi jalan keluar kedua. Baca [[/pasang-cctv-ruko/|pasang CCTV ruko]] untuk pembagiannya.",
      ],
    },
    {
      id: "siang-malam",
      title: "Periksa gambar siang dan malam",
      blocks: [
        "Jangan hanya melihat hasil pasang pada siang hari. Lihat lagi setelah gelap, karena sebagian kamera beralih ke hitam putih dan lampu teras bisa membuat gambar silau.",
        {
          type: "figure", file: "monitor-cctv-koridor-dan-halaman-siang-malam.webp", width: 960, height: 403,
          alt: "Monitor CCTV dengan sebagian kanal berwarna dan sebagian hitam putih pada malam hari",
          caption: "Kanal berwarna berada di area berlampu, sedangkan yang hitam putih di area gelap. Contoh pekerjaan kami di Jabodetabek.",
        },
        { type: "steps", items: [
          "Buka aplikasi di HP sekitar satu jam setelah matahari terbenam.",
          "Berjalan dari pagar ke pintu, lalu lihat apakah wajah Anda terlihat di rekaman.",
          "Nyalakan dan matikan lampu teras. Pilih keadaan yang gambarnya lebih jelas.",
          "Catat titik yang terlalu gelap, lalu kirim tangkapan layarnya ke kami.",
        ] },
        "Kalau ada masalah yang berasal dari pemasangan kami, garansinya 3 bulan.",
      ],
    },
    {
      id: "harga",
      title: "Harga pasang CCTV di Tangerang",
      blocks: [
        { type: "prices", counts: [2, 6, 8] },
        `Semua harga sudah termasuk pemasangan, dan perjalanan teknisi tidak ditagih. Tambahan kabel ${coaxial.priceFormatted} per meter kalau jatah paket habis. Punya kamera sendiri? Ongkos pasangnya ${LABOR_ONLY_PER_CAMERA_FORMATTED} per kamera, belum termasuk bahan.`,
        "Anda melunasi setelah CCTV terpasang untuk paket sampai 8 kamera. Paket yang lebih besar meminta uang muka separuh harga.",
      ],
    },
    {
      id: "wilayah",
      title: "Kota dan Kabupaten Tangerang",
      blocks: [
        "Kota Tangerang: Batuceper, Benda, Cibodas, Ciledug, Cipondoh, Jatiuwung, Karang Tengah, Karawaci, Larangan, Neglasari, Periuk, Pinang, dan Tangerang.",
        "Kabupaten Tangerang: antara lain Cikupa, Pasar Kemis, dan Gading Serpong di Kelapa Dua. Daftar lengkapnya ada di [[/jasa-pasang-cctv-kabupaten-tangerang/|pasang CCTV Kabupaten Tangerang]].",
        "Tinggal dekat kantor kami? Alamat dan contoh pekerjaannya ada di [[/jasa-pasang-cctv-ciledug/|pasang CCTV di Ciledug]]. Untuk BSD, Bintaro, dan Pamulang, buka [[/jasa-pasang-cctv-tangerang-selatan/|pasang CCTV di Tangerang Selatan]].",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Penyewa rumah petak yang hanya ingin melihat isi ruang depan cukup memakai satu kamera WiFi. Tidak perlu DVR, dan tidak perlu meminta izin pemilik untuk mengebor.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal CCTV di Tangerang",
  faq: [
    { question: "Di mana kantor PasangCCTV di Tangerang?", answer: "Di Mulya IV RT 001/RW018 No. 43A, Paninggilan, Kecamatan Ciledug, Kota Tangerang. Kirim pesan dulu sebelum datang." },
    { question: "Apakah melayani masjid dan musala?", answer: "Ya. Titik yang biasanya didahulukan adalah kotak amal, rak sepatu, dan parkir. Jumlahnya ditentukan saat survei." },
    { question: "Berapa kamera untuk rumah kontrakan?", answer: "Paket 2 kamera sering cukup: satu melihat deret pintu, satu melihat parkir motor." },
    { question: "Apakah Cikupa dan Pasar Kemis dilayani?", answer: "Ya, dengan harga paket yang sama dan survei gratis." },
  ],
  closing: {
    title: "Hubungi kantor kami",
    text: "Butuh jasa pasang CCTV Tangerang? Kirim alamat dan foto lokasi lewat WhatsApp. Kantor kami buka 24 jam.",
  },
};

export const TANGERANG_SELATAN: AreaCity = {
  id: "tangerang-selatan",
  pageKey: "areaTangerangSelatan",
  name: "Tangerang Selatan",
  areaServed: ["Kota Tangerang Selatan"],
  headingAccent: "Cluster, Klinik, dan Kafe",
  intro: [
    `Pasang CCTV di Tangerang Selatan ${loewix(4)} untuk 4 kamera dan ${loewix(6)} untuk 6 kamera dengan seri Loewix 2MP. Harga sudah termasuk pemasangan.`,
    "Di cluster seperti BSD dan Bintaro, tampilan rumah ikut dipertimbangkan: kabel sebaiknya tidak terlihat dan muka rumah tidak berubah. Bahas ini sebelum hari pemasangan.",
  ],
  sections: [
    {
      id: "cluster",
      title: "Aturan cluster yang perlu dicek",
      blocks: [
        "Mintalah tata tertib dari pengelola sebelum survei. Isinya berbeda di tiap cluster, dan teknisi tidak bisa menebaknya.",
        { type: "list", items: [
          "Apakah kamera boleh terlihat dari jalan, dan apakah warnanya diatur.",
          "Hari dan jam kerja tukang. Sebagian cluster tidak mengizinkan pengeboran di akhir pekan.",
          "Cara mendaftarkan teknisi dan kendaraannya di pos keamanan.",
          "Larangan mengarahkan kamera ke rumah tetangga atau ke taman bersama.",
        ] },
        "Cluster yang sudah punya CCTV di gerbang tidak menggantikan kamera rumah. Kamera gerbang mencatat kendaraan yang masuk, tetapi tidak melihat pintu belakang Anda.",
      ],
    },
    {
      id: "kabel-rapi",
      title: "Menyembunyikan kabel di rumah yang sudah jadi",
      blocks: [
        "Kabel paling mudah disembunyikan lewat plafon. Teknisi mencari lubang periksa, biasanya di kamar mandi atau dekat tangga, lalu menarik kabel dari sana. Untuk lantai bawah rumah dua lantai, kabel bisa turun lewat sudut lemari atau di belakang panel TV.",
        {
          type: "figure", file: "monitor-cctv-carport-dan-ruang-dalam-rumah.webp", width: 960, height: 272,
          alt: "Monitor CCTV menampilkan dapur, carport, ruang kerja, dan lorong rumah",
          caption: "Carport dan ruang dalam tampil di satu layar. Contoh pekerjaan kami di Jabodetabek, bukan foto khusus Tangerang Selatan. Orang diburamkan.",
        },
        "Kalau plafonnya tertutup rapat, pilihannya adalah kabel di dalam pelindung berwarna sama dengan dinding. Minta teknisi menunjukkan jalurnya dengan selotip kertas sebelum mengebor, supaya Anda bisa menilai dari ruang tamu.",
      ],
    },
    {
      id: "klinik",
      title: "Klinik, salon, dan kantor dengan ruang tunggu",
      blocks: [
        "Meja depan adalah titik utama. Di sana ada uang, data pelanggan, dan orang yang datang pertama kali. Pasang kamera yang melihat dua sisi meja sekaligus, dari sudut ruang tunggu.",
        {
          type: "figure", file: "rekaman-cctv-lobi-dan-meja-resepsionis.webp", width: 960, height: 428,
          alt: "Rekaman CCTV lobi dengan sofa melengkung dan meja resepsionis",
          caption: "Satu kamera melihat meja resepsionis, sofa, dan pintu ruangan. Contoh sudut kamera, bukan lokasi di Tangerang Selatan. Orang diburamkan.",
        },
        "Jangan memasang kamera di ruang periksa, ruang perawatan, atau ruang ganti. Atur juga supaya layar komputer yang menampilkan data pasien tidak terbaca di rekaman.",
      ],
    },
    {
      id: "kafe",
      title: "Kafe dan tempat kerja bersama",
      blocks: [
        "Jendela kaca besar membuat ruangan terang di siang hari dan gelap di sudut dalam. Letakkan kamera di sisi jendela menghadap ke dalam. Posisi sebaliknya membuat orang hanya terlihat sebagai bayangan.",
        {
          type: "figure", file: "monitor-cctv-kafe-kasir-dan-halaman-parkir.webp", width: 960, height: 397,
          alt: "Monitor CCTV menampilkan halaman parkir, meja kasir, ruang duduk, dan pintu kafe",
          caption: "Beberapa kanal tampak gelap karena menghadap jendela terang. Contoh dari pekerjaan kami, lokasinya tidak kami sebutkan.",
        },
        "Kasir perlu kamera sendiri yang cukup dekat untuk melihat laci uang. Parkir juga, terutama kalau halamannya dipakai bersama toko lain. Kamera dalam dan luar punya tugas berbeda, dan bedanya ada di [[/blog/cctv-indoor-dan-outdoor/|CCTV indoor dan outdoor]].",
      ],
    },
    {
      id: "kantor-rumah",
      title: "Rumah yang juga menjadi kantor",
      blocks: [
        "Pisahkan area kerja dan area keluarga sejak denah titik kamera. Lobi, garasi, dan ruang rapat boleh dilihat staf, sedangkan lantai atas tidak. Kalau DVR Anda mendukung beberapa pengguna, buat akun staf yang hanya membuka kanal kantor.",
        {
          type: "figure", file: "monitor-cctv-kantor-dengan-garasi-dan-lorong.webp", width: 960, height: 401,
          alt: "Monitor CCTV menampilkan lobi, ruang rapat, garasi, lorong, dan halaman kantor pada malam hari",
          caption: "Lobi, ruang kerja, garasi, dan halaman dipantau terpisah. Contoh pekerjaan kami di Jabodetabek.",
        },
        "Acuan awal kami untuk kantor adalah 6 sampai 8 kamera. Survei yang menentukan angka akhirnya, disesuaikan dengan anggaran Anda. Pembagian ruangannya ada di [[/pasang-cctv-kantor/|panduan CCTV kantor]].",
      ],
    },
    {
      id: "harga",
      title: "Tabel harga Tangerang Selatan",
      blocks: [
        { type: "prices", counts: [4, 6, 8] },
        `Tidak ada biaya kunjungan atau transport. Jalur kabel yang memutar demi kerapian bisa melewati jatah paket, dan kelebihannya ${coaxial.priceFormatted} per meter. Tanyakan perkiraannya saat survei.`,
        "Ketiga pilihan di tabel dibayar setelah pekerjaan selesai. Kalau ada masalah dari pemasangan dalam 3 bulan, itu tanggungan kami.",
      ],
    },
    {
      id: "kecamatan",
      title: "Tujuh kecamatan",
      blocks: [
        "Ciputat, Ciputat Timur, Pamulang, Pondok Aren, Serpong, Serpong Utara, dan Setu. Sebagian besar BSD berada di Serpong, sedangkan Bintaro Jaya tersebar di Pondok Aren dan Ciputat Timur.",
        "Halaman khusus tersedia untuk [[/jasa-pasang-cctv-bsd-serpong/|BSD Serpong]], [[/jasa-pasang-cctv-bintaro/|Bintaro]], [[/jasa-pasang-cctv-pamulang/|Pamulang]], dan [[/jasa-pasang-cctv-ciputat/|Ciputat]].",
        "Bintaro sisi Jakarta dibahas di [[/jasa-pasang-cctv-jakarta-selatan/|pasang CCTV di Jakarta Selatan]]. Gading Serpong dan Karawaci ada di [[/jasa-pasang-cctv-tangerang/|pasang CCTV di Tangerang]].",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu jasa kami",
      blocks: [
        "Penghuni apartemen studio yang ingin melihat pintu masuk dari dalam cukup membeli satu kamera WiFi. Pasang di rak, tanpa kabel ke DVR. Untuk koridor dan pengeboran, baca dulu [[/pasang-cctv-apartemen/|CCTV untuk apartemen]].",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal CCTV di Tangerang Selatan",
  faq: [
    { question: "Bisakah kabel CCTV tidak terlihat?", answer: "Bisa di banyak rumah, lewat plafon dan sudut lemari. Kalau plafonnya tertutup, kabel masuk ke pelindung yang warnanya sama dengan dinding." },
    { question: "Apakah perlu izin cluster?", answer: "Cek tata tertibnya. Sebagian cluster mengatur jam pengeboran, tampilan muka rumah, dan pendaftaran teknisi." },
    { question: "Di mana kamera klinik tidak boleh dipasang?", answer: "Di ruang periksa, ruang perawatan, ruang ganti, dan toilet. Pusatkan di meja depan, ruang tunggu, dan pintu." },
    { question: "Apakah BSD dan Pamulang masuk area survei gratis?", answer: "Ya. Ketujuh kecamatan di Tangerang Selatan dilayani tanpa biaya survei." },
  ],
  closing: {
    title: "Minta survei di Tangerang Selatan",
    text: "Untuk jasa pasang CCTV Tangerang Selatan, kirim nama cluster atau alamat, foto muka rumah, dan aturan pengelola kalau ada.",
  },
};
