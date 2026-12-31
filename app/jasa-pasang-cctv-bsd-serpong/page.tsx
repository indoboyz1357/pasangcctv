import { AreaCityPage } from "@/components/AreaCityPage";
import { BSD_SERPONG } from "@/content/area-cities-tangerang-raya";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.areaBsdSerpong);

export default function AreaBsdSerpong() {
  return <AreaCityPage city={BSD_SERPONG} />;
}
