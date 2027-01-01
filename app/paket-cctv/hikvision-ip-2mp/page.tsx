import { AreaCityPage } from "@/components/AreaCityPage";
import { HIKVISION_IP_2MP } from "@/content/ip-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.hikvisionIp2mp);

export default function HikvisionIp2mpPage() {
  return <AreaCityPage city={HIKVISION_IP_2MP} />;
}
