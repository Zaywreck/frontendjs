import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useLang } from "../lib/i18n";
import { usePageMeta } from "../lib/meta";

export default function NotFound({ message }) {
  const { t } = useLang();
  usePageMeta(t("notFound.title"));
  return (
    <div className="container-page flex min-h-[55vh] flex-col items-center justify-center text-center">
      <p className="font-mono text-sm text-zinc-500">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">{t("notFound.title")}</h1>
      {message && <p className="mt-3">{message}</p>}
      <Link to="/" className="btn-ghost mt-8">
        <ArrowLeft size={15} /> {t("notFound.home")}
      </Link>
    </div>
  );
}
