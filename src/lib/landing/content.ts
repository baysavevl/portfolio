import type {Locale} from "@/i18n/locale";

/**
 * Forward Deployed Engineer landing content — single source of truth for the
 * redesigned home page. Fully typed + bilingual so it stays decoupled from the
 * Sanity CMS contract (which still powers /writing, /work, /about, /resume).
 *
 * ──────────────────────────────────────────────────────────────────────────
 * VERIFY BEFORE LAUNCH — replace / confirm the values tagged `VERIFY:` below.
 * They are drawn from Vincent's own public sites, but hard numbers and contact
 * details should be confirmed as factual before this goes to recruiters.
 * ──────────────────────────────────────────────────────────────────────────
 */

export interface ConsoleScenario {
  /** Short selector label (the ambiguous problem, as a customer would say it). */
  id: string;
  prompt: string;
  /** The scoped system Vincent would deploy, rendered as console "output". */
  firstWorkflow: string;
  integration: string;
  guardrail: string;
  metric: string;
  /** Reasoning trace steps — proves the FDE thinking, not a black box. */
  trace: string[];
}

export interface Metric {
  value: string;
  label: string;
  note?: string;
}

export interface DeployStep {
  phase: string;
  title: string;
  body: string;
  artifacts: string[];
}

export interface WorkCase {
  kind: string;
  title: string;
  problem: string;
  move: string;
  outcome: string;
  stack: string[];
  /** Keep false until the impact numbers are verified & approved. */
  verified: boolean;
}

export interface Pillar {
  id: string;
  title: string;
  body: string;
  proof: string[];
}

export interface FitRow {
  need: string;
  evidence: string;
  /** "strong" | "transferable" | "growing" — drives the status dot colour. */
  level: "strong" | "transferable" | "growing";
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
}

export interface LandingContent {
  seo: {title: string; description: string};
  nav: {
    items: Array<{label: string; href: string}>;
    cta: {label: string; href: string};
  };
  hero: {
    status: string;
    name: string;
    roles: string[];
    headline: string;
    headlineAccent: string;
    subhead: string;
    primaryCta: {label: string; href: string};
    secondaryCta: {label: string; href: string};
    portraitAlt: string;
    portraitCaption: string;
    console: {
      title: string;
      statusLabel: string;
      promptLabel: string;
      pickLabel: string;
      outputLabels: {
        workflow: string;
        integration: string;
        guardrail: string;
        metric: string;
        trace: string;
      };
      scenarios: ConsoleScenario[];
      footnote: string;
    };
  };
  // ── Home (light, personal) ──
  highlights: {items: Array<{label: string; value: string}>};
  whatIDo: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: Array<{title: string; body: string; tags: string[]}>;
  };
  // Skills grouped for quick scanning (chips), not a dense wall of tech names.
  skills: {
    eyebrow: string;
    heading: string;
    intro: string;
    groups: Array<{title: string; items: string[]}>;
  };
  workPreview: {
    eyebrow: string;
    heading: string;
    intro: string;
    cta: {label: string; href: string};
    items: Array<{kind: string; title: string; oneLiner: string; href: string}>;
  };
  // Chrome for the home "Writing" teaser — the posts themselves come from the
  // CMS at request time (see src/app/[locale]/page.tsx), so this stays empty of
  // post data and the section hides itself when there are no posts.
  writingPreview: {
    eyebrow: string;
    heading: string;
    intro: string;
    cta: {label: string; href: string};
    readLabel: string;
    minutesLabel: string;
  };
  personal: {
    eyebrow: string;
    heading: string;
    body: string;
    note: string;
  };
  // ── /work (deep dive) ──
  workIntro: {eyebrow: string; heading: string; intro: string};
  proof: {label: string; metrics: Metric[]};
  deploy: {
    eyebrow: string;
    heading: string;
    intro: string;
    steps: DeployStep[];
  };
  work: {
    eyebrow: string;
    heading: string;
    intro: string;
    cases: WorkCase[];
    verifiedLabel: string;
    draftLabel: string;
  };
  pillars: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: Pillar[];
  };
  fit: {
    eyebrow: string;
    heading: string;
    intro: string;
    rows: FitRow[];
    legend: {strong: string; transferable: string; growing: string};
  };
  contact: {
    eyebrow: string;
    heading: string;
    body: string;
    primary: {label: string; href: string};
    links: ContactLink[];
    availability: string;
  };
  footer: {
    tagline: string;
    builtWith: string;
    rights: string;
  };
}

// VERIFY: public contact details pulled from Vincent's own sites.
const EMAIL = "luuvinh8698@gmail.com"; // VERIFY: confirm the right public inbox
const LINKEDIN = "https://www.linkedin.com/in/vinhluulinked/";
const CAL = "mailto:luuvinh8698@gmail.com?subject=Forward%20Deployed%20Engineer%20—%20intro%20call"; // VERIFY: swap for a Cal.com / Calendly link if you have one

const en: LandingContent = {
  seo: {
    title: "Vincent Luu — Forward Deployed Engineer",
    description:
      "Forward Deployed Engineer turning ambiguous enterprise problems into production AI systems. Lead engineer at Zalo (VNG), distributed systems at 30M+ DAU scale, agents shipped with evals and guardrails."
  },
  nav: {
    items: [
      {label: "Console", href: "#console"},
      {label: "How I deploy", href: "#deploy"},
      {label: "Work", href: "#work"},
      {label: "Strengths", href: "#strengths"},
      {label: "Fit", href: "#fit"}
    ],
    cta: {label: "Get in touch", href: "#contact"}
  },
  hero: {
    // FDE is a *signal* (an availability chip), not an identity label.
    status: "Open to Forward Deployed Engineer roles · Ho Chi Minh City / remote",
    name: "Vincent Luu",
    // The three worlds I work across — rendered as a quiet line UNDER the
    // subhead, not a job-title list above the name.
    roles: ["Engineering", "Product", "Business"],
    // Personal-brand signature. "heart" is the accented word on purpose — it's
    // the point of the line, not arbitrary emphasis.
    headline: "Building from",
    headlineAccent: "the heart.",
    subhead:
      "Lead engineer at Zalo (VNG). I turn messy, real-world problems into AI products people actually use — and the teams that ship them. Engineering, product, and business, in one person.",
    primaryCta: {label: "Get in touch", href: "#contact"},
    secondaryCta: {label: "See my FDE work", href: "/work/fde"},
    portraitAlt: "Portrait of Vincent Luu",
    portraitCaption: "Ho Chi Minh City, Vietnam",
    console: {
      title: "deployment-console",
      statusLabel: "ready",
      promptLabel: "ambiguous problem in",
      pickLabel: "Pick a customer problem",
      outputLabels: {
        workflow: "First workflow",
        integration: "Integration route",
        guardrail: "Guardrail",
        metric: "What we measure",
        trace: "trace"
      },
      scenarios: [
        {
          id: "Too many leads, manual triage",
          prompt:
            "“We get thousands of inbound leads a week. My team reads every one by hand and still misses the good ones.”",
          firstWorkflow:
            "A recommendation copilot that ranks and explains leads for a human — not an auto-send bot.",
          integration:
            "demand signals → candidate signals → policy rules → ranked, cited shortlist",
          guardrail:
            "No automated outreach without human approval; every match cites its evidence; uncertain cases escalate.",
          metric:
            "useful-match rate · accepted leads · missed leads · reviewer time saved",
          trace: [
            "intent · classify the real job: triage, not full automation",
            "data · which signals exist, which are trustworthy, which are missing",
            "route · rank + explain before anything is sent",
            "policy · consent, eligibility, source citation",
            "human gate · reviewer approves uncertain matches, loop feeds back"
          ]
        },
        {
          id: "Support team drowning in repeats",
          prompt:
            "“Agents answer the same 20 questions all day. Quality drifts and onboarding takes weeks.”",
          firstWorkflow:
            "A drafting assistant inside the existing support tool that proposes an answer the agent edits and sends.",
          integration:
            "ticket + knowledge base → retrieval → drafted reply → agent review → send",
          guardrail:
            "Agent always in the loop; answers grounded in approved docs; no policy or pricing claims without a citation.",
          metric:
            "first-response time · edit distance on drafts · CSAT · deflection rate",
          trace: [
            "intent · reduce repeat load without replacing the agent",
            "data · which docs are current and allowed to be cited",
            "route · retrieve, draft, show sources inline",
            "policy · block ungrounded claims, flag sensitive topics",
            "human gate · agent edits + sends, corrections improve retrieval"
          ]
        },
        {
          id: "Risky action we can't fully automate",
          prompt:
            "“We want an agent to take real actions — refunds, account changes — but one wrong call is expensive.”",
          firstWorkflow:
            "A proposal-and-approve flow: the agent prepares the action with a reason; a human commits it.",
          integration:
            "request → eligibility check → drafted action + rationale → approval → execute + audit log",
          guardrail:
            "Hard limits on value/scope; full audit trail; instant rollback; policy-aware release gates per action type.",
          metric:
            "approval accept rate · time-to-resolve · reversal rate · incidents prevented",
          trace: [
            "intent · move fast on low-risk, stay slow on high-risk",
            "data · eligibility + entitlement before anything is drafted",
            "route · prepare the action, never silently execute it",
            "policy · value caps, audit log, rollback path",
            "human gate · human commits; graduate to auto only where metrics earn it"
          ]
        }
      ],
      footnote:
        "Synthetic examples — the pattern is real: scope narrow, keep a human gate, measure, then graduate."
    }
  },
  highlights: {
    items: [
      {label: "Now", value: "Lead SWE @ Zalo (VNG)"},
      {label: "Scale", value: "30M+ DAU"},
      {label: "Experience", value: "6+ years"},
      {label: "Based in", value: "Ho Chi Minh City"}
    ]
  },
  whatIDo: {
    eyebrow: "What I do",
    heading: "Three things I'm good at",
    intro:
      "I move between the code, the product, and the room. The short version:",
    items: [
      {
        title: "Build",
        body: "Distributed systems and applied AI, shipped to production and kept reliable at scale.",
        tags: ["systems", "backend", "AI"]
      },
      {
        title: "Lead & communicate",
        body: "Set technical direction, align teams, and work directly with customers — in English and Vietnamese.",
        tags: ["leadership", "customer-facing", "EN · VI"]
      },
      {
        title: "Transform with AI",
        body: "Find the workflow that matters and turn it into a governed, measurable system people trust.",
        tags: ["product", "agents", "evals"]
      }
    ]
  },
  skills: {
    eyebrow: "Skills",
    heading: "What I bring to the table",
    intro:
      "Six-plus years of range — deep in engineering, fluent in product and business, comfortable in the room.",
    // VERIFY: trim or add so every chip is something you'd happily be asked about.
    groups: [
      {
        title: "Engineering",
        items: [
          "Distributed systems",
          "System design",
          "Backend at scale",
          "Go",
          "Java",
          "Python",
          "TypeScript"
        ]
      },
      {
        title: "AI & applied ML",
        items: [
          "LLM apps & agents",
          "RAG",
          "Evals & guardrails",
          "Recommendation systems",
          "ML in production"
        ]
      },
      {
        title: "Product & leadership",
        items: [
          "Technical direction",
          "Team leadership",
          "Product thinking",
          "Stakeholder comms",
          "Mentoring"
        ]
      },
      {
        title: "Ways of working",
        items: [
          "Customer-facing",
          "Cross-functional",
          "Fast prototyping",
          "English · Vietnamese"
        ]
      }
    ]
  },
  workPreview: {
    eyebrow: "Selected work",
    heading: "A few things I've built",
    intro:
      "The full story — the problem, the moves, and the thinking behind each — lives in Work.",
    cta: {label: "See all work", href: "/work"},
    items: [
      {
        kind: "Applied AI · matching",
        title: "AI matching at Zalo scale",
        oneLiner: "Recommendation-first matching with guardrails and evals, safe at tens of millions of users.",
        href: "/work"
      },
      {
        kind: "Distributed systems",
        title: "High-throughput messaging & integrations",
        oneLiner: "Event-driven services and partner APIs that stay reliable under bursty load.",
        href: "/work"
      },
      {
        kind: "Applied ML",
        title: "Content-quality & classification",
        oneLiner: "Models shipped behind evaluation and human review, not as a black box.",
        href: "/work"
      }
    ]
  },
  writingPreview: {
    eyebrow: "Writing",
    heading: "Notes & ideas",
    intro:
      "Occasional writing on engineering, applied AI, and building products that last.",
    cta: {label: "Read all writing", href: "/writing"},
    readLabel: "Read",
    minutesLabel: "min read"
  },
  personal: {
    eyebrow: "A bit about me",
    heading: "How I like to work",
    body:
      "Start from the real workflow, build the narrow thing, measure it, then hand it over better than I found it. I care about clarity over noise and systems that outlast their launch.",
    // VERIFY: make this yours — a line about what you do outside of shipping
    // (sport, learning, family, side projects) keeps the site personal.
    note: "Outside of work, I'm into sport, continuous learning, and building small things for fun."
  },
  workIntro: {
    eyebrow: "How I work",
    heading: "Forward deployed: ambiguity in, systems out",
    intro:
      "The deep version of my work — how I scope a problem, the delivery loop I run, representative engagements, and an honest read on role fit."
  },
  proof: {
    label: "Track record",
    metrics: [
      {value: "6+", label: "years shipping production systems", note: "backend, integrations, applied AI"},
      {value: "30M+", label: "DAU on systems I help run", note: "Zalo / VNG scale"}, // VERIFY
      {value: "Lead", label: "Software Engineer at Zalo (VNG)", note: "since 2025"}, // VERIFY
      {value: "EN · VI", label: "works across APAC + US clients", note: "customer-facing"}
    ]
  },
  deploy: {
    eyebrow: "The forward-deployed loop",
    heading: "How I take a vague problem to a system in production",
    intro:
      "Forward deployment is not a demo. It is sitting in the customer's workflow, shipping the narrow thing, and owning it until the numbers move.",
    steps: [
      {
        phase: "01",
        title: "Discover the workflow that hurts",
        body: "Work directly with product, ops, and engineering to find where the real pain and the real signals are — before writing code.",
        artifacts: ["Workflow map", "Signal inventory", "Success metric"]
      },
      {
        phase: "02",
        title: "Architect the deployment path",
        body: "Turn open requirements into APIs, data flows, reliability paths, and a rollout plan the customer's team can actually run.",
        artifacts: ["Solution design", "Integration contracts", "Rollout plan"]
      },
      {
        phase: "03",
        title: "Deploy the agent safely",
        body: "Ship the narrow system with traces, evals, human review, rollback, and escalation — so it earns trust instead of demanding it.",
        artifacts: ["Evals + traces", "Human-in-the-loop", "Rollback + audit"]
      },
      {
        phase: "04",
        title: "Measure, then hand over",
        body: "Prove impact against the metric, package reusable playbooks and guides, and leave the customer's team able to run it without me.",
        artifacts: ["Impact readout", "Runbooks", "Reusable patterns"]
      }
    ]
  },
  work: {
    eyebrow: "Selected work",
    heading: "Systems I've shipped and owned",
    intro:
      "A few representative engagements. Impact figures marked “verified” are confirmed; others are directional while I finalise numbers.",
    verifiedLabel: "verified impact",
    draftLabel: "numbers in review",
    cases: [
      {
        // VERIFY: adapt to a real Zalo engagement + confirm the outcome numbers.
        kind: "Applied AI · matching",
        title: "AI matching at Zalo scale",
        problem:
          "Match quality, trust, and safe rollout had to hold at tens of millions of daily users — where one bad automated decision is amplified instantly.",
        move:
          "Designed a signal filter → rank-and-explain → human gate → feedback loop pipeline. Recommendation-first, with guardrails and evals before any autonomous step.",
        outcome:
          "Higher useful-match rate with a defensible rollout: consent, citations, and human approval on uncertain cases.", // VERIFY: add the real % lift
        stack: ["Java", "Kafka", "Redis", "microservices", "evals"],
        verified: false
      },
      {
        // VERIFY: adapt to a real high-throughput messaging / integration project.
        kind: "Distributed systems",
        title: "High-throughput messaging & partner integrations",
        problem:
          "Partner-facing APIs and messaging had to stay reliable under bursty, high-volume load across many integrations.",
        move:
          "Built event-driven services and partner API integrations with backpressure, idempotency, and clear reliability paths.",
        outcome:
          "Stable throughput and clean integration contracts partners could build on without hand-holding.", // VERIFY
        stack: ["Kafka", "Redis", "SQL/NoSQL", "API design"],
        verified: false
      },
      {
        // VERIFY: adapt to the computer-vision capstone or another applied-ML result.
        kind: "Applied ML",
        title: "Content-quality & classification signals",
        problem:
          "Product surfaces needed automated quality and classification signals that were accurate enough to act on.",
        move:
          "Built classification and content-quality models with evaluation harnesses and human review before rollout.",
        outcome:
          "Actionable signals with measured precision, shipped behind guardrails rather than as a black box.", // VERIFY
        stack: ["Python", "classification", "evals", "CV foundation"],
        verified: false
      }
    ]
  },
  pillars: {
    eyebrow: "What I bring",
    heading: "Strong where forward deployment actually lives",
    intro:
      "The job needs more than code. Here is where I'm strong, with evidence — not adjectives.",
    items: [
      {
        id: "tech",
        title: "Engineering & systems",
        body: "Distributed systems at scale: event-driven architecture, high-throughput messaging, and integrations that stay reliable under load.",
        proof: ["Java / Spring", "Kafka · Redis", "microservices", "SQL / NoSQL"]
      },
      {
        id: "ai",
        title: "Applied AI & agents",
        body: "Agents and models shipped into production with evaluation, guardrails, and human review — reliability over demos.",
        proof: ["agent workflows", "evals + traces", "guardrails", "classification / matching"]
      },
      {
        id: "product",
        title: "Product sense",
        body: "I scope the narrow system that moves a metric, not the biggest one. Start from the workflow, measure, then graduate.",
        proof: ["problem framing", "metric design", "rollout", "prioritisation"]
      },
      {
        id: "leadership",
        title: "Leadership",
        body: "Lead engineer who sets technical direction, makes tradeoffs explicit, and leaves teams able to run what we build.",
        proof: ["tech direction", "mentoring", "decision records", "handover"]
      },
      {
        id: "communication",
        title: "Communication",
        body: "Comfortable in the room with customer engineering, domain experts, and execs — in English and Vietnamese.",
        proof: ["customer-facing", "EN · VI", "workshops", "written clarity"]
      },
      {
        id: "business",
        title: "Business judgement",
        body: "I connect the system to the outcome: what it's worth, what it risks, and when it's safe to move faster.",
        proof: ["impact framing", "risk tradeoffs", "partner value", "governance"]
      }
    ]
  },
  fit: {
    eyebrow: "Role fit",
    heading: "Mapped against what Forward Deployed teams ask for",
    intro:
      "A direct read on where I land against common FDE requirements. Honest about the growing edges.",
    rows: [
      {need: "Build & ship AI agents in production (orchestration, tool use, evals)", evidence: "Matching, content-quality & classification with evals and guardrails at Zalo", level: "strong"},
      {need: "Distributed systems, data pipelines, APIs, integration", evidence: "Kafka, Redis, microservices, partner-API integration at 30M+ DAU", level: "strong"},
      {need: "Customer-facing: ambiguity → clean technical solution", evidence: "Lead across product, eng, ops & partners; solution design from vague briefs", level: "strong"},
      {need: "Full-stack (Java/Spring + React/Next.js)", evidence: "Java backend lead; Next.js frontend (this site); shipping across the stack", level: "strong"},
      {need: "Clear communication with US / international clients", evidence: "APAC + US context, bilingual EN/VI, workshop & stakeholder experience", level: "transferable"},
      {need: "Python / TypeScript preferred", evidence: "Java-first; Python for ML; fluent switching languages when the job needs it", level: "transferable"},
      {need: "Cloud (AWS), CI/CD, IaC", evidence: "Production ops & pipelines; deepening hands-on AWS / IaC breadth", level: "growing"},
      {need: "Ontology / semantic modeling · Voice AI (nice-to-have)", evidence: "Strong systems + applied-AI base to ramp quickly", level: "growing"}
    ],
    legend: {
      strong: "Strong, with evidence",
      transferable: "Transferable / assertable",
      growing: "Growing edge"
    }
  },
  contact: {
    eyebrow: "Let's deploy something",
    heading: "Bring me a real customer workflow.",
    body:
      "If you're hiring a Forward Deployed Engineer — someone who'll sit with the customer, cut through the ambiguity, and ship a system that gets used — let's talk. Fastest way is an intro call.",
    primary: {label: "Book an intro call", href: CAL},
    links: [
      {label: "Email", value: EMAIL, href: `mailto:${EMAIL}`},
      {label: "LinkedIn", value: "in/vinhluulinked", href: LINKEDIN},
      {label: "Résumé", value: "Download CV", href: "/VinhLuu_Forward_Deploy_Engineer.pdf"} // VERIFY: confirm CV path is deployed with the site
    ],
    availability: "Based in Ho Chi Minh City · available for on-site, hybrid, or remote · comfortable with US-hours overlap"
  },
  footer: {
    tagline: "Forward Deployed Engineer — ambiguity in, deployed systems out.",
    builtWith: "Built with Next.js · bilingual EN/VI",
    rights: "© 2026 Vincent Luu · Ho Chi Minh City, Vietnam"
  }
};

const vi: LandingContent = {
  seo: {
    title: "Vincent Luu — Forward Deployed Engineer",
    description:
      "Forward Deployed Engineer biến những bài toán doanh nghiệp mơ hồ thành hệ thống AI chạy thật. Lead engineer tại Zalo (VNG), hệ thống phân tán quy mô 30M+ DAU, agent triển khai kèm evals và guardrail."
  },
  nav: {
    items: [
      {label: "Console", href: "#console"},
      {label: "Cách tôi triển khai", href: "#deploy"},
      {label: "Dự án", href: "#work"},
      {label: "Thế mạnh", href: "#strengths"},
      {label: "Độ phù hợp", href: "#fit"}
    ],
    cta: {label: "Liên hệ", href: "#contact"}
  },
  hero: {
    status: "Sẵn sàng cho vị trí Forward Deployed Engineer · TP.HCM / remote",
    name: "Vincent Luu",
    roles: ["Kỹ thuật", "Sản phẩm", "Kinh doanh"],
    headline: "Xây dựng bằng",
    headlineAccent: "cả trái tim.",
    subhead:
      "Lead engineer tại Zalo (VNG). Tôi biến những bài toán thực tế rối rắm thành sản phẩm AI có người thật sự dùng — và cả đội ngũ đưa nó ra thị trường. Kỹ thuật, sản phẩm, và kinh doanh, trong cùng một người.",
    primaryCta: {label: "Liên hệ", href: "#contact"},
    secondaryCta: {label: "Xem dự án FDE", href: "/work/fde"},
    portraitAlt: "Chân dung Vincent Luu",
    portraitCaption: "TP. Hồ Chí Minh, Việt Nam",
    console: {
      title: "deployment-console",
      statusLabel: "sẵn sàng",
      promptLabel: "bài toán mơ hồ đầu vào",
      pickLabel: "Chọn một bài toán của khách hàng",
      outputLabels: {
        workflow: "Quy trình đầu tiên",
        integration: "Luồng tích hợp",
        guardrail: "Guardrail",
        metric: "Đo lường điều gì",
        trace: "trace"
      },
      scenarios: [
        {
          id: "Quá nhiều lead, xử lý thủ công",
          prompt:
            "“Mỗi tuần có hàng ngàn lead đổ về. Đội tôi đọc tay từng cái mà vẫn bỏ lỡ những lead tốt.”",
          firstWorkflow:
            "Một copilot gợi ý: xếp hạng và giải thích lead cho con người — không phải bot tự động gửi.",
          integration:
            "tín hiệu nhu cầu → tín hiệu ứng viên → luật chính sách → shortlist có xếp hạng + dẫn chứng",
          guardrail:
            "Không tự động liên hệ nếu chưa có người duyệt; mỗi gợi ý đều dẫn chứng; ca không chắc chắn được chuyển lên.",
          metric:
            "tỉ lệ match hữu ích · lead được nhận · lead bị bỏ lỡ · thời gian reviewer tiết kiệm",
          trace: [
            "intent · xác định đúng việc: sàng lọc, chưa phải tự động hoá hoàn toàn",
            "data · tín hiệu nào có, tín hiệu nào đáng tin, tín hiệu nào thiếu",
            "route · xếp hạng + giải thích trước khi gửi bất cứ gì",
            "policy · đồng thuận, điều kiện, dẫn chứng nguồn",
            "human gate · reviewer duyệt ca không chắc chắn, phản hồi quay lại cải thiện"
          ]
        },
        {
          id: "Support ngập trong câu hỏi lặp",
          prompt:
            "“Agent trả lời cùng 20 câu hỏi cả ngày. Chất lượng trôi dần và onboarding mất nhiều tuần.”",
          firstWorkflow:
            "Trợ lý soạn thảo ngay trong công cụ support: đề xuất câu trả lời để agent chỉnh và gửi.",
          integration:
            "ticket + kho tri thức → truy hồi → bản nháp → agent duyệt → gửi",
          guardrail:
            "Agent luôn trong vòng lặp; câu trả lời bám tài liệu đã duyệt; không khẳng định chính sách/giá nếu không có dẫn chứng.",
          metric:
            "thời gian phản hồi đầu · mức chỉnh sửa bản nháp · CSAT · tỉ lệ tự giải quyết",
          trace: [
            "intent · giảm tải việc lặp mà không thay thế agent",
            "data · tài liệu nào còn mới và được phép dẫn chứng",
            "route · truy hồi, soạn nháp, hiện nguồn ngay trong câu trả lời",
            "policy · chặn khẳng định thiếu căn cứ, gắn cờ chủ đề nhạy cảm",
            "human gate · agent chỉnh + gửi, phần sửa cải thiện truy hồi"
          ]
        },
        {
          id: "Hành động rủi ro không thể tự động hoàn toàn",
          prompt:
            "“Chúng tôi muốn agent thực hiện hành động thật — hoàn tiền, đổi tài khoản — nhưng một lần sai là rất đắt.”",
          firstWorkflow:
            "Luồng đề xuất-và-duyệt: agent chuẩn bị hành động kèm lý do; con người là người bấm thực thi.",
          integration:
            "yêu cầu → kiểm tra điều kiện → hành động + lý do → duyệt → thực thi + ghi log",
          guardrail:
            "Giới hạn cứng về giá trị/phạm vi; audit log đầy đủ; rollback tức thì; cổng phát hành theo chính sách cho từng loại hành động.",
          metric:
            "tỉ lệ duyệt chấp nhận · thời gian xử lý · tỉ lệ phải hoàn tác · sự cố ngăn được",
          trace: [
            "intent · nhanh với rủi ro thấp, chậm với rủi ro cao",
            "data · kiểm tra điều kiện + quyền trước khi soạn hành động",
            "route · chuẩn bị hành động, không bao giờ âm thầm thực thi",
            "policy · trần giá trị, audit log, đường rollback",
            "human gate · người bấm thực thi; chỉ tự động khi số liệu cho phép"
          ]
        }
      ],
      footnote:
        "Ví dụ mô phỏng — nhưng cách làm là thật: thu hẹp phạm vi, giữ một cổng con người, đo lường, rồi mới mở rộng."
    }
  },
  highlights: {
    items: [
      {label: "Hiện tại", value: "Lead SWE @ Zalo (VNG)"},
      {label: "Quy mô", value: "30M+ DAU"},
      {label: "Kinh nghiệm", value: "6+ năm"},
      {label: "Ở", value: "TP. Hồ Chí Minh"}
    ]
  },
  whatIDo: {
    eyebrow: "Tôi làm gì",
    heading: "Ba thứ tôi làm tốt",
    intro:
      "Tôi di chuyển giữa code, sản phẩm và phòng họp. Bản ngắn gọn:",
    items: [
      {
        title: "Xây",
        body: "Hệ thống phân tán và AI ứng dụng, ship vào production và giữ ổn định ở quy mô lớn.",
        tags: ["hệ thống", "backend", "AI"]
      },
      {
        title: "Dẫn dắt & giao tiếp",
        body: "Đặt hướng kỹ thuật, gắn kết đội ngũ, và làm việc trực tiếp với khách hàng — bằng tiếng Anh và tiếng Việt.",
        tags: ["lãnh đạo", "trực tiếp với khách", "EN · VI"]
      },
      {
        title: "Chuyển đổi bằng AI",
        body: "Tìm đúng quy trình quan trọng và biến nó thành hệ thống có kiểm soát, đo được, được tin dùng.",
        tags: ["sản phẩm", "agent", "evals"]
      }
    ]
  },
  skills: {
    eyebrow: "Kỹ năng",
    heading: "Những gì tôi mang lại",
    intro:
      "Hơn 6 năm với độ phủ rộng — sâu về kỹ thuật, thạo sản phẩm và kinh doanh, tự tin khi đối thoại.",
    groups: [
      {
        title: "Kỹ thuật",
        items: [
          "Hệ thống phân tán",
          "Thiết kế hệ thống",
          "Backend ở quy mô lớn",
          "Go",
          "Java",
          "Python",
          "TypeScript"
        ]
      },
      {
        title: "AI & ML ứng dụng",
        items: [
          "Ứng dụng LLM & agent",
          "RAG",
          "Evals & guardrail",
          "Hệ gợi ý",
          "ML trên production"
        ]
      },
      {
        title: "Sản phẩm & lãnh đạo",
        items: [
          "Định hướng kỹ thuật",
          "Dẫn dắt đội ngũ",
          "Tư duy sản phẩm",
          "Làm việc với stakeholder",
          "Mentoring"
        ]
      },
      {
        title: "Cách làm việc",
        items: [
          "Làm việc với khách hàng",
          "Liên chức năng",
          "Prototyping nhanh",
          "Tiếng Anh · Tiếng Việt"
        ]
      }
    ]
  },
  workPreview: {
    eyebrow: "Dự án tiêu biểu",
    heading: "Một vài thứ tôi đã xây",
    intro:
      "Câu chuyện đầy đủ — bài toán, cách làm và tư duy phía sau — nằm ở trang Dự án.",
    cta: {label: "Xem tất cả dự án", href: "/work"},
    items: [
      {
        kind: "AI ứng dụng · matching",
        title: "AI matching ở quy mô Zalo",
        oneLiner: "Matching ưu tiên gợi ý, có guardrail và evals, an toàn ở hàng chục triệu người dùng.",
        href: "/work"
      },
      {
        kind: "Hệ thống phân tán",
        title: "Messaging thông lượng cao & tích hợp",
        oneLiner: "Dịch vụ event-driven và API đối tác ổn định dưới tải đột biến.",
        href: "/work"
      },
      {
        kind: "Machine learning ứng dụng",
        title: "Chất lượng nội dung & phân loại",
        oneLiner: "Mô hình ship sau đánh giá và người duyệt, không phải hộp đen.",
        href: "/work"
      }
    ]
  },
  writingPreview: {
    eyebrow: "Bài viết",
    heading: "Ghi chép & ý tưởng",
    intro:
      "Thỉnh thoảng viết về kỹ thuật, AI ứng dụng, và cách xây sản phẩm bền.",
    cta: {label: "Xem tất cả bài viết", href: "/writing"},
    readLabel: "Đọc",
    minutesLabel: "phút đọc"
  },
  personal: {
    eyebrow: "Đôi điều về tôi",
    heading: "Cách tôi làm việc",
    body:
      "Bắt đầu từ quy trình thật, xây phần hẹp nhất, đo lường, rồi bàn giao lại tốt hơn lúc nhận. Tôi coi trọng sự rõ ràng hơn ồn ào, và những hệ thống sống lâu hơn ngày ra mắt.",
    note: "Ngoài công việc, tôi thích thể thao, học hỏi liên tục và làm những thứ nhỏ cho vui."
  },
  workIntro: {
    eyebrow: "Cách tôi làm",
    heading: "Forward deployed: mơ hồ vào, hệ thống ra",
    intro:
      "Phiên bản chi tiết về công việc của tôi — cách tôi định hình bài toán, vòng lặp triển khai, các dự án tiêu biểu, và một đánh giá thẳng thắn về độ phù hợp."
  },
  proof: {
    label: "Thành tích",
    metrics: [
      {value: "6+", label: "năm xây hệ thống production", note: "backend, tích hợp, AI ứng dụng"},
      {value: "30M+", label: "DAU trên hệ thống tôi vận hành", note: "quy mô Zalo / VNG"}, // VERIFY
      {value: "Lead", label: "Software Engineer tại Zalo (VNG)", note: "từ 2025"}, // VERIFY
      {value: "EN · VI", label: "làm việc với khách APAC + US", note: "trực tiếp với khách hàng"}
    ]
  },
  deploy: {
    eyebrow: "Vòng lặp forward-deployed",
    heading: "Cách tôi đưa một bài toán mơ hồ ra tới production",
    intro:
      "Forward deployment không phải là demo. Đó là ngồi ngay trong quy trình của khách hàng, ship phần hẹp nhất, và sở hữu nó cho tới khi số liệu thay đổi.",
    steps: [
      {
        phase: "01",
        title: "Tìm ra quy trình đang đau",
        body: "Làm việc trực tiếp với product, vận hành và kỹ thuật để tìm đúng chỗ đau và tín hiệu thật — trước khi viết code.",
        artifacts: ["Bản đồ quy trình", "Danh sách tín hiệu", "Chỉ số thành công"]
      },
      {
        phase: "02",
        title: "Thiết kế đường triển khai",
        body: "Biến yêu cầu mở thành API, luồng dữ liệu, đường tin cậy và kế hoạch rollout mà đội khách hàng có thể tự chạy.",
        artifacts: ["Thiết kế giải pháp", "Hợp đồng tích hợp", "Kế hoạch rollout"]
      },
      {
        phase: "03",
        title: "Triển khai agent an toàn",
        body: "Ship hệ thống hẹp kèm trace, evals, người duyệt, rollback và escalation — để nó tạo niềm tin, không đòi hỏi niềm tin.",
        artifacts: ["Evals + trace", "Con người trong vòng lặp", "Rollback + audit"]
      },
      {
        phase: "04",
        title: "Đo lường, rồi bàn giao",
        body: "Chứng minh tác động theo chỉ số, đóng gói playbook và tài liệu tái dùng, để đội khách hàng tự chạy mà không cần tôi.",
        artifacts: ["Báo cáo tác động", "Runbook", "Mẫu tái dùng"]
      }
    ]
  },
  work: {
    eyebrow: "Dự án tiêu biểu",
    heading: "Những hệ thống tôi đã ship và sở hữu",
    intro:
      "Một vài engagement tiêu biểu. Các con số ghi “đã xác minh” là chắc chắn; phần còn lại là định hướng trong lúc tôi hoàn thiện số liệu.",
    verifiedLabel: "tác động đã xác minh",
    draftLabel: "số liệu đang rà soát",
    cases: [
      {
        kind: "AI ứng dụng · matching",
        title: "AI matching ở quy mô Zalo",
        problem:
          "Chất lượng match, niềm tin và rollout an toàn phải vững ở hàng chục triệu người dùng mỗi ngày — nơi một quyết định tự động sai bị khuếch đại tức thì.",
        move:
          "Thiết kế pipeline lọc tín hiệu → xếp hạng-và-giải-thích → cổng con người → vòng phản hồi. Ưu tiên gợi ý, có guardrail và evals trước mọi bước tự động.",
        outcome:
          "Tỉ lệ match hữu ích cao hơn với rollout có thể bảo vệ: đồng thuận, dẫn chứng và duyệt thủ công cho ca không chắc chắn.", // VERIFY
        stack: ["Java", "Kafka", "Redis", "microservices", "evals"],
        verified: false
      },
      {
        kind: "Hệ thống phân tán",
        title: "Messaging thông lượng cao & tích hợp đối tác",
        problem:
          "API hướng đối tác và messaging phải ổn định dưới tải cao, đột biến, trên nhiều tích hợp.",
        move:
          "Xây dịch vụ event-driven và tích hợp API đối tác với backpressure, idempotency và đường tin cậy rõ ràng.",
        outcome:
          "Thông lượng ổn định và hợp đồng tích hợp sạch để đối tác tự xây lên mà không cần cầm tay.", // VERIFY
        stack: ["Kafka", "Redis", "SQL/NoSQL", "API design"],
        verified: false
      },
      {
        kind: "Machine learning ứng dụng",
        title: "Tín hiệu phân loại & chất lượng nội dung",
        problem:
          "Các bề mặt sản phẩm cần tín hiệu phân loại và chất lượng tự động, đủ chính xác để hành động.",
        move:
          "Xây mô hình phân loại và chất lượng nội dung kèm bộ đánh giá và người duyệt trước khi rollout.",
        outcome:
          "Tín hiệu có thể hành động với độ chính xác đo được, ship sau guardrail thay vì là hộp đen.", // VERIFY
        stack: ["Python", "classification", "evals", "nền tảng CV"],
        verified: false
      }
    ]
  },
  pillars: {
    eyebrow: "Tôi mang lại gì",
    heading: "Mạnh đúng chỗ forward deployment thực sự diễn ra",
    intro:
      "Công việc cần nhiều hơn code. Đây là nơi tôi mạnh, kèm bằng chứng — không phải tính từ.",
    items: [
      {
        id: "tech",
        title: "Kỹ thuật & hệ thống",
        body: "Hệ thống phân tán ở quy mô lớn: kiến trúc event-driven, messaging thông lượng cao, tích hợp ổn định dưới tải.",
        proof: ["Java / Spring", "Kafka · Redis", "microservices", "SQL / NoSQL"]
      },
      {
        id: "ai",
        title: "AI ứng dụng & agent",
        body: "Agent và mô hình được ship vào production kèm đánh giá, guardrail và người duyệt — tin cậy hơn là demo.",
        proof: ["agent workflow", "evals + trace", "guardrail", "classification / matching"]
      },
      {
        id: "product",
        title: "Tư duy sản phẩm",
        body: "Tôi thu hẹp về hệ thống đủ nhỏ để dịch chuyển một chỉ số, không phải cái lớn nhất. Bắt đầu từ quy trình, đo, rồi mở rộng.",
        proof: ["định hình vấn đề", "thiết kế chỉ số", "rollout", "ưu tiên"]
      },
      {
        id: "leadership",
        title: "Lãnh đạo",
        body: "Lead engineer đặt hướng kỹ thuật, làm rõ các đánh đổi, và để lại đội ngũ tự vận hành được thứ chúng tôi xây.",
        proof: ["định hướng kỹ thuật", "mentoring", "ghi chép quyết định", "bàn giao"]
      },
      {
        id: "communication",
        title: "Giao tiếp",
        body: "Thoải mái trong phòng họp với kỹ thuật khách hàng, chuyên gia lĩnh vực và cấp điều hành — bằng cả tiếng Anh và tiếng Việt.",
        proof: ["trực tiếp với khách", "EN · VI", "workshop", "viết rõ ràng"]
      },
      {
        id: "business",
        title: "Nhạy bén kinh doanh",
        body: "Tôi nối hệ thống với kết quả: nó đáng giá bao nhiêu, rủi ro gì, và khi nào an toàn để đi nhanh hơn.",
        proof: ["định hình tác động", "đánh đổi rủi ro", "giá trị đối tác", "governance"]
      }
    ]
  },
  fit: {
    eyebrow: "Độ phù hợp",
    heading: "Đối chiếu với yêu cầu của các đội Forward Deployed",
    intro:
      "Một đánh giá thẳng thắn về việc tôi đứng ở đâu so với yêu cầu FDE phổ biến. Thành thật cả ở những cạnh đang phát triển.",
    rows: [
      {need: "Xây & ship AI agent trong production (orchestration, tool use, evals)", evidence: "Matching, phân loại & chất lượng nội dung kèm evals, guardrail tại Zalo", level: "strong"},
      {need: "Hệ thống phân tán, data pipeline, API, tích hợp", evidence: "Kafka, Redis, microservices, tích hợp API đối tác ở 30M+ DAU", level: "strong"},
      {need: "Trực tiếp với khách: mơ hồ → giải pháp kỹ thuật sạch", evidence: "Lead xuyên product, eng, ops & đối tác; thiết kế giải pháp từ brief mơ hồ", level: "strong"},
      {need: "Full-stack (Java/Spring + React/Next.js)", evidence: "Lead backend Java; frontend Next.js (chính site này); ship xuyên stack", level: "strong"},
      {need: "Giao tiếp rõ ràng với khách US / quốc tế", evidence: "Bối cảnh APAC + US, song ngữ EN/VI, kinh nghiệm workshop & stakeholder", level: "transferable"},
      {need: "Ưu tiên Python / TypeScript", evidence: "Java-first; Python cho ML; chuyển ngôn ngữ linh hoạt khi công việc cần", level: "transferable"},
      {need: "Cloud (AWS), CI/CD, IaC", evidence: "Vận hành & pipeline production; đang mở rộng chiều sâu AWS / IaC", level: "growing"},
      {need: "Ontology / semantic modeling · Voice AI (điểm cộng)", evidence: "Nền hệ thống + AI ứng dụng vững để ramp nhanh", level: "growing"}
    ],
    legend: {
      strong: "Mạnh, có bằng chứng",
      transferable: "Chuyển giao được",
      growing: "Cạnh đang phát triển"
    }
  },
  contact: {
    eyebrow: "Cùng triển khai gì đó",
    heading: "Mang cho tôi một quy trình thật của khách hàng.",
    body:
      "Nếu bạn đang tuyển Forward Deployed Engineer — người sẽ ngồi cùng khách hàng, gỡ sự mơ hồ, và ship một hệ thống được dùng thật — hãy trao đổi. Nhanh nhất là một buổi gọi làm quen.",
    primary: {label: "Đặt lịch trao đổi", href: CAL},
    links: [
      {label: "Email", value: EMAIL, href: `mailto:${EMAIL}`},
      {label: "LinkedIn", value: "in/vinhluulinked", href: LINKEDIN},
      {label: "CV", value: "Tải CV", href: "/VinhLuu_Forward_Deploy_Engineer.pdf"} // VERIFY
    ],
    availability: "Ở TP. Hồ Chí Minh · nhận on-site, hybrid hoặc remote · làm việc được theo giờ US"
  },
  footer: {
    tagline: "Forward Deployed Engineer — mơ hồ đầu vào, hệ thống chạy thật đầu ra.",
    builtWith: "Xây bằng Next.js · song ngữ EN/VI",
    rights: "© 2026 Vincent Luu · TP. Hồ Chí Minh, Việt Nam"
  }
};

const landingByLocale: Record<Locale, LandingContent> = {en, vi};

export function getLandingContent(locale: Locale): LandingContent {
  return landingByLocale[locale] ?? en;
}
