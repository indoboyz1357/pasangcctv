import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/content/site";

type Breadcrumb = { label: string; path: string };

export function BlogBreadcrumbs({ items }: { items: readonly Breadcrumb[] }) {
  const entries = [{ label: "Beranda", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: entries.map(({ label, path }, index) => ({
          "@type": "ListItem", position: index + 1, name: label, item: `${SITE.url}${path}`,
        })),
      }} />
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-text-secondary">
        <ol className="flex flex-wrap gap-2">
          {entries.map(({ label, path }, index) => (
            <li key={path} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">›</span>}
              {index === entries.length - 1
                ? <span aria-current="page" className="text-white">{label}</span>
                : <Link href={path} className="hover:text-white hover:underline">{label}</Link>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
