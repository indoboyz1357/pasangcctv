import { AreaCityPage } from "@/components/AreaCityPage";
import { CCTV_4G } from "@/content/wireless-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.cctv4g);

export default function Cctv4gPage() {
  return <AreaCityPage city={CCTV_4G} />;
}
