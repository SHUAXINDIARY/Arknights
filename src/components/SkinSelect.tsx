import { useDeferredValue, useId, useMemo, useState, type JSX } from "react";
import { Button, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, useDisclosure } from "./ui";
import { skinList } from "../data/Skin";
import i18n, { THook } from "../utils/I18n/i18n";
import ArchiveIcon from "./ArchiveIcon";
import LazyLoadAvatar from "./LazyLoadAvatar";

/** 时装和头像使用相同的资源地址契约，但头像使用更紧凑的展示。 */
interface ImageOption {
  name: string;
  skinName: string;
  img: string;
  enName?: string;
  jpName?: string;
  enSkinName?: string;
  jpSkinName?: string;
}

export interface SkinSelectProps {
  label?: string;
  fieldLabel?: string;
  onSave?: (val: string) => void;
  formValue?: string;
  data?: ImageOption[];
  useAvatarShowImg?: boolean;
  useCardShow?: boolean;
  /** 调用方在字段外展示已选图片时，可省去触发器里的重复缩略图。 */
  showSelectedThumbnail?: boolean;
  placeholder?: string;
}

/** 预览和勾选状态跟随已存值。点击素材后沿用立即保存并关闭的行为。 */
export default function SkinSelect({ label, fieldLabel, onSave, formValue, data = skinList, useCardShow = true, useAvatarShowImg = false, showSelectedThumbnail = true, placeholder }: SkinSelectProps): JSX.Element {
  const id = useId();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { t } = THook();
  const [search, setSearch] = useState("");
  const query = useDeferredValue(search.trim().toLocaleLowerCase());
  const language = i18n.language;
  const currentSelect = formValue ? data.find((item) => item.img === formValue) : undefined;
  const displayedOptions = useMemo(() => {
    if (!query) return data;
    return data.filter((item) => {
      const terms = language === "jp" ? [item.jpName, item.jpSkinName] : language === "en" ? [item.enName, item.enSkinName] : [];
      return [...terms, item.name, item.skinName].some((term) => term?.toLocaleLowerCase().includes(query));
    });
  }, [data, language, query]);
  const title = fieldLabel || label || t("selectSkin");
  const selectedText = currentSelect && (useAvatarShowImg ? currentSelect.name : currentSelect.skinName.replace(/_/g, " "));

  return (
    <div className="archive-picker">
      <span className="archive-field-label" id={id + "-label"}>{title}</span>
      <button type="button" className="archive-control archive-picker__trigger" aria-haspopup="dialog" aria-expanded={isOpen} aria-labelledby={id + "-label " + id + "-value"} onClick={onOpen}>
        {formValue && showSelectedThumbnail ? (
          <LazyLoadAvatar className="archive-picker__thumbnail" url={formValue} useAvatar={useAvatarShowImg} />
        ) : <span className="archive-picker__leading"><ArchiveIcon name="image" size={17} /></span>}
        <span id={id + "-value"} className={formValue ? "" : "archive-placeholder"}>{selectedText || (formValue ? title : label || t("archiveChoose"))}</span>
        <ArchiveIcon name="chevron" size={16} />
      </button>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} animateClose>
        <ModalContent className="skin-dialog" aria-labelledby={id + "-title"}>
          {(close) => (
            <>
              <ModalHeader><h2 id={id + "-title"} className="archive-dialog-title">{title}</h2></ModalHeader>
              <div className="skin-dialog__search">
                <Input value={search} onValueChange={setSearch} onClear={() => setSearch("")} placeholder={placeholder || t("inputSkinOrOperator")} aria-label={t("archiveSearch")} />
              </div>
              <ModalBody>
                {displayedOptions.length ? (
                  <div className={"skin-options" + (useAvatarShowImg ? " skin-options--avatars" : "")}>
                    {displayedOptions.map((item) => {
                      const name = (language === "jp" ? item.jpName : language === "en" ? item.enName : "") || item.name;
                      const outfit = ((language === "jp" ? item.jpSkinName : language === "en" ? item.enSkinName : "") || item.skinName).replace(/_/g, " ");
                      const accessibleName = useAvatarShowImg || name === outfit ? name : name + " · " + outfit;
                      return (
                        <button key={item.img + "-" + item.skinName} className="skin-option" type="button" aria-label={accessibleName} aria-pressed={formValue === item.img} onClick={() => { onSave?.(item.img); close(); }}>
                          <span className={"skin-option__image" + (useCardShow ? " skin-option__image--outfit" : "")}><LazyLoadAvatar useAvatar={useAvatarShowImg} url={item.img} /></span>
                          <span className="skin-option__name" title={accessibleName}>{useAvatarShowImg ? name : outfit}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : <p className="archive-picker__empty" role="status">{t("Nothing found")}</p>}
              </ModalBody>
              <ModalFooter>
                <Button color="default" variant="bordered" onPress={close}>{t("cancel")}</Button>
                <Button onPress={close}>{t("confirm")}</Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
