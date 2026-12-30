import { AreaCityPage } from "@/components/AreaCityPage";
import { JAKARTA_PUSAT } from "@/content/area-cities";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.areaJakartaPusat);

export default function JasaPasangCCTVJakartaPusat() {
  return <AreaCityPage city={JAKARTA_PUSAT} />;
}
