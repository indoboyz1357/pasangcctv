import { AreaCityPage } from "@/components/AreaCityPage";
import { SALON } from "@/content/place-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.pasangSalon);

export default function PasangSalon() {
  return <AreaCityPage city={SALON} />;
}
