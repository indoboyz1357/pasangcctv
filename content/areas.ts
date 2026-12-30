type District = { name: string; slug: string };
export type AreaSlug = "jakarta" | "bogor" | "depok" | "tangerang" | "bekasi";
type Area = {
  name: string;
  slug: AreaSlug;
  description: string;
  preview?: { name: string; districts: readonly District[]; guideSlugs: readonly string[] };
};

// Nama wilayah berasal dari cakupan yang sudah tercantum di /area/.
// Hanya wilayah dengan preview yang memiliki rute tambahan pada tahap ini.
export const AREAS: readonly Area[] = [
  { name: "Jakarta", slug: "jakarta", description: "Lihat rincian cakupan wilayah Jakarta pada daftar layanan di bawah." },
  { name: "Bogor", slug: "bogor", description: "Lihat rincian Kota Bogor dan Kabupaten Bogor pada daftar layanan di bawah." },
  { name: "Depok", slug: "depok", description: "Lihat daftar cakupan Kota Depok pada bagian Depok dan Bogor di bawah." },
  { name: "Tangerang", slug: "tangerang", description: "Lihat rincian Kota Tangerang, Tangerang Selatan, dan Kabupaten Tangerang di bawah." },
  {
    name: "Bekasi",
    slug: "bekasi",
    description: "Lihat rincian Kota Bekasi dan Kabupaten Bekasi pada daftar layanan di bawah.",
    preview: {
      name: "Kota Bekasi",
      guideSlugs: ["perbedaan-cctv-2mp-dan-5mp"],
      districts: [
        { name: "Bekasi Barat", slug: "bekasi-barat" },
        { name: "Bekasi Timur", slug: "bekasi-timur" },
      ],
    },
  },
];

export function areaPath(city: string, district?: string) {
  return `/area/${city}/${district ? `${district}/` : ""}`;
}

export function areaPreviewParams() {
  return AREAS.flatMap(({ slug, preview }) => preview
    ? [{ segments: [slug] }, ...preview.districts.map((district) => ({ segments: [slug, district.slug] }))]
    : []);
}

export function resolveAreaPreview(segments: readonly string[]) {
  if (segments.length < 1 || segments.length > 2) return null;
  const city = AREAS.find(({ slug }) => slug === segments[0]);
  if (!city?.preview) return null;
  const district = segments.length === 2 ? city.preview.districts.find(({ slug }) => slug === segments[1]) : undefined;
  if (segments.length === 2 && !district) return null;
  return { city, preview: city.preview, district };
}
