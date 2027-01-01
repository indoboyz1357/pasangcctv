import { AreaCityPage } from "@/components/AreaCityPage";
import { LOEWIX_IP_4MP } from "@/content/ip-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.loewixIp4mp);

export default function LoewixIp4mpPage() {
  return <AreaCityPage city={LOEWIX_IP_4MP} />;
}
