import { FormMap } from "../../components/FormRender";
import type { ArchiveIconName } from "../../components/ArchiveIcon";
import type { resources } from "../../utils/I18n/i18n";

type Field = (typeof FormMap)[number];
type Label = keyof typeof resources.en.translation;

interface FormGroup {
  id: string;
  title?: Label;
  fields: Field[];
}

interface FormSection {
  id: string;
  title: Label;
  description: Label;
  icon: ArchiveIconName;
  tone: string;
  groups: FormGroup[];
}

/** 分组沿用 FormMap 中的字段定义，排序只影响录入页面的阅读顺序。 */
function fieldsInOrder(...keys: Field["field"][]): Field[] {
  return keys.flatMap((key) => FormMap.filter((field) => field.field === key));
}

const profile = fieldsInOrder("name", "customAvatar", "main");
const memories = fieldsInOrder("firstActivity", "favoriteDrama", "favoriteMedalGroup", "favoriteMode");
const collection = fieldsInOrder("firstSkin", "favoriteSkin", "favoriteEP", "favoriteAlbum");
const beginnings = fieldsInOrder("firstSix", "firstMember", "favoriteMember");
const rarity = fieldsInOrder("favoriteSixMember", "favoriteFiveMember", "favoriteFourMember", "favoriteThreeMember");
const classes = fieldsInOrder("favoriteXF", "favoriteJW", "favoriteJJ", "favoriteYL", "favoriteZZ", "favoriteSS", "favoriteFZ", "favoriteTZ");
const groupedFields = new Set([...profile, ...memories, ...collection, ...beginnings, ...rarity, ...classes]);

/** 每个字段只渲染一次。尚未分入主题的新干员字段仍会出现在偏好组。 */
export const formSections: FormSection[] = [
  { id: "profile", title: "archiveProfile", description: "archiveProfileHint", icon: "user", tone: "blue", groups: [{ id: "identity", fields: profile }] },
  {
    id: "operators", title: "archiveOperators", description: "archiveOperatorsHint", icon: "team", tone: "purple",
    groups: [
      { id: "beginnings", title: "archiveOperatorBeginnings", fields: beginnings },
      { id: "rarity", title: "archiveOperatorRarity", fields: rarity },
      { id: "classes", title: "archiveOperatorClasses", fields: classes },
      { id: "preferences", title: "archiveOperatorPreferences", fields: FormMap.filter((field) => !groupedFields.has(field)) },
    ],
  },
  { id: "memories", title: "archiveMemories", description: "archiveMemoriesHint", icon: "flag", tone: "mint", groups: [{ id: "events", fields: memories }] },
  { id: "collection", title: "resultCollection", description: "archiveCollectionHint", icon: "layers", tone: "pink", groups: [{ id: "favorites", fields: collection }] },
];
