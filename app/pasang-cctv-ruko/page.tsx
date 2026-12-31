import { WirelessNote } from "@/components/WirelessNote";
import Link from "next/link";
import { ContentFigure } from "@/components/ContentFigure";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SHOPHOUSE_FAQ } from "@/content/faq";
import { EXTRA_CABLE, SERIES, getPackage } from "@/content/packages";
import { PAGES, buildMetadata } from "@/content/seo";
import { SERVICE_AREA, SITE } from "@/content/site";

const page = PAGES.pasangRuko;
const pageUrl = `${SITE.url}${page.path}`;
const loewix4 = getPackage("loewix-2mp", 4);
const CAMERA_COUNTS = [4, 6, 8];
const [coaxial] = EXTRA_CABLE;
const breadcrumbs = [
  { name: "Beranda", path: "/" },
  { name: "Pasang CCTV Ruko", path: page.path },
];

export const metadata = buildMetadata(page);

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${pageUrl}#layanan`,
      name: "Pasang CCTV Ruko",
      serviceType: "Pemasangan CCTV ruko",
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
      mainEntity: SHOPHOUSE_FAQ.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

const linkStyle = "text-accent hover:underline";
const headingStyle = "mb-4 text-2xl font-extrabold text-white";
const subheadingStyle = "text-lg font-bold text-white";
const copyStyle = "space-y-4 text-text-secondary leading-relaxed";

export default function PasangCCTVRuko() {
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
          <div className="label-tag">Ruko dan toko</div>
          <h1 className="section-title">Pasang CCTV Ruko: <span className="text-accent">Titik Kamera dan Harga</span></h1>
          <div className={`mt-5 ${copyStyle}`}>
            <p>
              Pasang CCTV ruko dengan 4 kamera mulai <strong className="text-white">{loewix4.priceFormatted}</strong> untuk Loewix 2MP. Harga itu sudah termasuk kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP. Pembayaran dilakukan setelah pemasangan.
            </p>
            <p>
              Ruko dua lantai umumnya cukup dengan 4 kamera: depan, kasir, tangga, dan gudang. Kalau rukonya tiga atau empat lantai, jumlahnya kami tentukan setelah melihat lokasi.
            </p>
          </div>
        </header>

        <div className="space-y-12">
          <section id="titik-kamera">
            <h2 className={headingStyle}>Empat titik yang didahulukan di ruko</h2>
            <div className={copyStyle}>
              <p>Pikirkan jalur uang dan jalur barang. Keduanya melewati titik yang hampir sama di setiap ruko, apa pun jenis usahanya.</p>
              <h3 className={subheadingStyle}>Depan ruko</h3>
              <p>Kamera depan memantau pintu, parkir, dan barang yang turun dari kendaraan. Pasang di posisi yang tidak tertutup spanduk, kanopi, atau pintu gulung saat terbuka.</p>
            </div>
            <ContentFigure
              src="/images/sudut-kamera-bongkar-muat-toko.webp"
              alt="Tampilan kamera CCTV depan toko bangunan dengan truk kuning yang sedang membongkar semen"
              width={800}
              height={349}
              caption="Kamera depan di toko bangunan, mengarah ke area bongkar muat. Orang di rekaman diburamkan."
              className="mt-5"
            />
            <div className={`mt-6 ${copyStyle}`}>
              <h3 className={subheadingStyle}>Meja kasir</h3>
              <p>Arahkan kamera ke meja dan laci uang, dengan tangan kasir dan pembeli terlihat. Rekaman seperti ini membantu saat ada selisih kembalian atau barang yang belum dibayar. Kamera Loewix juga merekam suara 1 arah, jadi beri tahu karyawan kalau Anda memakainya di sini.</p>
            </div>
            <ContentFigure
              src="/images/sudut-kamera-meja-kasir-toko.webp"
              alt="Tampilan kamera CCTV dari atas meja kasir toko, dengan rak produk di sampingnya"
              width={960}
              height={523}
              caption="Satu kamera di atas meja kasir menjangkau meja, rak produk, dan kursi tunggu. Orang di rekaman diburamkan."
              className="mt-5"
            />
            <div className={`mt-6 ${copyStyle}`}>
              <h3 className={subheadingStyle}>Tangga atau lorong ke lantai atas</h3>
              <p>Banyak ruko memakai lantai dua untuk stok, kantor, atau tempat tinggal. Satu kamera di tangga mencatat siapa yang naik dan kapan.</p>
              <h3 className={subheadingStyle}>Gudang atau pintu belakang</h3>
              <p>Arahkan ke pintu gudang, bukan ke tumpukan barang. Yang perlu diketahui adalah barang apa yang keluar dan siapa yang membawanya.</p>
              <p>Kalau ruangan depan juga dipakai untuk etalase atau makan di tempat, pertimbangkan satu titik tambahan yang melihat seluruh ruangan.</p>
            </div>
            <ContentFigure
              src="/images/sudut-kamera-etalase-warung-ruko.webp"
              alt="Tampilan kamera CCTV di tempat makan, menghadap etalase makanan dan meja panjang berwarna merah"
              width={800}
              height={385}
              caption="Kamera di sudut ruangan tempat makan, menghadap etalase dan meja pelanggan. Orang di rekaman diburamkan."
              className="mt-5"
            />
          </section>

          <section id="jumlah-kamera">
            <h2 className={headingStyle}>Berapa kamera untuk ruko Anda</h2>
            <div className={copyStyle}>
              <ul className="list-disc space-y-2 pl-5">
                <li><strong className="text-white">Kios atau toko satu ruangan: 2 kamera.</strong> Satu di pintu depan, satu di dalam. Lihat <Link href={PAGES.hargaPasang2Kamera.path} className={linkStyle}>harga pasang CCTV 2 kamera</Link>.</li>
                <li><strong className="text-white">Ruko dua lantai: 4 kamera.</strong> Isi paketnya ada di <Link href={PAGES.hargaPasang4Kamera.path} className={linkStyle}>rincian paket CCTV 4 kamera</Link>.</li>
                <li><strong className="text-white">Ruko tiga lantai ke atas: tergantung hasil survei.</strong> Fungsi tiap lantai bisa berbeda, jadi kami tidak memberi angka patokan.</li>
              </ul>
              <p>Jumlah kamera ditentukan oleh survei, bukan tebakan. Tim survei memberi masukan tentang titik yang dibutuhkan, lalu menyesuaikannya dengan anggaran Anda. Kalau sebagian ruko dipakai sebagai kantor, baca juga <Link href={PAGES.pasangKantor.path} className={linkStyle}>pasang CCTV untuk kantor</Link> dan bandingkan dengan <Link href={PAGES.hargaPasang8Kamera.path} className={linkStyle}>paket CCTV 8 kamera</Link>.</p>
            </div>
          </section>

          <section id="harga">
            <h2 className={headingStyle}>Harga paket CCTV untuk ruko</h2>
            <p className={copyStyle}>Semua angka adalah harga satu paket yang sudah terpasang.</p>
            <div className="mt-5 overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[520px] text-left text-sm">
                <caption className="sr-only">Harga paket CCTV terpasang untuk ruko dengan 4, 6, dan 8 kamera per seri</caption>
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
            <p className={`mt-4 ${copyStyle}`}>Untuk jumlah kamera lain, buka <Link href={PAGES.paket.path} className={linkStyle}>daftar lengkap paket CCTV</Link>.</p>
          </section>

          <section id="kabel">
            <h2 className={headingStyle}>Kabel, DVR, dan monitor</h2>
            <div className={copyStyle}>
              <p>Untuk ruko dua lantai, kabel di paket biasanya cukup, tergantung letak DVR. Tambahan yang lebih banyak biasanya muncul di ruko empat lantai. Kelebihannya dihitung <strong className="text-white">{coaxial.priceFormatted} per meter</strong>.</p>
              <p>Simpan DVR di tempat yang tidak dijangkau pembeli, misalnya ruang kantor di lantai dua atau lemari yang bisa dikunci. Pastikan ada stopkontak dan udara tidak terlalu pengap.</p>
              <p>Daftar isi paket kami tidak mencantumkan monitor. Kalau ingin layar yang terlihat dari kasir, sampaikan saat survei. Tanpa monitor pun, rekaman tetap bisa dibuka dari HP.</p>
            </div>
            <ContentFigure
              src="/images/monitor-dan-kamera-cctv-di-toko.webp"
              alt="Monitor CCTV terpasang di tiang tengah toko kelontong, dengan satu kamera dome di sudut plafon"
              width={960}
              height={540}
              caption="Monitor di tengah toko kelontong. Satu kamera dome terlihat di sudut kiri."
              className="mt-5"
            />
          </section>

          <section id="pantau-dari-hp">
            <h2 className={headingStyle}>Pantau ruko saat Anda tidak di tempat</h2>
            <div className={copyStyle}>
              <p>Setting ke HP sudah termasuk. Anda bisa melihat keadaan toko dari rumah selama DVR tersambung ke internet. Saat serah terima, teknisi menunjukkan cara mencari rekaman pada jam tertentu.</p>
              <p>Tentukan dari awal siapa saja yang boleh melihat kamera. Hindari memberi akses ke HP yang dipakai bergantian.</p>
            </div>
          </section>

          <section id="survei-dan-garansi">
            <h2 className={headingStyle}>Survei gratis dan garansi</h2>
            <div className={copyStyle}>
              <p><Link href={PAGES.surveiLokasi.path} className={linkStyle}>Survei lokasi gratis</Link> untuk wilayah Jabodetabek. Cek <Link href={PAGES.area.path} className={linkStyle}>area survei pasang CCTV</Link> atau <Link href={PAGES.kontak.path} className={linkStyle}>hubungi tim kami</Link>. Kalau toko ramai di jam tertentu, sebutkan juga supaya kunjungan bisa diatur di luar jam itu. Untuk toko satu lantai dan minimarket, baca <Link href="/pasang-cctv-toko/" className={linkStyle}>pasang CCTV toko</Link>.</p>
              <p>Loewix bergaransi unit 1 tahun, HiLook dan Hikvision 2 tahun. Pemasangan oleh tim kami bergaransi 3 bulan.</p>
            </div>
          </section>

          <section id="tidak-perlu-jasa">
            <h2 className={headingStyle}>Kapan Anda tidak perlu jasa kami</h2>
            <p className={copyStyle}>Kalau tokonya hanya satu ruangan kecil, satu kamera sudah cukup, dan Anda tidak perlu rekaman di DVR, kamera WiFi yang diatur sendiri bisa dipakai. Paket di halaman ini baru berguna saat titiknya lebih dari satu.</p> <WirelessNote />
          </section>

          <section aria-labelledby="faq-ruko">
            <h2 id="faq-ruko" className={headingStyle}>Pertanyaan seputar CCTV ruko</h2>
            <FaqAccordion items={SHOPHOUSE_FAQ} />
          </section>

          <section className="card" aria-labelledby="survei-ruko">
            <h2 id="survei-ruko" className={headingStyle}>Ceritakan isi tiap lantai</h2>
            <p className={copyStyle}>Untuk pasang CCTV ruko, kirim lokasi, jumlah lantai, dan kegunaan tiap lantai lewat WhatsApp. Kami jadwalkan survei gratis dan cek titiknya di tempat.</p>
            <WhatsAppButton id="ruko-cta-whatsapp-btn" message="Halo, saya ingin minta survei pasang CCTV untuk ruko." className="btn-primary mt-5">Tanya via WhatsApp</WhatsAppButton>
          </section>
        </div>
      </article>
    </>
  );
}
