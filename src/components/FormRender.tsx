import { createElement, type ComponentType, type ReactElement } from "react";
import { ActivityList } from "../data/ActivityImg";
import { AvatarList } from "../data/Avatar";
import { MedalDataListMap, MedalGroupList } from "../data/Medal";
import {
  getSortData,
  MEMBER_SORT_KEY,
  memberNameAvatarMap,
} from "../data/NameAvatar";
import { getT } from "../utils/I18n/i18n";
import ActivitySelect from "./ActivitySelect";
import AlbumSelect from "./AlbumSelect";
import CustomInput from "./CustomInput";
import MemberSelect from "./MemberSelect";
import SkinSelect from "./SkinSelect";

interface FormControlProps {
  fieldLabel?: string;
  formValue?: string;
  onSave?: (value: string) => void;
}

/** Pair each component with its options before combining fields into the editor list. */
function defineField<Field extends string, Props extends FormControlProps>(definition: {
  name: string;
  field: Field;
  components: ComponentType<Props>;
  params: NoInfer<Omit<Props, keyof FormControlProps>>;
}): typeof definition & { render: (state: FormControlProps) => ReactElement } {
  const render = (state: FormControlProps): ReactElement => {
    // Params supply component-specific props and state supplies only the common editor props.
    return createElement(definition.components, { ...definition.params, ...state } as Props);
  };
  return Object.assign(definition, { render });
}

const ActivityTypes = ["主线", "支线", "故事", "集成战略"];

export const FormMap = [
  defineField({
    get name() {
      return getT("firstPurchasedSkin");
    },
    field: "firstSkin",
    components: SkinSelect,
    params: {
      get label() {
        return getT("selectFirstSkin");
      },
    },
  }),
  defineField({
    get name() {
      return getT("favoriteSkin");
    },
    field: "favoriteSkin",
    components: SkinSelect,
    params: {
      get label() {
        return getT("selectFavoriteSkin");
      },
    },
  }),
  defineField({
    get name() {
      return getT("mainOperator");
    },
    field: "main",
    components: MemberSelect,
    params: {
      get label() {
        return getT("mainOperator");
      },
      get name() {
        return getT("selectOperator");
      },
    },
  }),
  defineField({
    get name() {
      return getT("firstSixStar");
    },
    field: "firstSix",
    components: MemberSelect,
    params: {
      get label() {
        return getT("firstSixStar");
      },
      get name() {
        return getT("selectOperator");
      },
      data: getSortData(MEMBER_SORT_KEY.six),
    },
  }),
  defineField({
    get name() {
      return getT("beginnerFriendOperator");
    },
    field: "firstMember",
    components: MemberSelect,
    params: {
      get label() {
        return getT("beginnerFriendOperator");
      },
      get name() {
        return getT("selectOperator");
      },
    },
  }),
  defineField({
    get name() {
      return getT("favoriteOperator");
    },
    field: "favoriteMember",
    components: MemberSelect,
    params: {
      get label() {
        return getT("favoriteOperator");
      },
      get name() {
        return getT("selectOperator");
      },
    },
  }),
  defineField({
    get name() {
      return getT("favoriteSixStarOperator");
    },
    field: "favoriteSixMember",
    components: MemberSelect,
    params: {
      get label() {
        return getT("favoriteSixStarOperator");
      },
      get name() {
        return getT("selectOperator");
      },
      data: getSortData(MEMBER_SORT_KEY.six),
    },
  }),
  defineField({
    get name() {
      return getT("favoriteFiveStarOperator");
    },
    field: "favoriteFiveMember",
    components: MemberSelect,
    params: {
      get label() {
        return getT("favoriteFiveStarOperator");
      },
      get name() {
        return getT("selectOperator");
      },
      data: getSortData(MEMBER_SORT_KEY.five),
    },
  }),
  defineField({
    get name() {
      return getT("favoriteFourStarOperator");
    },
    field: "favoriteFourMember",
    components: MemberSelect,
    params: {
      get label() {
        return getT("favoriteFourStarOperator");
      },
      get name() {
        return getT("selectOperator");
      },
      data: getSortData(MEMBER_SORT_KEY.four),
    },
  }),
  defineField({
    get name() {
      return getT("favoriteThreeStarOperator");
    },
    field: "favoriteThreeMember",
    components: MemberSelect,
    params: {
      get label() {
        return getT("favoriteThreeStarOperator");
      },
      get name() {
        return getT("selectOperator");
      },
      data: getSortData(MEMBER_SORT_KEY.three),
    },
  }),
  defineField({
    get name() {
      return getT("favoriteVanguard");
    },
    field: "favoriteXF",
    components: MemberSelect,
    params: {
      get label() {
        return getT("favoriteVanguard");
      },
      get name() {
        return getT("selectOperator");
      },
      data: getSortData(MEMBER_SORT_KEY.XF),
    },
  }),
  defineField({
    get name() {
      return getT("favoriteGuard");
    },
    field: "favoriteJW",
    components: MemberSelect,
    params: {
      get label() {
        return getT("favoriteGuard");
      },
      get name() {
        return getT("selectOperator");
      },
      data: getSortData(MEMBER_SORT_KEY.JW),
    },
  }),
  defineField({
    get name() {
      return getT("favoriteSniper");
    },
    field: "favoriteJJ",
    components: MemberSelect,
    params: {
      get label() {
        return getT("favoriteSniper");
      },
      get name() {
        return getT("selectOperator");
      },
      data: getSortData(MEMBER_SORT_KEY.JJ),
    },
  }),
  defineField({
    get name() {
      return getT("favoriteMedic");
    },
    field: "favoriteYL",
    components: MemberSelect,
    params: {
      get label() {
        return getT("favoriteMedic");
      },
      get name() {
        return getT("selectOperator");
      },
      data: getSortData(MEMBER_SORT_KEY.YL),
    },
  }),
  defineField({
    get name() {
      return getT("favoriteDefender");
    },
    field: "favoriteZZ",
    components: MemberSelect,
    params: {
      get label() {
        return getT("favoriteDefender");
      },
      get name() {
        return getT("selectOperator");
      },
      data: getSortData(MEMBER_SORT_KEY.ZZ),
    },
  }),
  defineField({
    get name() {
      return getT("favoriteCaster");
    },
    field: "favoriteSS",
    components: MemberSelect,
    params: {
      get label() {
        return getT("favoriteCaster");
      },
      get name() {
        return getT("selectOperator");
      },
      data: getSortData(MEMBER_SORT_KEY.SS),
    },
  }),
  defineField({
    get name() {
      return getT("favoriteSupporter");
    },
    field: "favoriteFZ",
    components: MemberSelect,
    params: {
      get label() {
        return getT("favoriteSupporter");
      },
      get name() {
        return getT("selectOperator");
      },
      data: getSortData(MEMBER_SORT_KEY.FZ),
    },
  }),
  defineField({
    get name() {
      return getT("favoriteSpecialist");
    },
    field: "favoriteTZ",
    components: MemberSelect,
    params: {
      get label() {
        return getT("favoriteSpecialist");
      },
      get name() {
        return getT("selectOperator");
      },
      data: getSortData(MEMBER_SORT_KEY.TZ),
    },
  }),
  defineField({
    get name() {
      return getT("luckiestPull");
    },
    field: "lucky",
    components: MemberSelect,
    params: {
      get label() {
        return getT("luckiestPull");
      },
      get name() {
        return getT("selectOperator");
      },
    },
  }),
  defineField({
    get name() {
      return getT("unluckiestPull");
    },
    field: "Unfortunate",
    components: MemberSelect,
    params: {
      get label() {
        return getT("unluckiestPull");
      },
      get name() {
        return getT("selectOperator");
      },
    },
  }),
  defineField({
    get name() {
      return getT("favoriteMaleOperator");
    },
    field: "favoriteBoy",
    components: MemberSelect,
    params: {
      get label() {
        return getT("favoriteMaleOperator");
      },
      get name() {
        return getT("selectOperator");
      },
      data: getSortData(MEMBER_SORT_KEY.MAN),
    },
  }),
  defineField({
    get name() {
      return getT("favoriteFemaleOperator");
    },
    field: "favoriteGirl",
    components: MemberSelect,
    params: {
      get label() {
        return getT("favoriteFemaleOperator");
      },
      get name() {
        return getT("selectOperator");
      },
      data: getSortData(MEMBER_SORT_KEY.WOMAN),
    },
  }),
  defineField({
    get name() {
      return getT("firstEvent");
    },
    field: "firstActivity",
    components: ActivitySelect,
    params: {
      get label() {
        return getT("firstEvent");
      },
      get name() {
        return getT("selectActivity");
      },
      data: ActivityList,
    },
  }),
  defineField({
    get name() {
      return getT("favoriteStory");
    },
    field: "favoriteDrama",
    components: ActivitySelect,
    params: {
      get label() {
        return getT("favoriteStory");
      },
      get name() {
        return getT("selectActivity");
      },
      // data:ActivityList
      data: ActivityList.filter((item) => {
        const isExist = ActivityTypes.filter((typeItem) =>
          (item as { type?: string }).type?.includes(typeItem)
        );
        return isExist.length;
      }),
    },
  }),
  defineField({
    get name() {
      return getT("favoriteMedalGroup");
    },
    field: "favoriteMedalGroup",
    components: ActivitySelect,
    params: {
      get label() {
        return getT("favoriteMedalGroup");
      },
      get name() {
        return getT("selectMedalGroup");
      },
      data: MedalGroupList,
    },
  }),
  defineField({
    get name() {
      return getT("favoritePermanentMode");
    },
    field: "favoriteMode",
    components: CustomInput,
    params: {
      get placeholder() {
        return getT("inputFavoriteMode");
      },
      get label() {
        return getT("favoritePermanentMode");
      },
    },
  }),
  defineField({
    get name() {
      return getT("favoriteEP");
    },
    field: "favoriteEP",
    components: CustomInput,
    params: {
      get placeholder() {
        return getT("inputFavoriteEP");
      },
      get label() {
        return getT("favoriteEP");
      },
    },
  }),
  defineField({
    get name() {
      return getT("favoriteAlbum");
    },
    field: "favoriteAlbum",
    components: AlbumSelect,
    params: {},
  }),
  defineField({
    get name() {
      return getT("mostAnticipatedSatellite");
    },
    field: "hopeMember",
    components: CustomInput,
    params: {
      get placeholder() {
        return getT("inputHopeMember");
      },
      get label() {
        return getT("mostAnticipatedSatellite");
      },
    },
  }),
  defineField({
    get name() {
      return getT("inGameName");
    },
    field: "name",
    components: CustomInput,
    params: {
      get placeholder() {
        return getT("inputGameName");
      },
      get label() {
        return getT("inGameName");
      },
    },
  }),
  defineField({
    get name() {
      return getT("customAvatar");
    },
    field: "customAvatar",
    components: SkinSelect,
    params: {
      get placeholder() {
        return getT("inputOrSearchAvatar");
      },
      get label() {
        return getT("selectCustomAvatar");
      },
      useAvatarShowImg: true,
      useCardShow: false,
      // 个人资料标题负责展示已选头像，选择框保留名称。
      showSelectedThumbnail: false,
      data: [...AvatarList, ...memberNameAvatarMap, ...MedalDataListMap].map(
        (
          item:
            | (typeof AvatarList)[0]
            | (typeof memberNameAvatarMap)[0]
            | (typeof MedalDataListMap)[0]
        ) => {
          return {
            img: "img" in item ? item.img : "avatar" in item ? item.avatar : "",
            name: item.name,
            skinName: item.name,
          };
        }
      ),
    },
  }),
];
