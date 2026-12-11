# FDE Portfolio Review — Problems & Solutions

A brutal, benchmark-driven review of this portfolio against the best public
forward-deployed-engineer (FDE) portfolios, with concrete fixes. Style goal:
**simple, convincing, concise.**

_Reviewed: 2026-12-11 · Branch: `feat/portfolio-personal-brand`_

---

## What the best FDE portfolios do (benchmark)

Five strong public examples were reviewed:

- [Vamsi Alla](https://vamsialla.com/) — best overall: staged client engagement,
  live apps + eval harness, audience-routed "Start here", honest metrics.
- [Shadman Arko](https://shadmanarko.github.io/) — densest proof: 6 case studies
  with hard numbers, live demos, deep stack.
- [Shashank Agasimani](https://styloo007.github.io/) — clearest embedded-FDE
  story with real architecture diagrams.
- [Robin Ding](https://yuxuan-ding.github.io/) — one concrete customer story with
  a measured outcome and clean handoff.
- [Prayas Jain](https://prayas17.github.io/portfolio/) — complete, easy contact.

**The winning pattern:** named deployment → customer context → the constraint
you fought → a measured outcome → a verifiable artifact (demo/repo) → honest
caveats. Visual polish matters, but never substitutes for proof.

> Caveat: every metric on those sites is self-reported; this review judges
> presentation, not audited results.

---

## Already shipped (2026-12-11)

The case-study structure now matches the FDE pattern. Three fields were added
end-to-end (Sanity schema → GROQ → mapper → domain type → zod → demo data →
i18n → view → CSS → tests):

- **`constraints[]`** — the real-world limits worked under.
- **`metrics[]`** — structured `{label, value, caveat}`, rendered as a scannable
  results grid.
- **`handoff`** — what happened after you left / who owns it now.

Detail page order: Context → Role → Decisions → Constraints → Outcome →
Measured results → Reflection → Handoff. Verified: typecheck, lint, Sanity
schema validate, and 147/147 unit tests pass.

**The structure is built and tested — it is waiting for real content.**

---

## Problems & Solutions (ranked by value)

### Proof — the biggest hole

| # | Problem | Solution |
|---|---------|----------|
| 1 | 100% demonstration content (README admits it). Recruiters bounce at "Demonstration outcome". | Replace 2–3 demos with real work this week; ship the rest later. |
| 2 | Zero real numbers — no metric is yours. | One true "cut X from 40h to 6h" beats ten frameworks. |
| 3 | No verifiable artifacts (no live demo / repo on any case). | One checkable link per project. Turns claims into proof. |
| 4 | No named context — everything is "a hypothetical team". | Name the company/domain, or "a Series-A fintech". Specificity reads as real. |
| 5 | No failure or tradeoff shown. | One "what I'd do differently" line makes every claim more credible. |

### Positioning

| # | Problem | Solution |
|---|---------|----------|
| 6 | "The Mindful Builder" is a vibe, not a role. | Lead with "I embed with customers and ship X." |
| 7 | No one-line value prop above the fold. | A recruiter should know your role in 3 seconds. |
| 8 | No target role stated (FDE? full-stack?). | Say it plainly. Ambiguity makes you easy to skip. |
| 9 | Bilingual EN/VI unframed as an asset. | Make it an explicit "deliver across VN + English markets" selling point, not just a toggle. |

### Recruiter conversion

| # | Problem | Solution |
|---|---------|----------|
| 10 | No audience routing. | Add a "Start here" answering role, proof, contact in one screen. |
| 11 | Contact likely buried in footer/about. | Email + LinkedIn + résumé one click from the hero. |
| 12 | No calendar / intro-call link. | A "book 15 min" link lowers the cost of reaching you to near zero. |
| 13 | Résumé is a route, not a download. | Offer a real one-page PDF; recruiters forward PDFs, not URLs. |
| 14 | No social proof (testimonial / reference / logo). | One quote from a manager/client outweighs a paragraph of self-description. |

### Technical credibility

| # | Problem | Solution |
|---|---------|----------|
| 15 | No architecture shown. | One diagram (even hand-drawn) per flagship project. |
| 16 | No GitHub presence surfaced. | Link it; pin 3 repos that match your pitch. |
| 17 | No "how I work" section. | 3 lines on how you scope, decide build-vs-buy, hand off. Judgment lives here. |
| 18 | Writing section unproven as substance. | One genuinely technical post beats five reflective ones for hiring signal. |

### Design / UX

| # | Problem | Solution |
|---|---------|----------|
| 19 | Risk of reading templated/generic. | Strong type system + mono for metrics/system names; evidence as the visual hero, not gradients. |
| 20 | No visual proof (no product screenshots). | A real screenshot per case beats any animation. |
| 21 | Metrics weren't scannable (fixed by the new grid). | Populate it with real numbers to make it count. |
| 22 | Site speed unconfirmed. | For an FDE, the site is a work sample: instant load, flawless on mobile. |

### Meta

| # | Problem | Solution |
|---|---------|----------|
| 23 | No dated "currently" / availability signal. | "Open to FDE roles, available Feb 2027" tells recruiters to act now. |
| 24 | No evidence demo content will ever be replaced. | Ship one real case study today; momentum beats a perfect empty shell. |

---

## Do this first

Swap the `decision-journal` demo for one **real** deployment:

1. **Context** — name the domain (even anonymized: "a Series-A logistics team").
2. **Constraint** — the real limit you fought (data access, security, no budget).
3. **Metric** — one true number with its honest caveat.
4. **Handoff** — who owns it now, and whether it stuck.

The schema, page layout, and tests are ready. It only needs real content.

---

## Recruiter-view additions (how to actually impress)

The review above fixes a builder's checklist. This section looks at the page the
way a recruiter or hiring manager does: a 6-second scan, a silent yes/no, and —
for an FDE specifically — one question the review never answers:
**can this person run a customer call?** Communication *is* the FDE job, and your
portfolio is the first live demo of it.

> **Positioning rule (home vs `/work/fde`).** The landing page stays general and
> human — a tech person who solves problems mindfully, connects the dots, and
> creates value. It must *not* read as an FDE sales pitch. The FDE-specific
> value prop, role statement, and case studies live at **`/work/fde`**, linked
> from the homepage. So every "lead with FDE" item below (and #6–#8, #10 above)
> targets `/work/fde`; the home hero leads with the broad problem-solver identity
> and routes recruiters *to* the FDE page.

### The two things that actually move a decision

1. **Proof you can face a customer.** The whole review proves you can build. None
   of it proves you can explain, scope, and earn trust in a room — the exact
   thing an FDE is hired for. Fix this and you leapfrog portfolios with more code.
2. **The site is a graded work sample.** For an AI-native FDE, a fast, polished,
   open-sourced site that *does* something is worth more than any claim printed on
   it. Make the medium the message.

### New, ranked by impact ÷ effort

| # | Add | Why a recruiter cares | Effort |
|---|-----|-----------------------|--------|
| A | **One 60–90s Loom walkthrough** of a project — you, talking, screen-sharing the build and the tradeoff. | Proves client-facing communication and English fluency in one artifact. This is the single highest-signal thing a VN-based candidate can add for an international FDE role. | Low |
| B | **One live, embedded working demo on the page** (not a link) — e.g. an "ask my portfolio" RAG box or a tiny AI tool. | On-brand for the AI-native redesign; a thing that *runs* beats ten screenshots. The medium proves the skill. | Med |
| C | **Two scan tests, two pages.** *Home* above-fold: name · the "solve problems mindfully / connect dots / create value" line · "available Feb 2027" · email/LinkedIn/PDF + a clear route to `/work/fde`. *`/work/fde`* above-fold: the one-line FDE value prop · proof · contact. | Recruiters decide in ~6s on each page. Home must earn the click; `/work/fde` must close. Sharpens #7/#10/#11/#23 without turning the homepage into a résumé. | Low |
| D | **Speak the buyer's language**: reframe each metric as money / time / risk, not tech. "Cut onboarding 40h→6h = ~$X/quarter." | Hiring managers forward business outcomes, not architecture. Reframes #2 so numbers land with non-engineers. | Low |
| E | **Objection-pre-empt FAQ** (3–4 lines): availability, remote/timezone, relocation/visa, client-call language. | These are silent disqualifiers. Answering them up front removes the reasons a recruiter passes without replying. | Low |
| F | **"My portfolio is my code sample."** Link the repo from the hero + publish the real Lighthouse/CWV score. | Lets a skeptical engineer read your actual code and see the site is genuinely fast — turning #16+#22 into active proof instead of a claim. | Low |
| G | **Name-search hygiene**: a real OG share image, a photo, and a LinkedIn that matches the site word-for-word. | The first thing a recruiter does is Google you and open the link in Slack. A broken/absent OG card or mismatched LinkedIn reads as careless. | Low |
| H | **Ship one real case today, labelled honestly** — momentum over a perfect empty shell. Keep remaining demos explicitly tagged "capability demo," not disguised as real. | Honest labelling + one real artifact beats a site that silently pretends. Recruiters forgive "in progress"; they don't forgive feeling misled. | Med |
| I | **Tie the Operator/Observer silhouette to a real capability**, not just a vibe. One line linking the visual to how you actually work. | Gives them one concrete thing to remember you by in a stack of 40 tabs. Turns design into recall. | Low |

### If you only do three things this week

1. **A (Loom)** — the one artifact no other local candidate will have.
2. **C (above-fold scan)** — makes the first 6 seconds work for you.
3. **H (one real case)** — converts the biggest trust hole into proof.

Everything else compounds, but these three change the first impression and the
one question the current review leaves unanswered.

---

## Cleanup note

A stray gitignored clone at `./portfolio/` (`github.com/baysavevl/portfolio`)
was being swept into typecheck; it is now excluded in `tsconfig.json`. Consider
deleting that nested folder entirely.
