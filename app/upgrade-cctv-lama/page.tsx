import { AreaCityPage } from "@/components/AreaCityPage";
import { UPGRADE } from "@/content/place-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.upgradeCctv);

export default function UpgradeCctv() {
  return <AreaCityPage city={UPGRADE} />;
}
