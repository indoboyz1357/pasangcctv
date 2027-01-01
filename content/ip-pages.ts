// Halaman paket IP camera (NVR dan switch PoE). Tampilannya di components/AreaCityPage.tsx.
// Harga dari IP_SERIES di content/packages.ts.

import type { AreaCity } from "@/content/area-cities";
import { LAN_CABLE, getPackage } from "@/content/packages";

const JABODETABEK = ["Jakarta", "Bogor", "Depok", "Tangerang", "Bekasi"];
const harga = (id: string, count: number) => getPackage(id, count).priceFormatted;

export const LOEWIX_IP_4MP: AreaCity = {
  id: "loewix-ip-4mp",
  pageKey: "loewixIp4mp",
  name: "Loewix IP 4MP",
  areaServed: JABODETABEK,
  headingAccent: "ColorVu dan Rekam Suara, Lengkap dengan NVR",
  place: {
    heading: "IP Camera Loewix 4MP",
    service: "Paket IP Camera Loewix 4MP",
    whatsapp: "Halo, saya ingin tanya paket IP camera Loewix 4MP. Jumlah kamera: , alamat: ",
    parent: {
      name: "Paket CCTV",
      path: "/paket-cctv/",
    },
    seriesId: "loewix-ip-4mp",
  },
  intro: [
    `Paket IP camera Loewix 4MP mulai ${harga("loewix-ip-4mp", 2)} untuk 2 kamera dan ${harga("loewix-ip-4mp", 4)} untuk 4 kamera, sudah terpasang. Isinya kamera, NVR, hard disk, switch PoE, kabel LAN, pemasangan, dan setting ke HP.`,
    "Gambarnya tetap berwarna di malam hari dan suaranya terekam satu arah, seperti seri [[/paket-cctv/loewix-2mp/|Loewix 2MP]]. Bedanya ada pada resolusi dan jalur kabelnya.",
  ],
  sections: [
    {
      id: "beda",
      title: "Apa bedanya dengan paket kabel biasa",
      blocks: [
        {
          type: "figure",
          file: "ilustrasi-ip-camera-switch-poe-dan-nvr.webp",
          width: 1200,
          height: 675,
          alt: "Ilustrasi dua IP camera tersambung kabel LAN ke switch PoE di atas NVR",
          caption: "Ilustrasi susunan IP camera. Switch PoE mengirim listrik dan menerima gambar lewat kabel yang sama.",
        },
        "Paket analog memakai kabel coaxial untuk gambar, ditambah kabel daya, lalu masuk ke DVR. Paket ini memakai satu kabel LAN per kamera. Listrik dan gambarnya lewat kabel yang sama, menuju switch PoE, lalu ke NVR.",
        "Bagi Anda, artinya tidak perlu stopkontak di dekat setiap kamera. Yang harus tetap menyala adalah switch, NVR, dan router. Ketiganya bisa diletakkan di satu tempat.",
      ],
    },
    {
      id: "harga",
      title: "Harga 2 sampai 16 kamera",
      blocks: [
        {
          type: "series",
          id: "loewix-ip-4mp",
        },
        `Jatah kabelnya rata-rata 20 meter per kamera. Kabel LAN tambahan ${LAN_CABLE.priceFormatted} per meter, sudah termasuk ongkos tarik. Paket sampai 8 kamera dibayar setelah terpasang, dan di atasnya ada uang muka 50 persen.`,
      ],
    },
    {
      id: "isi",
      title: "Isi paket yang berubah menurut jumlah kamera",
      blocks: [
        {
          type: "list",
          items: [
            "NVR 8 channel untuk 2 sampai 8 kamera, dan 16 channel untuk 9 sampai 16 kamera.",
            "Hard disk 1TB untuk 2 sampai 5 kamera, 2TB untuk 6 sampai 11, dan 4TB untuk 12 sampai 16.",
            "Switch PoE 8 port sampai 8 kamera, lalu switch PoE 16 port gigabit.",
            "Kabel LAN UTP Cat 6 beserta konektornya.",
            "Kamera dalam dan luar ruangan.",
          ],
        },
        "NVR 8 channel di paket kecil adalah keuntungan yang sering terlewat. Anda bisa mulai dari 2 kamera dan menambah sampai 8 tanpa mengganti perekam maupun switch.",
      ],
    },
    {
      id: "4mp",
      title: "Seberapa besar bedanya 4MP",
      blocks: [
        "4MP punya jumlah piksel hampir dua kali 2MP. Wajah dan barang di tangan orang tetap terbaca ketika gambarnya diperbesar, selama jaraknya masuk akal dan cahayanya cukup.",
        "Rekamannya juga lebih besar, karena itu hard disknya mulai dari 1TB. Kalau Anda merasa gambar 2MP di rumah sekarang sudah jelas, selisih harganya lebih berguna untuk menambah titik.",
      ],
    },
    {
      id: "banding",
      title: "Dibandingkan paket lain di 4 kamera",
      blocks: [
        {
          type: "list",
          items: [
            `Loewix 2MP dengan DVR: ${harga("loewix-2mp", 4)}.`,
            `HiLook 5MP dengan DVR: ${harga("hilook-5mp", 4)}.`,
            `Loewix IP 4MP dengan NVR: ${harga("loewix-ip-4mp", 4)}.`,
          ],
        },
        "HiLook 5MP lebih murah dan pikselnya lebih banyak. Pilih seri IP ini kalau Anda ingin gambar malam berwarna, rekam suara, dan jaringan kabel yang mudah dikembangkan. Kalau ketiganya tidak penting, ambil yang lebih murah.",
        "Perbandingan kedua sistemnya ada di [[/blog/cctv-analog-dan-ip/|CCTV analog dan IP camera]].",
      ],
    },
    {
      id: "cocok",
      title: "Tempat yang cocok",
      blocks: [
        {
          type: "list",
          items: [
            "Rumah atau kantor yang sedang dibangun, sehingga kabel LAN bisa ditanam bersama kabel internet.",
            "Kantor yang sudah punya rak jaringan.",
            "Toko yang butuh suara di kasir dan warna di malam hari.",
            "Bangunan yang jumlah kameranya akan bertambah.",
          ],
        },
        "Satu tarikan kabel LAN sebaiknya tidak lebih dari 100 meter. Untuk gudang panjang atau dua bangunan terpisah, perlu titik penghubung tambahan yang dibahas saat survei.",
      ],
    },
    {
      id: "suara",
      title: "Suara dan cahaya kameranya",
      blocks: [
        "Kamera ini merekam suara satu arah: Anda mendengar, tetapi tidak bisa menjawab. Beri tahu orang di sekitarnya bahwa suara ikut direkam, dan matikan di titik yang tidak memerlukannya.",
        "Warna malam dibantu lampu putih. Jangan menghadapkannya ke jendela kamar tetangga. Pertimbangannya dijelaskan di [[/blog/cctv-malam-hari/|CCTV malam hari]].",
      ],
    },
    {
      id: "lama",
      title: "Kalau sudah punya CCTV analog",
      blocks: [
        "Kabel coaxial dan DVR lama tidak langsung bisa dipakai untuk kamera IP. Beralih ke sistem ini berarti menarik kabel baru. Kalau kabel lama masih sehat, bandingkan dulu dengan [[/upgrade-cctv-lama/|upgrade kamera analognya]].",
      ],
    },
    {
      id: "garansi",
      title: "Garansi",
      blocks: [
        "Garansi unit Loewix 1 tahun dan garansi pemasangan 3 bulan. Foto label NVR, switch, dan kamera saat serah terima, karena ketiganya punya nomor seri sendiri.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu paket ini",
      blocks: [
        "Untuk satu atau dua ruangan yang sudah terjangkau internet, kamera WiFi jauh lebih sederhana. Untuk rumah yang sudah jadi dan tidak ingin banyak pekerjaan kabel, paket analog biasanya sudah memadai.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal Loewix IP 4MP",
  faq: [
    {
      question: "Berapa harga 4 kamera Loewix IP 4MP?",
      answer: `${harga("loewix-ip-4mp", 4)}, sudah termasuk NVR 8 channel, hard disk 1TB, switch PoE 8 port, kabel LAN 80 meter, pemasangan, dan setting ke HP.`,
    },
    {
      question: "Apakah perlu internet?",
      answer: "Tidak untuk merekam. Internet dibutuhkan untuk melihat gambar dari luar lokasi.",
    },
    {
      question: "Apakah setiap kamera butuh stopkontak?",
      answer: "Tidak. Listriknya dikirim lewat kabel LAN dari switch PoE.",
    },
    {
      question: "Berapa lama garansinya?",
      answer: "Garansi unit 1 tahun dan garansi pemasangan 3 bulan.",
    },
  ],
  closing: {
    title: "Tanya paket Loewix IP 4MP",
    text: "Untuk IP camera Loewix 4MP, kirim jumlah titik, foto lokasi, dan rencana letak NVR. Kabel LAN dihitung dari sana.",
  },
};

export const HIKVISION_IP_2MP: AreaCity = {
  id: "hikvision-ip-2mp",
  pageKey: "hikvisionIp2mp",
  name: "Hikvision IP 2MP",
  areaServed: JABODETABEK,
  headingAccent: "Sistem NVR dan PoE untuk Kantor",
  place: {
    heading: "IP Camera Hikvision 2MP",
    service: "Paket IP Camera Hikvision 2MP",
    whatsapp: "Halo, saya ingin tanya paket IP camera Hikvision 2MP. Jumlah kamera: , alamat: ",
    parent: {
      name: "Paket CCTV",
      path: "/paket-cctv/",
    },
    seriesId: "hikvision-ip-2mp",
  },
  intro: [
    `Paket IP camera Hikvision 2MP mulai ${harga("hikvision-ip-2mp", 2)} untuk 2 kamera dan ${harga("hikvision-ip-2mp", 8)} untuk 8 kamera, sudah terpasang. Kamera, NVR, dan switch PoE semuanya dari Hikvision.`,
    "Seri ini kami sarankan untuk kantor dan gedung yang ingin sistemnya masuk ke jaringan, dengan garansi unit 2 tahun.",
  ],
  sections: [
    {
      id: "tipe",
      title: "Tipe yang kami pasang",
      blocks: [
        {
          type: "figure",
          file: "ilustrasi-kamera-kubah-ip-dan-switch-poe.webp",
          width: 1200,
          height: 675,
          alt: "Ilustrasi kamera kubah di samping switch PoE dengan kabel LAN kuning",
          caption: "Ilustrasi kamera kubah dan switch PoE. Tipe perangkat yang sebenarnya ada di daftar berikut.",
        },
        {
          type: "list",
          items: [
            "Kamera dalam ruangan: dome DS-2CD1121G0-I.",
            "Kamera luar ruangan: bullet DS-2CD1021G0-I.",
            "NVR 4 channel DS-7104NI-Q1/M untuk 2 sampai 4 kamera.",
            "NVR 8 channel DS-7108NI-Q1/M untuk 5 sampai 8 kamera.",
            "NVR 16 channel DS-7616NI-Q2 untuk 9 sampai 16 kamera.",
            "Switch PoE Hikvision 4, 8, atau 16 port, mengikuti jumlah kamera.",
          ],
        },
        "Tipe ini kami tulis supaya Anda bisa mencocokkannya dengan label di kotak. Kalau ada tipe yang diganti, minta penjelasannya tertulis sebelum dipasang.",
      ],
    },
    {
      id: "harga",
      title: "Harga 2 sampai 16 kamera",
      blocks: [
        {
          type: "series",
          id: "hikvision-ip-2mp",
        },
        `Jatah kabelnya rata-rata 20 meter per kamera. Kabel LAN tambahan ${LAN_CABLE.priceFormatted} per meter, sudah termasuk ongkos tarik. Paket sampai 8 kamera dibayar setelah terpasang, dan di atasnya ada uang muka 50 persen.`,
      ],
    },
    {
      id: "lompat",
      title: "Perhatikan lompatan harganya",
      blocks: [
        `Dari 4 ke 5 kamera, harganya naik dari ${harga("hikvision-ip-2mp", 4)} menjadi ${harga("hikvision-ip-2mp", 5)}, karena NVR dan switch-nya ikut naik ke 8 channel. Hal yang sama terjadi dari 8 ke 9 kamera: ${harga("hikvision-ip-2mp", 8)} menjadi ${harga("hikvision-ip-2mp", 9)}.`,
        "NVR 4 channel tidak menyisakan tempat setelah 4 kamera terpasang. Kalau Anda yakin akan menambah kamera, mulai dari 5 titik lebih hemat daripada mengganti perekam tahun depan.",
      ],
    },
    {
      id: "poe",
      title: "Satu kabel untuk listrik dan gambar",
      blocks: [
        "Setiap kamera tersambung dengan satu kabel LAN ke switch PoE. Tidak ada adaptor di plafon dan tidak ada stopkontak di dekat kamera, sehingga sumber gangguannya lebih sedikit.",
        "Pasang UPS di switch dan NVR kalau kantor Anda sering mengalami listrik padam. Karena semua listrik kamera berasal dari switch, satu UPS sudah melindungi seluruh sistem. UPS tidak termasuk dalam paket.",
      ],
    },
    {
      id: "malam",
      title: "Gambar malam dan suara",
      blocks: [
        "Kamera di paket ini memakai inframerah, jadi gambar malamnya hitam putih. Tidak ada rekam suara di daftar isi paketnya. Kalau warna malam dan suara penting, lihat [[/paket-cctv/loewix-ip-4mp/|IP camera Loewix 4MP]], yang punya keduanya dengan harga lebih rendah.",
        "Jarak yang jelas untuk 2MP kira-kira 10 meter. Angka itu perkiraan kami di lapangan.",
      ],
    },
    {
      id: "banding",
      title: "Dibandingkan Hikvision dengan DVR",
      blocks: [
        `Untuk 8 kamera, [[/paket-cctv/hikvision-2mp/|Hikvision 2MP dengan DVR]] ${harga("hikvision-2mp", 8)}, sedangkan versi IP ${harga("hikvision-ip-2mp", 8)}. Resolusinya sama. Selisihnya untuk kabel LAN, switch PoE, dan sistem yang mudah masuk ke jaringan kantor.`,
        "Kalau Anda tidak butuh PoE atau integrasi jaringan, versi DVR memberi gambar setara dengan biaya lebih ringan. Garansi unit keduanya sama, 2 tahun.",
      ],
    },
    {
      id: "kantor",
      title: "Memasangnya di jaringan kantor",
      blocks: [
        {
          type: "figure",
          file: "perekam-dan-monitor-cctv-kantor.webp",
          width: 960,
          height: 540,
          alt: "Alat perekam dan monitor CCTV di ruang kantor",
          caption: "Letakkan NVR di ruang terkunci bersama perangkat jaringan. Contoh dari pekerjaan kami.",
        },
        {
          type: "steps",
          items: [
            "Libatkan orang IT sejak survei.",
            "Pisahkan jaringan kamera dari jaringan tamu.",
            "Tentukan siapa yang memegang akun utama.",
            "Ganti kata sandi bawaan pada hari serah terima.",
            "Simpan denah kamera beserta nomor port switch-nya.",
          ],
        },
        "Daftar nomor port terlihat sepele, tetapi menghemat waktu saat satu kamera mati. Titik kamera untuk ruang kerja ada di [[/pasang-cctv-kantor/|pasang CCTV kantor]].",
      ],
    },
    {
      id: "garansi",
      title: "Garansi dan dokumen",
      blocks: [
        "Garansi unit 2 tahun dan garansi pemasangan 3 bulan. Untuk pengadaan kantor, sebutkan sejak awal kalau Anda membutuhkan penawaran tertulis yang memuat tipe setiap perangkat.",
      ],
    },
    {
      id: "tidak-perlu-jasa",
      title: "Kapan Anda tidak perlu paket ini",
      blocks: [
        "Untuk rumah dengan beberapa titik, seri analog sudah cukup dan lebih murah. Untuk satu ruangan kecil, kamera WiFi bisa dipasang sendiri. Kalau kantor Anda sudah punya NVR Hikvision yang kanalnya masih kosong, tambahkan kameranya saja.",
      ],
    },
  ],
  faqTitle: "Pertanyaan soal Hikvision IP 2MP",
  faq: [
    {
      question: "Berapa harga 4 kamera Hikvision IP 2MP?",
      answer: `${harga("hikvision-ip-2mp", 4)}, sudah termasuk NVR 4 channel, hard disk 1TB, switch PoE 4 port, kabel LAN 80 meter, pemasangan, dan setting ke HP.`,
    },
    {
      question: "Apakah bisa dicampur dengan kamera analog?",
      answer: "NVR di paket ini untuk kamera IP. Kamera analog lama tetap memakai DVR-nya sendiri.",
    },
    {
      question: "Berapa lama garansinya?",
      answer: "Garansi unit 2 tahun dan garansi pemasangan 3 bulan.",
    },
    {
      question: "Bisakah dilihat dari HP?",
      answer: "Bisa, selama NVR tersambung ke internet. Setting ke HP sudah termasuk.",
    },
  ],
  closing: {
    title: "Tanya paket Hikvision IP 2MP",
    text: "Untuk IP camera Hikvision 2MP, kirim denah, jumlah titik, dan letak rak jaringan. Orang IT kantor boleh ikut dalam percakapannya.",
  },
};
