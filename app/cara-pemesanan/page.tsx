import { AreaCityPage } from "@/components/AreaCityPage";
import { CARA_PESAN } from "@/content/info-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.caraPemesanan);

export default function CaraPemesananPage() {
  return <AreaCityPage city={CARA_PESAN} />;
}
