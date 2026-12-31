import { AreaCityPage } from "@/components/AreaCityPage";
import { HOTEL } from "@/content/place-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.pasangHotel);

export default function PasangHotel() {
  return <AreaCityPage city={HOTEL} />;
}
