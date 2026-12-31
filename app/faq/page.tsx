import { AreaCityPage } from "@/components/AreaCityPage";
import { FAQ } from "@/content/info-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.faq);

export default function FaqPage() {
  return <AreaCityPage city={FAQ} />;
}
