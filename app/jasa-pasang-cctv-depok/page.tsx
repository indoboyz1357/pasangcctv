import { AreaCityPage } from "@/components/AreaCityPage";
import { DEPOK } from "@/content/area-cities-bodetabek";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.areaDepok);

export default function JasaPasangCCTVDepok() {
  return <AreaCityPage city={DEPOK} />;
}
