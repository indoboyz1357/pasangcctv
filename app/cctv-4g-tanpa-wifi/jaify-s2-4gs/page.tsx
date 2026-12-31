import { AreaCityPage } from "@/components/AreaCityPage";
import { PAGES, buildMetadata } from "@/content/seo";
import { JAIFY_S2_4GS } from "@/content/wireless-products";

export const metadata = buildMetadata(PAGES.jaifyS24gs);

export default function JaifyS24gsPage() {
  return <AreaCityPage city={JAIFY_S2_4GS} />;
}
