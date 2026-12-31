import { AreaCityPage } from "@/components/AreaCityPage";
import { PAMULANG } from "@/content/area-cities-tangerang-raya";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.areaPamulang);

export default function AreaPamulang() {
  return <AreaCityPage city={PAMULANG} />;
}
