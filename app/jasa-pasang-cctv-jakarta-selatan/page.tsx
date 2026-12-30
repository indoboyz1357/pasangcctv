import { AreaCityPage } from "@/components/AreaCityPage";
import { JAKARTA_SELATAN } from "@/content/area-cities";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.areaJakartaSelatan);

export default function JasaPasangCCTVJakartaSelatan() {
  return <AreaCityPage city={JAKARTA_SELATAN} />;
}
