import { AreaCityPage } from "@/components/AreaCityPage";
import { COLORVU } from "@/content/info-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.cctvColorvu);

export default function CctvColorvuPage() {
  return <AreaCityPage city={COLORVU} />;
}
