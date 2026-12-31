import "./Result.css";
import { useState, type JSX } from "react";
import ArchiveHeader from "../../components/ArchiveHeader";
import ArchiveIcon from "../../components/ArchiveIcon";
import LazyLoadAvatar from "../../components/LazyLoadAvatar";
import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "../../components/ui";
import { useToTop } from "../../hooks";
import { FieldNameMapForI18n } from "../../utils/constant";
import i18n from "../../utils/I18n/i18n";
import { getResultCards, type ArchiveImageCard } from "./resultCards";
import ResultGallery from "./ResultGallery";
import ResultToast from "./ResultToast";
import { useResult } from "./useResult";

/** 档案内容按当前宽度导出，页面操作与图片预览放在截图区域外。 */
export default function ShowResult(): JSX.Element {
  useToTop();
  const result = useResult();
  const { data, ref, isSaving, handleSave, goto, t } = result;
  // 三组图片共用一个预览弹窗，关闭时清除当前条目。
  const [preview, setPreview] = useState<ArchiveImageCard | null>(null);
  const cards = getResultCards(result, i18n.language);
  const labels = FieldNameMapForI18n();
  const avatar = data.customAvatar || data.main;
  const notes = (["favoriteMode", "favoriteEP", "hopeMember"] as const).filter((field) => data[field]);
  const hasArchive = Boolean(avatar || data.name || notes.length || cards.operators.length || cards.memories.length || cards.collection.length);
  // 两处复用同一组操作，断点只显示一处，让键盘顺序与页面位置一致。
  const actions = (
    <>
      <Button variant="light" color="default" onPress={() => goto("/")}><ArchiveIcon name="pencil" size={18} />{t("edit")}</Button>
      <Button isLoading={isSaving} onPress={handleSave}><ArchiveIcon name="download" size={18} />{isSaving ? t("saving...") : t("export_result")}</Button>
    </>
  );

  return (
    <>
      <ArchiveHeader page="result" />
      <div className="archive-width result-page">
        <div className="result-toolbar result-toolbar--top">{actions}</div>
        <div ref={ref} className="result-sheet">
          <header className="result-profile">
            <div className="result-profile__identity">
              {avatar ? <LazyLoadAvatar url={avatar} useAvatar useLazyLoad={false} className="result-profile__avatar" /> : null}
              <h1>{data.name || t("resultArchive")}</h1>
            </div>
            {notes.length ? <dl className="result-profile__notes">{notes.map((field) => (
              <div key={field}><dt>{labels[field]}</dt><dd>{data[field]}</dd></div>
            ))}</dl> : null}
          </header>
          {hasArchive ? (
            <>
              <ResultGallery title={t("resultOperators")} tone="purple" layout="operators" cards={cards.operators} onPreview={setPreview} />
              <ResultGallery title={t("resultMemories")} tone="mint" layout="memories" cards={cards.memories} onPreview={setPreview} />
              <ResultGallery title={t("resultCollection")} tone="pink" layout="collection" cards={cards.collection} onPreview={setPreview} />
            </>
          ) : <p className="result-empty">{t("archiveEmpty")}</p>}
        </div>
        <div className="result-toolbar result-toolbar--bottom">{actions}</div>
      </div>
      <Modal isOpen={Boolean(preview)} onOpenChange={(open) => { if (!open) setPreview(null); }}>
        {preview ? <ModalContent aria-labelledby="result-preview-title" className="result-preview">
          {(close) => <>
            <ModalHeader><h2 id="result-preview-title" className="archive-dialog-title">{preview.name}</h2>{preview.name !== preview.label ? <p className="result-preview__label">{preview.label}</p> : null}</ModalHeader>
            <ModalBody className="result-preview__body"><LazyLoadAvatar url={preview.src} useAvatar={false} useLazyLoad={false} alt={preview.name} /></ModalBody>
            <ModalFooter><Button variant="bordered" color="default" onPress={close}>{t("close")}</Button></ModalFooter>
          </>}
        </ModalContent> : null}
      </Modal>
      <ResultToast result={result} />
    </>
  );
}
