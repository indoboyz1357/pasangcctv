import { AreaCityPage } from "@/components/AreaCityPage";
import { TOKO } from "@/content/place-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.pasangToko);

export default function PasangToko() {
  return <AreaCityPage city={TOKO} />;
}
