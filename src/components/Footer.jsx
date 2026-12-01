import { Mail, Rss } from "lucide-react";
import { profile } from "../data/profile";
import { useLang } from "../lib/i18n";
import { GithubIcon, KaggleIcon, LinkedinIcon } from "./Icons";

export function SocialLinks({ className = "" }) {
  const links = [
    { href: profile.socials.github, label: "GitHub", icon: <GithubIcon /> },
    { href: profile.socials.linkedin, label: "LinkedIn", icon: <LinkedinIcon /> },
    { href: profile.socials.kaggle, label: "Kaggle", icon: <KaggleIcon /> },
    { href: `mailto:${profile.email}`, label: "Email", icon: <Mail size={18} /> },
  ];
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          className="icon-btn"
          aria-label={l.label}
          title={l.label}
          {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {l.icon}
        </a>
      ))}
    </div>
  );
}

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="mt-24 border-t border-zinc-200 dark:border-zinc-800">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-8 text-sm text-zinc-500 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. {t("footer.built")}
        </p>
        <div className="flex items-center gap-1">
          <SocialLinks />
          <a href="/rss.xml" className="icon-btn" aria-label="RSS" title="RSS">
            <Rss size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
