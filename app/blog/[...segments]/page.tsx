import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/BlogArticle";
import { BlogListing } from "@/components/BlogListing";
import { articlePath, blogPagePath, blogStaticParams, resolveBlogRoute } from "@/content/blog";
import { buildMetadata, PAGES } from "@/content/seo";
import { SITE } from "@/content/site";

export const dynamicParams = false;

type Props = { params: Promise<{ segments: string[] }> };

export function generateStaticParams() {
  return blogStaticParams();
}

async function resolvePage(params: Props["params"]) {
  const { segments } = await params;
  const route = resolveBlogRoute(segments);
  if (!route) notFound();
  return route;
}

export async function generateMetadata({ params }: Props) {
  const route = await resolvePage(params);
  if (route.kind === "listing") {
    const { page } = route.listing;
    return buildMetadata({ ...PAGES.blog, path: blogPagePath(page),
      title: `Blog CCTV, Halaman ${page} | ${SITE.name}`,
      description: `Halaman ${page} Blog CCTV PasangCCTV. Temukan artikel panduan memilih kamera, membandingkan paket, dan menyiapkan pemasangan.` });
  }
  const { article } = route;
  const published = article.status === "published";
  const metadata = buildMetadata({ ...PAGES.blog,
    path: articlePath(article.slug),
    title: `${published ? "" : "Draf: "}${article.title} | ${SITE.name}`,
    description: article.summary,
    ...(published ? { lastModified: article.updatedAt ?? article.date, ogImage: article.ogImage, ogAlt: article.image.alt } : {}),
  });
  return published ? metadata : { ...metadata, robots: { index: false } };
}

export default async function BlogDetail({ params }: Props) {
  const route = await resolvePage(params);
  return route.kind === "listing" ? <BlogListing listing={route.listing} /> : <BlogArticle article={route.article} />;
}
