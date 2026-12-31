import { AreaCityPage } from "@/components/AreaCityPage";
import { PAKET_WIFI } from "@/content/wireless-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.paketCctvWifi);

export default function PaketCctvWifiPage() {
  return <AreaCityPage city={PAKET_WIFI} />;
}
