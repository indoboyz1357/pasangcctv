import { AreaCityPage } from "@/components/AreaCityPage";
import { PAGES, buildMetadata } from "@/content/seo";
import { JAIFY_S2_3G } from "@/content/wireless-products";

export const metadata = buildMetadata(PAGES.jaifyS23g);

export default function JaifyS23gPage() {
  return <AreaCityPage city={JAIFY_S2_3G} />;
}
