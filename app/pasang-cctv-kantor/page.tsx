import { WirelessNote } from "@/components/WirelessNote";
import Link from "next/link";
import { ContentFigure } from "@/components/ContentFigure";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { OFFICE_FAQ } from "@/content/faq";
import { EXTRA_CABLE, SERIES, getPackage } from "@/content/packages";
import { PAGES, buildMetadata } from "@/content/seo";
import { SERVICE_AREA, SITE } from "@/content/site";

const page = PAGES.pasangKantor;
const pageUrl = `${SITE.url}${page.path}`;
const loewix6 = getPackage("loewix-2mp", 6);
const loewix8 = getPackage("loewix-2mp", 8);
const CAMERA_COUNTS = [6, 8, 12];
const [coaxial] = EXTRA_CABLE;
const breadcrumbs = [
  { name: "Beranda", path: "/" },
  { name: "Pasang CCTV Kantor", path: page.path },
];

export const metadata = buildMetadata(page);

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${pageUrl}#layanan`,
      name: "Pasang CCTV Kantor",
      serviceType: "Pemasangan CCTV kantor",
      description: page.description,
      url: pageUrl,
      areaServed: SERVICE_AREA,
      provider: { "@id": `${SITE.url}/#localbusiness` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map(({ name, path }, index) => ({
        "@type": "ListItem", position: index + 1, name, item: `${SITE.url}${path}`,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: OFFICE_FAQ.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

const linkStyle = "text-accent hover:underline";
const headingStyle = "mb-4 text-2xl font-extrabold text-white";
const subheadingStyle = "text-lg font-bold text-white";
const copyStyle = "space-y-4 text-text-secondary leading-relaxed";

export default function PasangCCTVKantor() {
  return (
    <>
      <JsonLd data={schema} />
      <div className="h-16" aria-hidden="true" />
      <nav aria-label="Breadcrumb" className="container-max px-4 sm:px-6 lg:px-8 py-4 text-sm text-text-secondary">
        <ol className="flex flex-wrap items-center gap-2">
          {breadcrumbs.map(({ name, path }, index) => (
            <li key={path} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">›</span>}
              {path === page.path ? <span aria-current="page" className="font-semibold text-white">{name}</span> : <Link href={path} className="hover:text-white">{name}</Link>}
            </li>
          ))}
        </ol>
      </nav>

      <article className="container-max max-w-3xl px-4 sm:px-6 lg:px-8 pb-16">
        <header className="pt-8 pb-10">
          <div className="label-tag">Kantor</div>
          <h1 className="section-title">Pasang CCTV Kantor: <span className="text-accent">Titik Kamera dan Harga</span></h1>
          <div className={`mt-5 ${copyStyle}`}>
            <p>
              Pasang CCTV kantor biasanya butuh 6 sampai 8 kamera. Harganya mulai <strong className="text-white">{loewix6.priceFormatted}</strong> untuk 6 kamera dan {loewix8.priceFormatted} untuk 8 kamera Loewix 2MP. Kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP sudah termasuk.
            </p>
            <p>
              Dua hal perlu diputuskan sebelum memilih paket: area mana yang dipantau, dan siapa yang boleh membuka rekamannya. Keputusan kedua sering baru dibahas setelah kamera terpasang.
            </p>
          </div>
        </header>

        <div className="space-y-12">
          <section id="titik-kamera">
            <h2 className={headingStyle}>Titik kamera yang umum di kantor</h2>
            <div className={copyStyle}>
              <h3 className={subheadingStyle}>Pintu masuk dan lobi</h3>
              <p>Semua tamu dan karyawan lewat sini. Satu kamera menghadap pintu untuk melihat wajah orang yang masuk. Kalau pintunya kaca dan menghadap matahari, geser sudut kamera supaya wajah tidak menjadi gelap.</p>
            </div>
            <ContentFigure
              src="/images/sudut-kamera-lobi-gedung.webp"
              alt="Tampilan kamera CCTV di lobi gedung dengan pilar dan deretan pintu kaca"
              width={960}
              height={540}
              caption="Contoh sudut kamera lobi. Satu kamera menjangkau ruangan dan deretan pintu kaca. Orang di rekaman diburamkan."
              className="mt-5"
            />
            <div className={`mt-6 ${copyStyle}`}>
              <h3 className={subheadingStyle}>Parkir dan halaman</h3>
              <p>Arahkan ke jalur keluar masuk kendaraan. Untuk area yang memanjang, pertimbangkan 5MP. Jarak pandang jernihnya sekitar 15 sampai 20 meter, sedangkan 2MP sekitar 10 meter. Angka itu perkiraan kami dari lapangan.</p>
              <h3 className={subheadingStyle}>Ruang kerja dan lorong</h3>
              <p>Pasang kamera yang melihat ruangan secara umum dan pintunya. Tidak perlu satu kamera untuk tiap meja. Layar komputer juga sebaiknya tidak terbaca di rekaman.</p>
              <h3 className={subheadingStyle}>Ruang arsip, server, atau penyimpanan barang</h3>
              <p>Cukup arahkan ke pintunya. Anda jadi tahu siapa yang masuk dan jam berapa, tanpa harus merekam seluruh isi ruangan.</p>
            </div>
            <ContentFigure
              src="/images/enam-tampilan-kamera-cctv-kantor.webp"
              alt="Enam tampilan kamera CCTV kantor: halaman depan, gerbang, samping bangunan, dan tiga ruang kerja"
              width={800}
              height={656}
              caption="Pembagian titik di sebuah kantor: tiga kamera di luar dan tiga di ruang kerja. Orang di rekaman diburamkan."
              className="mt-5"
            />
          </section>

          <section id="aturan-rekaman">
            <h2 className={headingStyle}>Beri tahu karyawan, batasi akses rekaman</h2>
            <div className={copyStyle}>
              <p>Sampaikan kepada karyawan di mana kamera dipasang dan untuk apa rekamannya dipakai. Jangan memasang kamera di toilet, ruang ganti, ruang ibadah, atau ruang menyusui.</p>
              <p>Tentukan satu atau dua orang yang boleh membuka rekaman. Kalau orang itu pindah kerja, ganti aksesnya. Untuk ruang rapat, pikirkan dulu apakah suaranya perlu direkam, karena kamera Loewix di paket kami merekam suara 1 arah.</p>
            </div>
            <ContentFigure
              src="/images/kamera-dome-plafon-ruang-kantor.webp"
              alt="Kamera CCTV dome putih terpasang di sudut plafon ruangan"
              width={960}
              height={540}
              caption="Contoh kamera dome di sudut plafon. Bentuknya tidak mencolok, tetapi letaknya tetap perlu diketahui karyawan."
              className="mt-5"
            />
          </section>

          <section id="jumlah-kamera">
            <h2 className={headingStyle}>Berapa kamera untuk kantor Anda</h2>
            <div className={copyStyle}>
              <ul className="list-disc space-y-2 pl-5">
                <li><strong className="text-white">Kantor di ruko dua lantai: mulai dari 4 kamera.</strong> Titiknya mirip toko, jadi baca <Link href={PAGES.pasangRuko.path} className={linkStyle}>titik kamera di ruko</Link>.</li>
                <li><strong className="text-white">Kantor dengan beberapa ruang kerja: 6 sampai 8 kamera.</strong> Lihat isi <Link href={PAGES.hargaPasang8Kamera.path} className={linkStyle}>paket CCTV 8 kamera</Link>.</li>
                <li><strong className="text-white">Kantor dengan banyak lantai atau bangunan terpisah: setelah survei.</strong> Jumlahnya mengikuti denah. Kalau mendekati 16 titik, buka <Link href={PAGES.hargaPasang16Kamera.path} className={linkStyle}>harga pasang CCTV 16 kamera</Link>.</li>
              </ul>
            </div>
          </section>

          <section id="harga">
            <h2 className={headingStyle}>Harga paket CCTV untuk kantor</h2>
            <p className={copyStyle}>Harga di tabel adalah total satu paket terpasang.</p>
            <div className="mt-5 overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[520px] text-left text-sm">
                <caption className="sr-only">Harga paket CCTV terpasang untuk kantor dengan 6, 8, dan 12 kamera per seri</caption>
                <thead className="bg-surface text-white">
                  <tr>
                    <th scope="col" className="px-3 py-3 sm:px-4">Seri</th>
                    {CAMERA_COUNTS.map((count) => <th key={count} scope="col" className="px-3 py-3 sm:px-4">{count} kamera</th>)}
                    <th scope="col" className="px-3 py-3 sm:px-4">Garansi unit</th>
                  </tr>
                </thead>
                <tbody className="text-text-secondary">
                  {SERIES.map((series) => (
                    <tr key={series.id} className="border-t border-border">
                      <th scope="row" className="px-3 py-3 sm:px-4 font-medium">{series.title}</th>
                      {CAMERA_COUNTS.map((count) => <td key={count} className="px-3 py-3 sm:px-4 whitespace-nowrap text-white">{getPackage(series.id, count).priceFormatted}</td>)}
                      <td className="px-3 py-3 sm:px-4 whitespace-nowrap">{series.warranty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={`mt-4 ${copyStyle}`}>Paket 6 dan 8 kamera dibayar setelah pemasangan. Mulai 9 kamera, ada uang muka 50 persen dan sisanya setelah pemasangan. Jumlah lain ada di <Link href={PAGES.paket.path} className={linkStyle}>daftar lengkap paket CCTV</Link>.</p>
          </section>

          <section id="kabel">
            <h2 className={headingStyle}>Kabel dan tempat alat perekam</h2>
            <div className={copyStyle}>
              <p>Saran kami, ukur jarak kabel dulu sebelum memilih paket. Di kantor yang luas, tambahan kabel lebih sering muncul daripada di rumah biasa. Kelebihan dari jatah paket dihitung <strong className="text-white">{coaxial.priceFormatted} per meter</strong>.</p>
              <p>Taruh DVR di ruangan yang bisa dikunci, dekat stopkontak dan sambungan internet. Kalau gedungnya sewa, tanyakan ke pengelola apakah boleh mengebor dinding dan membuka plafon. Izin seperti ini lebih baik selesai sebelum teknisi datang.</p>
            </div>
            <ContentFigure
              src="/images/perekam-dan-monitor-cctv-kantor.webp"
              alt="Alat perekam CCTV di atas meja dengan monitor yang menampilkan rekaman ruang kerja dan halaman kantor"
              width={960}
              height={540}
              caption="Alat perekam dan monitor di sebuah kantor. Foto ini bukan contoh isi paket."
              className="mt-5"
            />
          </section>

          <section id="survei-dan-garansi">
            <h2 className={headingStyle}>Survei gratis dan garansi</h2>
            <div className={copyStyle}>
              <p><Link href={PAGES.surveiLokasi.path} className={linkStyle}>Survei lokasi gratis</Link> untuk wilayah Jabodetabek. Cek <Link href={PAGES.area.path} className={linkStyle}>area survei pasang CCTV</Link>, lalu <Link href={PAGES.kontak.path} className={linkStyle}>hubungi tim kami</Link>. Kalau pemasangan harus di luar jam kerja, sampaikan sejak awal supaya jadwalnya bisa dibicarakan.</p>
              <p>Garansi unit 1 tahun untuk Loewix, 2 tahun untuk HiLook dan Hikvision. Pemasangan oleh tim kami bergaransi 3 bulan.</p>
            </div>
          </section>

          <section id="tidak-perlu-jasa">
            <h2 className={headingStyle}>Kapan Anda tidak perlu jasa kami</h2>
            <p className={copyStyle}>Kalau kantor Anda hanya satu ruangan, cukup dipantau satu kamera, dan tidak perlu rekaman di DVR, kamera WiFi yang diatur sendiri sudah memadai. Untuk kantor yang ingin kameranya masuk jaringan, lihat <Link href={PAGES.hikvisionIp2mp.path} className={linkStyle}>IP camera Hikvision 2MP</Link>.</p> <WirelessNote />
          </section>

          <section aria-labelledby="faq-kantor">
            <h2 id="faq-kantor" className={headingStyle}>Pertanyaan seputar CCTV kantor</h2>
            <FaqAccordion items={OFFICE_FAQ} />
          </section>

          <section className="card" aria-labelledby="survei-kantor">
            <h2 id="survei-kantor" className={headingStyle}>Kirim denah atau daftar ruangannya</h2>
            <p className={copyStyle}>Untuk pasang CCTV kantor, kirim lokasi, jumlah lantai, dan ruangan yang perlu dipantau lewat WhatsApp. Denah sederhana sudah cukup untuk pembicaraan awal.</p>
            <WhatsAppButton id="kantor-cta-whatsapp-btn" message="Halo, saya ingin minta survei pasang CCTV untuk kantor." className="btn-primary mt-5">Tanya via WhatsApp</WhatsAppButton>
          </section>
        </div>
      </article>
    </>
  );
}
