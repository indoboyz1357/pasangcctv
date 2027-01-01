// Data paket — semua angka dari references/stats.md
// Jangan menambah atau mengubah harga tanpa memperbarui stats.md.
// Harga diperbarui 2026-10-31: +Rp50.000 per paket (Loewix, HiLook 2MP, Hikvision 2MP)
// Harga diperbarui 2026-11-01: +Rp50.000 per paket (HiLook 5MP, Hikvision 5MP). Lihat stats.md.
// Harga diperbarui 2026-12-20: Semua seri memakai total rincian daftar harga baru pemilik + Rp100.000 per paket. Lihat stats.md.

import { WARRANTY } from "@/content/site";

export interface SeriesPackage {
  cameras: number;
  price: number;
  priceFormatted: string;
  // Spesifikasi hanya ada untuk Loewix. Seri lain belum diketahui, jangan diisi.
  dvr?: string;
  hdd?: string;
  cable?: string;
}

export interface Series {
  id: string;
  brand: string;
  name: string; // contoh: "HiLook"
  resolution: string; // contoh: "2MP"
  title: string; // judul kartu
  warranty: string;
  // Deskripsi singkat di bawah garansi. Hanya fakta dari stats.md.
  description?: string;
  hasSpecs: boolean;
  // Judul kolom perekam. Kosong berarti DVR.
  recorder?: "DVR" | "NVR";
  packages: SeriesPackage[];
}

export function formatRupiah(value: number): string {
  return "Rp" + value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function pkg(
  cameras: number,
  price: number,
  specs?: { dvr: string; hdd: string; cable: string }
): SeriesPackage {
  return { cameras, price, priceFormatted: formatRupiah(price), ...specs };
}

// Paket Loewix 2MP ColorVu + Audio
// Semua harga sudah termasuk pemasangan, power supply, konektor, dan setting ke HP.
const LOEWIX: Series = {
  id: "loewix-2mp",
  brand: "Loewix",
  name: "Loewix",
  resolution: "2MP ColorVu + Audio",
  title: "Loewix 2MP ColorVu + Audio",
  warranty: WARRANTY.loewix,
  hasSpecs: true,
  packages: [
    pkg(2, 2730000, { dvr: "4 channel", hdd: "500GB", cable: "40 meter" }),
    pkg(3, 3395000, { dvr: "4 channel", hdd: "500GB", cable: "60 meter" }),
    pkg(4, 4060000, { dvr: "4 channel", hdd: "500GB", cable: "80 meter" }),
    pkg(5, 5025000, { dvr: "8 channel", hdd: "500GB", cable: "100 meter" }),
    pkg(6, 6240000, { dvr: "8 channel", hdd: "1TB", cable: "120 meter" }),
    pkg(7, 6905000, { dvr: "8 channel", hdd: "1TB", cable: "140 meter" }),
    pkg(8, 7570000, { dvr: "8 channel", hdd: "1TB", cable: "160 meter" }),
    pkg(9, 8985000, { dvr: "16 channel", hdd: "1TB", cable: "180 meter" }),
    pkg(10, 9650000, { dvr: "16 channel", hdd: "1TB", cable: "200 meter" }),
    pkg(11, 10865000, { dvr: "16 channel", hdd: "2TB", cable: "220 meter" }),
    pkg(12, 11530000, { dvr: "16 channel", hdd: "2TB", cable: "240 meter" }),
    pkg(13, 12195000, { dvr: "16 channel", hdd: "2TB", cable: "260 meter" }),
    pkg(14, 12860000, { dvr: "16 channel", hdd: "2TB", cable: "280 meter" }),
    pkg(15, 13525000, { dvr: "16 channel", hdd: "2TB", cable: "300 meter" }),
    pkg(16, 14190000, { dvr: "16 channel", hdd: "2TB", cable: "320 meter" }),
  ],
};

export const LOEWIX_ITEMIZED = [
  { cameras: 2, price: 2730000, priceFormatted: "Rp2.730.000", indoor: 1, outdoor: 1, dvr: "DVR Loewix 1080N 4 Channel", hdd: "500GB", psu: "PSU 4 Port", connectors: 4, cableMeters: 40 },
  { cameras: 3, price: 3395000, priceFormatted: "Rp3.395.000", indoor: 1, outdoor: 2, dvr: "DVR Loewix 1080N 4 Channel", hdd: "500GB", psu: "PSU 4 Port", connectors: 6, cableMeters: 60 },
  { cameras: 4, price: 4060000, priceFormatted: "Rp4.060.000", indoor: 2, outdoor: 2, dvr: "DVR Loewix 1080N 4 Channel", hdd: "500GB", psu: "PSU 4 Port", connectors: 8, cableMeters: 80 },
  { cameras: 5, price: 5025000, priceFormatted: "Rp5.025.000", indoor: 2, outdoor: 3, dvr: "DVR Loewix 1080N 8 Channel", hdd: "500GB", psu: "PSU 8 Port", connectors: 10, cableMeters: 100 },
  { cameras: 6, price: 6240000, priceFormatted: "Rp6.240.000", indoor: 3, outdoor: 3, dvr: "DVR Loewix 1080N 8 Channel", hdd: "1TB", psu: "PSU 8 Port", connectors: 12, cableMeters: 120 },
  { cameras: 7, price: 6905000, priceFormatted: "Rp6.905.000", indoor: 3, outdoor: 4, dvr: "DVR Loewix 1080N 8 Channel", hdd: "1TB", psu: "PSU 8 Port", connectors: 14, cableMeters: 140 },
  { cameras: 8, price: 7570000, priceFormatted: "Rp7.570.000", indoor: 4, outdoor: 4, dvr: "DVR Loewix 1080N 8 Channel", hdd: "1TB", psu: "PSU 8 Port", connectors: 16, cableMeters: 160 },
  { cameras: 9, price: 8985000, priceFormatted: "Rp8.985.000", indoor: 4, outdoor: 5, dvr: "DVR Loewix 1080N 16 Channel", hdd: "1TB", psu: "PSU 16 Port", connectors: 18, cableMeters: 180 },
  { cameras: 10, price: 9650000, priceFormatted: "Rp9.650.000", indoor: 5, outdoor: 5, dvr: "DVR Loewix 1080N 16 Channel", hdd: "1TB", psu: "PSU 16 Port", connectors: 20, cableMeters: 200 },
  { cameras: 11, price: 10865000, priceFormatted: "Rp10.865.000", indoor: 5, outdoor: 6, dvr: "DVR Loewix 1080N 16 Channel", hdd: "2TB", psu: "PSU 16 Port", connectors: 22, cableMeters: 220 },
  { cameras: 12, price: 11530000, priceFormatted: "Rp11.530.000", indoor: 6, outdoor: 6, dvr: "DVR Loewix 1080N 16 Channel", hdd: "2TB", psu: "PSU 16 Port", connectors: 24, cableMeters: 240 },
  { cameras: 13, price: 12195000, priceFormatted: "Rp12.195.000", indoor: 6, outdoor: 7, dvr: "DVR Loewix 1080N 16 Channel", hdd: "2TB", psu: "PSU 16 Port", connectors: 26, cableMeters: 260 },
  { cameras: 14, price: 12860000, priceFormatted: "Rp12.860.000", indoor: 7, outdoor: 7, dvr: "DVR Loewix 1080N 16 Channel", hdd: "2TB", psu: "PSU 16 Port", connectors: 28, cableMeters: 280 },
  { cameras: 15, price: 13525000, priceFormatted: "Rp13.525.000", indoor: 7, outdoor: 8, dvr: "DVR Loewix 1080N 16 Channel", hdd: "2TB", psu: "PSU 16 Port", connectors: 30, cableMeters: 300 },
  { cameras: 16, price: 14190000, priceFormatted: "Rp14.190.000", indoor: 8, outdoor: 8, dvr: "DVR Loewix 1080N 16 Channel", hdd: "2TB", psu: "PSU 16 Port", connectors: 32, cableMeters: 320 },
];

export const HILOOK_2MP_ITEMIZED = [
  { cameras: 2, price: 3160000, priceFormatted: "Rp3.160.000", indoor: 1, outdoor: 1, dvr: "DVR Hilook 4 Ch 2MP", hdd: "500GB", psu: "PSU 4 Port", connectors: 4, supporting: 1, cableMeters: 40 },
  { cameras: 3, price: 3895000, priceFormatted: "Rp3.895.000", indoor: 1, outdoor: 2, dvr: "DVR Hilook 4 Ch 2MP", hdd: "500GB", psu: "PSU 4 Port", connectors: 6, supporting: 1.5, cableMeters: 60 },
  { cameras: 4, price: 4620000, priceFormatted: "Rp4.620.000", indoor: 2, outdoor: 2, dvr: "DVR Hilook 4 Ch 2MP", hdd: "500GB", psu: "PSU 4 Port", connectors: 8, supporting: 2, cableMeters: 80 },
  { cameras: 5, price: 5705000, priceFormatted: "Rp5.705.000", indoor: 2, outdoor: 3, dvr: "DVR Hilook 8 Ch 2MP", hdd: "500GB", psu: "PSU 8 Port", connectors: 10, supporting: 2.5, cableMeters: 100 },
  { cameras: 6, price: 6980000, priceFormatted: "Rp6.980.000", indoor: 3, outdoor: 3, dvr: "DVR Hilook 8 Ch 2MP", hdd: "1TB", psu: "PSU 8 Port", connectors: 12, supporting: 3, cableMeters: 120 },
  { cameras: 7, price: 7715000, priceFormatted: "Rp7.715.000", indoor: 3, outdoor: 4, dvr: "DVR Hilook 8 Ch 2MP", hdd: "1TB", psu: "PSU 8 Port", connectors: 14, supporting: 3.5, cableMeters: 140 },
  { cameras: 8, price: 8440000, priceFormatted: "Rp8.440.000", indoor: 4, outdoor: 4, dvr: "DVR Hilook 8 Ch 2MP", hdd: "1TB", psu: "PSU 8 Port", connectors: 16, supporting: 4, cableMeters: 160 },
  { cameras: 9, price: 10275000, priceFormatted: "Rp10.275.000", indoor: 4, outdoor: 5, dvr: "DVR Hilook 16 Ch 2MP", hdd: "1TB", psu: "PSU 16 Port", connectors: 18, supporting: 4.5, cableMeters: 180 },
  { cameras: 10, price: 11000000, priceFormatted: "Rp11.000.000", indoor: 5, outdoor: 5, dvr: "DVR Hilook 16 Ch 2MP", hdd: "1TB", psu: "PSU 16 Port", connectors: 20, supporting: 5, cableMeters: 200 },
  { cameras: 11, price: 12285000, priceFormatted: "Rp12.285.000", indoor: 5, outdoor: 6, dvr: "DVR Hilook 16 Ch 2MP", hdd: "2TB", psu: "PSU 16 Port", connectors: 22, supporting: 5.5, cableMeters: 220 },
  { cameras: 12, price: 13010000, priceFormatted: "Rp13.010.000", indoor: 6, outdoor: 6, dvr: "DVR Hilook 16 Ch 2MP", hdd: "2TB", psu: "PSU 16 Port", connectors: 24, supporting: 6, cableMeters: 240 },
  { cameras: 13, price: 13745000, priceFormatted: "Rp13.745.000", indoor: 6, outdoor: 7, dvr: "DVR Hilook 16 Ch 2MP", hdd: "2TB", psu: "PSU 16 Port", connectors: 26, supporting: 6.5, cableMeters: 260 },
  { cameras: 14, price: 14470000, priceFormatted: "Rp14.470.000", indoor: 7, outdoor: 7, dvr: "DVR Hilook 16 Ch 2MP", hdd: "2TB", psu: "PSU 16 Port", connectors: 28, supporting: 7, cableMeters: 280 },
  { cameras: 15, price: 15205000, priceFormatted: "Rp15.205.000", indoor: 7, outdoor: 8, dvr: "DVR Hilook 16 Ch 2MP", hdd: "2TB", psu: "PSU 16 Port", connectors: 30, supporting: 7.5, cableMeters: 300 },
  { cameras: 16, price: 15930000, priceFormatted: "Rp15.930.000", indoor: 8, outdoor: 8, dvr: "DVR Hilook 16 Ch 2MP", hdd: "2TB", psu: "PSU 16 Port", connectors: 32, supporting: 8, cableMeters: 320 },
];

const HILOOK_2MP: Series = {
  id: "hilook-2mp",
  brand: "HiLook",
  name: "HiLook",
  resolution: "2MP Full HD",
  title: "HiLook 2MP Full HD",
  warranty: WARRANTY.hilook,
  description:
    "Kamera HiLook 2MP dari Hikvision. Sudah termasuk DVR, hard disk, kabel, pemasangan, dan setting ke HP.",
  hasSpecs: true,
  packages: HILOOK_2MP_ITEMIZED.map((item) =>
    pkg(item.cameras, item.price, {
      dvr: item.dvr,
      hdd: item.hdd,
      cable: `${item.cableMeters} meter`,
    })
  ),
};

export const HIKVISION_2MP_ITEMIZED = [
  { cameras: 2, price: 4140000, priceFormatted: "Rp4.140.000", indoor: 1, outdoor: 1, dvr: "DVR Hikvision 4 Ch 2MP", hdd: "500GB", psu: "PSU 4 Port", connectors: 4, supporting: 1, cableMeters: 40 },
  { cameras: 3, price: 5025000, priceFormatted: "Rp5.025.000", indoor: 1, outdoor: 2, dvr: "DVR Hikvision 4 Ch 2MP", hdd: "500GB", psu: "PSU 4 Port", connectors: 6, supporting: 1.5, cableMeters: 60 },
  { cameras: 4, price: 5880000, priceFormatted: "Rp5.880.000", indoor: 2, outdoor: 2, dvr: "DVR Hikvision 4 Ch 2MP", hdd: "500GB", psu: "PSU 4 Port", connectors: 8, supporting: 2, cableMeters: 80 },
  { cameras: 5, price: 7815000, priceFormatted: "Rp7.815.000", indoor: 2, outdoor: 3, dvr: "DVR Hikvision 8 Ch 2MP", hdd: "500GB", psu: "PSU 8 Port", connectors: 10, supporting: 2.5, cableMeters: 100 },
  { cameras: 6, price: 9220000, priceFormatted: "Rp9.220.000", indoor: 3, outdoor: 3, dvr: "DVR Hikvision 8 Ch 2MP", hdd: "1TB", psu: "PSU 8 Port", connectors: 12, supporting: 3, cableMeters: 120 },
  { cameras: 7, price: 10105000, priceFormatted: "Rp10.105.000", indoor: 3, outdoor: 4, dvr: "DVR Hikvision 8 Ch 2MP", hdd: "1TB", psu: "PSU 8 Port", connectors: 14, supporting: 3.5, cableMeters: 140 },
  { cameras: 8, price: 10960000, priceFormatted: "Rp10.960.000", indoor: 4, outdoor: 4, dvr: "DVR Hikvision 8 Ch 2MP", hdd: "1TB", psu: "PSU 8 Port", connectors: 16, supporting: 4, cableMeters: 160 },
  { cameras: 9, price: 14245000, priceFormatted: "Rp14.245.000", indoor: 4, outdoor: 5, dvr: "DVR Hikvision 16 Ch 2MP", hdd: "1TB", psu: "PSU 16 Port", connectors: 18, supporting: 4.5, cableMeters: 180 },
  { cameras: 10, price: 15100000, priceFormatted: "Rp15.100.000", indoor: 5, outdoor: 5, dvr: "DVR Hikvision 16 Ch 2MP", hdd: "1TB", psu: "PSU 16 Port", connectors: 20, supporting: 5, cableMeters: 200 },
  { cameras: 11, price: 16535000, priceFormatted: "Rp16.535.000", indoor: 5, outdoor: 6, dvr: "DVR Hikvision 16 Ch 2MP", hdd: "2TB", psu: "PSU 16 Port", connectors: 22, supporting: 5.5, cableMeters: 220 },
  { cameras: 12, price: 17390000, priceFormatted: "Rp17.390.000", indoor: 6, outdoor: 6, dvr: "DVR Hikvision 16 Ch 2MP", hdd: "2TB", psu: "PSU 16 Port", connectors: 24, supporting: 6, cableMeters: 240 },
  { cameras: 13, price: 18275000, priceFormatted: "Rp18.275.000", indoor: 6, outdoor: 7, dvr: "DVR Hikvision 16 Ch 2MP", hdd: "2TB", psu: "PSU 16 Port", connectors: 26, supporting: 6.5, cableMeters: 260 },
  { cameras: 14, price: 19130000, priceFormatted: "Rp19.130.000", indoor: 7, outdoor: 7, dvr: "DVR Hikvision 16 Ch 2MP", hdd: "2TB", psu: "PSU 16 Port", connectors: 28, supporting: 7, cableMeters: 280 },
  { cameras: 15, price: 20015000, priceFormatted: "Rp20.015.000", indoor: 7, outdoor: 8, dvr: "DVR Hikvision 16 Ch 2MP", hdd: "2TB", psu: "PSU 16 Port", connectors: 30, supporting: 7.5, cableMeters: 300 },
  { cameras: 16, price: 20870000, priceFormatted: "Rp20.870.000", indoor: 8, outdoor: 8, dvr: "DVR Hikvision 16 Ch 2MP", hdd: "2TB", psu: "PSU 16 Port", connectors: 32, supporting: 8, cableMeters: 320 },
];

const HIKVISION_2MP: Series = {
  id: "hikvision-2mp",
  brand: "Hikvision",
  name: "Hikvision",
  resolution: "2MP Full HD",
  title: "Hikvision 2MP Full HD",
  warranty: WARRANTY.hikvision,
  description:
    "Kamera Hikvision 2MP untuk 2 sampai 16 titik. Sudah termasuk DVR, hard disk, kabel, pemasangan, dan setting ke HP.",
  hasSpecs: true,
  packages: HIKVISION_2MP_ITEMIZED.map((item) =>
    pkg(item.cameras, item.price, {
      dvr: item.dvr,
      hdd: item.hdd,
      cable: `${item.cableMeters} meter`,
    })
  ),
};

// Seri lain — hanya 2, 4, 8, 16 kamera.
// Spesifikasi DVR, hard disk, dan kabel belum diketahui, tidak ditulis.
function otherSeries(
  brand: "HiLook" | "Hikvision",
  resolution: "2MP" | "5MP",
  prices: [number, number, number, number]
): Series {
  const warranty = brand === "HiLook" ? WARRANTY.hilook : WARRANTY.hikvision;
  const base =
    "Sudah termasuk DVR, hard disk, kabel, pemasangan, dan setting ke HP.";
  const intro =
    brand === "HiLook"
      ? resolution === "2MP"
        ? "Kamera HiLook 2MP, merek di bawah Hikvision."
        : "Kamera HiLook 5MP, sekitar 2,5 kali jumlah piksel dibanding 2MP."
      : resolution === "2MP"
        ? "Kamera Hikvision 2MP."
        : "Kamera Hikvision 5MP, sekitar 2,5 kali jumlah piksel dibanding 2MP.";
  return {
    id: `${brand.toLowerCase()}-${resolution.toLowerCase()}`,
    brand,
    name: brand,
    resolution,
    title: `${brand} ${resolution}`,
    warranty,
    description: `${intro} ${base}`,
    hasSpecs: false,
    packages: [
      pkg(2, prices[0]),
      pkg(4, prices[1]),
      pkg(8, prices[2]),
      pkg(16, prices[3]),
    ],
  };
}

export const HILOOK_5MP_ITEMIZED = [
  { cameras: 2,  price: 3990000,  priceFormatted: "Rp3.990.000",  indoor: 1, outdoor: 1,  dvr: "DVR Hilook 4 Ch 5MP",  hdd: "500GB", psu: "PSU 4 Port",   connectors: 4,  supporting: 1,   cableMeters: 40  },
  { cameras: 3,  price: 4975000,  priceFormatted: "Rp4.975.000",  indoor: 1, outdoor: 2,  dvr: "DVR Hilook 4 Ch 5MP",  hdd: "500GB", psu: "PSU 4 Port",   connectors: 6,  supporting: 1.5, cableMeters: 60  },
  { cameras: 4,  price: 5930000,  priceFormatted: "Rp5.930.000",  indoor: 2, outdoor: 2,  dvr: "DVR Hilook 4 Ch 5MP",  hdd: "500GB", psu: "PSU 4 Port",   connectors: 8,  supporting: 2,   cableMeters: 80  },
  { cameras: 5,  price: 7665000,  priceFormatted: "Rp7.665.000",  indoor: 2, outdoor: 3,  dvr: "DVR Hilook 8 Ch 5MP",  hdd: "500GB", psu: "PSU 8 Port",   connectors: 10, supporting: 2.5, cableMeters: 100 },
  { cameras: 6,  price: 9170000,  priceFormatted: "Rp9.170.000",  indoor: 3, outdoor: 3,  dvr: "DVR Hilook 8 Ch 5MP",  hdd: "1TB",   psu: "PSU 8 Port",   connectors: 12, supporting: 3,   cableMeters: 120 },
  { cameras: 7,  price: 10155000,  priceFormatted: "Rp10.155.000",  indoor: 3, outdoor: 4,  dvr: "DVR Hilook 8 Ch 5MP",  hdd: "1TB",   psu: "PSU 8 Port",   connectors: 14, supporting: 3.5, cableMeters: 140 },
  { cameras: 8,  price: 11110000, priceFormatted: "Rp11.110.000", indoor: 4, outdoor: 4,  dvr: "DVR Hilook 8 Ch 5MP",  hdd: "1TB",   psu: "PSU 8 Port",   connectors: 16, supporting: 4,   cableMeters: 160 },
  { cameras: 9,  price: 14145000, priceFormatted: "Rp14.145.000", indoor: 4, outdoor: 5,  dvr: "DVR Hilook 16 Ch 5MP", hdd: "1TB",   psu: "PSU 16 Port",  connectors: 18, supporting: 4.5, cableMeters: 180 },
  { cameras: 10, price: 15100000, priceFormatted: "Rp15.100.000", indoor: 5, outdoor: 5,  dvr: "DVR Hilook 16 Ch 5MP", hdd: "1TB",   psu: "PSU 16 Port",  connectors: 20, supporting: 5,   cableMeters: 200 },
  { cameras: 11, price: 16635000, priceFormatted: "Rp16.635.000", indoor: 5, outdoor: 6,  dvr: "DVR Hilook 16 Ch 5MP", hdd: "2TB",   psu: "PSU 16 Port",  connectors: 22, supporting: 5.5, cableMeters: 220 },
  { cameras: 12, price: 17590000, priceFormatted: "Rp17.590.000", indoor: 6, outdoor: 6,  dvr: "DVR Hilook 16 Ch 5MP", hdd: "2TB",   psu: "PSU 16 Port",  connectors: 24, supporting: 6,   cableMeters: 240 },
  { cameras: 13, price: 18575000, priceFormatted: "Rp18.575.000", indoor: 6, outdoor: 7,  dvr: "DVR Hilook 16 Ch 5MP", hdd: "2TB",   psu: "PSU 16 Port",  connectors: 26, supporting: 6.5, cableMeters: 260 },
  { cameras: 14, price: 19530000, priceFormatted: "Rp19.530.000", indoor: 7, outdoor: 7,  dvr: "DVR Hilook 16 Ch 5MP", hdd: "2TB",   psu: "PSU 16 Port",  connectors: 28, supporting: 7,   cableMeters: 280 },
  { cameras: 15, price: 20515000, priceFormatted: "Rp20.515.000", indoor: 7, outdoor: 8,  dvr: "DVR Hilook 16 Ch 5MP", hdd: "2TB",   psu: "PSU 16 Port",  connectors: 30, supporting: 7.5, cableMeters: 300 },
  { cameras: 16, price: 21470000, priceFormatted: "Rp21.470.000", indoor: 8, outdoor: 8,  dvr: "DVR Hilook 16 Ch 5MP", hdd: "2TB",   psu: "PSU 16 Port",  connectors: 32, supporting: 8,   cableMeters: 320 },
];

const HILOOK_5MP: Series = {
  id: "hilook-5mp",
  brand: "HiLook",
  name: "HiLook",
  resolution: "5MP Ultra HD",
  title: "HiLook 5MP Ultra HD",
  warranty: WARRANTY.hilook,
  description:
    "Kamera HiLook 5MP, sekitar 2,5 kali jumlah piksel dibanding 2MP. Sudah termasuk DVR, hard disk, kabel, pemasangan, dan setting ke HP.",
  hasSpecs: true,
  packages: HILOOK_5MP_ITEMIZED.map((item) =>
    pkg(item.cameras, item.price, {
      dvr: item.dvr,
      hdd: item.hdd,
      cable: `${item.cableMeters} meter`,
    })
  ),
};

export const HIKVISION_5MP_ITEMIZED = [
  { cameras: 2,  price: 5780000,  priceFormatted: "Rp5.780.000",  indoor: 1, outdoor: 1,  dvr: "DVR Hikvision 4 Ch 5MP",  hdd: "500GB", psu: "PSU 4 Port",   connectors: 4,  supporting: 1,   cableMeters: 40  },
  { cameras: 3,  price: 6995000,  priceFormatted: "Rp6.995.000",  indoor: 1, outdoor: 2,  dvr: "DVR Hikvision 4 Ch 5MP",  hdd: "500GB", psu: "PSU 4 Port",   connectors: 6,  supporting: 1.5, cableMeters: 60  },
  { cameras: 4,  price: 8110000,  priceFormatted: "Rp8.110.000",  indoor: 2, outdoor: 2,  dvr: "DVR Hikvision 4 Ch 5MP",  hdd: "500GB", psu: "PSU 4 Port",   connectors: 8,  supporting: 2,   cableMeters: 80  },
  { cameras: 5,  price: 11275000, priceFormatted: "Rp11.275.000", indoor: 2, outdoor: 3,  dvr: "DVR Hikvision 8 Ch 5MP",  hdd: "500GB", psu: "PSU 8 Port",   connectors: 10, supporting: 2.5, cableMeters: 100 },
  { cameras: 6,  price: 12940000, priceFormatted: "Rp12.940.000", indoor: 3, outdoor: 3,  dvr: "DVR Hikvision 8 Ch 5MP",  hdd: "1TB",   psu: "PSU 8 Port",   connectors: 12, supporting: 3,   cableMeters: 120 },
  { cameras: 7,  price: 14155000, priceFormatted: "Rp14.155.000", indoor: 3, outdoor: 4,  dvr: "DVR Hikvision 8 Ch 5MP",  hdd: "1TB",   psu: "PSU 8 Port",   connectors: 14, supporting: 3.5, cableMeters: 140 },
  { cameras: 8,  price: 15270000, priceFormatted: "Rp15.270.000", indoor: 4, outdoor: 4,  dvr: "DVR Hikvision 8 Ch 5MP",  hdd: "1TB",   psu: "PSU 8 Port",   connectors: 16, supporting: 4,   cableMeters: 160 },
  { cameras: 9,  price: 20785000, priceFormatted: "Rp20.785.000", indoor: 4, outdoor: 5,  dvr: "DVR Hikvision 16 Ch 5MP", hdd: "1TB",   psu: "PSU 16 Port",  connectors: 18, supporting: 4.5, cableMeters: 180 },
  { cameras: 10, price: 21900000, priceFormatted: "Rp21.900.000", indoor: 5, outdoor: 5,  dvr: "DVR Hikvision 16 Ch 5MP", hdd: "1TB",   psu: "PSU 16 Port",  connectors: 20, supporting: 5,   cableMeters: 200 },
  { cameras: 11, price: 23665000, priceFormatted: "Rp23.665.000", indoor: 5, outdoor: 6,  dvr: "DVR Hikvision 16 Ch 5MP", hdd: "2TB",   psu: "PSU 16 Port",  connectors: 22, supporting: 5.5, cableMeters: 220 },
  { cameras: 12, price: 24780000, priceFormatted: "Rp24.780.000", indoor: 6, outdoor: 6,  dvr: "DVR Hikvision 16 Ch 5MP", hdd: "2TB",   psu: "PSU 16 Port",  connectors: 24, supporting: 6,   cableMeters: 240 },
  { cameras: 13, price: 25995000, priceFormatted: "Rp25.995.000", indoor: 6, outdoor: 7,  dvr: "DVR Hikvision 16 Ch 5MP", hdd: "2TB",   psu: "PSU 16 Port",  connectors: 26, supporting: 6.5, cableMeters: 260 },
  { cameras: 14, price: 27110000, priceFormatted: "Rp27.110.000", indoor: 7, outdoor: 7,  dvr: "DVR Hikvision 16 Ch 5MP", hdd: "2TB",   psu: "PSU 16 Port",  connectors: 28, supporting: 7,   cableMeters: 280 },
  { cameras: 15, price: 28325000, priceFormatted: "Rp28.325.000", indoor: 7, outdoor: 8,  dvr: "DVR Hikvision 16 Ch 5MP", hdd: "2TB",   psu: "PSU 16 Port",  connectors: 30, supporting: 7.5, cableMeters: 300 },
  { cameras: 16, price: 29440000, priceFormatted: "Rp29.440.000", indoor: 8, outdoor: 8,  dvr: "DVR Hikvision 16 Ch 5MP", hdd: "2TB",   psu: "PSU 16 Port",  connectors: 32, supporting: 8,   cableMeters: 320 },
];

const HIKVISION_5MP: Series = {
  id: "hikvision-5mp",
  brand: "Hikvision",
  name: "Hikvision",
  resolution: "5MP Ultra HD",
  title: "Hikvision 5MP Ultra HD",
  warranty: WARRANTY.hikvision,
  description:
    "Kamera Hikvision 5MP, sekitar 2,5 kali jumlah piksel dibanding 2MP. Sudah termasuk DVR, hard disk, kabel, pemasangan, dan setting ke HP.",
  hasSpecs: true,
  packages: HIKVISION_5MP_ITEMIZED.map((item) =>
    pkg(item.cameras, item.price, {
      dvr: item.dvr,
      hdd: item.hdd,
      cable: `${item.cableMeters} meter`,
    })
  ),
};

// IP camera dengan NVR dan switch PoE (data pemilik, ditambahkan 2027-01-01). Lihat stats.md.
// Dipisah dari SERIES karena halaman lain menjelaskan paket analog (DVR, coaxial).
const LOEWIX_IP: Series = {
  id: "loewix-ip-4mp",
  brand: "Loewix",
  name: "Loewix IP",
  resolution: "IP 4MP",
  title: "Loewix IP 4MP ColorVu + Audio",
  warranty: WARRANTY.loewix,
  description: "IP camera dengan NVR dan switch PoE. Gambar malam berwarna dan rekam suara 1 arah. Sudah termasuk kabel LAN, pemasangan, dan setting ke HP.",
  hasSpecs: true,
  recorder: "NVR",
  packages: [
    pkg(2, 4730000, { dvr: "8 channel", hdd: "1TB", cable: "40 meter" }),
    pkg(3, 5795000, { dvr: "8 channel", hdd: "1TB", cable: "60 meter" }),
    pkg(4, 6860000, { dvr: "8 channel", hdd: "1TB", cable: "80 meter" }),
    pkg(5, 7925000, { dvr: "8 channel", hdd: "1TB", cable: "100 meter" }),
    pkg(6, 9540000, { dvr: "8 channel", hdd: "2TB", cable: "120 meter" }),
    pkg(7, 10605000, { dvr: "8 channel", hdd: "2TB", cable: "140 meter" }),
    pkg(8, 11670000, { dvr: "8 channel", hdd: "2TB", cable: "160 meter" }),
    pkg(9, 14035000, { dvr: "16 channel", hdd: "2TB", cable: "180 meter" }),
    pkg(10, 15100000, { dvr: "16 channel", hdd: "2TB", cable: "200 meter" }),
    pkg(11, 16165000, { dvr: "16 channel", hdd: "2TB", cable: "220 meter" }),
    pkg(12, 18530000, { dvr: "16 channel", hdd: "4TB", cable: "240 meter" }),
    pkg(13, 19595000, { dvr: "16 channel", hdd: "4TB", cable: "260 meter" }),
    pkg(14, 20660000, { dvr: "16 channel", hdd: "4TB", cable: "280 meter" }),
    pkg(15, 21725000, { dvr: "16 channel", hdd: "4TB", cable: "300 meter" }),
    pkg(16, 22790000, { dvr: "16 channel", hdd: "4TB", cable: "320 meter" }),
  ],
};

const HIKVISION_IP: Series = {
  id: "hikvision-ip-2mp",
  brand: "Hikvision",
  name: "Hikvision IP",
  resolution: "IP 2MP",
  title: "Hikvision IP 2MP",
  warranty: WARRANTY.hikvision,
  description: "IP camera dengan NVR dan switch PoE dari Hikvision. Sudah termasuk kabel LAN, pemasangan, dan setting ke HP.",
  hasSpecs: true,
  recorder: "NVR",
  packages: [
    pkg(2, 5800000, { dvr: "4 channel", hdd: "1TB", cable: "40 meter" }),
    pkg(3, 7100000, { dvr: "4 channel", hdd: "1TB", cable: "60 meter" }),
    pkg(4, 8450000, { dvr: "4 channel", hdd: "1TB", cable: "80 meter" }),
    pkg(5, 10700000, { dvr: "8 channel", hdd: "1TB", cable: "100 meter" }),
    pkg(6, 12800000, { dvr: "8 channel", hdd: "2TB", cable: "120 meter" }),
    pkg(7, 14100000, { dvr: "8 channel", hdd: "2TB", cable: "140 meter" }),
    pkg(8, 15450000, { dvr: "8 channel", hdd: "2TB", cable: "160 meter" }),
    pkg(9, 20450000, { dvr: "16 channel", hdd: "2TB", cable: "180 meter" }),
    pkg(10, 21800000, { dvr: "16 channel", hdd: "2TB", cable: "200 meter" }),
    pkg(11, 23100000, { dvr: "16 channel", hdd: "2TB", cable: "220 meter" }),
    pkg(12, 25750000, { dvr: "16 channel", hdd: "4TB", cable: "240 meter" }),
    pkg(13, 27050000, { dvr: "16 channel", hdd: "4TB", cable: "260 meter" }),
    pkg(14, 28450000, { dvr: "16 channel", hdd: "4TB", cable: "280 meter" }),
    pkg(15, 29750000, { dvr: "16 channel", hdd: "4TB", cable: "300 meter" }),
    pkg(16, 31100000, { dvr: "16 channel", hdd: "4TB", cable: "320 meter" }),
  ],
};

export const IP_SERIES: Series[] = [LOEWIX_IP, HIKVISION_IP];

// Urutan tampil di halaman: Loewix lebih dulu, lalu 2MP, lalu 5MP.
export const SERIES: Series[] = [
  LOEWIX,
  HILOOK_2MP,
  HIKVISION_2MP,
  HILOOK_5MP,
  HIKVISION_5MP,
];

export const LOEWIX_PACKAGES = LOEWIX.packages;
export const OTHER_SERIES: Series[] = SERIES.filter((s) => s.id !== LOEWIX.id);

// Kartu di beranda: semua seri, dengan jumlah kamera berikut.
export const PREVIEW_CAMERAS = [2, 4, 6, 8, 16];
export const PREVIEW_SERIES: Series[] = [...SERIES, ...IP_SERIES].map(
  (s) => ({
    ...s,
    packages: s.packages.filter((p) => PREVIEW_CAMERAS.includes(p.cameras)),
  })
);

export function getSeries(seriesId: string): Series | undefined {
  return [...SERIES, ...IP_SERIES].find((s) => s.id === seriesId);
}

export function getPackage(seriesId: string, cameras: number): SeriesPackage {
  const series = getSeries(seriesId);
  const found = series?.packages.find((p) => p.cameras === cameras);
  if (!found) {
    throw new Error(`Paket tidak ditemukan: ${seriesId} ${cameras} kamera`);
  }
  return found;
}

// Harga termurah satu seri (dipakai di meta description halaman seri).
export function seriesMinPriceFormatted(seriesId: string): string {
  const series = SERIES.find((s) => s.id === seriesId);
  if (!series) {
    throw new Error(`Seri tidak ditemukan: ${seriesId}`);
  }
  return formatRupiah(Math.min(...series.packages.map((p) => p.price)));
}

const ALL_PRICES = SERIES.flatMap((s) => s.packages.map((p) => p.price));
export const MIN_PRICE = Math.min(...ALL_PRICES);
export const MAX_PRICE = Math.max(...ALL_PRICES);
export const MIN_PRICE_FORMATTED = formatRupiah(MIN_PRICE);
export const MAX_PRICE_FORMATTED = formatRupiah(MAX_PRICE);

// Cara pembayaran Loewix (dikonfirmasi pemilik 2026-10-31)
export const PAYMENT_NOTES = [
  "Paket 2 sampai 8 kamera: bayar setelah pemasangan selesai.",
  "Paket 9 sampai 16 kamera: uang muka 50 persen, sisanya dibayar setelah pemasangan.",
] as const;

// Biaya kabel di luar jatah paket (dikonfirmasi pemilik 2026-10-31).
// Berlaku untuk paket kabel dengan DVR (kamera analog).
// Kabel LAN untuk kamera WiFi ada di LAN_CABLE.
export const EXTRA_CABLE = [
  { type: "Coaxial RG59+P (kamera analog)", pricePerMeter: 6000 },
].map((c) => ({ ...c, priceFormatted: formatRupiah(c.pricePerMeter) }));

// Jasa pasang saja, perangkat dari pelanggan (dikonfirmasi pemilik 2026-12-20).
// Hanya ongkos pemasangan, tidak ditambah Rp100.000. Bahan dihitung terpisah
// memakai harga satuan dari rincian di references/harga/ (sama untuk semua seri).
export const LABOR_ONLY_PER_CAMERA = 250000;
export const LABOR_ONLY_PER_CAMERA_FORMATTED = formatRupiah(LABOR_ONLY_PER_CAMERA);

export const LABOR_ONLY_MATERIALS = [
  { item: "Kabel CCTV coaxial RG59+P", unit: "per meter", price: 6000 },
  { item: "Konektor BNC + DC", unit: "per buah", price: 10000 },
  { item: "Power supply 4 port", unit: "per unit", price: 200000 },
  { item: "Power supply 8 port", unit: "per unit", price: 250000 },
  { item: "Power supply 16 port", unit: "per unit", price: 400000 },
  { item: "Supporting device", unit: "per unit", price: 50000 },
].map((m) => ({ ...m, priceFormatted: formatRupiah(m.price) }));

// Kamera satuan tanpa DVR (data pemilik 2026-12-31). Harga per kamera, sudah termasuk pemasangan,
// kartu memori 64 GB, kabel listrik 5 meter, steker, dan terminal.
// Menambah merek atau tipe baru: tambahkan satu baris di sini setelah stats.md diperbarui.
// Tabel di /paket-cctv-wifi/, /cctv-4g-tanpa-wifi/, dan /paket-cctv/ mengikuti daftar ini.
export interface WirelessCamera {
  id: string;
  name: string;
  group: "wifi" | "4g";
  resolution: string;
  place: string;
  power: string;
  price: number;
  // Halaman tipe ini, kalau sudah ada.
  path?: string;
}

export const WIRELESS_CAMERAS: readonly WirelessCamera[] = [
  { id: "ezviz-c6n", name: "EZVIZ C6N", group: "wifi", resolution: "2MP", place: "Dalam ruangan", power: "Listrik", price: 1300000, path: "/paket-cctv-wifi/ezviz-c6n/" },
  { id: "ezviz-h8c", name: "EZVIZ H8C", group: "wifi", resolution: "2MP", place: "Luar ruangan, ada sirene", power: "Listrik", price: 1500000, path: "/paket-cctv-wifi/ezviz-h8c/" },
  { id: "jaify-m3", name: "Jaify M3", group: "4g", resolution: "3MP", place: "Dalam ruangan", power: "Listrik, ada baterai cadangan", price: 2150000, path: "/cctv-4g-tanpa-wifi/jaify-m3/" },
  { id: "jaify-s2-3g", name: "Jaify S2-3G", group: "4g", resolution: "3MP", place: "Luar ruangan", power: "Listrik", price: 2300000, path: "/cctv-4g-tanpa-wifi/jaify-s2-3g/" },
  { id: "jaify-s2-4gs", name: "Jaify S2-4GS", group: "4g", resolution: "4MP", place: "Luar ruangan", power: "Panel surya dan baterai", price: 2800000, path: "/cctv-4g-tanpa-wifi/jaify-s2-4gs/" },
];

export function getWireless(id: string): WirelessCamera {
  const camera = WIRELESS_CAMERAS.find((item) => item.id === id);
  if (!camera) throw new Error(`Kamera ${id} tidak ada di content/packages.ts`);
  return camera;
}

export function wirelessPrice(id: string, count = 1): string {
  return formatRupiah(getWireless(id).price * count);
}

export function wirelessMinPrice(group: WirelessCamera["group"]): string {
  return formatRupiah(Math.min(...WIRELESS_CAMERAS.filter((item) => item.group === group).map((item) => item.price)));
}

// Kabel LAN: dari router ke kamera WiFi kalau sinyal tidak sampai, dan kelebihan kabel paket IP camera. Sudah termasuk ongkos tarik (pemilik 2026-12-31).
export const LAN_CABLE = { pricePerMeter: 9000, priceFormatted: formatRupiah(9000) } as const;
