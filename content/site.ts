/**
 * All copy for the portfolio lives here so it can be edited without touching layout code.
 *
 * Entries marked `draft: true` (or with a "DRAFT" comment) were written from the brief
 * and need your confirmation or rewriting before the site goes live.
 */

export const person = {
  name: "Oussama Bensaidi",
  title: "Full-Stack Developer",
  stackLine: "Laravel · Symfony · React/TypeScript",
  pitch:
    "I turn slow, manual business processes into reliable software, and leave people only the cases that need their judgement.",
  email: "bensaidioussama7@gmail.com",
  cv: "/cv/Oussama_Bensaidi_CV_EN.pdf",
  cvs: [
    { lang: "EN", label: "English", href: "/cv/Oussama_Bensaidi_CV_EN.pdf" },
    { lang: "FR", label: "Français", href: "/cv/Oussama_Bensaidi_CV_FR.pdf" },
    { lang: "DE", label: "Deutsch", href: "/cv/Oussama_Bensaidi_CV_DE.pdf" },
  ],
  github: "https://github.com/oussamabensaidi",
  linkedin: "https://www.linkedin.com/in/bensaidi-oussama",
  location: "Rabat, Morocco",
  languages: "Arabic (native) · English (B2) · French (B1) · German (B1)",
  currently: "AI Agentic Developer at VMG Conseil",
}

export const pipelineStages = [
  { id: "email", label: "Email", sub: "intake" },
  { id: "ocr", label: "OCR", sub: "extract text" },
  { id: "classify", label: "Classify", sub: "doc type" },
  { id: "identify", label: "Identify", sub: "which client" },
  { id: "verify", label: "Verify", sub: "insurance file" },
  { id: "route", label: "Route", sub: "client & branch" },
] as const

export const impact = [
  { before: "10 min", after: "17 s", label: "per auto-resolved document", note: "~35× faster" },
  { before: "2 h", after: "1 min", label: "per pull-request review", note: "120× faster" },
  { before: "", after: "7 + 4", label: "agents + web apps shipped", note: "in production" },
]

export type Project = {
  id: string
  title: string
  kind: string
  summary: string
  points: string[]
  stack: string[]
  result?: string
  url?: string
  images?: { src: string; alt: string; caption: string }[]
  draft?: boolean
}

export const projects: Project[] = [
  {
    id: "nord-trajet",
    title: "Nord Trajet",
    kind: "Transport & delivery platform",
    summary:
      "The delivery-management platform of a Tangier transport company shipping across Morocco: public website, client area, back-office and a mobile app for drivers.",
    points: [
      "Guest booking in 4 steps; on submit it issues a tracking code, a barcode label and 3 PDF documents",
      "Public tracking across 12 parcel statuses, plus an instant price calculator for 5 shipping modes",
      "Back-office with 7 roles, tiered route pricing and cash-on-delivery with configurable commission splits",
      "Mobile operations app where pickup and delivery staff scan barcodes with the phone camera",
    ],
    stack: ["React", "TypeScript", "Vite", "Zustand", "TanStack Query", "Laravel 12", "PostgreSQL"],
    url: "https://nord-trajet.com/",
    images: [
      { src: "/images/work/nordtrajet-home.webp", alt: "Nord Trajet home page: hero with a delivery van in front of the Tangier warehouse", caption: "Home" },
      { src: "/images/work/nordtrajet-pricing.webp", alt: "Nord Trajet price calculator with five shipping modes", caption: "Price calculator" },
      { src: "/images/work/nordtrajet-booking.webp", alt: "Nord Trajet four-step parcel booking form, sender step", caption: "4-step booking" },
    ],
  },
  {
    id: "pipeline",
    title: "Document pipeline",
    kind: "VMG Conseil · AI automation",
    summary:
      "Emailed documents are read, classified, matched to the right client and checked in a legacy CRM, with no one touching them. People only see what the pipeline can't resolve.",
    points: [
      "Client identification across sender, subject, body and document content",
      "Human-in-the-loop app for the hard cases",
    ],
    stack: ["Symfony", "PostgreSQL", "React", "LangGraph", "n8n"], // confirm per-project split
    result: "~10 min → ~17 s per document",
  },
  {
    id: "pr-review",
    title: "Automated PR review",
    kind: "VMG Conseil · dev tooling",
    summary:
      "Reviews every pull request in the organisation's GitHub: only the changed code, secret scanning, and old-vs-new runs in Docker sandboxes with screenshot diffs.",
    points: ["React dashboard logging every review, with email alerts on blocked PRs"],
    stack: ["GitHub webhooks", "Docker", "React", "LangGraph"], // confirm per-project split
    result: "~2 h → ~1 min per PR",
  },
  {
    id: "configurator",
    title: "Window configurator",
    kind: "Lahza · product configurator",
    summary:
      "Customers design their own windows (how many, which frame, every option) and the price updates live with each choice.",
    points: ["Every option carries its own pricing rule, so the total recalculates instantly as the customer builds"],
    stack: ["Next.js", "React"],
  },
]

/**
 * Experience is shown as "levels": a short, punchy card on the page and a
 * full "quest log" in a modal when opened. Card fields are deliberately brief.
 */
export type Job = {
  id: string
  level: number
  role: string
  company: string
  period: string
  place?: string
  current?: boolean
  /** one-line hook on the card */
  hook: string
  /** 2-3 short stats on the card */
  stats: string[]
  /** modal: context in 1-2 sentences */
  setup: string
  /** modal: grouped work */
  built: { title: string; items: string[] }[]
  /** modal: hardest problem */
  bossFight?: string
  /** modal: results */
  loot: string[]
  /** modal: one-line takeaway. DRAFT lines are marked; rewrite in your words */
  lesson?: string
  stack: string[]
}

export const experience: Job[] = [
  {
    id: "vmg",
    level: 5,
    role: "AI Agentic Developer",
    company: "VMG Conseil",
    period: "Apr 2026 – present",
    place: "Rabat",
    current: true,
    hook: "Got AI agents working with a legacy CRM that had no usable API.",
    stats: ["7 agents + 4 web apps", "10 min → 17 s / document", "2 h → 1 min / PR review"],
    setup:
      "Insurance documents arrived by email and were sorted by hand, one by one, against a legacy CRM. My job was to automate this end to end without losing the human judgement the edge cases need.",
    built: [
      {
        title: "Document pipeline",
        items: [
          "Email-triggered pipeline: OCR, handwriting detection, classification, insurance-file check, routing to the right client and branch",
          "Client identification engine matching sender, subject, email body and extracted content against CRM records",
          "Human-in-the-loop web app where operators see what the AI extracted and make the final call",
        ],
      },
      {
        title: "Developer tooling",
        items: [
          "Automated PR review for the organisation's GitHub: reads only the changed code, scans for leaked secrets, runs old and new versions in Docker sandboxes and compares screenshots",
          "React dashboard logging every review, with email alerts for blocked PRs",
        ],
      },
      {
        title: "Platform",
        items: [
          "Monitoring agents that check business rules and trigger alerts or scheduled actions",
          "Integrated my agents into the company's central multi-agent platform and reworked parts of its UI",
          "Advised the infrastructure team on choosing and testing models",
        ],
      },
    ],
    bossFight:
      "The legacy CRM had no usable API. I built a simulator to map how it behaves, specified the exact APIs I needed, and connected to them once its developer delivered them, so the pipeline never waited on the integration.",
    loot: [
      "~10 min → ~17 s per auto-resolved document",
      "~2 h → ~1 min per PR review",
      "7 agents and 4 web apps shipped",
    ],
    lesson: "Automate the predictable majority, and send the rest to a person instead of guessing.", // DRAFT
    stack: ["Symfony", "PostgreSQL", "React", "Docker", "LangGraph", "n8n", "GitHub webhooks"],
  },
  {
    id: "lahza",
    level: 4,
    role: "Full-Stack Developer",
    company: "Lahza (marketing agency)",
    period: "Oct 2025 – Mar 2026", // DRAFT: confirm end date
    place: "Tangier",
    hook: "Lead developer on a CRM, from the database to the production server.",
    stats: ["Laravel + React", "2 Gemini agents", "1 intern mentored"],
    setup:
      "A marketing agency needed its own CRM and a freight-forwarding platform built, with client WordPress sites to keep running in parallel.",
    built: [
      {
        title: "CRM",
        items: [
          "Laravel backend built on SOLID principles, React frontend with a proper component architecture",
          "Role-based access, Stripe payments, PDF invoicing and digital signing",
          "Two Gemini-powered agents: a daily briefing and a context-aware task generator",
          "Deployed and configured the production server (cPanel)",
        ],
      },
      {
        title: "Window configurator",
        items: ["Next.js product configurator: customers choose the number of windows, frames and options, with the price updating live on every choice"],
      },
      {
        title: "Freight forwarding",
        items: ["Complex conditional shipment forms in React and Zustand, mapped cleanly onto the Laravel APIs"],
      },
      {
        title: "Also",
        items: ["Maintained WordPress/Elementor sites: responsive fixes and multilingual translations", "Onboarded and mentored a junior developer intern"],
      },
    ],
    bossFight:
      "Multi-modal shipment forms where each answer changes the next questions, and every field still had to map exactly onto the backend's data model.",
    loot: ["A CRM in production", "2 AI agents in daily use", "A junior developer up to speed"],
    lesson: "Clean boundaries between front and back pay off the first time requirements change.", // DRAFT
    stack: ["Laravel", "React", "Next.js", "Zustand", "MySQL", "Stripe", "Gemini"],
  },
  {
    id: "freelance",
    level: 3,
    role: "Freelance Full-Stack Developer",
    company: "E-commerce client",
    period: "May 2025 – Jul 2025",
    hook: "Built a shop whose admin side runs itself.",
    stats: ["~100 products", "−40% manual work", "~100 commits"],
    setup: "A small retailer needed an online shop and a way to manage it without a developer on call.",
    built: [
      {
        title: "Shop",
        items: [
          "Admin dashboard with CRUD for categories, products, orders and blog posts",
          "Responsive customer storefront for browsing and buying",
          "Worked with a teammate through a Git workflow over ~100 commits",
        ],
      },
    ],
    loot: ["~40% less manual management time", "~100 products online"],
    stack: ["Laravel", "PHP", "MySQL", "Bootstrap"],
  },
  {
    id: "clickstream",
    level: 2,
    role: "Digital Marketing Developer",
    company: "Click Stream ADS",
    period: "Sep 2024 – Nov 2024",
    place: "Oujda",
    hook: "Made HTML emails render properly in every major client.",
    stats: ["5 email clients", "+15% engagement", "500–1,000 recipients"],
    setup: "Email campaigns were breaking across inboxes and landing poorly.",
    built: [
      {
        title: "Email",
        items: [
          "Responsive HTML email templates, tested across 5 major email clients",
          "Server configuration to improve deliverability for 500–1,000 recipients per campaign",
        ],
      },
    ],
    loot: ["~15% higher campaign engagement", "Consistent rendering across clients"],
    stack: ["HTML", "CSS", "Email deliverability"],
  },
  {
    id: "admvalue",
    level: 1,
    role: "Web Developer Intern",
    company: "ADM Value",
    period: "Jan 2023 – Feb 2023",
    place: "Oujda",
    hook: "My first full-stack app: a recruitment platform.",
    stats: ["~100 candidates", "−30% hiring steps", "Role-based access"],
    setup: "A recruitment team was managing candidates and CVs by hand.",
    built: [
      {
        title: "Recruitment platform",
        items: [
          "Laravel + MySQL platform with search and filtering over candidate profiles",
          "Separate user and admin interfaces with role-based access control",
          "CV upload and storage handled in the database",
        ],
      },
    ],
    loot: ["~100 candidate profiles managed", "~30% fewer manual hiring steps"],
    stack: ["Laravel", "MySQL", "JavaScript"],
  },
]

export const stack = [
  { group: "Backend", items: ["PHP", "Symfony", "Laravel", "REST APIs", "PostgreSQL", "MySQL"] },
  { group: "Frontend", items: ["React", "TypeScript", "JavaScript", "Tailwind CSS"] },
  { group: "AI & automation", items: ["LangGraph", "Multi-agent systems", "OCR pipelines", "n8n", "Gemini"] },
  { group: "Infra & tooling", items: ["Docker", "GitHub webhooks", "Git", "Postman"] },
]

// DRAFT: written in your voice from the brief. Rewrite freely; keep it to one short paragraph.
export const about =
  "I start with how the work is done today: who touches it, where it waits, where it goes wrong. Then I automate the predictable majority and make the exceptions visible instead of hiding them. I'd rather ship a small system that is measured and trusted than a clever one nobody can debug. When I'm stuck, I sketch it on paper first. Most of the diagrams on this page started that way."

export const offHours = [
  { id: "drawing", label: "Drawing" },
  { id: "guitar", label: "Guitar" },
  { id: "training", label: "Training" },
  { id: "philosophy", label: "Philosophy" },
  { id: "games", label: "Games" },
] as const

// Konami easter egg. DRAFT: self-ratings are placeholders, set your own.
export const playerStats = {
  klass: "Full-Stack Engineer",
  stats: [
    { name: "Laravel", value: 9 },
    { name: "Symfony", value: 7 },
    { name: "React / TS", value: 8 },
    { name: "Agents & LLMs", value: 8 },
    { name: "SQL", value: 7 },
    { name: "Debugging", value: 9 },
  ],
  perks: ["Reads stack traces calmly", "+2 to diagrams on paper", "Speaks 4 languages"],
}
