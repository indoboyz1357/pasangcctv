import { AreaCityPage } from "@/components/AreaCityPage";
import { TENAGA_SURYA } from "@/content/wireless-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.cctvTenagaSurya);

export default function CctvTenagaSuryaPage() {
  return <AreaCityPage city={TENAGA_SURYA} />;
}
