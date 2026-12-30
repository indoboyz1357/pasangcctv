import { AreaCityPage } from "@/components/AreaCityPage";
import { TANGERANG_SELATAN } from "@/content/area-cities-bodetabek";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.areaTangerangSelatan);

export default function JasaPasangCCTVTangerangSelatan() {
  return <AreaCityPage city={TANGERANG_SELATAN} />;
}
