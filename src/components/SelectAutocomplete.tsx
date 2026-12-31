import { useEffect, useId, useMemo, useRef, useState, type JSX, type KeyboardEvent, type ReactNode } from "react";
import { THook } from "../utils/I18n/i18n";
import ArchiveIcon from "./ArchiveIcon";

/** 选项以现有资源地址为键，视窗只渲染附近的选项以支撑大列表。 */
interface SelectAutocompleteProps<T> {
  items: T[];
  value?: string;
  label?: string;
  placeholder?: string;
  itemHeight?: number;
  getKey: (item: T) => string;
  getText: (item: T) => string;
  renderItem: (item: T) => ReactNode;
  onChange?: (value: string) => void;
  emptyText?: string;
}

/** 搜索和键盘游标只影响当前面板，确认后才向表单提交资源地址。 */
export default function SelectAutocomplete<T>({ items, value, label, placeholder, itemHeight = 52, getKey, getText, renderItem, onChange, emptyText }: SelectAutocompleteProps<T>): JSX.Element {
  const { t } = THook();
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const [localKey, setLocalKey] = useState("");
  const [scrollTop, setScrollTop] = useState(0);
  const selectedKey = value ?? localKey;
  const selectedItem = selectedKey ? items.find((item) => getKey(item) === selectedKey) : undefined;
  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return normalized ? items.filter((item) => getText(item).toLocaleLowerCase().includes(normalized)) : items;
  }, [items, query, getText]);
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - 4);
  const endIndex = Math.min(filteredItems.length, startIndex + Math.ceil(280 / itemHeight) + 8);
  const listId = id + "-options";

  // 注册监听只在菜单打开时发生，避免每个表单字段都挂载全局监听。
  useEffect(() => {
    if (!isOpen) return;
    const closeOutside = (event: PointerEvent): void => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [isOpen]);

  function open(): void {
    setQuery("");
    setActive(-1);
    setScrollTop(0);
    setIsOpen(true);
  }

  function choose(item: T): void {
    const key = getKey(item);
    setLocalKey(key);
    setIsOpen(false);
    onChange?.(key);
    triggerRef.current?.focus();
  }

  function handleSearchKey(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Escape") {
      event.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
    }
    if (event.key === "Enter" && active >= 0 && filteredItems[active]) {
      event.preventDefault();
      choose(filteredItems[active]);
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    if (!filteredItems.length) return;
    const next = Math.max(0, Math.min(filteredItems.length - 1, active + (event.key === "ArrowDown" ? 1 : -1)));
    setActive(next);
    // 虚拟列表先滚动到目标行，辅助技术才能找到活动选项。
    const list = listRef.current;
    if (!list) return;
    const top = next * itemHeight;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (top + itemHeight > list.scrollTop + list.clientHeight) list.scrollTop = top + itemHeight - list.clientHeight;
  }

  return (
    <div className="archive-picker" ref={rootRef} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
    }}>
      <span className="archive-field-label" id={id + "-label"}>{label || placeholder || t("archiveChoose")}</span>
      <button type="button" ref={triggerRef} aria-haspopup="listbox" aria-expanded={isOpen} aria-controls={isOpen ? listId : undefined} aria-labelledby={id + "-label " + id + "-value"} className="archive-control archive-picker__trigger" onClick={() => isOpen ? setIsOpen(false) : open()} onKeyDown={(event) => {
        if (event.key === "ArrowDown" && !isOpen) { event.preventDefault(); open(); }
      }}>
        <span id={id + "-value"} className={selectedItem ? "" : "archive-placeholder"}>{selectedItem ? getText(selectedItem) : placeholder || t("archiveChoose")}</span>
        <ArchiveIcon name="chevron" size={16} />
      </button>
      {isOpen ? (
        <div className="ui-dropdown-panel archive-picker__panel">
          <label className="archive-picker__search">
            <ArchiveIcon name="search" size={17} />
            <input autoFocus value={query} role="combobox" aria-label={t("archiveSearch")} aria-expanded="true" aria-autocomplete="list" aria-controls={listId} aria-activedescendant={active >= startIndex && active < endIndex ? listId + "-" + active : undefined} placeholder={t("archiveSearch")} onKeyDown={handleSearchKey} onChange={(event) => {
              setQuery(event.target.value);
              setActive(-1);
              setScrollTop(0);
              listRef.current?.scrollTo({ top: 0 });
            }} />
          </label>
          <div ref={listRef} id={listId} role="listbox" aria-labelledby={id + "-label"} className="archive-picker__list" onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}>
            <div style={{ paddingTop: startIndex * itemHeight, paddingBottom: (filteredItems.length - endIndex) * itemHeight }}>
              {filteredItems.slice(startIndex, endIndex).map((item, index) => {
                const key = getKey(item);
                const position = startIndex + index;
                return <button key={key + "-" + getText(item)} type="button" role="option" id={listId + "-" + position} tabIndex={-1} aria-selected={key === selectedKey} data-active={position === active} className="archive-picker__option" style={{ height: itemHeight }} onMouseDown={(event) => event.preventDefault()} onClick={() => choose(item)}>{renderItem(item)}</button>;
              })}
            </div>
          </div>
          {!filteredItems.length ? <p className="archive-picker__empty" role="status">{emptyText || t("Nothing found")}</p> : null}
        </div>
      ) : null}
    </div>
  );
}
