import { AreaCityPage } from "@/components/AreaCityPage";
import { PAGES, buildMetadata } from "@/content/seo";
import { EZVIZ_H8C } from "@/content/wireless-products";

export const metadata = buildMetadata(PAGES.ezvizH8c);

export default function EzvizH8cPage() {
  return <AreaCityPage city={EZVIZ_H8C} />;
}
