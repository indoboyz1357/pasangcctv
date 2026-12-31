// Metadata SEO per halaman — satu sumber untuk title, description, canonical, Open Graph, dan sitemap.
// Angka harga diambil dari content/packages.ts, jangan ditulis manual di sini.

import type { Metadata } from "next";
import { SITE } from "@/content/site";
import type { AreaSlug } from "@/content/areas";
import { MIN_PRICE_FORMATTED, seriesMinPriceFormatted, getPackage } from "@/content/packages";

// Paket 2 kamera termurah, dipakai di meta description /harga-pasang-cctv-2-kamera/.
const LOEWIX_2 = getPackage("loewix-2mp", 2);
const LOEWIX_4 = getPackage("loewix-2mp", 4);
const LOEWIX_6 = getPackage("loewix-2mp", 6);
const LOEWIX_8 = getPackage("loewix-2mp", 8);
const LOEWIX_16 = getPackage("loewix-2mp", 16);

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  ogImage: string;
  ogAlt: string;
  // Tanggal ubah terakhir (YYYY-MM-DD). Perbarui hanya saat isi halaman berubah.
  lastModified: string;
  // Isi hanya untuk halaman lokal (/jasa-pasang-cctv-[lokasi]/). Halaman otomatis tampil
  // di kartu wilayah yang sesuai di /area/.
  localArea?: { name: string; region: AreaSlug };
}

export const PAGES = {
  home: {
    path: "/",
    title: `Jasa Pasang CCTV Jabodetabek Mulai ${MIN_PRICE_FORMATTED} | ${SITE.name}`,
    description: `Jasa pasang CCTV Jabodetabek untuk rumah, ruko, kantor, dan gudang. Paket 2 sampai 16 kamera mulai ${MIN_PRICE_FORMATTED}, sudah termasuk pasang. Tanya via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    lastModified: "2026-12-31",
  },
  paket: {
    path: "/paket-cctv/",
    title: `Harga Paket CCTV 2 sampai 16 Kamera Terpasang | ${SITE.name}`,
    description:
      "Daftar harga paket CCTV 2 sampai 16 kamera: Loewix, HiLook, Hikvision. Sudah termasuk DVR, hard disk, kabel, dan pasang. Tanya paket via WhatsApp.",
    ogImage: "/og/paket.png",
    ogAlt: "PasangCCTV, daftar harga paket CCTV terpasang",
    lastModified: "2026-12-30",
  },
  tentang: {
    path: "/tentang/",
    title: `Tentang Kami: Tim Pasang CCTV untuk Jabodetabek | ${SITE.name}`,
    description:
      "Kenali tim pasang CCTV kami: bekerja sejak 2020 untuk rumah, ruko, hotel, instansi, dan pabrik di Jabodetabek. Survei gratis, hubungi kami lewat WhatsApp.",
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, tim pasang CCTV untuk Jabodetabek",
    lastModified: "2026-10-31",
  },
  area: {
    path: "/area/",
    title: `Area Pasang CCTV Jabodetabek: Survei Gratis | ${SITE.name}`,
    description:
      "Cakupan area pasang CCTV dan survei gratis di Jakarta, Bogor, Depok, Tangerang, dan Bekasi. Teknisi datang cek denah dan jalur kabel. Hubungi kami.",
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, cakupan area pasang CCTV dan survei gratis Jabodetabek",
    lastModified: "2026-12-31",
  },
  blog: {
    path: "/blog/",
    title: `Blog CCTV: Panduan Memilih Kamera | ${SITE.name}`,
    description: "Blog CCTV PasangCCTV membahas cara memilih titik pantau, membandingkan isi paket, dan menyiapkan survei. Baca panduan sebelum memilih kamera CCTV.",
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    lastModified: "2026-12-30",
  },
  kontak: {
    path: "/kontak/",
    title: `Kontak Pasang CCTV Jabodetabek: Survei Gratis | ${SITE.name}`,
    description:
      "Hubungi kontak pasang CCTV untuk konsultasi denah dan survei lokasi gratis se-Jabodetabek. Kantor buka 24 jam di Ciledug, Tangerang. Tanya via WhatsApp.",
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, kontak dan layanan survei pasang CCTV Jabodetabek",
    lastModified: "2026-12-31",
  },
  loewix2mp: {
    path: "/paket-cctv/loewix-2mp/",
    title: `Harga Paket CCTV Loewix 2MP ColorVu Audio | ${SITE.name}`,
    description: `Harga paket CCTV Loewix 2MP ColorVu 2 sampai 16 kamera terpasang mulai ${seriesMinPriceFormatted("loewix-2mp")}. Rekam suara, gambar berwarna malam hari, gratis survei. Hubungi kami.`,
    ogImage: "/og/paket.png",
    ogAlt: "PasangCCTV, paket CCTV Loewix 2MP ColorVu Audio terpasang",
    lastModified: "2026-12-30",
  },
  hilook2mp: {
    path: "/paket-cctv/hilook-2mp/",
    title: `Harga Paket CCTV HiLook 2MP Full HD | ${SITE.name}`,
    description: `Harga paket CCTV HiLook 2MP Full HD 2 sampai 16 kamera terpasang mulai ${seriesMinPriceFormatted("hilook-2mp")}. Garansi unit 2 tahun, gratis survei Jabodetabek. Hubungi kami via WA.`,
    ogImage: "/og/paket.png",
    ogAlt: "PasangCCTV, paket CCTV HiLook 2MP Full HD terpasang",
    lastModified: "2026-12-30",
  },
  hikvision2mp: {
    path: "/paket-cctv/hikvision-2mp/",
    title: `Harga Paket CCTV Hikvision 2MP Full HD | ${SITE.name}`,
    description: `Harga paket CCTV Hikvision 2MP Full HD 2 sampai 16 kamera terpasang mulai ${seriesMinPriceFormatted("hikvision-2mp")}. Garansi unit 2 tahun, gratis survei Jabodetabek. Tanya kami via WA.`,
    ogImage: "/og/paket.png",
    ogAlt: "PasangCCTV, paket CCTV Hikvision 2MP Full HD terpasang",
    lastModified: "2026-12-30",
  },
  hilook5mp: {
    path: "/paket-cctv/hilook-5mp/",
    title: `Harga Paket CCTV HiLook 5MP Ultra HD | ${SITE.name}`,
    description: `Harga paket CCTV HiLook 5MP Ultra HD 2 sampai 16 kamera terpasang mulai ${seriesMinPriceFormatted("hilook-5mp")}. Resolusi 3K, garansi 2 tahun, gratis survei Jabodetabek. WA kami.`,
    ogImage: "/og/paket.png",
    ogAlt: "PasangCCTV, paket CCTV HiLook 5MP Ultra HD terpasang",
    lastModified: "2026-12-30",
  },
  hikvision5mp: {
    path: "/paket-cctv/hikvision-5mp/",
    title: `Harga Paket CCTV Hikvision 5MP Ultra HD | ${SITE.name}`,
    description: `Harga paket CCTV Hikvision 5MP Ultra HD 2 sampai 16 kamera terpasang mulai ${seriesMinPriceFormatted("hikvision-5mp")}. Resolusi 3K, garansi 2 tahun, gratis survei Jabodetabek. WA kami.`,
    ogImage: "/og/paket.png",
    ogAlt: "PasangCCTV, paket CCTV Hikvision 5MP Ultra HD terpasang",
    lastModified: "2026-12-30",
  },
  // Tahun di title wajib diganti setiap awal tahun (keputusan pemilik 2026-12-20).
  hargaPasang: {
    path: "/harga-pasang-cctv/",
    title: `Harga Pasang CCTV 2027, Termasuk Alat dan Kabel | ${SITE.name}`,
    description: `Harga pasang CCTV di Jabodetabek mulai ${MIN_PRICE_FORMATTED}, sudah termasuk kamera, DVR, hard disk, kabel, dan pemasangan. Harga 2 sampai 16 kamera, survei gratis.`,
    ogImage: "/og/paket.png",
    ogAlt: "PasangCCTV, harga pasang CCTV 2 sampai 16 kamera",
    lastModified: "2026-12-30",
  },
  // Tahun di title wajib diganti setiap awal tahun.
  hargaPasang2Kamera: {
    path: "/harga-pasang-cctv-2-kamera/",
    title: `Harga Pasang CCTV 2 Kamera 2027, Termasuk Alat | ${SITE.name}`,
    description: `Harga pasang CCTV 2 kamera mulai ${LOEWIX_2.priceFormatted}, sudah termasuk DVR ${LOEWIX_2.dvr}, hard disk ${LOEWIX_2.hdd}, kabel ${LOEWIX_2.cable}, dan pemasangan. Survei gratis Jabodetabek.`,
    ogImage: "/og/paket.png",
    ogAlt: "PasangCCTV, harga pasang CCTV 2 kamera terpasang",
    lastModified: "2026-12-30",
  },
  hargaPasang4Kamera: {
    path: "/harga-pasang-cctv-4-kamera/",
    title: `Harga Pasang CCTV 4 Kamera, Termasuk Alat | ${SITE.name}`,
    description: `Harga pasang CCTV 4 kamera mulai ${LOEWIX_4.priceFormatted}, sudah termasuk alat, kabel, dan pemasangan. Bayar setelah pemasangan. Survei gratis Jabodetabek via WhatsApp.`,
    ogImage: "/og/paket.png",
    ogAlt: "PasangCCTV, harga pasang CCTV 4 kamera terpasang",
    lastModified: "2026-12-30",
  },
  hargaPasang8Kamera: {
    path: "/harga-pasang-cctv-8-kamera/",
    title: `Harga Pasang CCTV 8 Kamera, Termasuk Alat | ${SITE.name}`,
    description: `Harga pasang CCTV 8 kamera mulai ${LOEWIX_8.priceFormatted}, termasuk perangkat, kabel, dan pemasangan. Bayar setelah pemasangan. Minta survei gratis di Jabodetabek.`,
    ogImage: "/og/paket.png",
    ogAlt: "PasangCCTV, harga pasang CCTV 8 kamera terpasang",
    lastModified: "2026-12-30",
  },
  hargaPasang16Kamera: {
    path: "/harga-pasang-cctv-16-kamera/",
    title: `Harga Pasang CCTV 16 Kamera, Termasuk Alat | ${SITE.name}`,
    description: `Harga pasang CCTV 16 kamera mulai ${LOEWIX_16.priceFormatted}, sudah termasuk alat, kabel, dan pemasangan. DP 50 persen. Minta survei gratis di Jabodetabek via WhatsApp.`,
    ogImage: "/og/paket.png",
    ogAlt: "PasangCCTV, harga pasang CCTV 16 kamera terpasang",
    lastModified: "2026-12-30",
  },
  pasangRumah: {
    path: "/pasang-cctv-rumah/",
    title: `Pasang CCTV Rumah: Titik Kamera dan Harga | ${SITE.name}`,
    description: `Pasang CCTV rumah di Jabodetabek mulai ${LOEWIX_2.priceFormatted} untuk 2 kamera, sudah termasuk alat dan pemasangan. Lihat titik kamera dan minta survei gratis via WA.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV rumah di Jabodetabek",
    lastModified: "2026-12-31",
  },
  pasangRuko: {
    path: "/pasang-cctv-ruko/",
    title: `Pasang CCTV Ruko: Titik Kamera dan Harga | ${SITE.name}`,
    description: `Pasang CCTV ruko di Jabodetabek, 4 kamera mulai ${LOEWIX_4.priceFormatted} terpasang. Titik depan, kasir, tangga, dan gudang. Minta survei gratis lewat WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV ruko di Jabodetabek",
    lastModified: "2026-12-30",
  },
  pasangRestoran: {
    path: "/pasang-cctv-restoran-cafe/",
    title: `Pasang CCTV Restoran dan Kafe: Titik dan Harga | ${SITE.name}`,
    description: `Pasang CCTV restoran dan kafe di Jabodetabek, 4 kamera mulai ${LOEWIX_4.priceFormatted} terpasang. Titik kasir, dapur, dan ruang makan. Survei gratis lewat WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV restoran dan kafe",
    lastModified: "2026-12-31",
  },
  pasangPerumahan: {
    path: "/pasang-cctv-perumahan/",
    title: `Pasang CCTV Perumahan dan RW, Survei Gratis | ${SITE.name}`,
    description: "Pasang CCTV perumahan, cluster, dan RW di Jabodetabek. Titik gerbang, portal, dan jalan ditentukan lewat survei gratis. Minta penawaran untuk rapat warga.",
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV perumahan dan lingkungan RW",
    lastModified: "2026-12-31",
  },
  pasangKos: {
    path: "/pasang-cctv-kos-kosan/",
    title: `Pasang CCTV Kos: Gerbang, Parkir, dan Lorong | ${SITE.name}`,
    description: `Pasang CCTV kos di Jabodetabek mulai ${LOEWIX_4.priceFormatted} untuk 4 kamera terpasang. Titik gerbang, parkir, tangga, dan lorong. Minta survei gratis via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV rumah kos",
    lastModified: "2026-12-31",
  },
  pasangSekolah: {
    path: "/pasang-cctv-sekolah/",
    title: `Pasang CCTV Sekolah: Titik, Aturan, dan Harga | ${SITE.name}`,
    description: `Pasang CCTV sekolah di Jabodetabek: titik gerbang, tangga, dan koridor, aturan akses rekaman, serta harga paket 8 sampai 16 kamera. Survei lokasi gratis.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV sekolah",
    lastModified: "2026-12-31",
  },
  pasangPabrik: {
    path: "/pasang-cctv-pabrik/",
    title: `Pasang CCTV Pabrik: Titik, Risiko, dan Harga | ${SITE.name}`,
    description: "Pasang CCTV pabrik di Jabodetabek: area produksi, pintu muat, ruang panas, dan sambungan antargedung. Survei gratis dulu, penawaran menyusul. Tanya kami.",
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV pabrik",
    lastModified: "2026-12-31",
  },
  pasangHotel: {
    path: "/pasang-cctv-hotel/",
    title: `Pasang CCTV Hotel: Titik Kamera dan Harga | ${SITE.name}`,
    description: "Pasang CCTV hotel dan penginapan di Jabodetabek. Titik lobi, koridor, dan pintu belakang tanpa mengganggu privasi tamu. Minta survei lokasi gratis.",
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV hotel dan penginapan",
    lastModified: "2026-12-31",
  },
  pasangToko: {
    path: "/pasang-cctv-toko/",
    title: `Pasang CCTV Toko: Kasir, Rak, dan Harga | ${SITE.name}`,
    description: `Pasang CCTV toko di Jabodetabek mulai ${LOEWIX_4.priceFormatted} untuk 4 kamera terpasang. Titik kasir, rak, pintu, dan stok. Minta survei gratis via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV toko dan minimarket",
    lastModified: "2026-12-31",
  },
  pasangProyek: {
    path: "/pasang-cctv-proyek/",
    title: `Pasang CCTV Proyek: Titik, Listrik, dan Harga | ${SITE.name}`,
    description: `Pasang CCTV proyek di Jabodetabek mulai ${LOEWIX_4.priceFormatted} untuk 4 kamera terpasang. Titik gerbang, material, dan area kerja. Minta survei lokasi gratis.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV proyek bangunan",
    lastModified: "2026-12-31",
  },
  pasangParkiran: {
    path: "/pasang-cctv-parkiran/",
    title: `Pasang CCTV Parkiran: Pelat, Lampu, dan Harga | ${SITE.name}`,
    description: `Pasang CCTV parkiran di Jabodetabek mulai ${LOEWIX_4.priceFormatted} untuk 4 kamera terpasang. Simak beda kamera area dan kamera pelat. Minta survei gratis.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV area parkir",
    lastModified: "2026-12-31",
  },
  pasangSalon: {
    path: "/pasang-cctv-salon/",
    title: `Pasang CCTV Salon: Kasir, Kursi, dan Harga | ${SITE.name}`,
    description: `Pasang CCTV salon dan barbershop di Jabodetabek mulai ${LOEWIX_4.priceFormatted} untuk 4 kamera terpasang. Titik kasir dan kursi, privasi terjaga. Survei gratis.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV salon dan barbershop",
    lastModified: "2026-12-31",
  },
  areaKabupatenTangerang: {
    path: "/jasa-pasang-cctv-kabupaten-tangerang/",
    title: `Jasa Pasang CCTV Kabupaten Tangerang | ${SITE.name}`,
    description: `Jasa pasang CCTV Kabupaten Tangerang untuk rumah, gudang, dan pabrik di 29 kecamatan. Paket mulai ${MIN_PRICE_FORMATTED} terpasang, survei gratis via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV di Kabupaten Tangerang",
    lastModified: "2026-12-31",
    localArea: { name: "Kabupaten Tangerang", region: "tangerang" },
  },
  areaBsdSerpong: {
    path: "/jasa-pasang-cctv-bsd-serpong/",
    title: `Jasa Pasang CCTV BSD Serpong, Survei Gratis | ${SITE.name}`,
    description: `Jasa pasang CCTV BSD Serpong untuk rumah bertingkat, ruko, dan kantor. Paket mulai ${MIN_PRICE_FORMATTED} sudah terpasang, survei gratis. Tanya via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV di BSD Serpong",
    lastModified: "2026-12-31",
    localArea: { name: "BSD Serpong", region: "tangerang" },
  },
  areaBintaro: {
    path: "/jasa-pasang-cctv-bintaro/",
    title: `Jasa Pasang CCTV Bintaro, Survei Gratis | ${SITE.name}`,
    description: `Jasa pasang CCTV Bintaro untuk rumah dan tempat usaha, sisi Jakarta dan Tangsel. Paket mulai ${MIN_PRICE_FORMATTED} terpasang, survei gratis. Tanya via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV di Bintaro",
    lastModified: "2026-12-31",
    localArea: { name: "Bintaro", region: "tangerang" },
  },
  areaPamulang: {
    path: "/jasa-pasang-cctv-pamulang/",
    title: `Jasa Pasang CCTV Pamulang, Survei Gratis | ${SITE.name}`,
    description: `Jasa pasang CCTV Pamulang untuk rumah, gang, dan lingkungan RT di delapan kelurahan. Paket mulai ${MIN_PRICE_FORMATTED} terpasang, survei gratis via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV di Pamulang",
    lastModified: "2026-12-31",
    localArea: { name: "Pamulang", region: "tangerang" },
  },
  areaCiputat: {
    path: "/jasa-pasang-cctv-ciputat/",
    title: `Jasa Pasang CCTV Ciputat, Survei Gratis | ${SITE.name}`,
    description: `Jasa pasang CCTV Ciputat dan Ciputat Timur untuk warung, kos, dan ruko. Paket mulai ${MIN_PRICE_FORMATTED} terpasang, survei gratis. Tanya via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV di Ciputat",
    lastModified: "2026-12-31",
    localArea: { name: "Ciputat", region: "tangerang" },
  },
  pasangApartemen: {
    path: "/pasang-cctv-apartemen/",
    title: `Pasang CCTV Apartemen: Izin, Titik, dan Harga | ${SITE.name}`,
    description: "Pasang CCTV apartemen perlu izin pengelola kalau kameranya menghadap koridor. Simak titik di dalam unit, pilihan kamera, aturan, dan harga paketnya.",
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV, CCTV apartemen",
    lastModified: "2026-12-31",
  },
  pasangMasjid: {
    path: "/pasang-cctv-masjid/",
    title: `Pasang CCTV Masjid: Kotak Amal dan Parkir | ${SITE.name}`,
    description: `Pasang CCTV masjid dan musala di Jabodetabek mulai ${MIN_PRICE_FORMATTED} terpasang. Titik kotak amal, sandal, dan parkir, tanpa merekam tempat wudu. Survei gratis.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV, CCTV masjid",
    lastModified: "2026-12-31",
  },
  upgradeCctv: {
    path: "/upgrade-cctv-lama/",
    title: `Upgrade CCTV Lama: Kamera, DVR, atau Kabel | ${SITE.name}`,
    description: "Upgrade CCTV lama di Jabodetabek tanpa harus mengganti semuanya. Simak cara menilai kamera, DVR, kabel, dan hard disk, lalu kirim fotonya via WhatsApp.",
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV, upgrade CCTV lama",
    lastModified: "2026-12-31",
  },
  settingHp: {
    path: "/jasa-setting-cctv-ke-hp/",
    title: `Jasa Setting CCTV ke HP di Jabodetabek | ${SITE.name}`,
    description: "Jasa setting CCTV ke HP untuk DVR yang sudah terpasang, termasuk yang dipasang orang lain. Coba langkah sendiri dulu, lalu hubungi kami via WhatsApp.",
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV, setting CCTV ke HP",
    lastModified: "2026-12-31",
  },
  gantiHardDisk: {
    path: "/ganti-hard-disk-cctv/",
    title: `Ganti Hard Disk CCTV: Tanda dan Kapasitas | ${SITE.name}`,
    description: "Ganti hard disk CCTV saat DVR berbunyi, rekaman terputus, atau penyimpanan penuh. Simak tanda rusak, cara memilih kapasitas, dan proses penggantiannya.",
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV, ganti hard disk CCTV",
    lastModified: "2026-12-31",
  },
  pasangKantor: {
    path: "/pasang-cctv-kantor/",
    title: `Pasang CCTV Kantor: Titik Kamera dan Harga | ${SITE.name}`,
    description: `Pasang CCTV kantor di Jabodetabek, 6 kamera mulai ${LOEWIX_6.priceFormatted} terpasang. Titik lobi, parkir, dan ruang kerja. Minta survei gratis lewat WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV kantor di Jabodetabek",
    lastModified: "2026-12-30",
  },
  pasangGudang: {
    path: "/pasang-cctv-gudang/",
    title: `Pasang CCTV Gudang: Titik Kamera dan Harga | ${SITE.name}`,
    description: `Pasang CCTV gudang di Jabodetabek, 8 kamera mulai ${LOEWIX_8.priceFormatted} terpasang. Jumlah titik mengikuti rak dan pintu. Minta survei gratis lewat WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV gudang di Jabodetabek",
    lastModified: "2026-12-30",
  },
  surveiLokasi: {
    path: "/survei-lokasi-gratis/",
    title: `Survei Lokasi CCTV Gratis di Jabodetabek | ${SITE.name}`,
    description:
      "Survei lokasi CCTV gratis di Jabodetabek, tanpa kewajiban memesan. Teknisi memeriksa titik kamera, jalur kabel, dan listrik. Atur jadwal lewat WhatsApp.",
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, survei lokasi CCTV gratis di Jabodetabek",
    lastModified: "2026-12-30",
  },
  areaCiledug: {
    path: "/jasa-pasang-cctv-ciledug/",
    title: `Jasa Pasang CCTV Ciledug, Survei Gratis | ${SITE.name}`,
    description: `Jasa pasang CCTV Ciledug dengan kantor di Paninggilan. Paket 2 kamera mulai ${MIN_PRICE_FORMATTED} terpasang, survei gratis tanpa wajib pesan. Tanya via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV di Ciledug",
    lastModified: "2026-12-30",
    localArea: { name: "Ciledug", region: "tangerang" },
  },
  areaJakartaUtara: {
    path: "/jasa-pasang-cctv-jakarta-utara/",
    title: `Jasa Pasang CCTV Jakarta Utara, Survei Gratis | ${SITE.name}`,
    description: `Jasa pasang CCTV Jakarta Utara untuk rumah, ruko, dan gudang di enam kecamatan. Paket mulai ${MIN_PRICE_FORMATTED} terpasang, survei gratis. Tanya via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV di Jakarta Utara",
    lastModified: "2026-12-31",
    localArea: { name: "Jakarta Utara", region: "jakarta" },
  },
  areaJakartaSelatan: {
    path: "/jasa-pasang-cctv-jakarta-selatan/",
    title: `Jasa Pasang CCTV Jakarta Selatan, Survei Gratis | ${SITE.name}`,
    description: `Jasa pasang CCTV Jakarta Selatan untuk rumah, kafe, dan restoran. Paket mulai ${MIN_PRICE_FORMATTED} terpasang, survei gratis tanpa wajib pesan. Tanya via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV di Jakarta Selatan",
    lastModified: "2026-12-31",
    localArea: { name: "Jakarta Selatan", region: "jakarta" },
  },
  areaJakartaTimur: {
    path: "/jasa-pasang-cctv-jakarta-timur/",
    title: `Jasa Pasang CCTV Jakarta Timur, Survei Gratis | ${SITE.name}`,
    description: `Jasa pasang CCTV Jakarta Timur untuk rumah, toko, bengkel, dan gudang. Paket mulai ${MIN_PRICE_FORMATTED} terpasang, survei gratis. Tanya via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV di Jakarta Timur",
    lastModified: "2026-12-31",
    localArea: { name: "Jakarta Timur", region: "jakarta" },
  },
  areaJakartaBarat: {
    path: "/jasa-pasang-cctv-jakarta-barat/",
    title: `Jasa Pasang CCTV Jakarta Barat, Survei Gratis | ${SITE.name}`,
    description: `Jasa pasang CCTV Jakarta Barat untuk rumah, toko, dan kos. Paket mulai ${MIN_PRICE_FORMATTED} terpasang, survei gratis tanpa wajib pesan. Tanya via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV di Jakarta Barat",
    lastModified: "2026-12-31",
    localArea: { name: "Jakarta Barat", region: "jakarta" },
  },
  areaJakartaPusat: {
    path: "/jasa-pasang-cctv-jakarta-pusat/",
    title: `Jasa Pasang CCTV Jakarta Pusat, Survei Gratis | ${SITE.name}`,
    description: `Jasa pasang CCTV Jakarta Pusat untuk kantor, kios, restoran, dan rumah. Paket mulai ${MIN_PRICE_FORMATTED} terpasang, survei gratis. Tanya via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV di Jakarta Pusat",
    lastModified: "2026-12-31",
    localArea: { name: "Jakarta Pusat", region: "jakarta" },
  },
  areaBogor: {
    path: "/jasa-pasang-cctv-bogor/",
    title: `Jasa Pasang CCTV Bogor, Survei Gratis | ${SITE.name}`,
    description: `Jasa pasang CCTV Bogor untuk rumah, vila, dan tempat usaha di kota dan kabupaten. Paket mulai ${MIN_PRICE_FORMATTED} terpasang, survei gratis. Tanya via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV di Bogor",
    lastModified: "2026-12-31",
    localArea: { name: "Bogor", region: "bogor" },
  },
  areaDepok: {
    path: "/jasa-pasang-cctv-depok/",
    title: `Jasa Pasang CCTV Depok, Survei Gratis | ${SITE.name}`,
    description: `Jasa pasang CCTV Depok untuk rumah baru, kos, dan sekolah di sebelas kecamatan. Paket mulai ${MIN_PRICE_FORMATTED} terpasang, survei gratis. Tanya via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV di Depok",
    lastModified: "2026-12-31",
    localArea: { name: "Depok", region: "depok" },
  },
  areaBekasi: {
    path: "/jasa-pasang-cctv-bekasi/",
    title: `Jasa Pasang CCTV Bekasi, Survei Gratis | ${SITE.name}`,
    description: `Jasa pasang CCTV Bekasi untuk rumah cluster, kantor, gudang, dan pabrik. Paket mulai ${MIN_PRICE_FORMATTED} terpasang, survei gratis. Tanya via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV di Bekasi",
    lastModified: "2026-12-31",
    localArea: { name: "Bekasi", region: "bekasi" },
  },
  areaTangerang: {
    path: "/jasa-pasang-cctv-tangerang/",
    title: `Jasa Pasang CCTV Tangerang, Survei Gratis | ${SITE.name}`,
    description: `Jasa pasang CCTV Tangerang untuk rumah, kontrakan, tempat usaha, dan pabrik. Paket mulai ${MIN_PRICE_FORMATTED} terpasang, survei gratis. Tanya via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV di Tangerang",
    lastModified: "2026-12-31",
    localArea: { name: "Tangerang", region: "tangerang" },
  },
  areaTangerangSelatan: {
    path: "/jasa-pasang-cctv-tangerang-selatan/",
    title: `Jasa Pasang CCTV Tangerang Selatan | ${SITE.name}`,
    description: `Jasa pasang CCTV Tangerang Selatan untuk cluster, klinik, dan kafe. Paket mulai ${MIN_PRICE_FORMATTED} terpasang, survei gratis tanpa wajib pesan. Tanya via WhatsApp.`,
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV di Tangerang Selatan",
    lastModified: "2026-12-31",
    localArea: { name: "Tangerang Selatan", region: "tangerang" },
  },
  service: {
    path: "/jasa-service-cctv/",
    title: `Jasa Service CCTV Jabodetabek: Kamera dan DVR | ${SITE.name}`,
    description: "Jasa service CCTV di Jabodetabek untuk kamera mati, gambar bergaris, DVR tidak merekam, dan gagal dibuka di HP. Kirim foto layarnya lewat WhatsApp.",
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa service CCTV di Jabodetabek",
    lastModified: "2026-12-31",
  },
  tambahKamera: {
    path: "/tambah-kamera-cctv/",
    title: `Tambah Kamera CCTV: Cek DVR dan Biayanya | ${SITE.name}`,
    description: "Tambah kamera CCTV tanpa ganti semua perangkat. Cek kanal kosong, kecocokan DVR, dan ongkos pasang per kamera di Jabodetabek. Kirim foto DVR Anda.",
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, tambah kamera CCTV di Jabodetabek",
    lastModified: "2026-12-30",
  },
  pindahKamera: {
    path: "/pindah-lokasi-cctv/",
    title: `Jasa Pindah Kamera CCTV di Jabodetabek | ${SITE.name}`,
    description: "Jasa pindah kamera CCTV di Jabodetabek: geser titik di tempat yang sama atau bongkar pasang ke rumah baru. Minta penawaran lewat WhatsApp sekarang.",
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pindah kamera CCTV di Jabodetabek",
    lastModified: "2026-12-30",
  },
} as const satisfies Record<string, PageSeo>;

// Halaman lokal untuk satu wilayah, urut nama. Dipakai hub /area/.
export function localPages(region: AreaSlug) {
  return (Object.values(PAGES) as PageSeo[])
    .flatMap(({ path, localArea }) => localArea?.region === region ? [{ path, name: localArea.name }] : [])
    .sort((a, b) => a.name.localeCompare(b.name, "id"));
}

export function buildMetadata(page: PageSeo): Metadata {
  const url = `${SITE.url}${page.path}`;
  const image = `${SITE.url}${page.ogImage}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: SITE.locale,
      siteName: SITE.name,
      title: page.title,
      description: page.description,
      url,
      images: [{ url: image, width: 1200, height: 630, alt: page.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [image],
    },
  };
}
