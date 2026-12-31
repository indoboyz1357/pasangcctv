import { WirelessNote } from "@/components/WirelessNote";
import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal";
import { FaqAccordion } from "@/components/FaqAccordion";
import { QuoteForm } from "@/components/QuoteForm";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { PackageSeriesCard } from "@/components/PackageSeriesCard";
import { ContentFigure } from "@/components/ContentFigure";
import { SITE, CONTACT, LOCATION } from "@/content/site";
import {
  PREVIEW_SERIES,
  MIN_PRICE_FORMATTED,
  MAX_PRICE_FORMATTED,
  EXTRA_CABLE,
  LABOR_ONLY_PER_CAMERA_FORMATTED,
  getPackage,
} from "@/content/packages";
import { AREAS } from "@/content/areas";
import { HOME_FAQ } from "@/content/faq";
import { PAGES, buildMetadata, localPages } from "@/content/seo";
import { articlePath, publishedArticles } from "@/content/blog";

export const metadata = buildMetadata(PAGES.home);

// Cuplikan beranda memakai tabel dua kolom (kamera dan harga).
// Spesifikasi Loewix lengkap ada di halaman paket.
const previewSeries = PREVIEW_SERIES.map((s) => ({ ...s, hasSpecs: false }));

const [coaxial] = EXTRA_CABLE;
const latestArticles = publishedArticles().slice(0, 3);

// Perbandingan merek. Garansi dan harga diambil dari content/packages.ts.
const BRAND_NOTES: Record<string, string> = {
  "loewix-2mp": "Harga paling rendah di antara ketiganya. Gambar tetap berwarna di malam hari dan merekam suara 1 arah.",
  "hilook-2mp": "Merek di bawah Hikvision. Harganya di tengah, garansinya sama dengan Hikvision.",
  "hikvision-2mp": "Harga paling tinggi di antara ketiganya. Pilih ini kalau Anda memang menginginkan merek Hikvision.",
};
const brandRows = PREVIEW_SERIES.map((s) => ({
  id: s.id, name: `${s.brand} ${s.resolution}`, note: BRAND_NOTES[s.id], warranty: s.warranty,
  price: getPackage(s.id, 4).priceFormatted,
}));

// Jatah kabel hanya diketahui untuk paket Loewix (stats.md).
const cableRows = [2, 4, 8, 16].map((count) => getPackage("loewix-2mp", count));

// Foto pekerjaan tim, tercatat di references/images.md. Keterangan hanya menyebut yang terlihat di foto.
const GALLERY = [
  { src: "/images/galeri-cctv-rumah-16-kamera.webp", alt: "Monitor menampilkan 16 rekaman CCTV rumah: jalan depan, carport, kolam renang, dan kamar", caption: "Rumah dengan 16 kamera, dari jalan depan sampai area kolam." },
  { src: "/images/galeri-cctv-sekolah-halaman-dan-koridor.webp", alt: "Monitor menampilkan rekaman CCTV halaman, lapangan, dan koridor sekolah", caption: "Sekolah: halaman parkir, lapangan, tempat bermain, dan koridor." },
  { src: "/images/galeri-cctv-dapur-usaha-kuliner.webp", alt: "Rekaman CCTV dapur usaha kuliner dengan kompor, meja stainless, dan rak", caption: "Dapur usaha kuliner. Satu kamera menjangkau dua jalur kerja." },
  { src: "/images/galeri-cctv-ruang-makan-restoran.webp", alt: "Rekaman CCTV ruang makan restoran dengan meja kayu dan kursi oranye", caption: "Ruang makan restoran, dilihat dari sudut plafon." },
  { src: "/images/galeri-cctv-jalan-lingkungan-perumahan.webp", alt: "Rekaman CCTV jalan lingkungan dengan pagar putih, taman, dan sepeda motor terparkir", caption: "Jalan di depan pagar rumah. Pelat motor diburamkan." },
  { src: "/images/galeri-cctv-monitor-dinding-13-kamera.webp", alt: "Monitor CCTV terpasang di dinding menampilkan 13 rekaman kamera", caption: "Monitor di dinding yang menampilkan 13 kamera di satu bangunan." },
];

const CITIES = ["Jakarta", "Bogor", "Depok", "Tangerang", "Bekasi"];

// Schema JSON-LD beranda. Satu entitas LocalBusiness (tanpa Organization terpisah)
// agar nama dan data NAP konsisten.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE.url}/#localbusiness`,
      name: LOCATION.name,
      url: SITE.url,
      image: `${SITE.url}/og/home.png`,
      logo: `${SITE.url}/logo.png`,
      telephone: CONTACT.phoneE164,
      priceRange: `${MIN_PRICE_FORMATTED} - ${MAX_PRICE_FORMATTED}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${LOCATION.street}, ${LOCATION.area}`,
        addressLocality: LOCATION.city,
        addressRegion: LOCATION.province,
        postalCode: LOCATION.postalCode,
        addressCountry: LOCATION.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: LOCATION.coordinates.lat,
        longitude: LOCATION.coordinates.lng,
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: CONTACT.phoneE164,
        contactType: "customer service",
        availableLanguage: "Indonesian",
      },
      areaServed: ["Jakarta", "Bogor", "Depok", "Tangerang", "Bekasi"],
      hasMap: LOCATION.googleMapsUrl,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: SITE.lang,
      publisher: { "@id": `${SITE.url}/#localbusiness` },
    },
    {
      "@type": "FAQPage",
      mainEntity: HOME_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

// Icon components
function IconCheck() {
  return (
    <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
    </svg>
  );
}


function IconSurvey() {
  return (
    <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
    </svg>
  );
}

function IconWrench() {
  return (
    <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z" />
    </svg>
  );
}

function IconHandshake() {
  return (
    <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.05 4.575a1.575 1.575 0 1 0-3.15 0v3m3.15-3v-1.5a1.575 1.575 0 0 1 3.15 0v1.5m-3.15 0 .075 5.925m3.075.75V4.575m0 0a1.575 1.575 0 0 1 3.15 0V15M6.9 7.575a1.575 1.575 0 1 0-3.15 0v8.175a6.75 6.75 0 0 0 6.75 6.75h2.018a5.25 5.25 0 0 0 3.712-1.538l1.732-1.732a5.25 5.25 0 0 0 1.538-3.712l.003-2.024a.668.668 0 0 1 .198-.471 1.575 1.575 0 1 0-2.228-2.228 3.818 3.818 0 0 0-1.12 2.687M6.9 7.575V12m6.27 4.318A4.49 4.49 0 0 1 16.16 12m0 0v-2.25a1.575 1.575 0 0 1 3.15 0v2.25m0 0h-3.15" />
    </svg>
  );
}

function IconHome() {
  return (
    <svg className="w-7 h-7 text-accent" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
  );
}

function IconBuilding() {
  return (
    <svg className="w-7 h-7 text-accent" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016 2.993 2.993 0 0 0 2.25-1.016 3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
    </svg>
  );
}

function IconOffice() {
  return (
    <svg className="w-7 h-7 text-accent" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
    </svg>
  );
}

function IconWarehouse() {
  return (
    <svg className="w-7 h-7 text-accent" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
    </svg>
  );
}

function IconMapPin() {
  return (
    <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
    </svg>
  );
}

const REASONS = [
  {
    title: "Harga sudah termasuk pemasangan",
    desc: "Semua harga paket sudah termasuk kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP. Paket Loewix juga sudah termasuk power supply dan konektor.",
  },
  {
    title: "Pilih kamera indoor atau outdoor",
    desc: "Pada paket Loewix, Anda bebas menentukan berapa kamera yang dipasang di dalam dan berapa yang di luar.",
  },
  {
    title: "Garansi unit dan pemasangan",
    desc: "Garansi unit 1 tahun untuk Loewix, 2 tahun untuk HiLook dan Hikvision. Pemasangan oleh tim kami bergaransi 3 bulan.",
  },
  {
    title: "Kantor fisik, buka 24 jam",
    desc: "Kami punya kantor fisik yang buka 24 jam dan melayani seluruh wilayah Jabodetabek. Alamat lengkap ada di bagian bawah halaman ini.",
  },
];

const SERVICES = [
  { icon: <IconHome />, label: "Rumah Tinggal", href: "/pasang-cctv-rumah/", linkText: "Titik kamera di rumah", desc: "Pantau pintu masuk, garasi, dan area dalam dari satu aplikasi di HP." },
  { icon: <IconBuilding />, label: "Ruko", href: "/pasang-cctv-ruko/", linkText: "Titik kamera di ruko", desc: "Kasir, pintu, dan gudang terpantau dalam satu sistem rekaman." },
  { icon: <IconOffice />, label: "Kantor", href: "/pasang-cctv-kantor/", linkText: "Titik kamera di kantor", desc: "Area kerja, lobi, dan parkir bisa diakses dari jarak jauh oleh manajemen." },
  { icon: <IconWarehouse />, label: "Gudang", href: "/pasang-cctv-gudang/", linkText: "Titik kamera di gudang", desc: "Gudang besar dengan titik buta bisa dicakup dengan paket kamera yang lebih banyak." },
];

const HOW_IT_WORKS = [
  { step: "01", icon: <IconPhone />, title: "Hubungi dan ceritakan kebutuhan", desc: "Kirim pesan WhatsApp. Ceritakan jenis tempat, ukuran, dan jumlah titik yang ingin dipantau." },
  { step: "02", icon: <IconSurvey />, title: "Survei lokasi gratis", desc: "Teknisi datang tanpa biaya untuk memeriksa denah, jalur kabel, dan titik terbaik untuk memasang kamera." },
  { step: "03", icon: <IconWrench />, title: "Pemasangan kamera dan DVR", desc: "Teknisi memasang kamera, menarik kabel, dan mengonfigurasi DVR." },
  { step: "04", icon: <IconHandshake />, title: "Setting ke HP dan serah terima", desc: "Teknisi mengaktifkan pemantauan dari HP dan mengajarkan cara melihat playback atau rekaman." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />

      {/* ── Hero ── */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center pt-16"
        aria-labelledby="hero-heading"
      >
        {/* Background graphic */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-accent/3 blur-3xl" />
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: "linear-gradient(#F5C518 1px, transparent 1px), linear-gradient(90deg, #F5C518 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="container-max section-padding relative w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="label-tag">Jabodetabek</div>
              <h1
                id="hero-heading"
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-white"
              >
                Jasa Pasang CCTV Jabodetabek{" "}
                <br />
                <span className="text-accent">untuk Rumah, Ruko,</span>{" "}
                <br />
                dan Kantor
              </h1>
              <p className="mt-6 text-text-secondary text-lg sm:text-xl max-w-xl leading-relaxed">
                Pasang CCTV di Jabodetabek mulai {MIN_PRICE_FORMATTED} untuk 2
                kamera, sudah termasuk pemasangan dan setting ke HP.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <WhatsAppButton
                  message="Halo, saya ingin tanya soal pasang CCTV."
                  id="hero-whatsapp-btn"
                  className="btn-primary"
                >
                  Tanya via WhatsApp
                </WhatsAppButton>
                <Link
                  href="/paket-cctv/"
                  id="hero-packages-btn"
                  className="btn-outline"
                >
                  Lihat daftar paket CCTV lengkap
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-sm text-text-secondary">
                <span className="flex items-center gap-2"><IconCheck /> Harga termasuk pasang</span>
                <span className="flex items-center gap-2"><IconCheck /> Setting ke HP</span>
                <span className="flex items-center gap-2"><IconCheck /> Buka 24 jam</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-border shadow-2xl bg-surface group">
                <Image
                  src="/images/ilustrasi-kamera-cctv-outdoor-rumah.webp"
                  alt="Ilustrasi kamera CCTV bullet outdoor terpasang di dinding depan rumah pada malam hari saat hujan"
                  width={800}
                  height={600}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  priority
                  unoptimized
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-3 bg-surface/90 border-t border-border text-xs text-text-secondary">
                  Ilustrasi kamera CCTV outdoor di depan rumah
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pengantar ── */}
      <section id="pengantar" className="section-padding bg-surface border-y border-border">
        <div className="container-max">
          <ScrollReveal>
            <div className="max-w-3xl">
              <div className="label-tag">Tentang layanan</div>
              <h2 className="section-title">
                Jasa pemasangan CCTV dari survei sampai serah terima
              </h2>
              <p className="mt-4 text-text-secondary leading-relaxed">
                Kami mengerjakan pemasangan CCTV di Jabodetabek untuk{" "}
                <Link href="/pasang-cctv-rumah/" className="text-accent hover:underline">rumah tinggal</Link>,{" "}
                <Link href="/pasang-cctv-ruko/" className="text-accent hover:underline">ruko</Link>, <Link href="/pasang-cctv-toko/" className="text-accent hover:underline">toko</Link>, <Link href="/pasang-cctv-salon/" className="text-accent hover:underline">salon</Link>, <Link href="/pasang-cctv-masjid/" className="text-accent hover:underline">masjid</Link>, <Link href="/pasang-cctv-apartemen/" className="text-accent hover:underline">apartemen</Link>, <Link href="/pasang-cctv-parkiran/" className="text-accent hover:underline">area parkir</Link>, <Link href="/pasang-cctv-proyek/" className="text-accent hover:underline">proyek bangunan</Link>,{" "}
                <Link href="/pasang-cctv-kantor/" className="text-accent hover:underline">kantor</Link>, <Link href="/pasang-cctv-gudang/" className="text-accent hover:underline">gudang</Link>, <Link href="/pasang-cctv-pabrik/" className="text-accent hover:underline">pabrik</Link>, <Link href="/pasang-cctv-hotel/" className="text-accent hover:underline">hotel</Link>,{" "}
                <Link href="/pasang-cctv-restoran-cafe/" className="text-accent hover:underline">restoran dan kafe</Link>,{" "}
                <Link href="/pasang-cctv-kos-kosan/" className="text-accent hover:underline">rumah kos</Link>, <Link href="/pasang-cctv-sekolah/" className="text-accent hover:underline">sekolah</Link>, serta <Link href="/pasang-cctv-perumahan/" className="text-accent hover:underline">lingkungan perumahan</Link>. Teknisi datang ke lokasi Anda,
                memasang kamera di titik yang disepakati, menarik kabel, dan
                mengonfigurasi DVR (alat perekam CCTV, <Link href="/blog/perbedaan-dvr-dan-nvr/" className="text-accent hover:underline">bedanya dengan NVR</Link>) hingga pemantauan dari HP aktif.
              </p>
              <p className="mt-3 text-text-secondary leading-relaxed">
                Harga <Link href="/paket-cctv/" className="text-accent hover:underline">paket CCTV 4 kamera</Link> dan paket lain sudah termasuk biaya jasa pasang CCTV.
                Kamera yang tersedia: Loewix 2MP ColorVu (gambar tetap berwarna di malam hari), HiLook, dan Hikvision.
              </p>
              <p className="mt-3 text-text-secondary leading-relaxed">
                Hanya butuh satu atau dua kamera? Kami juga memasang <Link href="/paket-cctv-wifi/" className="text-accent hover:underline">paket CCTV WiFi</Link> untuk rumah yang sudah ada internet, <Link href="/cctv-4g-tanpa-wifi/" className="text-accent hover:underline">CCTV 4G</Link> untuk tempat tanpa internet, dan <Link href="/cctv-tenaga-surya/" className="text-accent hover:underline">CCTV tenaga surya</Link> untuk lokasi tanpa listrik. Pemilik beberapa cabang bisa membaca <Link href="/cctv-untuk-banyak-outlet/" className="text-accent hover:underline">CCTV untuk banyak outlet</Link>.
              </p>
              <p className="mt-3 text-text-secondary leading-relaxed">
                Kami memasang CCTV sejak 2020, dari rumah dan ruko sampai hotel, instansi pemerintah, dan pabrik. Anda bisa membaca <Link href="/tentang/" className="text-accent hover:underline">tentang tim PasangCCTV</Link> di halaman tersendiri. Kalau masih menentukan titik pantau, baca <Link href="/blog/" className="text-accent hover:underline">panduan memilih CCTV</Link> sebelum membandingkan paket.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Alasan memilih ── */}
      <section id="alasan" className="section-padding">
        <div className="container-max">
          <ScrollReveal>
            <div className="label-tag">Mengapa kami</div>
            <h2 className="section-title">Yang Anda dapat dari paket kami</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            {REASONS.map((r, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="card h-full hover:border-accent/50 transition-colors">
                  <div className="text-3xl font-extrabold text-accent/30 mb-4 select-none">
                    0{i + 1}
                  </div>
                  <h3 className="font-bold text-white text-lg mb-2">{r.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{r.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Jenis pemasangan ── */}
      <section id="layanan" className="section-padding bg-surface border-y border-border">
        <div className="container-max">
          <ScrollReveal>
            <div className="label-tag">Jenis pemasangan</div>
            <h2 className="section-title">Kami pasang CCTV di berbagai tempat</h2>
            <p className="section-subtitle">
              Denah dan kebutuhan setiap tempat berbeda. Survei lokasi menentukan
              jumlah kamera dan posisi yang tepat.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {SERVICES.map((s, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="card text-center h-full hover:border-accent/40 hover:-translate-y-1 transition-all duration-200">
                  <div className="flex justify-center mb-4">{s.icon}</div>
                  <h3 className="font-bold text-white mb-2">{s.label}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{s.desc}</p>
                  <p className="mt-3 text-sm"><Link href={s.href} className="text-accent hover:underline">{s.linkText}</Link></p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-text-secondary leading-relaxed">
            CCTV Anda sudah terpasang? Kami juga melayani{" "}
            <Link href="/jasa-service-cctv/" className="text-accent hover:underline">servis CCTV</Link>,{" "}
            <Link href="/tambah-kamera-cctv/" className="text-accent hover:underline">tambah kamera</Link>, dan{" "}
            <Link href="/pindah-lokasi-cctv/" className="text-accent hover:underline">pindah kamera</Link>.
          </p>
        </div>
      </section>

      {/* ── Galeri pekerjaan ── */}
      <section id="hasil-pekerjaan" className="section-padding">
        <div className="container-max">
          <ScrollReveal>
            <div className="label-tag">Hasil pekerjaan</div>
            <h2 className="section-title">Dari lokasi yang pernah kami kerjakan</h2>
            <p className="section-subtitle">
              Foto monitor dan rekaman dari pekerjaan tim kami. Jumlah dan jenis kamera di
              foto berbeda-beda, jadi jangan dijadikan patokan isi paket.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {GALLERY.map((photo) => <ContentFigure key={photo.src} {...photo} width={800} height={450} />)}
          </div>
        </div>
      </section>

      {/* ── Cara kerja ── */}
      <section id="cara-kerja" className="section-padding bg-surface border-y border-border">
        <div className="container-max">
          <ScrollReveal>
            <div className="label-tag">Cara kerja</div>
            <h2 className="section-title">Dari hubungi hingga kamera aktif</h2>
            <p className="section-subtitle">
              Empat langkah yang kami kerjakan untuk setiap pemasangan CCTV.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {HOW_IT_WORKS.map((step, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="relative card h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 bg-accent/10 rounded-lg">{step.icon}</div>
                    <span className="text-4xl font-extrabold text-border select-none self-center">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="font-bold text-white mb-2 leading-snug">{step.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="mt-8 max-w-3xl">
            <p className="text-text-secondary leading-relaxed">
              Pernah ada pelanggan yang awalnya meminta 2 kamera. Setelah survei,
              jumlahnya kami naikkan menjadi 4 supaya tidak ada area yang luput
              dari kamera. Karena itu jumlah kamera kami tentukan setelah{" "}
              <Link href="/survei-lokasi-gratis/" className="text-accent hover:underline">survei lokasi gratis</Link>, dan disesuaikan dengan budget Anda.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Perbandingan merek ── */}
      <section id="pilih-merek" className="section-padding">
        <div className="container-max">
          <ScrollReveal>
            <div className="label-tag">Pilih merek</div>
            <h2 className="section-title">Loewix, HiLook, atau Hikvision?</h2>
            <p className="section-subtitle">
              Mulai dari dua pertanyaan: apakah Anda perlu gambar berwarna di malam hari, dan
              berapa lama garansi yang Anda inginkan. Untuk pintu depan dan carport, kami
              menyarankan kamera yang merekam warna di malam hari.
            </p>
          </ScrollReveal>
          <div className="mt-8 overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Perbandingan paket CCTV 4 kamera Loewix, HiLook, dan Hikvision 2MP</caption>
              <thead className="bg-surface text-white">
                <tr>
                  <th scope="col" className="px-3 py-3 sm:px-4">Seri</th>
                  <th scope="col" className="px-3 py-3 sm:px-4">Garansi unit</th>
                  <th scope="col" className="px-3 py-3 sm:px-4">4 kamera terpasang</th>
                </tr>
              </thead>
              <tbody className="text-text-secondary">
                {brandRows.map((row) => (
                  <tr key={row.id} className="border-t border-border">
                    <th scope="row" className="px-3 py-3 sm:px-4 align-top font-normal">
                      <Link href={`/paket-cctv/${row.id}/`} className="font-semibold text-accent hover:underline">{row.name}</Link>
                      <span className="mt-1 block text-text-secondary leading-relaxed">{row.note}</span>
                    </th>
                    <td className="px-3 py-3 sm:px-4 align-top whitespace-nowrap">{row.warranty}</td>
                    <td className="px-3 py-3 sm:px-4 align-top whitespace-nowrap font-bold text-white">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-sm text-text-secondary leading-relaxed">
            Butuh melihat lebih jauh dari 10 meter? Bandingkan seri 5MP:{" "}
            <Link href="/paket-cctv/hilook-5mp/" className="text-accent hover:underline">HiLook 5MP</Link> dan{" "}
            <Link href="/paket-cctv/hikvision-5mp/" className="text-accent hover:underline">Hikvision 5MP</Link>. Penjelasannya ada di{" "}
            <Link href="/blog/perbedaan-cctv-2mp-dan-5mp/" className="text-accent hover:underline">beda CCTV 2MP dan 5MP</Link>.
          </p>
        </div>
      </section>

      {/* ── Cuplikan paket ── */}
      <section id="paket" className="section-padding bg-surface border-y border-border">
        <div className="container-max">
          <ScrollReveal>
            <div className="label-tag">Paket tersedia</div>
            <h2 className="section-title">Cuplikan paket CCTV</h2>
            <p className="section-subtitle">
              Paket 2, 4, 8, dan 16 kamera dari Loewix, HiLook, dan Hikvision.
              Semua harga sudah termasuk kamera, DVR, hard disk, kabel,
              pemasangan, dan setting ke HP.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {previewSeries.map((series, i) => (
              <ScrollReveal key={series.id} delay={i * 80}>
                <PackageSeriesCard
                  series={series}
                  detailHref={`/paket-cctv/${series.id}/`}
                  description={
                    series.id === "loewix-2mp"
                      ? "Gambar tetap berwarna di malam hari, dengan rekam suara satu arah. Sudah termasuk power supply, konektor, dan setting ke HP."
                      : undefined
                  }
                />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-6 text-sm text-text-secondary text-center max-w-2xl mx-auto">
            Lihat isi paket menurut jumlah kamera:{" "}
            <Link href="/harga-pasang-cctv-2-kamera/" className="text-accent hover:underline">2 kamera</Link>,{" "}
            <Link href="/harga-pasang-cctv-4-kamera/" className="text-accent hover:underline">4 kamera</Link>,{" "}
            <Link href="/harga-pasang-cctv-8-kamera/" className="text-accent hover:underline">8 kamera</Link>, dan{" "}
            <Link href="/harga-pasang-cctv-16-kamera/" className="text-accent hover:underline">16 kamera</Link>. Perbandingan
            semua seri ada di halaman{" "}
            <Link href="/harga-pasang-cctv/" className="text-accent hover:underline">
              harga pasang CCTV per jumlah kamera
            </Link>
            .
          </ScrollReveal>

          <ScrollReveal className="mt-8 text-center">
            <Link href="/paket-cctv/" id="packages-cta-link" className="btn-outline">
              Lihat tabel harga semua paket CCTV
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Biaya di luar paket ── */}
      <section id="biaya-tambahan" className="section-padding">
        <div className="container-max">
          <ScrollReveal>
            <div className="max-w-3xl">
              <div className="label-tag">Biaya tambahan</div>
              <h2 className="section-title">Kapan biayanya lebih dari harga paket?</h2>
              <p className="mt-4 text-text-secondary leading-relaxed">
                Saat kabel yang dibutuhkan lebih panjang dari jatah paket. Kelebihannya
                dihitung <strong className="text-white">{coaxial.priceFormatted} per meter</strong>.
                Di rumah biasa dan ruko dua lantai ini jarang banyak. Di gudang, kantor, atau
                rumah yang luas, sebaiknya dihitung sejak survei.
              </p>
            </div>
          </ScrollReveal>
          <div className="mt-6 max-w-3xl overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Jatah kabel paket Loewix 2MP menurut jumlah kamera</caption>
              <thead className="bg-surface text-white">
                <tr>
                  <th scope="col" className="px-4 py-3">Paket Loewix 2MP</th>
                  <th scope="col" className="px-4 py-3">Jatah kabel</th>
                </tr>
              </thead>
              <tbody className="text-text-secondary">
                {cableRows.map((row) => (
                  <tr key={row.cameras} className="border-t border-border">
                    <th scope="row" className="px-4 py-3 font-medium">{row.cameras} kamera</th>
                    <td className="px-4 py-3 text-white">{row.cable}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-text-secondary leading-relaxed">
            Sudah punya kamera dan DVR sendiri? Jasa pasangnya {LABOR_ONLY_PER_CAMERA_FORMATTED} per
            kamera, dan bahannya dihitung terpisah. Rinciannya ada di{" "}
            <Link href="/harga-pasang-cctv/" className="text-accent hover:underline">halaman harga</Link>.
          </p>
        </div>
      </section>

      {/* ── Area layanan ── */}
      <section id="area-layanan" className="section-padding bg-surface border-y border-border">
        <div className="container-max">
          <ScrollReveal>
            <div className="max-w-3xl">
              <div className="label-tag">Area layanan</div>
              <h2 className="section-title">Kami datang ke seluruh Jabodetabek</h2>
              <ul className="mt-6 flex flex-wrap gap-3">
                {CITIES.map((city) => <li key={city} className="rounded-full border border-border bg-bg px-4 py-2 text-sm font-semibold text-white">{city}</li>)}
              </ul>
              <p className="mt-6 text-text-secondary leading-relaxed">
                Penjelasan per wilayah:{" "}
                {AREAS.flatMap(({ slug }) => localPages(slug)).filter(({ path }) => path !== PAGES.areaCiledug.path).map((page, index, list) => (
                  <Fragment key={page.path}>
                    {index > 0 && (index === list.length - 1 ? ", dan " : ", ")}
                    <Link href={page.path} className="text-accent hover:underline">{page.name}</Link>
                  </Fragment>
                ))}
                .
              </p>
              <p className="mt-4 text-text-secondary leading-relaxed">
                Kantor kami di <Link href="/jasa-pasang-cctv-ciledug/" className="text-accent hover:underline">Ciledug</Link>, Kota Tangerang. Survei gratis dan tanpa biaya transport
                di lima wilayah itu. Anda juga tidak wajib memesan setelahnya. Lihat{" "}
                <Link href="/area/" className="text-accent hover:underline">daftar area layanan</Link> atau baca{" "}
                <Link href="/survei-lokasi-gratis/" className="text-accent hover:underline">persiapan sebelum survei</Link>.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Kapan tidak perlu jasa kami ── */}
      <section id="tidak-perlu" className="section-padding">
        <div className="container-max">
          <ScrollReveal>
            <div className="max-w-3xl">
              <div className="label-tag">Jujur</div>
              <h2 className="section-title">Kapan Anda tidak perlu jasa kami</h2>
              <div className="mt-6 p-6 card border-l-2 border-l-accent">
                <p className="text-text-secondary leading-relaxed">
                  Kalau Anda hanya butuh satu kamera di dalam ruangan dan tidak
                  keberatan mengatur sendiri, kamera WiFi yang dijual di
                  marketplace sudah cukup (lihat <Link href="/blog/cctv-wifi-vs-kabel/" className="text-accent hover:underline">beda CCTV WiFi dan kabel</Link>). Tidak perlu teknisi, tidak perlu
                  kabel ke DVR. Jasa kami lebih masuk akal jika Anda memasang beberapa
                  titik kamera, membutuhkan rekaman tersimpan di DVR, atau tidak
                  ingin berurusan dengan konfigurasi sendiri.
                </p> <WirelessNote />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="section-padding bg-surface border-y border-border" aria-labelledby="faq-heading">
        <div className="container-max">
          <ScrollReveal>
            <div className="label-tag">FAQ</div>
            <h2 id="faq-heading" className="section-title">
              Pertanyaan yang sering muncul
            </h2>
          </ScrollReveal>
          <div className="mt-10 max-w-3xl">
            <FaqAccordion items={HOME_FAQ} />
          </div>
        </div>
      </section>

      {/* ── Panduan terbaru ── */}
      <section id="panduan" className="section-padding">
        <div className="container-max">
          <ScrollReveal>
            <div className="label-tag">Panduan</div>
            <h2 className="section-title">Bacaan sebelum memilih kamera</h2>
          </ScrollReveal>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {latestArticles.map(({ slug, title, summary }) => (
              <li key={slug} className="card">
                <h3 className="font-bold text-white text-lg"><Link href={articlePath(slug)} className="hover:underline">{title}</Link></h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">{summary}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm"><Link href="/blog/" className="text-accent hover:underline">Semua panduan CCTV</Link></p>
        </div>
      </section>

      {/* ── Form penawaran ── */}
      <section id="penawaran" className="section-padding bg-surface border-y border-border">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <ScrollReveal>
              <div className="label-tag">Minta penawaran</div>
              <h2 className="section-title">Ceritakan kebutuhan Anda</h2>
              <p className="section-subtitle mt-3">
                Isi form berikut. Tombol kirim akan membuka WhatsApp dengan
                pesan yang sudah terisi. Kami akan membalas untuk menjadwalkan
                survei lokasi gratis.
              </p>
              <div className="mt-8 space-y-3 text-sm text-text-secondary">
                <p className="flex items-center gap-3">
                  <IconCheck />
                  Survei lokasi gratis, dijadwalkan lewat WhatsApp
                </p>
                <p className="flex items-center gap-3">
                  <IconCheck />
                  Harga paket sudah termasuk pemasangan dan setting ke HP
                </p>
                <p className="flex items-center gap-3">
                  <IconCheck />
                  Melayani seluruh wilayah Jabodetabek
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <div className="card">
                <QuoteForm />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Lokasi ── */}
      <section id="lokasi" className="section-padding">
        <div className="container-max">
          <ScrollReveal>
            <div className="label-tag">Lokasi</div>
            <h2 className="section-title">Kantor kami</h2>
          </ScrollReveal>
          <ScrollReveal delay={100} className="mt-8">
            <div className="card max-w-md hover:border-accent/40 transition-colors">
              <h3 className="font-bold text-white text-lg mb-1">{LOCATION.name}</h3>
              <div className="flex items-start gap-2 mt-3 text-text-secondary text-sm">
                <IconMapPin />
                <address className="not-italic leading-relaxed">
                  {LOCATION.fullAddress}
                </address>
              </div>
              <p className="mt-3 text-sm text-text-secondary">
                <span className="text-accent font-semibold">{LOCATION.openingHours}</span>
                {" "}· Tel: {CONTACT.phone}
              </p>
              <a
                href={LOCATION.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="maps-link-kantor"
                className="btn-outline mt-5 inline-flex"
              >
                <IconMapPin />
                Buka di Google Maps
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
