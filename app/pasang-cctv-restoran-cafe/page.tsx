import { AreaCityPage } from "@/components/AreaCityPage";
import { RESTORAN } from "@/content/place-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.pasangRestoran);

export default function PasangRestoran() {
  return <AreaCityPage city={RESTORAN} />;
}
