import "./App.css";
import { useEffect, useRef, useState, type JSX } from "react";
import { useNavigate } from "react-router";
import ArchiveHeader from "../../components/ArchiveHeader";
import ArchiveIcon from "../../components/ArchiveIcon";
import { Button } from "../../components/ui";
import { FormMap } from "../../components/FormRender";
import InfoModal from "../../components/InfoModal";
import { testData } from "../../data/testData";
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
            {formSections.map(({ id, title, description, icon, tone, fields }) => (
              <section key={id} id={id} className="editor-section" data-tone={tone} aria-labelledby={id + "-heading"}>
                <div className="editor-section__header">
                  <span className="archive-section-icon"><ArchiveIcon name={icon} /></span>
                  <div><h3 id={id + "-heading"}>{t(title)}</h3><p>{t(description)}</p></div>
                </div>
                <div className="editor-section__fields">
                  {fields.map((item) => {
                    return (
                      <div key={item.field} className="editor-field" data-field={item.field}>
                        {item.render({ fieldLabel: item.name, formValue: localData?.[item.field] ?? "", onSave: (value: string) => {
                          setLocalData({ ...localData, [item.field]: value });
                          if (value) setShowValidation(false);
                        } })}
                      </div>
                    );
                  })}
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
                {formSections.map(({ id, title, icon, tone, fields }) => (
                  <a key={id} href={"#" + id} data-tone={tone}>
                    <span className="archive-section-icon"><ArchiveIcon name={icon} size={16} /></span>
                    <span>{t(title)}</span>
                    <small>{fields.filter(({ field }) => Boolean(localData?.[field])).length}/{fields.length}</small>
                  </a>
                ))}
              </nav>
              {showValidation ? <p className="archive-feedback" role="alert">{t("selectOrFillOne")}</p> : null}
              <Button className="editor-generate" onPress={generate} isLoading={isGenerating}>
                {t("archiveGenerate")}<ArchiveIcon name="arrow" size={18} />
              </Button>
            </div>
          </aside>
        </div>
        <div className="editor-mobile-actions">
          <span>{filled}/{FormMap.length} {t("archiveCompleted")}</span>
          <Button onPress={generate} isLoading={isGenerating}>{t("archiveGenerate")}<ArchiveIcon name="arrow" size={17} /></Button>
        </div>
      </div>
      <InfoModal />
    </>
  );
}
