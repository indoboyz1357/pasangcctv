import { AreaCityPage } from "@/components/AreaCityPage";
import { PARKIRAN } from "@/content/place-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.pasangParkiran);

export default function PasangParkiran() {
  return <AreaCityPage city={PARKIRAN} />;
}
