// FAQ — semua jawaban berdasarkan fakta dari references/stats.md
// atau pengetahuan umum CCTV yang akurat.
// Harga diambil dari content/packages.ts, jangan ditulis manual.
// Jangan menambah FAQ tanpa mengecek kebenarannya (lihat references/faq-bank.md dan claims.md).

import { CONTACT } from "@/content/site";
import { getPackage, EXTRA_CABLE, LABOR_ONLY_PER_CAMERA_FORMATTED, LAN_CABLE } from "@/content/packages";

export interface FaqItem {
  question: string;
  answer: string;
}

const loewix4 = getPackage("loewix-2mp", 4).priceFormatted;
const loewix8 = getPackage("loewix-2mp", 8).priceFormatted;
const [coaxial] = EXTRA_CABLE;

export const HOME_FAQ: FaqItem[] = [
  {
    question: "Berapa harga pasang CCTV untuk rumah?",
    answer: `Paket 4 kamera Loewix 2MP ColorVu seharga ${loewix4}, sudah termasuk DVR 4 channel, hard disk 500GB, kabel 80 meter, pemasangan, dan setting ke HP. Untuk titik yang lebih banyak, paket 8 kamera seharga ${loewix8}.`,
  },
  {
    question: "Apakah harga sudah termasuk pemasangan?",
    answer:
      "Ya. Paket kabel sudah termasuk kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP. Kamera WiFi dan 4G dijual per kamera, sudah termasuk kartu memori 64 GB, pemasangan, dan setting ke HP.",
  },
  {
    question: "Apakah survei lokasi gratis?",
    answer:
      "Ya, survei lokasi gratis. Teknisi datang untuk memeriksa denah dan jalur kabel sebelum pemasangan. Untuk satu kamera WiFi atau 4G, survei tidak diperlukan.",
  },
  {
    question: "Bagaimana cara memesan?",
    answer: `Kirim pesan WhatsApp ke ${CONTACT.phone}. Sebutkan jenis tempat, perkiraan jumlah kamera, dan area Anda.`,
  },
  {
    question: "Kamera apa yang digunakan?",
    answer:
      "Paket utama memakai kamera Loewix 2MP ColorVu. Gambarnya tetap berwarna di malam hari. Tersedia juga kamera HiLook dan Hikvision, masing-masing dalam resolusi 2MP dan 5MP. Untuk kamera satuan, kami memakai EZVIZ (WiFi) dan Jaify (4G).",
  },
  {
    question: "Area mana saja yang dilayani?",
    answer:
      "Kami melayani Jabodetabek: Jakarta, Bogor, Depok, Tangerang, dan Bekasi. Kantor kami buka 24 jam.",
  },
  {
    question: "Berapa meter kabel yang termasuk paket Loewix?",
    answer:
      "Paket 2 kamera mendapat 40 meter, paket 4 kamera 80 meter, paket 8 kamera 160 meter, dan paket 16 kamera 320 meter. Daftar lengkap semua paket ada di halaman paket CCTV.",
  },
  {
    question: "Berapa biaya kabel di luar paket?",
    answer: `Kabel yang melebihi jatah paket dikenakan ${coaxial.priceFormatted} per meter untuk kabel coaxial RG59+P. Kabel LAN untuk kamera WiFi yang tidak terjangkau sinyal ${LAN_CABLE.priceFormatted} per meter, sudah termasuk ongkos tarik.`,
  },
  {
    question: "Berapa lama garansi kamera CCTV?",
    answer:
      "Kamera Loewix, EZVIZ, dan Jaify bergaransi 1 tahun. Kamera HiLook dan Hikvision bergaransi 2 tahun.",
  },
  {
    question: "Apakah bisa memilih kamera indoor atau outdoor?",
    answer:
      "Bisa pada paket Loewix. Anda bebas memilih kombinasi kamera indoor dan outdoor sesuai titik yang ingin dipantau.",
  },
];

export const PACKAGE_FAQ: FaqItem[] = [
  {
    question: "Apa yang termasuk dalam paket CCTV?",
    answer:
      "Semua paket sudah termasuk kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP. Paket Loewix juga mencakup kamera 2MP ColorVu (gambar berwarna siang dan malam), rekam suara 1 arah, power supply, dan konektor, dengan kabel sesuai jumlah kamera.",
  },
  {
    question: "Apa perbedaan Loewix, HiLook, dan Hikvision?",
    answer:
      "Loewix berupa kamera 2MP ColorVu dengan rekam suara 1 arah, garansi 1 tahun. HiLook dan Hikvision tersedia dalam 2MP dan 5MP, garansi 2 tahun. HiLook adalah merek di bawah Hikvision. Perbandingan harga ada di tabel halaman ini.",
  },
  {
    question: "Bagaimana cara pembayaran?",
    answer:
      "Untuk paket 2 sampai 8 kamera, pembayaran dilakukan setelah pemasangan selesai. Untuk paket 9 sampai 16 kamera, uang muka 50 persen, sisanya dibayar setelah pemasangan. Aturan yang sama berlaku untuk kamera WiFi dan 4G: sampai 8 kamera dibayar setelah terpasang, di atas itu uang muka 50 persen.",
  },
  {
    question: "Berapa jumlah kamera yang tepat untuk ruko atau kantor?",
    answer:
      "Ruko dua lantai umumnya cukup dengan 4 kamera: satu di depan, satu di kasir, satu di tangga, dan satu di gudang belakang. Kantor tergantung denah, rata-rata 6 sampai 8 kamera untuk ruang kerja, pintu masuk, dan area parkir.",
  },
  {
    question: "Berapa kapasitas DVR dan hard disk di paket Loewix?",
    answer:
      "Paket 2 sampai 4 kamera memakai DVR 4 channel dan hard disk 500GB. Paket 5 kamera memakai DVR 8 channel dan hard disk 500GB. Paket 6 sampai 8 kamera memakai DVR 8 channel dan hard disk 1TB. Paket 9 dan 10 kamera memakai DVR 16 channel dan hard disk 1TB. Paket 11 sampai 16 kamera memakai DVR 16 channel dan hard disk 2TB.",
  },
];

export const HIKVISION_5MP_FAQ: FaqItem[] = [
  {
    question: "Berapa lama garansi unit untuk paket CCTV Hikvision 5MP?",
    answer:
      "Seluruh perangkat kamera dan DVR Hikvision 5MP pada paket ini dilindungi garansi unit selama 2 tahun.",
  },
  {
    question: "Apa keunggulan utama kamera Hikvision 5MP dibanding 2MP?",
    answer:
      "Resolusi 5MP menghasilkan sekitar 2,5 kali jumlah piksel lebih banyak dibanding 2MP Full HD. Rekaman yang diperbesar menyimpan lebih banyak detail, jadi 5MP lebih cocok untuk area parkir luas, gerbang, atau lorong gudang yang panjang.",
  },
  {
    question: "Apakah komposisi kamera indoor dan outdoor bisa disesuaikan?",
    answer:
      "Bisa. Komposisi indoor dome dan outdoor bullet bebas ditentukan saat survei teknisi sesuai denah dan kebutuhan titik kamera, tanpa perbedaan biaya.",
  },
  {
    question: "Komponen apa saja yang sudah termasuk dalam paket Hikvision 5MP?",
    answer:
      "Setiap paket sudah mencakup unit kamera Hikvision 5MP, DVR Hikvision 5MP, hard disk (500GB, 1TB, atau 2TB sesuai jumlah kamera), power supply port, konektor BNC dan DC, supporting device, kabel CCTV, jasa instalasi teknisi, dan konfigurasi aplikasi pemantauan di HP.",
  },
  {
    question: "Bagaimana sistem pembayaran untuk paket Hikvision 5MP?",
    answer:
      "Untuk paket 2 sampai 8 kamera, pembayaran dilakukan setelah instalasi selesai dan sistem aktif di HP. Untuk paket 9 sampai 16 kamera, berlaku uang muka 50 persen dan pelunasan setelah pemasangan tuntas.",
  },
];

export const ABOUT_FAQ: FaqItem[] = [
  {
    question: "Sejak kapan PasangCCTV memasang CCTV?",
    answer:
      "Tim kami memasang CCTV sejak 2020, mulai dari rumah dan ruko sampai proyek skala lingkungan RW.",
  },
  {
    question: "Wilayah mana yang dilayani?",
    answer:
      "Seluruh Jabodetabek: Jakarta, Bogor, Depok, Tangerang, dan Bekasi.",
  },
  {
    question: "Jenis tempat apa saja yang pernah dipasang?",
    answer:
      "Rumah, ruko, kantor, gudang, hotel, instansi pemerintah, dan pabrik. Kami juga pernah mengerjakan pemasangan dengan kabel fiber optik point to point dan kamera thermal PTZ.",
  },
  {
    question: "Apakah teknisi mengajarkan cara melihat rekaman?",
    answer:
      "Ya. Pada serah terima, teknisi mengatur pemantauan dari HP dan mengajarkan cara melihat playback atau rekaman.",
  },
];

export const CONTACT_FAQ: FaqItem[] = [
  {
    question: "Apakah survei lokasi ke rumah atau kantor benar-benar gratis?",
    answer:
      "Ya, survei lokasi gratis tanpa biaya untuk seluruh wilayah Jabodetabek. Teknisi kami datang langsung ke lokasi untuk mengukur kebutuhan kabel dan mengecek potensi titik buta (blind spot).",
  },
  {
    question: "Bagaimana cara cepat memesan jadwal survei teknisi?",
    answer:
      `Hubungi kontak pasang CCTV kami via WhatsApp di ${CONTACT.phone}. Sebutkan jenis tempat (rumah, ruko, kantor, atau gudang), perkiraan jumlah titik kamera, dan alamat lengkap Anda.`,
  },
  {
    question: "Apakah kantor atau layanan konsultasi buka setiap hari?",
    answer:
      "Kantor kami di Paninggilan, Ciledug, Kota Tangerang buka 24 jam setiap hari, sehingga Anda dapat menghubungi kami kapan saja untuk konsultasi maupun penjadwalan survei.",
  },
  {
    question: "Apakah wajib jadi memesan paket setelah disurvei?",
    answer:
      "Tidak wajib. Survei lokasi kami sediakan untuk memberikan masukan denah dan rincian kebutuhan teknis yang transparan tanpa ikatan pemesanan.",
  },
  {
    question: "Bagaimana sistem pembayaran setelah pemasangan?",
    answer:
      "Untuk paket 2 sampai 8 kamera, pembayaran dilakukan setelah seluruh unit terpasang dan aplikasi pemantau aktif di HP. Untuk paket 9 sampai 16 kamera, berlaku uang muka 50 persen dan pelunasan setelah pekerjaan selesai.",
  },
];

export const AREA_FAQ: FaqItem[] = [
  {
    question: "Apakah ada biaya transport survei untuk lokasi seperti Bogor atau Cikarang?",
    answer:
      "Tidak ada. Survei lokasi gratis tanpa biaya transport tambahan untuk seluruh area Jabodetabek, mulai dari perumahan di Bogor hingga kawasan industri Cikarang.",
  },
  {
    question: "Bagaimana menentukan jadwal kunjungan teknisi?",
    answer:
      `Waktu kunjungan disepakati bersama melalui WhatsApp di ${CONTACT.phone}. Sebutkan lokasi dan waktu yang Anda inginkan, lalu kami cocokkan dengan jadwal teknisi.`,
  },
  {
    question: "Bagaimana jika jalur kabel di rumah melebihi kuota bawaan paket?",
    answer:
      "Setiap paket sudah menyertakan jatah kabel coaxial yang cukup. Jika denah bangunan memanjang dan membutuhkan kabel tambahan, kelebihannya dihitung Rp6.000 per meter untuk kabel coaxial RG59+P.",
  },
  {
    question: "Apakah teknisi melayani survei dan pasang di akhir pekan?",
    answer:
      "Ya. Kantor kami di Ciledug, Tangerang beroperasi 24 jam dan teknisi kami melayani pemasangan setiap hari, termasuk hari Sabtu dan Minggu.",
  },
  {
    question: "Kapan pembayaran paket pasang CCTV dilakukan?",
    answer:
      "Untuk paket 2 sampai 8 kamera, pembayaran baru dilakukan setelah seluruh kamera terpasang dan pemantauan di HP aktif. Untuk paket 9 sampai 16 kamera, berlaku uang muka 50 persen dan pelunasan setelah serah terima.",
  },
];

export const LOEWIX_FAQ: FaqItem[] = [
  {
    question: "Apa keunggulan utama kamera Loewix 2MP ColorVu?",
    answer:
      "Keunggulan utamanya adalah gambar video tetap berwarna di malam hari (ColorVu) dan memiliki mikrofon bawaan untuk merekam suara 1 arah di sekitar titik kamera.",
  },
  {
    question: "Apakah bisa bebas memilih kombinasi kamera indoor dan outdoor?",
    answer:
      "Bisa. Pada paket Loewix, Anda bebas menentukan berapa unit kamera indoor dome untuk ruangan dalam dan berapa kamera outdoor bullet tahan cuaca untuk halaman luar tanpa perbedaan biaya.",
  },
  {
    question: "Berapa kapasitas DVR dan hard disk pada paket Loewix 2MP?",
    answer:
      "Paket 2 sampai 4 kamera memakai DVR 4 channel dan hard disk 500GB. Paket 5 kamera memakai DVR 8 channel dan HDD 500GB. Paket 6 sampai 8 kamera memakai DVR 8 channel dan HDD 1TB. Paket 9 dan 10 kamera memakai DVR 16 channel dan HDD 1TB. Paket 11 sampai 16 kamera memakai DVR 16 channel dan HDD 2TB.",
  },
  {
    question: "Apakah sudah termasuk konektor dan power supply central?",
    answer:
      "Ya. Semua paket Loewix 2MP sudah lengkap termasuk power supply central 4, 8, atau 16 port, konektor BNC dan DC, kabel coaxial RG59+P, jasa pemasangan, dan setting pemantauan ke HP.",
  },
  {
    question: "Berapa lama garansi untuk paket CCTV Loewix 2MP?",
    answer:
      "Kamera Loewix pada paket ini bergaransi unit selama 1 tahun.",
  },
];

export const HILOOK_2MP_FAQ: FaqItem[] = [
  {
    question: "Berapa lama garansi unit untuk kamera dan DVR HiLook 2MP?",
    answer:
      "Paket CCTV HiLook 2MP memiliki masa garansi unit selama 2 tahun untuk perangkat kamera dan DVR HiLook.",
  },
  {
    question: "Apa keunggulan kamera HiLook dibanding merek lain?",
    answer:
      "HiLook adalah merek di bawah Hikvision. Garansi unitnya 2 tahun, sama dengan Hikvision, dengan harga paket yang lebih rendah.",
  },
  {
    question: "Apakah komposisi kamera indoor dan outdoor bebas disesuaikan?",
    answer:
      "Bisa. Komposisi kamera indoor dome untuk ruangan dalam dan outdoor bullet untuk area luar bebas Anda tentukan saat survei teknisi tanpa perubahan harga.",
  },
  {
    question: "Komponen apa saja yang sudah termasuk dalam paket HiLook 2MP?",
    answer:
      "Seluruh paket sudah mencakup unit kamera HiLook 2MP, DVR HiLook, hard disk (500GB, 1TB, atau 2TB), power supply port, konektor BNC dan DC, supporting device, kabel CCTV, jasa instalasi teknisi, dan setting aplikasi HP.",
  },
  {
    question: "Bagaimana sistem pembayaran untuk paket pasang HiLook 2MP?",
    answer:
      "Untuk paket 2 sampai 8 kamera, pembayaran dilakukan setelah instalasi selesai dan sistem aktif di HP. Untuk paket 9 sampai 16 kamera, berlaku uang muka 50 persen dan pelunasan setelah pemasangan tuntas.",
  },
];

export const HILOOK_5MP_FAQ: FaqItem[] = [
  {
    question: "Berapa lama garansi unit untuk paket CCTV HiLook 5MP?",
    answer:
      "Seluruh perangkat kamera dan DVR HiLook 5MP pada paket ini dilindungi garansi unit selama 2 tahun.",
  },
  {
    question: "Apa perbedaan utama kamera HiLook 5MP dibanding 2MP?",
    answer:
      "Resolusi 5MP atau 3K (2960×1665 piksel) menghasilkan sekitar 2,5 kali jumlah piksel lebih banyak dibanding 2MP Full HD. Rekaman yang diperbesar menyimpan lebih banyak detail, sehingga paket ini cocok untuk area parkir luas, halaman usaha, atau gudang.",
  },
  {
    question: "Apakah komposisi kamera indoor dan outdoor bisa disesuaikan?",
    answer:
      "Bisa. Komposisi indoor dome dan outdoor bullet bebas ditentukan saat survei teknisi sesuai denah dan kebutuhan titik kamera, tanpa perbedaan biaya.",
  },
  {
    question: "Komponen apa saja yang sudah termasuk dalam paket HiLook 5MP?",
    answer:
      "Setiap paket sudah mencakup unit kamera HiLook 5MP, DVR HiLook 5MP, hard disk (500GB, 1TB, atau 2TB sesuai jumlah kamera), power supply port, konektor BNC dan DC, supporting device, kabel CCTV, jasa instalasi teknisi, dan konfigurasi aplikasi pemantauan di HP.",
  },
  {
    question: "Bagaimana sistem pembayaran untuk paket HiLook 5MP?",
    answer:
      "Untuk paket 2 sampai 8 kamera, pembayaran dilakukan setelah instalasi selesai dan sistem aktif di HP. Untuk paket 9 sampai 16 kamera, berlaku uang muka 50 persen dan pelunasan setelah pemasangan tuntas.",
  },
];

export const HIKVISION_2MP_FAQ: FaqItem[] = [
  {
    question: "Berapa lama masa garansi untuk paket CCTV Hikvision 2MP?",
    answer:
      "Perangkat kamera dan DVR Hikvision pada paket ini dilindungi garansi unit selama 2 tahun.",
  },
  {
    question: "Mengapa memilih brand Hikvision dibanding merek kamera lainnya?",
    answer:
      "Pilih Hikvision kalau Anda memang menginginkan merek ini, misalnya karena sudah memakainya di tempat lain. Kalau harga lebih penting, HiLook punya garansi unit yang sama, yaitu 2 tahun.",
  },
  {
    question: "Apakah paket Hikvision 2MP ini sudah termasuk hard disk dan pemasangan?",
    answer:
      "Ya. Seluruh harga sudah termasuk unit kamera indoor dan outdoor Hikvision 2MP, DVR Hikvision, hard disk pengawasan, power supply port, konektor BNC dan DC, supporting device, kabel CCTV, jasa instalasi, dan setting ke HP.",
  },
  {
    question: "Bagaimana jika denah bangunan saya membutuhkan kabel melebihi jatah paket?",
    answer:
      "Setiap paket sudah dibekali kuota kabel coaxial yang cukup. Jika terdapat kebutuhan kabel tambahan di lapangan, biayanya dihitung Rp6.000 per meter untuk kabel coaxial RG59+P.",
  },
  {
    question: "Kapan pembayaran paket pasang Hikvision 2MP dilakukan?",
    answer:
      "Untuk paket 2 sampai 8 kamera, Anda membayar setelah seluruh kamera terpasang rapi dan sistem aktif di smartphone. Untuk paket 9 sampai 16 kamera, berlaku uang muka 50 persen dan pelunasan diselesaikan setelah serah terima.",
  },
];


// FAQ halaman /harga-pasang-cctv/ (brief disetujui pemilik 2026-12-20).
// Tarif jasa pasang saja diambil dari content/packages.ts (LABOR_ONLY_PER_CAMERA).
const loewix2 = getPackage("loewix-2mp", 2).priceFormatted;

export const PRICE_PAGE_FAQ: FaqItem[] = [
  {
    question: "Apakah harga paket sudah termasuk pemasangan?",
    answer:
      "Ya. Semua harga paket di halaman ini sudah termasuk kamera, DVR, hard disk, power supply, konektor, kabel, pemasangan, dan setting ke HP.",
  },
  {
    question: "Berapa biaya pasang CCTV per titik?",
    answer: `Kalau perangkat sudah Anda punya, ongkos pemasangan ${LABOR_ONLY_PER_CAMERA_FORMATTED} per kamera. Bahan seperti kabel, konektor, dan power supply dihitung terpisah. Kalau perangkat belum ada, paket terpasang mulai ${loewix2} untuk 2 kamera Loewix 2MP.`,
  },
  {
    question: "Berapa biaya kabel di luar paket?",
    answer: `Setiap paket mendapat jatah kabel 20 meter per kamera. Kabel yang melebihi jatah dikenakan ${coaxial.priceFormatted} per meter untuk kabel coaxial RG59+P.`,
  },
  {
    question: "Apakah survei lokasi gratis?",
    answer:
      "Ya, survei lokasi gratis di wilayah Jabodetabek. Teknisi datang untuk memeriksa denah dan jalur kabel sebelum pemasangan.",
  },
  {
    question: "Bagaimana cara pembayaran?",
    answer:
      "Paket 2 sampai 8 kamera dibayar setelah pemasangan selesai. Paket 9 sampai 16 kamera memakai uang muka 50 persen, sisanya dibayar setelah pemasangan.",
  },
  {
    question: "Berapa lama garansinya?",
    answer:
      "Kamera Loewix bergaransi 1 tahun. Kamera HiLook dan Hikvision bergaransi 2 tahun. Pemasangan oleh tim kami bergaransi 3 bulan, termasuk untuk jasa pasang saja.",
  },
  {
    question: "Apakah CCTV bisa dipantau dari HP?",
    answer:
      "Bisa. Setting ke HP sudah termasuk dalam semua paket, dan teknisi mengajari cara melihat rekaman dari HP setelah pemasangan.",
  },
];

// FAQ halaman /harga-pasang-cctv-2-kamera/ (brief disetujui pemilik 2026-12-20).
const loewix2Pkg = getPackage("loewix-2mp", 2);
const loewix4Pkg = getPackage("loewix-2mp", 4);

export const TWO_CAMERA_FAQ: FaqItem[] = [
  {
    question: "Apakah paket 2 kamera sudah termasuk pemasangan?",
    answer: `Ya. Paket 2 kamera sudah termasuk kamera, DVR ${loewix2Pkg.dvr}, hard disk ${loewix2Pkg.hdd}, kabel ${loewix2Pkg.cable}, power supply, konektor, pemasangan, dan setting ke HP.`,
  },
  {
    question: "Apakah 2 kamera cukup untuk rumah?",
    answer:
      "Untuk kios, rumah kontrakan, dan rumah biasa, 2 kamera umumnya cukup. Rumah satu lantai biasanya butuh 2 sampai 4 kamera. Paket 2 kamera sering dinaikkan menjadi 4 kamera setelah survei, supaya tidak ada area yang tidak terjangkau kamera.",
  },
  {
    question: "Di mana 2 kamera biasanya dipasang?",
    answer:
      "Yang biasa kami sarankan: satu kamera di pintu depan dan satu di dalam ruangan.",
  },
  {
    question: "Berapa selisih harga paket 2 kamera dan 4 kamera?",
    answer: `Untuk Loewix 2MP, paket 2 kamera ${loewix2Pkg.priceFormatted} dan paket 4 kamera ${loewix4Pkg.priceFormatted}. Selisih untuk merek lain ada di tabel halaman ini.`,
  },
  {
    question: "Bagaimana cara bayar paket 2 kamera?",
    answer:
      "Paket 2 kamera dibayar setelah pemasangan selesai. Aturan ini berlaku untuk paket 2 sampai 8 kamera.",
  },
  {
    question: "Berapa lama garansi paket 2 kamera?",
    answer:
      "Kamera Loewix bergaransi 1 tahun. Kamera HiLook dan Hikvision bergaransi 2 tahun. Pemasangan oleh tim kami bergaransi 3 bulan.",
  },
];

export const FOUR_CAMERA_FAQ: FaqItem[] = [
  {
    question: "Apa yang termasuk dalam paket CCTV?",
    answer: "Harga paket 4 kamera sudah termasuk kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP.",
  },
  {
    question: "Apa perbedaan Loewix, HiLook, dan Hikvision?",
    answer: "Garansi unit Loewix 1 tahun, sedangkan HiLook dan Hikvision 2 tahun. Loewix tersedia dalam 2MP ColorVu dengan rekam suara, HiLook dan Hikvision dalam 2MP dan 5MP.",
  },
  {
    question: "Bagaimana cara pembayaran?",
    answer: "Paket 4 kamera dibayar setelah pemasangan. Aturan ini berlaku untuk paket 2 sampai 8 kamera dari semua merek.",
  },
  {
    question: "Berapa biaya kabel di luar paket?",
    answer: `Kabel coaxial RG59+P di luar jatah paket dikenakan ${coaxial.priceFormatted} per meter. Untuk paket Loewix 4 kamera, jatah kabelnya ${getPackage("loewix-2mp", 4).cable}.`,
  },
  {
    question: "Berapa lama garansi kamera CCTV?",
    answer: "Garansi unit 1 tahun untuk Loewix dan 2 tahun untuk HiLook serta Hikvision. Pemasangan oleh tim kami bergaransi 3 bulan.",
  },
];

export const EIGHT_CAMERA_FAQ: FaqItem[] = [
  {
    question: "Apa yang termasuk dalam paket CCTV?",
    answer: "Harga paket sudah termasuk kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP.",
  },
  {
    question: "Bagaimana cara pembayaran?",
    answer: "Paket 8 kamera dibayar setelah pemasangan. Ketentuan ini berlaku untuk Loewix, HiLook, dan Hikvision.",
  },
  {
    question: "Berapa biaya kabel di luar paket?",
    answer: `Kabel coaxial RG59+P di luar jatah paket dikenakan ${coaxial.priceFormatted} per meter. Untuk paket Loewix 8 kamera, jatah kabelnya ${getPackage("loewix-2mp", 8).cable}.`,
  },
  {
    question: "Berapa lama garansi kamera CCTV?",
    answer: "Garansi unit Loewix 1 tahun, sedangkan HiLook dan Hikvision 2 tahun. Pemasangan oleh tim kami bergaransi 3 bulan.",
  },
  {
    question: "Berapa jumlah kamera yang tepat untuk ruko atau kantor?",
    answer: "Acuan kami untuk ruko dua lantai adalah 4 kamera, sedangkan kantor 6 sampai 8 kamera. Jumlah yang tepat bisa dibahas saat survei lokasi.",
  },
];

export const SIXTEEN_CAMERA_FAQ: FaqItem[] = [
  {
    question: "Apa yang termasuk dalam paket CCTV?",
    answer: "Harga paket sudah termasuk kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP. Ini berlaku untuk kelima seri di tabel.",
  },
  {
    question: "Bagaimana cara pembayaran?",
    answer: "Paket 16 kamera memakai uang muka 50 persen. Sisanya dibayar setelah pemasangan. Ketentuan ini berlaku untuk Loewix, HiLook, dan Hikvision.",
  },
  {
    question: "Berapa biaya kabel di luar paket?",
    answer: `Kabel coaxial RG59+P di luar jatah paket dikenakan ${coaxial.priceFormatted} per meter. Untuk paket Loewix 16 kamera, jatah kabelnya ${getPackage("loewix-2mp", 16).cable}.`,
  },
  {
    question: "Apakah survei lokasi gratis?",
    answer: "Ya. Survei lokasi gratis untuk wilayah Jabodetabek, termasuk untuk gudang dan pabrik.",
  },
  {
    question: "Berapa lama garansi kamera CCTV?",
    answer: "Garansi unit Loewix 1 tahun, sedangkan HiLook dan Hikvision 2 tahun. Pemasangan oleh tim kami bergaransi 3 bulan.",
  },
];

export const HOUSE_FAQ: FaqItem[] = [
  {
    question: "Berapa harga pasang CCTV untuk rumah?",
    answer: `Paket 2 kamera Loewix 2MP ${loewix2Pkg.priceFormatted} dan paket 4 kamera ${loewix4Pkg.priceFormatted}. Harga itu sudah termasuk perangkat dan pemasangan. Merek lain ada di tabel halaman ini.`,
  },
  {
    question: "Berapa kamera yang dibutuhkan untuk rumah dua lantai?",
    answer: "Biasanya 4 sampai 8 kamera. Mulai dari pintu depan, carport, dan pintu belakang, lalu tambah area lantai dua yang memang perlu dipantau.",
  },
  {
    question: "Apakah CCTV 2MP cukup untuk rumah?",
    answer: "Cukup untuk kebanyakan rumah. Jarak pandang jernihnya sekitar 10 meter ke depan. Untuk halaman yang lebih panjang, pertimbangkan 5MP.",
  },
  {
    question: "Apakah bisa memilih kamera indoor atau outdoor?",
    answer: "Bisa untuk paket Loewix. Kombinasi kamera indoor dan outdoor bebas ditentukan sesuai titik di rumah Anda.",
  },
  {
    question: "Kapan pembayaran dilakukan?",
    answer: "Paket 2 sampai 8 kamera dibayar setelah pemasangan. Paket di atas itu memakai uang muka 50 persen.",
  },
];

export const SHOPHOUSE_FAQ: FaqItem[] = [
  {
    question: "Berapa kamera yang dibutuhkan untuk ruko dua lantai?",
    answer: "Umumnya 4 kamera: satu di depan, satu di kasir, satu di tangga atau lorong, dan satu di gudang.",
  },
  {
    question: "Berapa harga pasang CCTV untuk ruko?",
    answer: `Paket 4 kamera Loewix 2MP ${loewix4Pkg.priceFormatted}, sudah termasuk perangkat dan pemasangan. Harga merek lain ada di tabel halaman ini.`,
  },
  {
    question: "Apakah kabel di paket cukup untuk ruko?",
    answer: `Untuk ruko dua lantai biasanya cukup, tergantung letak DVR. Kelebihannya dihitung ${coaxial.priceFormatted} per meter.`,
  },
  {
    question: "Apakah CCTV ruko bisa dipantau dari rumah?",
    answer: "Bisa. Setting ke HP sudah termasuk di semua paket. DVR di ruko perlu tersambung ke internet.",
  },
  {
    question: "Kapan pembayaran dilakukan?",
    answer: "Paket 2 sampai 8 kamera dibayar setelah pemasangan. Paket di atas itu memakai uang muka 50 persen.",
  },
];

export const OFFICE_FAQ: FaqItem[] = [
  {
    question: "Berapa kamera yang dibutuhkan untuk kantor?",
    answer: "Acuan kami 6 sampai 8 kamera untuk pintu masuk, ruang kerja, dan parkir. Jumlah akhirnya mengikuti denah dan dibahas saat survei.",
  },
  {
    question: "Berapa harga pasang CCTV untuk kantor?",
    answer: `Paket Loewix 2MP 6 kamera ${getPackage("loewix-2mp", 6).priceFormatted} dan 8 kamera ${getPackage("loewix-2mp", 8).priceFormatted}, sudah termasuk pemasangan. Harga merek lain ada di tabel halaman ini.`,
  },
  {
    question: "Apakah rekaman kantor bisa dibuka dari HP?",
    answer: "Bisa. Setting ke HP sudah termasuk di semua paket, dan teknisi mengajarkan cara membuka rekaman. DVR perlu tersambung ke internet.",
  },
  {
    question: "Bagaimana cara pembayaran untuk kantor?",
    answer: "Paket 2 sampai 8 kamera dibayar setelah pemasangan. Paket 9 sampai 16 kamera memakai uang muka 50 persen, sisanya setelah pemasangan.",
  },
  {
    question: "Bagaimana kalau kantor butuh lebih dari 16 kamera?",
    answer: "Penawarannya ditentukan setelah survei lokasi. Survei gratis untuk wilayah Jabodetabek.",
  },
];

export const WAREHOUSE_FAQ: FaqItem[] = [
  {
    question: "Berapa kamera yang dibutuhkan untuk gudang?",
    answer: "Tergantung hasil survei. Luas yang sama bisa butuh jumlah kamera berbeda, karena susunan rak, sekat, dan pintunya tidak sama.",
  },
  {
    question: "Berapa harga pasang CCTV untuk gudang?",
    answer: `Untuk seri Loewix 2MP, paket 8 kamera ${getPackage("loewix-2mp", 8).priceFormatted} dan paket 16 kamera ${getPackage("loewix-2mp", 16).priceFormatted}, sudah termasuk pemasangan. Kabel di luar jatah paket dihitung per meter.`,
  },
  {
    question: "Apa saja yang diperiksa saat survei gudang?",
    answer: "Ketinggian pemasangan, jarak dan jalur kabel, sumber listrik, titik buta, dan jaringan internet.",
  },
  {
    question: "Bagaimana kalau gudang butuh lebih dari 16 kamera?",
    answer: "Penawarannya ditentukan setelah survei lokasi. Survei gratis untuk wilayah Jabodetabek.",
  },
  {
    question: "Bagaimana cara pembayarannya?",
    answer: "Paket 2 sampai 8 kamera dibayar setelah pemasangan. Paket 9 sampai 16 kamera memakai uang muka 50 persen, sisanya setelah pemasangan.",
  },
];

export const SURVEY_FAQ: FaqItem[] = [
  {
    question: "Apakah wajib memesan setelah disurvei?",
    answer: "Tidak wajib. Anda boleh memakai hasil survei untuk menimbang dulu jumlah kamera dan paketnya.",
  },
  {
    question: "Apakah ada biaya transport untuk lokasi yang jauh?",
    answer: "Tidak ada, selama lokasinya masih di Jabodetabek: Jakarta, Bogor, Depok, Tangerang, dan Bekasi.",
  },
  {
    question: "Apa yang perlu dikirim lewat WhatsApp?",
    answer: "Alamat, jenis bangunan, jumlah lantai, dan area yang ingin dipantau. Foto lokasi atau denah sederhana membantu, tetapi tidak wajib.",
  },
  {
    question: "Apakah penghuni atau pengelola perlu ada di lokasi?",
    answer: "Sebaiknya ada orang yang bisa membuka semua ruangan dan boleh memutuskan letak kamera. Tanpa itu, beberapa titik hanya bisa dikira-kira.",
  },
  {
    question: "Apakah jumlah kamera bisa berubah setelah survei?",
    answer: "Bisa. Paket 2 kamera, misalnya, sering dinaikkan menjadi 4 kamera supaya tidak ada area yang luput. Keputusannya tetap di tangan Anda.",
  },
];

export const CILEDUG_FAQ: FaqItem[] = [
  {
    question: "Di mana kantor PasangCCTV di Ciledug?",
    answer: "Di Mulya IV RT 001/RW018 No. 43A, Paninggilan, Kecamatan Ciledug, Kota Tangerang. Kirim pesan dulu sebelum datang.",
  },
  {
    question: "Berapa harga pasang CCTV di Ciledug?",
    answer: `Paket Loewix 2MP 2 kamera ${getPackage("loewix-2mp", 2).priceFormatted} dan 4 kamera ${getPackage("loewix-2mp", 4).priceFormatted}, sudah termasuk pemasangan. Harganya sama di seluruh Jabodetabek.`,
  },
  {
    question: "Apakah survei di Ciledug berbayar?",
    answer: "Tidak. Survei lokasi gratis, tanpa biaya transport, dan Anda tidak wajib memesan setelahnya.",
  },
  {
    question: "Apakah melayani servis CCTV di Ciledug?",
    answer: "Ya. Selain pemasangan baru, kami melayani servis, tambah kamera, dan pindah kamera.",
  },
];

export const SERVICE_FAQ: FaqItem[] = [
  {
    question: "Berapa biaya servis CCTV?",
    answer: "Tergantung kerusakan dan barang yang diganti. Kirim foto layar dan label DVR lewat WhatsApp, lalu tanyakan biaya kunjungannya sebelum teknisi berangkat.",
  },
  {
    question: "Kenapa satu kamera CCTV tiba-tiba mati?",
    answer: "Umumnya karena masalah daya, konektor, atau kabel di kamera itu. Periksa adaptor dan konektornya dulu sebelum menyimpulkan kameranya rusak.",
  },
  {
    question: "Apakah rekaman hilang saat DVR diservis?",
    answer: "Rekaman bisa hilang kalau hard disk diformat atau diganti. Salin dulu rekaman yang penting ke flashdisk sebelum perbaikan.",
  },
  {
    question: "Wilayah mana yang dilayani untuk servis?",
    answer: "Jabodetabek: Jakarta, Bogor, Depok, Tangerang, dan Bekasi.",
  },
];

export const ADD_CAMERA_FAQ: FaqItem[] = [
  {
    question: "Apakah menambah kamera harus ganti DVR?",
    answer: "Tidak, kalau DVR masih punya kanal kosong dan mendukung kamera barunya. DVR baru diperlukan kalau semua kanalnya sudah terpakai.",
  },
  {
    question: "Bolehkah kamera beda merek di satu DVR?",
    answer: "Bisa, kalau format sinyal dan resolusinya didukung DVR. Periksa tipe keduanya sebelum membeli.",
  },
  {
    question: "Berapa ongkos pasang satu kamera tambahan?",
    answer: `${LABOR_ONLY_PER_CAMERA_FORMATTED} per kamera kalau perangkatnya sudah Anda punya. Kabel, konektor, dan bahan lain dihitung terpisah.`,
  },
  {
    question: "Apakah rekaman lama terhapus saat kamera ditambah?",
    answer: "Tidak, selama hard disk tidak diganti atau diformat. Ruang simpannya akan lebih cepat penuh karena kameranya bertambah.",
  },
];

export const MOVE_CAMERA_FAQ: FaqItem[] = [
  {
    question: "Apakah CCTV lama bisa dipasang di rumah baru?",
    answer: "Bisa, selama kamera dan DVR masih berfungsi. Kabelnya sering perlu ditarik baru karena denah rumahnya berbeda.",
  },
  {
    question: "Berapa biaya memindahkan kamera CCTV?",
    answer: "Tergantung jumlah kamera, panjang kabel, dan pembongkaran di tempat lama. Kirim keterangannya lewat WhatsApp untuk mendapat penawaran.",
  },
  {
    question: "Apakah rekaman ikut pindah?",
    answer: "Ya, rekaman tersimpan di hard disk DVR. Tetap salin bagian yang penting sebelum perangkat dibawa.",
  },
  {
    question: "Bisakah hanya menggeser satu kamera?",
    answer: "Bisa. Sebutkan letak lama, letak baru, dan perkiraan jaraknya supaya kebutuhan kabelnya bisa dihitung.",
  },
];
