import type {Metadata} from "next";
import {hasLocale} from "next-intl";
import {notFound} from "next/navigation";
import {setRequestLocale} from "next-intl/server";
import {LandingView} from "@/components/landing/landing-view";
import {JsonLd} from "@/components/seo/json-ld";
import {getLocalePath, type Locale} from "@/i18n/locale";
import {routing} from "@/i18n/routing";
import {getContentRepository} from "@/lib/content";
import type {PostSummary, Profile} from "@/lib/content/types";
import {getLandingContent} from "@/lib/landing/content";
import {buildPageMetadata, getSiteUrl} from "@/lib/seo/metadata";
import {
  buildPersonJsonLd,
  buildWebsiteJsonLd
} from "@/lib/seo/structured-data";

type HomePageProps = {
  params: Promise<{locale: string}>;
};

/**
 * Recent blog posts for the home "Writing" teaser. The home page stays
 * self-contained, so if the CMS/content source is unconfigured (e.g. a
 * production build without CONTENT_SOURCE=sanity) we swallow the error and
 * simply hide the section instead of failing the page.
 */
async function getRecentPosts(locale: Locale): Promise<PostSummary[]> {
  try {
    const posts = await getContentRepository().listPosts(locale);
    return posts.slice(0, 3);
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params
}: HomePageProps): Promise<Metadata> {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const landing = getLandingContent(locale);
  const targetLocale: Locale = locale === "en" ? "vi" : "en";

  return buildPageMetadata({
    title: landing.seo.title,
    description: landing.seo.description,
    locale,
    pathname: getLocalePath(locale, "home"),
    translatedPathname: getLocalePath(targetLocale, "home")
  });
}

export default async function HomePage({params}: HomePageProps) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const landing = getLandingContent(locale);
  const siteUrl = getSiteUrl();
  const recentPosts = await getRecentPosts(locale);

  // The landing is fully self-contained, so the home page renders even when the
  // CMS is unconfigured. Keep the on-page brand personal ("Building from the
  // heart") but give search engines a descriptive, professional positioning.
  const profile: Pick<Profile, "name" | "locale" | "positioning"> = {
    name: "Vincent Luu",
    locale,
    positioning:
      locale === "vi"
        ? "Lead Software Engineer tại Zalo (VNG) · Forward Deployed Engineer"
        : "Lead Software Engineer at Zalo (VNG) · Forward Deployed Engineer"
  };

  return (
    <>
      <JsonLd data={buildPersonJsonLd({profile, siteUrl})} />
      <JsonLd
        data={buildWebsiteJsonLd({
          locale,
          siteUrl,
          description: landing.seo.description
        })}
      />
      <LandingView locale={locale} posts={recentPosts} />
    </>
  );
}
