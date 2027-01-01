import { Fragment } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { ContentFigure } from "@/components/ContentFigure";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { PackageSeriesCard } from "@/components/PackageSeriesCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WirelessNote } from "@/components/WirelessNote";
import { WirelessTable } from "@/components/WirelessTable";
import type { AreaBlock, AreaCity } from "@/content/area-cities";
import { SERIES, getPackage, getSeries, getWireless } from "@/content/packages";
import { PAGES } from "@/content/seo";
import { SITE } from "@/content/site";

const linkStyle = "text-accent hover:underline";
const headingStyle = "mb-4 text-2xl font-extrabold text-white";
const copyStyle = "space-y-4 text-text-secondary leading-relaxed";

// Teks konten boleh memuat tautan internal dengan bentuk [[/alamat/|teks tautan]].
function withLinks(text: string): ReactNode {
  return text.split(/(\[\[[^\]]+\]\])/).map((part, index) => {
    const match = part.match(/^\[\[([^|]+)\|([^\]]+)\]\]$/);
    return match
      ? <Link key={index} href={match[1]} className={linkStyle}>{match[2]}</Link>
      : <Fragment key={index}>{part}</Fragment>;
  });
}

function PriceTable({ counts, city }: { counts: readonly number[]; city: string }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-[520px] text-left text-sm">
        <caption className="sr-only">Harga paket CCTV terpasang per seri kamera, {city}</caption>
        <thead className="bg-surface text-white">
          <tr>
            <th scope="col" className="px-3 py-3 sm:px-4">Seri</th>
            {counts.map((count) => <th key={count} scope="col" className="px-3 py-3 sm:px-4">{count} kamera</th>)}
            <th scope="col" className="px-3 py-3 sm:px-4">Garansi unit</th>
          </tr>
        </thead>
        <tbody className="text-text-secondary">
          {SERIES.map((series) => (
            <tr key={series.id} className="border-t border-border">
              <th scope="row" className="px-3 py-3 sm:px-4 font-medium">{series.title}</th>
              {counts.map((count) => <td key={count} className="px-3 py-3 sm:px-4 whitespace-nowrap text-white">{getPackage(series.id, count).priceFormatted}</td>)}
              <td className="px-3 py-3 sm:px-4 whitespace-nowrap">{series.warranty}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Block({ block, city }: { block: AreaBlock; city: string }) {
  if (typeof block === "string") return <p>{withLinks(block)}</p>;
  switch (block.type) {
    case "h3":
      return <h3 className="pt-2 text-lg font-bold text-white">{block.text}</h3>;
    case "list":
      return <ul className="list-disc space-y-2 pl-5">{block.items.map((item) => <li key={item}>{withLinks(item)}</li>)}</ul>;
    case "steps":
      return <ol className="list-decimal space-y-2 pl-5">{block.items.map((item) => <li key={item}>{withLinks(item)}</li>)}</ol>;
    case "prices":
      return <PriceTable counts={block.counts} city={city} />;
    case "products":
      return <WirelessTable group={block.group} ids={block.ids} counts={block.counts} caption={`Harga kamera satuan terpasang, ${city}`} />;
    case "series": {
      const series = getSeries(block.id);
      return series ? <PackageSeriesCard series={series} /> : null;
    }
    case "figure":
      return <ContentFigure src={`/images/${block.file}`} alt={block.alt} width={block.width} height={block.height} caption={block.caption} />;
  }
}

// Kerangka halaman kota. Isi dan urutan bagian ditentukan di content/area-cities.ts,
// supaya tiap kota punya bahasan sendiri.
export function AreaCityPage({ city }: { city: AreaCity }) {
  const page = PAGES[city.pageKey];
  const pageUrl = `${SITE.url}${page.path}`;
  const breadcrumbs = [
    { name: "Beranda", path: "/" },
    ...(city.place ? [] : [{ name: "Area layanan", path: PAGES.area.path }]),
    ...(city.place?.parent ? [city.place.parent] : []),
    { name: city.name, path: page.path },
  ];
  const product = city.place?.productId ? getWireless(city.place.productId) : undefined;
  const series = city.place?.seriesId ? getSeries(city.place.seriesId) : undefined;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      product
        ? {
          "@type": "Product",
          "@id": `${pageUrl}#produk`,
          name: `${product.name} ${product.resolution} terpasang`,
          description: page.description,
          brand: { "@type": "Brand", name: product.name.split(" ")[0] },
          offers: {
            "@type": "Offer",
            url: pageUrl,
            price: product.price,
            priceCurrency: "IDR",
            seller: { "@id": `${SITE.url}/#localbusiness` },
          },
        }
        : series
        ? {
          "@type": "Product",
          "@id": `${pageUrl}#produk`,
          name: `Paket CCTV ${series.title}`,
          description: page.description,
          brand: { "@type": "Brand", name: series.brand },
          offers: {
            "@type": "AggregateOffer",
            url: pageUrl,
            lowPrice: Math.min(...series.packages.map((item) => item.price)),
            highPrice: Math.max(...series.packages.map((item) => item.price)),
            offerCount: series.packages.length,
            priceCurrency: "IDR",
            seller: { "@id": `${SITE.url}/#localbusiness` },
          },
        }
        : city.place?.info
        ? {
          "@type": "WebPage",
          "@id": `${pageUrl}#halaman`,
          name: page.title,
          description: page.description,
          url: pageUrl,
          inLanguage: "id-ID",
          publisher: { "@id": `${SITE.url}/#localbusiness` },
        }
        : {
          "@type": "Service",
          "@id": `${pageUrl}#layanan`,
          name: city.place?.service ?? `Jasa Pasang CCTV ${city.name}`,
          serviceType: "Pemasangan CCTV",
          description: page.description,
          url: pageUrl,
          areaServed: city.areaServed.map((name) => ({ "@type": "AdministrativeArea", name })),
          provider: { "@id": `${SITE.url}/#localbusiness` },
        },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map(({ name, path }, index) => ({
          "@type": "ListItem", position: index + 1, name, item: `${SITE.url}${path}`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: city.faq.map(({ question, answer }) => ({
          "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <div className="h-16" aria-hidden="true" />
      <nav aria-label="Breadcrumb" className="container-max px-4 sm:px-6 lg:px-8 py-4 text-sm text-text-secondary">
        <ol className="flex flex-wrap items-center gap-2">
          {breadcrumbs.map(({ name, path }, index) => (
            <li key={path} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">›</span>}
              {path === page.path ? <span aria-current="page" className="font-semibold text-white">{name}</span> : <Link href={path} className="hover:text-white">{name}</Link>}
            </li>
          ))}
        </ol>
      </nav>

      <article className="container-max max-w-3xl px-4 sm:px-6 lg:px-8 pb-16">
        <header className="pt-8 pb-10">
          <div className="label-tag">{city.name}</div>
          <h1 className="section-title">{city.place ? `${city.place.heading}:` : `Jasa Pasang CCTV ${city.name},`} <span className="text-accent">{city.headingAccent}</span></h1>
          <div className={`mt-5 ${copyStyle}`}>
            {city.intro.map((text) => <p key={text}>{withLinks(text)}</p>)}
          </div>
        </header>

        <div className="space-y-12">
          {city.sections.map(({ id, title, blocks }) => (
            <section key={id} id={id}>
              <h2 className={headingStyle}>{title}</h2>
              <div className={copyStyle}>
                {blocks.map((block, index) => <Block key={index} block={block} city={city.name} />)}
                {id.startsWith("tidak-perlu") && blocks.some((block) => typeof block === "string" && /kamera wifi/i.test(block)) && <WirelessNote className="" />}
              </div>
            </section>
          ))}

          <section aria-labelledby="faq-halaman">
            <h2 id="faq-halaman" className={headingStyle}>{city.faqTitle}</h2>
            <FaqAccordion items={city.faq} />
          </section>

          <section className="card" aria-labelledby="ajakan">
            <h2 id="ajakan" className={headingStyle}>{city.closing.title}</h2>
            <p className={copyStyle}>{city.closing.text}</p>
            <WhatsAppButton id={`${city.id}-cta-whatsapp-btn`} message={city.place?.whatsapp ?? `Halo, saya di ${city.name} dan ingin minta survei pasang CCTV.`} className="btn-primary mt-5">Tanya via WhatsApp</WhatsAppButton>
          </section>
        </div>
      </article>
    </>
  );
}
