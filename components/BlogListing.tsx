import Image from "next/image";
import Link from "next/link";
import { BlogBreadcrumbs } from "@/components/BlogBreadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { articlePath, blogPagePath, formatBlogDate, getBlogPage } from "@/content/blog";
import { SITE } from "@/content/site";

type Listing = NonNullable<ReturnType<typeof getBlogPage>>;

export function BlogListing({ listing, children }: { listing: Listing; children?: React.ReactNode }) {
  const { page, totalPages, articles } = listing;
  const title = page === 1 ? "Blog CCTV" : `Blog CCTV, halaman ${page}`;
  const path = blogPagePath(page);
  const breadcrumbs = page === 1
    ? [{ label: title, path }]
    : [{ label: "Blog CCTV", path: blogPagePath(1) }, { label: `Halaman ${page}`, path }];

  return (
    <div className="container-max px-4 pt-24 pb-16 sm:px-6 lg:px-8">
      <BlogBreadcrumbs items={breadcrumbs} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "CollectionPage", name: title,
        url: `${SITE.url}${path}`, inLanguage: "id-ID",
        ...(articles.length ? { mainEntity: {
          "@type": "ItemList",
          itemListElement: articles.map(({ title, slug }, index) => ({
            "@type": "ListItem", position: index + 1, name: title, url: `${SITE.url}${articlePath(slug)}`,
          })),
        } } : {}),
      }} />
      <h1 className="section-title">{title}</h1>
      <p className="section-subtitle mt-4">Panduan memilih kamera dan menyiapkan pemasangan untuk rumah, ruko, dan kantor.</p>
      <section className="mt-8" aria-labelledby="daftar-artikel">
        <h2 id="daftar-artikel" className="mb-4 text-2xl font-bold">Artikel terbit</h2>
        {articles.length ? (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map(({ slug, title, summary, category, date, image }) => (
              <li key={slug} className="card">
                <article>
                  <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="w-full rounded-lg" />
                  <p className="mt-3 text-sm text-text-secondary">{category} · <time dateTime={date}>{formatBlogDate(date)}</time></p>
                  <h3 className="mt-2 text-lg font-bold"><Link className="hover:underline" href={articlePath(slug)}>{title}</Link></h3>
                  <p className="mt-2 text-text-secondary">{summary}</p>
                </article>
              </li>
            ))}
          </ul>
        ) : <p className="text-text-secondary">Belum ada artikel terbit. Panduan awal di bawah bisa Anda pakai untuk menyiapkan kebutuhan CCTV.</p>}
        {totalPages > 1 && (
          <nav className="mt-6 flex flex-wrap items-center gap-4 text-sm" aria-label="Halaman artikel">
            {page > 1 && <Link href={blogPagePath(page - 1)} rel="prev" className="text-accent hover:underline">Halaman sebelumnya</Link>}
            <span aria-current="page">Halaman {page} dari {totalPages}</span>
            {page < totalPages && <Link href={blogPagePath(page + 1)} rel="next" className="text-accent hover:underline">Halaman berikutnya</Link>}
          </nav>
        )}
      </section>
      {children}
    </div>
  );
}
