import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { education, experience, languages, leadership, profile, projects, research, skills, stats } from "../data/profile";
import { formatPeriod, useLang } from "../lib/i18n";
import { posts } from "../lib/blog";
import Section, { Tags } from "../components/Section";
import { SocialLinks } from "../components/Footer";
import PostList from "../components/PostList";
import { usePageMeta } from "../lib/meta";

function ExternalLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-0.5 text-sm font-medium text-zinc-900 hover:text-accent-600 dark:text-zinc-100 dark:hover:text-accent-400"
    >
      {children}
      <ArrowUpRight size={14} />
    </a>
  );
}

function Hero() {
  const { tx, t } = useLang();
  return (
    <section className="container-page pb-10 pt-12 sm:pt-20">
      <div className="fade-in grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div className="order-2 md:order-1">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-600 dark:text-accent-400">
            {tx(profile.role)}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed sm:text-lg">{tx(profile.intro)}</p>
          <div className="mt-5 flex flex-col gap-1.5 text-sm text-zinc-500 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
            <span className="inline-flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {tx(profile.currently)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} /> {tx(profile.location)}
            </span>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={profile.cv} className="btn-primary" download>
              <Download size={16} /> {t("hero.cv")}
            </a>
            <a href={`mailto:${profile.email}`} className="btn-ghost">
              <Mail size={16} /> {t("hero.contact")}
            </a>
            <SocialLinks className="ml-1" />
          </div>
        </div>
        <div className="order-1 md:order-2">
          <img
            src={profile.photo}
            alt={profile.name}
            width="208"
            height="208"
            className="h-28 w-28 rounded-2xl object-cover object-[50%_30%] ring-1 ring-zinc-200 dark:ring-zinc-800 sm:h-40 sm:w-40 md:h-52 md:w-52"
          />
        </div>
      </div>

      <dl className="fade-in mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.value} className="bg-white p-5 dark:bg-zinc-950">
            <dt className="sr-only">{tx(s.label)}</dt>
            <dd className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">{s.value}</dd>
            <dd className="mt-1 text-xs leading-snug text-zinc-500 sm:text-sm">{tx(s.label)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Experience() {
  const { tx, t, lang } = useLang();
  return (
    <Section id="experience" title={t("section.experience")}>
      <ol className="space-y-12">
        {experience.map((job) => (
          <li key={tx(job.company)}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">{tx(job.company)}</h3>
              <span className="text-sm text-zinc-500">{tx(job.location)}</span>
            </div>
            <ol className="mt-4 space-y-7 border-l border-zinc-200 dark:border-zinc-800">
              {job.roles.map((role) => (
                <li key={tx(role.title)} className="relative pl-6">
                  <span className="absolute -left-[4.5px] top-2 h-2 w-2 rounded-full border border-zinc-300 bg-white dark:border-zinc-600 dark:bg-zinc-950" />
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h4 className="font-medium text-zinc-900 dark:text-zinc-100">{tx(role.title)}</h4>
                    <span className="shrink-0 font-mono text-xs text-zinc-500">{formatPeriod(role.period, lang)}</span>
                  </div>
                  <ul className="mt-3 space-y-2 text-[15px] leading-relaxed">
                    {role.bullets.map((b, i) => (
                      <li key={i} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-zinc-400">
                        {tx(b)}
                      </li>
                    ))}
                  </ul>
                  {(role.tags || role.links) && (
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <Tags items={role.tags} />
                      {role.links?.map((l) => (
                        <ExternalLink key={l.href} href={l.href}>
                          {l.label}
                        </ExternalLink>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Research() {
  const { tx, t } = useLang();
  return (
    <Section id="research" title={t("section.research")} subtitle={t("section.research.sub")}>
      <div className="space-y-5">
        {research.map((r) => (
          <article key={tx(r.title)} className="card p-6">
            <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-200 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20">
              {tx(r.status)}
            </span>
            <h3 className="mt-3 text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">{tx(r.title)}</h3>
            <p className="mt-2 text-[15px] leading-relaxed">{tx(r.summary)}</p>
            {r.points && (
              <ul className="mt-3 space-y-1.5 text-[15px] leading-relaxed">
                {r.points.map((p, i) => (
                  <li key={i} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-zinc-400">
                    {tx(p)}
                  </li>
                ))}
              </ul>
            )}
            <Tags items={r.tags} className="mt-4" />
          </article>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  const { tx, t } = useLang();
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  return (
    <Section id="projects" title={t("section.projects")}>
      <div className="grid gap-4 sm:grid-cols-2">
        {featured.map((p) => (
          <article key={tx(p.title)} className="card card-hover flex flex-col p-6">
            {p.badge && (
              <span className="mb-3 self-start rounded-full bg-accent-50 px-2.5 py-0.5 text-xs font-medium text-accent-700 ring-1 ring-inset ring-accent-200 dark:bg-accent-400/10 dark:text-accent-300 dark:ring-accent-400/20">
                {tx(p.badge)}
              </span>
            )}
            <h3 className="font-semibold tracking-tight text-zinc-900 dark:text-white">{tx(p.title)}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed">{tx(p.description)}</p>
            <Tags items={p.tags} className="mt-4" />
            {p.links.length > 0 && (
              <div className="mt-4 flex gap-4 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                {p.links.map((l) => (
                  <ExternalLink key={l.href} href={l.href}>
                    {l.label}
                  </ExternalLink>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>

      {rest.length > 0 && (
        <>
          <h3 className="mb-2 mt-12 text-sm font-medium text-zinc-500">{t("section.projects.more")}</h3>
          <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {rest.map((p) => (
              <li key={tx(p.title)} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div>
                  <p className="font-medium text-zinc-900 dark:text-zinc-100">{tx(p.title)}</p>
                  <p className="mt-0.5 text-sm">{tx(p.description)}</p>
                </div>
                <div className="flex shrink-0 gap-4">
                  {p.links.map((l) => (
                    <ExternalLink key={l.href} href={l.href}>
                      {l.label}
                    </ExternalLink>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  );
}

function Skills() {
  const { tx, t } = useLang();
  return (
    <Section id="skills" title={t("section.skills")}>
      <dl className="space-y-6">
        {skills.map((s) => (
          <div key={tx(s.group)} className="grid gap-2 sm:grid-cols-[12rem_1fr] sm:gap-6">
            <dt className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{tx(s.group)}</dt>
            <dd>
              <Tags items={s.items} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Background() {
  const { tx, t, lang } = useLang();
  return (
    <>
      <Section id="education" title={t("section.education")}>
        <ul className="space-y-6">
          {education.map((e) => (
            <li key={tx(e.school)} className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
              <div>
                <h3 className="font-semibold tracking-tight text-zinc-900 dark:text-white">{tx(e.school)}</h3>
                <p className="text-[15px]">
                  {tx(e.degree)}
                  {e.detail && <span className="text-zinc-500"> · {tx(e.detail)}</span>}
                </p>
                {e.note && <p className="mt-1 text-sm text-zinc-500">{tx(e.note)}</p>}
              </div>
              <div className="shrink-0 text-left sm:text-right">
                <p className="font-mono text-xs text-zinc-500">{formatPeriod(e.period, lang)}</p>
                <p className="text-xs text-zinc-500">{tx(e.location)}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="leadership" title={t("section.leadership")}>
        <ul className="space-y-6">
          {leadership.map((l) => (
            <li key={tx(l.title)}>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h3 className="font-semibold tracking-tight text-zinc-900 dark:text-white">
                  {tx(l.title)} <span className="font-normal text-zinc-500">— {tx(l.role)}</span>
                </h3>
                {l.period && <span className="shrink-0 font-mono text-xs text-zinc-500">{formatPeriod(l.period, lang)}</span>}
              </div>
              <p className="mt-1.5 text-[15px] leading-relaxed">{tx(l.text)}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 border-t border-zinc-200 pt-6 text-sm dark:border-zinc-800">
          <span className="font-medium text-zinc-900 dark:text-zinc-100">{t("section.languages")}</span>
          {languages.map((l) => (
            <span key={tx(l.name)}>
              {tx(l.name)} <span className="text-zinc-500">· {tx(l.level)}</span>
            </span>
          ))}
        </div>
      </Section>
    </>
  );
}

function Writing() {
  const { t } = useLang();
  if (posts.length === 0) return null;
  return (
    <Section id="writing" title={t("section.writing")}>
      <PostList posts={posts.slice(0, 3)} />
      <Link to="/blog" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-zinc-900 hover:text-accent-600 dark:text-white dark:hover:text-accent-400">
        {t("section.writing.all")} <ArrowRight size={15} />
      </Link>
    </Section>
  );
}

function Contact() {
  const { t } = useLang();
  return (
    <section id="contact" className="container-page py-14 sm:py-20">
      <div className="card flex flex-col items-start gap-6 p-8 sm:p-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">{t("section.contact")}</h2>
          <p className="mt-2 leading-relaxed">{t("section.contact.text")}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn-primary">
            <Mail size={16} /> {profile.email}
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            LinkedIn <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  usePageMeta();
  return (
    <>
      <Hero />
      <Experience />
      <Research />
      <Projects />
      <Skills />
      <Background />
      <Writing />
      <Contact />
    </>
  );
}
