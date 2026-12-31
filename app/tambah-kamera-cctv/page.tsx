import { WirelessNote } from "@/components/WirelessNote";
import Link from "next/link";
import { ContentFigure } from "@/components/ContentFigure";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ADD_CAMERA_FAQ } from "@/content/faq";
import { LABOR_ONLY_MATERIALS, LABOR_ONLY_PER_CAMERA, LABOR_ONLY_PER_CAMERA_FORMATTED, formatRupiah } from "@/content/packages";
import { PAGES, buildMetadata } from "@/content/seo";
import { SERVICE_AREA, SITE } from "@/content/site";

const page = PAGES.tambahKamera;
const pageUrl = `${SITE.url}${page.path}`;
const EXAMPLE = { cameras: 2, meters: 30, connectorsPerCamera: 2 };
const materialPrice = (name: string) => {
  const material = LABOR_ONLY_MATERIALS.find((m) => m.item.startsWith(name));
  if (!material) throw new Error(`Bahan tidak ditemukan: ${name}`);
  return material.price;
};
const exampleLabor = EXAMPLE.cameras * LABOR_ONLY_PER_CAMERA;
const exampleConnectors = EXAMPLE.cameras * EXAMPLE.connectorsPerCamera * materialPrice("Konektor");
const exampleCable = EXAMPLE.meters * materialPrice("Kabel");
const breadcrumbs = [
  { name: "Beranda", path: "/" },
  { name: "Tambah Kamera CCTV", path: page.path },
];

export const metadata = buildMetadata(page);

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${pageUrl}#layanan`,
      name: "Tambah Kamera CCTV",
      serviceType: "Penambahan kamera CCTV",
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
      mainEntity: ADD_CAMERA_FAQ.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

const linkStyle = "text-accent hover:underline";
const headingStyle = "mb-4 text-2xl font-extrabold text-white";
const subheadingStyle = "text-lg font-bold text-white";
const copyStyle = "space-y-4 text-text-secondary leading-relaxed";

export default function TambahKameraCCTV() {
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
          <div className="label-tag">Tambah kamera</div>
          <h1 className="section-title">Tambah Kamera CCTV <span className="text-accent">ke Sistem yang Sudah Ada</span></h1>
          <div className={`mt-5 ${copyStyle}`}>
              <p>Tambah kamera CCTV bisa dilakukan tanpa mengganti semua perangkat, asalkan DVR Anda masih punya kanal kosong dan kameranya cocok. Dua hal itu yang kami cek lebih dulu.</p>
              <p>Kalau kameranya sudah Anda beli, ongkos pasangnya <strong className="text-white">{LABOR_ONLY_PER_CAMERA_FORMATTED} per kamera</strong>. Kabel dan bahan lain dihitung terpisah.</p>
          </div>
        </header>

        <div className="space-y-12">
          <section id="cek-kanal">
            <h2 className={headingStyle}>Hitung kanal yang masih kosong</h2>
            <div className={copyStyle}>
              <p>DVR umumnya punya 4, 8, atau 16 kanal. Satu kamera memakai satu kanal. Lihat layar DVR Anda: kotak hitam tanpa gambar biasanya kanal yang belum dipakai. Bisa juga hitung lubang konektor di bagian belakang.</p>
              <p>Hati-hati, kotak hitam juga bisa berarti kamera mati. Cocokkan dengan jumlah kamera yang benar-benar terpasang.</p>
            </div>
            <ContentFigure
              src="/images/monitor-cctv-dua-kamera-dua-kanal-kosong.webp"
              alt="Layar DVR 4 kanal dengan dua rekaman halaman rumah dan dua kotak kosong"
              width={960}
              height={540}
              caption="DVR 4 kanal dengan dua kamera terpasang. Dua kotak hitam di bawah masih bisa diisi. Motor diburamkan."
              className="mt-5"
            />
          </section>

          <section id="kecocokan">
            <h2 className={headingStyle}>Cocokkan kamera baru dengan DVR lama</h2>
            <div className={copyStyle}>
              <p>Kamera analog punya beberapa format sinyal. Konektornya sama, tetapi DVR lama belum tentu mengenali semuanya. Kirim foto label DVR Anda supaya bisa diperiksa sebelum membeli kamera. Dasarnya dijelaskan di <Link href="/blog/perbedaan-dvr-dan-nvr/" className={linkStyle}>beda DVR dan NVR</Link>.</p>
              <p>Resolusinya juga perlu dicek. Kamera 5MP di DVR yang hanya mendukung 2MP tidak akan merekam dengan kualitas penuhnya. Membeli kamera yang lebih mahal dalam keadaan itu tidak ada gunanya.</p>
            </div>
          </section>

          <section id="daya-disk">
            <h2 className={headingStyle}>Jangan lupa daya dan hard disk</h2>
            <div className={copyStyle}>
              <p>Power supply pusat punya jumlah port tertentu. Kalau semua port terpakai, perlu power supply tambahan atau yang lebih besar.</p>
              <p>Hard disk yang sama akan menampung lebih banyak video, jadi rekaman lama lebih cepat tertimpa. Kalau Anda perlu menyimpan lebih lama, bahas penggantian hard disk sekalian.</p>
            </div>
          </section>

          <section id="dvr-penuh">
            <h2 className={headingStyle}>Kalau kanalnya sudah penuh</h2>
            <div className={copyStyle}>
              <p>Ada dua pilihan. Pertama, mengganti DVR dengan yang kanalnya lebih banyak dan tetap memakai kamera lama yang cocok. Kedua, memasang sistem kedua yang terpisah, misalnya untuk bangunan belakang.</p>
              <p>Pilihan pertama lebih mudah dipakai karena semua kamera ada di satu aplikasi. Pilihan kedua masuk akal kalau jaraknya jauh dari DVR yang ada.</p>
            </div>
            <ContentFigure
              src="/images/monitor-cctv-12-kamera-4-kanal-kosong.webp"
              alt="Layar perekam 16 kanal dengan 12 rekaman kamera dan empat kotak kosong"
              width={960}
              height={540}
              caption="Dua belas kamera di perekam 16 kanal. Masih ada tempat untuk empat kamera lagi."
              className="mt-5"
            />
          </section>

          <section id="biaya">
            <h2 className={headingStyle}>Biaya pasang dan bahannya</h2>
            <div className={copyStyle}>
              <p>Ini tarif kalau kamera sudah Anda miliki. Harga sama untuk semua merek paket kami.</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Ongkos pasang: {LABOR_ONLY_PER_CAMERA_FORMATTED} per kamera.</li>
                {LABOR_ONLY_MATERIALS.map((m) => <li key={m.item}>{m.item}: {m.priceFormatted} {m.unit}.</li>)}
              </ul>
              <p>Belum punya kameranya? Sebutkan tipe DVR dan letak titiknya, lalu kami beri penawaran. Kalau Anda butuh banyak titik baru, bandingkan juga dengan <Link href={PAGES.hargaPasang.path} className={linkStyle}>harga paket terpasang</Link>.</p>
              <p>Pemasangan oleh tim kami bergaransi 3 bulan.</p>
            </div>
          </section>

          <section id="contoh-hitungan">
            <h2 className={headingStyle}>Contoh hitungan untuk dua kamera</h2>
            <div className={copyStyle}>
              <p>Misalnya Anda sudah punya dua kamera baru, DVR masih punya dua kanal kosong, dan total kabel yang dibutuhkan {EXAMPLE.meters} meter.</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Ongkos pasang dua kamera: {formatRupiah(exampleLabor)}.</li>
                <li>Empat konektor: {formatRupiah(exampleConnectors)}.</li>
                <li>Kabel {EXAMPLE.meters} meter: {formatRupiah(exampleCable)}.</li>
              </ul>
              <p>Jumlahnya <strong className="text-white">{formatRupiah(exampleLabor + exampleConnectors + exampleCable)}</strong>, belum termasuk supporting device dan power supply kalau port yang lama sudah penuh. Ini hanya contoh. Panjang kabel di tempat Anda perlu diukur dulu.</p>
            </div>
          </section>

          <section id="urutan">
            <h2 className={headingStyle}>Urutan pengerjaannya</h2>
            <div className={copyStyle}>
              <p>Kamera baru dicoba dulu langsung di dekat DVR. Kalau gambarnya muncul, barulah kabel ditarik ke titik pemasangan. Cara ini mencegah kabel terlanjur dipasang untuk kamera yang ternyata tidak dikenali DVR.</p>
              <p>Setelah terpasang, beri nama kamera di DVR sesuai letaknya. Periksa juga aplikasi di HP, karena kamera baru kadang belum langsung muncul di daftar. Putar ulang rekamannya sebelum teknisi pulang.</p>
            </div>
          </section>

          <section id="letak">
            <h2 className={headingStyle}>Pilih titik baru dari rekaman lama</h2>
            <div className={copyStyle}>
              <p>Putar ulang rekaman saat ada kejadian yang tidak terlihat jelas. Dari situ ketahuan apakah yang dibutuhkan kamera baru atau cukup menggeser kamera lama.</p>
              <p>Kalau cukup digeser, Anda tidak perlu menambah apa pun. Lihat <Link href={PAGES.pindahKamera.path} className={linkStyle}>jasa pindah kamera CCTV</Link>. Kalau ragu, minta <Link href={PAGES.surveiLokasi.path} className={linkStyle}>survei lokasi</Link>.</p>
            </div>
          </section>

          <section id="tidak-perlu-jasa">
            <h2 className={headingStyle}>Kapan Anda tidak perlu jasa kami</h2>
            <div className={copyStyle}>
              <p>Kalau hanya ingin melihat satu ruangan tambahan di dalam rumah dan rekamannya tidak harus masuk DVR, satu kamera WiFi lebih sederhana. Bandingkan di artikel <Link href="/blog/cctv-wifi-vs-kabel/" className={linkStyle}>CCTV WiFi dan kabel</Link>.</p> <WirelessNote />
            </div>
          </section>

          <section aria-labelledby="faq-halaman">
            <h2 id="faq-halaman" className={headingStyle}>Pertanyaan seputar tambah kamera</h2>
            <FaqAccordion items={ADD_CAMERA_FAQ} />
          </section>

          <section className="card" aria-labelledby="ajakan">
            <h2 id="ajakan" className={headingStyle}>Kirim foto DVR Anda</h2>
            <p className={copyStyle}>Untuk tambah kamera CCTV, foto label dan bagian belakang DVR, lalu sebutkan titik yang ingin ditambah.</p>
            <WhatsAppButton id="tambah-cta-whatsapp-btn" message="Halo, saya ingin tambah kamera di CCTV yang sudah ada. Saya kirim foto DVR-nya." className="btn-primary mt-5">Kirim foto via WhatsApp</WhatsAppButton>
          </section>
        </div>
      </article>
    </>
  );
}
