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
  cv: "/OussamaBensaidiCv.pdf",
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
  draft?: boolean
}

export const projects: Project[] = [
  {
    id: "pipeline",
    title: "Document pipeline",
    kind: "VMG Conseil · end to end",
    summary:
      "An email-triggered pipeline that reads each incoming document, works out which client and branch it belongs to, checks the client's insurance file and routes it. The cases it can't resolve go to people, not guesses.",
    points: [
      "OCR with handwriting detection, then document classification",
      "Client identification engine that matches sender, subject, body and extracted content against the legacy CRM",
      "The CRM had no usable API, so I built a simulator of its behaviour, specified the APIs I needed and integrated them once delivered",
      "Human-in-the-loop web app where operators review what the AI extracted and make the final call",
    ],
    stack: ["Symfony", "PostgreSQL", "React", "LangGraph", "n8n"], // confirm per-project split
    result: "~10 min → ~17 s per document",
  },
  {
    id: "pr-review",
    title: "Automated PR review",
    kind: "VMG Conseil · developer tooling",
    summary:
      "A review system plugged into the organisation's GitHub. It reviews only the changed code and checks how the change actually behaves.",
    points: [
      "Scans every PR for leaked secrets",
      "Runs the old and new versions in Docker sandboxes and compares screenshots",
      "React dashboard logging every review, with email alerts when a PR is blocked",
    ],
    stack: ["GitHub webhooks", "Docker", "React", "LangGraph"], // confirm per-project split
    result: "~2 h → ~1 min per PR",
  },
  {
    id: "nord-trajet",
    title: "Nord Trajet",
    kind: "Web application",
    // DRAFT: no details were provided in the brief. Replace with one line on what it does and for whom.
    summary: "[One line: what Nord Trajet does and who uses it.]",
    points: ["[Hardest technical problem you solved]", "[Measurable result, if any]"],
    stack: ["[stack]"],
    draft: true,
  },
  {
    id: "configurator",
    title: "Window configurator",
    kind: "Product configurator",
    // DRAFT: no details were provided in the brief.
    summary: "[One line: what the configurator lets a customer do.]",
    points: ["[How pricing / validation rules are handled]", "[Measurable result, if any]"],
    stack: ["[stack]"],
    draft: true,
  },
]

export type Job = {
  role: string
  company: string
  period: string
  place?: string
  bullets: string[]
  stack?: string[]
  draft?: boolean
}

export const experience: Job[] = [
  {
    // Title must match the attestation de travail. The bullets carry the full-stack story.
    role: "AI Agentic Developer",
    company: "VMG Conseil",
    period: "Apr 2026 – present",
    place: "Rabat",
    bullets: [
      "Built an email-triggered document pipeline end to end. It runs OCR, detects handwriting, classifies each document, checks the client's insurance file and routes it to the right client and branch. Processing went from ~10 min to ~17 s per document for auto-resolved cases.",
      "Designed a client identification engine that checks the sender, subject, email body and extracted document content against records in the legacy CRM.",
      "Integrated with the legacy CRM, which had no usable API. I built a simulator to map how it behaves, specified the APIs I needed, and connected to them once its developer delivered them.",
      "Built a human-in-the-loop web app for documents the pipeline can't resolve. Operators see what the AI extracted and make the final call.",
      "Built an automated pull-request review system for the organisation's GitHub. Review time went from ~2 h to ~1 min per PR. It reads only the changed code, scans for leaked secrets, runs the old and new versions in Docker sandboxes and compares screenshots.",
      "Built a React dashboard that logs every PR review and sends email alerts for blocked PRs.",
      "Shipped 7 agents and 4 web apps, including monitoring agents that check business rules and trigger alerts or scheduled actions.",
      "Integrated my agents into the company's central multi-agent platform and reworked parts of its UI.",
      "Advised the infrastructure team on choosing and testing models.",
    ],
    stack: ["Symfony", "PostgreSQL", "React", "Docker", "LangGraph", "n8n", "GitHub webhooks"],
  },
  {
    role: "Full-Stack Developer",
    company: "Lahza (marketing agency)",
    period: "Oct 2025 – Mar 2026", // DRAFT: confirm end date
    place: "Tangier",
    bullets: [
      "Lead developer on a Laravel + React CRM: SOLID backend, role-based access, payments, PDF invoicing, digital signing",
      "Integrated Gemini-powered agents for daily briefings and context-aware task generation",
      "Built the complex conditional forms of a freight-forwarding platform and mentored a junior intern",
    ],
  },
  {
    role: "Freelance Full-Stack Developer",
    company: "E-commerce client",
    period: "May 2025 – Jul 2025",
    bullets: [
      "Laravel shop with admin and customer sides; admin CRUD cut manual catalogue work by ~40%",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "ADM Value",
    period: "Jan 2023 – Feb 2023",
    place: "Oujda",
    bullets: ["Laravel/MySQL recruitment platform with role-based user and admin interfaces"],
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
