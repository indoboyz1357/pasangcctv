import { AreaCityPage } from "@/components/AreaCityPage";
import { CHECKLIST } from "@/content/info-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.checklistSurvei);

export default function ChecklistSurveiPage() {
  return <AreaCityPage city={CHECKLIST} />;
}
