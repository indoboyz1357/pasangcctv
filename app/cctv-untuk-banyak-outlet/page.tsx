import { AreaCityPage } from "@/components/AreaCityPage";
import { BANYAK_OUTLET } from "@/content/wireless-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.cctvBanyakOutlet);

export default function CctvBanyakOutletPage() {
  return <AreaCityPage city={BANYAK_OUTLET} />;
}
