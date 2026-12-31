import { AreaCityPage } from "@/components/AreaCityPage";
import { BINTARO } from "@/content/area-cities-tangerang-raya";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.areaBintaro);

export default function AreaBintaro() {
  return <AreaCityPage city={BINTARO} />;
}
