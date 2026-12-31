import Link from "next/link";
import { ContentFigure } from "@/components/ContentFigure";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SERVICE_FAQ } from "@/content/faq";
import { PAGES, buildMetadata } from "@/content/seo";
import { SERVICE_AREA, SITE } from "@/content/site";

const page = PAGES.service;
const pageUrl = `${SITE.url}${page.path}`;
const breadcrumbs = [
  { name: "Beranda", path: "/" },
  { name: "Jasa Service CCTV", path: page.path },
];

export const metadata = buildMetadata(page);

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${pageUrl}#layanan`,
      name: "Jasa Service CCTV",
      serviceType: "Servis dan perbaikan CCTV",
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
      mainEntity: SERVICE_FAQ.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

const linkStyle = "text-accent hover:underline";
const headingStyle = "mb-4 text-2xl font-extrabold text-white";
const subheadingStyle = "text-lg font-bold text-white";
const copyStyle = "space-y-4 text-text-secondary leading-relaxed";

export default function JasaServiceCCTV() {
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
          <div className="label-tag">Servis</div>
          <h1 className="section-title">Jasa Service CCTV <span className="text-accent">untuk Kamera, DVR, dan Kabel</span></h1>
          <div className={`mt-5 ${copyStyle}`}>
              <p>Jasa service CCTV kami menangani kamera mati, gambar bergaris, DVR yang tidak merekam, dan CCTV yang tidak bisa dibuka dari HP. Wilayahnya Jabodetabek, dan pengecekan dimulai dari bagian yang paling mudah diperbaiki.</p>
              <p>Sebelum memanggil teknisi, coba dulu pengecekan singkat di bawah. Beberapa masalah selesai tanpa biaya.</p>
          </div>
        </header>

        <div className="space-y-12">
          <section id="cek-sendiri">
            <h2 className={headingStyle}>Cek dulu lima hal ini</h2>
            <div className={copyStyle}>
              <ol className="list-decimal space-y-2 pl-5">
                <li>Lihat apakah lampu DVR dan adaptor menyala. Coba stopkontak lain.</li>
                <li>Periksa apakah masalahnya di satu kamera atau semua kamera.</li>
                <li>Kencangkan konektor di belakang DVR untuk kamera yang bermasalah.</li>
                <li>Bersihkan lensa kalau gambarnya berkabut.</li>
                <li>Kalau hanya HP yang bermasalah, cek internet di rumah dan nyalakan ulang router.</li>
              </ol>
              <p>Matikan listriknya sebelum menyentuh sambungan daya. Penjelasan lebih panjang ada di artikel <Link href="/blog/penyebab-gambar-cctv-buram/" className={linkStyle}>penyebab gambar CCTV buram</Link>.</p>
            </div>
          </section>

          <section id="masalah">
            <h2 className={headingStyle}>Masalah yang kami tangani</h2>
            <div className={copyStyle}>
              <h3 className={subheadingStyle}>Satu kamera mati atau NO VIDEO</h3>
              <p>Biasanya sumbernya ada di daya, konektor, atau kabel kamera itu. Teknisi mencoba kameranya langsung di dekat DVR. Dengan begitu ketahuan apakah yang rusak kamera atau jalurnya. Sebelum memanggil, coba dulu <Link href="/blog/cctv-no-video/" className={linkStyle}>langkah memeriksa CCTV no video</Link>.</p>
              <h3 className={subheadingStyle}>Semua kamera mati bersamaan</h3>
              <p>Kalau semuanya mati sekaligus, power supply pusat dan DVR diperiksa lebih dulu. Jarang ada semua kamera rusak di hari yang sama.</p>
              <h3 className={subheadingStyle}>Gambar bergaris, berkedip, atau warnanya aneh</h3>
              <p>Sambungan yang longgar atau lembap sering menjadi penyebabnya. Warna yang berubah jadi keunguan bisa berasal dari bagian dalam kameranya sendiri.</p>
            </div>
            <ContentFigure
              src="/images/rekaman-cctv-dengan-warna-tidak-normal.webp"
              alt="Monitor menampilkan rekaman CCTV ruangan dengan warna keunguan dan tangga di tengahnya"
              width={960}
              height={540}
              caption="Rekaman dengan warna keunguan. Penyebabnya perlu diperiksa di kamera dan pengaturannya. Orang diburamkan."
              className="mt-5"
            />
            <div className={`mt-6 ${copyStyle}`}>
              <h3 className={subheadingStyle}>DVR berbunyi atau tidak menyimpan rekaman</h3>
              <p>DVR sering berbunyi saat hard disk bermasalah atau tidak terbaca. Jangan memformat hard disk sebelum rekaman yang penting disalin, karena isinya akan terhapus. Langkah pengecekannya ada di <Link href="/blog/dvr-cctv-bunyi-terus/" className={linkStyle}>DVR CCTV bunyi terus</Link> dan <Link href="/blog/cctv-tidak-merekam/" className={linkStyle}>CCTV tidak merekam</Link>. Kalau hard disknya memang rusak, lihat <Link href="/ganti-hard-disk-cctv/" className={linkStyle}>ganti hard disk CCTV</Link>.</p>
              <h3 className={subheadingStyle}>Tidak bisa dibuka dari HP</h3>
              <p>Kalau di monitor normal, masalahnya ada di internet, akun, atau pengaturan jaringan. Rekaman di DVR biasanya tetap aman. Lihat <Link href="/blog/cctv-tanpa-internet/" className={linkStyle}>yang tetap jalan tanpa internet</Link> dan <Link href="/blog/cara-melihat-cctv-dari-hp/" className={linkStyle}>cara menyambungkannya ke HP</Link>, atau minta <Link href="/jasa-setting-cctv-ke-hp/" className={linkStyle}>jasa setting CCTV ke HP</Link>.</p>
            </div>
          </section>

          <section id="perbaiki-ganti">
            <h2 className={headingStyle}>Diperbaiki atau diganti?</h2>
            <div className={copyStyle}>
              <p>Konektor, adaptor, dan kabel yang rusak lebih masuk akal diganti bagiannya saja. Kamera yang kemasukan air atau sudah buram dari dalam biasanya tidak sepadan untuk diperbaiki.</p>
              <p>Kalau beberapa kamera tua rusak berdekatan waktunya, bandingkan ongkos perbaikannya dengan <Link href="/upgrade-cctv-lama/" className={linkStyle}>upgrade CCTV lama</Link>. Kabel lama yang masih bagus kadang bisa dipakai lagi, dan itu mengurangi pekerjaan.</p>
            </div>
            <ContentFigure
              src="/images/kamera-cctv-lama-hasil-bongkaran.webp"
              alt="Kumpulan kamera CCTV lama yang kotor dan berkarat setelah dibongkar"
              width={960}
              height={298}
              caption="Kamera lama yang dibongkar saat penggantian. Bodinya kotor dan sebagian berkarat karena lama terkena cuaca."
              className="mt-5"
            />
          </section>

          <section id="biaya">
            <h2 className={headingStyle}>Bagaimana biayanya dihitung</h2>
            <div className={copyStyle}>
              <p>Kami belum bisa menyebut angka sebelum tahu kerusakannya. Biaya bergantung pada bagian yang diganti dan pekerjaannya. Tanyakan biaya kunjungan lewat WhatsApp sebelum teknisi berangkat, dan setujui dulu penggantian barangnya sebelum dikerjakan.</p>
              <p>CCTV yang kami pasang punya garansi. Pemasangan bergaransi 3 bulan. Unit Loewix bergaransi 1 tahun, HiLook dan Hikvision 2 tahun. Kalau masih dalam masa itu, sebutkan sejak awal.</p>
            </div>
          </section>

          <section id="info">
            <h2 className={headingStyle}>Yang perlu dikirim supaya cepat jelas</h2>
            <div className={copyStyle}>
              <ul className="list-disc space-y-2 pl-5">
                <li>Foto atau video layar yang menunjukkan masalahnya.</li>
                <li>Merek dan tipe DVR, biasanya ada di label bagian bawah.</li>
                <li>Jumlah kamera dan kamera mana yang bermasalah.</li>
                <li>Kapan mulai terjadi, misalnya setelah hujan atau mati listrik.</li>
                <li>Alamat dan jenis bangunan.</li>
              </ul>
            </div>
          </section>

          <section id="saat-teknisi-datang">
            <h2 className={headingStyle}>Yang dikerjakan saat teknisi datang</h2>
            <div className={copyStyle}>
              <p>Teknisi memulai dari daya, lalu konektor dan kabel, baru kamera dan DVR. Urutannya dari yang murah ke yang mahal, supaya barang yang masih sehat tidak ikut diganti.</p>
              <p>Setelah penyebabnya ketemu, Anda diberi tahu apa yang rusak dan pilihannya. Minta ditunjukkan barang yang diganti. Sebelum teknisi pulang, buka semua kamera di monitor dan di HP, lalu putar ulang rekaman beberapa menit terakhir.</p>
            </div>
          </section>

          <section id="perawatan">
            <h2 className={headingStyle}>Supaya tidak sering bermasalah</h2>
            <div className={copyStyle}>
              <p>Beberapa kebiasaan ini mengurangi kerusakan, dan bisa Anda kerjakan sendiri:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Buka rekaman lama sesekali. Banyak orang baru tahu DVR berhenti merekam saat rekamannya dibutuhkan.</li>
                <li>Taruh DVR di tempat yang kering dan punya sirkulasi udara.</li>
                <li>Bersihkan lensa dan sarang laba-laba di kamera luar.</li>
                <li>Periksa kotak sambungan di luar rumah setelah musim hujan.</li>
                <li>Ganti kata sandi kalau ada karyawan atau penghuni yang keluar.</li>
              </ul>
            </div>
          </section>

          <section id="layanan-lain">
            <h2 className={headingStyle}>Kalau yang dibutuhkan bukan servis</h2>
            <div className={copyStyle}>
              <p>Kamera sehat tetapi areanya kurang tercakup? Lihat <Link href={PAGES.tambahKamera.path} className={linkStyle}>tambah kamera CCTV</Link>. Kameranya perlu digeser atau dibawa pindah rumah? Baca <Link href={PAGES.pindahKamera.path} className={linkStyle}>jasa pindah kamera CCTV</Link>. Kalau sistemnya memang sudah waktunya diganti, bandingkan <Link href={PAGES.paket.path} className={linkStyle}>paket CCTV terpasang</Link>.</p>
            </div>
          </section>

          <section id="tidak-perlu-jasa">
            <h2 className={headingStyle}>Kapan Anda tidak perlu memanggil kami</h2>
            <div className={copyStyle}>
              <p>Kalau yang bermasalah satu kamera WiFi, coba reset dan pasang ulang lewat aplikasinya. Ongkos memanggil teknisi sering tidak sebanding dengan harga kameranya. Hubungi juga penjualnya kalau masih bergaransi.</p>
            </div>
          </section>

          <section aria-labelledby="faq-halaman">
            <h2 id="faq-halaman" className={headingStyle}>Pertanyaan seputar servis CCTV</h2>
            <FaqAccordion items={SERVICE_FAQ} />
          </section>

          <section className="card" aria-labelledby="ajakan">
            <h2 id="ajakan" className={headingStyle}>Ceritakan masalahnya</h2>
            <p className={copyStyle}>Kirim foto layar dan label DVR lewat WhatsApp. Untuk jasa service CCTV, dua foto itu sudah membantu menebak bagian mana yang diperiksa lebih dulu.</p>
            <WhatsAppButton id="service-cta-whatsapp-btn" message="Halo, CCTV saya bermasalah dan butuh servis. Saya kirim foto layarnya." className="btn-primary mt-5">Kirim foto via WhatsApp</WhatsAppButton>
          </section>
        </div>
      </article>
    </>
  );
}
