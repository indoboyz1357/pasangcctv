import Link from "next/link";
import { BlogListing } from "@/components/BlogListing";
import { ContentFigure } from "@/components/ContentFigure";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getBlogPage } from "@/content/blog";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.blog);

const linkStyle = "text-accent hover:underline";
const headingStyle = "text-2xl font-bold text-white";
const copyStyle = "mt-4 space-y-4 text-text-secondary leading-relaxed";

export default function BlogPage() {
  const listing = getBlogPage(1);
  if (!listing) throw new Error("Halaman pertama blog harus tersedia.");

  return (
    <BlogListing listing={listing}>
      <div className="mt-10 max-w-3xl space-y-10">
        <section aria-labelledby="titik-pantau">
          <h2 id="titik-pantau" className={headingStyle}>Mulai dari area yang ingin Anda lihat</h2>
          <div className={copyStyle}>
            <p>Sebelum memilih kamera, buat daftar area yang perlu dipantau. Di rumah, Anda bisa mulai dari pintu depan. Kalau juga ingin melihat bagian dalam, tulis ruangan mana yang dimaksud. Di ruko, bedakan kebutuhan melihat orang yang masuk dengan kebutuhan melihat aktivitas di kasir. Keduanya bisa berdekatan, tetapi belum tentu bisa dilihat jelas dari arah kamera yang sama.</p>
            <p>Di kantor, catat apakah pemantauan hanya diperlukan di area masuk atau juga di ruang bersama. Tulis tujuan tiap titik dengan kata kerja sederhana, misalnya melihat orang yang masuk atau melihat keadaan ruang ketika sedang kosong. Hindari menulis “pantau semua” kalau belum tahu bagian mana yang berguna untuk dilihat kembali. Daftar pendek dengan tujuan yang jelas lebih mudah dibahas saat survei daripada denah yang sudah dipenuhi titik kamera.</p>
            <p>Coba berdiri di tempat kamera akan dipasang dan lihat ke arah area yang ingin dipantau. Perhatikan apakah pintu yang terbuka atau rak yang penuh akan menghalangi pandangan. Jika lokasi berubah antara siang dan malam, misalnya lampu teras dimatikan setelah tutup, catat itu juga. Tujuannya bukan menentukan model kamera sendiri, melainkan menjelaskan apa yang harus terlihat sebelum menentukan jumlah perangkat.</p>
          </div>
          <ContentFigure src="/images/kamera-dome-di-sudut-plafon.webp" alt="Kamera dome putih terpasang di sudut plafon ruangan" width={960} height={540}
            caption="Kamera dome di sudut plafon. Arahkan pembahasan saat survei ke area yang perlu terlihat, bukan hanya letak kameranya." className="mt-5" />
        </section>
        <section aria-labelledby="lihat-rekaman">
          <h2 id="lihat-rekaman" className={headingStyle}>Bedakan melihat langsung dan membuka rekaman</h2>
          <div className={copyStyle}>
            <p>Melihat gambar dari HP menjawab pertanyaan “apa yang terjadi sekarang”. Membuka rekaman dipakai ketika Anda ingin melihat kembali kejadian yang sudah lewat. Kalau yang Anda perlukan adalah rekaman, pastikan saat membandingkan penawaran Anda tahu di mana rekaman disimpan dan bagaimana membukanya. Jangan menyamakan tampilan kamera yang bisa dibuka dari HP dengan pilihan penyimpanan yang sudah jelas.</p>
            <p>Paket yang kami tawarkan mencakup kamera, DVR, hard disk, kabel, pemasangan, dan setting ke HP. Saat serah terima, teknisi menunjukkan cara membuka rekaman. Coba praktikkan dengan HP yang akan dipakai sehari-hari dan buka rekaman yang sudah tersimpan. Kalau masih bingung membedakan tampilan langsung dan menu rekaman, lebih baik bertanya saat perangkat ada di depan Anda.</p>
          </div>
        </section>
        <section aria-labelledby="bandingkan-paket">
          <h2 id="bandingkan-paket" className={headingStyle}>Bandingkan paket dengan jumlah kamera yang sama</h2>
          <div className={copyStyle}>
            <p>Mulai dari kebutuhan yang sama supaya selisih harga tidak membingungkan. Cek apakah penawaran mencakup perangkat dan pemasangan, atau hanya salah satunya. Kalau Anda sudah memiliki kamera dan DVR, tanyakan ongkos jasa pasang saja dan bahan yang dibutuhkan secara terpisah. Angka untuk jasa per titik tidak bisa langsung disandingkan dengan harga paket terpasang yang sudah mencakup perangkat.</p>
            <p>Setelah itu, cek jatah kabel dan ketentuan bila pemakaian melebihi jatah. Saat menyiapkan survei, tandai tempat DVR dan area yang ingin dipantau. Jarak lurus pada denah belum tentu sama dengan jalur kabel yang akan dipakai. Kalau letak DVR belum ditentukan, cukup bawa denah atau catatan lokasi; jalurnya bisa diperiksa sebelum Anda memilih paket.</p>
            <p>Kalau sudah punya perkiraan jumlah kamera, <Link className={linkStyle} href={PAGES.paket.path}>bandingkan paket CCTV per seri</Link>. Jika yang belum jelas adalah komponen biaya dan cara bayar, baca <Link className={linkStyle} href={PAGES.hargaPasang.path}>rincian biaya pasang CCTV</Link> sebelum meminta penawaran. Simpan pertanyaan yang belum terjawab agar pembahasan saat survei fokus pada hal yang menentukan pilihan Anda.</p>
            <p>Periksa juga garansi sebelum membandingkan dua harga. Garansi perangkat dan garansi pemasangan menjawab pertanyaan yang berbeda. Tanyakan mana yang berlaku kalau kamera tidak menampilkan gambar dan siapa yang perlu dihubungi untuk pemeriksaan. Saat menerima penawaran, simpan rincian paket yang Anda pilih. Dengan begitu, Anda bisa membuka kembali nama seri dan isi paket tanpa mengandalkan ingatan dari percakapan saat survei.</p>
          </div>
        </section>
        <section aria-labelledby="tanpa-teknisi">
          <h2 id="tanpa-teknisi" className={headingStyle}>Kapan tidak perlu memesan jasa pasang</h2>
          <div className={copyStyle}>
            <p>Kalau hanya perlu satu kamera di dalam ruangan, tidak perlu menyimpan rekaman di DVR, dan Anda bisa mengatur perangkat sendiri, kamera WiFi sudah cukup. Tidak perlu membeli satu paket terpasang hanya untuk melihat satu titik. Pertimbangkan jasa pasang ketika Anda perlu beberapa titik atau ingin menyimpan rekaman di DVR dan tidak ingin menangani pemasangan sendiri.</p>
          </div>
        </section>
        <section aria-labelledby="langkah-berikutnya">
          <h2 id="langkah-berikutnya" className={headingStyle}>Cek lokasi sebelum menjadwalkan survei</h2>
          <div className={copyStyle}>
            <p>Survei lokasi gratis untuk wilayah Jabodetabek. Sebelum menghubungi kami, <Link className={linkStyle} href={PAGES.area.path}>cek wilayah layanan</Link> dan siapkan nama area serta jenis tempatnya. Kalau sudah membuat daftar titik pantau, kirim sekalian. Anda tidak perlu menyebut merek atau jumlah kamera kalau belum yakin.</p>
            <p>Gunakan Blog CCTV ini sebagai titik awal, bukan pengganti pemeriksaan lokasi. Kalau daftar kebutuhan sudah cukup jelas, Anda bisa membaca tabel paket sendiri. Kalau masih ragu mengenai arah kamera atau jalur kabel, bawa pertanyaan itu ke survei.</p>
          </div>
          <WhatsAppButton className="btn-primary mt-5" message="Halo, saya ingin membahas kebutuhan CCTV dan jadwal survei.">Tanya soal survei via WhatsApp</WhatsAppButton>
        </section>
      </div>
    </BlogListing>
  );
}
