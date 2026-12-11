import type {Metadata} from "next";
import {hasLocale} from "next-intl";
import {notFound} from "next/navigation";
import {setRequestLocale} from "next-intl/server";
import {WorkDeepDive} from "@/components/landing/work-deep-dive";
import {getLocalePath, type Locale} from "@/i18n/locale";
import {routing} from "@/i18n/routing";
import {getLandingContent} from "@/lib/landing/content";
import {buildPageMetadata} from "@/lib/seo/metadata";

type FdePageProps = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({
  params
}: FdePageProps): Promise<Metadata> {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const c = getLandingContent(locale as Locale);
  const targetLocale: Locale = locale === "en" ? "vi" : "en";

  return buildPageMetadata({
    title: c.seo.title,
    description: c.seo.description,
    locale,
    pathname: getLocalePath(locale, "work", "fde"),
    translatedPathname: getLocalePath(targetLocale, "work", "fde")
  });
}

/**
 * Dedicated Forward Deployed Engineer page. The home page stays general and
 * human; the FDE value prop, proof, and deep case material live here and are
 * linked from home. Prerendered — the page is itself a work sample.
 */
export default async function FdePage({params}: FdePageProps) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const c = getLandingContent(typedLocale);
  const resume = c.contact.links.find((link) =>
    /r[ée]sum|cv/i.test(link.label)
  );

  return (
    <div className="lp lp--embedded">
      {/* Scan-test hero: role · value prop · availability · one-click contact */}
      <section className="lp-fde-hero" aria-labelledby="lp-fde-title">
        <div className="lp-section__inner">
          <p className="lp-fde-hero__chip">{c.hero.status}</p>
          <h1 id="lp-fde-title" className="lp-fde-hero__title">
            {c.seo.title.split("—").pop()?.trim() ?? "Forward Deployed Engineer"}
          </h1>
          <p className="lp-fde-hero__lede">{c.hero.subhead}</p>

          <div className="lp-hero__actions">
            <a className="lp-btn lp-btn--primary" href={c.contact.primary.href}>
              {c.contact.primary.label}
            </a>
            {resume ? (
              <a className="lp-btn lp-btn--ghost" href={resume.href}>
                {resume.value}
              </a>
            ) : null}
          </div>

          <dl className="lp-proof__grid lp-proof__grid--embedded">
            {c.proof.metrics.map((metric) => (
              <div key={metric.label} className="lp-metric">
                <dt className="lp-metric__value">{metric.value}</dt>
                <dd className="lp-metric__label">
                  {metric.label}
                  {metric.note ? (
                    <span className="lp-metric__note">{metric.note}</span>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <WorkDeepDive locale={typedLocale} />

      {/* Closing contact band */}
      <section className="lp-section lp-fde-close" aria-labelledby="lp-fde-close-title">
        <div className="lp-section__inner">
          <header className="lp-section__head">
            <p className="lp-eyebrow">{c.contact.eyebrow}</p>
            <h2 id="lp-fde-close-title" className="lp-section__title">
              {c.contact.heading}
            </h2>
            <p className="lp-section__intro">{c.contact.body}</p>
          </header>
          <div className="lp-hero__actions">
            <a className="lp-btn lp-btn--primary" href={c.contact.primary.href}>
              {c.contact.primary.label}
            </a>
            {c.contact.links.map((link) => (
              <a key={link.label} className="lp-btn lp-btn--ghost" href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <p className="lp-fde-close__avail">{c.contact.availability}</p>
        </div>
      </section>
    </div>
  );
}
