// Testimoni pelanggan. HANYA isi dari pelanggan asli yang sudah mengizinkan ditampilkan.
// Jangan mengarang, jangan mengubah maksudnya, dan jangan memakai ulasan milik nama usaha lain.
// Selama daftar ini kosong, bagian testimoni tidak tampil di beranda.
// Bukti asal (tangkapan layar WhatsApp atau tautan Google) disimpan pemilik.

export interface Testimonial {
  // Nama sesuai izin pelanggan, misalnya "Budi" atau "Ibu R."
  name: string;
  // Contoh: "Rumah di Ciledug"
  place: string;
  // Contoh: "Loewix 2MP, 4 kamera"
  work: string;
  text: string;
  // Tautan ulasan, kalau berasal dari Google.
  sourceUrl?: string;
}

export const TESTIMONIALS: readonly Testimonial[] = [];
