import {DeploymentConsole} from "@/components/landing/deployment-console";
import type {Locale} from "@/i18n/locale";
import {getLandingContent} from "@/lib/landing/content";

interface WorkDeepDiveProps {
  locale: Locale;
}

/**
 * The deep, work-heavy material — moved off the personal home page and shown at
 * the top of /work: how Vincent scopes a problem (interactive console), the
 * delivery loop, representative engagements, strengths, and an honest role-fit read.
 */
export function WorkDeepDive({locale}: WorkDeepDiveProps) {
  const c = getLandingContent(locale);

  return (
    <div className="lp lp--embedded">
      {/* Intro + live console */}
      <section className="lp-section lp-workhead" id="console" aria-labelledby="lp-wi-title">
        <div className="lp-section__inner">
          <header className="lp-section__head">
            <p className="lp-eyebrow">{c.workIntro.eyebrow}</p>
            <h2 id="lp-wi-title" className="lp-section__title">
              {c.workIntro.heading}
            </h2>
            <p className="lp-section__intro">{c.workIntro.intro}</p>
          </header>

          <DeploymentConsole copy={c.hero.console} />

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

      {/* Deploy loop */}
      <section className="lp-section lp-deploy" id="deploy" aria-labelledby="lp-deploy-title">
        <div className="lp-section__inner">
          <header className="lp-section__head">
            <p className="lp-eyebrow">{c.deploy.eyebrow}</p>
            <h2 id="lp-deploy-title" className="lp-section__title">
              {c.deploy.heading}
            </h2>
            <p className="lp-section__intro">{c.deploy.intro}</p>
          </header>

          <ol className="lp-steps">
            {c.deploy.steps.map((step) => (
              <li key={step.phase} className="lp-step">
                <span className="lp-step__phase" aria-hidden="true">
                  {step.phase}
                </span>
                <h3 className="lp-step__title">{step.title}</h3>
                <p className="lp-step__body">{step.body}</p>
                <ul className="lp-step__artifacts">
                  {step.artifacts.map((artifact) => (
                    <li key={artifact}>{artifact}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Representative engagements */}
      <section className="lp-section lp-work" id="engagements" aria-labelledby="lp-eng-title">
        <div className="lp-section__inner">
          <header className="lp-section__head">
            <p className="lp-eyebrow">{c.work.eyebrow}</p>
            <h2 id="lp-eng-title" className="lp-section__title">
              {c.work.heading}
            </h2>
            <p className="lp-section__intro">{c.work.intro}</p>
          </header>

          <div className="lp-cases">
            {c.work.cases.map((item) => (
              <article key={item.title} className="lp-case">
                <div className="lp-case__top">
                  <span className="lp-case__kind">{item.kind}</span>
                  <span className="lp-case__badge" data-verified={item.verified}>
                    {item.verified ? c.work.verifiedLabel : c.work.draftLabel}
                  </span>
                </div>
                <h3 className="lp-case__title">{item.title}</h3>
                <p className="lp-case__problem">{item.problem}</p>
                <p className="lp-case__move">{item.move}</p>
                <p className="lp-case__outcome">{item.outcome}</p>
                <ul className="lp-tags">
                  {item.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="lp-section lp-strengths" id="strengths" aria-labelledby="lp-str-title">
        <div className="lp-section__inner">
          <header className="lp-section__head">
            <p className="lp-eyebrow">{c.pillars.eyebrow}</p>
            <h2 id="lp-str-title" className="lp-section__title">
              {c.pillars.heading}
            </h2>
            <p className="lp-section__intro">{c.pillars.intro}</p>
          </header>

          <div className="lp-pillars">
            {c.pillars.items.map((pillar) => (
              <article key={pillar.id} className="lp-pillar">
                <h3 className="lp-pillar__title">{pillar.title}</h3>
                <p className="lp-pillar__body">{pillar.body}</p>
                <ul className="lp-tags lp-tags--quiet">
                  {pillar.proof.map((proof) => (
                    <li key={proof}>{proof}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Role fit */}
      <section className="lp-section lp-fit" id="fit" aria-labelledby="lp-fit-title">
        <div className="lp-section__inner">
          <header className="lp-section__head">
            <p className="lp-eyebrow">{c.fit.eyebrow}</p>
            <h2 id="lp-fit-title" className="lp-section__title">
              {c.fit.heading}
            </h2>
            <p className="lp-section__intro">{c.fit.intro}</p>
          </header>

          <ul className="lp-fit__rows">
            {c.fit.rows.map((row) => (
              <li key={row.need} className="lp-fit__row" data-level={row.level}>
                <span className="lp-fit__dot" aria-hidden="true" />
                <span className="lp-fit__need">{row.need}</span>
                <span className="lp-fit__evidence">{row.evidence}</span>
              </li>
            ))}
          </ul>

          <ul className="lp-fit__legend" aria-hidden="true">
            <li data-level="strong">
              <span className="lp-fit__dot" />
              {c.fit.legend.strong}
            </li>
            <li data-level="transferable">
              <span className="lp-fit__dot" />
              {c.fit.legend.transferable}
            </li>
            <li data-level="growing">
              <span className="lp-fit__dot" />
              {c.fit.legend.growing}
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
