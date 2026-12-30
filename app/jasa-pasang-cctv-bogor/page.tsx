import { AreaCityPage } from "@/components/AreaCityPage";
import { BOGOR } from "@/content/area-cities-bodetabek";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.areaBogor);

export default function JasaPasangCCTVBogor() {
  return <AreaCityPage city={BOGOR} />;
}
