import { useId, type JSX } from "react";
import ArchiveIcon, { type ArchiveIconName } from "../../components/ArchiveIcon";
import LazyLoadAvatar from "../../components/LazyLoadAvatar";
import { THook } from "../../utils/I18n/i18n";
import type { ArchiveImageCard } from "./resultCards";
import SupersampledImage from "./SupersampledImage";

interface ResultGalleryProps {
  title: string;
  icon: ArchiveIconName;
  tone: string;
  layout: "operators" | "memories" | "collection";
  cards: ArchiveImageCard[];
  onPreview: (card: ArchiveImageCard) => void;
}

/** Wrap one grid of media items for both the live result and the PNG capture. */
export default function ResultGallery({ title, icon, tone, layout, cards, onPreview }: ResultGalleryProps): JSX.Element | null {
  const id = useId();
  const { t } = THook();
  if (!cards.length) return null;
  return (
    <section className="result-gallery" data-tone={tone} aria-labelledby={id}>
      <div className="result-gallery__heading">
        <span className="archive-section-icon"><ArchiveIcon name={icon} /></span>
        <h2 id={id}>{title}</h2>
      </div>
      <div className={"result-grid result-grid--" + layout}>
        {cards.map((card) => (
          <article key={card.id} className="result-card" data-kind={card.kind} data-rarity={card.rarity}>
            <button className="result-card__media" type="button" onClick={() => onPreview(card)} aria-label={t("archivePreviewImage") + ": " + card.name}>
              {card.kind === "event" || card.kind === "medal" || card.kind === "skin" ? (
                <SupersampledImage key={card.src} src={card.src} alt="" />
              ) : <LazyLoadAvatar url={card.src} useAvatar={false} useLazyLoad={false} />}
              <span className="result-card__preview" data-export-ignore aria-hidden="true"><ArchiveIcon name="expand" size={16} /></span>
            </button>
            <div className="result-card__copy">
              {card.label !== card.name ? <span className="archive-pill">{card.label}</span> : null}
              <h3>{card.name}</h3>
              {card.rarity ? <span className="result-card__rarity">{card.rarity} ★</span> : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
