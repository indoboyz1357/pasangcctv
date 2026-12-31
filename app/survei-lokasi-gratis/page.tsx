import { WirelessNote } from "@/components/WirelessNote";
import Link from "next/link";
import { ContentFigure } from "@/components/ContentFigure";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SURVEY_FAQ } from "@/content/faq";
import { EXTRA_CABLE } from "@/content/packages";
import { PAGES, buildMetadata } from "@/content/seo";
import { SERVICE_AREA, SITE } from "@/content/site";

const page = PAGES.surveiLokasi;
const pageUrl = `${SITE.url}${page.path}`;
const [coaxial] = EXTRA_CABLE;
const breadcrumbs = [
  { name: "Beranda", path: "/" },
  { name: "Survei Lokasi Gratis", path: page.path },
];

export const metadata = buildMetadata(page);

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${pageUrl}#layanan`,
      name: "Survei Lokasi CCTV Gratis",
      serviceType: "Survei lokasi pemasangan CCTV",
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
      mainEntity: SURVEY_FAQ.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

const linkStyle = "text-accent hover:underline";
const headingStyle = "mb-4 text-2xl font-extrabold text-white";
const subheadingStyle = "text-lg font-bold text-white";
const copyStyle = "space-y-4 text-text-secondary leading-relaxed";

export default function SurveiLokasiGratis() {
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
          <div className="label-tag">Survei</div>
          <h1 className="section-title">Survei Lokasi CCTV Gratis <span className="text-accent">di Jabodetabek</span></h1>
          <div className={`mt-5 ${copyStyle}`}>
            <p>
              Survei lokasi CCTV gratis untuk wilayah Jakarta, Bogor, Depok, Tangerang, dan Bekasi. Tidak ada biaya transport, dan <strong className="text-white">Anda tidak wajib memesan</strong> setelahnya.
            </p>
            <p>
              Teknisi datang melihat titik kamera, jalur kabel, dan tempat DVR. Dari situ Anda tahu berapa kamera yang dibutuhkan dan apakah kabelnya cukup dengan jatah paket.
            </p>
          </div>
        </header>

        <div className="space-y-12">
          <section id="yang-diperiksa">
            <h2 className={headingStyle}>Yang diperiksa teknisi di lokasi</h2>
            <div className={copyStyle}>
              <h3 className={subheadingStyle}>Titik masuk dan titik buta</h3>
              <p>Teknisi mulai dari pintu, gerbang, dan jalur yang bisa dipakai orang untuk masuk. Setelah itu dicari bagian yang tertutup tembok, tanaman, atau rak. Paket 2 kamera sering kami naikkan menjadi 4 setelah langkah ini, supaya tidak ada area yang luput.</p>
              <h3 className={subheadingStyle}>Arah cahaya</h3>
              <p>Kamera yang menghadap matahari atau lampu terang membuat orang di depannya tampak gelap. Menggeser letak kamera sedikit sering sudah cukup. Hal seperti ini sulit dilihat dari denah.</p>
            </div>
            <ContentFigure
              src="/images/sudut-kamera-halaman-luas-dan-taman.webp"
              alt="Rekaman CCTV halaman luas dengan jalan setapak, taman, dan bangunan di belakangnya"
              width={960}
              height={540}
              caption="Halaman luas seperti ini terlihat dalam satu gambar, tetapi benda di ujungnya tampak kecil. Survei menentukan apakah perlu kamera kedua."
              className="mt-5"
            />
            <div className={`mt-6 ${copyStyle}`}>
              <h3 className={subheadingStyle}>Jalur dan panjang kabel</h3>
              <p>Panjang kabel mengikuti jalurnya, naik ke plafon dan turun lagi, bukan garis lurus di denah. Kalau melebihi jatah paket, kelebihannya dihitung <strong className="text-white">{coaxial.priceFormatted} per meter</strong>. Survei membuat angka ini bisa dibicarakan sebelum pemasangan. Jenis kabelnya kami jelaskan di artikel <Link href="/blog/kabel-cctv-coaxial-vs-utp/" className={linkStyle}>beda kabel coaxial dan UTP</Link>.</p>
            </div>
            <ContentFigure
              src="/images/kamera-di-sudut-plafon-dengan-jalur-kabel.webp"
              alt="Kamera di sudut plafon dengan kabel turun menyusuri sudut dinding dan tangga di bawahnya"
              width={960}
              height={540}
              caption="Kabel dari kamera ini turun lewat sudut dinding. Jalur seperti ini lebih baik disepakati dulu dengan pemilik rumah."
              className="mt-5"
            />
            <div className={`mt-6 ${copyStyle}`}>
              <h3 className={subheadingStyle}>Listrik, internet, dan tempat DVR</h3>
              <p>DVR butuh stopkontak dan tempat yang tidak mudah dijangkau orang lain. Sambungan internet diperlukan kalau rekaman ingin dibuka dari HP. Untuk gudang dan pabrik, teknisi juga melihat ketinggian pemasangan.</p>
            </div>
          </section>

          <section id="persiapan">
            <h2 className={headingStyle}>Yang perlu Anda siapkan</h2>
            <div className={copyStyle}>
              <ul className="list-disc space-y-2 pl-5">
                <li>Daftar area yang ingin dipantau, diurutkan dari yang paling penting.</li>
                <li>Cerita singkat kalau pernah ada kejadian, termasuk jam dan tempatnya.</li>
                <li>Kunci atau izin masuk ke ruangan yang akan dilewati kabel.</li>
                <li>Letak router internet dan stopkontak yang bisa dipakai.</li>
                <li>Kisaran anggaran, supaya saran jumlah kameranya masuk akal.</li>
              </ul>
              <p>Kalau bangunannya sewa, tanyakan dulu ke pemilik apakah dinding boleh dibor. Kalau sudah ada CCTV lama, foto label perekam dan kameranya. Daftar lengkapnya ada di <Link href="/blog/persiapan-sebelum-pasang-cctv/" className={linkStyle}>persiapan sebelum pasang CCTV</Link>. Saat teknisi datang, buka <Link href={PAGES.checklistSurvei.path} className={linkStyle}>checklist survei CCTV</Link>.</p>
            </div>
          </section>

          <section id="alur">
            <h2 className={headingStyle}>Alurnya dari pesan pertama sampai keputusan</h2>
            <div className={copyStyle}>
              <ol className="list-decimal space-y-2 pl-5">
                <li>Kirim alamat dan jenis bangunan lewat WhatsApp, lalu sepakati jadwalnya.</li>
                <li>Teknisi datang dan berkeliling bersama Anda, titik demi titik.</li>
                <li>Anda menerima saran jumlah kamera, letaknya, dan perkiraan kabel.</li>
                <li>Anda memilih paket, meminta perubahan, atau menundanya.</li>
              </ol>
              <p>Sebelum survei, Anda bisa melihat <Link href={PAGES.hargaPasang.path} className={linkStyle}>harga pasang CCTV per jumlah kamera</Link> supaya punya gambaran anggaran. Paket 2 sampai 8 kamera dibayar setelah pemasangan. Mulai 9 kamera, ada uang muka 50 persen. Langkah setelah survei ada di <Link href={PAGES.caraPemesanan.path} className={linkStyle}>cara pesan CCTV</Link>.</p>
            </div>
          </section>

          <section id="pertanyaan-untuk-teknisi">
            <h2 className={headingStyle}>Yang sebaiknya Anda tanyakan ke teknisi</h2>
            <div className={copyStyle}>
              <p>Saat berkeliling, minta teknisi berdiri di titik kamera yang disarankan, lalu tanyakan apa yang terlihat dari sana dan apa yang tidak. Jawabannya lebih berguna daripada daftar spesifikasi.</p>
              <p>Tanyakan juga lewat mana kabelnya, berapa meter perkiraannya, dan apakah masih masuk jatah paket. Kalau ada titik yang menurut Anda kurang perlu, minta alasannya. Dengan begitu Anda tahu kamera mana yang bisa ditunda kalau anggaran terbatas.</p>
              <p>Untuk kamera yang menghadap jalan atau rumah tetangga, bicarakan batas gambarnya. Arah kamera bisa digeser supaya yang terekam cukup bagian depan rumah Anda sendiri.</p>
            </div>
          </section>

          <section id="jenis-bangunan">
            <h2 className={headingStyle}>Kapan survei paling berguna</h2>
            <div className={copyStyle}>
              <p>Untuk <Link href={PAGES.pasangGudang.path} className={linkStyle}>gudang</Link>, survei sebaiknya tidak dilewati, karena rak dan sekat mengubah kebutuhan kamera. Begitu juga <Link href={PAGES.pasangKantor.path} className={linkStyle}>kantor</Link> dengan beberapa ruang kerja. Kebutuhan di atas 16 kamera hanya bisa ditawarkan setelah survei.</p>
              <p>Untuk <Link href={PAGES.pasangRumah.path} className={linkStyle}>rumah</Link> dan <Link href={PAGES.pasangRuko.path} className={linkStyle}>ruko</Link> dengan denah sederhana, Anda bisa mulai dari panduan titik kamera di situs ini. Survei tetap boleh diminta kalau Anda ragu soal jalur kabel.</p>
            </div>
          </section>

          <section id="wilayah">
            <h2 className={headingStyle}>Wilayah survei</h2>
            <p className={copyStyle}>Kantor kami di Paninggilan, Ciledug, Kota Tangerang. Daftar wilayahnya ada di halaman <Link href={PAGES.area.path} className={linkStyle}>area survei pasang CCTV</Link>. Alamat dan telepon ada di <Link href={PAGES.kontak.path} className={linkStyle}>halaman kontak</Link>.</p>
          </section>

          <section id="tidak-perlu-jasa">
            <h2 className={headingStyle}>Kapan Anda tidak perlu survei</h2>
            <p className={copyStyle}>Kalau Anda hanya butuh satu kamera di dalam ruangan dan tidak perlu rekaman di DVR, tidak perlu memanggil kami. Kamera WiFi yang diatur sendiri sudah cukup.</p> <WirelessNote />
          </section>

          <section aria-labelledby="faq-survei">
            <h2 id="faq-survei" className={headingStyle}>Pertanyaan seputar survei</h2>
            <FaqAccordion items={SURVEY_FAQ} />
          </section>

          <section className="card" aria-labelledby="jadwal-survei">
            <h2 id="jadwal-survei" className={headingStyle}>Atur jadwal survei</h2>
            <p className={copyStyle}>Untuk survei lokasi CCTV gratis, kirim alamat, jenis bangunan, dan hari yang cocok lewat WhatsApp.</p>
            <WhatsAppButton id="survei-cta-whatsapp-btn" message="Halo, saya ingin mengatur jadwal survei lokasi CCTV." className="btn-primary mt-5">Atur jadwal via WhatsApp</WhatsAppButton>
          </section>
        </div>
      </article>
    </>
  );
}
