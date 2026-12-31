import { AreaCityPage } from "@/components/AreaCityPage";
import { HIKVISION } from "@/content/info-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.merekHikvision);

export default function MerekHikvisionPage() {
  return <AreaCityPage city={HIKVISION} />;
}
