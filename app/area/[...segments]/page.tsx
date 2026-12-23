import Link from "next/link";
import { notFound } from "next/navigation";
import { AreaAround } from "@/components/AreaAround";
import { JsonLd } from "@/components/JsonLd";
import { articlePath, publishedArticles } from "@/content/blog";
import { areaPath, areaPreviewParams, resolveAreaPreview } from "@/content/areas";
import { buildMetadata, PAGES } from "@/content/seo";
import { SITE } from "@/content/site";

export const dynamicParams = false;

type Props = { params: Promise<{ segments: string[] }> };

export function generateStaticParams() {
  return areaPreviewParams();
}

async function getPreview(params: Props["params"]) {
  const { segments } = await params;
  const route = resolveAreaPreview(segments);
  if (!route) notFound();
  return route;
}

export async function generateMetadata({ params }: Props) {
  const { city, preview, district } = await getPreview(params);
  const name = district?.name ?? preview.name;
  return {
    ...buildMetadata({
      ...PAGES.area,
      path: areaPath(city.slug, district?.slug),
      title: `Area Layanan ${name} | ${SITE.name}`,
      description: district
        ? `Pratinjau direktori area layanan ${name}, Kota Bekasi. Lihat cakupan umum pemasangan CCTV di halaman Area Layanan.`
        : `Pratinjau direktori area layanan ${name}, dengan tautan ke Bekasi Barat dan Bekasi Timur. Lihat cakupan pemasangan CCTV di Jabodetabek.`,
    }),
    robots: { index: false },
  };
}

const linkStyle = "text-accent hover:underline";

export default async function AreaPreviewPage({ params }: Props) {
  const { city, preview, district } = await getPreview(params);
  const cityPath = areaPath(city.slug);
  const name = district?.name ?? preview.name;
  const guides = publishedArticles().filter(({ slug }) => preview.guideSlugs.includes(slug));
  const nearby = preview.districts.filter(({ slug }) => slug !== district?.slug)
    .map(({ name, slug }) => ({ name, href: areaPath(city.slug, slug) }));
  const breadcrumbs = [
    { label: "Beranda", path: PAGES.home.path },
    { label: "Area Layanan", path: PAGES.area.path },
    { label: preview.name, path: cityPath },
    ...(district ? [{ label: district.name, path: areaPath(city.slug, district.slug) }] : []),
  ];

  return (
    <article className="mx-auto max-w-3xl px-4 pt-24 pb-16 sm:px-6">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map(({ label, path }, index) => ({
          "@type": "ListItem", position: index + 1, name: label, item: `${SITE.url}${path}`,
        })),
      }} />
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-text-secondary">
        <ol className="flex flex-wrap items-center gap-2">
          {breadcrumbs.map(({ label, path }, index) => (
            <li key={path} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">›</span>}
              {index === breadcrumbs.length - 1
                ? <span aria-current="page" className="text-white">{label}</span>
                : <Link href={path} className="hover:underline">{label}</Link>}
            </li>
          ))}
        </ol>
      </nav>
      <div className="label-tag">Pratinjau direktori</div>
      <h1 className="section-title">Area Layanan {name}</h1>
      {district ? (
        <div className="mt-6 space-y-4 leading-relaxed text-text-secondary">
          <p>{district.name} tercantum dalam cakupan layanan Kota Bekasi. Halaman ini masih berupa pratinjau, dan rincian pemasangan setempat belum ditampilkan.</p>
          <p>Lihat <Link href={cityPath} className={linkStyle}>direktori area Kota Bekasi</Link> atau kembali ke <Link href={PAGES.area.path} className={linkStyle}>cakupan layanan Jabodetabek</Link>.</p>
        </div>
      ) : (
        <>
          <p className="mt-6 leading-relaxed text-text-secondary">Pratinjau ini mencakup sebagian kecamatan di Kota Bekasi, bukan daftar lengkap kota atau Kabupaten Bekasi.</p>
          <section className="card mt-6" aria-labelledby="kecamatan-pilot">
            <h2 id="kecamatan-pilot" className="text-xl font-bold">Pratinjau kecamatan</h2>
            <ul className="mt-3 space-y-2">
              {preview.districts.map(({ name, slug }) => (
                <li key={slug}><Link href={areaPath(city.slug, slug)} className={linkStyle}>{name}</Link></li>
              ))}
            </ul>
          </section>
          <p className="mt-6 text-text-secondary">Untuk cakupan yang sudah tersedia, buka <Link href={PAGES.area.path} className={linkStyle}>cakupan layanan Jabodetabek</Link>.</p>
        </>
      )}
      {district && <AreaAround areas={nearby} />}
      <section className="card mt-6" aria-labelledby="panduan-area">
        <h2 id="panduan-area" className="text-xl font-bold">Paket, biaya, dan panduan</h2>
        <p className="mt-2 text-sm text-text-secondary">Informasi ini berlaku untuk layanan umum, bukan penawaran khusus kecamatan.</p>
        <ul className="mt-3 space-y-2">
          <li><Link href={PAGES.paket.path} className={linkStyle}>Bandingkan paket CCTV per seri</Link></li>
          <li><Link href={PAGES.hargaPasang.path} className={linkStyle}>Lihat rincian biaya pasang CCTV</Link></li>
          {guides.map(({ slug, title }) => (
            <li key={slug}><Link href={articlePath(slug)} className={linkStyle}>{title}</Link></li>
          ))}
        </ul>
      </section>
    </article>
  );
}
