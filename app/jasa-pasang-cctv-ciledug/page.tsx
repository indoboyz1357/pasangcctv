import { WirelessNote } from "@/components/WirelessNote";
import Link from "next/link";
import { ContentFigure } from "@/components/ContentFigure";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CILEDUG_FAQ } from "@/content/faq";
import { EXTRA_CABLE, SERIES, getPackage } from "@/content/packages";
import { PAGES, buildMetadata } from "@/content/seo";
import { CONTACT, LOCATION, SITE } from "@/content/site";

const page = PAGES.areaCiledug;
const pageUrl = `${SITE.url}${page.path}`;
const loewix2 = getPackage("loewix-2mp", 2);
const loewix4 = getPackage("loewix-2mp", 4);
const CAMERA_COUNTS = [2, 4, 8];
const [coaxial] = EXTRA_CABLE;
const breadcrumbs = [
  { name: "Beranda", path: "/" },
  { name: "Jasa Pasang CCTV Ciledug", path: page.path },
];

export const metadata = buildMetadata(page);

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${pageUrl}#layanan`,
      name: "Jasa Pasang CCTV Ciledug",
      serviceType: "Pemasangan CCTV",
      description: page.description,
      url: pageUrl,
      areaServed: "Ciledug, Kota Tangerang",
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
      mainEntity: CILEDUG_FAQ.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

const linkStyle = "text-accent hover:underline";
const headingStyle = "mb-4 text-2xl font-extrabold text-white";
const subheadingStyle = "text-lg font-bold text-white";
const copyStyle = "space-y-4 text-text-secondary leading-relaxed";

export default function JasaPasangCCTVCiledug() {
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
          <div className="label-tag">Ciledug</div>
          <h1 className="section-title">Jasa Pasang CCTV Ciledug, <span className="text-accent">Kantor di Paninggilan</span></h1>
          <div className={`mt-5 ${copyStyle}`}>
              <p>Kantor kami ada di Paninggilan, Kecamatan Ciledug, Kota Tangerang. Harga pasang mulai <strong className="text-white">{loewix2.priceFormatted}</strong> untuk 2 kamera dan {loewix4.priceFormatted} untuk 4 kamera Loewix 2MP, sudah termasuk alat, kabel, dan pemasangan.</p>
              <p>Survei lokasi gratis dan Anda tidak wajib memesan setelahnya. Hubungi kami kapan saja, karena kantor buka 24 jam.</p>
          </div>
        </header>

        <div className="space-y-12">
          <section id="kantor">
            <h2 className={headingStyle}>Alamat kantor kami di Ciledug</h2>
            <div className={copyStyle}>
              <p>{LOCATION.fullAddress}. Teleponnya {CONTACT.phone}.</p>
              <p>Lihat titiknya di <a href={LOCATION.googleMapsUrl} target="_blank" rel="noopener noreferrer" className={linkStyle}>Google Maps</a>. Kalau ingin datang, kirim pesan dulu supaya ada yang menemui Anda.</p>
            </div>
          </section>

          <section id="contoh">
            <h2 className={headingStyle}>Contoh pekerjaan kami di Ciledug</h2>
            <div className={copyStyle}>
              <p>Foto ini diambil setelah pemasangan di salah satu lokasi di Ciledug. Perekam diletakkan di bawah TV, dan semua kamera tampil di satu layar. Cara ini cocok untuk rumah yang ingin memantau kamera dari ruang keluarga tanpa membuka HP.</p>
            </div>
            <ContentFigure
              src="/images/monitor-dan-perekam-cctv-pekerjaan-ciledug.webp"
              alt="TV menampilkan banyak rekaman CCTV dengan alat perekam di meja bawahnya, pekerjaan di Ciledug"
              width={502}
              height={420}
              caption="Layar dan alat perekam di salah satu pekerjaan kami di Ciledug. Jumlah kameranya bukan contoh isi paket."
              className="mt-5"
            />
          </section>

          <section id="titik">
            <h2 className={headingStyle}>Titik kamera menurut jenis bangunan</h2>
            <div className={copyStyle}>
              <p>Letak kamera mengikuti jalur orang masuk, bukan luas bangunannya. Tiga keadaan ini yang paling sering menentukan jumlahnya.</p>
              <h3 className={subheadingStyle}>Rumah di gang atau jalan sempit</h3>
              <p>Jarak pagar ke jalan pendek, jadi satu kamera sering bisa melihat pagar sekaligus jalan di depannya. Atur sudutnya supaya tidak masuk ke dalam rumah tetangga di seberang.</p>
            </div>
            <ContentFigure
              src="/images/rekaman-cctv-jalan-lingkungan-dan-gang.webp"
              alt="Monitor menampilkan rekaman CCTV jalan lingkungan, gang, dan depan rumah warga"
              width={960}
              height={540}
              caption="Contoh pantauan jalan lingkungan dari pekerjaan tim kami di Jabodetabek, bukan di Ciledug. Motor diburamkan."
              className="mt-5"
            />
            <div className={`mt-6 ${copyStyle}`}>
              <h3 className={subheadingStyle}>Rumah dua lantai</h3>
              <p>Acuan kami 4 sampai 8 kamera. Selain pintu depan dan carport, balkon dan tangga dalam juga perlu dibahas. Penjelasannya ada di <Link href={PAGES.pasangRumah.path} className={linkStyle}>titik kamera di rumah</Link>.</p>
            </div>
            <ContentFigure
              src="/images/monitor-cctv-rumah-banyak-ruangan.webp"
              alt="Monitor menampilkan rekaman CCTV rumah: ruang makan, ruang tamu, taman, garasi, dan kolam renang"
              width={960}
              height={363}
              caption="Contoh pembagian kamera di rumah dengan banyak ruangan, dari pekerjaan tim kami di Jabodetabek."
              className="mt-5"
            />
            <div className={`mt-6 ${copyStyle}`}>
              <h3 className={subheadingStyle}>Ruko dan tempat usaha</h3>
              <p>Mulai dari pintu depan dan kasir, lalu gudang belakang dan tempat parkir. Ruko dua lantai biasanya cukup dengan 4 kamera. Baca <Link href={PAGES.pasangRuko.path} className={linkStyle}>panduan CCTV untuk ruko</Link>.</p>
            </div>
            <ContentFigure
              src="/images/monitor-cctv-jalan-dan-halaman-bangunan.webp"
              alt="Monitor menampilkan rekaman CCTV jalan depan, halaman, dan ruang dalam sebuah bangunan"
              width={900}
              height={470}
              caption="Contoh kamera yang menghadap jalan, halaman, dan ruang dalam sekaligus. Pekerjaan tim kami di Jabodetabek, orang diburamkan."
              className="mt-5"
            />
          </section>

          <section id="harga">
            <h2 className={headingStyle}>Harga paket terpasang di Ciledug</h2>
            <p className={copyStyle}>Harganya sama dengan wilayah Jabodetabek lain. Tidak ada tambahan transport.</p>
            <div className="mt-5 overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[520px] text-left text-sm">
                <caption className="sr-only">Harga paket CCTV terpasang untuk rumah dan usaha di Ciledug dengan 2, 4, dan 8 kamera per seri</caption>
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
            <p className={`mt-4 ${copyStyle}`}>Jatah kabel sudah ada di dalam paket. Kelebihannya {coaxial.priceFormatted} per meter. Jumlah kamera lain ada di <Link href={PAGES.paket.path} className={linkStyle}>daftar lengkap paket CCTV</Link>, dan penjelasan biayanya di <Link href={PAGES.hargaPasang.path} className={linkStyle}>harga pasang CCTV</Link>.</p>
          </section>

          <section id="kelurahan">
            <h2 className={headingStyle}>Kelurahan di Kecamatan Ciledug</h2>
            <div className={copyStyle}>
              <p>Survei gratis berlaku untuk seluruh kecamatan: Paninggilan, Paninggilan Utara, Parung Serab, Sudimara Barat, Sudimara Jaya, Sudimara Selatan, Sudimara Timur, dan Tajur.</p>
              <p>Rumah Anda di luar Ciledug? Kami melayani seluruh Jabodetabek. Cek <Link href={PAGES.area.path} className={linkStyle}>area survei pasang CCTV</Link>.</p>
            </div>
          </section>

          <section id="alur">
            <h2 className={headingStyle}>Cara meminta survei</h2>
            <div className={copyStyle}>
              <ol className="list-decimal space-y-2 pl-5">
                <li>Kirim alamat dan jenis bangunan lewat WhatsApp.</li>
                <li>Sepakati hari survei. Teknisi melihat titik kamera, jalur kabel, dan tempat perekam.</li>
                <li>Anda menerima saran jumlah kamera dan perkiraan kabel.</li>
                <li>Kalau cocok, pemasangan dijadwalkan. Kalau belum, tidak apa-apa.</li>
              </ol>
              <p>Yang perlu disiapkan sebelum teknisi datang ada di halaman <Link href={PAGES.surveiLokasi.path} className={linkStyle}>survei lokasi gratis</Link>.</p>
            </div>
          </section>

          <section id="bayar">
            <h2 className={headingStyle}>Pembayaran dan garansi</h2>
            <div className={copyStyle}>
              <p>Paket 2 sampai 8 kamera dibayar setelah pemasangan. Mulai 9 kamera, ada uang muka 50 persen. Garansi unit 1 tahun untuk Loewix, 2 tahun untuk HiLook dan Hikvision. Pemasangan bergaransi 3 bulan.</p>
              <p>CCTV Anda sudah terpasang tetapi bermasalah? Kami juga melayani <Link href={PAGES.service.path} className={linkStyle}>servis CCTV</Link>, <Link href={PAGES.tambahKamera.path} className={linkStyle}>tambah kamera</Link>, dan <Link href={PAGES.pindahKamera.path} className={linkStyle}>pindah kamera</Link>.</p>
            </div>
          </section>

          <section id="tidak-perlu-jasa">
            <h2 className={headingStyle}>Kapan Anda tidak perlu jasa kami</h2>
            <div className={copyStyle}>
              <p>Kalau hanya butuh satu kamera di dalam ruangan dan tidak perlu rekaman di DVR, kamera WiFi yang dipasang sendiri sudah cukup, meskipun kantor kami dekat dari rumah Anda.</p> <WirelessNote />
            </div>
          </section>

          <section aria-labelledby="faq-halaman">
            <h2 id="faq-halaman" className={headingStyle}>Pertanyaan seputar CCTV di Ciledug</h2>
            <FaqAccordion items={CILEDUG_FAQ} />
          </section>

          <section className="card" aria-labelledby="ajakan">
            <h2 id="ajakan" className={headingStyle}>Minta survei di Ciledug</h2>
            <p className={copyStyle}>Untuk jasa pasang CCTV Ciledug, kirim nama jalan, jenis bangunan, dan area yang ingin dipantau lewat WhatsApp.</p>
            <WhatsAppButton id="ciledug-cta-whatsapp-btn" message="Halo, saya di Ciledug dan ingin minta survei pasang CCTV." className="btn-primary mt-5">Tanya via WhatsApp</WhatsAppButton>
          </section>
        </div>
      </article>
    </>
  );
}
