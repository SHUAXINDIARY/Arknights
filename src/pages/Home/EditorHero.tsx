import type { JSX } from "react";
import ArchiveIcon from "../../components/ArchiveIcon";
import { Button } from "../../components/ui";
import { THook } from "../../utils/I18n/i18n";
import eventCover from "../../assets/archive-new-year-2027.jpg";

/** 首页以 PRTS「跨年纪念2027」公告封面为背景，示例入口沿用原有加载流程。 */
export default function EditorHero({ onExample }: { onExample: () => void }): JSX.Element {
  const { t } = THook();
  return (
    <section className="editor-hero" aria-labelledby="editor-title">
      <img className="editor-hero__cover" src={eventCover} alt="" width="1560" height="500" fetchPriority="high" />
      <div className="editor-hero__copy">
        <h1 id="editor-title">{t("archiveHeroTitle")}</h1>
        <p className="editor-hero__description">{t("archiveHeroDescription")}</p>
        <Button variant="bordered" onPress={onExample}><ArchiveIcon name="image" size={17} />{t("previewExample")}<ArchiveIcon name="arrow" size={16} /></Button>
      </div>
    </section>
  );
}
