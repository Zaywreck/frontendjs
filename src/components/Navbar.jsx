import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useLang } from "../lib/i18n";
import { useTheme } from "../lib/theme";

const sections = [
  { id: "experience", key: "nav.experience" },
  { id: "research", key: "nav.research" },
  { id: "projects", key: "nav.projects" },
  { id: "skills", key: "nav.skills" },
];

export default function Navbar() {
  const { t, lang, toggleLang } = useLang();
  const { dark, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkCls =
    "rounded-md px-3 py-1.5 text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white";

  const items = (
    <>
      {sections.map((s) => (
        <Link key={s.id} to={`/#${s.id}`} className={linkCls}>
          {t(s.key)}
        </Link>
      ))}
      <NavLink
        to="/blog"
        className={({ isActive }) => `${linkCls} ${isActive ? "!text-zinc-900 dark:!text-white" : ""}`}
      >
        {t("nav.blog")}
      </NavLink>
    </>
  );

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        scrolled || open
          ? "border-zinc-200/80 bg-white/80 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/80"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-zinc-900 dark:text-white">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-zinc-900 text-xs font-bold text-white dark:bg-white dark:text-zinc-900">
            MG
          </span>
          <span className="hidden sm:inline">Mert Gülle</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">{items}</div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggleLang}
            className="icon-btn w-auto px-2.5 font-mono text-xs font-medium"
            aria-label={t("lang.toggle")}
            title={t("lang.toggle")}
          >
            {lang === "en" ? "TR" : "EN"}
          </button>
          <button type="button" onClick={toggle} className="icon-btn" aria-label={t("theme.toggle")} title={t("theme.toggle")}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="icon-btn md:hidden"
            aria-label={t("menu.toggle")}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="container-page flex flex-col gap-1 pb-4 md:hidden [&>a]:py-2.5">{items}</div>
      )}
    </header>
  );
}
