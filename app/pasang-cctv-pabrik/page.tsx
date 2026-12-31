import { AreaCityPage } from "@/components/AreaCityPage";
import { PABRIK } from "@/content/place-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.pasangPabrik);

export default function PasangPabrik() {
  return <AreaCityPage city={PABRIK} />;
}
