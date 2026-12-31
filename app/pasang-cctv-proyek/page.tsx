import { AreaCityPage } from "@/components/AreaCityPage";
import { PROYEK } from "@/content/place-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.pasangProyek);

export default function PasangProyek() {
  return <AreaCityPage city={PROYEK} />;
}
