import "./App.css";
import { useEffect, useRef, useState, type JSX } from "react";
import { useNavigate } from "react-router";
import ArchiveHeader from "../../components/ArchiveHeader";
import ArchiveIcon from "../../components/ArchiveIcon";
import LazyLoadAvatar from "../../components/LazyLoadAvatar";
import { Button, Link } from "../../components/ui";
import { FormMap } from "../../components/FormRender";
import InfoModal from "../../components/InfoModal";
import { testData } from "../../data/testData";
import { siteLinks } from "../../data/siteLinks";
import { useLocalData, useToTop } from "../../hooks";
import { RESULT_DATA_KEY } from "../../utils/constant";
import { THook } from "../../utils/I18n/i18n";
import EditorHero from "./EditorHero";
import { formSections } from "./formSections";

/** 录入页按用途排列原有控件，所有选择与文字继续保存到同一个本地草稿。 */
export default function App(): JSX.Element {
  useToTop();
  const { t } = THook();
  const navigate = useNavigate();
  const { localData, setLocalData } = useLocalData<Record<string, string>>(RESULT_DATA_KEY, {});
  const [showValidation, setShowValidation] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const timerRef = useRef<number>();
  const progressRef = useRef<HTMLElement>(null);
  // 标题头像直接读取草稿，选择、刷新和返回编辑时都使用同一份数据。
  const profileAvatar = localData?.customAvatar;
  const filled = FormMap.filter(({ field }) => Boolean(localData?.[field])).length;
  const percentage = Math.round(filled / FormMap.length * 100);

  // 短暂的生成反馈沿用原流程，卸载时取消尚未执行的路由跳转。
  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const generate = (): void => {
    if (!filled) {
      setShowValidation(true);
      progressRef.current?.focus();
      return;
    }
    if (isGenerating) return;
    setIsGenerating(true);
    timerRef.current = window.setTimeout(() => navigate("/result"), 400);
  };

  const previewExample = (): void => {
    window.clearTimeout(timerRef.current);
    setLocalData(testData);
    navigate("/result");
  };

  return (
    <>
      <ArchiveHeader page="editor" onPreview={generate} />
      <div className="archive-width editor-page">
        <EditorHero onExample={previewExample} />
        <div className="editor-workspace">
          <div className="editor-form">
            <div className="editor-form__intro">
              <h2>{t("archiveEditor")}</h2>
              <span className="archive-pill archive-pill--neutral">{t("archiveOptional")}</span>
            </div>
            {formSections.map(({ id, title, description, icon, tone, groups }) => (
              <section key={id} id={id} className="editor-section" data-tone={tone} aria-labelledby={id + "-heading"}>
                <div className="editor-section__header">
                  <span className="archive-section-icon">
                    {id === "profile" && profileAvatar ? (
                      <LazyLoadAvatar className="editor-section__avatar" url={profileAvatar} useAvatar useLazyLoad={false} alt={t("customAvatar")} />
                    ) : <ArchiveIcon name={icon} />}
                  </span>
                  <div><h3 id={id + "-heading"}>{t(title)}</h3><p>{t(description)}</p></div>
                </div>
                <div className="editor-section__groups">
                  {groups.map((group) => (
                    <div className="editor-group" key={group.id} data-group={group.id}>
                      {group.title ? <h4 className="editor-group__title">{t(group.title)}</h4> : null}
                      <div className="editor-section__fields">
                        {group.fields.map((item) => (
                          <div key={item.field} className="editor-field" data-field={item.field}>
                            {item.render({
                              fieldLabel: item.name,
                              formValue: localData?.[item.field] ?? "",
                              onSave: (value: string) => {
                                setLocalData({ ...localData, [item.field]: value });
                                if (value) setShowValidation(false);
                              },
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <aside className="editor-sidebar" ref={progressRef} tabIndex={-1} aria-labelledby="progress-heading">
            <div className="editor-sidebar__card">
              <div className="editor-sidebar__heading"><h2 id="progress-heading">{t("archiveProgress")}</h2><strong>{percentage}%</strong></div>
              <progress value={filled} max={FormMap.length} aria-labelledby="progress-heading" />
              <p className="editor-sidebar__caption"><span>{filled} / {FormMap.length} {t("archiveCompleted")}</span><span><ArchiveIcon name="check" size={14} />{t("archiveLocal")}</span></p>
              <nav className="editor-index" aria-label={t("archiveNavigation")}>
                {formSections.map(({ id, title, icon, tone, groups }) => {
                  // 侧栏跟随实际渲染的字段统计，细分干员字段后仍只显示一项总进度。
                  const fields = groups.flatMap((group) => group.fields);
                  return (
                    <a key={id} href={"#" + id} data-tone={tone}>
                      <span className="archive-section-icon"><ArchiveIcon name={icon} size={16} /></span>
                      <span>{t(title)}</span>
                      <small>{fields.filter(({ field }) => Boolean(localData?.[field])).length}/{fields.length}</small>
                    </a>
                  );
                })}
              </nav>
              {showValidation ? <p className="archive-feedback" role="alert">{t("selectOrFillOne")}</p> : null}
              <Button className="editor-generate" onPress={generate} isLoading={isGenerating}>
                {t("archiveGenerate")}<ArchiveIcon name="arrow" size={18} />
              </Button>
            </div>
          </aside>
        </div>
        {/* 手机生成操作和站点链接共用固定底栏，安全区留在两行下方。 */}
        <footer className="editor-footer">
          <div className="editor-mobile-actions">
            <span>{filled}/{FormMap.length} {t("archiveCompleted")}</span>
            <Button onPress={generate} isLoading={isGenerating}>{t("archiveGenerate")}<ArchiveIcon name="arrow" size={17} /></Button>
          </div>
          <div className="editor-footer__links">
            <Link href={siteLinks.siteRepo} target="_blank">{t("siteRepo")}</Link>
            <Link href={siteLinks.siteAuthor} target="_blank">{t("siteAuthor")}</Link>
          </div>
        </footer>
      </div>
      <InfoModal />
    </>
  );
}
