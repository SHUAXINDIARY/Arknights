import { FormMap } from "../../components/FormRender";
import type { ArchiveIconName } from "../../components/ArchiveIcon";

/** 每个表单字段只分配到一处，分组不改变 FormMap 的组件、选项或存储键。 */
const profile = new Set(["name", "customAvatar", "main"]);
const memories = new Set(["firstActivity", "favoriteDrama", "favoriteMedalGroup", "favoriteMode"]);
const collection = new Set(["firstSkin", "favoriteSkin", "favoriteEP", "favoriteAlbum"]);

export const formSections = [
  { id: "profile", title: "archiveProfile", description: "archiveProfileHint", icon: "user", tone: "blue", fields: FormMap.filter(({ field }) => profile.has(field)).sort((a, b) => ["name", "customAvatar", "main"].indexOf(a.field) - ["name", "customAvatar", "main"].indexOf(b.field)) },
  { id: "operators", title: "archiveOperators", description: "archiveOperatorsHint", icon: "team", tone: "purple", fields: FormMap.filter(({ field }) => !profile.has(field) && !memories.has(field) && !collection.has(field)) },
  { id: "memories", title: "archiveMemories", description: "archiveMemoriesHint", icon: "flag", tone: "mint", fields: FormMap.filter(({ field }) => memories.has(field)) },
  { id: "collection", title: "resultCollection", description: "archiveCollectionHint", icon: "layers", tone: "pink", fields: FormMap.filter(({ field }) => collection.has(field)) },
] as const satisfies readonly { id: string; title: string; description: string; icon: ArchiveIconName; tone: string; fields: typeof FormMap }[];
