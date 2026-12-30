import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE, WARRANTY } from "@/content/site";
import { HILOOK_5MP_ITEMIZED, EXTRA_CABLE } from "@/content/packages";
import { HILOOK_5MP_FAQ } from "@/content/faq";
import { PAGES, buildMetadata } from "@/content/seo";
import { ContentFigure } from "@/components/ContentFigure";

export const metadata = buildMetadata(PAGES.hilook5mp);

const pageUrl = `${SITE.url}${PAGES.hilook5mp.path}`;
const [coaxial] = EXTRA_CABLE;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: "Paket CCTV", item: `${SITE.url}/paket-cctv/` },
        { "@type": "ListItem", position: 3, name: "HiLook 5MP", item: pageUrl },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: HILOOK_5MP_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
    // Satu seri adalah satu produk. Jumlah kamera menjadi rentang harga.
    {
      "@type": "Product",
      "@id": `${pageUrl}#produk`,
      name: "Paket CCTV HiLook 5MP Ultra HD",
      description: `Paket HiLook 5MP Ultra HD untuk 2 sampai 16 kamera. Sudah termasuk kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP. Garansi unit ${WARRANTY.hilook}.`,
      brand: { "@type": "Brand", name: "HiLook" },
      offers: {
        "@type": "AggregateOffer",
        url: pageUrl,
        lowPrice: Math.min(...HILOOK_5MP_ITEMIZED.map((item) => item.price)),
        highPrice: Math.max(...HILOOK_5MP_ITEMIZED.map((item) => item.price)),
        offerCount: HILOOK_5MP_ITEMIZED.length,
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

export default function Hilook5mpPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Spacer untuk fixed navbar */}
      <div className="h-16" aria-hidden="true" />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="container-max px-4 sm:px-6 lg:px-8 py-4 text-sm text-text-secondary"
      >
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
          </li>
          <li aria-hidden="true">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </li>
          <li>
            <Link href="/paket-cctv/" className="hover:text-white transition-colors">Paket CCTV</Link>
          </li>
          <li aria-hidden="true">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </li>
          <li>
            <span className="text-white font-semibold">HiLook 5MP</span>
          </li>
        </ol>
      </nav>

      {/* Header */}
      <section className="section-padding pt-8">
        <div className="container-max max-w-3xl">
          <div className="label-tag">Garansi 2 Tahun</div>
          <h1 className="section-title text-4xl sm:text-5xl">
            Paket CCTV HiLook 5MP Ultra HD:
            <br className="hidden sm:block" />
            <span className="text-accent"> Rincian Harga dan Komponen</span>
          </h1>
          <p className="mt-4 text-text-secondary leading-relaxed">
            Halaman ini memuat daftar lengkap paket CCTV HiLook 5MP Ultra HD mulai dari 2 hingga
            16 titik kamera untuk rumah tinggal, ruko pertokoan, kantor operasional, maupun area
            pergudangan di seluruh wilayah Jabodetabek. Seluruh harga paket yang tertera sudah
            mencakup unit kamera HiLook 5MP indoor dome dan outdoor bullet, mesin perekam DVR
            HiLook 5MP, hard disk penyimpanan, power supply central, konektor BNC dan DC,
            supporting device, kabel CCTV coaxial, jasa pemasangan oleh teknisi, hingga
            pengaturan pemantauan online ke smartphone Anda.
          </p>
          <p className="mt-3 text-text-secondary leading-relaxed">
            Seri HiLook 5MP cocok ketika Anda perlu melihat detail dari jarak yang lebih jauh.
            Resolusi 5MP atau sekitar 3K menghasilkan sekitar{" "}
            <strong className="text-white">2,5 kali jumlah piksel</strong> dibanding kamera 2MP
            Full HD. Bedanya paling terasa saat rekaman diperbesar, misalnya untuk melihat area parkir atau pintu masuk usaha. Komponen DVR dan kamera HiLook 5MP pada paket
            ini dilindungi garansi unit selama {WARRANTY.hilook}.
          </p>
          <p className="mt-3 text-sm text-text-secondary">
            Ingin membandingkan dengan seri 2MP yang lebih hemat? Kunjungi halaman{" "}
            <Link href="/paket-cctv/hilook-2mp/" className="text-accent hover:underline">
              paket HiLook 2MP Full HD
            </Link>{" "}
            atau bandingkan seluruh pilihan di{" "}
            <Link href="/paket-cctv/" className="text-accent hover:underline">
              daftar semua paket CCTV
            </Link>
            . Untuk kepastian jangkauan teknisi, cek{" "}
            <Link href="/area/" className="text-accent hover:underline">
              area layanan Jabodetabek
            </Link>
            .
          </p>
          <ContentFigure
            src="/images/ilustrasi-kamera-bullet-hikvision-hilook.webp"
            alt="Ilustrasi kamera bullet Hikvision dan kamera bullet HiLook yang saling berhadapan"
            width={960}
            height={524}
            caption="Ilustrasi kamera bullet Hikvision dan HiLook. Model di gambar tidak sama persis dengan kamera di paket."
            className="mt-8"
          />
        </div>
      </section>

      {/* Tabel Rincian Komponen */}
      <section id="tabel-rincian" className="section-padding pt-0">
        <div className="container-max">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
              <div>
                <h2 className="text-2xl font-extrabold text-white mb-2">
                  Daftar harga dan isi komponen paket HiLook 5MP
                </h2>
                <p className="text-text-secondary text-sm">
                  Komposisi jumlah indoor dan outdoor dapat disesuaikan dengan denah bangunan saat survei.
                  Masa garansi unit perangkat {WARRANTY.hilook}.
                </p>
              </div>
              <div className="text-sm text-text-secondary">
                Wilayah: Jakarta, Bogor, Depok, Tangerang, Bekasi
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
                  {HILOOK_5MP_ITEMIZED.map((item) => (
                    <tr key={item.cameras} id={`paket-${item.cameras}-kamera`} className="hover:bg-bg/40 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-white whitespace-nowrap">{item.cameras} Kamera</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">{item.indoor} Indoor + {item.outdoor} Outdoor</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">{item.dvr}</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">{item.hdd}</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">{item.psu}</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">{item.connectors} BNC + DC</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">{item.supporting} Device</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">{item.cableMeters} Meter</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-accent text-right whitespace-nowrap">{item.priceFormatted}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-text-secondary">
              * Harga di atas mencakup seluruh jasa instalasi teknisi dan konfigurasi aplikasi live view di smartphone.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Keunggulan HiLook 5MP */}
      <section id="keunggulan-hilook-5mp" className="section-padding bg-surface border-y border-border">
        <div className="container-max max-w-3xl">
          <ScrollReveal>
            <h2 className="text-2xl font-extrabold text-white mb-4">
              Mengapa memilih kamera HiLook 5MP dibanding 2MP?
            </h2>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>
                Kamera HiLook 5MP atau resolusi 3K (2960 x 1665 piksel) punya lebih banyak piksel daripada seri 2MP. Ini yang perlu Anda pertimbangkan:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                <div className="bg-bg/70 p-5 rounded-lg border border-border space-y-2">
                  <h3 className="font-bold text-white text-base">Resolusi 5MP Ultra HD (3K)</h3>
                  <p className="text-sm">
                    Dengan 2960 x 1665 piksel, kamera HiLook 5MP menghasilkan sekitar 2,5 kali jumlah piksel 2MP Full HD. Rekaman yang diperbesar menyimpan lebih banyak detail. Hasilnya tetap bergantung pada jarak, sudut, dan cahaya.
                  </p>
                </div>

                <div className="bg-bg/70 p-5 rounded-lg border border-border space-y-2">
                  <h3 className="font-bold text-white text-base">Rekaman di malam hari</h3>
                  <p className="text-sm">
                    Resolusi tinggi tidak otomatis membuat rekaman malam lebih jelas. Cahaya di lokasi lebih berpengaruh. Minta contoh rekaman malam sebelum memutuskan.
                  </p>
                </div>

                <div className="bg-bg/70 p-5 rounded-lg border border-border space-y-2">
                  <h3 className="font-bold text-white text-base">Kamera untuk luar ruangan</h3>
                  <p className="text-sm">
                    Paket ini berisi kamera indoor dan outdoor. Pakai kamera outdoor untuk pagar, parkir, dan dinding luar. Sambungan kabelnya tetap perlu dilindungi dari air.
                  </p>
                </div>

                <div className="bg-bg/70 p-5 rounded-lg border border-border space-y-2">
                  <h3 className="font-bold text-white text-base">Garansi unit 2 tahun</h3>
                  <p className="text-sm">
                    Seluruh komponen kamera dan DVR HiLook 5MP pada paket ini dilindungi garansi
                    unit selama {WARRANTY.hilook}. Bila terjadi gangguan fungsi dalam masa garansi, hubungi kami untuk pengecekan.
                  </p>
                </div>
              </div>

              <p>
                Resolusi tinggi 5MP lebih berguna untuk area parkir luar, pintu
                gerbang komplek, lorong gudang panjang, atau area bongkar muat barang di mana
                identifikasi kendaraan dan orang sangat penting. Untuk pemantauan dalam
                ruangan standar seperti ruang kerja, ruang tamu, atau teras rumah, seri 2MP
                sudah lebih dari memadai dengan biaya investasi yang lebih rendah.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Perbandingan 5MP vs 2MP */}
      <section id="komparasi-2mp" className="section-padding">
        <div className="container-max max-w-3xl">
          <ScrollReveal>
            <h2 className="text-2xl font-extrabold text-white mb-4">
              Kapan memilih HiLook 5MP, kapan cukup 2MP?
            </h2>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>
                Banyak pelanggan menanyakan apakah harus memilih 5MP atau 2MP. Berikut panduan
                praktis berdasarkan pengalaman tim instalasi kami di lapangan:
              </p>

              <div className="border border-border rounded-lg overflow-hidden my-4 bg-surface text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border">
                  <div className="p-5 space-y-2">
                    <span className="text-accent font-bold text-base block">Pilih HiLook 5MP jika...</span>
                    <ul className="space-y-1.5 text-xs text-text-secondary pt-1">
                      <li className="flex items-start gap-1.5"><IconCheck /><span>Area parkir luas yang perlu terbaca plat nomor</span></li>
                      <li className="flex items-start gap-1.5"><IconCheck /><span>Pintu gerbang komplek atau toko dengan lalu lintas padat</span></li>
                      <li className="flex items-start gap-1.5"><IconCheck /><span>Gudang atau area loading dock dengan jarak pandang jauh</span></li>
                      <li className="flex items-start gap-1.5"><IconCheck /><span>Ingin memperbesar rekaman dengan detail lebih banyak</span></li>
                    </ul>
                  </div>
                  <div className="p-5 space-y-2 bg-bg/40">
                    <span className="text-white font-bold text-base block">Cukup HiLook 2MP jika...</span>
                    <ul className="space-y-1.5 text-xs text-text-secondary pt-1">
                      <li className="flex items-start gap-1.5"><IconCheck /><span>Pemantauan ruang kerja atau interior kantor</span></li>
                      <li className="flex items-start gap-1.5"><IconCheck /><span>Teras dan pintu masuk rumah hingga garasi</span></li>
                      <li className="flex items-start gap-1.5"><IconCheck /><span>Kasir toko dan ruang transaksi jarak dekat</span></li>
                      <li className="flex items-start gap-1.5"><IconCheck /><span>Anggaran terbatas namun butuh garansi 2 tahun</span></li>
                    </ul>
                  </div>
                </div>
              </div>

              <p className="text-sm">
                Jika masih ragu, teknisi kami akan merekomendasikan pilihan yang sesuai
                saat survei lokasi gratis. Tidak ada kewajiban pesan setelah survei.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Panduan Jumlah Kamera */}
      <section id="panduan-titik" className="section-padding bg-surface border-y border-border">
        <div className="container-max max-w-3xl">
          <ScrollReveal>
            <h2 className="text-2xl font-extrabold text-white mb-4">
              Rekomendasi jumlah kamera HiLook 5MP untuk berbagai jenis bangunan
            </h2>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>
                Berdasarkan pengalaman tim lapangan kami mengerjakan instalasi di berbagai jenis
                properti di Jabodetabek, berikut acuan jumlah titik kamera paket CCTV HiLook 5MP
                yang biasa kami sarankan:
              </p>
              <ul className="space-y-3 text-sm text-text-secondary">
                <li className="flex items-start gap-2">
                  <IconCheck />
                  <span>
                    <strong className="text-white">Rumah 1 lantai (2 sampai 4 kamera):</strong> Mengawasi
                    akses pintu pagar depan, garasi kendaraan, dan area belakang. Resolusi 5MP berguna kalau pagarnya jauh dari kamera.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <IconCheck />
                  <span>
                    <strong className="text-white">Rumah 2 lantai (4 sampai 8 kamera):</strong> Penambahan
                    titik pada area balkon atas, tangga dalam, ruang keluarga utama, dan jalur perimeter
                    rumah untuk pengawasan menyeluruh.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <IconCheck />
                  <span>
                    <strong className="text-white">Ruko dan tempat usaha (4 sampai 8 kamera):</strong> Menghadap
                    area parkir pembeli, kasir dan meja transaksi, koridor display barang, serta gudang stok.
                    Untuk kasir yang dekat, 2MP biasanya sudah cukup.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <IconCheck />
                  <span>
                    <strong className="text-white">Kantor dan gudang besar (8 sampai 16 kamera):</strong> Pemantauan
                    area bongkar muat, pintu loading dock, ruang server, lobi penerimaan tamu, dan area
                    parkir luas. Jumlah akhirnya ditentukan saat survei.
                  </span>
                </li>
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Garansi & Pembayaran */}
      <section id="garansi-pembayaran" className="section-padding">
        <div className="container-max max-w-3xl">
          <ScrollReveal>
            <h2 className="text-2xl font-extrabold text-white mb-4">
              Ketentuan garansi, kabel tambahan, dan pembayaran
            </h2>
            <div className="space-y-4 text-text-secondary leading-relaxed text-sm">
              <p>Ini ketentuan yang berlaku untuk semua paket HiLook 5MP:</p>

              <div className="bg-surface p-5 rounded-lg border border-border space-y-3">
                <h3 className="font-bold text-white text-base">Garansi unit 2 tahun</h3>
                <p>
                  Unit kamera dan mesin DVR HiLook 5MP pada paket ini dilindungi garansi
                  selama {WARRANTY.hilook}. Bila ditemukan kerusakan cacat pabrik atau gangguan
                  fungsi selama masa garansi, hubungi kami untuk pengecekan.
                </p>
              </div>

              <div className="bg-surface p-5 rounded-lg border border-border space-y-3">
                <h3 className="font-bold text-white text-base">Kabel Coaxial Ekstra Transparan</h3>
                <p>
                  Setiap paket telah dilengkapi jatah kabel coaxial RG59 plus power yang cukup
                  panjang sesuai jumlah kamera (contoh: 80 meter untuk paket 4 kamera, 160 meter
                  untuk paket 8 kamera). Apabila denah lokasi Anda berukuran luas dan memerlukan
                  tarikan kabel melebihi batas jatah paket, kelebihannya dihitung {coaxial.priceFormatted} per meter.
                </p>
              </div>

              <div className="bg-surface p-5 rounded-lg border border-border space-y-3">
                <h3 className="font-bold text-white text-base">Sistem Pembayaran Bertahap</h3>
                <p>
                  Untuk paket 2 hingga 8 kamera, Anda baru melakukan pembayaran setelah
                  instalasi fisik selesai dan aplikasi live view di smartphone telah berfungsi
                  normal. Untuk proyek 9 hingga 16 kamera, berlaku ketentuan uang muka 50 persen
                  saat pekerjaan dimulai dan pelunasan diselesaikan setelah pengujian sistem serah terima.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Kapan Tidak Perlu */}
      <section id="kapan-tidak-perlu" className="section-padding bg-surface border-y border-border">
        <div className="container-max max-w-3xl">
          <ScrollReveal>
            <h2 className="text-2xl font-extrabold text-white mb-4">
              Kapan Anda sebaiknya mempertimbangkan paket lain?
            </h2>
            <p className="text-text-secondary leading-relaxed mb-4 text-sm">
              Seri 5MP tidak selalu perlu:
            </p>
            <div className="space-y-3 text-text-secondary leading-relaxed text-sm">
              <p>
                Jika kebutuhan Anda adalah pemantauan area dalam ruangan standar seperti ruang
                kerja, kamar, atau kasir toko kecil pada jarak dekat, paket HiLook 2MP atau
                Loewix 2MP sudah sangat memadai dengan harga yang lebih terjangkau. Resolusi 5MP
                tidak memberikan manfaat tambahan yang signifikan untuk jarak pandang pendek di
                bawah 5 meter.
              </p>
              <p>
                Paket CCTV HiLook 5MP ini paling bernilai ketika Anda membutuhkan detail gambar
                lebih banyak di area terbuka yang luas dan sering memperbesar rekaman.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq-hilook-5mp" className="section-padding" aria-labelledby="faq-hilook5mp-heading">
        <div className="container-max">
          <ScrollReveal>
            <div className="label-tag">FAQ</div>
            <h2 id="faq-hilook5mp-heading" className="section-title">
              Pertanyaan seputar paket HiLook 5MP
            </h2>
          </ScrollReveal>
          <div className="mt-10 max-w-3xl">
            <FaqAccordion items={HILOOK_5MP_FAQ} />
          </div>
        </div>
      </section>

      {/* CTA WhatsApp */}
      <section id="cta-hilook5mp" className="section-padding bg-surface border-t border-border">
        <div className="container-max text-center max-w-2xl">
          <ScrollReveal>
            <h2 className="section-title">Pesan paket HiLook 5MP sekarang</h2>
            <p className="section-subtitle mx-auto mt-3">
              Jadwalkan survei teknisi gratis ke lokasi hunian atau tempat usaha Anda di kawasan Jabodetabek.
              Diskusikan kebutuhan sudut pandang, estimasi titik kamera, dan anggaran bersama kami.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8">
              <WhatsAppButton
                message="Halo, saya tertarik dengan paket CCTV HiLook 5MP Ultra HD. Bisa minta info jadwal survei ke lokasi saya?"
                id="hilook5mp-bottom-wa-btn"
                className="btn-primary justify-center"
              >
                Pesan &amp; Jadwalkan Survei
              </WhatsAppButton>
              <Link href="/paket-cctv/" id="hilook5mp-back-paket-link" className="btn-outline justify-center">
                Lihat pilihan paket lain
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
