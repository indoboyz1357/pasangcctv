import { WirelessNote } from "@/components/WirelessNote";
import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE, WARRANTY } from "@/content/site";
import { HIKVISION_2MP_ITEMIZED, EXTRA_CABLE } from "@/content/packages";
import { HIKVISION_2MP_FAQ } from "@/content/faq";
import { PAGES, buildMetadata } from "@/content/seo";
import { ContentFigure } from "@/components/ContentFigure";

export const metadata = buildMetadata(PAGES.hikvision2mp);

const pageUrl = `${SITE.url}${PAGES.hikvision2mp.path}`;
const [coaxial] = EXTRA_CABLE;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: "Paket CCTV", item: `${SITE.url}/paket-cctv/` },
        { "@type": "ListItem", position: 3, name: "Hikvision 2MP", item: pageUrl },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: HIKVISION_2MP_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
    // Satu seri adalah satu produk. Jumlah kamera menjadi rentang harga.
    {
      "@type": "Product",
      "@id": `${pageUrl}#produk`,
      name: "Paket CCTV Hikvision 2MP Full HD",
      description: `Paket Hikvision 2MP Full HD untuk 2 sampai 16 kamera. Sudah termasuk kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP. Garansi unit ${WARRANTY.hikvision}.`,
      brand: { "@type": "Brand", name: "Hikvision" },
      offers: {
        "@type": "AggregateOffer",
        url: pageUrl,
        lowPrice: Math.min(...HIKVISION_2MP_ITEMIZED.map((item) => item.price)),
        highPrice: Math.max(...HIKVISION_2MP_ITEMIZED.map((item) => item.price)),
        offerCount: HIKVISION_2MP_ITEMIZED.length,
        priceCurrency: "IDR",
        seller: { "@id": `${SITE.url}/#localbusiness` },
      },
    },
  ],
};

function IconCheck() {
  return (
    <svg className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

export default function Hikvision2mpPage() {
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
            <Link href="/paket-cctv/" className="hover:text-white transition-colors">
              Paket CCTV
            </Link>
          </li>
          <li aria-hidden="true">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </li>
          <li>
            <span className="text-white font-semibold">Hikvision 2MP</span>
          </li>
        </ol>
      </nav>

      {/* ── Header ── */}
      <section className="section-padding pt-8">
        <div className="container-max max-w-3xl">
          <div className="label-tag">Paket Hikvision</div>
          <h1 className="section-title text-4xl sm:text-5xl">
            Paket CCTV Hikvision 2MP Full HD:
            <br className="hidden sm:block" />
            <span className="text-accent"> Rincian Harga dan Komponen</span>
          </h1>
          <p className="mt-4 text-text-secondary leading-relaxed">
            Halaman ini memuat daftar lengkap paket CCTV Hikvision 2MP Full HD mulai dari
            2 hingga 16 titik kamera untuk kebutuhan rumah, ruko, kantor, dan gudang di seluruh area Jabodetabek. Seluruh rincian biaya yang tercantum
            di bawah sudah mencakup unit kamera indoor dan outdoor Hikvision, mesin DVR Turbo HD, hard disk pengawasan,
            power supply sentral, konektor BNC dan DC, supporting device, kabel CCTV, jasa pemasangan,
            serta konfigurasi pemantauan ke smartphone Anda.
          </p>
          <p className="mt-3 text-text-secondary leading-relaxed">
            Di antara tiga seri 2MP kami, Hikvision yang harganya paling tinggi. Garansi unitnya {WARRANTY.hikvision}, sama dengan HiLook. Pilih seri ini kalau Anda memang menginginkan merek Hikvision.
          </p>
          <p className="mt-3 text-sm text-text-secondary">
            Mencari opsi yang lebih ekonomis atau fitur warna malam hari? Bandingkan dengan{" "}
            <Link href="/paket-cctv/hilook-2mp/" className="text-accent hover:underline">
              paket HiLook 2MP
            </Link>{" "}
            atau{" "}
            <Link href="/paket-cctv/loewix-2mp/" className="text-accent hover:underline">
              paket Loewix 2MP ColorVu Audio
            </Link>
            . Butuh rekaman lebih tajam dari merek yang sama? Lihat{" "}
            <Link href="/paket-cctv/hikvision-5mp/" className="text-accent hover:underline">
              paket CCTV Hikvision 5MP Ultra HD
            </Link>
            . Anda juga dapat melihat tabel perbandingan di{" "}
            <Link href="/paket-cctv/" className="text-accent hover:underline">
              semua paket CCTV
            </Link>{" "}
            serta mengajukan penjadwalan survei teknisi di{" "}
            <Link href="/area/" className="text-accent hover:underline">
              layanan survei Jabodetabek
            </Link>
            .
          </p>
          <ContentFigure
            src="/images/ilustrasi-kamera-dvr-hikvision.webp"
            alt="Ilustrasi kamera bullet Hikvision dengan kotaknya, DVR, power supply, dan kabel di atas meja kayu"
            width={960}
            height={524}
            caption="Ilustrasi. Isi dan jumlah barang di gambar tidak sama persis dengan isi paket."
            className="mt-8"
          />
        </div>
      </section>

      {/* ── Tabel Rincian Komponen Lengkap ── */}
      <section id="tabel-rincian" className="section-padding pt-0">
        <div className="container-max">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
              <div>
                <h2 className="text-2xl font-extrabold text-white mb-2">
                  Daftar harga dan isi komponen paket Hikvision 2MP
                </h2>
                <p className="text-text-secondary text-sm">
                  Kombinasi kamera indoor dome dan outdoor bullet dapat disesuaikan saat survei denah lokasi.
                  Perlindungan garansi unit perangkat {WARRANTY.hikvision}.
                </p>
              </div>
              <div className="text-sm text-text-secondary">
                Cakupan survei: Jabodetabek (Gratis)
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="overflow-x-auto border border-border rounded-lg bg-surface">
              <table className="w-full text-left text-sm">
                <thead className="bg-bg/80 border-b border-border text-white font-semibold">
                  <tr>
                    <th className="py-3.5 px-4">Paket</th>
                    <th className="py-3.5 px-4">Komposisi Kamera</th>
                    <th className="py-3.5 px-4">DVR Perekam</th>
                    <th className="py-3.5 px-4">Hard Disk</th>
                    <th className="py-3.5 px-4">Power Supply</th>
                    <th className="py-3.5 px-4">Konektor</th>
                    <th className="py-3.5 px-4">Supporting</th>
                    <th className="py-3.5 px-4">Kabel</th>
                    <th className="py-3.5 px-4 text-right">Harga Terpasang</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-text-secondary">
                  {HIKVISION_2MP_ITEMIZED.map((item) => (
                    <tr key={item.cameras} id={`paket-${item.cameras}-kamera`} className="hover:bg-bg/40 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-white whitespace-nowrap">
                        {item.cameras} Kamera
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {item.indoor} Indoor + {item.outdoor} Outdoor
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {item.dvr}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {item.hdd}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {item.psu}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {item.connectors} BNC + DC
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {item.supporting} Device
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {item.cableMeters} Meter
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-accent text-right whitespace-nowrap">
                        {item.priceFormatted}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-text-secondary">
              * Seluruh harga di atas sudah mencakup biaya jasa penarikan kabel, instalasi mounting, dan setting aplikasi pemantau di HP.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Keunggulan Kamera Hikvision 2MP ── */}
      <section id="keunggulan-hikvision" className="section-padding bg-surface border-y border-border">
        <div className="container-max max-w-3xl">
          <ScrollReveal>
            <h2 className="text-2xl font-extrabold text-white mb-4">
              Yang perlu diketahui tentang kamera Hikvision 2MP
            </h2>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>
                Dua hal ini membantu Anda menilai apakah seri ini sesuai kebutuhan:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                <div className="bg-bg/70 p-5 rounded-lg border border-border space-y-2">
                  <h3 className="font-bold text-white text-base">
                    Jarak pandang
                  </h3>
                  <p className="text-sm">
                    Kamera 2MP jernih sampai sekitar 10 meter ke depan, menurut perkiraan kami di lapangan. Angka ini sama untuk semua seri 2MP di situs kami. Untuk jarak lebih jauh, lihat seri 5MP.
                  </p>
                </div>

                <div className="bg-bg/70 p-5 rounded-lg border border-border space-y-2">
                  <h3 className="font-bold text-white text-base">
                    Ruang penyimpanan
                  </h3>
                  <p className="text-sm">
                    Rekaman 2MP memakai ruang hard disk lebih sedikit daripada 5MP. Lama penyimpanannya tetap bergantung pada jumlah kamera dan pengaturan perekaman.
                  </p>
                </div>
              </div>

              <p>
                Paket ini berisi kamera indoor dan outdoor. Pakai kamera outdoor untuk pagar, carport, dan dinding luar, lalu lindungi sambungan kabelnya dari air.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Panduan Komparasi Seri ── */}
      <section id="panduan-pilihan" className="section-padding">
        <div className="container-max max-w-3xl">
          <ScrollReveal>
            <h2 className="text-2xl font-extrabold text-white mb-4">
              Panduan memilih: Hikvision, HiLook, atau Loewix?
            </h2>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>
                Ini perbandingan tiga seri 2MP yang kami pasang:
              </p>

              <div className="space-y-3 my-4">
                <div className="p-4 rounded-lg bg-surface border border-border">
                  <h3 className="font-bold text-white text-base mb-1">
                    Hikvision 2MP
                  </h3>
                  <p className="text-sm text-text-secondary">
                    Harga paling tinggi di antara ketiganya, garansi unit 2 tahun. Cocok kalau Anda memang menginginkan merek ini.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-surface border border-border">
                  <h3 className="font-bold text-white text-base mb-1">
                    HiLook 2MP
                  </h3>
                  <p className="text-sm text-text-secondary">
                    Merek di bawah Hikvision, garansi unit juga 2 tahun, dengan harga paket yang lebih rendah.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-surface border border-border">
                  <h3 className="font-bold text-white text-base mb-1">
                    Loewix 2MP ColorVu (Pilihan Rekam Suara & Gambar Malam Berwarna)
                  </h3>
                  <p className="text-sm text-text-secondary">
                    Harga paling rendah, garansi unit 1 tahun. Cocok kalau Anda mengutamakan rekaman berwarna di malam hari serta mikrofon bawaan untuk mendengar suara percakapan satu arah di area kasir
                    atau gerbang masuk rumah.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Rekomendasi Titik Kamera ── */}
      <section id="rekomendasi-titik" className="section-padding bg-surface border-y border-border">
        <div className="container-max max-w-3xl">
          <ScrollReveal>
            <h2 className="text-2xl font-extrabold text-white mb-4">
              Panduan menentukan jumlah titik kamera di lokasi Anda
            </h2>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>
                Acuan jumlah kamera yang biasa kami sarankan:
              </p>

              <ul className="space-y-3 text-sm text-text-secondary">
                <li className="flex items-start gap-2">
                  <IconCheck />
                  <span>
                    <strong className="text-white">Rumah 1 lantai (2 sampai 4 titik):</strong> Melindungi
                    pintu pagar masuk, garasi carport luar, serta lorong samping atau pintu akses dapur.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <IconCheck />
                  <span>
                    <strong className="text-white">Rumah 2 lantai (4 sampai 8 titik):</strong> Menjangkau
                    seluruh perimeter lantai bawah ditambah balkon lantai atas, bordes tangga, dan teras utama.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <IconCheck />
                  <span>
                    <strong className="text-white">Ruko komersial 2 sampai 3 lantai (4 sampai 8 titik):</strong> Pengawasan
                    di area kasir, display rak produk, pintu loading barang, dan parkir luar.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <IconCheck />
                  <span>
                    <strong className="text-white">Kantor dan gudang besar (8 sampai 16 titik):</strong> Mencakup
                    lobi resepsionis, ruang administrasi kerja, koridor akses, ruang server utama, dan area bongkar muat.
                  </span>
                </li>
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Garansi, Kabel, & Pembayaran ── */}
      <section id="garansi-pembayaran" className="section-padding">
        <div className="container-max max-w-3xl">
          <ScrollReveal>
            <h2 className="text-2xl font-extrabold text-white mb-4">
              Ketentuan garansi unit, kabel ekstra, dan alur pembayaran
            </h2>
            <div className="space-y-4 text-text-secondary leading-relaxed text-sm">
              <p>
                Ini ketentuan yang berlaku untuk semua paket Hikvision 2MP:
              </p>

              <div className="bg-surface p-5 rounded-lg border border-border space-y-3">
                <h3 className="font-bold text-white text-base">
                  Garansi unit 2 tahun
                </h3>
                <p>
                  Seluruh kamera dan DVR Hikvision pada paket ini dijamin garansi selama 2 tahun.
                  Bila ada kendala operasional pada perangkat selama periode garansi, teknisi kami siap
                  melakukan pengecekan sistem dan penanganan perbaikan unit.
                </p>
              </div>

              <div className="bg-surface p-5 rounded-lg border border-border space-y-3">
                <h3 className="font-bold text-white text-base">
                  Kabel di luar jatah paket
                </h3>
                <p>
                  Setiap paket telah menyertakan jatah tarikan kabel coaxial RG59 plus power yang memadai.
                  Jika denah bangunan Anda memiliki jarak bentang yang panjang dan memerlukan kabel tambahan
                  di atas kuota paket, kelebihannya dihitung {coaxial.priceFormatted} per meter.
                </p>
              </div>

              <div className="bg-surface p-5 rounded-lg border border-border space-y-3">
                <h3 className="font-bold text-white text-base">
                  Cara pembayaran
                </h3>
                <p>
                  Untuk paket 2 sampai 8 kamera, Anda baru melakukan pelunasan setelah semua kamera terpasang
                  rapi dan aplikasi live view di smartphone Anda telah aktif serta diverifikasi bersama teknisi.
                  Untuk paket 9 sampai 16 kamera, berlaku uang muka 50 persen saat pekerjaan dimulai dan pelunasan
                  diselesaikan setelah pemasangan.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Kapan Tidak Butuh Paket Ini ── */}
      <section id="kapan-tidak-perlu" className="section-padding bg-surface border-y border-border">
        <div className="container-max max-w-3xl">
          <ScrollReveal>
            <h2 className="text-2xl font-extrabold text-white mb-4">
              Kapan Anda sebaiknya tidak memilih paket CCTV kabel ini?
            </h2>
            <p className="text-text-secondary leading-relaxed mb-4 text-sm">
              Tidak semua tempat butuh sistem kabel dengan DVR:
            </p>
            <div className="space-y-3 text-text-secondary leading-relaxed text-sm">
              <p>
                Jika Anda hanya membutuhkan satu titik kamera pemantau sementara di ruang kerja pribadi atau
                kamar tidur anak dengan colokan listrik tepat di sampingnya, kamera WiFi wireless lepas dari toko
                online sudah sangat mencukupi tanpa perlu mengeluarkan biaya instalasi teknisi dan unit DVR.
              </p> <WirelessNote />
              <p>
                Namun, apabila prioritas Anda adalah sistem keamanan terpusat yang bekerja tanpa henti, tidak
                menggantungkan rekaman pada koneksi WiFi ruangan, dan memiliki kabel terlindung rapi di dalam plafon,
                paket kabel ini lebih cocok.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── FAQ Hikvision 2MP ── */}
      <section id="faq-hikvision" className="section-padding" aria-labelledby="faq-hikvision-heading">
        <div className="container-max">
          <ScrollReveal>
            <div className="label-tag">FAQ</div>
            <h2 id="faq-hikvision-heading" className="section-title">
              Pertanyaan seputar paket Hikvision 2MP
            </h2>
          </ScrollReveal>
          <div className="mt-10 max-w-3xl">
            <FaqAccordion items={HIKVISION_2MP_FAQ} />
          </div>
        </div>
      </section>

      {/* ── CTA WhatsApp Penutup ── */}
      <section id="cta-hikvision" className="section-padding bg-surface border-t border-border">
        <div className="container-max text-center max-w-2xl">
          <ScrollReveal>
            <h2 className="section-title">Pesan paket Hikvision 2MP sekarang</h2>
            <p className="section-subtitle mx-auto mt-3">
              Konsultasikan kebutuhan denah keamanan bangunan Anda bersama teknisi berpengalaman kami.
              Dapatkan jadwal survei lokasi gratis untuk seluruh kawasan Jabodetabek.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8">
              <WhatsAppButton
                message="Halo, saya tertarik dengan paket CCTV Hikvision 2MP Full HD. Bisa minta info jadwal survei ke alamat saya?"
                id="hikvision-bottom-wa-btn"
                className="btn-primary justify-center"
              >
                Pesan & Jadwalkan Survei
              </WhatsAppButton>
              <Link href="/paket-cctv/" id="hikvision-back-paket-link" className="btn-outline justify-center">
                Lihat pilihan paket lain
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
