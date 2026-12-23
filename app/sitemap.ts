import { MetadataRoute } from "next";
import { SITE } from "@/content/site";
import { PAGES } from "@/content/seo";
import { blogSitemapEntries } from "@/content/blog";

export const dynamic = "force-static";

// Halaman utama, termasuk hub /area/, berasal dari PAGES. Artikel hanya yang terbit.
// Rute dari areaPreviewParams sengaja tidak dipakai: seluruh turunannya masih noindex.
// Tanggal ubah mengikuti data halaman atau artikel.
// Google mengabaikan changeFrequency dan priority, jadi tidak ditulis.
export default function sitemap(): MetadataRoute.Sitemap {
  return [...Object.values(PAGES), ...blogSitemapEntries()].map((page) => ({
    url: `${SITE.url}${page.path}`,
    lastModified: page.lastModified,
  }));
}
