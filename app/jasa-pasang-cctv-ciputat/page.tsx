import { AreaCityPage } from "@/components/AreaCityPage";
import { CIPUTAT } from "@/content/area-cities-tangerang-raya";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.areaCiputat);

export default function AreaCiputat() {
  return <AreaCityPage city={CIPUTAT} />;
}
