import { AreaCityPage } from "@/components/AreaCityPage";
import { JAKARTA_UTARA } from "@/content/area-cities";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.areaJakartaUtara);

export default function JasaPasangCCTVJakartaUtara() {
  return <AreaCityPage city={JAKARTA_UTARA} />;
}
