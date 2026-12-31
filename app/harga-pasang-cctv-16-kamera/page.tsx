import { WirelessNote } from "@/components/WirelessNote";
import Link from "next/link";
import { ContentFigure } from "@/components/ContentFigure";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SIXTEEN_CAMERA_FAQ } from "@/content/faq";
import { EXTRA_CABLE, SERIES, getPackage } from "@/content/packages";
import { PAGES, buildMetadata } from "@/content/seo";
import { SITE } from "@/content/site";

const page = PAGES.hargaPasang16Kamera;
const pageUrl = `${SITE.url}${page.path}`;
const loewix = getPackage("loewix-2mp", 16);
const [coaxial] = EXTRA_CABLE;
const breadcrumbs = [
  { name: "Beranda", path: "/" },
  { name: "Rincian Harga", path: PAGES.hargaPasang.path },
  { name: "16 Kamera", path: page.path },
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
      mainEntity: SIXTEEN_CAMERA_FAQ.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

const linkStyle = "text-accent hover:underline";
const headingStyle = "mb-4 text-2xl font-extrabold text-white";
const copyStyle = "space-y-4 text-text-secondary leading-relaxed";

export default function HargaPasangCCTV16Kamera() {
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
          <h1 className="section-title">Harga Pasang CCTV 16 Kamera <span className="text-accent">untuk Lokasi Luas</span></h1>
          <div className={`mt-5 ${copyStyle}`}>
            <p>
              Biaya pasang CCTV 16 kamera mulai <strong className="text-white">{loewix.priceFormatted}</strong> untuk Loewix 2MP. Harga itu sudah termasuk kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP. Pembayarannya memakai uang muka 50 persen, sisanya setelah pemasangan.
            </p>
            <p>
              Ini paket terbesar di situs kami. Biasanya yang mempertimbangkannya adalah pengelola gudang, pabrik, atau bangunan dengan banyak ruang. Di lokasi seperti itu, denah saja jarang cukup untuk menentukan titik kamera, jadi minta survei dulu sebelum memilih seri.
            </p>
          </div>
        </header>

        <div className="space-y-12">
          <section id="harga-per-seri">
            <h2 className={headingStyle}>Harga paket CCTV 16 kamera per seri</h2>
            <p className={copyStyle}>
              Setiap baris adalah harga satu paket terpasang, bukan harga per titik. Jumlah kameranya sama di semua baris. Yang berbeda adalah merek, resolusi, dan masa garansi unit.
            </p>
            <div className="mt-5 overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Harga terpasang dan garansi unit untuk lima seri paket enam belas kamera</caption>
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
                      <td className="px-3 py-3 sm:px-4 whitespace-nowrap text-white">{getPackage(series.id, 16).priceFormatted}</td>
                      <td className="px-3 py-3 sm:px-4">{series.warranty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={`mt-4 ${copyStyle}`}>
              Kalau 16 titik terasa terlalu banyak, bandingkan dengan <Link href={PAGES.hargaPasang8Kamera.path} className={linkStyle}>harga pasang CCTV 8 kamera</Link>. Untuk melihat jumlah lain dalam satu tabel, buka <Link href={PAGES.hargaPasang.path} className={linkStyle}>harga untuk jumlah kamera lain</Link>.
            </p>
            <p className={`mt-4 ${copyStyle}`}>
              Untuk memilih resolusi, lihat seberapa jauh kamera harus memantau. Kamera 2MP jernih sampai sekitar 10 meter ke depan, sedangkan 5MP sekitar 15 sampai 20 meter. Angka itu perkiraan dari pengalaman kami di lapangan, bukan spesifikasi pabrik. Lorong gudang yang panjang bisa jadi alasan memilih 5MP, sementara ruang kerja biasa cukup dengan 2MP.
            </p>
            <ContentFigure
              src="/images/monitor-cctv-gudang-16-kamera.webp"
              alt="Monitor menampilkan 16 rekaman CCTV sekaligus dari gudang, ruang kerja, lorong, tangga, dan halaman"
              width={960}
              height={523}
              caption="Contoh tampilan 16 kamera di gudang yang kami pasang. Orang di rekaman sengaja diburamkan. Foto ini bukan contoh isi paket."
              className="mt-5"
            />
          </section>

          <section id="isi-paket">
            <h2 className={headingStyle}>Apa saja yang termasuk dalam paket</h2>
            <div className={copyStyle}>
              <p>Kelima seri di tabel mencakup kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP. DVR mengelola rekaman dari semua kamera, lalu hard disk menyimpannya. Saat serah terima, teknisi mengatur pemantauan di HP dan mengajarkan cara membuka rekaman lama.</p>
              <p>Untuk Loewix 2MP, paket 16 kamera berisi DVR {loewix.dvr}, hard disk {loewix.hdd}, dan kabel {loewix.cable}. Power supply dan konektor juga sudah masuk. Kamera indoor dan outdoor bebas Anda kombinasikan. Rincian di paragraf ini khusus Loewix, jadi jangan dipakai sebagai patokan untuk HiLook atau Hikvision.</p>
              <p>DVR {loewix.dvr} berarti semua slotnya terpakai oleh 16 kamera. Kalau Anda sudah tahu akan menambah titik, sampaikan sejak survei supaya kebutuhan itu ikut dihitung dari awal. Isi paket untuk jumlah lain di seri yang sama ada di <Link href={PAGES.loewix2mp.path} className={linkStyle}>rincian paket Loewix 2MP</Link>.</p>
            </div>
          </section>

          <section id="kapan-memilih">
            <h2 className={headingStyle}>Kapan 16 kamera masuk akal</h2>
            <div className={copyStyle}>
              <p>Paket ini masuk akal kalau area yang perlu dipantau memang banyak dan terpisah. Contohnya pintu bongkar muat, lorong rak, ruang kerja, tangga, dan halaman parkir yang berada dalam satu lokasi. Satu kamera tidak bisa melihat ke balik tembok atau rak tinggi.</p>
              <p>Sebagai pembanding, acuan kami untuk rumah satu lantai adalah 2 sampai 4 kamera dan rumah dua lantai 4 sampai 8. Ruko dua lantai cukup dengan 4 kamera, dan kantor 6 sampai 8. Kalau tempat Anda masuk salah satu kelompok itu, mulai dari jumlah yang lebih kecil.</p>
              <p>Untuk gudang dan pabrik, kami tidak memberi angka patokan. Luas yang sama bisa butuh jumlah berbeda karena susunan rak, sekat, dan pintunya tidak sama. Titik yang biasa dibahas ada di <Link href={PAGES.pasangGudang.path} className={linkStyle}>titik kamera di gudang</Link>.</p>
            </div>
          </section>

          <section id="survei-lokasi">
            <h2 className={headingStyle}>Apa yang dicek saat survei</h2>
            <div className={copyStyle}>
              <p>Jumlah kamera ditentukan oleh survei, bukan tebakan. Tim survei kami memberi masukan tentang apa yang dibutuhkan, lalu menyesuaikannya dengan anggaran Anda. Di gudang atau pabrik, ini yang diperiksa:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Ketinggian pemasangan, karena posisi kamera menentukan apa yang terlihat.</li>
                <li>Jarak dan jalur kabel dari tiap kamera ke tempat DVR.</li>
                <li>Sumber listrik di sekitar DVR dan power supply.</li>
                <li>Titik buta, misalnya sudut di balik rak atau tiang.</li>
                <li>Jaringan internet, supaya kamera bisa dipantau dari HP.</li>
              </ul>
              <p>Survei gratis untuk wilayah Jabodetabek. Anda bisa memeriksa <Link href={PAGES.area.path} className={linkStyle}>area survei pasang CCTV</Link> lebih dulu. Sebelum teknisi datang, siapkan denah kalau ada dan tandai area yang paling sering bermasalah. Beri tahu juga ruang mana yang tidak boleh direkam.</p>
            </div>
          </section>

          <section id="jatah-kabel">
            <h2 className={headingStyle}>Jatah kabel dan biaya kelebihan</h2>
            <div className={copyStyle}>
              <p>Kabel di luar jatah paket dikenakan <strong className="text-white">{coaxial.priceFormatted} per meter</strong>. Tarif itu hanya berlaku untuk bagian yang melebihi jatah. Paket Loewix 16 kamera, misalnya, sudah membawa kabel {loewix.cable}.</p>
              <p>Dari pengalaman kami, rumah biasa dan ruko dua lantai jarang butuh banyak kabel tambahan. Kebutuhan itu lebih sering muncul di gudang, kantor, atau rumah yang luas. Letak DVR sangat berpengaruh, karena setiap kamera menarik kabelnya sendiri ke sana.</p>
              <p>Karena itu, bicarakan tempat DVR saat survei. Memindahkannya lebih dekat ke tengah lokasi bisa memendekkan beberapa jalur sekaligus.</p>
            </div>
          </section>

          <section id="cara-bayar">
            <h2 className={headingStyle}>Uang muka 50 persen, sisanya setelah pemasangan</h2>
            <div className={copyStyle}>
              <p>Paket 9 sampai 16 kamera memakai uang muka 50 persen. Sisanya dibayar setelah pemasangan. Aturan ini sama untuk Loewix, HiLook, dan Hikvision.</p>
              <p>Paket 2 sampai 8 kamera berbeda, karena seluruhnya dibayar setelah pemasangan. Kalau pembelian di tempat Anda perlu persetujuan bagian keuangan, sampaikan aturan uang muka ini sejak awal.</p>
            </div>
          </section>

          <section id="garansi">
            <h2 className={headingStyle}>Garansi unit dan garansi pemasangan</h2>
            <p className={copyStyle}>Loewix bergaransi unit 1 tahun. HiLook dan Hikvision bergaransi unit 2 tahun. Pemasangan oleh tim kami bergaransi 3 bulan, dan masa itu terpisah dari garansi unit.</p>
          </section>

          <section id="lebih-dari-16">
            <h2 className={headingStyle}>Kalau butuh lebih dari 16 kamera</h2>
            <p className={copyStyle}>Penawarannya ditentukan setelah survei lokasi, jadi tidak ada harga paketnya di situs ini. <Link href={PAGES.kontak.path} className={linkStyle}>Jadwalkan survei</Link> dan sebutkan bahwa kebutuhan Anda di atas 16 titik.</p>
          </section>

          <section id="tidak-perlu-jasa">
            <h2 className={headingStyle}>Kapan Anda tidak perlu jasa kami</h2>
            <p className={copyStyle}>Kalau hanya perlu satu kamera di dalam ruangan, tidak perlu menyimpan rekaman di DVR, dan bisa mengatur perangkat sendiri, kamera WiFi sudah cukup. Paket di halaman ini terlalu besar untuk kebutuhan itu.</p> <WirelessNote />
          </section>

          <section aria-labelledby="faq-16-kamera">
            <h2 id="faq-16-kamera" className={headingStyle}>Pertanyaan seputar paket 16 kamera</h2>
            <FaqAccordion items={SIXTEEN_CAMERA_FAQ} />
          </section>

          <section className="card" aria-labelledby="survei-16-kamera">
            <h2 id="survei-16-kamera" className={headingStyle}>Minta survei sebelum memilih seri</h2>
            <p className={copyStyle}>Harga pasang CCTV 16 kamera di tabel sudah mencakup perangkat dan pemasangan. Kirim lokasi, jenis bangunan, dan area yang ingin dipantau lewat WhatsApp untuk meminta survei gratis.</p>
            <WhatsAppButton id="enam-belas-kamera-cta-whatsapp-btn" message="Halo, saya ingin minta survei untuk paket CCTV 16 kamera." className="btn-primary mt-5">Tanya via WhatsApp</WhatsAppButton>
          </section>
        </div>
      </article>
    </>
  );
}
