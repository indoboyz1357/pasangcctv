import { AreaCityPage } from "@/components/AreaCityPage";
import { HILOOK } from "@/content/info-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.merekHilook);

export default function MerekHilookPage() {
  return <AreaCityPage city={HILOOK} />;
}
