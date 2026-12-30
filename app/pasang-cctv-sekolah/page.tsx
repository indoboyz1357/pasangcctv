import { AreaCityPage } from "@/components/AreaCityPage";
import { SEKOLAH } from "@/content/place-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.pasangSekolah);

export default function PasangSekolah() {
  return <AreaCityPage city={SEKOLAH} />;
}
