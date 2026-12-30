import { AreaCityPage } from "@/components/AreaCityPage";
import { BEKASI } from "@/content/area-cities-bodetabek";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.areaBekasi);

export default function JasaPasangCCTVBekasi() {
  return <AreaCityPage city={BEKASI} />;
}
