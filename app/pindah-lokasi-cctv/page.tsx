import Link from "next/link";
import { ContentFigure } from "@/components/ContentFigure";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { MOVE_CAMERA_FAQ } from "@/content/faq";
import { EXTRA_CABLE } from "@/content/packages";
import { PAGES, buildMetadata } from "@/content/seo";
import { SERVICE_AREA, SITE } from "@/content/site";

const page = PAGES.pindahKamera;
const pageUrl = `${SITE.url}${page.path}`;
const [coaxial] = EXTRA_CABLE;
const breadcrumbs = [
  { name: "Beranda", path: "/" },
  { name: "Pindah Kamera", path: page.path },
];

export const metadata = buildMetadata(page);

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${pageUrl}#layanan`,
      name: "Jasa Pindah Kamera CCTV",
      serviceType: "Pemindahan kamera CCTV",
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
      mainEntity: MOVE_CAMERA_FAQ.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

const linkStyle = "text-accent hover:underline";
const headingStyle = "mb-4 text-2xl font-extrabold text-white";
const subheadingStyle = "text-lg font-bold text-white";
const copyStyle = "space-y-4 text-text-secondary leading-relaxed";

export default function PindahLokasiCCTV() {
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
          <div className="label-tag">Pindah kamera</div>
          <h1 className="section-title">Jasa Pindah Kamera CCTV: <span className="text-accent">Geser Titik atau Pindah Rumah</span></h1>
          <div className={`mt-5 ${copyStyle}`}>
              <p>Jasa pindah kamera CCTV kami mencakup dua pekerjaan: menggeser kamera di bangunan yang sama, dan membongkar seluruh sistem untuk dipasang di tempat baru. Wilayahnya Jabodetabek.</p>
              <p>Kamera, DVR, dan hard disk yang masih sehat bisa dipakai lagi. Kabel biasanya yang paling banyak berubah.</p>
          </div>
        </header>

        <div className="space-y-12">
          <section id="geser">
            <h2 className={headingStyle}>Menggeser kamera di tempat yang sama</h2>
            <div className={copyStyle}>
              <p>Ini cocok kalau pandangan kamera terhalang barang baru, silau, atau menghadap ke arah yang salah. Coba putar arah kameranya dulu. Kalau masih kurang, barulah letaknya dipindah.</p>
              <p>Panjang kabel yang ada menentukan sejauh mana kamera bisa digeser. Kalau kurang, kabelnya disambung atau ditarik ulang. Kabel tambahan <strong className="text-white">{coaxial.priceFormatted} per meter</strong>. Untuk jarak yang jauh, menarik kabel baru lebih baik daripada menyambung di tengah.</p>
            </div>
            <ContentFigure
              src="/images/memasang-ulang-kamera-di-balok-kayu.webp"
              alt="Kamera bullet Hikvision dipasang di balok kayu dengan konektor kabel masih menggantung"
              width={600}
              height={410}
              caption="Kamera dipasang di balok kayu. Konektornya nanti dimasukkan ke tempat yang terlindung."
              className="mt-5"
            />
          </section>

          <section id="pindahan">
            <h2 className={headingStyle}>Pindah rumah, ruko, atau kantor</h2>
            <div className={copyStyle}>
              <p>Seluruh sistem dibongkar di tempat lama, lalu dipasang ulang di tempat baru. Jumlah kamera yang pas di rumah lama belum tentu pas di rumah baru, jadi denahnya perlu dilihat lagi.</p>
              <p>Urutan yang kami sarankan:</p>
              <ol className="list-decimal space-y-2 pl-5">
                <li>Salin rekaman yang masih dibutuhkan ke flashdisk.</li>
                <li>Foto layar DVR dan catat nama setiap kamera.</li>
                <li>Beri label di kabel dan kamera sebelum dilepas.</li>
                <li>Simpan kamera, adaptor, dan baut dalam kotak terpisah.</li>
                <li>Di tempat baru, tentukan titik dulu, baru tarik kabel.</li>
              </ol>
            </div>
            <ContentFigure
              src="/images/ilustrasi-perangkat-cctv-yang-ikut-dipindah.webp"
              alt="Ilustrasi kamera, DVR, hard disk, gulungan kabel, konektor, dan adaptor CCTV"
              width={960}
              height={536}
              caption="Ilustrasi perangkat yang perlu ikut dibawa: kamera, DVR, hard disk, konektor, dan adaptor."
              className="mt-5"
            />
          </section>

          <section id="kabel-lama">
            <h2 className={headingStyle}>Kabel lama ikut dibawa atau ditinggal?</h2>
            <div className={copyStyle}>
              <p>Kabel yang tertanam di dinding atau di atas plafon biasanya lebih baik ditinggal. Membongkarnya memakan waktu, bisa merusak dinding, dan panjangnya jarang pas untuk rumah baru.</p>
              <p>Kabel yang terpasang di luar dinding dan masih lentur bisa dibawa. Periksa ujungnya, karena bagian itu yang paling sering rusak. Jenis kabel dibahas di <Link href="/blog/kabel-cctv-coaxial-vs-utp/" className={linkStyle}>kabel coaxial dan UTP</Link>.</p>
            </div>
          </section>

          <section id="cek-kelayakan">
            <h2 className={headingStyle}>Cek dulu apakah layak dipindah</h2>
            <div className={copyStyle}>
              <p>Kalau kameranya sudah buram atau sering mati, memindahkannya hanya memindahkan masalah. Bandingkan ongkos bongkar, pasang ulang, dan kabel baru dengan harga sistem baru.</p>
              <p>Untuk perbandingan, lihat <Link href={PAGES.hargaPasang.path} className={linkStyle}>harga pasang CCTV per jumlah kamera</Link>. Kalau hanya satu atau dua kamera yang bermasalah, <Link href={PAGES.service.path} className={linkStyle}>servis CCTV</Link> bisa dikerjakan bersamaan.</p>
            </div>
          </section>

          <section id="biaya">
            <h2 className={headingStyle}>Biaya pindah kamera</h2>
            <div className={copyStyle}>
              <p>Biayanya bergantung pada jumlah kamera, panjang kabel baru, dan apakah ada pembongkaran di tempat lama. Kirim keterangannya lewat WhatsApp supaya kami bisa memberi penawaran sebelum datang.</p>
              <p>Di tempat baru, kami juga bisa memeriksa titik kameranya. Lihat apa saja yang dicek di <Link href={PAGES.surveiLokasi.path} className={linkStyle}>survei lokasi gratis</Link>. Pemasangan oleh tim kami bergaransi 3 bulan.</p>
            </div>
          </section>

          <section id="setelah">
            <h2 className={headingStyle}>Setelah kamera terpasang lagi</h2>
            <div className={copyStyle}>
              <p>Putar ulang rekaman dari setiap kamera, bukan hanya melihat gambar langsungnya. Periksa jam di DVR, karena bisa meleset setelah lama dicabut. Sambungkan lagi ke internet dan uji dari HP dengan data seluler, bukan WiFi rumah.</p>
              <p>Ganti juga kata sandi kalau rumah lama ditempati orang lain dan mereka pernah tahu akunnya.</p>
            </div>
          </section>

          <section id="waktu">
            <h2 className={headingStyle}>Kapan sebaiknya dibongkar</h2>
            <div className={copyStyle}>
              <p>Biarkan CCTV di rumah lama menyala sampai barang terakhir diangkut. Saat pindahan, banyak orang keluar masuk dan pintu sering terbuka. Rekaman di hari itu justru berguna.</p>
              <p>Di rumah baru, pasang CCTV sebelum perabot besar masuk. Jalur kabel lebih mudah dikerjakan saat dinding dan plafon masih kosong. Kalau rumahnya sedang direnovasi, bicarakan jalur kabel sebelum plafon ditutup dan dinding dicat.</p>
            </div>
          </section>

          <section id="menyesuaikan">
            <h2 className={headingStyle}>Sesuaikan jumlah kamera di tempat baru</h2>
            <div className={copyStyle}>
              <p>Rumah baru yang lebih besar mungkin butuh kamera tambahan. Cek dulu apakah DVR lama masih punya kanal kosong. Kalau masih ada, kamera bisa ditambah tanpa mengganti perekamnya. Penjelasannya ada di <Link href={PAGES.tambahKamera.path} className={linkStyle}>tambah kamera CCTV</Link>.</p>
              <p>Kalau tempat barunya lebih kecil, jangan memaksakan semua kamera terpasang. Simpan sisanya sebagai cadangan. Kamera cadangan yang sama tipenya memudahkan penggantian kalau suatu hari ada yang rusak.</p>
            </div>
          </section>

          <section id="izin">
            <h2 className={headingStyle}>Izin yang perlu diurus</h2>
            <div className={copyStyle}>
              <p>Kalau rumah lama disewa, tanyakan apakah lubang bekas bor harus ditutup. Di apartemen dan gedung kantor, biasanya ada aturan jam kerja dan izin membawa barang keluar.</p>
            </div>
          </section>

          <section id="tidak-perlu-jasa">
            <h2 className={headingStyle}>Kapan Anda tidak perlu jasa kami</h2>
            <div className={copyStyle}>
              <p>Kamera WiFi bisa Anda pindahkan sendiri. Cabut, pasang di tempat baru, lalu sambungkan ke WiFi yang baru lewat aplikasinya. Mengubah arah kamera kabel yang mudah dijangkau juga tidak perlu teknisi.</p>
            </div>
          </section>

          <section aria-labelledby="faq-halaman">
            <h2 id="faq-halaman" className={headingStyle}>Pertanyaan seputar pindah kamera</h2>
            <FaqAccordion items={MOVE_CAMERA_FAQ} />
          </section>

          <section className="card" aria-labelledby="ajakan">
            <h2 id="ajakan" className={headingStyle}>Ceritakan rencana pindahnya</h2>
            <p className={copyStyle}>Untuk jasa pindah kamera CCTV, sebutkan alamat lama, alamat baru, dan jumlah kameranya lewat WhatsApp.</p>
            <WhatsAppButton id="pindah-cta-whatsapp-btn" message="Halo, saya ingin memindahkan kamera CCTV yang sudah terpasang." className="btn-primary mt-5">Tanya via WhatsApp</WhatsAppButton>
          </section>
        </div>
      </article>
    </>
  );
}
