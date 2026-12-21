import Link from "next/link";
import { BlogBreadcrumbs } from "@/components/BlogBreadcrumbs";
import { ContentFigure } from "@/components/ContentFigure";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { articlePath, formatBlogDate, relatedArticles } from "@/content/blog";
import type { BlogArticle as Article } from "@/content/blog";
import { PAGES } from "@/content/seo";
import { SITE } from "@/content/site";

const linkStyle = "text-accent hover:underline";

export function BlogArticle({ article }: { article: Article }) {
  const path = articlePath(article.slug);
  const related = relatedArticles(article);
  const breadcrumbLabel = article.status === "published" ? article.breadcrumbLabel ?? article.title : article.title;
  const area = article.status === "published" && article.relatedArea
    ? article.relatedArea : { href: PAGES.area.path, label: "cek wilayah layanan" };

  return (
    <div className="mx-auto max-w-3xl px-4 pt-24 pb-16 sm:px-6">
      <BlogBreadcrumbs items={[{ label: "Blog CCTV", path: PAGES.blog.path }, { label: breadcrumbLabel, path }]} />
      <article>
        <header>
          <div className="label-tag">{article.status === "draft" ? "Draf" : article.category}</div>
          <h1 className="section-title">{article.title}</h1>
          <p className="section-subtitle mt-4">{article.summary}</p>
          {article.status === "published" && (
            <p className="mt-3 text-sm text-text-secondary">
              Tim PasangCCTV · <time dateTime={article.date}>{formatBlogDate(article.date)}</time>
              {article.updatedAt && <> · Diperbarui <time dateTime={article.updatedAt}>{formatBlogDate(article.updatedAt)}</time></>}
            </p>
          )}
        </header>
        {article.status === "published" && (
          <>
            <JsonLd data={{
              "@context": "https://schema.org", "@type": "Article", headline: article.title,
              description: article.summary, articleSection: article.category, inLanguage: "id-ID",
              mainEntityOfPage: `${SITE.url}${path}`, datePublished: article.date,
              dateModified: article.updatedAt ?? article.date, image: `${SITE.url}${article.image.src}`,
              author: { "@type": "Organization", name: "Tim PasangCCTV", "@id": `${SITE.url}/#localbusiness` },
            }} />
            <ContentFigure {...article.image} className="mt-6" />
            <nav aria-label="Daftar isi" className="card mt-8">
              <p className="font-bold">Daftar isi</p>
              <ul className="mt-3 space-y-2">
                {article.sections.map(({ id, title }) => <li key={id}><a href={`#${id}`} className={linkStyle}>{title}</a></li>)}
              </ul>
            </nav>
            {article.sections.map(({ id, title, paragraphs, image, links }) => (
              <section key={id} id={id} className="mt-8 scroll-mt-24">
                <h2 className="text-2xl font-bold">{title}</h2>
                {paragraphs.map((text, index) => <p key={index} className="mt-3 leading-relaxed text-text-secondary">{text}</p>)}
                {image && <ContentFigure {...image} className="mt-5" />}
                {links?.length ? (
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                    {links.map(({ href, label }) => <li key={href}><Link href={href} className={linkStyle}>{label}</Link></li>)}
                  </ul>
                ) : null}
              </section>
            ))}
            {article.faq.length > 0 && (
              <section className="mt-8" aria-labelledby="faq-blog">
                <h2 id="faq-blog" className="mb-4 text-2xl font-bold">Pertanyaan umum</h2>
                <FaqAccordion items={article.faq} />
                <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage",
                  mainEntity: article.faq.map(({ question, answer }) => ({
                    "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
                  })),
                }} />
              </section>
            )}
            {article.sources.length > 0 && (
              <section className="mt-8" aria-labelledby="sumber-blog">
                <h2 id="sumber-blog" className="text-2xl font-bold">Sumber</h2>
                <ul className="mt-3 space-y-2">
                  {article.sources.map(({ href, label }) => <li key={href}><a href={href} rel="noopener noreferrer" className={linkStyle}>{label}</a></li>)}
                </ul>
              </section>
            )}
          </>
        )}
        <section className="card mt-8" aria-labelledby="baca-juga">
          <h2 id="baca-juga" className="text-2xl font-bold">Baca juga</h2>
          {related.length ? (
            <ul className="mt-3 space-y-2">
              {related.map(({ slug, title }) => <li key={slug}><Link href={articlePath(slug)} className={linkStyle}>{title}</Link></li>)}
            </ul>
          ) : <p className="mt-3 text-text-secondary">Belum ada artikel terkait.</p>}
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <li><Link href={PAGES.paket.path} className={linkStyle}>Bandingkan paket CCTV</Link></li>
            <li><Link href={PAGES.hargaPasang.path} className={linkStyle}>Lihat rincian biaya pemasangan</Link></li>
            <li><Link href={area.href} className={linkStyle}>{area.label}</Link></li>
          </ul>
        </section>
      </article>
    </div>
  );
}
