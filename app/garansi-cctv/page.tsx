import { AreaCityPage } from "@/components/AreaCityPage";
import { GARANSI } from "@/content/info-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.garansiCctv);

export default function GaransiCctvPage() {
  return <AreaCityPage city={GARANSI} />;
}
