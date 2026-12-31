import { ActivityList } from "../../data/ActivityImg";
import { MedalGroupList } from "../../data/Medal";
import { memberNameAvatarMap } from "../../data/NameAvatar";
import { skinList } from "../../data/Skin";
import { FieldNameMapForI18n, type FormField } from "../../utils/constant";
import type { ResultModel } from "./useResult";

/** Image cards only enrich display. Legacy drafts retain their original resource URLs. */
export interface ArchiveImageCard {
  id: string;
  src: string;
  label: string;
  name: string;
  kind: "operator" | "event" | "medal" | "skin" | "album";
  rarity?: number;
}

const operatorLookup = new Map(memberNameAvatarMap.map((operator) => [normalizedUrl(operator.avatar), operator]));
const activityLookup = new Map(ActivityList.map((activity) => [activity.img, activity.name]));
const medalLookup = new Map(MedalGroupList.map((medal) => [medal.img, medal.name]));
const skinLookup = new Map(skinList.map((skin) => [skin.img.split("?")[0], skin]));

/** Handle encoded avatar URLs and older records whose images were saved as data URLs. */
function normalizedUrl(url: string): string {
  try { return encodeURI(decodeURI(url)); } catch { return url; }
}

export function getResultCards(result: ResultModel, language: string): { operators: ArchiveImageCard[]; memories: ArchiveImageCard[]; collection: ArchiveImageCard[] } {
  const labels = FieldNameMapForI18n();
  const labelFor = (field: string): string => labels[field as FormField] || field;
  const operators: ArchiveImageCard[] = [];
  for (const [id, src] of Object.entries(result.filterData)) {
    if (!src) continue;
    const operator = operatorLookup.get(normalizedUrl(src));
    const localized = language === "jp" ? operator?.jpName : language === "en" ? operator?.enName : undefined;
    const label = labelFor(id);
    operators.push({ id, src, label, name: localized || operator?.name || label, kind: "operator", rarity: operator?.level });
  }
  const memories: ArchiveImageCard[] = [];
  for (const [id, src] of Object.entries(result.activity)) {
    if (!src) continue;
    const isMedal = id === "favoriteMedalGroup";
    const label = labelFor(id);
    const name = isMedal ? medalLookup.get(src) : activityLookup.get(src);
    memories.push({ id, src, label, name: name || label, kind: isMedal ? "medal" : "event" });
  }
  const collection: ArchiveImageCard[] = [];
  for (const [id, src] of Object.entries(result.skin)) {
    if (!src) continue;
    const skin = skinLookup.get(src.split("?")[0]);
    const localized = language === "jp" ? skin?.jpSkinName : language === "en" ? skin?.enSkinName : undefined;
    const label = labelFor(id);
    collection.push({ id, src, label, name: (localized || skin?.skinName || label).replace(/_/g, " "), kind: "skin" });
  }
  if (result.data.favoriteAlbum) {
    const label = labelFor("favoriteAlbum");
    collection.push({ id: "favoriteAlbum", src: result.favoriteAlbum?.img || result.data.favoriteAlbum, label, name: result.favoriteAlbum?.name || label, kind: "album" });
  }
  return { operators, memories, collection };
}
