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

/** One responsive document is captured at its current width. Controls and overlays stay outside it. */
export default function ShowResult(): JSX.Element {
  useToTop();
  const result = useResult();
  const { data, ref, isSaving, handleSave, goto, t } = result;
  const [preview, setPreview] = useState<ArchiveImageCard | null>(null);
  const cards = getResultCards(result, i18n.language);
  const labels = FieldNameMapForI18n();
  const avatar = data.customAvatar || data.main;
  const notes = (["favoriteMode", "favoriteEP", "hopeMember"] as const).filter((field) => data[field]);
  const hasCards = Boolean(cards.operators.length || cards.memories.length || cards.collection.length);
  const hasArchive = Boolean(avatar || data.name || hasCards || notes.length);

  return (
    <>
      <ArchiveHeader page="result" />
      <div className="archive-width result-page">
        <div className="result-toolbar">
          <h1>{t("archiveOverview")}</h1>
          <div className="result-toolbar__actions">
            <Button variant="bordered" color="default" onPress={() => goto("/")}><ArchiveIcon name="pencil" size={18} />{t("edit")}</Button>
            <Button isLoading={isSaving} onPress={handleSave}><ArchiveIcon name="download" size={18} />{isSaving ? t("saving...") : t("export_result")}</Button>
          </div>
        </div>
        <div ref={ref} className="result-sheet">
          <header className="result-profile">
            <div className="result-profile__identity">
              {avatar ? <LazyLoadAvatar url={avatar} useAvatar useLazyLoad={false} className="result-profile__avatar" /> : <span className="result-profile__avatar result-profile__avatar--empty"><ArchiveIcon name="user" size={32} /></span>}
              <div><p className="archive-kicker">RHODES ISLAND <span /> CAREER ARCHIVE</p><h2>{data.name || t("resultArchive")}</h2></div>
            </div>
            {notes.length ? <dl className="result-profile__notes">{notes.map((field) => (
              <div key={field}><dt>{labels[field]}</dt><dd>{data[field]}</dd></div>
            ))}</dl> : null}
          </header>
          {hasArchive ? (
            <div className="result-galleries">
              <ResultGallery title={t("resultOperators")} icon="team" tone="purple" layout="operators" cards={cards.operators} onPreview={setPreview} />
              <ResultGallery title={t("resultMemories")} icon="flag" tone="mint" layout="memories" cards={cards.memories} onPreview={setPreview} />
              <ResultGallery title={t("resultCollection")} icon="layers" tone="pink" layout="collection" cards={cards.collection} onPreview={setPreview} />
            </div>
          ) : <p className="result-empty">{t("archiveEmpty")}</p>}
        </div>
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
