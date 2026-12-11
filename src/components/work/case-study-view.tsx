import NextLink from "next/link";
import enMessages from "../../../messages/en.json";
import viMessages from "../../../messages/vi.json";
import {DemoBadge} from "@/components/content/demo-badge";
import {LocaleSwitchTarget} from "@/components/layout/locale-switch-context";
import {getLocalePath, type Locale} from "@/i18n/locale";
import type {LocaleSwitchTarget as LocaleSwitchTargetValue} from "@/lib/content/translation";
import type {Project, Topic} from "@/lib/content/types";

interface CaseStudyViewProps {
  locale: Locale;
  project: Project;
  topics: Topic[];
  localeSwitchTarget: LocaleSwitchTargetValue;
}

export function CaseStudyView({
  locale,
  project,
  topics,
  localeSwitchTarget
}: CaseStudyViewProps) {
  const messages = locale === "vi" ? viMessages : enMessages;
  const topicLabels = new Map(topics.map((topic) => [topic.key, topic.label]));

  type Section =
    | {kind: "prose"; key: string; label: string; content: string}
    | {kind: "list"; key: string; label: string; items: string[]}
    | {
        kind: "metrics";
        key: string;
        label: string;
        items: Project["metrics"];
      };

  const sections: Section[] = [
    {kind: "prose", key: "context", label: messages.work.context, content: project.context},
    {kind: "prose", key: "role", label: messages.work.role, content: project.role},
    {kind: "list", key: "decisions", label: messages.work.decisions, items: project.decisions},
    {
      kind: "list",
      key: "constraints",
      label: messages.work.constraints,
      items: project.constraints
    },
    {kind: "prose", key: "outcome", label: messages.work.outcome, content: project.outcome},
    ...(project.metrics.length > 0
      ? [
          {
            kind: "metrics" as const,
            key: "metrics",
            label: messages.work.metrics,
            items: project.metrics
          }
        ]
      : []),
    {
      kind: "prose",
      key: "reflection",
      label: messages.work.reflection,
      content: project.reflection
    },
    {kind: "prose", key: "handoff", label: messages.work.handoff, content: project.handoff}
  ];

  return (
    <article className="case-study-page">
      <LocaleSwitchTarget target={localeSwitchTarget} />
      <header className="case-study-header">
        <NextLink href={getLocalePath(locale, "work")} className="text-link">
          ← {messages.work.back}
        </NextLink>
        <div className="case-study-header__meta">
          {project.isDemo ? <DemoBadge locale={locale} /> : null}
          <ul className="topic-list" aria-label={messages.work.title}>
            {project.topics.map((topic) => (
              <li key={topic}>{topicLabels.get(topic) ?? topic}</li>
            ))}
          </ul>
        </div>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
      </header>

      <div className="case-study-sections">
        {sections.map((section, index) => (
          <section key={section.key} className="case-study-section">
            <p aria-hidden="true">{String(index + 1).padStart(2, "0")}</p>
            <h2>{section.label}</h2>
            {section.kind === "prose" ? (
              <div className="reading-measure">{section.content}</div>
            ) : null}
            {section.kind === "list" ? (
              <ol className="case-study-decisions reading-measure">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            ) : null}
            {section.kind === "metrics" ? (
              <dl className="case-study-metrics">
                {section.items.map((metric) => (
                  <div key={metric.label} className="case-study-metric">
                    <dt>{metric.value}</dt>
                    <dd>
                      <span className="case-study-metric__label">
                        {metric.label}
                      </span>
                      {metric.caveat ? (
                        <span className="case-study-metric__caveat">
                          {metric.caveat}
                        </span>
                      ) : null}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </section>
        ))}
      </div>

      <footer className="article-footer">
        <NextLink href={getLocalePath(locale, "work")} className="text-link">
          ← {messages.work.back}
        </NextLink>
      </footer>
    </article>
  );
}
