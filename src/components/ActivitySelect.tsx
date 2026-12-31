import { ActivityList } from "../data/ActivityImg";
import LazyLoadAvatar from "./LazyLoadAvatar";
import SelectAutocomplete from "./SelectAutocomplete";
import i18n from "../utils/I18n/i18n";

interface ActivitySelectProps {
  name?: string;
  label?: string;
  onSave?: (val: string) => void;
  formValue?: string;
  fieldLabel?: string;
  data?: (typeof ActivityList)[0][];
}

/** 活动和蚀刻章共用图片列表，保留调用方已有的数据过滤。 */
const ActivitySelect = ({ name, label, onSave, formValue, data = ActivityList, fieldLabel }: ActivitySelectProps): React.JSX.Element => (
  <div className="flex w-full flex-wrap justify-center gap-4 md:flex-nowrap">
    <SelectAutocomplete
      items={data}
      value={formValue}
      label={fieldLabel || label}
      placeholder={name}
      itemHeight={100}
      getKey={(item) => item.img}
      getText={(item) => item.name}
      renderItem={(item) => (
        <div className="archive-event-option">
          <LazyLoadAvatar url={item.img} useAvatar={false} />
          <span>{item.name}</span>
        </div>
      )}
      emptyText={i18n.t("Nothing found")}
      onChange={onSave}
    />
  </div>
);

export default ActivitySelect;
