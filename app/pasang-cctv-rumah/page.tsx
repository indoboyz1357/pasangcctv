import { WirelessNote } from "@/components/WirelessNote";
import Link from "next/link";
import { ContentFigure } from "@/components/ContentFigure";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { HOUSE_FAQ } from "@/content/faq";
import { EXTRA_CABLE, SERIES, getPackage } from "@/content/packages";
import { PAGES, buildMetadata } from "@/content/seo";
import { SERVICE_AREA, SITE } from "@/content/site";

const page = PAGES.pasangRumah;
const pageUrl = `${SITE.url}${page.path}`;
const loewix2 = getPackage("loewix-2mp", 2);
const loewix4 = getPackage("loewix-2mp", 4);
const CAMERA_COUNTS = [2, 4, 8];
const [coaxial] = EXTRA_CABLE;
const breadcrumbs = [
  { name: "Beranda", path: "/" },
  { name: "Pasang CCTV Rumah", path: page.path },
];

export const metadata = buildMetadata(page);

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${pageUrl}#layanan`,
      name: "Pasang CCTV Rumah",
      serviceType: "Pemasangan CCTV rumah",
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
      mainEntity: HOUSE_FAQ.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

const linkStyle = "text-accent hover:underline";
const headingStyle = "mb-4 text-2xl font-extrabold text-white";
const subheadingStyle = "text-lg font-bold text-white";
const copyStyle = "space-y-4 text-text-secondary leading-relaxed";

export default function PasangCCTVRumah() {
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
          <div className="label-tag">Rumah tinggal</div>
          <h1 className="section-title">Pasang CCTV Rumah: <span className="text-accent">Titik Kamera dan Harga</span></h1>
          <div className={`mt-5 ${copyStyle}`}>
            <p>
              Pasang CCTV rumah mulai <strong className="text-white">{loewix2.priceFormatted}</strong> untuk 2 kamera, atau {loewix4.priceFormatted} untuk 4 kamera Loewix 2MP. Harga itu sudah termasuk kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP. Paket untuk rumah dibayar setelah pemasangan. Kalau rumah Anda merangkap toko, baca juga <Link href={PAGES.pasangRuko.path} className={linkStyle}>pasang CCTV untuk ruko</Link>.
            </p>
            <p>
              Rumah satu lantai biasanya butuh 2 sampai 4 kamera, dan rumah dua lantai 4 sampai 8. Yang menentukan adalah jumlah pintu masuk dan area yang ingin Anda lihat, bukan luas tanahnya saja.
            </p>
          </div>
        </header>

        <div className="space-y-12">
          <section id="titik-kamera">
            <h2 className={headingStyle}>Titik kamera yang perlu didahulukan</h2>
            <div className={copyStyle}>
              <p>Mulai dari tempat orang bisa masuk, baru ke area dalam. Kalau jumlah kameranya terbatas, urutan ini membantu memilih mana yang dipasang lebih dulu.</p>
              <h3 className={subheadingStyle}>Pintu depan dan pagar</h3>
              <p>Ini titik pertama yang kami sarankan. Arahkan kamera supaya wajah orang terlihat saat mendekat. Kamera yang terlalu tinggi dan menghadap lurus ke bawah hanya merekam bagian atas kepala.</p>
              <h3 className={subheadingStyle}>Carport</h3>
              <p>Satu kamera di sini memantau kendaraan dan gerbang sekaligus, selama tidak terhalang tiang atau atap. Untuk pintu depan dan carport, kami menyarankan kamera ColorVu. Gambarnya tetap berwarna di malam hari, jadi warna baju atau kendaraan masih bisa dikenali.</p>
              <h3 className={subheadingStyle}>Pintu belakang dan samping rumah</h3>
              <p>Area ini jarang terlihat dari dalam rumah. Tangga jemuran, pintu dapur, dan lorong samping sering terlewat saat orang menghitung titik sendiri.</p>
            </div>
            <ContentFigure
              src="/images/sudut-kamera-teras-dan-halaman-belakang-rumah.webp"
              alt="Dua tampilan kamera CCTV rumah: teras depan dengan tangga dan taman, serta halaman belakang dengan tangga putar dan pintu dapur"
              width={1160}
              height={304}
              caption="Dua sudut dari satu rumah: teras depan di kiri, halaman belakang dengan pintu dapur di kanan."
              className="mt-5"
            />
            <div className={`mt-6 ${copyStyle}`}>
              <h3 className={subheadingStyle}>Ruang tamu atau ruang keluarga</h3>
              <p>Kamera di dalam sebaiknya menghadap pintu masuk. Orang yang lolos dari kamera luar akan tetap terekam saat melewati pintu itu. Bicarakan dulu dengan penghuni lain, dan jangan memasang kamera di kamar tidur atau kamar mandi.</p>
            </div>
            <ContentFigure
              src="/images/sudut-kamera-ruang-tamu-rumah.webp"
              alt="Tampilan kamera CCTV di ruang tamu dengan sofa biru, menghadap pintu depan yang terbuka"
              width={960}
              height={513}
              caption="Kamera ruang tamu yang menghadap pintu depan, dilihat dari layar monitor."
              className="mt-5"
            />
          </section>

          <section id="jumlah-kamera">
            <h2 className={headingStyle}>Berapa kamera untuk rumah Anda</h2>
            <div className={copyStyle}>
              <p>Pakai acuan ini sebagai titik awal, lalu cocokkan dengan daftar titik di atas.</p>
              <ul className="list-disc space-y-2 pl-5">
                <li><strong className="text-white">Rumah kontrakan atau rumah kecil: 2 kamera.</strong> Satu di pintu depan, satu di dalam ruangan. Lihat <Link href={PAGES.hargaPasang2Kamera.path} className={linkStyle}>harga pasang CCTV 2 kamera</Link>.</li>
                <li><strong className="text-white">Rumah satu lantai: 2 sampai 4 kamera.</strong> Pintu depan, carport, dan pintu belakang biasanya sudah tercakup. Pembagiannya ada di <Link href={PAGES.hargaPasang4Kamera.path} className={linkStyle}>rincian paket CCTV 4 kamera</Link>.</li>
                <li><strong className="text-white">Rumah dua lantai: 4 sampai 8 kamera.</strong> Tambahan titiknya antara lain balkon, tangga dalam, dan samping rumah. Bandingkan dengan <Link href={PAGES.hargaPasang8Kamera.path} className={linkStyle}>paket CCTV 8 kamera</Link>.</li>
              </ul>
              <p>Belum yakin angkanya? Ikuti cara menghitung di <Link href="/blog/berapa-kamera-cctv-untuk-rumah/" className={linkStyle}>berapa kamera CCTV untuk rumah</Link>.</p>
              <p>Kamera 2MP cukup untuk kebanyakan rumah. Jarak pandang jernihnya sekitar 10 meter ke depan, menurut perkiraan kami dari lapangan. Kalau halaman Anda lebih panjang dari itu, kamera 5MP bisa menjangkau sekitar 15 sampai 20 meter.</p>
            </div>
          </section>

          <section id="harga">
            <h2 className={headingStyle}>Harga paket CCTV untuk rumah</h2>
            <p className={copyStyle}>Tabel ini memuat harga total terpasang untuk tiga jumlah yang paling sesuai dengan rumah tinggal.</p>
            <div className="mt-5 overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[520px] text-left text-sm">
                <caption className="sr-only">Harga paket CCTV terpasang untuk rumah dengan 2, 4, dan 8 kamera per seri</caption>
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
            <p className={`mt-4 ${copyStyle}`}>Butuh 3, 5, 6, atau 7 kamera? Harganya ada di <Link href={PAGES.paket.path} className={linkStyle}>daftar lengkap paket CCTV</Link>.</p>
          </section>

          <section id="kabel">
            <h2 className={headingStyle}>Jalur kabel dan tempat DVR</h2>
            <div className={copyStyle}>
              <p>Untuk rumah biasa berukuran 6x15 meter, kabel di paket biasanya sudah cukup. Tambahan lebih sering muncul di rumah yang luas. Kelebihannya dihitung <strong className="text-white">{coaxial.priceFormatted} per meter</strong>.</p>
              <p>Setiap kamera menarik kabelnya sendiri ke DVR. Jadi pilih tempat DVR yang aman, dekat stopkontak, dan tidak terlalu jauh dari kamera terjauh. Jangan menaruhnya di dekat pintu depan, karena rekaman ikut hilang kalau alatnya diambil.</p>
              <p>Kalau rumah masih dibangun atau direnovasi, minta survei sebelum plafon ditutup. Jalur kabel lebih mudah direncanakan saat plafon masih terbuka.</p>
            </div>
            <ContentFigure
              src="/images/kamera-dome-dan-jalur-kabel-dinding.webp"
              alt="Kamera CCTV dome putih di dinding dalam ruangan dekat AC, dengan jalur kabel tertutup di sudut dinding"
              width={960}
              height={540}
              caption="Contoh kamera dome di dalam ruangan. Kabelnya turun lewat sudut dinding."
              className="mt-5"
            />
          </section>

          <section id="pantau-dari-hp">
            <h2 className={headingStyle}>Pantau rumah dari HP</h2>
            <div className={copyStyle}>
              <p>Setting ke HP sudah termasuk di semua paket. Saat serah terima, teknisi menunjukkan cara melihat kamera secara langsung dan cara membuka rekaman lama. Untuk memantau dari luar, DVR di rumah perlu tersambung ke internet.</p>
              <p>Siapkan HP yang akan dipakai saat teknisi datang, supaya bisa langsung dicoba di tempat.</p>
            </div>
            <ContentFigure
              src="/images/pantau-cctv-rumah-dari-hp.webp"
              alt="HP menampilkan rekaman kamera CCTV rumah yang sama dengan monitor di belakangnya"
              width={960}
              height={527}
              caption="Tampilan kamera yang sama di monitor dan di HP, dari sebuah rumah yang kami pasang."
              className="mt-5"
            />
          </section>

          <section id="survei-dan-garansi">
            <h2 className={headingStyle}>Survei gratis dan garansi</h2>
            <div className={copyStyle}>
              <p><Link href={PAGES.surveiLokasi.path} className={linkStyle}>Survei lokasi gratis</Link> untuk wilayah Jabodetabek. Teknisi melihat titik masuk, jalur kabel, dan tempat DVR, lalu menyarankan jumlah kamera. Cek <Link href={PAGES.area.path} className={linkStyle}>area survei pasang CCTV</Link> atau <Link href={PAGES.kontak.path} className={linkStyle}>hubungi tim kami</Link>.</p>
              <p>Garansi unit 1 tahun untuk Loewix dan 2 tahun untuk HiLook serta Hikvision. Pemasangan oleh tim kami bergaransi 3 bulan.</p>
            </div>
          </section>

          <section id="tidak-perlu-jasa">
            <h2 className={headingStyle}>Kapan Anda tidak perlu jasa kami</h2>
            <p className={copyStyle}>Kalau Anda hanya ingin melihat satu ruangan, misalnya ruang bermain anak, kamera WiFi sudah cukup. Syaratnya, Anda tidak perlu rekaman di DVR dan bisa mengatur perangkatnya sendiri. Pertimbangannya ada di <Link href="/blog/pasang-cctv-sendiri/" className={linkStyle}>pasang CCTV sendiri atau pakai jasa</Link>.</p> <WirelessNote />
          </section>

          <section aria-labelledby="faq-rumah">
            <h2 id="faq-rumah" className={headingStyle}>Pertanyaan seputar CCTV rumah</h2>
            <FaqAccordion items={HOUSE_FAQ} />
          </section>

          <section className="card" aria-labelledby="survei-rumah">
            <h2 id="survei-rumah" className={headingStyle}>Kirim daftar titiknya, kami cek di lokasi</h2>
            <p className={copyStyle}>Sebelum pasang CCTV rumah, catat pintu masuk dan area yang ingin dipantau. Kirim lewat WhatsApp bersama lokasi dan jumlah lantai, lalu kami jadwalkan survei gratis.</p>
            <WhatsAppButton id="rumah-cta-whatsapp-btn" message="Halo, saya ingin minta survei pasang CCTV untuk rumah." className="btn-primary mt-5">Tanya via WhatsApp</WhatsAppButton>
          </section>
        </div>
      </article>
    </>
  );
}
