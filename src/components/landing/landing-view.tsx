import {Portrait} from "@/components/landing/portrait";
import type {Locale} from "@/i18n/locale";
import type {PostSummary} from "@/lib/content/types";
import {getLandingContent} from "@/lib/landing/content";

interface LandingViewProps {
  locale: Locale;
  /** Recent blog posts for the Writing teaser; empty hides the section. */
  posts?: PostSummary[];
}

function formatDate(iso: string, locale: Locale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(date);
}

// Consistent minimal line icons for the "what I do" trio (same stroke language).
const icons = [
  // Build
  <svg key="build" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M3 8.5 12 4l9 4.5-9 4.5-9-4.5Z" />
    <path d="M3 8.5v7l9 4.5 9-4.5v-7" />
    <path d="M12 13v8" />
  </svg>,
  // Lead & communicate
  <svg key="lead" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="7.5" cy="8" r="3" />
    <circle cx="17" cy="9.5" r="2.5" />
    <path d="M3 20c0-3 2-5 4.5-5S12 17 12 20" />
    <path d="M14 20c0-2.2 1.3-3.8 3-3.8S20 17.8 20 20" />
  </svg>,
  // Transform with AI
  <svg key="transform" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
    <path d="M12 8.5 13.3 11l2.7 1-2.7 1L12 15.5 10.7 13 8 12l2.7-1L12 8.5Z" />
  </svg>
];

/**
 * Home — a light, personal highlight of who Vincent is. The deep, work-heavy
 * material (console, delivery loop, case studies, role fit) lives on /work.
 */
export function LandingView({locale, posts = []}: LandingViewProps) {
  const c = getLandingContent(locale);

  return (
    <div className="lp">
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="lp-hero" aria-labelledby="lp-hero-title">
        <div className="lp-hero__inner">
          <div className="lp-hero__copy">
            <p className="lp-status">
              <span className="lp-status__dot" aria-hidden="true" />
              {c.hero.status}
            </p>

            {/* Name first — this is a personal brand, not a job posting. */}
            <p className="lp-hero__name">{c.hero.name}</p>

            <h1 id="lp-hero-title" className="lp-hero__headline">
              {c.hero.headline}{" "}
              <span className="lp-hero__accent">{c.hero.headlineAccent}</span>
            </h1>

            <p className="lp-hero__subhead">{c.hero.subhead}</p>

            {/* The three worlds I work across — a quiet line, not a title list. */}
            <ul className="lp-hero__roles" aria-label="I work across">
              {c.hero.roles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>

            <div className="lp-hero__actions">
              <a className="lp-btn lp-btn--primary" href={c.hero.primaryCta.href}>
                {c.hero.primaryCta.label}
              </a>
              <a className="lp-btn lp-btn--ghost" href={c.hero.secondaryCta.href}>
                {c.hero.secondaryCta.label}
              </a>
            </div>
          </div>

          <div className="lp-hero__portrait">
            <Portrait
              alt={c.hero.portraitAlt}
              caption={c.hero.portraitCaption}
            />
          </div>
        </div>
      </section>

      {/* ───────────────────────── Highlights ───────────────────────── */}
      <section className="lp-highlights" aria-label="At a glance">
        <div className="lp-highlights__inner">
          <dl className="lp-highlights__grid">
            {c.highlights.items.map((item) => (
              <div key={item.label} className="lp-highlight">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────────────────────── What I do ───────────────────────── */}
      <section className="lp-section lp-do" id="do" aria-labelledby="lp-do-title">
        <div className="lp-section__inner">
          <header className="lp-section__head">
            <p className="lp-eyebrow">{c.whatIDo.eyebrow}</p>
            <h2 id="lp-do-title" className="lp-section__title">
              {c.whatIDo.heading}
            </h2>
            <p className="lp-section__intro">{c.whatIDo.intro}</p>
          </header>

          <div className="lp-do__grid">
            {c.whatIDo.items.map((item, index) => (
              <article key={item.title} className="lp-do__card">
                <span className="lp-do__icon">{icons[index]}</span>
                <h3 className="lp-do__title">{item.title}</h3>
                <p className="lp-do__body">{item.body}</p>
                <ul className="lp-tags lp-tags--quiet">
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Skills ───────────────────────── */}
      <section
        className="lp-section lp-skills"
        id="skills"
        aria-labelledby="lp-skills-title"
      >
        <div className="lp-section__inner">
          <header className="lp-section__head">
            <p className="lp-eyebrow">{c.skills.eyebrow}</p>
            <h2 id="lp-skills-title" className="lp-section__title">
              {c.skills.heading}
            </h2>
            <p className="lp-section__intro">{c.skills.intro}</p>
          </header>

          <div className="lp-skills__grid">
            {c.skills.groups.map((group) => (
              <div key={group.title} className="lp-skills__group">
                <h3 className="lp-skills__group-title">{group.title}</h3>
                <ul className="lp-tags lp-tags--quiet">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Work preview ───────────────────────── */}
      <section className="lp-section lp-preview" id="work" aria-labelledby="lp-preview-title">
        <div className="lp-section__inner">
          <header className="lp-section__head lp-section__head--row">
            <div>
              <p className="lp-eyebrow">{c.workPreview.eyebrow}</p>
              <h2 id="lp-preview-title" className="lp-section__title">
                {c.workPreview.heading}
              </h2>
              <p className="lp-section__intro">{c.workPreview.intro}</p>
            </div>
            <a className="lp-link-cta" href={c.workPreview.cta.href}>
              {c.workPreview.cta.label}
              <span aria-hidden="true">→</span>
            </a>
          </header>

          <ul className="lp-preview__list">
            {c.workPreview.items.map((item) => (
              <li key={item.title} className="lp-preview__row">
                <a href={item.href} className="lp-preview__link">
                  <span className="lp-preview__kind">{item.kind}</span>
                  <span className="lp-preview__title">{item.title}</span>
                  <span className="lp-preview__one">{item.oneLiner}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────────────────── Writing / blog ───────────────────────── */}
      {posts.length > 0 && (
        <section
          className="lp-section lp-writing"
          id="writing"
          aria-labelledby="lp-writing-title"
        >
          <div className="lp-section__inner">
            <header className="lp-section__head lp-section__head--row">
              <div>
                <p className="lp-eyebrow">{c.writingPreview.eyebrow}</p>
                <h2 id="lp-writing-title" className="lp-section__title">
                  {c.writingPreview.heading}
                </h2>
                <p className="lp-section__intro">{c.writingPreview.intro}</p>
              </div>
              <a className="lp-link-cta" href={c.writingPreview.cta.href}>
                {c.writingPreview.cta.label}
                <span aria-hidden="true">→</span>
              </a>
            </header>

            <ul className="lp-writing__list">
              {posts.map((post) => (
                <li key={post.id} className="lp-writing__row">
                  <a
                    href={`/${locale}/writing/${post.slug}`}
                    className="lp-writing__link"
                  >
                    <span className="lp-writing__meta">
                      <time dateTime={post.publishedAt}>
                        {formatDate(post.publishedAt, locale)}
                      </time>
                      <span aria-hidden="true">·</span>
                      <span>
                        {post.readingMinutes} {c.writingPreview.minutesLabel}
                      </span>
                    </span>
                    <span className="lp-writing__title">{post.title}</span>
                    <span className="lp-writing__summary">{post.summary}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ───────────────────────── Personal note ───────────────────────── */}
      <section className="lp-section lp-personal" aria-labelledby="lp-personal-title">
        <div className="lp-section__inner lp-personal__inner">
          <p className="lp-eyebrow">{c.personal.eyebrow}</p>
          <h2 id="lp-personal-title" className="lp-personal__heading">
            {c.personal.heading}
          </h2>
          <p className="lp-personal__body">{c.personal.body}</p>
          <p className="lp-personal__note">{c.personal.note}</p>
        </div>
      </section>

      {/* ───────────────────────── Contact ───────────────────────── */}
      <section className="lp-contact" id="contact" aria-labelledby="lp-contact-title">
        <div className="lp-contact__inner">
          <p className="lp-eyebrow lp-eyebrow--accent">{c.contact.eyebrow}</p>
          <h2 id="lp-contact-title" className="lp-contact__title">
            {c.contact.heading}
          </h2>
          <p className="lp-contact__body">{c.contact.body}</p>

          <a
            className="lp-btn lp-btn--primary lp-btn--lg"
            href={c.contact.primary.href}
          >
            {c.contact.primary.label}
          </a>

          <ul className="lp-contact__links">
            {c.contact.links.map((link) => (
              <li key={link.label}>
                <span className="lp-contact__link-label">{link.label}</span>
                <a href={link.href}>{link.value}</a>
              </li>
            ))}
          </ul>

          <p className="lp-contact__availability">{c.contact.availability}</p>
        </div>
      </section>
    </div>
  );
}
