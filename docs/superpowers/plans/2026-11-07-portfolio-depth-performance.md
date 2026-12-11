# Portfolio Depth and Performance Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the deployed demonstration into an information-first portfolio that makes Vincent's work, point of view, and available evidence immediately legible while reducing public-page latency and client payload.

**Architecture:** Keep the existing Next.js App Router, Sanity repository boundary, bilingual document model, and Operator/Observer silhouette. Enrich the typed project summary used by collection pages, move public collection filtering into small client islands so published routes can prerender, and keep all unverified career/contact facts absent. Reduce the global client boundary and font payload, then verify the result against explicit content and performance budgets.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, next-intl routing, Sanity, Vitest, Playwright, CSS/Tailwind theme tokens.

**Spec:** `docs/superpowers/specs/2026-10-10-vincent-luu-portfolio-design.md`

## Global Constraints

- Preserve the identity `Vincent Luu — The Mindful Builder` and both `/en` and `/vi` experiences.
- Do not invent employers, titles, clients, metrics, qualifications, contact details, or career history.
- Keep demonstration projects and posts visibly identified as demonstration content.
- English and Vietnamese content remain independently publishable; never fall back across languages.
- Retain the original Operator/Observer silhouette as the single memorable visual interaction.
- Keep semantic structure, visible focus, keyboard support, reduced motion, and mobile layouts.
- Public content updates must become visible within five minutes without requiring a manual deployment.
- Target the English homepage at no more than 480 KB raw JavaScript and 120 KB raw fonts on a cold browser load.
- Do not stage, modify, or remove the nested untracked `portfolio/` directory.

## Design Direction

### Tokens

- Mineral paper `#F2F5F3`: cool page ground, avoiding the current warm editorial-template feel.
- Deep pine `#10221D`: primary text and structural anchors.
- Builder blue `#2457FF`: actions, focus, and the Operator layer.
- Recovery green `#A9C7B6`: reflective surfaces and the Observer layer.
- Signal ochre `#D7A52B`: sparse evidence markers only.
- Graphite `#66736E`: metadata and secondary copy.

Use variable Be Vietnam Pro for interface/headline text. Restrict Literata to article prose and short reflective passages so it is not loaded as a decorative default everywhere.

### Layout

All content stays left-aligned. The page behaves like a working field guide rather than a newspaper or a card dashboard:

```text
┌──────────────────────────────────────────────────────────┐
│ Vincent Luu                 Work Writing About Résumé VI │
├────────────────────────────────┬─────────────────────────┤
│ Mission + concise introduction │ Operator / Observer     │
│ Work / Writing actions         │ silhouette              │
├────────────────────────────────┴─────────────────────────┤
│ Practice map: 7 themes with plain-language descriptions │
├──────────────────────────────────────────────────────────┤
│ Selected work                                             │
│ Title + context      Role / decisions       Outcome       │
├───────────────────────────────┬──────────────────────────┤
│ Latest writing                │ Questions in progress    │
├───────────────────────────────┴──────────────────────────┤
│ Career facts (only if supplied) / working principles     │
├──────────────────────────────────────────────────────────┤
│ Contact destinations (only if supplied)                  │
└──────────────────────────────────────────────────────────┘
```

### Principles and uniqueness review

- Proof precedes philosophy: project context, Vincent's role, decisions, and outcome are visible before reflective sections.
- Information density comes from meaningful fields, not repeated cards, decorative labels, or oversized whitespace.
- Numbering appears only for genuinely sequential career timelines and case-study decisions.
- The silhouette is the one bold visual; other motion is limited to direct user interaction.
- Remove the generic broadsheet signals in the current implementation: `/ 01` eyebrows, ornamental rules, and large empty editorial gutters.
- This direction remains specific to the brief by combining a builder's evidence ledger with the Operator/Observer duality; the same layout would not be the default for a designer, photographer, or SaaS landing page.

## Review Focus

- A project with no approved outcome must omit the outcome block without collapsing the work row or inventing a result; Task 1 adds this mapper/component case.
- An empty résumé must not publish an internal/editorial warning on Home; Task 2 verifies the career section is absent.
- `?translation=unavailable` and topic/query parameters must still initialize the correct collection state after prerendering; Task 3 adds URL-state tests.
- Removing the global next-intl client provider must not break locale navigation or the locale preference cookie; Task 4 retains and extends switcher tests.
- Vietnamese diacritics must render from self-hosted fonts without fallback layout shift; Task 4 includes a production browser check for `/vi`.

---

### Task 1: Expose useful project evidence in the public view model

**Files:**
- Modify: `src/lib/content/types.ts`
- Modify: `src/lib/content/schemas.ts`
- Modify: `src/lib/content/demo/data.ts`
- Modify: `src/sanity/lib/raw-types.ts`
- Modify: `src/sanity/lib/mapper.ts`
- Test: `src/sanity/lib/mapper.test.ts`
- Test: `src/lib/content/demo/repository.test.ts`

**Interfaces:**
- Produces: `ProjectSummary` fields `dateRange: string | null`, `role: string`, and `outcome: string | null`.
- Produces: `mapProject(raw): Project` and `mapProjectSummary(raw): ProjectSummary` that clean and validate those fields.
- Consumes: existing Sanity `PROJECT_PROJECTION` values and bilingual demonstration project fixtures.

- [ ] **Step 1: Write failing mapper and demo-repository tests**

Assert that a project summary preserves `dateRange`, `role`, and `outcome`; assert that an absent/blank approved outcome maps to `null` rather than display copy.

- [ ] **Step 2: Run the focused tests and verify they fail**

Run: `npm test -- src/sanity/lib/mapper.test.ts src/lib/content/demo/repository.test.ts`

Expected: FAIL because `ProjectSummary` does not expose the evidence fields.

- [ ] **Step 3: Extend the project summary contract and mappers**

Add the exact fields above to the typed/Zod/raw contracts, populate bilingual demo records, and normalize an unavailable outcome to `null` without synthesizing content.

- [ ] **Step 4: Run the focused tests and verify they pass**

Run: `npm test -- src/sanity/lib/mapper.test.ts src/lib/content/demo/repository.test.ts`

Expected: both files pass.

- [ ] **Step 5: Commit**

```bash
git add src/lib/content/types.ts src/lib/content/schemas.ts src/lib/content/demo/data.ts src/sanity/lib/raw-types.ts src/sanity/lib/mapper.ts src/sanity/lib/mapper.test.ts src/lib/content/demo/repository.test.ts
git commit -m "feat(content): expose project evidence summaries"
```

### Task 2: Make Home and Work read as a complete portfolio

**Files:**
- Create: `src/components/home/practice-map.tsx`
- Create: `src/components/home/practice-map.test.tsx`
- Modify: `src/components/home/home-view.tsx`
- Modify: `src/components/home/hero.tsx`
- Modify: `src/components/home/selected-work.tsx`
- Modify: `src/components/home/career-preview.tsx`
- Modify: `src/components/home/home-view.test.tsx`
- Modify: `src/components/work/work-index.tsx`
- Modify: `src/components/work/work-index.test.tsx`
- Modify: `messages/en.json`
- Modify: `messages/vi.json`
- Modify: `src/app/globals.css`

**Interfaces:**
- Consumes: enriched `ProjectSummary` from Task 1 and existing localized `Topic[]`, `Profile`, `Resume`, and settings links.
- Produces: `PracticeMap({heading, topics}: {heading: string; topics: Topic[]})`.
- Produces: evidence-led `SelectedWork` and `WorkIndex` rows that render role and optional outcome.
- Produces: `CareerPreview` returning `null` when both experience and education are empty.

- [ ] **Step 1: Write failing presentation tests**

Assert all seven practice topics and descriptions render; selected work renders role and approved outcome; missing outcome is omitted; Home omits the career section when no verified history exists; demo badges remain visible.

- [ ] **Step 2: Run the focused component tests and verify they fail**

Run: `npm test -- src/components/home/practice-map.test.tsx src/components/home/home-view.test.tsx src/components/work/work-index.test.tsx`

Expected: FAIL for the new information hierarchy and evidence fields.

- [ ] **Step 3: Implement the field-guide hierarchy and bilingual interface copy**

Add the practice map immediately after Hero, place Selected Work before reflective questions, enrich project rows with role/outcome, remove decorative collection numbering, and omit public editorial warnings for unsupplied career facts.

- [ ] **Step 4: Apply the revised token and responsive layout system**

Update the CSS variables and affected selectors only. Preserve focus/reduced-motion rules, keep line lengths below 80 characters, and keep the silhouette as the only continuously interactive visual.

- [ ] **Step 5: Run focused tests and capture desktop/mobile local screenshots**

Run: `npm test -- src/components/home/practice-map.test.tsx src/components/home/home-view.test.tsx src/components/work/work-index.test.tsx`

Expected: all focused tests pass; screenshots show proof before philosophy at 1440 px and 390 px.

- [ ] **Step 6: Commit**

```bash
git add src/components/home src/components/work/work-index.tsx src/components/work/work-index.test.tsx messages/en.json messages/vi.json src/app/globals.css
git commit -m "feat(portfolio): lead with work and practice evidence"
```

### Task 3: Prerender public collections and refresh published CMS content

**Files:**
- Create: `src/lib/content/url-state.ts`
- Create: `src/lib/content/url-state.test.ts`
- Modify: `src/app/[locale]/work/page.tsx`
- Modify: `src/app/[locale]/writing/page.tsx`
- Modify: `src/components/work/work-index.tsx`
- Modify: `src/components/writing/writing-index.tsx`
- Modify: `src/sanity/lib/fetch-policy.ts`
- Modify: `src/sanity/lib/fetch-policy.test.ts`

**Interfaces:**
- Produces: `readCollectionUrlState(searchParams: URLSearchParams): {query: string; topic: TopicKey | "all"; translationUnavailable: boolean}`.
- Produces: public Work/Writing pages that use `getPublishedContentRepository()` and do not consume route-level `searchParams`.
- Produces: published Sanity fetch policy `next: {revalidate: 300, tags}`.

- [ ] **Step 1: Write failing URL-state and cache-policy tests**

Cover valid/invalid topics, repeated parameters, translation fallback, empty query, and the exact 300-second published revalidation value.

- [ ] **Step 2: Run the focused tests and verify they fail**

Run: `npm test -- src/lib/content/url-state.test.ts src/sanity/lib/fetch-policy.test.ts`

Expected: FAIL because URL parsing is route-local and published fetches never revalidate.

- [ ] **Step 3: Implement shared client URL state and move request-bound state out of pages**

Use `useSearchParams()` only inside the Work/Writing client islands. Keep all Sanity reads in Server Components through `getPublishedContentRepository()` and wrap URL-dependent islands in `Suspense` where required by Next.js 16.

- [ ] **Step 4: Set published content revalidation to 300 seconds**

Keep draft queries uncached and authenticated; change only the published fetch policy.

- [ ] **Step 5: Verify unit tests and production route classification**

Run: `npm test -- src/lib/content/url-state.test.ts src/sanity/lib/fetch-policy.test.ts`

Run: `npm run build`

Expected: tests pass; `/[locale]/work` and `/[locale]/writing` are prerendered rather than request-time functions, while detail routes remain correct.

- [ ] **Step 6: Commit**

```bash
git add src/lib/content/url-state.ts src/lib/content/url-state.test.ts src/app/[locale]/work/page.tsx src/app/[locale]/writing/page.tsx src/components/work/work-index.tsx src/components/writing/writing-index.tsx src/sanity/lib/fetch-policy.ts src/sanity/lib/fetch-policy.test.ts
git commit -m "perf(content): prerender public collections"
```

### Task 4: Reduce global client and font payload

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `src/app/[locale]/layout.tsx`
- Modify: `src/components/layout/site-header.tsx`
- Modify: `src/components/layout/mobile-menu.tsx`
- Modify: `src/components/layout/locale-switcher.tsx`
- Modify: `src/components/layout/locale-switcher.test.tsx`
- Modify: `src/app/globals.css`

**Interfaces:**
- Consumes: explicit localized labels already resolved by Server Components.
- Produces: header/mobile links built from `getLocalePath()` without requiring a page-wide `NextIntlClientProvider`.
- Produces: one variable Be Vietnam Pro import replacing four static-weight imports.

- [ ] **Step 1: Extend locale navigation tests before removing the provider**

Assert the switcher keeps locale-specific href, `hreflang`, missing-translation state, and the one-year non-sensitive locale cookie without a next-intl client context.

- [ ] **Step 2: Run the focused test and record the passing baseline**

Run: `npm test -- src/components/layout/locale-switcher.test.tsx`

Expected: PASS before refactoring.

- [ ] **Step 3: Replace page-wide client internationalization with explicit route props**

Remove `NextIntlClientProvider` from the locale layout, keep the small locale-target context only where needed, and use localized `next/link` hrefs in the mobile/header client boundary.

- [ ] **Step 4: Replace four static Be Vietnam Pro weights with the variable package**

Install `@fontsource-variable/be-vietnam-pro`, remove `@fontsource/be-vietnam-pro`, import the variable weight CSS once, and preserve the existing family name through CSS variables.

- [ ] **Step 5: Verify behavior and payload budgets**

Run: `npm test -- src/components/layout/locale-switcher.test.tsx`

Run: `npm run build`

Run the existing Playwright screenshot/HAR workflow against `/en` and `/vi`; sum cold-load static resources.

Expected: navigation tests pass; Vietnamese diacritics render; homepage raw JS is at most 480 KB and raw fonts at most 120 KB.

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json src/app/[locale]/layout.tsx src/components/layout/site-header.tsx src/components/layout/mobile-menu.tsx src/components/layout/locale-switcher.tsx src/components/layout/locale-switcher.test.tsx src/app/globals.css
git commit -m "perf(frontend): reduce global client payload"
```

### Task 5: Verify, document the remaining content dependency, and publish

**Files:**
- Modify: `README.md`
- Modify: `docs/runbooks/sanity-setup.md`
- Modify: `tests/e2e/public-portfolio.spec.ts`
- Modify: `tests/e2e/responsive.spec.ts`

**Interfaces:**
- Consumes: all public behavior and performance budgets from Tasks 1–4.
- Produces: browser coverage for evidence-first Home/Work in both locales and documentation that real résumé/contact facts must be supplied through Sanity.

- [ ] **Step 1: Add failing end-to-end assertions**

Assert the seven-topic practice map, evidence-led selected work, no public internal résumé warning, bilingual navigation, and mobile information order.

- [ ] **Step 2: Run the focused browser tests and verify the new assertions fail before final wiring**

Run: `npm run test:e2e -- tests/e2e/public-portfolio.spec.ts tests/e2e/responsive.spec.ts`

Expected: at least the new evidence/order assertions fail before the final fixture/UI wiring, then pass after it.

- [ ] **Step 3: Document content ownership and the production update window**

State that real employers, achievements, résumé PDF, social links, and contact destinations must be entered/approved by Vincent in Studio; document the five-minute public refresh guarantee.

- [ ] **Step 4: Run the complete verification suite**

Run: `npm test`

Run: `npm run lint`

Run: `npm run typecheck`

Run: `npm run build`

Run: `npm run test:e2e`

Expected: all commands exit 0.

- [ ] **Step 5: Perform visual and performance review**

Capture full-page desktop and mobile screenshots for `/en`, `/vi`, `/en/work`, and `/en/writing`; verify no overflow, duplicate content, generic empty warnings, or focus regressions. Record the final HAR JS/font totals and compare them with the budgets.

- [ ] **Step 6: Commit, push `main`, and verify Vercel production**

```bash
git add README.md docs/runbooks/sanity-setup.md tests/e2e/public-portfolio.spec.ts tests/e2e/responsive.spec.ts
git commit -m "docs(portfolio): document verified content workflow"
git push origin main
```

Expected: Vercel deploys the pushed `main` SHA to production; `/en`, `/vi`, Work, Writing, Résumé, and `/studio` return 200 and show the new layout.

## Self-review result

- Spec coverage: Home, Work, Writing, Résumé empty state, bilingual behavior, CMS freshness, accessibility, performance, and production verification are assigned to Tasks 1–5.
- Step scan: each implementation task has a failing test, focused implementation, verification, and commit boundary.
- Type consistency: `ProjectSummary.dateRange`, `.role`, and `.outcome` are introduced once in Task 1 and consumed unchanged in Task 2.
- Review focus: each listed failure mode is pinned to a named task and test.
- Proportion: the plan records cross-file decisions and exact contracts without embedding component implementations.
