import { AreaCityPage } from "@/components/AreaCityPage";
import { KOS } from "@/content/place-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.pasangKos);

export default function PasangKos() {
  return <AreaCityPage city={KOS} />;
}
