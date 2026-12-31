import { WirelessNote } from "@/components/WirelessNote";
import Link from "next/link";
import { ContentFigure } from "@/components/ContentFigure";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { EIGHT_CAMERA_FAQ } from "@/content/faq";
import { EXTRA_CABLE, SERIES, getPackage } from "@/content/packages";
import { PAGES, buildMetadata } from "@/content/seo";
import { SITE } from "@/content/site";

const page = PAGES.hargaPasang8Kamera;
const pageUrl = `${SITE.url}${page.path}`;
const loewix = getPackage("loewix-2mp", 8);
const [coaxial] = EXTRA_CABLE;
const breadcrumbs = [
  { name: "Beranda", path: "/" },
  { name: "Rincian Harga", path: PAGES.hargaPasang.path },
  { name: "8 Kamera", path: page.path },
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
      mainEntity: EIGHT_CAMERA_FAQ.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

const linkStyle = "text-accent hover:underline";
const headingStyle = "mb-4 text-2xl font-extrabold text-white";
const copyStyle = "space-y-4 text-text-secondary leading-relaxed";

export default function HargaPasangCCTV8Kamera() {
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
          <h1 className="section-title">Harga Pasang CCTV 8 Kamera <span className="text-accent">untuk Ruko dan Kantor</span></h1>
          <div className={`mt-5 ${copyStyle}`}>
            <p>
              Biaya pasang CCTV 8 kamera mulai <strong className="text-white">{loewix.priceFormatted}</strong> untuk Loewix 2MP. Harga paket sudah termasuk kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP. Paket 8 kamera dibayar setelah pemasangan.
            </p>
            <p>
              Delapan titik masuk dalam acuan kami untuk kantor, tetapi bukan patokan untuk semua ruko. Kalau Anda belum tahu berapa ruangan dan jalur masuk yang perlu dipantau, catat dulu area yang ingin dilihat. Daftar itu lebih berguna saat survei daripada memilih paket hanya karena jumlah kameranya terlihat cukup.
            </p>
          </div>
        </header>

        <div className="space-y-12">
          <section id="harga-per-seri">
            <h2 className={headingStyle}>Harga paket CCTV 8 kamera per seri</h2>
            <p className={copyStyle}>
              Setiap baris di bawah menunjukkan harga satu paket terpasang, bukan harga per titik. Jumlah kameranya sama, jadi Anda bisa membandingkan merek, resolusi, dan masa garansi unit tanpa perlu mengalikan harga satuan.
            </p>
            <div className="mt-5 overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Harga terpasang dan garansi unit untuk lima seri paket delapan kamera</caption>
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
                      <td className="px-3 py-3 sm:px-4 whitespace-nowrap text-white">{getPackage(series.id, 8).priceFormatted}</td>
                      <td className="px-3 py-3 sm:px-4">{series.warranty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={`mt-4 ${copyStyle}`}>
              Kalau sedang menimbang paket yang lebih kecil atau lebih besar, lihat <Link href={PAGES.hargaPasang.path} className={linkStyle}>perbandingan harga untuk jumlah kamera lain</Link>. Untuk rincian masing-masing pilihan, buka <Link href={PAGES.paket.path} className={linkStyle}>katalog paket CCTV per seri</Link>. Bandingkan paket dengan jumlah kamera yang sama dulu, baru lihat selisih untuk jumlah lain. Dengan begitu, selisih karena pilihan seri tidak tercampur dengan selisih karena jumlah kamera.
            </p>
            <ContentFigure
              src="/images/kamera-cctv-dan-jalur-kabel-gudang.webp"
              alt="Kamera CCTV di dinding gudang dengan kabel mengarah ke bagian atas dinding"
              width={960}
              height={540}
              caption="Contoh jalur kabel menuju kamera di gudang. Foto ini bukan contoh isi paket 8 kamera."
              className="mt-5"
            />
          </section>

          <section id="isi-paket">
            <h2 className={headingStyle}>Apa saja yang termasuk dalam paket</h2>
            <div className={copyStyle}>
              <p>Semua paket di tabel mencakup kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP. Kamera menangkap gambar, DVR mengelola rekaman, dan hard disk menyimpannya. Pada serah terima, teknisi mengatur pemantauan dari HP dan menunjukkan cara membuka rekaman yang sudah tersimpan.</p>
              <p>Kalau memilih Loewix 2MP, paket delapan kamera berisi DVR {loewix.dvr}, hard disk {loewix.hdd}, dan kabel {loewix.cable}, serta power supply dan konektor. Di seri ini Anda juga bisa menentukan kombinasi kamera indoor dan outdoor sesuai titik yang dibutuhkan. Spesifikasi dan pilihan kombinasi di paragraf ini khusus Loewix, bukan patokan untuk seri lain.</p>
              <p>Untuk membandingkan pilihan di seri yang sama, buka <Link href={PAGES.loewix2mp.path} className={linkStyle}>rincian paket Loewix 2MP</Link>. Perhatikan apa yang tercantum untuk jumlah kamera yang Anda pilih. Jatah kabel atau kapasitas hard disk di paket lain tidak otomatis sama hanya karena nama serinya sama.</p>
              <p>Garansi di tabel adalah garansi unit. Jasa pemasangan juga bergaransi, tetapi masa berlakunya berbeda. Jadi saat membandingkan paket, pisahkan dulu perangkat yang Anda dapat, layanan yang masuk harga, dan garansi mana yang sedang dibandingkan.</p>
            </div>
          </section>

          <section id="kapan-memilih">
            <h2 className={headingStyle}>Kapan paket 8 kamera masuk akal</h2>
            <div className={copyStyle}>
              <p>Untuk kantor, acuan kami adalah 6 sampai 8 kamera. Delapan titik masuk akal untuk dipertimbangkan bila area yang ingin Anda pantau tersebar. Mulai dengan kebutuhan, misalnya melihat siapa yang masuk atau melihat aktivitas di ruang kerja tertentu. Setelah itu, pisahkan area yang memang perlu dipantau dari area yang tidak perlu direkam. Contoh pembagiannya ada di <Link href={PAGES.pasangKantor.path} className={linkStyle}>titik kamera untuk kantor</Link>.</p>
              <p>Untuk ruko dua lantai, acuan kami adalah 4 kamera, bukan 8. Kalau kebutuhan Anda bisa tercakup dengan paket yang lebih kecil, tidak perlu menambah titik hanya untuk mengikuti jumlah di tabel. Sebaliknya, kalau ada ruang yang masih belum terpantau, sampaikan ruang mana saat survei supaya teknisi bisa melihat lokasi langsung.</p>
              <p>Kalau menyiapkan denah, beri tanda pada area yang ingin dipantau dan catat alasan tiap titik. Dua titik bisa terlihat berdekatan di denah tetapi mengarah ke area berbeda. Sebaliknya, beberapa titik yang Anda tulis bisa saja punya tujuan yang sama. Daftar itu membantu pembicaraan saat survei tanpa menganggap denah sudah menjadi keputusan akhir.</p>
            </div>
          </section>

          <section id="jatah-kabel">
            <h2 className={headingStyle}>Jatah kabel dan biaya kelebihan</h2>
            <div className={copyStyle}>
              <p>Saran kami: ukur jarak kabel dulu sebelum memilih paket. Untuk Loewix 8 kamera, jatah kabelnya {loewix.cable}. Bila panjang kabel coaxial yang dibutuhkan melebihi jatah paket, hanya bagian yang melebihi jatah itu yang dihitung dengan tarif <strong className="text-white">{coaxial.priceFormatted} per meter</strong>.</p>
              <p>Mulailah dari rencana tempat DVR. Dari situ, perkirakan jalur menuju tiap kamera secara terpisah, lalu jumlahkan. Jangan memakai jarak lurus di denah sebagai panjang pasti, dan jangan menghitung dari satu kamera ke kamera berikutnya. Kalau lokasi DVR masih bisa dipindah, tandai pilihan tempatnya agar jalur kabel bisa dibicarakan saat survei.</p>
              <p>Jika Anda belum bisa mengukur, cukup sebutkan ruangan atau area yang perlu dipantau. Perkiraan awal membantu percakapan, tetapi angka yang dipakai untuk membahas kabel tambahan tetap bergantung pada jalur yang dibutuhkan. Jangan langsung memakai angka jatah Loewix untuk paket merek lain.</p>
            </div>
          </section>

          <section id="cara-bayar">
            <h2 className={headingStyle}>Bayar setelah pemasangan</h2>
            <div className={copyStyle}>
              <p>Untuk paket 8 kamera, pembayaran dilakukan setelah pemasangan. Ketentuan ini berlaku untuk ketiga merek. Aturannya berbeda jika Anda memilih paket 9 sampai 16 kamera: uang muka 50 persen, lalu sisanya dibayar setelah pemasangan. Contohnya ada di halaman <Link href={PAGES.hargaPasang16Kamera.path} className={linkStyle}>harga pasang CCTV 16 kamera</Link>.</p>
              <p>Kalau sebelum survei Anda sedang membandingkan paket 8 kamera dengan paket di atasnya, perhatikan dua hal yang terpisah: total harga paket dan kapan pembayarannya dilakukan. Perbedaan aturan bayar bukan alasan untuk menambah atau mengurangi titik kamera. Pilih jumlah titik sesuai area yang perlu dipantau, lalu cocokkan ketentuan bayar dengan paket yang Anda ambil.</p>
            </div>
          </section>

          <section id="survei-dan-garansi">
            <h2 className={headingStyle}>Survei gratis dan garansi perangkat</h2>
            <div className={copyStyle}>
              <p>Survei lokasi gratis untuk wilayah Jabodetabek. Lihat <Link href={PAGES.area.path} className={linkStyle}>area survei pasang CCTV</Link> jika Anda ingin memeriksa wilayah layanan. Saat menghubungi kami, sebutkan jenis tempat, daerahnya, dan area yang perlu dipantau. Kalau masih ragu antara dua jumlah kamera, sebutkan keduanya.</p>
              <p>Masa garansi unit adalah 1 tahun untuk Loewix dan 2 tahun untuk HiLook serta Hikvision. Pemasangan oleh tim kami bergaransi 3 bulan. Masa garansi unit di tabel tidak berarti garansi pemasangan punya jangka waktu yang sama.</p>
              <p>Jika yang ingin Anda tanyakan adalah tambahan kabel, siapkan juga perkiraan letak DVR. Kalau yang masih belum jelas adalah jumlah kamera, mulai dari daftar titik pantauan. Untuk menjadwalkan survei, <Link href={PAGES.kontak.path} className={linkStyle}>hubungi tim kami</Link>.</p>
            </div>
          </section>

          <section id="tidak-perlu-jasa">
            <h2 className={headingStyle}>Kapan Anda tidak perlu jasa kami</h2>
            <p className={copyStyle}>Kalau hanya perlu satu kamera di dalam ruangan, tidak perlu menyimpan rekaman di DVR, dan Anda bisa mengatur perangkat sendiri, kamera WiFi sudah cukup. Anda tidak perlu memesan paket ini untuk kebutuhan tersebut.</p> <WirelessNote />
          </section>

          <section aria-labelledby="faq-8-kamera">
            <h2 id="faq-8-kamera" className={headingStyle}>Pertanyaan seputar paket 8 kamera</h2>
            <FaqAccordion items={EIGHT_CAMERA_FAQ} />
          </section>

          <section className="card" aria-labelledby="survei-8-kamera">
            <h2 id="survei-8-kamera" className={headingStyle}>Bicarakan kebutuhan titik pantau</h2>
            <p className={copyStyle}>Harga pasang CCTV 8 kamera di tabel sudah mencakup perangkat dan pemasangan. Kalau belum tahu paket mana yang sesuai, kirim lokasi dan daftar area yang ingin dipantau lewat WhatsApp untuk meminta survei gratis.</p>
            <WhatsAppButton id="delapan-kamera-cta-whatsapp-btn" message="Halo, saya ingin minta survei untuk paket CCTV 8 kamera." className="btn-primary mt-5">Tanya via WhatsApp</WhatsAppButton>
          </section>
        </div>
      </article>
    </>
  );
}
