import { AreaCityPage } from "@/components/AreaCityPage";
import { PRIVASI } from "@/content/info-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.kebijakanPrivasi);

export default function KebijakanPrivasiPage() {
  return <AreaCityPage city={PRIVASI} />;
}
