import { AreaCityPage } from "@/components/AreaCityPage";
import { JAKARTA_BARAT } from "@/content/area-cities";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.areaJakartaBarat);

export default function JasaPasangCCTVJakartaBarat() {
  return <AreaCityPage city={JAKARTA_BARAT} />;
}
