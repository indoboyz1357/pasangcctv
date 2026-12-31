import { WirelessNote } from "@/components/WirelessNote";
import Link from "next/link";
import { ContentFigure } from "@/components/ContentFigure";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { FOUR_CAMERA_FAQ } from "@/content/faq";
import { EXTRA_CABLE, SERIES, formatRupiah, getPackage } from "@/content/packages";
import { PAGES, buildMetadata } from "@/content/seo";
import { SITE } from "@/content/site";

const page = PAGES.hargaPasang4Kamera;
const pageUrl = `${SITE.url}${page.path}`;
const loewix = getPackage("loewix-2mp", 4);
const hilook = getPackage("hilook-2mp", 4);
const hikvision = getPackage("hikvision-2mp", 4);
const [coaxial] = EXTRA_CABLE;
const breadcrumbs = [
  { name: "Beranda", path: "/" },
  { name: "Rincian Harga", path: PAGES.hargaPasang.path },
  { name: "4 Kamera", path: page.path },
];

export const metadata = buildMetadata(page);

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: page.title, description: page.description, inLanguage: "id-ID", dateModified: page.lastModified },
    {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map(({ name, path }, index) => ({
        "@type": "ListItem", position: index + 1, name, item: `${SITE.url}${path}`,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: FOUR_CAMERA_FAQ.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

const linkStyle = "text-accent hover:underline";
const headingStyle = "mb-4 text-2xl font-extrabold text-white";
const copyStyle = "space-y-4 text-text-secondary leading-relaxed";

export default function HargaPasangCCTV4Kamera() {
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
          <div className="label-tag">Harga paket terpasang</div>
          <h1 className="section-title">Harga Pasang CCTV 4 Kamera <span className="text-accent">untuk Rumah dan Ruko</span></h1>
          <div className={`mt-5 ${copyStyle}`}>
            <p>
              Biaya pasang CCTV 4 kamera mulai <strong className="text-white">{loewix.priceFormatted}</strong> untuk Loewix 2MP. Harga itu sudah termasuk kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP. Pembayaran dilakukan setelah pemasangan.
            </p>
            <p>
              Empat titik cocok untuk rumah satu lantai yang pintu masuknya lebih dari satu, rumah dua lantai yang kebutuhannya sederhana, dan ruko dua lantai. Kalau tempat Anda lebih kecil, paket 2 kamera mungkin sudah cukup.
            </p>
          </div>
        </header>

        <div className="space-y-12">
          <section id="harga-per-seri">
            <h2 className={headingStyle}>Harga paket CCTV 4 kamera per seri</h2>
            <p className={copyStyle}>
              Angka di tabel adalah harga total untuk satu paket yang sudah terpasang. Anda tidak perlu menambah ongkos pasang per kamera.
            </p>
            <div className="mt-5 overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Harga terpasang dan garansi unit untuk lima seri paket empat kamera</caption>
                <thead className="bg-surface text-white">
                  <tr>
                    <th scope="col" className="px-3 py-3 sm:px-4">Seri</th>
                    <th scope="col" className="px-3 py-3 sm:px-4">Harga paket</th>
                    <th scope="col" className="px-3 py-3 sm:px-4">Garansi unit</th>
                  </tr>
                </thead>
                <tbody className="text-text-secondary">
                  {SERIES.map((series) => (
                    <tr key={series.id} className="border-t border-border">
                      <th scope="row" className="px-3 py-3 sm:px-4 font-medium">{series.title}</th>
                      <td className="px-3 py-3 sm:px-4 whitespace-nowrap text-white">{getPackage(series.id, 4).priceFormatted}</td>
                      <td className="px-3 py-3 sm:px-4">{series.warranty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={`mt-4 ${copyStyle}`}>
              Harga untuk 2, 8, dan 16 kamera bisa dibandingkan di <Link href={PAGES.hargaPasang.path} className={linkStyle}>tabel harga per jumlah kamera</Link>.
            </p>
            <ContentFigure
              src="/images/monitor-cctv-rumah-4-kamera.webp"
              alt="Layar monitor menampilkan empat rekaman CCTV rumah: jalan depan, taman samping, carport, dan area belakang"
              width={960}
              height={540}
              caption="Contoh tampilan 4 kamera di rumah yang kami pasang: jalan depan, taman samping, carport, dan area belakang. Foto ini bukan contoh isi paket."
              className="mt-5"
            />
          </section>

          <section id="beda-merek">
            <h2 className={headingStyle}>Beda Loewix, HiLook, dan Hikvision</h2>
            <div className={copyStyle}>
              <p>Beda yang paling mudah dibandingkan adalah harga dan garansi unit. Loewix bergaransi 1 tahun, sedangkan HiLook dan Hikvision 2 tahun. Untuk 4 kamera 2MP, HiLook lebih mahal {formatRupiah(hilook.price - loewix.price)} dari Loewix, dan Hikvision lebih mahal {formatRupiah(hikvision.price - loewix.price)}.</p>
              <p>Loewix 2MP di sini memakai kamera ColorVu, artinya gambar tetap berwarna di malam hari. Kameranya juga merekam suara 1 arah. HiLook dan Hikvision punya pilihan 5MP, yang tidak ada di seri Loewix kami. HiLook sendiri adalah merek di bawah Hikvision.</p>
              <p>Menurut kami, 2MP cukup untuk rumah. Jarak pandang jernihnya sekitar 10 meter ke depan, sedangkan 5MP sekitar 15 sampai 20 meter. Angka itu perkiraan dari pengalaman di lapangan. Pertimbangkan 5MP kalau halaman atau carport Anda memanjang jauh dari kamera.</p>
            </div>
          </section>

          <section id="isi-paket">
            <h2 className={headingStyle}>Apa saja yang termasuk dalam paket</h2>
            <div className={copyStyle}>
              <p>Semua seri mencakup kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP. Saat serah terima, teknisi menunjukkan cara melihat kamera dari HP dan cara membuka rekaman yang sudah lewat.</p>
              <p>Sebagai contoh, paket Loewix 4 kamera berisi DVR {loewix.dvr}, hard disk {loewix.hdd}, kabel {loewix.cable}, power supply, dan konektor. Anda bebas menentukan berapa kamera indoor dan berapa yang outdoor. Contoh ini hanya berlaku untuk Loewix. Jumlah kamera lain di seri itu ada di <Link href={PAGES.loewix2mp.path} className={linkStyle}>paket CCTV Loewix 2MP ColorVu</Link>.</p>
            </div>
          </section>

          <section id="titik-kamera">
            <h2 className={headingStyle}>Di mana 4 kamera dipasang</h2>
            <div className={copyStyle}>
              <p>Dahulukan tempat orang bisa masuk. Untuk rumah, itu biasanya pintu depan, carport, dan pintu belakang. Titik keempat dipakai untuk area yang masih belum terlihat, misalnya samping rumah atau ruang keluarga. Pertimbangan tiap titik dibahas di <Link href={PAGES.pasangRumah.path} className={linkStyle}>titik kamera untuk rumah</Link>.</p>
              <p>Untuk ruko dua lantai, pembagian yang umum adalah satu di depan, satu di kasir, satu di tangga atau lorong, dan satu di gudang belakang. Kamera kasir diarahkan ke meja transaksi. Selengkapnya ada di <Link href={PAGES.pasangRuko.path} className={linkStyle}>titik kamera untuk ruko</Link>.</p>
              <p>Pernah ada pelanggan yang meminta 2 kamera. Setelah survei, jumlahnya naik menjadi 4 supaya tidak ada blind spot, yaitu area yang tidak terjangkau kamera. Karena itu, daftar titik dari Anda kami cek lagi di lokasi.</p>
            </div>
          </section>

          <section id="lebih-kecil-atau-besar">
            <h2 className={headingStyle}>Kapan cukup 2, kapan perlu 8</h2>
            <div className={copyStyle}>
              <p>Kios, rumah kontrakan, dan rumah kecil umumnya cukup dengan 2 kamera. Satu di pintu depan, satu di dalam ruangan. Rinciannya ada di halaman <Link href={PAGES.hargaPasang2Kamera.path} className={linkStyle}>harga pasang CCTV 2 kamera</Link>.</p>
              <p>Rumah dua lantai bisa butuh 4 sampai 8 kamera, tergantung jumlah pintu masuk dan area yang ingin dilihat. Kantor biasanya 6 sampai 8. Kalau daftar titik Anda sudah lebih dari empat, bandingkan dengan <Link href={PAGES.hargaPasang8Kamera.path} className={linkStyle}>paket CCTV 8 kamera untuk kantor</Link>.</p>
              <p>Hitung titiknya sebelum memesan. DVR {loewix.dvr} di paket Loewix terisi penuh oleh 4 kamera.</p>
            </div>
          </section>

          <section id="jatah-kabel">
            <h2 className={headingStyle}>Jatah kabel dan biaya kelebihan</h2>
            <div className={copyStyle}>
              <p>Kabel yang melebihi jatah paket dikenakan <strong className="text-white">{coaxial.priceFormatted} per meter</strong>. Paket Loewix 4 kamera membawa {loewix.cable}, dibagi untuk empat jalur dari DVR ke tiap kamera.</p>
              <p>Rumah berukuran 6x15 meter biasanya cukup dengan kabel dari paket. Ruko dua lantai juga umumnya cukup, tergantung letak DVR. Kalau kamera belakang jauh dari DVR, sebutkan saat survei supaya jalurnya dihitung lebih dulu.</p>
            </div>
          </section>

          <section id="bayar-survei-garansi">
            <h2 className={headingStyle}>Cara bayar, survei, dan garansi</h2>
            <div className={copyStyle}>
              <p>Paket 4 kamera dibayar setelah pemasangan, tanpa uang muka. Aturan ini berlaku untuk semua merek di tabel.</p>
              <p>Survei gratis untuk wilayah Jabodetabek. Cek <Link href={PAGES.area.path} className={linkStyle}>area survei pasang CCTV</Link>, lalu <Link href={PAGES.kontak.path} className={linkStyle}>hubungi tim kami</Link> untuk menentukan jadwalnya. Sebutkan jenis bangunan, jumlah lantai, dan pintu masuk yang ada.</p>
              <p>Selain garansi unit di tabel, pemasangan oleh tim kami bergaransi 3 bulan.</p>
            </div>
          </section>

          <section id="tidak-perlu-jasa">
            <h2 className={headingStyle}>Kapan Anda tidak perlu jasa kami</h2>
            <p className={copyStyle}>Kalau hanya ingin memantau satu ruangan, tidak perlu rekaman di DVR, dan tidak keberatan mengatur sendiri, kamera WiFi sudah cukup. Anda tidak perlu paket 4 kamera untuk itu.</p> <WirelessNote />
          </section>

          <section aria-labelledby="faq-4-kamera">
            <h2 id="faq-4-kamera" className={headingStyle}>Pertanyaan seputar paket 4 kamera</h2>
            <FaqAccordion items={FOUR_CAMERA_FAQ} />
          </section>

          <section className="card" aria-labelledby="survei-4-kamera">
            <h2 id="survei-4-kamera" className={headingStyle}>Cek dulu titiknya bersama teknisi</h2>
            <p className={copyStyle}>Harga pasang CCTV 4 kamera di tabel sudah mencakup perangkat dan pemasangan. Kirim lokasi dan daftar area yang ingin dipantau lewat WhatsApp, lalu kami jadwalkan survei gratis.</p>
            <WhatsAppButton id="empat-kamera-cta-whatsapp-btn" message="Halo, saya ingin minta survei untuk paket CCTV 4 kamera." className="btn-primary mt-5">Tanya via WhatsApp</WhatsAppButton>
          </section>
        </div>
      </article>
    </>
  );
}
