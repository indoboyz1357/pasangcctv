import { AreaCityPage } from "@/components/AreaCityPage";
import { LOEWIX } from "@/content/info-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.merekLoewix);

export default function MerekLoewixPage() {
  return <AreaCityPage city={LOEWIX} />;
}
