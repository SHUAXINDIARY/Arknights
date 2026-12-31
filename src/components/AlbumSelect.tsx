import { AlbumList } from '../data/Album';
import SelectAutocomplete from './SelectAutocomplete';
import { THook } from '../utils/I18n/i18n';

interface AlbumSelectProps {
  onSave?: (value: string) => void;
  formValue?: string;
  fieldLabel?: string;
}

/** 专辑选择继续兼容历史封面地址，并展示当前语言下的字段标题。 */
export default function AlbumSelect({ onSave, formValue, fieldLabel }: AlbumSelectProps): React.JSX.Element {
  const { t } = THook();
  const selectedAlbum = AlbumList.find((album) => album.img === formValue || album.sourceImg === formValue);
  return (
    <SelectAutocomplete
      items={AlbumList}
      value={selectedAlbum?.img ?? formValue}
      label={fieldLabel || t('favoriteAlbum')}
      placeholder={t('selectAlbum')}
      itemHeight={80}
      getKey={(album) => album.img}
      getText={(album) => album.name}
      renderItem={(album) => (
        <div className="flex min-h-[72px] items-center gap-3">
          <img
            src={album.img}
            alt=""
            loading="lazy"
            className="h-14 w-14 shrink-0 rounded-lg object-cover"
          />
          <span title={album.name} className="line-clamp-3 min-w-0 break-words text-sm leading-5 text-slate-700 dark:text-slate-100">
            {album.name}
          </span>
        </div>
      )}
      emptyText={t('Nothing found')}
      onChange={onSave}
    />
  );
}
