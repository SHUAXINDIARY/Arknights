import type { JSX } from "react";
import { Link } from "react-router";
import archiveBrandImage from "../assets/archive-brand.png";
import { THook } from "../utils/I18n/i18n";
import ArchiveIcon from "./ArchiveIcon";
import Footer from "./Footer";

interface ArchiveHeaderProps {
  page: "editor" | "result";
  onPreview?: () => void;
}

/** 两个路由共享导航，填写页交由自己的生成处理函数校验草稿。 */
export default function ArchiveHeader({ page, onPreview }: ArchiveHeaderProps): JSX.Element {
  const { t } = THook();
  return (
    <header className="archive-header">
      <div className="archive-width archive-header__inner">
        <Link className="archive-brand" to="/">
          {/* 旁边的品牌文字已提供链接名称，头像只作装饰。 */}
          <img className="archive-brand__mark" src={archiveBrandImage} alt="" />
          <span>ARKNIGHTS<small>CAREER ARCHIVE</small></span>
        </Link>
        <nav className="archive-nav" aria-label={t("archiveNavigation")}>
          <Link className="archive-nav__item" to="/" aria-current={page === "editor" ? "page" : undefined}><ArchiveIcon name="pencil" size={16} />{t("archiveEditor")}</Link>
          {page === "result" ? (
            <Link className="archive-nav__item" to="/result" aria-current="page"><ArchiveIcon name="grid" size={16} />{t("archiveOverview")}</Link>
          ) : (
            <button type="button" className="archive-nav__item" onClick={onPreview}><ArchiveIcon name="grid" size={16} />{t("archiveOverview")}</button>
          )}
        </nav>
        <Footer />
      </div>
    </header>
  );
}
