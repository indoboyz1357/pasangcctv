import { AreaCityPage } from "@/components/AreaCityPage";
import { KABUPATEN_TANGERANG } from "@/content/area-cities-tangerang-raya";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.areaKabupatenTangerang);

export default function AreaKabupatenTangerang() {
  return <AreaCityPage city={KABUPATEN_TANGERANG} />;
}
