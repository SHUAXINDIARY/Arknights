import { useState, type JSX } from "react";
import { getT } from "../utils/I18n/i18n";
import ArchiveIcon from "./ArchiveIcon";

interface ImageProps {
  className?: string;
  url: string;
  useAvatar: boolean;
  useLazyLoad?: boolean;
  alt?: string;
}

/** 使用浏览器原生懒加载，图片失败后保留相同占位尺寸。 */
export default function LazyLoadAvatar({ className = "", url, useAvatar, useLazyLoad = true, alt = "" }: ImageProps): JSX.Element {
  const [failedUrl, setFailedUrl] = useState<string>();
  const classes = (useAvatar ? "h-10 w-10 rounded-lg object-cover " : "max-w-full object-contain ") + className;
  if (!url || failedUrl === url) return <span className={"archive-image-placeholder " + classes} role={alt ? "img" : undefined} aria-label={alt ? alt + " · " + getT("archiveImageError") : undefined} title={getT("archiveImageError")}><ArchiveIcon name="image" size={16} /></span>;
  return <img className={classes} src={url} alt={alt} loading={useLazyLoad ? "lazy" : "eager"} decoding="async" onError={() => setFailedUrl(url)} />;
}
