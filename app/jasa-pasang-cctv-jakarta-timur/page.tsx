import { AreaCityPage } from "@/components/AreaCityPage";
import { JAKARTA_TIMUR } from "@/content/area-cities";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.areaJakartaTimur);

export default function JasaPasangCCTVJakartaTimur() {
  return <AreaCityPage city={JAKARTA_TIMUR} />;
}
