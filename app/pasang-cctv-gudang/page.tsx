import { WirelessNote } from "@/components/WirelessNote";
import Link from "next/link";
import { ContentFigure } from "@/components/ContentFigure";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WAREHOUSE_FAQ } from "@/content/faq";
import { EXTRA_CABLE, SERIES, getPackage } from "@/content/packages";
import { PAGES, buildMetadata } from "@/content/seo";
import { SERVICE_AREA, SITE } from "@/content/site";

const page = PAGES.pasangGudang;
const pageUrl = `${SITE.url}${page.path}`;
const loewix8 = getPackage("loewix-2mp", 8);
const loewix16 = getPackage("loewix-2mp", 16);
const CAMERA_COUNTS = [8, 12, 16];
const [coaxial] = EXTRA_CABLE;
const breadcrumbs = [
  { name: "Beranda", path: "/" },
  { name: "Pasang CCTV Gudang", path: page.path },
];

export const metadata = buildMetadata(page);

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${pageUrl}#layanan`,
      name: "Pasang CCTV Gudang",
      serviceType: "Pemasangan CCTV gudang",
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
      mainEntity: WAREHOUSE_FAQ.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

const linkStyle = "text-accent hover:underline";
const headingStyle = "mb-4 text-2xl font-extrabold text-white";
const subheadingStyle = "text-lg font-bold text-white";
const copyStyle = "space-y-4 text-text-secondary leading-relaxed";

export default function PasangCCTVGudang() {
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
          <div className="label-tag">Gudang</div>
          <h1 className="section-title">Pasang CCTV Gudang: <span className="text-accent">Titik Kamera dan Harga</span></h1>
          <div className={`mt-5 ${copyStyle}`}>
            <p>
              Harga pasang CCTV gudang mulai <strong className="text-white">{loewix8.priceFormatted}</strong> untuk 8 kamera dan {loewix16.priceFormatted} untuk 16 kamera Loewix 2MP. Kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP sudah termasuk.
            </p>
            <p>
              Berapa kamera yang Anda butuhkan? Kami tidak memberi patokan jumlah untuk gudang. Rak yang tinggi bisa menutup pandangan kamera, jadi dua gudang dengan luas sama belum tentu butuh jumlah yang sama.
            </p>
          </div>
        </header>

        <div className="space-y-12">
          <section id="titik-kamera">
            <h2 className={headingStyle}>Titik yang perlu dibahas di gudang</h2>
            <div className={copyStyle}>
              <h3 className={subheadingStyle}>Pintu bongkar muat</h3>
              <p>Mulai dari sini, karena semua barang lewat pintu ini. Kamera sebaiknya melihat bak kendaraan sekaligus barang yang diturunkan. Pintu yang terbuka lebar di siang hari membuat bagian dalam tampak gelap, jadi arah kameranya perlu dicoba di lokasi.</p>
              <h3 className={subheadingStyle}>Lorong di antara rak</h3>
              <p>Kamera di ujung lorong melihat sepanjang jalur itu, tetapi tidak melihat lorong sebelahnya. Karena itu jumlah lorong sering lebih menentukan daripada luas lantai. Lorong yang jarang dilewati bisa dipantau dari pintu masuknya saja.</p>
            </div>
            <ContentFigure
              src="/images/rak-pallet-dan-jalur-pipa-di-gudang.webp"
              alt="Rak palet biru dan oranye di gudang dengan jalur pipa melintang dan kamera CCTV kecil di bawahnya"
              width={960}
              height={540}
              caption="Rak palet menutup sebagian ruangan. Kamera perlu ditempatkan di titik yang tidak terhalang rak dan tumpukan barang."
              className="mt-5"
            />
            <div className={`mt-6 ${copyStyle}`}>
              <h3 className={subheadingStyle}>Ruang simpan barang kecil atau bernilai</h3>
              <p>Barang yang mudah dibawa lebih baik dikumpulkan di satu ruangan. Satu kamera yang menghadap rak dan pintunya lebih mudah diperiksa daripada mencari barang yang sama di seluruh gudang.</p>
            </div>
            <ContentFigure
              src="/images/sudut-kamera-ruang-simpan-peralatan.webp"
              alt="Rekaman CCTV ruang simpan peralatan dengan rak besi, tumpukan kardus, dan pintu terbuka"
              width={960}
              height={540}
              caption="Contoh sudut kamera ruang simpan. Rak, lantai, dan pintu masuk terlihat dalam satu gambar."
              className="mt-5"
            />
            <div className={`mt-6 ${copyStyle}`}>
              <h3 className={subheadingStyle}>Halaman, gerbang, dan pos jaga</h3>
              <p>Arahkan kamera ke jalur keluar masuk kendaraan. Kalau halamannya gelap, cek dulu lampunya sebelum menambah kamera. Bagian ini lebih sering diperiksa untuk kejadian malam hari.</p>
            </div>
            <ContentFigure
              src="/images/monitor-cctv-halaman-pabrik-malam-hari.webp"
              alt="Monitor menampilkan banyak rekaman CCTV halaman dan area kerja pabrik pada malam hari"
              width={960}
              height={364}
              caption="Halaman dan area kerja sebuah pabrik di malam hari. Titik yang dekat lampu tampak lebih jelas. Sebagian gambar diburamkan."
              className="mt-5"
            />
          </section>

          <section id="survei">
            <h2 className={headingStyle}>Yang kami periksa saat survei gudang</h2>
            <div className={copyStyle}>
              <p>Jumlah kamera ditentukan oleh survei, bukan tebakan. Tim survei memberi masukan tentang titik yang dibutuhkan, lalu menyesuaikannya dengan anggaran Anda. Di gudang, ini yang diperiksa:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li><strong className="text-white">Ketinggian pemasangan.</strong> Kamera yang terlalu tinggi lebih banyak merekam bagian atas kepala.</li>
                <li><strong className="text-white">Jarak dan jalur kabel.</strong> Setiap kamera menarik kabelnya sendiri ke DVR.</li>
                <li><strong className="text-white">Sumber listrik.</strong> DVR dan power supply perlu tempat yang listriknya tidak ikut dimatikan saat gudang tutup.</li>
                <li><strong className="text-white">Titik buta.</strong> Bagian di balik rak, tumpukan palet, dan sudut dekat pintu.</li>
                <li><strong className="text-white">Jaringan internet.</strong> Dibutuhkan kalau Anda ingin membuka rekaman dari HP. Tanpa itu, <Link href="/blog/cctv-tanpa-internet/" className={linkStyle}>DVR tetap merekam</Link>.</li>
              </ul>
              <p>Survei tidak dipungut biaya untuk wilayah Jabodetabek. Yang perlu disiapkan ada di halaman <Link href={PAGES.surveiLokasi.path} className={linkStyle}>survei lokasi gratis</Link>.</p>
            </div>
          </section>

          <section id="harga">
            <h2 className={headingStyle}>Harga paket CCTV untuk gudang</h2>
            <p className={copyStyle}>Tabel ini memuat total satu paket terpasang. Pakai sebagai gambaran anggaran sebelum survei.</p>
            <div className="mt-5 overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[520px] text-left text-sm">
                <caption className="sr-only">Harga paket CCTV terpasang untuk gudang dengan 8, 12, dan 16 kamera per seri</caption>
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
            <p className={`mt-4 ${copyStyle}`}>Mulai 9 kamera, ada uang muka 50 persen dan sisanya dibayar setelah pemasangan. Rincian paket terbesar ada di <Link href={PAGES.hargaPasang16Kamera.path} className={linkStyle}>harga pasang CCTV 16 kamera</Link>. Untuk gudang kecil, lihat <Link href={PAGES.hargaPasang8Kamera.path} className={linkStyle}>paket CCTV 8 kamera</Link> atau <Link href={PAGES.paket.path} className={linkStyle}>daftar lengkap paket CCTV</Link>.</p>
          </section>

          <section id="resolusi-dan-kabel">
            <h2 className={headingStyle}>2MP atau 5MP, dan soal kabelnya</h2>
            <div className={copyStyle}>
              <p>Kamera 2MP jernih sampai sekitar 10 meter ke depan. Untuk 5MP, jaraknya sekitar 15 sampai 20 meter. Angka ini perkiraan kami dari lapangan. Lorong pendek dan ruang simpan cukup dengan 2MP, sedangkan halaman atau lorong panjang layak dibandingkan dengan 5MP.</p>
              <p>Kabel di luar jatah paket dihitung <strong className="text-white">{coaxial.priceFormatted} per meter</strong>. Di gudang, tambahan ini perlu diperhitungkan sejak awal karena jarak kamera ke DVR bisa jauh. Letak DVR di tengah bangunan biasanya lebih hemat kabel daripada di ujung.</p>
            </div>
            <ContentFigure
              src="/images/monitor-cctv-gudang-malam-hari.webp"
              alt="Monitor menampilkan 16 rekaman CCTV gudang dan ruang produksi pada malam hari, sebagian hitam putih"
              width={960}
              height={540}
              caption="Tampilan 16 kamera di satu lokasi pada malam hari. Kamera di area gelap merekam hitam putih. Orang di rekaman diburamkan."
              className="mt-5"
            />
          </section>

          <section id="lebih-dari-16">
            <h2 className={headingStyle}>Kalau butuh lebih dari 16 kamera</h2>
            <p className={copyStyle}>Tidak ada harga paketnya di situs ini. Penawarannya ditentukan setelah survei lokasi. Kami pernah mengerjakan pabrik minyak goreng di Bekasi dengan kamera DarkFighter, pendeteksi panas, dan alarm. Kalau gudang Anda menyimpan barang yang mudah terbakar, sampaikan sejak awal.</p>
          </section>

          <section id="garansi">
            <h2 className={headingStyle}>Garansi</h2>
            <p className={copyStyle}>Garansi unit 1 tahun untuk Loewix, 2 tahun untuk HiLook dan Hikvision. Pemasangan oleh tim kami bergaransi 3 bulan. Untuk memastikan lokasi gudang masuk jangkauan, cek <Link href={PAGES.area.path} className={linkStyle}>area survei pasang CCTV</Link>.</p>
          </section>

          <section id="tidak-perlu-jasa">
            <h2 className={headingStyle}>Kapan Anda tidak perlu jasa kami</h2>
            <p className={copyStyle}>Kalau yang Anda sebut gudang hanya satu ruangan di rumah atau toko, cukup satu kamera, dan tidak perlu rekaman di DVR, kamera WiFi yang diatur sendiri sudah memadai.</p> <WirelessNote />
          </section>

          <section aria-labelledby="faq-gudang">
            <h2 id="faq-gudang" className={headingStyle}>Pertanyaan seputar CCTV gudang</h2>
            <FaqAccordion items={WAREHOUSE_FAQ} />
          </section>

          <section className="card" aria-labelledby="survei-gudang">
            <h2 id="survei-gudang" className={headingStyle}>Kirim foto rak dan pintunya</h2>
            <p className={copyStyle}>Untuk pasang CCTV gudang, kirim lokasi, perkiraan ukuran, dan foto susunan raknya lewat WhatsApp. Setelah itu jadwal surveinya bisa disepakati.</p>
            <WhatsAppButton id="gudang-cta-whatsapp-btn" message="Halo, saya ingin minta survei pasang CCTV untuk gudang." className="btn-primary mt-5">Tanya via WhatsApp</WhatsAppButton>
          </section>
        </div>
      </article>
    </>
  );
}
