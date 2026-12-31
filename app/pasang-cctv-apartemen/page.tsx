import { AreaCityPage } from "@/components/AreaCityPage";
import { APARTEMEN } from "@/content/place-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.pasangApartemen);

export default function PasangApartemen() {
  return <AreaCityPage city={APARTEMEN} />;
}
