import { AreaCityPage } from "@/components/AreaCityPage";
import { MASJID } from "@/content/place-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.pasangMasjid);

export default function PasangMasjid() {
  return <AreaCityPage city={MASJID} />;
}
