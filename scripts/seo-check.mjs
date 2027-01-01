// Pemeriksa SEO komprehensif untuk hasil build (folder out/).
// Jalankan setelah build: npm run build && node scripts/seo-check.mjs
// Memeriksa title, meta description, canonical, H1, JSON-LD, jumlah kata (800-2000),
// keyword density (0.5-2%), broken internal links, gambar, sitemap, dan robots.
// Juga gerbang kualitas dari references/page-quality-standard.md (Langkah 6) yang bisa diotomatisasi:
// keyword di H1/title/meta, link internal kontekstual keluar dan masuk, serta title/meta unik.
// Keluar dengan kode 1 jika ada kegagalan.

import { readFileSync, existsSync, readdirSync, statSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "../out");

const pages = [
  { file: "blog/index.html", url: "https://pasangcctv.my.id/blog/", keyword: "blog cctv" },
  { file: "blog/perbedaan-cctv-2mp-dan-5mp/index.html", url: "https://pasangcctv.my.id/blog/perbedaan-cctv-2mp-dan-5mp/", keyword: "cctv 2mp atau 5mp", minImages: 2 },
  { file: "blog/perbedaan-dvr-dan-nvr/index.html", url: "https://pasangcctv.my.id/blog/perbedaan-dvr-dan-nvr/", keyword: "dvr dan nvr bedanya", minImages: 2 },
  { file: "index.html", url: "https://pasangcctv.my.id/", keyword: "pasang cctv", minImages: 7 },
  { file: "paket-cctv/index.html", url: "https://pasangcctv.my.id/paket-cctv/", keyword: "paket cctv" },
  { file: "area/index.html", url: "https://pasangcctv.my.id/area/", keyword: "area pasang cctv" },
  { file: "tentang/index.html", url: "https://pasangcctv.my.id/tentang/", keyword: "tim pasang cctv" },
  { file: "kontak/index.html", url: "https://pasangcctv.my.id/kontak/", keyword: "kontak pasang cctv" },
  { file: "paket-cctv/loewix-2mp/index.html", url: "https://pasangcctv.my.id/paket-cctv/loewix-2mp/", keyword: "paket cctv loewix 2mp" },
  { file: "paket-cctv/hilook-2mp/index.html", url: "https://pasangcctv.my.id/paket-cctv/hilook-2mp/", keyword: "paket cctv hilook 2mp" },
  { file: "paket-cctv/hikvision-2mp/index.html", url: "https://pasangcctv.my.id/paket-cctv/hikvision-2mp/", keyword: "paket cctv hikvision 2mp" },
  { file: "paket-cctv/hilook-5mp/index.html", url: "https://pasangcctv.my.id/paket-cctv/hilook-5mp/", keyword: "paket cctv hilook 5mp" },
  { file: "paket-cctv/hikvision-5mp/index.html", url: "https://pasangcctv.my.id/paket-cctv/hikvision-5mp/", keyword: "paket cctv hikvision 5mp" },
  { file: "harga-pasang-cctv/index.html", url: "https://pasangcctv.my.id/harga-pasang-cctv/", keyword: "harga pasang cctv" },
  { file: "harga-pasang-cctv-2-kamera/index.html", url: "https://pasangcctv.my.id/harga-pasang-cctv-2-kamera/", keyword: "harga pasang cctv 2 kamera" },
  { file: "harga-pasang-cctv-4-kamera/index.html", url: "https://pasangcctv.my.id/harga-pasang-cctv-4-kamera/", keyword: "harga pasang cctv 4 kamera" },
  { file: "harga-pasang-cctv-8-kamera/index.html", url: "https://pasangcctv.my.id/harga-pasang-cctv-8-kamera/", keyword: "harga pasang cctv 8 kamera" },
  { file: "harga-pasang-cctv-16-kamera/index.html", url: "https://pasangcctv.my.id/harga-pasang-cctv-16-kamera/", keyword: "harga pasang cctv 16 kamera" },
  { file: "pasang-cctv-rumah/index.html", url: "https://pasangcctv.my.id/pasang-cctv-rumah/", keyword: "pasang cctv rumah", minImages: 4 },
  { file: "pasang-cctv-ruko/index.html", url: "https://pasangcctv.my.id/pasang-cctv-ruko/", keyword: "pasang cctv ruko", minImages: 4 },
  { file: "pasang-cctv-kantor/index.html", url: "https://pasangcctv.my.id/pasang-cctv-kantor/", keyword: "pasang cctv kantor", minImages: 4 },
  { file: "pasang-cctv-gudang/index.html", url: "https://pasangcctv.my.id/pasang-cctv-gudang/", keyword: "pasang cctv gudang", minImages: 4 },
  { file: "survei-lokasi-gratis/index.html", url: "https://pasangcctv.my.id/survei-lokasi-gratis/", keyword: "survei lokasi cctv gratis", minImages: 2 },
  { file: "blog/kabel-cctv-coaxial-vs-utp/index.html", url: "https://pasangcctv.my.id/blog/kabel-cctv-coaxial-vs-utp/", keyword: "kabel cctv coaxial vs utp", minImages: 2 },
  { file: "blog/cctv-malam-hari/index.html", url: "https://pasangcctv.my.id/blog/cctv-malam-hari/", keyword: "cctv malam hari", minImages: 2 },
  { file: "blog/cctv-indoor-dan-outdoor/index.html", url: "https://pasangcctv.my.id/blog/cctv-indoor-dan-outdoor/", keyword: "cctv indoor dan outdoor", minImages: 2 },
  { file: "blog/cara-memilih-jasa-pasang-cctv/index.html", url: "https://pasangcctv.my.id/blog/cara-memilih-jasa-pasang-cctv/", keyword: "cara memilih jasa pasang cctv", minImages: 2 },
  { file: "blog/persiapan-sebelum-pasang-cctv/index.html", url: "https://pasangcctv.my.id/blog/persiapan-sebelum-pasang-cctv/", keyword: "persiapan sebelum pasang cctv", minImages: 2 },
  { file: "blog/cctv-tanpa-internet/index.html", url: "https://pasangcctv.my.id/blog/cctv-tanpa-internet/", keyword: "cctv tanpa internet", minImages: 2 },
  { file: "blog/penyebab-gambar-cctv-buram/index.html", url: "https://pasangcctv.my.id/blog/penyebab-gambar-cctv-buram/", keyword: "gambar cctv buram", minImages: 2 },
  { file: "blog/cctv-wifi-vs-kabel/index.html", url: "https://pasangcctv.my.id/blog/cctv-wifi-vs-kabel/", keyword: "cctv wifi vs kabel", minImages: 2 },
  { file: "jasa-pasang-cctv-ciledug/index.html", url: "https://pasangcctv.my.id/jasa-pasang-cctv-ciledug/", keyword: "jasa pasang cctv ciledug", minImages: 4 },
  { file: "jasa-pasang-cctv-jakarta-utara/index.html", url: "https://pasangcctv.my.id/jasa-pasang-cctv-jakarta-utara/", keyword: "jasa pasang cctv jakarta utara", minImages: 4 },
  { file: "jasa-pasang-cctv-jakarta-selatan/index.html", url: "https://pasangcctv.my.id/jasa-pasang-cctv-jakarta-selatan/", keyword: "jasa pasang cctv jakarta selatan", minImages: 4 },
  { file: "jasa-pasang-cctv-jakarta-timur/index.html", url: "https://pasangcctv.my.id/jasa-pasang-cctv-jakarta-timur/", keyword: "jasa pasang cctv jakarta timur", minImages: 4 },
  { file: "jasa-pasang-cctv-jakarta-barat/index.html", url: "https://pasangcctv.my.id/jasa-pasang-cctv-jakarta-barat/", keyword: "jasa pasang cctv jakarta barat", minImages: 4 },
  { file: "jasa-pasang-cctv-jakarta-pusat/index.html", url: "https://pasangcctv.my.id/jasa-pasang-cctv-jakarta-pusat/", keyword: "jasa pasang cctv jakarta pusat", minImages: 4 },
  { file: "jasa-pasang-cctv-bogor/index.html", url: "https://pasangcctv.my.id/jasa-pasang-cctv-bogor/", keyword: "jasa pasang cctv bogor", minImages: 4 },
  { file: "jasa-pasang-cctv-depok/index.html", url: "https://pasangcctv.my.id/jasa-pasang-cctv-depok/", keyword: "jasa pasang cctv depok", minImages: 4 },
  { file: "jasa-pasang-cctv-bekasi/index.html", url: "https://pasangcctv.my.id/jasa-pasang-cctv-bekasi/", keyword: "jasa pasang cctv bekasi", minImages: 4 },
  { file: "jasa-pasang-cctv-tangerang/index.html", url: "https://pasangcctv.my.id/jasa-pasang-cctv-tangerang/", keyword: "jasa pasang cctv tangerang", minImages: 4 },
  { file: "jasa-pasang-cctv-tangerang-selatan/index.html", url: "https://pasangcctv.my.id/jasa-pasang-cctv-tangerang-selatan/", keyword: "jasa pasang cctv tangerang selatan", minImages: 4 },
  { file: "pasang-cctv-restoran-cafe/index.html", url: "https://pasangcctv.my.id/pasang-cctv-restoran-cafe/", keyword: "pasang cctv restoran", minImages: 4 },
  { file: "pasang-cctv-perumahan/index.html", url: "https://pasangcctv.my.id/pasang-cctv-perumahan/", keyword: "pasang cctv perumahan", minImages: 4 },
  { file: "blog/berapa-kamera-cctv-untuk-rumah/index.html", url: "https://pasangcctv.my.id/blog/berapa-kamera-cctv-untuk-rumah/", keyword: "berapa kamera cctv untuk rumah", minImages: 2 },
  { file: "blog/dvr-cctv-bunyi-terus/index.html", url: "https://pasangcctv.my.id/blog/dvr-cctv-bunyi-terus/", keyword: "dvr cctv bunyi", minImages: 2 },
  { file: "blog/cara-melihat-cctv-dari-hp/index.html", url: "https://pasangcctv.my.id/blog/cara-melihat-cctv-dari-hp/", keyword: "cara melihat cctv dari hp", minImages: 2 },
  { file: "pasang-cctv-kos-kosan/index.html", url: "https://pasangcctv.my.id/pasang-cctv-kos-kosan/", keyword: "pasang cctv kos", minImages: 4 },
  { file: "pasang-cctv-sekolah/index.html", url: "https://pasangcctv.my.id/pasang-cctv-sekolah/", keyword: "pasang cctv sekolah", minImages: 4 },
  { file: "blog/cctv-tidak-merekam/index.html", url: "https://pasangcctv.my.id/blog/cctv-tidak-merekam/", keyword: "cctv tidak merekam", minImages: 2 },
  { file: "blog/cara-merawat-cctv/index.html", url: "https://pasangcctv.my.id/blog/cara-merawat-cctv/", keyword: "cara merawat cctv", minImages: 2 },
  { file: "blog/pasang-cctv-sendiri/index.html", url: "https://pasangcctv.my.id/blog/pasang-cctv-sendiri/", keyword: "pasang cctv sendiri", minImages: 2 },
  { file: "pasang-cctv-pabrik/index.html", url: "https://pasangcctv.my.id/pasang-cctv-pabrik/", keyword: "pasang cctv pabrik", minImages: 4 },
  { file: "pasang-cctv-hotel/index.html", url: "https://pasangcctv.my.id/pasang-cctv-hotel/", keyword: "pasang cctv hotel", minImages: 4 },
  { file: "blog/tinggi-pemasangan-cctv/index.html", url: "https://pasangcctv.my.id/blog/tinggi-pemasangan-cctv/", keyword: "tinggi pemasangan cctv", minImages: 2 },
  { file: "blog/cara-menyalin-rekaman-cctv/index.html", url: "https://pasangcctv.my.id/blog/cara-menyalin-rekaman-cctv/", keyword: "cara menyalin rekaman cctv", minImages: 2 },
  { file: "blog/aturan-pasang-cctv/index.html", url: "https://pasangcctv.my.id/blog/aturan-pasang-cctv/", keyword: "aturan pasang cctv", minImages: 2 },
  { file: "pasang-cctv-toko/index.html", url: "https://pasangcctv.my.id/pasang-cctv-toko/", keyword: "pasang cctv toko", minImages: 4 },
  { file: "blog/jenis-kamera-cctv/index.html", url: "https://pasangcctv.my.id/blog/jenis-kamera-cctv/", keyword: "jenis kamera cctv", minImages: 2 },
  { file: "blog/cctv-no-video/index.html", url: "https://pasangcctv.my.id/blog/cctv-no-video/", keyword: "cctv no video", minImages: 2 },
  { file: "blog/tempat-dvr-cctv/index.html", url: "https://pasangcctv.my.id/blog/tempat-dvr-cctv/", keyword: "tempat dvr cctv", minImages: 2 },
  { file: "blog/ups-untuk-cctv/index.html", url: "https://pasangcctv.my.id/blog/ups-untuk-cctv/", keyword: "ups untuk cctv", minImages: 2 },
  { file: "blog/cctv-analog-dan-ip/index.html", url: "https://pasangcctv.my.id/blog/cctv-analog-dan-ip/", keyword: "cctv analog", minImages: 2 },
  { file: "blog/cctv-diretas/index.html", url: "https://pasangcctv.my.id/blog/cctv-diretas/", keyword: "cctv diretas", minImages: 2 },
  { file: "blog/deteksi-gerak-cctv/index.html", url: "https://pasangcctv.my.id/blog/deteksi-gerak-cctv/", keyword: "deteksi gerak cctv", minImages: 2 },
  { file: "blog/cctv-merekam-suara/index.html", url: "https://pasangcctv.my.id/blog/cctv-merekam-suara/", keyword: "cctv merekam suara", minImages: 2 },
  { file: "blog/kabel-cctv-rapi/index.html", url: "https://pasangcctv.my.id/blog/kabel-cctv-rapi/", keyword: "kabel cctv rapi", minImages: 2 },
  { file: "pasang-cctv-proyek/index.html", url: "https://pasangcctv.my.id/pasang-cctv-proyek/", keyword: "pasang cctv proyek", minImages: 4 },
  { file: "pasang-cctv-parkiran/index.html", url: "https://pasangcctv.my.id/pasang-cctv-parkiran/", keyword: "pasang cctv parkiran", minImages: 4 },
  { file: "pasang-cctv-salon/index.html", url: "https://pasangcctv.my.id/pasang-cctv-salon/", keyword: "pasang cctv salon", minImages: 4 },
  { file: "blog/hilook-vs-hikvision/index.html", url: "https://pasangcctv.my.id/blog/hilook-vs-hikvision/", keyword: "hilook vs hikvision", minImages: 2 },
  { file: "blog/jarak-pandang-cctv/index.html", url: "https://pasangcctv.my.id/blog/jarak-pandang-cctv/", keyword: "jarak pandang cctv", minImages: 2 },
  { file: "blog/cctv-kena-petir/index.html", url: "https://pasangcctv.my.id/blog/cctv-kena-petir/", keyword: "cctv kena petir", minImages: 2 },
  { file: "blog/lupa-password-cctv/index.html", url: "https://pasangcctv.my.id/blog/lupa-password-cctv/", keyword: "lupa password cctv", minImages: 2 },
  { file: "blog/komponen-cctv/index.html", url: "https://pasangcctv.my.id/blog/komponen-cctv/", keyword: "komponen cctv", minImages: 2 },
  { file: "blog/cctv-saat-mudik/index.html", url: "https://pasangcctv.my.id/blog/cctv-saat-mudik/", keyword: "cctv saat mudik", minImages: 2 },
  { file: "blog/cctv-banyak-cabang/index.html", url: "https://pasangcctv.my.id/blog/cctv-banyak-cabang/", keyword: "cctv banyak cabang", minImages: 2 },
  { file: "jasa-pasang-cctv-kabupaten-tangerang/index.html", url: "https://pasangcctv.my.id/jasa-pasang-cctv-kabupaten-tangerang/", keyword: "jasa pasang cctv kabupaten tangerang", minImages: 4 },
  { file: "jasa-pasang-cctv-bsd-serpong/index.html", url: "https://pasangcctv.my.id/jasa-pasang-cctv-bsd-serpong/", keyword: "jasa pasang cctv bsd serpong", minImages: 4 },
  { file: "jasa-pasang-cctv-bintaro/index.html", url: "https://pasangcctv.my.id/jasa-pasang-cctv-bintaro/", keyword: "jasa pasang cctv bintaro", minImages: 4 },
  { file: "jasa-pasang-cctv-pamulang/index.html", url: "https://pasangcctv.my.id/jasa-pasang-cctv-pamulang/", keyword: "jasa pasang cctv pamulang", minImages: 4 },
  { file: "jasa-pasang-cctv-ciputat/index.html", url: "https://pasangcctv.my.id/jasa-pasang-cctv-ciputat/", keyword: "jasa pasang cctv ciputat", minImages: 4 },
  { file: "pasang-cctv-apartemen/index.html", url: "https://pasangcctv.my.id/pasang-cctv-apartemen/", keyword: "pasang cctv apartemen", minImages: 4 },
  { file: "pasang-cctv-masjid/index.html", url: "https://pasangcctv.my.id/pasang-cctv-masjid/", keyword: "pasang cctv masjid", minImages: 4 },
  { file: "upgrade-cctv-lama/index.html", url: "https://pasangcctv.my.id/upgrade-cctv-lama/", keyword: "upgrade cctv lama", minImages: 3 },
  { file: "jasa-setting-cctv-ke-hp/index.html", url: "https://pasangcctv.my.id/jasa-setting-cctv-ke-hp/", keyword: "jasa setting cctv ke hp", minImages: 3 },
  { file: "ganti-hard-disk-cctv/index.html", url: "https://pasangcctv.my.id/ganti-hard-disk-cctv/", keyword: "ganti hard disk cctv", minImages: 3 },
  { file: "cctv-hikvision/index.html", url: "https://pasangcctv.my.id/cctv-hikvision/", keyword: "cctv hikvision", minImages: 3 },
  { file: "cctv-hilook/index.html", url: "https://pasangcctv.my.id/cctv-hilook/", keyword: "cctv hilook", minImages: 3 },
  { file: "cctv-loewix/index.html", url: "https://pasangcctv.my.id/cctv-loewix/", keyword: "cctv loewix", minImages: 3 },
  { file: "cctv-colorvu/index.html", url: "https://pasangcctv.my.id/cctv-colorvu/", keyword: "cctv colorvu", minImages: 3 },
  { file: "garansi-cctv/index.html", url: "https://pasangcctv.my.id/garansi-cctv/", keyword: "garansi cctv", minImages: 1 },
  { file: "cara-pemesanan/index.html", url: "https://pasangcctv.my.id/cara-pemesanan/", keyword: "cara pesan cctv", minImages: 1 },
  { file: "faq/index.html", url: "https://pasangcctv.my.id/faq/", keyword: "faq cctv", minImages: 1 },
  { file: "checklist-survei-cctv/index.html", url: "https://pasangcctv.my.id/checklist-survei-cctv/", keyword: "checklist survei cctv", minImages: 1 },
  { file: "kebijakan-privasi/index.html", url: "https://pasangcctv.my.id/kebijakan-privasi/", keyword: "kebijakan privasi", minImages: 1 },
  { file: "blog/posisi-pemasangan-cctv-rumah/index.html", url: "https://pasangcctv.my.id/blog/posisi-pemasangan-cctv-rumah/", keyword: "posisi pemasangan cctv rumah", minImages: 2 },
  { file: "paket-cctv-wifi/index.html", url: "https://pasangcctv.my.id/paket-cctv-wifi/", keyword: "paket cctv wifi", minImages: 2 },
  { file: "cctv-4g-tanpa-wifi/index.html", url: "https://pasangcctv.my.id/cctv-4g-tanpa-wifi/", keyword: "cctv 4g", minImages: 2 },
  { file: "cctv-untuk-banyak-outlet/index.html", url: "https://pasangcctv.my.id/cctv-untuk-banyak-outlet/", keyword: "cctv untuk banyak outlet", minImages: 2 },
  { file: "cctv-tenaga-surya/index.html", url: "https://pasangcctv.my.id/cctv-tenaga-surya/", keyword: "cctv tenaga surya", minImages: 2 },
  { file: "paket-cctv-wifi/ezviz-c6n/index.html", url: "https://pasangcctv.my.id/paket-cctv-wifi/ezviz-c6n/", keyword: "ezviz c6n", minImages: 2 },
  { file: "paket-cctv-wifi/ezviz-h8c/index.html", url: "https://pasangcctv.my.id/paket-cctv-wifi/ezviz-h8c/", keyword: "ezviz h8c", minImages: 2 },
  { file: "cctv-4g-tanpa-wifi/jaify-m3/index.html", url: "https://pasangcctv.my.id/cctv-4g-tanpa-wifi/jaify-m3/", keyword: "jaify m3", minImages: 2 },
  { file: "cctv-4g-tanpa-wifi/jaify-s2-3g/index.html", url: "https://pasangcctv.my.id/cctv-4g-tanpa-wifi/jaify-s2-3g/", keyword: "jaify s2-3g", minImages: 2 },
  { file: "cctv-4g-tanpa-wifi/jaify-s2-4gs/index.html", url: "https://pasangcctv.my.id/cctv-4g-tanpa-wifi/jaify-s2-4gs/", keyword: "jaify s2-4gs", minImages: 2 },
  { file: "paket-cctv/loewix-ip-4mp/index.html", url: "https://pasangcctv.my.id/paket-cctv/loewix-ip-4mp/", keyword: "ip camera loewix 4mp", minImages: 1 },
  { file: "paket-cctv/hikvision-ip-2mp/index.html", url: "https://pasangcctv.my.id/paket-cctv/hikvision-ip-2mp/", keyword: "ip camera hikvision 2mp", minImages: 1 },
  { file: "jasa-service-cctv/index.html", url: "https://pasangcctv.my.id/jasa-service-cctv/", keyword: "jasa service cctv", minImages: 2 },
  { file: "tambah-kamera-cctv/index.html", url: "https://pasangcctv.my.id/tambah-kamera-cctv/", keyword: "tambah kamera cctv", minImages: 2 },
  { file: "pindah-lokasi-cctv/index.html", url: "https://pasangcctv.my.id/pindah-lokasi-cctv/", keyword: "jasa pindah kamera cctv", minImages: 2 },
];

// Bawaan jumlah gambar isi minimal per halaman. Halaman jenis tempat dan area per kota memakai minImages: 4, artikel minImages: 2.
const MIN_CONTENT_IMAGES = 1;

let failures = 0;
function check(ok, label, detail = "") {
  console.log(`${ok ? "OK   " : "GAGAL"} ${label}${detail ? ` (${detail})` : ""}`);
  if (!ok) failures++;
}

function first(re, html) {
  const m = html.match(re);
  return m ? m[1] : "";
}

// Ubah potongan HTML menjadi teks biasa: buang tag, ubah entitas umum, rapikan spasi.
function toText(fragment) {
  return fragment
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Link internal kontekstual: link ke halaman lain di dalam <main>, di luar navbar, breadcrumb,
// header, dan footer. Aset (_next, og, images, ikon) dan link ke diri sendiri tidak dihitung.
function contextualLinks(html, selfPath) {
  const main = first(/<main[^>]*>([\s\S]*?)<\/main>/, html)
    .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
    .replace(/<header[\s\S]*?<\/header>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ");
  const hrefs = [...main.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]);
  return new Set(
    hrefs.filter((h) => !/^\/(_next|og|images)\/|^\/(favicon|apple-icon|icon)/.test(h) && h !== selfPath)
  );
}

const MIN_CONTEXTUAL_OUT = 3;
const MIN_CONTEXTUAL_IN = 1;
const seenTitles = new Map();
const seenDescs = new Map();
const outLinks = new Map();

for (const page of pages) {
  const path = join(outDir, page.file);
  console.log(`\n== ${page.url}`);
  if (!existsSync(path)) {
    check(false, "file hasil build ada", page.file);
    continue;
  }
  const html = readFileSync(path, "utf8");

  const title = toText(first(/<title>([^<]*)<\/title>/, html));
  check(title.length > 0 && title.length <= 60, "title 60 karakter atau kurang", `${title.length}: ${title}`);

  const desc = toText(first(/<meta name="description" content="([^"]*)"/, html));
  check(desc.length >= 140 && desc.length <= 155, "meta description 140 sampai 155 karakter", `${desc.length}`);

  const canonical = first(/<link rel="canonical" href="([^"]*)"/, html);
  check(canonical === page.url, "canonical sesuai URL halaman", canonical);

  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  check(h1 === 1, "tepat satu H1", `${h1}`);
  const h1Text = toText(first(/<h1[^>]*>([\s\S]*?)<\/h1>/, html));

  const selfPath = new URL(page.url).pathname;
  seenTitles.set(page.url, title);
  seenDescs.set(page.url, desc);
  const links = contextualLinks(html, selfPath);
  outLinks.set(selfPath, links);
  check(
    links.size >= MIN_CONTEXTUAL_OUT,
    `minimal ${MIN_CONTEXTUAL_OUT} link internal kontekstual keluar`,
    `${links.size}: ${[...links].join(", ") || "-"}`
  );

  // ── Jumlah kata & Keyword density ──
  const plainText = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const words = plainText.split(/\s+/).filter(Boolean);
  check(words.length >= 800 && words.length <= 2000, "jumlah kata wajib 800 sampai 2000 kata", `${words.length} kata`);

  if (page.keyword) {
    const lowerText = plainText.toLowerCase();
    const regex = new RegExp(page.keyword, "gi");
    const matches = (lowerText.match(regex) || []).length;
    const density = ((matches * page.keyword.split(/\s+/).length) / words.length) * 100;
    check(density >= 0.5 && density <= 2.0, "keyword density 0,5% sampai 2,0%", `${density.toFixed(2)}% (${matches} kemunculan)`);

    const first100 = words.slice(0, 100).join(" ").toLowerCase();
    check(first100.includes(page.keyword.toLowerCase()), "keyword ada di 100 kata pertama");
    check(title.toLowerCase().includes(page.keyword.toLowerCase()), "title memuat keyword utama");
    check(h1Text.toLowerCase().includes(page.keyword.toLowerCase()), "H1 memuat keyword utama", h1Text);
    check(desc.toLowerCase().includes(page.keyword.toLowerCase()), "meta description memuat keyword utama");
  }

  // ── Pemeriksaan broken internal links ──
  const hrefMatches = [...html.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]);
  const uniqueHrefs = [...new Set(hrefMatches)];
  for (const href of uniqueHrefs) {
    if (href.startsWith("/og/") || href.startsWith("/images/") || href.startsWith("/favicon") || href.startsWith("/apple-icon")) {
      continue;
    }
    let targetFile = href.endsWith("/") ? href.slice(1) + "index.html" : href.slice(1);
    if (!targetFile) targetFile = "index.html";
    const exists = existsSync(join(outDir, targetFile));
    check(exists, "internal link valid (tidak 404)", href);
  }

  check(/<meta property="og:image" content="https:\/\/pasangcctv\.my\.id\/og\/[a-z]+\.png"/.test(html), "og:image PNG ada");
  check(/<html lang="id"/.test(html), "html lang=id");
  check(/name="viewport"/.test(html), "meta viewport ada");

  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  check(ld.length > 0, "JSON-LD ada", `${ld.length} blok`);
  for (const block of ld) {
    try {
      JSON.parse(block[1]);
      check(true, "JSON-LD valid sebagai JSON");
    } catch {
      check(false, "JSON-LD valid sebagai JSON");
    }
  }

  // ── Pemeriksaan Breadcrumb (untuk sub-halaman) ──
  if (page.file !== "index.html") {
    check(/aria-label="Breadcrumb"/.test(html), "elemen visual breadcrumb ada");
    check(html.includes('"BreadcrumbList"'), "schema BreadcrumbList ada di JSON-LD");
  }

  const imgs = [...html.matchAll(/<img[^>]*>/g)].map((m) => m[0]);

  // ── Jumlah gambar isi di <main> (aturan di references/images.md, "Jumlah gambar per halaman") ──
  const mainHtml = (html.match(/<main[\s\S]*<\/main>/) || [""])[0];
  const contentImages = (mainHtml.match(/<img[^>]*>/g) || []).length;
  const minImages = page.minImages ?? MIN_CONTENT_IMAGES;
  check(contentImages >= minImages, `minimal ${minImages} gambar isi di <main>`, `${contentImages} gambar`);
  for (const img of imgs) {
    const ok = /alt="[^"]+"/.test(img) && /width="/.test(img) && /height="/.test(img);
    check(ok, "gambar punya alt, width, height", img.slice(0, 60));
    check(!/cctvgo/i.test(img), "nama file gambar tidak memuat 'cctvgo'", img.slice(0, 60));
  }

  check(/<link rel="icon"/.test(html), "favicon (link rel=icon) ada");
  check(/<link rel="apple-touch-icon"/.test(html), "apple-touch-icon ada");

  check(!/Rp2\.350\.000/.test(html), "tidak ada harga lama Rp2.350.000");
  check(!/garansi resmi/i.test(html), "tidak ada klaim 'garansi resmi'");
}

console.log("\n== link internal kontekstual masuk");
for (const page of pages) {
  const selfPath = new URL(page.url).pathname;
  const from = [...outLinks].filter(([src, links]) => src !== selfPath && links.has(selfPath)).map(([src]) => src);
  check(
    from.length >= MIN_CONTEXTUAL_IN,
    `minimal ${MIN_CONTEXTUAL_IN} halaman lain menautkan dari isi halamannya`,
    `${selfPath} <- ${from.join(", ") || "-"}`
  );
}

// ── Halaman orphan: diperiksa dari sitemap, jadi halaman yang lupa didaftarkan tetap ketahuan ──
console.log("\n== halaman orphan (semua URL di sitemap)");
{
  const site = "https://pasangcctv.my.id";
  const file = (path) => join(outDir, path.slice(1), "index.html");
  const locs = [...readFileSync(join(outDir, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]*)<\/loc>/g)]
    .map((m) => m[1].replace(site, "") || "/");
  const registered = new Set(pages.map((page) => new URL(page.url).pathname));
  const links = new Map(locs.filter((path) => existsSync(file(path)))
    .map((path) => [path, contextualLinks(readFileSync(file(path), "utf8"), path)]));

  // Daftar artikel bisa terbagi ke /blog/halaman/N/.
  const blogHub = new Set(links.get("/blog/") ?? []);
  for (let n = 2; existsSync(file(`/blog/halaman/${n}/`)); n++) {
    for (const href of contextualLinks(readFileSync(file(`/blog/halaman/${n}/`), "utf8"), "")) blogHub.add(href);
  }
  const areaHub = links.get("/area/") ?? new Set();

  for (const path of locs) {
    check(links.has(path), "URL sitemap punya file hasil build", path);
    check(registered.has(path), "URL sitemap terdaftar di pemeriksa ini", path);
    const from = [...links].filter(([src, hrefs]) => src !== path && hrefs.has(path)).length;
    check(from >= MIN_CONTEXTUAL_IN, "bukan halaman orphan", `${path} <- ${from} halaman`);
    if (/^\/blog\/.+/.test(path)) check(blogHub.has(path), "artikel ada di hub /blog/", path);
    if (/^\/jasa-pasang-cctv-/.test(path)) check(areaHub.has(path), "halaman lokal ada di hub /area/", path);
  }
}

console.log("\n== title dan meta description unik");
for (const [label, seen] of [["title", seenTitles], ["meta description", seenDescs]]) {
  const byValue = new Map();
  for (const [url, value] of seen) byValue.set(value, [...(byValue.get(value) || []), url]);
  for (const [value, urls] of byValue) {
    check(urls.length === 1, `${label} unik`, urls.length === 1 ? urls[0] : `sama di ${urls.join(", ")}: ${value}`);
  }
}

console.log("\n== ukuran file gambar");
const imgDir = join(__dirname, "../public/images");
if (existsSync(imgDir)) {
  const imgFiles = readdirSync(imgDir);
  for (const f of imgFiles) {
    const s = statSync(join(imgDir, f));
    const kb = Math.round(s.size / 1024);
    check(kb <= 200, "ukuran gambar di bawah 200 KB", `${f}: ${kb} KB`);
  }
}

console.log("\n== sitemap dan robots");
const sitemapPath = join(outDir, "sitemap.xml");
if (existsSync(sitemapPath)) {
  const sm = readFileSync(sitemapPath, "utf8");
  for (const page of pages) {
    check(sm.includes(`<loc>${page.url}</loc>`), "sitemap memuat URL", page.url);
  }
} else {
  check(false, "sitemap.xml ada");
}
const robotsPath = join(outDir, "robots.txt");
check(existsSync(robotsPath) && /Sitemap:/i.test(readFileSync(robotsPath, "utf8")), "robots.txt memuat Sitemap");

console.log(failures === 0 ? "\nSemua pemeriksaan lolos." : `\n${failures} pemeriksaan gagal.`);
process.exit(failures === 0 ? 0 : 1);
