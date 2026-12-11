import "server-only";
import type {Locale} from "@/i18n/locale";
import {getLandingContent} from "@/lib/landing/content";

/**
 * Builds the grounding context for the concierge chatbot from the SAME typed
 * landing content the site renders — so the bot can only state facts that are
 * already published, and never drifts or invents. Keep this a plain string the
 * model reads as read-only knowledge, not instructions.
 */
export function buildKnowledge(locale: Locale): string {
  const c = getLandingContent(locale);

  const lines: string[] = [];
  lines.push(`# ${c.hero.name}`);
  lines.push(c.seo.description);
  lines.push("");
  lines.push("## Positioning");
  lines.push(c.hero.subhead);
  lines.push(`Availability: ${c.hero.status}`);
  lines.push("");

  lines.push("## What he does");
  for (const item of c.whatIDo.items) {
    lines.push(`- ${item.title}: ${item.body}`);
  }
  lines.push("");

  lines.push("## Skills");
  for (const group of c.skills.groups) {
    lines.push(`- ${group.title}: ${group.items.join(", ")}`);
  }
  lines.push("");

  lines.push("## Representative work");
  for (const item of c.work.cases) {
    lines.push(`- ${item.title} (${item.kind})`);
    lines.push(`  Problem: ${item.problem}`);
    lines.push(`  Approach: ${item.move}`);
    lines.push(`  Outcome: ${item.outcome}`);
    lines.push(`  Stack: ${item.stack.join(", ")}`);
  }
  lines.push("");

  lines.push("## Role fit (FDE)");
  for (const row of c.fit.rows) {
    lines.push(`- [${row.level}] ${row.need} — ${row.evidence}`);
  }
  lines.push("");

  lines.push("## How he works");
  lines.push(c.personal.body);
  lines.push("");

  lines.push("## Contact");
  for (const link of c.contact.links) {
    lines.push(`- ${link.label}: ${link.value} (${link.href})`);
  }
  lines.push(c.contact.availability);

  return lines.join("\n");
}

/** Pages the bot may route a visitor to, with locale-prefixed hrefs. */
export function siteMap(locale: Locale): Array<{href: string; what: string}> {
  const p = (slug: string) => `/${locale}${slug}`;
  return [
    {href: p(""), what: "Home — who Vincent is, at a glance"},
    {href: p("/work/fde"), what: "Forward Deployed Engineer page — value prop, proof, deep case studies, role fit"},
    {href: p("/work"), what: "All selected work / projects"},
    {href: p("/writing"), what: "Writing — notes on engineering and applied AI"},
    {href: p("/about"), what: "About Vincent"},
    {href: p("/resume"), what: "Résumé / CV"}
  ];
}
