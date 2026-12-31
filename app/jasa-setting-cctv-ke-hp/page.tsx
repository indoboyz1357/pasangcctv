import { AreaCityPage } from "@/components/AreaCityPage";
import { SETTING_HP } from "@/content/place-pages";
import { PAGES, buildMetadata } from "@/content/seo";

export const metadata = buildMetadata(PAGES.settingHp);

export default function SettingHp() {
  return <AreaCityPage city={SETTING_HP} />;
}
