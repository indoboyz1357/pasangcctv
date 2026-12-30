import { AreaCityPage } from "@/components/AreaCityPage";
import { PERUMAHAN } from "@/content/place-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.pasangPerumahan);

export default function PasangPerumahan() {
  return <AreaCityPage city={PERUMAHAN} />;
}
