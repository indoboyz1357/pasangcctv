import { AreaCityPage } from "@/components/AreaCityPage";
import { TANGERANG } from "@/content/area-cities-bodetabek";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.areaTangerang);

export default function JasaPasangCCTVTangerang() {
  return <AreaCityPage city={TANGERANG} />;
}
