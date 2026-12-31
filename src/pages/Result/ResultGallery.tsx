import { useId, type JSX } from "react";
import ArchiveIcon from "../../components/ArchiveIcon";
import LazyLoadAvatar from "../../components/LazyLoadAvatar";
import { THook } from "../../utils/I18n/i18n";
import type { ArchiveImageCard } from "./resultCards";
import SupersampledImage from "./SupersampledImage";

/** 各分组沿用原有语义色，版式由素材类型决定。 */
interface ResultGalleryProps {
  title: string;
  tone: "purple" | "mint" | "pink";
  layout: "operators" | "memories" | "collection";
  cards: ArchiveImageCard[];
  onPreview: (card: ArchiveImageCard) => void;
}

/** 同一份图片列表用于页面展示和 PNG 截图，预览提示仅用于交互。 */
export default function ResultGallery({ title, tone, layout, cards, onPreview }: ResultGalleryProps): JSX.Element | null {
  const id = useId();
  const { t } = THook();
  if (!cards.length) return null;
  return (
    <section className="result-gallery" data-tone={tone} aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul className={"result-grid result-grid--" + layout} role="list">
        {cards.map((card) => (
          <li key={card.id} className="result-entry" data-kind={card.kind} data-rarity={card.rarity}>
            <button className="result-entry__media" type="button" onClick={() => onPreview(card)} aria-label={t("archivePreviewImage") + ": " + card.name}>
              {card.kind === "event" || card.kind === "medal" || card.kind === "skin" ? (
                <SupersampledImage key={card.src} src={card.src} alt="" />
              ) : <LazyLoadAvatar url={card.src} useAvatar={false} useLazyLoad={false} />}
              <span className="result-entry__preview" data-export-ignore aria-hidden="true"><ArchiveIcon name="expand" size={16} /></span>
            </button>
            <h3>{card.name}</h3>
            {card.label !== card.name || card.rarity ? (
              <p className="result-entry__details">
                {card.label !== card.name ? <span>{card.label}</span> : null}
                {card.rarity ? <span className="result-entry__rarity">{card.rarity} ★</span> : null}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
