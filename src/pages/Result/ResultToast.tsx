import type { JSX } from "react";
import ArchiveIcon from "../../components/ArchiveIcon";
import type { ResultModel } from "./useResult";

/** Save feedback is announced in the live page and excluded from the PNG. */
export default function ResultToast({ result }: { result: ResultModel }): JSX.Element | null {
  const { exportStatus, t } = result;
  if (!exportStatus) return null;
  return <div className={"result-toast" + (exportStatus === "error" ? " result-toast--error" : "")} role={exportStatus === "error" ? "alert" : "status"}>
    <ArchiveIcon name={exportStatus === "success" ? "check" : "x"} size={18} />
    <span>{t(exportStatus === "success" ? "save_success" : "archiveSaveError")}</span>
  </div>;
}
