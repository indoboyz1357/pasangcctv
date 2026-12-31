import { AreaCityPage } from "@/components/AreaCityPage";
import { PAGES, buildMetadata } from "@/content/seo";
import { JAIFY_M3 } from "@/content/wireless-products";

export const metadata = buildMetadata(PAGES.jaifyM3);

export default function JaifyM3Page() {
  return <AreaCityPage city={JAIFY_M3} />;
}
