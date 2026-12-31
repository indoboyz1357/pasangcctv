import { AreaCityPage } from "@/components/AreaCityPage";
import { PAGES, buildMetadata } from "@/content/seo";
import { EZVIZ_C6N } from "@/content/wireless-products";

export const metadata = buildMetadata(PAGES.ezvizC6n);

export default function EzvizC6nPage() {
  return <AreaCityPage city={EZVIZ_C6N} />;
}
