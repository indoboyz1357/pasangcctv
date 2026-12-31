import { AreaCityPage } from "@/components/AreaCityPage";
import { HARD_DISK } from "@/content/place-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.gantiHardDisk);

export default function GantiHardDisk() {
  return <AreaCityPage city={HARD_DISK} />;
}
