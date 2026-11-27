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
  location: "Morocco",
  languages: "Arabic (native) · English (B2) · French (B1) · German (B1)",
  currently: "AI Agentic Developer at VMG Conseil",
}

export const pipelineStages = [
  { id: "email", label: "Email", sub: "intake" },
  { id: "ocr", label: "OCR", sub: "extract text" },
  { id: "classify", label: "Classify", sub: "doc type" },
  { id: "identify", label: "Identify", sub: "which client" },
  { id: "verify", label: "Verify", sub: "match in CRM" },
  { id: "route", label: "Route", sub: "to the right team" },
] as const

export const impact = [
  { before: "10 min", after: "17 s", label: "per incoming document", note: "~35× faster" },
  { before: "2 h", after: "1 min", label: "per pull-request review", note: "120× faster" },
  { before: "", after: "7 + 4", label: "AI agents + internal apps shipped", note: "in production" },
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
    kind: "AI automation · VMG Conseil",
    summary:
      "Inbound documents arrive by email and are read, classified, matched to the right client and verified against the CRM before being routed, with no one touching them.",
    points: [
      "OCR → classification → client identification → CRM verification → routing",
      "Anything the pipeline can't resolve with confidence goes to a human-review lane instead of guessing",
    ],
    stack: ["PHP", "LLM agents", "OCR", "CRM API"], // DRAFT: confirm exact stack
    result: "10 min → 17 s per document",
  },
  {
    id: "pr-review",
    title: "Automated PR review",
    kind: "Developer tooling · VMG Conseil",
    summary:
      "An agent that reviews pull requests against the team's conventions and flags real issues, so human reviewers start from a short list instead of a blank diff.",
    points: [
      "Runs on every pull request and comments inline",
      "Reviewers keep the final say. The agent does the first pass.",
    ],
    stack: ["LLM agents", "Git", "CI"], // DRAFT: confirm exact stack
    result: "2 h → 1 min per review",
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
  draft?: boolean
}

export const experience: Job[] = [
  {
    role: "AI Agentic Developer",
    company: "VMG Conseil",
    period: "Apr 2026 – present",
    // DRAFT: the brief said "[paste the bullets]". These restate only the facts given in the brief.
    bullets: [
      "Designed and built a document pipeline (email → OCR → classification → client identification → CRM verification → routing), cutting handling time from 10 min to 17 s per document",
      "Built an automated pull-request review agent that brought first-pass review from about 2 h to 1 min",
      "Shipped 7 AI agents and 4 internal applications used by the team",
    ],
    draft: true,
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
  { group: "Backend", items: ["PHP", "Laravel", "Symfony", "REST APIs", "MySQL"] },
  { group: "Frontend", items: ["React", "TypeScript", "JavaScript", "Tailwind CSS"] },
  { group: "AI & automation", items: ["LLM agents", "OCR pipelines", "Gemini", "n8n"] },
  { group: "Tooling", items: ["Git", "Docker", "Postman", "CI"] },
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
