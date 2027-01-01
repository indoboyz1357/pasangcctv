// Teks dan gambar kartu produk di beranda, menurut id di content/packages.ts.
// Gambar H8C dan Jaify adalah ilustrasi 3D buatan sendiri dengan kamera berdesain umum, bukan bentuk produknya.
// Harga tidak ditulis di sini. Kalau foto asli sudah ada, cukup ganti nama filenya.

export const WIRED_TEXT: Record<string, string> = {
  "loewix-2mp": "Gambar tetap berwarna di malam hari, dengan rekam suara 1 arah.",
  "hilook-2mp": "Untuk rumah dan usaha kecil, jelas sampai sekitar 10 meter.",
  "hikvision-2mp": "Untuk kantor atau gedung yang ingin memakai Hikvision.",
  "hilook-5mp": "Untuk halaman dan titik yang jaraknya sekitar 15 sampai 20 meter.",
  "hikvision-5mp": "Untuk area yang lebih luas, seperti halaman dan parkiran.",
  "loewix-ip-4mp": "NVR dan switch PoE. Malam berwarna, dengan rekam suara.",
  "hikvision-ip-2mp": "NVR dan switch PoE Hikvision untuk jaringan kantor.",
};

export const WIRELESS_TEXT: Record<string, string> = {
  "ezviz-c6n": "Bisa berputar dan dipakai bicara dua arah. Untuk ruang tamu dan kasir.",
  "ezviz-h8c": "Sirene dan lampu bawaan. Untuk teras, carport, dan pagar.",
  "jaify-m3": "Untuk outlet dan rumah kosong yang tidak punya internet.",
  "jaify-s2-3g": "Tahan hujan. Untuk halaman yang ada listrik, tetapi tanpa internet.",
  "jaify-s2-4gs": "Untuk kebun, proyek, dan lahan yang belum ada listrik.",
};

export const PRODUCT_IMAGES: Record<string, { file: string; alt: string }> = {
  "loewix-2mp": { file: "ilustrasi-empat-kamera-dan-dvr-loewix.webp", alt: "Ilustrasi empat kamera Loewix di atas DVR" },
  "hilook-2mp": { file: "ilustrasi-kamera-dan-dvr-hilook.webp", alt: "Ilustrasi kamera dan DVR HiLook" },
  "hikvision-2mp": { file: "ilustrasi-ragam-bentuk-kamera-hikvision.webp", alt: "Ilustrasi beberapa bentuk kamera Hikvision" },
  "hilook-5mp": { file: "ilustrasi-kamera-hilook-di-dinding-luar.webp", alt: "Ilustrasi kamera HiLook di dinding luar" },
  "hikvision-5mp": { file: "ilustrasi-perangkat-hikvision-kamera-dan-dvr.webp", alt: "Ilustrasi kamera, DVR, dan kabel Hikvision" },
  "loewix-ip-4mp": { file: "ilustrasi-ip-camera-switch-poe-dan-nvr.webp", alt: "Ilustrasi dua IP camera, switch PoE, dan NVR" },
  "hikvision-ip-2mp": { file: "ilustrasi-kamera-kubah-ip-dan-switch-poe.webp", alt: "Ilustrasi kamera kubah IP di samping switch PoE" },
  "ezviz-c6n": { file: "kotak-kamera-wifi-ezviz-c6n.webp", alt: "Kotak kamera EZVIZ C6N" },
  "ezviz-h8c": { file: "ilustrasi-kamera-wifi-luar-ruangan-berlampu.webp", alt: "Ilustrasi kamera WiFi luar ruangan berlampu di bawah atap teras pada malam hari" },
  "jaify-m3": { file: "ilustrasi-kamera-4g-di-meja-kasir-toko.webp", alt: "Ilustrasi kamera 4G di meja kasir toko dengan rak barang" },
  "jaify-s2-3g": { file: "ilustrasi-kamera-4g-luar-dengan-stopkontak.webp", alt: "Ilustrasi kamera 4G di dinding luar dengan stopkontak dan menara seluler" },
  "jaify-s2-4gs": { file: "ilustrasi-kamera-4g-dengan-panel-surya-di-kebun.webp", alt: "Ilustrasi kamera 4G dan panel surya di tiang dekat kebun" },
};
