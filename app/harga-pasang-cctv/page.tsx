import { WirelessNote } from "@/components/WirelessNote";
import Link from "next/link";
import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE, WARRANTY } from "@/content/site";
import {
  SERIES,
  PAYMENT_NOTES,
  EXTRA_CABLE,
  getPackage,
  LABOR_ONLY_PER_CAMERA_FORMATTED,
  LABOR_ONLY_MATERIALS,
} from "@/content/packages";
import { PRICE_PAGE_FAQ } from "@/content/faq";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.hargaPasang);

const pageUrl = `${SITE.url}${PAGES.hargaPasang.path}`;

// Jumlah kamera yang ditampilkan di tabel ringkas. Tabel lengkap 2 sampai 16 ada di /paket-cctv/.
const CAMERA_COUNTS = [2, 4, 8, 16] as const;

// Semua angka diambil dari content/packages.ts.
const cheapest = getPackage("loewix-2mp", 2);
const largest = getPackage("hikvision-5mp", 16);
const [coaxial] = EXTRA_CABLE;

// Isi DVR, hard disk, dan jatah kabel per jumlah kamera.
// Polanya sama untuk semua seri (lihat rincian di references/stats.md), jadi diambil dari paket Loewix.
const CONTENT_ROWS = CAMERA_COUNTS.map((cameras) => getPackage("loewix-2mp", cameras));

// Schema JSON-LD: WebPage, BreadcrumbList, FAQPage. Tanpa Product/Offer (keputusan brief).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: PAGES.hargaPasang.title,
      description: PAGES.hargaPasang.description,
      inLanguage: "id-ID",
      dateModified: PAGES.hargaPasang.lastModified,
      publisher: { "@id": `${SITE.url}/#localbusiness` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: "Rincian Harga", item: pageUrl },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: PRICE_PAGE_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

function IconCheck() {
  return (
    <svg className="w-4 h-4 mt-1 text-accent flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

export default function HargaPasangCCTV() {
  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Spacer untuk fixed navbar */}
      <div className="h-16" aria-hidden="true" />

      {/* ── Breadcrumb ── */}
      <nav
        aria-label="Breadcrumb"
        className="container-max px-4 sm:px-6 lg:px-8 py-4 text-sm text-text-secondary"
      >
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-white transition-colors">
              Beranda
            </Link>
          </li>
          <li aria-hidden="true">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </li>
          <li>
            <span className="text-white font-semibold">Rincian Harga</span>
          </li>
        </ol>
      </nav>

      <article>
        {/* ── Header halaman ── */}
        <section className="section-padding pt-8">
          <div className="container-max max-w-3xl">
            <div className="label-tag">Daftar harga</div>
            <h1 className="section-title text-4xl sm:text-5xl">
              Harga Pasang CCTV:
              <span className="text-accent"> Rincian Biaya 2 sampai 16 Kamera</span>
            </h1>
            <div className="mt-6 space-y-4 text-text-secondary leading-relaxed">
              <p>
                Harga pasang CCTV di {SITE.name} mulai{" "}
                <span className="font-bold text-white">{cheapest.priceFormatted}</span>{" "}
                untuk 2 kamera Loewix 2MP. Harga itu sudah termasuk kamera, DVR,
                hard disk, kabel, pemasangan, dan setting ke HP. Paket terbesar
                di situs ini, 16 kamera Hikvision 5MP, seharga{" "}
                {largest.priceFormatted}.
              </p>
              <p>
                Semua angka di halaman ini adalah harga total terpasang, bukan
                harga kamera saja. Berlaku untuk wilayah Jabodetabek, dan survei
                lokasi gratis.
              </p>
            </div>
          </div>
        </section>

        {/* ── Tabel harga per jumlah kamera ── */}
        <section id="harga-per-kamera" className="section-padding pt-0">
          <div className="container-max">
            <ScrollReveal>
              <h2 className="text-2xl font-extrabold text-white mb-3">
                Harga pasang CCTV per jumlah kamera
              </h2>
              <p className="text-text-secondary leading-relaxed max-w-3xl mb-6">
                Tabel ini memuat empat jumlah kamera yang paling sering
                ditanyakan. Kolom menunjukkan merek dan resolusi, baris
                menunjukkan jumlah kamera. Harga untuk 3, 5, 6, sampai 15 kamera
                ada di{" "}
                <Link href="/paket-cctv/" className="text-accent hover:underline">
                  tabel lengkap paket CCTV 2 sampai 16 kamera
                </Link>
                . Isi paket terkecil dan kapan 2 kamera sudah cukup dibahas di{" "}
                <Link href="/harga-pasang-cctv-2-kamera/" className="text-accent hover:underline">
                  rincian harga pasang CCTV 2 kamera
                </Link>
                . Untuk rumah dan ruko dua lantai, lihat{" "}
                <Link href="/harga-pasang-cctv-4-kamera/" className="text-accent hover:underline">
                  rincian paket CCTV 4 kamera
                </Link>
                . Untuk pilihan delapan titik, lihat{" "}
                <Link href="/harga-pasang-cctv-8-kamera/" className="text-accent hover:underline">
                  rincian paket CCTV 8 kamera
                </Link>
                . Untuk gudang, pabrik, atau bangunan luas, lihat{" "}
                <Link href="/harga-pasang-cctv-16-kamera/" className="text-accent hover:underline">
                  rincian paket CCTV 16 kamera
                </Link>
                .
              </p>
            </ScrollReveal>

            <ScrollReveal>
              <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full min-w-[640px] text-sm text-left">
                  <caption className="sr-only">
                    Harga CCTV terpasang untuk 2, 4, 8, dan 16 kamera per merek dan resolusi
                  </caption>
                  <thead className="bg-surface text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Jumlah kamera
                      </th>
                      {SERIES.map((series) => (
                        <th key={series.id} scope="col" className="px-4 py-3 font-semibold">
                          {series.title}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="text-text-secondary">
                    {CAMERA_COUNTS.map((cameras) => (
                      <tr key={cameras} className="border-t border-border">
                        <th scope="row" className="px-4 py-3 font-semibold text-white">
                          {cameras} kamera
                        </th>
                        {SERIES.map((series) => (
                          <td key={series.id} className="px-4 py-3 whitespace-nowrap">
                            {getPackage(series.id, cameras).priceFormatted}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollReveal>

            <ScrollReveal className="mt-8 max-w-3xl">
              <figure>
                <Image
                  src="/images/monitor-cctv-rumah-16-kamera-bekasi.webp"
                  alt="Monitor di rumah pelanggan di Bekasi menampilkan rekaman banyak kamera CCTV sekaligus, termasuk halaman depan, kamar, dan kolam renang"
                  width={832}
                  height={470}
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="w-full h-auto rounded-lg border border-border"
                />
                <figcaption className="mt-2 text-sm text-text-secondary">
                  Tampilan rekaman di monitor rumah pelanggan di Bekasi, hasil
                  pemasangan tim kami.
                </figcaption>
              </figure>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Isi harga ── */}
        <section id="isi-harga" className="section-padding bg-surface border-y border-border">
          <div className="container-max max-w-3xl">
            <ScrollReveal>
              <h2 className="text-2xl font-extrabold text-white mb-4">
                Apa saja yang termasuk dalam harga
              </h2>
              <p className="text-text-secondary leading-relaxed mb-4">
                Setiap paket di tabel atas sudah berisi semua yang dibutuhkan
                agar kamera merekam dan bisa dilihat dari HP:
              </p>
              <ul className="space-y-2 text-text-secondary">
                {[
                  "Kamera sesuai jumlah paket",
                  "DVR dengan jumlah channel sesuai paket",
                  "Hard disk untuk menyimpan rekaman",
                  "Power supply dan konektor",
                  "Kabel coaxial, jatah 20 meter per kamera",
                  "Pemasangan oleh teknisi kami",
                  "Setting ke HP, lalu diajari cara melihat rekaman",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <IconCheck />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-text-secondary leading-relaxed mt-6 mb-4">
                Kapasitas DVR, hard disk, dan jatah kabel naik mengikuti jumlah
                kamera. Polanya sama untuk semua merek:
              </p>
            </ScrollReveal>

            <ScrollReveal>
              <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full min-w-[420px] text-sm text-left">
                  <caption className="sr-only">
                    Kapasitas DVR, hard disk, dan jatah kabel per jumlah kamera
                  </caption>
                  <thead className="bg-bg/60 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Jumlah kamera</th>
                      <th scope="col" className="px-4 py-3 font-semibold">DVR</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Hard disk</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Jatah kabel</th>
                    </tr>
                  </thead>
                  <tbody className="text-text-secondary">
                    {CONTENT_ROWS.map((pkg) => (
                      <tr key={pkg.cameras} className="border-t border-border">
                        <th scope="row" className="px-4 py-3 font-semibold text-white">
                          {pkg.cameras} kamera
                        </th>
                        <td className="px-4 py-3">{pkg.dvr}</td>
                        <td className="px-4 py-3">{pkg.hdd}</td>
                        <td className="px-4 py-3">{pkg.cable}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollReveal>

            <ScrollReveal className="mt-8">
              <figure>
                <Image
                  src="/images/ilustrasi-isi-paket-cctv.webp"
                  alt="Ilustrasi isi paket CCTV: beberapa kamera bullet dan dome, DVR, kotak power supply, gulungan kabel, dan konektor"
                  width={960}
                  height={524}
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="w-full h-auto rounded-lg border border-border"
                />
                <figcaption className="mt-2 text-sm text-text-secondary">
                  Ilustrasi. Merek dan jumlah barang di gambar tidak sama persis
                  dengan isi paket.
                </figcaption>
              </figure>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Faktor yang mengubah harga ── */}
        <section id="faktor-harga" className="section-padding">
          <div className="container-max max-w-3xl">
            <ScrollReveal>
              <h2 className="text-2xl font-extrabold text-white mb-4">
                Yang membuat harga akhir berubah
              </h2>
              <p className="text-text-secondary leading-relaxed mb-4">
                Harga di tabel adalah titik awal. Total yang Anda bayar
                ditentukan oleh empat hal:
              </p>
              <ol className="space-y-3 text-text-secondary leading-relaxed list-decimal pl-5">
                <li>
                  <span className="text-white font-semibold">Jumlah kamera.</span>{" "}
                  Setiap kamera tambahan ikut menambah kabel, konektor, dan
                  kadang kapasitas DVR.
                </li>
                <li>
                  <span className="text-white font-semibold">Merek dan resolusi.</span>{" "}
                  Di jumlah kamera yang sama, harga tiap seri berbeda, seperti
                  terlihat di tabel atas.
                </li>
                <li>
                  <span className="text-white font-semibold">Kabel di luar jatah.</span>{" "}
                  Kabel yang melebihi 20 meter per kamera dihitung{" "}
                  {coaxial.priceFormatted} per meter untuk coaxial RG59+P.
                </li>
                <li>
                  <span className="text-white font-semibold">Kondisi lokasi.</span>{" "}
                  Dinilai teknisi saat survei gratis.
                </li>
              </ol>
              <p className="text-text-secondary leading-relaxed mt-6">
                Saran kami: ukur jarak kabel dulu sebelum memilih paket. Hitung
                dari tempat DVR ke titik kamera yang paling jauh. Dari pemasangan
                yang sudah kami kerjakan, jatah kabel paket biasanya cukup untuk
                rumah ukuran 6x15 meter. Ruko dua lantai biasanya juga cukup,
                tergantung letak DVR, dan kalaupun lebih, kelebihannya tidak
                banyak. Tambahan kabel yang lebih banyak biasanya muncul di ruko
                empat lantai, serta rumah, kantor, atau gudang yang luas.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Memilih merek dan resolusi ── */}
        <section id="merek-resolusi" className="section-padding bg-surface border-y border-border">
          <div className="container-max max-w-3xl">
            <ScrollReveal>
              <h2 className="text-2xl font-extrabold text-white mb-4">
                Memilih merek dan resolusi
              </h2>
              <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>
                  Garansi unit berbeda per merek: Loewix {WARRANTY.loewix},
                  HiLook dan Hikvision {WARRANTY.hikvision}. HiLook adalah
                  merek di bawah Hikvision.
                </p>
                <p>
                  Perkiraan jarak pandang jernih dari pengalaman lapangan kami:
                  kamera 2MP sekitar 10 meter ke depan, kamera 5MP sekitar 15
                  sampai 20 meter. Angka ini perkiraan, bukan spesifikasi pabrik.
                </p>
                <p>
                  Gambar berwarna di malam hari (ColorVu) dan rekam suara 1 arah
                  hanya ada di{" "}
                  <Link href="/paket-cctv/loewix-2mp/" className="text-accent hover:underline">
                    paket CCTV Loewix 2MP ColorVu
                  </Link>
                  . Untuk HiLook dan Hikvision, rincian tiap paket ada di
                  halaman{" "}
                  <Link href="/paket-cctv/hilook-2mp/" className="text-accent hover:underline">
                    paket CCTV HiLook 2MP Full HD
                  </Link>{" "}
                  dan{" "}
                  <Link href="/paket-cctv/hikvision-2mp/" className="text-accent hover:underline">
                    paket CCTV Hikvision 2MP Full HD
                  </Link>
                  , beserta pilihan 5MP masing-masing.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Jasa pasang saja ── */}
        <section id="jasa-pasang-saja" className="section-padding">
          <div className="container-max max-w-3xl">
            <ScrollReveal>
              <h2 className="text-2xl font-extrabold text-white mb-4">
                Harga jasa pasang saja (perangkat dari Anda)
              </h2>
              <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>
                  Kalau kamera dan DVR sudah Anda beli sendiri, kami bisa
                  memasangnya. Ongkos pemasangan{" "}
                  <span className="font-bold text-white">
                    {LABOR_ONLY_PER_CAMERA_FORMATTED} per kamera
                  </span>
                  . Angka ini hanya ongkos kerja. Bahan yang dipakai dihitung
                  terpisah dengan harga satuan berikut:
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal className="mt-6">
              <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full min-w-[420px] text-sm text-left">
                  <caption className="sr-only">Harga satuan bahan untuk jasa pasang saja</caption>
                  <thead className="bg-surface text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Bahan</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Harga</th>
                    </tr>
                  </thead>
                  <tbody className="text-text-secondary">
                    {LABOR_ONLY_MATERIALS.map((m) => (
                      <tr key={m.item} className="border-t border-border">
                        <th scope="row" className="px-4 py-3 font-normal">{m.item}</th>
                        <td className="px-4 py-3 whitespace-nowrap">
                          {m.priceFormatted} {m.unit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollReveal>

            <ScrollReveal className="mt-6">
              <p className="text-text-secondary leading-relaxed">
                Di paket kami, setiap kamera memakai 2 konektor. Jumlah kabel
                dan ukuran power supply mengikuti jarak dan jumlah kamera.
                Pemasangan oleh tim kami bergaransi 3 bulan, baik untuk paket
                maupun jasa pasang saja. Menambah titik di CCTV yang sudah ada? Baca{" "}
                <Link href="/tambah-kamera-cctv/" className="text-accent hover:underline">
                  cara tambah kamera CCTV
                </Link>
                .
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Lebih dari 16 kamera ── */}
        <section id="lebih-16-kamera" className="section-padding bg-surface border-y border-border">
          <div className="container-max max-w-3xl">
            <ScrollReveal>
              <h2 className="text-2xl font-extrabold text-white mb-4">
                Butuh lebih dari 16 kamera
              </h2>
              <p className="text-text-secondary leading-relaxed">
                Paket di situs ini berhenti di 16 kamera. Untuk kebutuhan di
                atas itu, penawaran ditentukan setelah survei lokasi. Di gudang
                atau pabrik, survei mengecek ketinggian pemasangan, jarak dan
                jalur kabel, sumber listrik, titik buta, dan jaringan internet.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Survei dan cara bayar ── */}
        <section id="survei-bayar" className="section-padding">
          <div className="container-max max-w-3xl">
            <ScrollReveal>
              <h2 className="text-2xl font-extrabold text-white mb-4">
                Survei gratis dan cara bayar
              </h2>
              <p className="text-text-secondary leading-relaxed mb-4">
                Teknisi datang untuk melihat denah dan jalur kabel sebelum
                pemasangan, tanpa biaya. Yang diperiksa dan yang perlu disiapkan
                kami tulis di{" "}
                <Link href="/survei-lokasi-gratis/" className="text-accent hover:underline">
                  halaman survei lokasi
                </Link>
                . Daftar kota yang kami datangi ada di
                halaman{" "}
                <Link href="/area/" className="text-accent hover:underline">
                  area survei pasang CCTV
                </Link>
                . Pembayaran paket diatur seperti ini:
              </p>
              <ul className="space-y-2 text-text-secondary">
                {PAYMENT_NOTES.map((note) => (
                  <li key={note} className="flex items-start gap-2">
                    <IconCheck />
                    {note}
                  </li>
                ))}
              </ul>
              <p className="text-text-secondary leading-relaxed mt-4">
                Untuk menjadwalkan survei,{" "}
                <Link href="/kontak/" className="text-accent hover:underline">
                  hubungi tim kami
                </Link>{" "}
                lewat WhatsApp atau telepon.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Kapan tidak perlu jasa kami ── */}
        <section id="tidak-perlu" className="section-padding pt-0">
          <div className="container-max max-w-3xl">
            <ScrollReveal>
              <h2 className="text-2xl font-extrabold text-white mb-4">
                Kapan Anda tidak perlu jasa kami
              </h2>
              <div className="p-6 card border-l-2 border-l-accent">
                <p className="text-text-secondary leading-relaxed">
                  Kalau Anda hanya butuh satu kamera di dalam ruangan dan tidak
                  keberatan mengatur sendiri, kamera WiFi yang dijual bebas sudah
                  cukup. Tidak perlu teknisi, tidak perlu kabel. Jasa kami lebih
                  masuk akal jika Anda memasang beberapa titik kamera,
                  membutuhkan rekaman tersimpan di DVR, atau tidak ingin
                  berurusan dengan konfigurasi sendiri.
                </p> <WirelessNote />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq-harga" className="section-padding bg-surface border-y border-border" aria-labelledby="faq-harga-heading">
          <div className="container-max">
            <ScrollReveal>
              <div className="label-tag">FAQ</div>
              <h2 id="faq-harga-heading" className="section-title">
                Pertanyaan seputar biaya pemasangan
              </h2>
            </ScrollReveal>
            <div className="mt-10 max-w-3xl">
              <FaqAccordion items={PRICE_PAGE_FAQ} />
            </div>
          </div>
        </section>

        {/* ── Penutup dan CTA ── */}
        <section id="cta-harga" className="section-padding">
          <div className="container-max text-center max-w-2xl">
            <ScrollReveal>
              <h2 className="section-title">Minta hitungan untuk lokasi Anda</h2>
              <p className="section-subtitle mx-auto mt-3">
                Harga pasang CCTV di tabel sudah mencakup alat, kabel, dan
                pemasangan. Kirim jenis tempat, perkiraan jumlah kamera, dan
                area Anda lewat WhatsApp, lalu kami jadwalkan survei gratis.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8">
                <WhatsAppButton
                  message="Halo, saya ingin tahu harga pasang CCTV untuk lokasi saya."
                  id="harga-cta-whatsapp-btn"
                  className="btn-primary justify-center"
                >
                  Tanya via WhatsApp
                </WhatsAppButton>
                <Link href="/paket-cctv/" id="harga-paket-link" className="btn-outline justify-center">
                  Lihat semua paket
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </article>
    </>
  );
}
