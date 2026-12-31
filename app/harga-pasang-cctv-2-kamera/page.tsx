import { WirelessNote } from "@/components/WirelessNote";
import Link from "next/link";
import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE, WARRANTY } from "@/content/site";
import { SERIES, PAYMENT_NOTES, EXTRA_CABLE, getPackage, formatRupiah } from "@/content/packages";
import { TWO_CAMERA_FAQ } from "@/content/faq";
import { PAGES, buildMetadata } from "@/content/seo";

const page = PAGES.hargaPasang2Kamera;

export const metadata = buildMetadata(page);

const pageUrl = `${SITE.url}${page.path}`;

// Semua angka diambil dari content/packages.ts.
const cheapest = getPackage("loewix-2mp", 2);
const highest = getPackage("hikvision-5mp", 2);
const [coaxial] = EXTRA_CABLE;
const [payment2to8] = PAYMENT_NOTES;

// Baris tabel: harga 2 kamera, harga 4 kamera, dan selisihnya per seri.
const ROWS = SERIES.map((series) => {
  const two = getPackage(series.id, 2);
  const four = getPackage(series.id, 4);
  return {
    series,
    two,
    four,
    difference: formatRupiah(four.price - two.price),
  };
});

// Schema JSON-LD: WebPage, BreadcrumbList, FAQPage. Tanpa Product/Offer (keputusan brief).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: page.title,
      description: page.description,
      inLanguage: "id-ID",
      dateModified: page.lastModified,
      publisher: { "@id": `${SITE.url}/#localbusiness` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: "Rincian Harga", item: `${SITE.url}${PAGES.hargaPasang.path}` },
        { "@type": "ListItem", position: 3, name: "2 Kamera", item: pageUrl },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: TWO_CAMERA_FAQ.map((item) => ({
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

function Chevron() {
  return (
    <li aria-hidden="true">
      <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
      </svg>
    </li>
  );
}

export default function HargaPasangCCTV2Kamera() {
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
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-white transition-colors">
              Beranda
            </Link>
          </li>
          <Chevron />
          <li>
            <Link href={PAGES.hargaPasang.path} className="hover:text-white transition-colors">
              Rincian Harga
            </Link>
          </li>
          <Chevron />
          <li>
            <span className="text-white font-semibold">2 Kamera</span>
          </li>
        </ol>
      </nav>

      <article>
        {/* ── Header halaman ── */}
        <section className="section-padding pt-8">
          <div className="container-max max-w-3xl">
            <div className="label-tag">Paket 2 kamera</div>
            <h1 className="section-title text-4xl sm:text-5xl">
              Harga Pasang CCTV 2 Kamera,
              <span className="text-accent"> Sudah Termasuk DVR dan Kabel</span>
            </h1>
            <div className="mt-6 space-y-4 text-text-secondary leading-relaxed">
              <p>
                Biaya pasang CCTV 2 kamera di {SITE.name} mulai{" "}
                <span className="font-bold text-white">{cheapest.priceFormatted}</span>{" "}
                untuk Loewix 2MP, dan paling tinggi {highest.priceFormatted} untuk
                Hikvision 5MP. Semua harga sudah termasuk 2 kamera, DVR{" "}
                {cheapest.dvr}, hard disk {cheapest.hdd}, kabel {cheapest.cable},
                power supply, konektor, pemasangan, dan setting ke HP.
              </p>
              <p>
                Paket 2 kamera adalah paket terkecil kami. Halaman ini membahas
                isinya, tempat yang cukup dengan 2 kamera, dan kapan lebih masuk
                akal langsung memilih 4 kamera. Berlaku untuk wilayah
                Jabodetabek, dengan survei lokasi gratis.
              </p>
            </div>
          </div>
        </section>

        {/* ── Tabel harga per merek ── */}
        <section id="harga-per-merek" className="section-padding pt-0">
          <div className="container-max">
            <ScrollReveal>
              <h2 className="text-2xl font-extrabold text-white mb-3">
                Harga paket 2 kamera per merek
              </h2>
              <p className="text-text-secondary leading-relaxed max-w-3xl mb-6">
                Tabel ini juga memuat harga 4 kamera di merek yang sama, supaya
                selisihnya langsung terlihat. Kapasitas DVR, hard disk, dan
                jatah kabel di paket 2 kamera sama untuk semua merek. Yang
                berbeda adalah merek dan resolusi kamera serta DVR-nya.
              </p>
            </ScrollReveal>

            <ScrollReveal>
              <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full min-w-[640px] text-sm text-left">
                  <caption className="sr-only">
                    Harga paket CCTV 2 kamera dan 4 kamera terpasang per merek, beserta selisih dan garansi
                  </caption>
                  <thead className="bg-surface text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Merek dan resolusi</th>
                      <th scope="col" className="px-4 py-3 font-semibold">2 kamera</th>
                      <th scope="col" className="px-4 py-3 font-semibold">4 kamera</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Selisih</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Garansi unit</th>
                    </tr>
                  </thead>
                  <tbody className="text-text-secondary">
                    {ROWS.map(({ series, two, four, difference }) => (
                      <tr key={series.id} className="border-t border-border">
                        <th scope="row" className="px-4 py-3 font-semibold text-white">
                          {series.title}
                        </th>
                        <td className="px-4 py-3 whitespace-nowrap font-bold text-white">
                          {two.priceFormatted}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">{four.priceFormatted}</td>
                        <td className="px-4 py-3 whitespace-nowrap">{difference}</td>
                        <td className="px-4 py-3 whitespace-nowrap">{series.warranty}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollReveal>

            <ScrollReveal className="mt-6 max-w-3xl">
              <p className="text-text-secondary leading-relaxed">
                Rincian tiap merek ada di halaman{" "}
                <Link href="/paket-cctv/loewix-2mp/" className="text-accent hover:underline">
                  paket CCTV Loewix 2MP ColorVu
                </Link>
                ,{" "}
                <Link href="/paket-cctv/hilook-2mp/" className="text-accent hover:underline">
                  paket CCTV HiLook 2MP Full HD
                </Link>
                , dan{" "}
                <Link href="/paket-cctv/hikvision-2mp/" className="text-accent hover:underline">
                  paket CCTV Hikvision 2MP Full HD
                </Link>
                . Untuk jumlah kamera lain, lihat{" "}
                <Link href={PAGES.hargaPasang.path} className="text-accent hover:underline">
                  harga pasang CCTV untuk 4, 8, dan 16 kamera
                </Link>
                .
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Isi paket ── */}
        <section id="isi-paket" className="section-padding bg-surface border-y border-border">
          <div className="container-max max-w-3xl">
            <ScrollReveal>
              <h2 className="text-2xl font-extrabold text-white mb-4">
                Isi paket 2 kamera
              </h2>
              <p className="text-text-secondary leading-relaxed mb-4">
                Semua yang dibutuhkan agar dua kamera merekam dan bisa dilihat
                dari HP sudah ada di paket:
              </p>
              <ul className="space-y-2 text-text-secondary">
                {[
                  "2 kamera sesuai merek dan resolusi yang dipilih",
                  `DVR ${cheapest.dvr} untuk merekam`,
                  `Hard disk ${cheapest.hdd} untuk menyimpan rekaman`,
                  "Power supply 4 port dan konektor",
                  `Kabel coaxial ${cheapest.cable}, atau 20 meter per kamera`,
                  "Pemasangan oleh teknisi kami",
                  "Setting ke HP, lalu diajari cara melihat rekaman",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <IconCheck />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-text-secondary leading-relaxed mt-6">
                Di paket Loewix, Anda bebas memilih kamera indoor atau outdoor
                untuk kedua titik. Kamera Loewix juga merekam suara 1 arah dan
                gambarnya tetap berwarna di malam hari (ColorVu).
              </p>
            </ScrollReveal>

            <ScrollReveal className="mt-8">
              <figure>
                <Image
                  src="/images/ilustrasi-monitor-dvr-4-channel.webp"
                  alt="Ilustrasi monitor yang menampilkan empat kanal rekaman CCTV di atas DVR, dengan satu kamera bullet terpasang di dinding"
                  width={960}
                  height={540}
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="w-full h-auto rounded-lg border border-border"
                />
                <figcaption className="mt-2 text-sm text-text-secondary">
                  Ilustrasi. Merek dan perangkat di gambar tidak sama persis
                  dengan isi paket.
                </figcaption>
              </figure>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Kapan 2 kamera cukup ── */}
        <section id="kapan-cukup" className="section-padding">
          <div className="container-max max-w-3xl">
            <ScrollReveal>
              <h2 className="text-2xl font-extrabold text-white mb-4">
                Kapan 2 kamera sudah cukup
              </h2>
              <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>
                  Dari pekerjaan kami, 2 kamera umumnya cukup untuk kios, rumah
                  kontrakan, dan rumah biasa yang hanya punya satu pintu masuk
                  utama. Untuk rumah satu lantai, kami biasanya menyarankan 2
                  sampai 4 kamera.
                </p>
                <p>
                  Penempatan yang biasa kami sarankan untuk 2 kamera: satu di
                  pintu depan dan satu di dalam ruangan. Kamera depan melihat
                  siapa yang datang dan pergi. Kamera dalam melihat ruangan
                  utama, misalnya ruang tamu atau area kasir di kios.
                </p>
                <p>
                  Untuk kamera di pintu depan, pilih kamera ColorVu, karena
                  gambarnya tetap berwarna di malam hari. Kamera ColorVu ada di
                  paket Loewix.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal className="mt-8">
              <figure>
                <Image
                  src="/images/kamera-cctv-tiang-teras-rumah.webp"
                  alt="Kamera CCTV bullet terpasang di tiang teras rumah, menghadap ke halaman depan"
                  width={720}
                  height={464}
                  sizes="(min-width: 768px) 720px, 100vw"
                  className="w-full h-auto rounded-lg border border-border"
                />
                <figcaption className="mt-2 text-sm text-text-secondary">
                  Kamera di tiang teras rumah pelanggan, hasil pemasangan tim
                  kami.
                </figcaption>
              </figure>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Kapan langsung 4 kamera ── */}
        <section id="langsung-4-kamera" className="section-padding bg-surface border-y border-border">
          <div className="container-max max-w-3xl">
            <ScrollReveal>
              <h2 className="text-2xl font-extrabold text-white mb-4">
                Kapan sebaiknya langsung 4 kamera
              </h2>
              <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>
                  Paket 2 kamera sering kami naikkan menjadi 4 kamera setelah
                  survei. Pernah ada pelanggan yang awalnya meminta 2 kamera.
                  Setelah teknisi melihat lokasi, ternyata masih ada area yang
                  tidak terjangkau kamera (blind spot), jadi jumlahnya dinaikkan
                  menjadi 4.
                </p>
                <p>
                  DVR di paket 2 kamera dan 4 kamera sama, yaitu{" "}
                  {getPackage("loewix-2mp", 4).dvr}. Jadi selisih harga di tabel
                  atas datang dari 2 kamera tambahan beserta bahan dan
                  pemasangannya. Untuk Loewix 2MP, selisihnya {ROWS[0].difference}.{" "}
                  Isi paket dan pembagian titiknya ada di{" "}
                  <Link href="/harga-pasang-cctv-4-kamera/" className="text-accent hover:underline">
                    rincian paket 4 kamera
                  </Link>
                  .
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Kabel ── */}
        <section id="kabel" className="section-padding">
          <div className="container-max max-w-3xl">
            <ScrollReveal>
              <h2 className="text-2xl font-extrabold text-white mb-4">
                Apakah kabel {cheapest.cable} cukup
              </h2>
              <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>
                  Jatah kabel paket 2 kamera adalah {cheapest.cable}, atau 20
                  meter per kamera. Hitung jarak dari tempat DVR ke kamera
                  pertama, lalu ke kamera kedua. Kalau jumlahnya di bawah{" "}
                  {cheapest.cable}, tidak ada biaya kabel tambahan.
                </p>
                <p>
                  Kabel yang melebihi jatah dihitung {coaxial.priceFormatted} per
                  meter untuk coaxial RG59+P. Panjang pastinya diukur teknisi
                  saat survei gratis, sebelum pemasangan.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Survei, bayar, garansi ── */}
        <section id="survei-bayar-garansi" className="section-padding bg-surface border-y border-border">
          <div className="container-max max-w-3xl">
            <ScrollReveal>
              <h2 className="text-2xl font-extrabold text-white mb-4">
                Survei gratis, cara bayar, dan garansi
              </h2>
              <ul className="space-y-3 text-text-secondary leading-relaxed">
                <li className="flex items-start gap-2">
                  <IconCheck />
                  <span>
                    Survei lokasi gratis. Daftar kota yang kami datangi ada di
                    halaman{" "}
                    <Link href="/area/" className="text-accent hover:underline">
                      area survei pasang CCTV
                    </Link>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <IconCheck />
                  <span>{payment2to8}</span>
                </li>
                <li className="flex items-start gap-2">
                  <IconCheck />
                  <span>
                    Garansi unit: Loewix {WARRANTY.loewix}, HiLook dan Hikvision{" "}
                    {WARRANTY.hikvision}.
                    Pemasangan oleh tim kami bergaransi 3 bulan.
                  </span>
                </li>
              </ul>
              <p className="text-text-secondary leading-relaxed mt-6">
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
        <section id="tidak-perlu" className="section-padding">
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
        <section id="faq-2-kamera" className="section-padding bg-surface border-y border-border" aria-labelledby="faq-2-kamera-heading">
          <div className="container-max">
            <ScrollReveal>
              <div className="label-tag">FAQ</div>
              <h2 id="faq-2-kamera-heading" className="section-title">
                Pertanyaan seputar paket 2 kamera
              </h2>
            </ScrollReveal>
            <div className="mt-10 max-w-3xl">
              <FaqAccordion items={TWO_CAMERA_FAQ} />
            </div>
          </div>
        </section>

        {/* ── Penutup dan CTA ── */}
        <section id="cta-2-kamera" className="section-padding">
          <div className="container-max text-center max-w-2xl">
            <ScrollReveal>
              <h2 className="section-title">Pastikan 2 kamera cukup untuk lokasi Anda</h2>
              <p className="section-subtitle mx-auto mt-3">
                Harga pasang CCTV 2 kamera di atas sudah mencakup alat, kabel{" "}
                {cheapest.cable}, dan pemasangan. Kirim jenis tempat dan area
                Anda lewat WhatsApp, lalu teknisi datang survei untuk memastikan
                dua titik kamera sudah menjangkau area yang Anda butuhkan.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8">
                <WhatsAppButton
                  message="Halo, saya ingin pasang CCTV 2 kamera. Bisa jadwalkan survei?"
                  id="dua-kamera-cta-whatsapp-btn"
                  className="btn-primary justify-center"
                >
                  Tanya via WhatsApp
                </WhatsAppButton>
                <Link href="/paket-cctv/" id="dua-kamera-paket-link" className="btn-outline justify-center">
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
